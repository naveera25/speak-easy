import {
  ArrowRight,
  BookOpen,
  Check,
  Flame,
  GraduationCap,
  MessageSquare,
  Mic,
  PenLine,
  Target,
  Trophy,
} from "lucide-react";
import { useState } from "react";
import { GRAMMAR_TOPICS, SPEAKING_CHALLENGES, VOCABULARY_WORDS } from "../data/learningData";
import { AppSection, LearningLevel, LearningProgress } from "../types";

interface DashboardSectionProps {
  progress: LearningProgress;
  onSelectLevel: (level: LearningLevel) => void;
  onUpdateName: (name: string) => void;
  onUpdateDailyGoal: (minutes: number) => void;
  onNavigate: (section: AppSection) => void;
}

const LEVELS: LearningLevel[] = ["Beginner", "Intermediate", "Advanced"];
const GOAL_OPTIONS = [10, 15, 25, 30];

function getLast7Days(): { key: string; label: string }[] {
  const days: { key: string; label: string }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const label = d.toLocaleDateString("en-US", { weekday: "short" });
    days.push({ key: `${y}-${m}-${day}`, label });
  }
  return days;
}

export function DashboardSection({
  progress,
  onSelectLevel,
  onUpdateName,
  onUpdateDailyGoal,
  onNavigate,
}: DashboardSectionProps) {
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(progress.learnerName);

  const totalLessonsCount =
    progress.completedGrammarIds.length + progress.completedSpeakingIds.length;
  const totalAvailableLessons = GRAMMAR_TOPICS.length * 3 + SPEAKING_CHALLENGES.length;

  const avgQuizScore =
    progress.quizHistory.length > 0
      ? Math.round(
          (progress.quizHistory.reduce((sum, q) => sum + q.score / q.total, 0) /
            progress.quizHistory.length) *
            100
        )
      : 0;

  const goalPct = Math.min(
    100,
    Math.round((progress.todayMinutesCompleted / progress.dailyGoalMinutes) * 100)
  );

  const last7Days = getLast7Days();
  const maxDayActivities = Math.max(
    4,
    ...last7Days.map((d) => progress.weeklyActivity[d.key] || 0)
  );

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateName(nameInput);
    setEditingName(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Welcome & Level Bar */}
      <div className="rounded-2xl bg-gradient-to-r from-[#0F1D3A] via-[#172852] to-[#3B26A6] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <p className="text-xs font-medium text-[#D5CCFF]">
            {progress.level} Track · Daily Practice Dashboard
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            {!editingName ? (
              <>
                <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                  Welcome back, {progress.learnerName}
                </h1>
                <button
                  type="button"
                  onClick={() => {
                    setNameInput(progress.learnerName);
                    setEditingName(true);
                  }}
                  className="text-xs font-medium text-[#D5CCFF] hover:text-white underline underline-offset-2 cursor-pointer"
                >
                  Edit name
                </button>
              </>
            ) : (
              <form onSubmit={handleSaveName} className="flex items-center gap-2">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  maxLength={30}
                  aria-label="Your name"
                  className="px-3 py-1.5 rounded-lg bg-white text-[#0F1D3A] text-sm font-medium focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#5B3DF5] text-white text-xs font-semibold cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  Save
                </button>
              </form>
            )}
          </div>
          <p className="mt-2 text-sm text-[#E2DCF8] max-w-xl">
            Stay consistent with a few minutes of conversation, vocabulary, and grammar practice
            each day.
          </p>
        </div>

        <div className="flex flex-col sm:items-end gap-2">
          <span className="text-xs font-medium text-[#D5CCFF]">Active English Level</span>
          <div
            role="group"
            aria-label="Switch learning level"
            className="inline-flex p-1 rounded-xl bg-white/10 border border-white/15"
          >
            {LEVELS.map((lvl) => {
              const active = progress.level === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onSelectLevel(lvl)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active ? "bg-white text-[#0F1D3A]" : "text-white/85 hover:text-white"
                  }`}
                >
                  {lvl}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4-column KPI Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-[#E7E3F5] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#64748B]">Lessons Completed</span>
            <GraduationCap className="w-4 h-4 text-[#5B3DF5]" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-[#0F1D3A] tabular-nums">
            {totalLessonsCount}
            <span className="text-sm font-medium text-[#94A3B8]"> / {totalAvailableLessons}</span>
          </p>
          <p className="mt-1 text-xs text-[#475569]">Grammar & speaking modules</p>
        </div>

        <div className="rounded-2xl border border-[#E7E3F5] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#64748B]">Vocabulary Learned</span>
            <BookOpen className="w-4 h-4 text-[#5B3DF5]" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-[#0F1D3A] tabular-nums">
            {progress.learnedVocabIds.length}
            <span className="text-sm font-medium text-[#94A3B8]">
              {" "}
              / {VOCABULARY_WORDS.length}
            </span>
          </p>
          <p className="mt-1 text-xs text-[#475569]">
            {progress.favoriteVocabIds.length} saved to favourites
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7E3F5] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#64748B]">Quiz Average</span>
            <Trophy className="w-4 h-4 text-[#5B3DF5]" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-[#0F1D3A] tabular-nums">
            {progress.quizHistory.length > 0 ? `${avgQuizScore}%` : "—"}
          </p>
          <p className="mt-1 text-xs text-[#475569]">
            {progress.quizHistory.length} quizzes completed
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7E3F5] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#64748B]">Learning Streak</span>
            <Flame className="w-4 h-4 text-[#5B3DF5]" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-[#0F1D3A] tabular-nums">
            {progress.streakDays} {progress.streakDays === 1 ? "Day" : "Days"}
          </p>
          <p className="mt-1 text-xs text-[#475569]">Keep practicing daily</p>
        </div>
      </div>

      {/* Daily Learning Goal & Weekly Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl border border-[#E7E3F5] bg-[#FAF9FF] p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-[#5B3DF5]" />
                <h2 className="font-display text-lg font-bold text-[#0F1D3A]">
                  Daily Learning Goal
                </h2>
              </div>
              <span className="font-mono text-xs font-semibold text-[#5B3DF5] tabular-nums">
                {progress.todayMinutesCompleted} / {progress.dailyGoalMinutes} min
              </span>
            </div>

            <div className="mt-4 h-3 w-full rounded-full bg-[#E5DFFD] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#5B3DF5] to-[#0F1D3A] transition-all duration-300"
                style={{ width: `${goalPct}%` }}
              />
            </div>

            <p className="mt-3 text-sm text-[#475569]">
              {goalPct >= 100
                ? "You reached today's study goal. Great consistency!"
                : `${Math.max(0, progress.dailyGoalMinutes - progress.todayMinutesCompleted)} minutes left to reach today's goal.`}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E7E3F5]">
            <p className="text-xs font-medium text-[#64748B] mb-2">Adjust daily target</p>
            <div className="flex flex-wrap gap-2">
              {GOAL_OPTIONS.map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => onUpdateDailyGoal(mins)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                    progress.dailyGoalMinutes === mins
                      ? "bg-[#0F1D3A] text-white"
                      : "bg-white border border-[#E7E3F5] text-[#475569] hover:text-[#0F1D3A]"
                  }`}
                >
                  {mins} min/day
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-[#E7E3F5] bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F1D3A]">
                Weekly Progress Overview
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Completed practice sessions over the last 7 days
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("progress")}
              className="text-xs font-semibold text-[#5B3DF5] hover:underline cursor-pointer"
            >
              Full Progress Report
            </button>
          </div>

          <div className="mt-6 grid grid-cols-7 gap-3 items-end h-36 pt-4">
            {last7Days.map((day) => {
              const count = progress.weeklyActivity[day.key] || 0;
              const heightPct = count > 0 ? Math.max(18, Math.round((count / maxDayActivities) * 100)) : 8;
              return (
                <div key={day.key} className="flex flex-col items-center justify-end h-full gap-2">
                  <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                    {count}
                  </span>
                  <div className="w-full max-w-[36px] flex-1 flex items-end">
                    <div
                      className={`w-full rounded-t-lg transition-all duration-300 ${
                        count > 0 ? "bg-[#5B3DF5]" : "bg-[#EDE9FE]"
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-[#475569]">{day.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Practice Actions */}
      <div>
        <h2 className="font-display text-xl font-bold text-[#0F1D3A] mb-4">
          Continue Practicing ({progress.level})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              title: "AI Conversation Practice",
              desc: "Roleplay everyday situations with gentle grammar feedback.",
              section: "conversation" as AppSection,
              icon: MessageSquare,
            },
            {
              title: "Daily Vocabulary & Flashcards",
              desc: "Learn today's word and flip interactive flashcards.",
              section: "vocabulary" as AppSection,
              icon: BookOpen,
            },
            {
              title: "Grammar Lessons & Quizzes",
              desc: "Practice tenses, articles, prepositions, and more.",
              section: "grammar" as AppSection,
              icon: GraduationCap,
            },
            {
              title: "Sentence Correction Tool",
              desc: "Paste any sentence for instant AI correction and natural alternatives.",
              section: "sentence-correction" as AppSection,
              icon: PenLine,
            },
            {
              title: "Daily Speaking Challenge",
              desc: "Practice answering common interview and daily speaking prompts.",
              section: "speaking" as AppSection,
              icon: Mic,
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.title}
                type="button"
                onClick={() => onNavigate(card.section)}
                className="group text-left rounded-2xl border border-[#E7E3F5] bg-white hover:bg-[#FAF9FF] hover:border-[#C7BAFA] p-5 transition-all flex items-start justify-between gap-4 cursor-pointer"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#EDE9FE] text-[#492CD9] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#0F1D3A] group-hover:text-[#492CD9]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#475569] leading-relaxed">{card.desc}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#5B3DF5] shrink-0 mt-1" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
