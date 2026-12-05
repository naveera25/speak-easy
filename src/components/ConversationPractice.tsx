import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Sparkles,
  Volume2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CONVERSATION_TOPICS } from "../data/learningData";
import { ConversationFeedback, LearningLevel } from "../types";
import {
  BrowserSpeechRecognition,
  getSpeechRecognitionConstructor,
  speakText,
} from "../utils/speech";

interface ConversationPracticeProps {
  level: LearningLevel;
  onSelectLevel: (level: LearningLevel) => void;
  onConversationTurn: () => void;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  feedback?: ConversationFeedback;
}

const LEVELS: LearningLevel[] = ["Beginner", "Intermediate", "Advanced"];

export function ConversationPractice({
  level,
  onSelectLevel,
  onConversationTurn,
}: ConversationPracticeProps) {
  const [selectedTopicId, setSelectedTopicId] = useState(CONVERSATION_TOPICS[0].id);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "opening-0",
      role: "assistant",
      text: CONVERSATION_TOPICS[0].aiOpening[level],
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);

  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const speechSupported = Boolean(getSpeechRecognitionConstructor());

  const activeTopic =
    CONVERSATION_TOPICS.find((t) => t.id === selectedTopicId) ?? CONVERSATION_TOPICS[0];

  const resetTopicConversation = (topicId: string, lvl: LearningLevel) => {
    const topic = CONVERSATION_TOPICS.find((t) => t.id === topicId) ?? CONVERSATION_TOPICS[0];
    setMessages([
      {
        id: `opening-${topic.id}-${lvl}-${Date.now()}`,
        role: "assistant",
        text: topic.aiOpening[lvl],
      },
    ]);
    setError(null);
  };

  useEffect(() => {
    resetTopicConversation(selectedTopicId, level);
  }, [selectedTopicId, level]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const handleSend = async (customText?: string) => {
    const textToSend = (customText ?? input).trim();
    if (!textToSend || loading) return;

    setError(null);
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: textToSend,
    };

    const updatedHistory = [...messages, userMessage];
    setMessages(updatedHistory);
    if (!customText) setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/ai/conversation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: activeTopic.title,
          level,
          message: textToSend,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Unable to get a reply from the AI coach.");
      }

      const feedback = data as ConversationFeedback;
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        text: feedback.reply,
        feedback,
      };
      setMessages((prev) => [...prev, assistantMessage]);
      onConversationTurn();
    } catch (err: unknown) {
      const errMsg =
        err instanceof Error
          ? err.message
          : "Something went wrong while connecting to the AI tutor.";
      setError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  const toggleVoiceInput = () => {
    const SpeechRec = getSpeechRecognitionConstructor();
    if (!SpeechRec) return;

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const rec = new SpeechRec();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.continuous = false;

    rec.onresult = (event) => {
      const lastIdx = event.results.length - 1;
      const transcript = event.results[lastIdx]?.[0]?.transcript || "";
      if (transcript) {
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
    };
    rec.onerror = () => {
      setIsListening(false);
    };
    rec.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = rec;
    setIsListening(true);
    rec.start();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-[#E7E3F5]">
        <div>
          <p className="text-sm font-semibold text-[#5B3DF5]">AI Conversation Practice</p>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#0F1D3A]">
            Practice Real-Life English Conversations
          </h1>
          <p className="mt-2 text-sm text-[#475569] max-w-2xl">
            Pick a topic, type or speak your reply, and receive friendly AI responses with gentle
            grammar corrections and natural suggestions.
          </p>
        </div>

        <div
          role="group"
          aria-label="Conversation difficulty level"
          className="inline-flex p-1 rounded-xl bg-[#F0ECFE] border border-[#DFD7FB] self-start"
        >
          {LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => onSelectLevel(lvl)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                level === lvl ? "bg-[#0F1D3A] text-white" : "text-[#475569] hover:text-[#0F1D3A]"
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Topic Selector */}
        <aside className="lg:col-span-4 rounded-2xl border border-[#E7E3F5] bg-[#FAF9FF] p-4 space-y-2">
          <div className="px-2 py-1 flex items-center justify-between">
            <h2 className="font-display text-sm font-bold text-[#0F1D3A]">
              Conversation Topics
            </h2>
            <span className="text-xs text-[#64748B] tabular-nums">
              {CONVERSATION_TOPICS.length} topics
            </span>
          </div>

          <div className="space-y-1.5">
            {CONVERSATION_TOPICS.map((topic) => {
              const active = topic.id === selectedTopicId;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedTopicId(topic.id)}
                  className={`w-full text-left px-3.5 py-3 rounded-xl transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0F1D3A] text-white"
                      : "bg-white border border-[#E7E3F5] text-[#0F1D3A] hover:border-[#C7BAFA]"
                  }`}
                >
                  <p className="font-display text-sm font-semibold">{topic.title}</p>
                  <p
                    className={`mt-0.5 text-xs leading-snug ${
                      active ? "text-[#CBD5E1]" : "text-[#64748B]"
                    }`}
                  >
                    {topic.description}
                  </p>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Chat Stage */}
        <div className="lg:col-span-8 rounded-2xl border border-[#E7E3F5] bg-white flex flex-col min-h-[560px]">
          <div className="px-5 py-4 border-b border-[#E7E3F5] flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-base font-bold text-[#0F1D3A]">
                {activeTopic.title}
              </h2>
              <p className="text-xs text-[#64748B]">
                Level: {level} · Polite grammar tips enabled
              </p>
            </div>
            <button
              type="button"
              onClick={() => resetTopicConversation(selectedTopicId, level)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E7E3F5] text-xs font-semibold text-[#475569] hover:text-[#0F1D3A] hover:bg-[#FAF9FF] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restart Topic
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-5 space-y-5 overflow-y-auto max-h-[480px]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#0F1D3A] text-white"
                      : "bg-[#F5F3FF] text-[#0F1D3A] border border-[#E4DDFC]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p>{msg.text}</p>
                    {msg.role === "assistant" && (
                      <button
                        type="button"
                        onClick={() => speakText(msg.text)}
                        aria-label="Listen to AI reply"
                        title="Listen"
                        className="p-1 rounded-md text-[#5B3DF5] hover:bg-white transition-colors shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Structured Grammar & Natural Feedback */}
                {msg.feedback && (
                  <div className="mt-2 max-w-[88%] rounded-xl border border-[#E7E3F5] bg-[#FAF9FF] p-3.5 space-y-2 text-xs">
                    <div className="flex items-center gap-1.5 font-semibold">
                      {msg.feedback.hasMistake ? (
                        <>
                          <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
                          <span className="text-[#92400E]">Gentle Grammar Tip</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
                          <span className="text-[#166534]">Great Sentence Structure</span>
                        </>
                      )}
                    </div>

                    {msg.feedback.hasMistake && (
                      <p className="text-[#0F1D3A]">
                        <span className="font-semibold">Correction: </span>
                        {msg.feedback.correction}
                      </p>
                    )}

                    <p className="text-[#475569] leading-relaxed">
                      <span className="font-semibold text-[#0F1D3A]">Explanation: </span>
                      {msg.feedback.explanation}
                    </p>

                    <div className="pt-1.5 border-t border-[#E7E3F5] flex items-start justify-between gap-2">
                      <p className="text-[#0F1D3A]">
                        <span className="font-semibold text-[#5B3DF5]">Natural way to say it: </span>
                        &ldquo;{msg.feedback.naturalAlternative}&rdquo;
                      </p>
                      <button
                        type="button"
                        onClick={() => speakText(msg.feedback!.naturalAlternative)}
                        aria-label="Listen to natural phrasing"
                        className="p-1 rounded text-[#5B3DF5] hover:bg-white shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-[#475569] italic">{msg.feedback.encouragement}</p>
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs font-medium text-[#5B3DF5] bg-[#F5F3FF] px-4 py-3 rounded-xl w-fit">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Your AI coach is preparing a reply and feedback...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Starter Prompts */}
          <div className="px-5 py-3 border-t border-[#E7E3F5] bg-[#FAF9FF]">
            <p className="text-[11px] font-medium text-[#64748B] mb-2">
              Quick starter ideas (click to use):
            </p>
            <div className="flex flex-wrap gap-2">
              {activeTopic.starterPrompts[level].map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => setInput(prompt)}
                  className="text-left text-xs px-3 py-1.5 rounded-lg bg-white border border-[#DFD7FB] text-[#0F1D3A] hover:border-[#5B3DF5] transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="mx-5 mt-3 px-4 py-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B] flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-4 border-t border-[#E7E3F5] flex items-center gap-2.5"
          >
            {speechSupported && (
              <button
                type="button"
                onClick={toggleVoiceInput}
                aria-label={isListening ? "Stop voice input" : "Speak your message"}
                className={`p-2.5 rounded-xl border transition-colors cursor-pointer shrink-0 ${
                  isListening
                    ? "bg-[#DC2626] text-white border-[#DC2626]"
                    : "bg-[#FAF9FF] text-[#0F1D3A] border-[#DFD7FB] hover:bg-[#F0ECFE]"
                }`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            )}

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Write your reply in English (${level})...`}
              maxLength={1000}
              disabled={loading}
              className="flex-1 px-4 py-2.5 rounded-xl border border-[#DFD7FB] text-sm text-[#0F1D3A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#5B3DF5] disabled:bg-slate-50"
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0F1D3A] hover:bg-[#182B52] disabled:opacity-50 text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
            >
              <span>Send</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
