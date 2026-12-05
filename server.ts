import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const ALLOWED_LEVELS = new Set(["Beginner", "Intermediate", "Advanced"]);

type LearningLevel = "Beginner" | "Intermediate" | "Advanced";

interface ChatTurn {
  role: "user" | "assistant";
  text: string;
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function withRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err: unknown) {
      lastError = err;
      const status = (err as { status?: number })?.status;
      const isRetryable = status === 429 || (status !== undefined && status >= 500);
      if (!isRetryable || attempt === maxRetries) {
        throw err;
      }
      const delayMs = 450 * Math.pow(2, attempt);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  throw lastError;
}

function extractErrorStatusAndMessage(err: unknown): { status: number; message: string } {
  const errorObj = err as { status?: number; message?: string };
  const rawMsg = errorObj?.message || "An unexpected error occurred while contacting the AI tutor.";
  console.error("Gemini API request failed:", errorObj?.status ?? "unknown", rawMsg);

  if (
    errorObj?.status === 401 ||
    errorObj?.status === 403 ||
    rawMsg.includes("PERMISSION_DENIED") ||
    rawMsg.includes("ACCESS_TOKEN_SCOPE_INSUFFICIENT")
  ) {
    return {
      status: 403,
      message: "API permission denied. Please verify your GEMINI_API_KEY in Settings > Secrets.",
    };
  }
  if (errorObj?.status === 400 && rawMsg.includes("API_KEY_INVALID")) {
    return {
      status: 400,
      message: "Invalid Gemini API key. Please check your GEMINI_API_KEY in Settings > Secrets.",
    };
  }
  if (errorObj?.status === 404 || rawMsg.includes("NOT_FOUND")) {
    return {
      status: 404,
      message: "The requested AI model is currently unavailable. Please try again shortly.",
    };
  }
  if (errorObj?.status === 429 || rawMsg.includes("RESOURCE_EXHAUSTED")) {
    return {
      status: 429,
      message: "The AI tutor is receiving too many requests right now. Please wait a moment and try again.",
    };
  }
  return {
    status: 500,
    message: "Unable to generate a response right now. Please try again in a moment.",
  };
}

