import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mic,
  MicOff,
  Sparkles,
  Volume2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SPEAKING_CHALLENGES } from "../data/learningData";
import { LearningLevel, SpeakingFeedback } from "../types";
import {
  BrowserSpeechRecognition,
  getSpeechRecognitionConstructor,
  speakText,
} from "../utils/speech";

interface SpeakingChallengeSectionProps {
  level: LearningLevel;
  onSelectLevel: (level: LearningLevel) => void;
  completedSpeakingIds: string[];
  onMarkComplete: (challengeId: string) => void;
}

const LEVELS: LearningLevel[] = ["Beginner", "Intermediate", "Advanced"];

export function SpeakingChallengeSection({
  level,
  onSelectLevel,
  completedSpeakingIds,
  onMarkComplete,
}: SpeakingChallengeSectionProps) {
  const [selectedId, setSelectedId] = useState(SPEAKING_CHALLENGES[0].id);
  const [responseText, setResponseText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<SpeakingFeedback | null>(null);

  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const speechSupported = Boolean(getSpeechRecognitionConstructor());

  const activeChallenge =
    SPEAKING_CHALLENGES.find((c) => c.id === selectedId) ?? SPEAKING_CHALLENGES[0];
  const isCompleted = completedSpeakingIds.includes(activeChallenge.id);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const handleTopicChange = (id: string) => {
    recognitionRef.current?.stop();
    setIsRecording(false);
    setSelectedId(id);
    setResponseText("");
    setFeedback(null);
    setError(null);
  };

  const toggleRecording = () => {
    const SpeechRec = getSpeechRecognitionConstructor();
    if (!SpeechRec) return;

    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
      return;
    }

    const rec = new SpeechRec();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.continuous = true;

    rec.onresult = (event) => {
      let added = "";
      for (let i = 0; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          added += event.results[i][0].transcript + " ";
        }
      }
      if (added.trim()) {
        setResponseText(added.trim());
      }
    };
    rec.onerror = () => {
      setIsRecording(false);
    };
    rec.onend = () => {
      setIsRecording(false);
    };

    recognitionRef.current = rec;
    setIsRecording(true);
    rec.start();
  };

  const handleGetFeedback = async () => {
    if (!responseText.trim() || loading) return;
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/ai/speaking-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: activeChallenge.title,
          response: responseText.trim(),
          level,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to review your speaking response.");
      }
      setFeedback(data as SpeakingFeedback);
      onMarkComplete(activeChallenge.id);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Failed to generate speaking feedback.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-[#E7E3F5]">
        <div>
          <p className="text-sm font-semibold text-[#5B3DF5]">Daily Speaking Challenge</p>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#0F1D3A]">
            Speak Out Loud &amp; Practice Fluency
          </h1>
          <p className="mt-2 text-sm text-[#475569] max-w-2xl">
            Pick a daily topic, practice speaking with your microphone or writing your answer, and
            get encouraging coaching.
          </p>
        </div>

        <div
          role="group"
          aria-label="Speaking challenge level"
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Challenge List */}
        <aside className="lg:col-span-4 rounded-2xl border border-[#E7E3F5] bg-[#FAF9FF] p-4 space-y-2">
          <div className="px-2 py-1 flex items-center justify-between">
            <h2 className="font-display text-sm font-bold text-[#0F1D3A]">
              Daily Speaking Topics
            </h2>
            <span className="text-xs text-[#64748B] tabular-nums">
              {completedSpeakingIds.length} / {SPEAKING_CHALLENGES.length} done
            </span>
          </div>

          <div className="space-y-2">
            {SPEAKING_CHALLENGES.map((item) => {
              const active = item.id === activeChallenge.id;
              const done = completedSpeakingIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTopicChange(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0F1D3A] border-[#0F1D3A] text-white"
                      : "bg-white border-[#E7E3F5] text-[#0F1D3A] hover:border-[#C7BAFA]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium opacity-75">
                      {item.category}
                    </span>
                    {done && (
                      <CheckCircle2
                        className={`w-3.5 h-3.5 shrink-0 ${
                          active ? "text-[#A7F3D0]" : "text-[#16A34A]"
                        }`}
                      />
                    )}
                  </div>
                  <p className="mt-1 font-display text-sm font-bold">{item.title}</p>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Practice Stage */}
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-2xl border border-[#E7E3F5] bg-white p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#5B3DF5]">
                  {activeChallenge.category} · {level}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#0F1D3A]">
                  {activeChallenge.title}
                </h2>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  {activeChallenge.prompt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => speakText(`${activeChallenge.title} ${activeChallenge.prompt}`)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F5F3FF] text-[#492CD9] text-xs font-semibold hover:bg-[#EDE9FE] cursor-pointer shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Hear Prompt
              </button>
            </div>

            {/* Tips & Useful Phrases */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl bg-[#FAF9FF] border border-[#E7E3F5] p-4">
                <p className="text-xs font-bold text-[#0F1D3A] mb-2">
                  Tips for {level} Speakers
                </p>
                <ul className="space-y-1.5 text-xs text-[#475569]">
                  {activeChallenge.tips[level].map((tip) => (
                    <li key={tip}>· {tip}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-[#FAF9FF] border border-[#E7E3F5] p-4">
                <p className="text-xs font-bold text-[#0F1D3A] mb-2">
                  Helpful Phrases (click to insert)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeChallenge.usefulPhrases[level].map((phrase) => (
                    <button
                      key={phrase}
                      type="button"
                      onClick={() =>
                        setResponseText((prev) =>
                          prev ? `${prev} ${phrase}` : phrase
                        )
                      }
                      className="text-left text-xs px-2.5 py-1.5 rounded-lg bg-white border border-[#DFD7FB] text-[#0F1D3A] hover:border-[#5B3DF5] cursor-pointer"
                    >
                      {phrase}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Practice Editor & Microphone */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label
                  htmlFor="speaking-response"
                  className="text-sm font-bold text-[#0F1D3A]"
                >
                  Your Practice Response
                </label>

                {speechSupported ? (
                  <button
                    type="button"
                    onClick={toggleRecording}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      isRecording
                        ? "bg-[#DC2626] text-white"
                        : "bg-[#EDE9FE] text-[#492CD9] hover:bg-[#E2D9FD]"
                    }`}
                  >
                    {isRecording ? (
                      <>
                        <MicOff className="w-3.5 h-3.5" />
                        Stop Microphone
                      </>
                    ) : (
                      <>
                        <Mic className="w-3.5 h-3.5" />
                        Practice with Microphone
                      </>
                    )}
                  </button>
                ) : (
                  <span className="text-xs text-[#64748B]">
                    Type your response below (microphone dictation is not supported in this browser)
                  </span>
                )}
              </div>

              {isRecording && (
                <p className="text-xs font-medium text-[#DC2626]">
                  Listening... speak clearly in English and click Stop Microphone when finished.
                </p>
              )}

              <textarea
                id="speaking-response"
                rows={5}
                value={responseText}
                onChange={(e) => setResponseText(e.target.value)}
                maxLength={2000}
                placeholder="Write or speak your answer here in 3–5 sentences..."
                className="w-full px-4 py-3 rounded-xl border border-[#DFD7FB] text-sm text-[#0F1D3A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#5B3DF5]"
              />

              {error && (
                <div
                  role="alert"
                  className="px-4 py-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B] flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onMarkComplete(activeChallenge.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    isCompleted
                      ? "bg-[#ECFDF5] text-[#166534] border border-[#BBF7D0]"
                      : "bg-[#FAF9FF] text-[#0F1D3A] border border-[#E7E3F5] hover:bg-[#F0ECFE]"
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {isCompleted ? "Challenge Completed" : "Mark Practiced"}
                </button>

                <button
                  type="button"
                  disabled={loading || !responseText.trim()}
                  onClick={handleGetFeedback}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F1D3A] hover:bg-[#182B52] disabled:opacity-50 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Reviewing response...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Get AI Speaking Feedback
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* AI Coaching Feedback */}
          {feedback && (
            <div className="rounded-2xl border border-[#DFD7FB] bg-[#FAF9FF] p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E7E3F5]">
                <h3 className="font-display text-lg font-bold text-[#0F1D3A]">
                  Speaking Coach Feedback
                </h3>
                <span className="text-xs font-semibold text-[#166534]">
                  Challenge Completed
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="rounded-xl bg-white border border-[#E7E3F5] p-4">
                  <p className="text-xs font-semibold text-[#166534]">What You Did Well</p>
                  <p className="mt-1 text-xs text-[#0F1D3A] leading-relaxed">
                    {feedback.strengths}
                  </p>
                </div>

                <div className="rounded-xl bg-white border border-[#E7E3F5] p-4">
                  <p className="text-xs font-semibold text-[#5B3DF5]">Grammar &amp; Clarity</p>
                  <p className="mt-1 text-xs text-[#0F1D3A] leading-relaxed">
                    {feedback.grammarFeedback}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-[#DFD7FB] p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#0F1D3A]">
                    Polished Version to Practice Reading Aloud
                  </p>
                  <button
                    type="button"
                    onClick={() => speakText(feedback.polishedVersion)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B3DF5] hover:underline cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Listen
                  </button>
                </div>
                <p className="mt-2 text-sm text-[#0F1D3A] leading-relaxed">
                  &ldquo;{feedback.polishedVersion}&rdquo;
                </p>
              </div>

              {feedback.keyVocabulary.length > 0 && (
                <div className="text-xs text-[#475569]">
                  <span className="font-semibold text-[#0F1D3A]">Useful phrases to keep: </span>
                  {feedback.keyVocabulary.join(" · ")}
                </div>
              )}

              <p className="text-xs text-[#5B3DF5] font-medium">{feedback.encouragement}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
