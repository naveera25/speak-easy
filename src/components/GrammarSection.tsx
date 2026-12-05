import {
  ArrowRight,
  CheckCircle2,
  PenLine,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { GRAMMAR_TOPICS } from "../data/learningData";
import { AppSection, GrammarTopicId, LearningLevel } from "../types";

interface GrammarSectionProps {
  level: LearningLevel;
  onSelectLevel: (level: LearningLevel) => void;
  completedGrammarIds: string[];
  onRecordQuiz: (attempt: {
    topicId: GrammarTopicId;
    topicTitle: string;
    level: LearningLevel;
    score: number;
    total: number;
  }) => void;
  onNavigate: (section: AppSection) => void;
}

const LEVELS: LearningLevel[] = ["Beginner", "Intermediate", "Advanced"];

export function GrammarSection({
  level,
  onSelectLevel,
  completedGrammarIds,
  onRecordQuiz,
  onNavigate,
}: GrammarSectionProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<GrammarTopicId>("tenses");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizSavedForKey, setQuizSavedForKey] = useState<string | null>(null);

  const activeTopic =
    GRAMMAR_TOPICS.find((t) => t.id === selectedTopicId) ?? GRAMMAR_TOPICS[0];
  const levelContent = activeTopic.levels[level];
  const lessonKey = `${activeTopic.id}:${level}`;
  const isLessonCompleted = completedGrammarIds.includes(lessonKey);

  const answeredCount = levelContent.quiz.filter((q) => answers[q.id] !== undefined).length;
  const allAnswered = answeredCount === levelContent.quiz.length;
  const correctCount = levelContent.quiz.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (answers[questionId] !== undefined) return;
    const nextAnswers = { ...answers, [questionId]: optionIndex };
    setAnswers(nextAnswers);

    const nextAnsweredCount = levelContent.quiz.filter(
      (q) => nextAnswers[q.id] !== undefined
    ).length;

    if (nextAnsweredCount === levelContent.quiz.length && quizSavedForKey !== lessonKey) {
      const finalScore = levelContent.quiz.filter(
        (q) => nextAnswers[q.id] === q.correctIndex
      ).length;
      onRecordQuiz({
        topicId: activeTopic.id,
        topicTitle: activeTopic.title,
        level,
        score: finalScore,
        total: levelContent.quiz.length,
      });
      setQuizSavedForKey(lessonKey);
    }
  };

  const handleResetQuiz = () => {
    const cleared = { ...answers };
    for (const q of levelContent.quiz) {
      delete cleared[q.id];
    }
    setAnswers(cleared);
    setQuizSavedForKey(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-[#E7E3F5]">
        <div>
          <p className="text-sm font-semibold text-[#5B3DF5]">Grammar Practice</p>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#0F1D3A]">
            Clear Grammar Rules &amp; Instant Quizzes
          </h1>
          <p className="mt-2 text-sm text-[#475569] max-w-2xl">
            Study simple rules and examples tailored to the {level} level, then test yourself
            with instant explanations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Grammar level"
            className="inline-flex p-1 rounded-xl bg-[#F0ECFE] border border-[#DFD7FB]"
          >
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => onSelectLevel(lvl)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  level === lvl
                    ? "bg-[#0F1D3A] text-white"
                    : "text-[#475569] hover:text-[#0F1D3A]"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onNavigate("sentence-correction")}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DFD7FB] bg-white hover:bg-[#FAF9FF] text-xs font-semibold text-[#0F1D3A] cursor-pointer"
          >
            <PenLine className="w-3.5 h-3.5 text-[#5B3DF5]" />
            Try AI Sentence Correction
          </button>
        </div>
      </div>

      {/* Topic Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {GRAMMAR_TOPICS.map((topic) => {
          const active = topic.id === selectedTopicId;
          const done = completedGrammarIds.includes(`${topic.id}:${level}`);
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => setSelectedTopicId(topic.id)}
              className={`text-left px-4 py-3 rounded-xl border transition-colors cursor-pointer ${
                active
                  ? "bg-[#0F1D3A] border-[#0F1D3A] text-white"
                  : "bg-white border-[#E7E3F5] text-[#0F1D3A] hover:border-[#C7BAFA]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold truncate">{topic.title}</span>
                {done && (
                  <CheckCircle2
                    className={`w-3.5 h-3.5 shrink-0 ${
                      active ? "text-[#A7F3D0]" : "text-[#16A34A]"
                    }`}
                  />
                )}
              </div>
              <p
                className={`mt-1 text-[11px] truncate ${
                  active ? "text-[#CBD5E1]" : "text-[#64748B]"
                }`}
              >
                {done ? "Completed" : `${level} lesson`}
              </p>
            </button>
          );
        })}
      </div>

      {/* Lesson & Quiz Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Lesson Card */}
        <div className="lg:col-span-6 rounded-2xl border border-[#E7E3F5] bg-[#FAF9FF] p-6 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#5B3DF5]">
                {activeTopic.title} · {level}
              </span>
              {isLessonCompleted && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#166534]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Completed
                </span>
              )}
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#0F1D3A]">
              {activeTopic.title} Guide
            </h2>
            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
              {levelContent.summary}
            </p>
          </div>

          <div className="space-y-4">
            {levelContent.rules.map((rule) => (
              <div
                key={rule.title}
                className="rounded-xl bg-white border border-[#E7E3F5] p-4 space-y-1.5"
              >
                <h3 className="font-display text-sm font-bold text-[#0F1D3A]">{rule.title}</h3>
                <p className="text-xs text-[#475569] leading-relaxed">{rule.detail}</p>
                <p className="text-xs text-[#0F1D3A] bg-[#F5F3FF] px-3 py-2 rounded-lg font-medium">
                  Example: {rule.example}
                </p>
              </div>
            ))}
          </div>

          {/* Common Mistake Callout */}
          <div className="rounded-xl bg-white border border-[#DFD7FB] p-4 space-y-2">
            <p className="text-xs font-bold text-[#0F1D3A]">Common Mistake to Watch Out For</p>
            <div className="text-xs space-y-1">
              <p className="text-[#991B1B] flex items-center gap-1.5">
                <XCircle className="w-3.5 h-3.5 shrink-0" />
                <span>Avoid: {levelContent.commonMistake.wrong}</span>
              </p>
              <p className="text-[#166534] flex items-center gap-1.5 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>Use: {levelContent.commonMistake.right}</span>
              </p>
            </div>
            <p className="text-xs text-[#475569]">{levelContent.commonMistake.note}</p>
          </div>
        </div>

        {/* Interactive Multiple-Choice Quiz */}
        <div className="lg:col-span-6 rounded-2xl border border-[#E7E3F5] bg-white p-6 space-y-5">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E7E3F5]">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F1D3A]">
                Quick Practice Quiz
              </h2>
              <p className="text-xs text-[#64748B]">
                Select an answer to see instant feedback and explanations
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-[#5B3DF5] tabular-nums">
              {answeredCount} / {levelContent.quiz.length} answered
            </span>
          </div>

          <div className="space-y-6">
            {levelContent.quiz.map((q, qIdx) => {
              const selected = answers[q.id];
              const isAnswered = selected !== undefined;
              const isCorrect = selected === q.correctIndex;

              return (
                <div key={q.id} className="space-y-2.5">
                  <p className="text-sm font-semibold text-[#0F1D3A]">
                    <span className="font-mono text-[#5B3DF5] mr-1.5">0{qIdx + 1}.</span>
                    {q.question}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, idx) => {
                      const isThisSelected = selected === idx;
                      const isThisCorrect = idx === q.correctIndex;

                      let btnStyle =
                        "bg-[#FAF9FF] border-[#E7E3F5] text-[#0F1D3A] hover:border-[#5B3DF5]";
                      if (isAnswered) {
                        if (isThisCorrect) {
                          btnStyle = "bg-[#ECFDF5] border-[#16A34A] text-[#166534] font-semibold";
                        } else if (isThisSelected) {
                          btnStyle = "bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]";
                        } else {
                          btnStyle = "bg-white border-[#E7E3F5] text-[#94A3B8]";
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handleSelectOption(q.id, idx)}
                          className={`text-left px-3.5 py-2.5 rounded-xl border text-xs transition-colors flex items-center justify-between gap-2 ${btnStyle} ${
                            isAnswered ? "cursor-default" : "cursor-pointer"
                          }`}
                        >
                          <span>{opt}</span>
                          {isAnswered && isThisCorrect && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                          )}
                          {isAnswered && isThisSelected && !isThisCorrect && (
                            <XCircle className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                        isCorrect
                          ? "bg-[#ECFDF5] text-[#166534]"
                          : "bg-[#FEF2F2] text-[#991B1B]"
                      }`}
                    >
                      <span className="font-bold">
                        {isCorrect ? "Correct: " : "Not quite: "}
                      </span>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {allAnswered && (
            <div className="rounded-xl bg-[#F5F3FF] border border-[#DFD7FB] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-display font-bold text-sm text-[#0F1D3A] tabular-nums">
                  Quiz Score: {correctCount} / {levelContent.quiz.length} (
                  {Math.round((correctCount / levelContent.quiz.length) * 100)}%)
                </p>
                <p className="text-xs text-[#475569]">
                  Your score and lesson completion have been saved to My Progress.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-[#DFD7FB] text-xs font-semibold text-[#0F1D3A] hover:bg-[#FAF9FF] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Retry
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("progress")}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#0F1D3A] text-white text-xs font-semibold hover:bg-[#182B52] cursor-pointer"
                >
                  View Progress
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