function normalizeLevel(value: unknown): LearningLevel {
  if (typeof value === "string" && ALLOWED_LEVELS.has(value)) {
    return value as LearningLevel;
  }
  return "Beginner";
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.post("/api/ai/conversation", async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: "Gemini API key is not configured. Please add GEMINI_API_KEY in Settings > Secrets.",
      });
      return;
    }

    const { topic, level, message, history } = req.body ?? {};
    if (typeof message !== "string" || !message.trim()) {
      res.status(400).json({ error: "Please enter a message before sending." });
      return;
    }
    if (message.trim().length > 1000) {
      res.status(400).json({ error: "Message is too long. Please keep it under 1,000 characters." });
      return;
    }

    const safeTopic =
      typeof topic === "string" && topic.trim().length > 0 && topic.trim().length <= 100
        ? topic.trim()
        : "Daily Life";
    const safeLevel = normalizeLevel(level);

    const safeHistory: ChatTurn[] = Array.isArray(history)
      ? history
          .slice(-12)
          .filter(
            (item): item is ChatTurn =>
              Boolean(item) &&
              (item.role === "user" || item.role === "assistant") &&
              typeof item.text === "string" &&
              item.text.trim().length > 0
          )
          .map((item) => ({
            role: item.role,
            text: item.text.trim().slice(0, 600),
          }))
      : [];

    const historyText =
      safeHistory.length > 0
        ? safeHistory
            .map((t) => `${t.role === "user" ? "Learner" : "Tutor"}: ${t.text}`)
            .join("\n")
        : "No previous messages yet.";

    const levelGuidance =
      safeLevel === "Beginner"
        ? "Use very simple everyday words and short, clear sentences. Be extra gentle and supportive."
        : safeLevel === "Intermediate"
        ? "Use natural everyday English with useful expressions and clear explanations."
        : "Use polished, fluent, professional English and suggest nuanced phrasing improvements.";

    try {
      const response = await withRetry(() =>
        ai.models.generateContent({
          model: "gemini-4-hydrogen",
          contents: `Topic: ${safeTopic}\nLearner Level: ${safeLevel}\n\nRecent conversation:\n${historyText}\n\nLatest learner message:\n"${message.trim()}"`,
          config: {
            systemInstruction: `You are a friendly, patient English conversation partner and coach on SPEAK EASY.
${levelGuidance}
For the learner's latest message:
1. Check if there are any grammar, spelling, or word-choice mistakes. If there are, gently correct them and explain why in easy, clear English. If the sentence is already correct, set hasMistake to false and praise their accuracy.
2. Provide a more natural sentence they could say in real life.
3. Reply naturally to keep the "${safeTopic}" roleplay going and ask one clear, friendly follow-up question.
4. Add a short encouraging note.`,
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                reply: {
                  type: Type.STRING,
                  description: "Natural conversational reply continuing the topic, ending with one follow-up question.",
                },
                hasMistake: {
                  type: Type.BOOLEAN,
                  description: "True if the learner message had grammar, spelling, or phrasing errors.",
                },
                correction: {
                  type: Type.STRING,
                  description: "Polite corrected version of the learner message, or the original message if already accurate.",
                },
                explanation: {
                  type: Type.STRING,
                  description: "Easy-to-understand explanation of the mistake, or positive feedback if no mistake.",
                },
                naturalAlternative: {
                  type: Type.STRING,
                  description: "A smoother, more natural way to express the same idea.",
                },
                encouragement: {
                  type: Type.STRING,
                  description: "Short encouraging message for the learner.",
                },
              },
              required: [
                "reply",
                "hasMistake",
                "correction",
                "explanation",
                "naturalAlternative",
                "encouragement",
              ],
            },
          },
        })
      );

      const text = response.text?.trim();
      if (!text) {
        throw new Error("Empty response from AI model.");
      }
      const parsed = JSON.parse(text);
      res.json(parsed);
    } catch (err) {
      const { status, message: errMsg } = extractErrorStatusAndMessage(err);
      res.status(status).json({ error: errMsg });
    }
  });

  app.post("/api/ai/correct-sentence", async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: "Gemini API key is not configured. Please add GEMINI_API_KEY in Settings > Secrets.",
      });
      return;
    }

    const { sentence, level } = req.body ?? {};
    if (typeof sentence !== "string" || !sentence.trim()) {
      res.status(400).json({ error: "Please enter an English sentence to check." });
      return;
    }
    if (sentence.trim().length > 1000) {
      res.status(400).json({ error: "Sentence is too long. Please keep it under 1,000 characters." });
      return;
    }

    const safeLevel = normalizeLevel(level);

    try {
      const response = await withRetry(() =>
        ai.models.generateContent({
          model: "gemini-4-hydrogen",
          contents: `Learner level: ${safeLevel}\nSentence to analyze: "${sentence.trim()}"`,
          config: {
            systemInstruction: `You are an encouraging English grammar teacher on SPEAK EASY.
Analyze the learner's sentence carefully for grammar, tense, articles, prepositions, word order, and spelling.
Keep explanations simple, clear, and easy to understand for a ${safeLevel} English learner.
Always return the exact original sentence, the corrected sentence, an easy explanation of any mistakes (or positive confirmation if already correct), a grammar focus label, and a more natural alternative.`,
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                originalSentence: { type: Type.STRING },
                correctedSentence: { type: Type.STRING },
                isAlreadyCorrect: { type: Type.BOOLEAN },
                grammarFocus: {
                  type: Type.STRING,
                  description: "Short topic label such as Past Tense, Prepositions, Articles, or Well Structured.",
                },
                explanation: {
                  type: Type.STRING,
                  description: "Clear, beginner-friendly explanation of the mistake and rule.",
                },
                naturalAlternative: {
                  type: Type.STRING,
                  description: "A more natural, fluent sentence expressing the same idea.",
                },
              },
              required: [
                "originalSentence",
                "correctedSentence",
                "isAlreadyCorrect",
                "grammarFocus",
                "explanation",
                "naturalAlternative",
              ],
            },
          },
        })
      );

      const text = response.text?.trim();
      if (!text) {
        throw new Error("Empty response from AI model.");
      }
      const parsed = JSON.parse(text);
      res.json(parsed);
    } catch (err) {
      const { status, message: errMsg } = extractErrorStatusAndMessage(err);
      res.status(status).json({ error: errMsg });
    }
  });

  app.post("/api/ai/speaking-feedback", async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: "Gemini API key is not configured. Please add GEMINI_API_KEY in Settings > Secrets.",
      });
      return;
    }

    const { prompt, response: userResponse, level } = req.body ?? {};
    if (typeof userResponse !== "string" || !userResponse.trim()) {
      res.status(400).json({ error: "Please write or speak your answer before requesting feedback." });
      return;
    }
    if (userResponse.trim().length > 2000) {
      res.status(400).json({ error: "Response is too long. Please keep it under 2,000 characters." });
      return;
    }

    const safePrompt =
      typeof prompt === "string" && prompt.trim().length > 0
        ? prompt.trim().slice(0, 200)
        : "Tell me about yourself.";
    const safeLevel = normalizeLevel(level);

    try {
      const aiResponse = await withRetry(() =>
        ai.models.generateContent({
          model: "gemini-4-hydrogen",
          contents: `Speaking Topic: "${safePrompt}"\nLearner Level: ${safeLevel}\nLearner Practice Answer:\n"${userResponse.trim()}"`,
          config: {
            systemInstruction: `You are a supportive English speaking coach on SPEAK EASY.
Evaluate the learner's response to the speaking prompt in simple, encouraging English suited to the ${safeLevel} level.
Highlight what they did well, gently correct any grammar or phrasing gaps, provide a polished natural version of their answer they can practice reading aloud, and list 2-3 useful vocabulary phrases.`,
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                strengths: { type: Type.STRING },
                grammarFeedback: { type: Type.STRING },
                polishedVersion: { type: Type.STRING },
                keyVocabulary: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                encouragement: { type: Type.STRING },
              },
              required: [
                "strengths",
                "grammarFeedback",
                "polishedVersion",
                "keyVocabulary",
                "encouragement",
              ],
            },
          },
        })
      );

      const text = aiResponse.text?.trim();
      if (!text) {
        throw new Error("Empty response from AI model.");
      }
      const parsed = JSON.parse(text);
      res.json(parsed);
    } catch (err) {
      const { status, message: errMsg } = extractErrorStatusAndMessage(err);
      res.status(status).json({ error: errMsg });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SPEAK EASY server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
