import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  PenLine,
  Sparkles,
  Volume2,
} from "lucide-react";
import { useState } from "react";
import { LearningLevel, SentenceCorrectionResult } from "../types";
import { speakText } from "../utils/speech";

interface SentenceCorrectionSectionProps {
  level: LearningLevel;
  onSelectLevel: (level: LearningLevel) => void;
  history: SentenceCorrectionResult[];
  onRecordCorrection: (result: SentenceCorrectionResult) => void;
}

const LEVELS: LearningLevel[] = ["Beginner", "Intermediate", "Advanced"];

const SAMPLE_SENTENCES = [
  "Yesterday I go to the office for meeting.",
  "She don't like waking up early in Monday.",
  "I am looking forward to meet you in the interview.",
  "Although I was nervous, but I explained my idea clearly.",
];

export function SentenceCorrectionSection({
  level,
  onSelectLevel,
  history,
  onRecordCorrection,
}: SentenceCorrectionSectionProps) {
  const [sentence, setSentence] = useState("");
  const [result, setResult] = useState<SentenceCorrectionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1500);
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = sentence.trim();
    if (!trimmed || loading) return;

    setError(null);
    setLoading(true);

    try {
      const response = await fetch("/api/ai/correct-sentence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sentence: trimmed, level }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Unable to analyze your sentence right now.");
      }

      const correction = data as SentenceCorrectionResult;
      setResult(correction);
      onRecordCorrection(correction);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Something went wrong checking your sentence.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-[#E7E3F5]">
        <div>
          <p className="text-sm font-semibold text-[#5B3DF5]">AI Sentence Correction</p>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#0F1D3A]">
            Check Grammar &amp; Sound More Natural
          </h1>
          <p className="mt-2 text-sm text-[#475569] max-w-2xl">
            Write any English sentence to get a clear correction, an easy explanation of any
            mistake, and a more natural everyday alternative.
          </p>
        </div>

        <div
          role="group"
          aria-label="Sentence correction level"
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
        {/* Input Column */}
        <div className="lg:col-span-6 rounded-2xl border border-[#E7E3F5] bg-[#FAF9FF] p-6 space-y-5">
          <form onSubmit={handleAnalyze} className="space-y-4">
            <div>
              <label
                htmlFor="sentence-input"
                className="block font-display text-sm font-bold text-[#0F1D3A] mb-2"
              >
                Enter an English sentence
              </label>
              <textarea
                id="sentence-input"
                rows={4}
                value={sentence}
                onChange={(e) => setSentence(e.target.value)}
                maxLength={1000}
                placeholder="Type a sentence you want to check, for example: 'Yesterday I go to the office for meeting.'"
                className="w-full px-4 py-3 rounded-xl bg-white border border-[#DFD7FB] text-sm text-[#0F1D3A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#5B3DF5]"
              />
              <div className="mt-1.5 flex items-center justify-between text-xs text-[#64748B]">
                <span>Explanation depth adapts to {level}</span>
                <span className="font-mono tabular-nums">{sentence.length} / 1000</span>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="px-4 py-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B] flex items-center gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !sentence.trim()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0F1D3A] hover:bg-[#182B52] disabled:opacity-50 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Checking sentence...
                </>
              ) : (
                <>
                  <PenLine className="w-4 h-4" />
                  Check &amp; Improve Sentence
                </>
              )}
            </button>
          </form>

          <div className="pt-4 border-t border-[#E7E3F5]">
            <p className="text-xs font-semibold text-[#64748B] mb-2.5">
              Try an example sentence:
            </p>
            <div className="flex flex-col gap-2">
              {SAMPLE_SENTENCES.map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => setSentence(sample)}
                  className="text-left text-xs px-3.5 py-2.5 rounded-xl bg-white border border-[#E7E3F5] text-[#0F1D3A] hover:border-[#5B3DF5] transition-colors cursor-pointer"
                >
                  &ldquo;{sample}&rdquo;
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Result Column */}
        <div className="lg:col-span-6 space-y-5">
          {loading ? (
            <div className="rounded-2xl border border-[#E7E3F5] bg-white p-8 flex flex-col items-center justify-center text-center min-h-[300px]">
              <Loader2 className="w-8 h-8 text-[#5B3DF5] animate-spin mb-3" />
              <p className="font-display font-bold text-[#0F1D3A]">
                Reviewing grammar and phrasing
              </p>
              <p className="mt-1 text-xs text-[#64748B]">
                Preparing a clear explanation and natural alternative...
              </p>
            </div>
          ) : result ? (
            <div className="rounded-2xl border border-[#E7E3F5] bg-white p-6 space-y-5">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E7E3F5]">
                <div className="flex items-center gap-2">
                  {result.isAlreadyCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-[#16A34A]" />
                  ) : (
                    <Sparkles className="w-5 h-5 text-[#5B3DF5]" />
                  )}
                  <h2 className="font-display text-lg font-bold text-[#0F1D3A]">
                    {result.isAlreadyCorrect
                      ? "Your Sentence Looks Great"
                      : "Sentence Feedback"}
                  </h2>
                </div>
                <span className="text-xs font-semibold text-[#5B3DF5]">
                  {result.grammarFocus}
                </span>
              </div>

              <div className="space-y-4">
                <div className="rounded-xl bg-[#FAF9FF] border border-[#E7E3F5] p-4">
                  <p className="text-xs font-semibold text-[#64748B]">Original Sentence</p>
                  <p className="mt-1 text-sm text-[#0F1D3A]">{result.originalSentence}</p>
                </div>

                <div className="rounded-xl bg-[#ECFDF5] border border-[#BBF7D0] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#166534]">Corrected Sentence</p>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speakText(result.correctedSentence)}
                        aria-label="Listen to corrected sentence"
                        className="p-1.5 rounded-lg bg-white/80 text-[#166534] hover:bg-white cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(result.correctedSentence, "corrected")}
                        aria-label="Copy corrected sentence"
                        className="p-1.5 rounded-lg bg-white/80 text-[#166534] hover:bg-white cursor-pointer"
                      >
                        {copiedField === "corrected" ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#0F1D3A]">
                    {result.correctedSentence}
                  </p>
                </div>

                <div className="rounded-xl bg-white border border-[#E7E3F5] p-4">
                  <p className="text-xs font-semibold text-[#64748B]">
                    Explanation of the Mistake
                  </p>
                  <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                    {result.explanation}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F5F3FF] border border-[#DFD7FB] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#492CD9]">
                      More Natural Alternative
                    </p>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speakText(result.naturalAlternative)}
                        aria-label="Listen to natural alternative"
                        className="p-1.5 rounded-lg bg-white/80 text-[#492CD9] hover:bg-white cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(result.naturalAlternative, "natural")}
                        aria-label="Copy natural alternative"
                        className="p-1.5 rounded-lg bg-white/80 text-[#492CD9] hover:bg-white cursor-pointer"
                      >
                        {copiedField === "natural" ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#0F1D3A]">
                    &ldquo;{result.naturalAlternative}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E7E3F5] bg-white p-8 flex flex-col items-center justify-center text-center min-h-[300px]">
              <PenLine className="w-9 h-9 text-[#5B3DF5] mb-3" />
              <p className="font-display font-bold text-[#0F1D3A]">
                Ready to check your English sentence
              </p>
              <p className="mt-1.5 text-sm text-[#64748B] max-w-sm">
                Enter your sentence on the left or click an example to see clear corrections and
                natural alternatives.
              </p>
            </div>
          )}

          {/* Recent Corrections History */}
          {history.length > 0 && (
            <div className="rounded-2xl border border-[#E7E3F5] bg-white p-5 space-y-3">
              <h3 className="font-display text-sm font-bold text-[#0F1D3A]">
                Recent Sentence Checks
              </h3>
              <div className="divide-y divide-[#E7E3F5]">
                {history.slice(0, 4).map((item, idx) => (
                  <button
                    key={item.id ?? idx}
                    type="button"
                    onClick={() => setResult(item)}
                    className="w-full text-left py-2.5 first:pt-0 last:pb-0 hover:bg-[#FAF9FF] transition-colors cursor-pointer rounded"
                  >
                    <p className="text-xs text-[#64748B] truncate">{item.originalSentence}</p>
                    <p className="text-xs font-semibold text-[#0F1D3A] truncate mt-0.5">
                      → {item.correctedSentence}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
