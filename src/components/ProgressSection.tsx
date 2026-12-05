import {
  BookOpen,
  CheckCircle2,
  Flame,
  GraduationCap,
  RotateCcw,
  Trophy,
} from "lucide-react";
import { useState } from "react";
import { GRAMMAR_TOPICS, SPEAKING_CHALLENGES, VOCABULARY_WORDS } from "../data/learningData";
import { AppSection, LearningProgress } from "../types";

interface ProgressSectionProps {
  progress: LearningProgress;
  onResetProgress: () => void;
  onNavigate: (section: AppSection) => void;
}

function getLast7Days(): { key: string; label: string; shortDate: string }[] {
  const days: { key: string; label: string; shortDate: string }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    days.push({
      key: `${y}-${m}-${day}`,
      label: d.toLocaleDateString("en-US", { weekday: "short" }),
      shortDate: `${m}/${day}`,
    });
  }
  return days;
}

export function ProgressSection({
  progress,
  onResetProgress,
  onNavigate,
}: ProgressSectionProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const completedLessons =
    progress.completedGrammarIds.length + progress.completedSpeakingIds.length;
  const totalLessons = GRAMMAR_TOPICS.length * 3 + SPEAKING_CHALLENGES.length;

  const avgQuizScore =
    progress.quizHistory.length > 0
      ? Math.round(
          (progress.quizHistory.reduce((acc, q) => acc + q.score / q.total, 0) /
            progress.quizHistory.length) *
            100
        )
      : 0;

  const bestQuizScore =
    progress.quizHistory.length > 0
      ? Math.max(
          ...progress.quizHistory.map((q) => Math.round((q.score / q.total) * 100))
        )
      : 0;

  const favoriteWords = VOCABULARY_WORDS.filter((w) =>
    progress.favoriteVocabIds.includes(w.id)
  );

  const last7Days = getLast7Days();
  const maxActivity = Math.max(
    4,
    ...last7Days.map((d) => progress.weeklyActivity[d.key] || 0)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E7E3F5]">
        <div>
          <p className="text-sm font-semibold text-[#5B3DF5]">My Progress</p>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#0F1D3A]">
            Learning Progress &amp; Milestones
          </h1>
          <p className="mt-2 text-sm text-[#475569]">
            All lessons, quiz scores, vocabulary, and daily streaks are saved automatically in your
            browser.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E7E3F5] text-xs font-semibold text-[#475569] hover:text-[#0F1D3A] hover:bg-[#FAF9FF] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Progress
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-[#FEF2F2] border border-[#FECACA] px-3 py-1.5 rounded-xl">
              <span className="text-xs font-medium text-[#991B1B]">Clear all saved data?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-2.5 py-1 rounded-lg bg-[#DC2626] text-white text-xs font-semibold cursor-pointer"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-1 rounded-lg bg-white text-[#475569] text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-[#E7E3F5] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[#64748B]">
            <span>Completed Lessons</span>
            <GraduationCap className="w-4 h-4 text-[#5B3DF5]" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-[#0F1D3A] tabular-nums">
            {completedLessons}
            <span className="text-sm text-[#94A3B8]"> / {totalLessons}</span>
          </p>
          <p className="mt-1 text-xs text-[#475569]">
            {progress.completedGrammarIds.length} grammar · {progress.completedSpeakingIds.length}{" "}
            speaking
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7E3F5] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[#64748B]">
            <span>Quiz Scores</span>
            <Trophy className="w-4 h-4 text-[#5B3DF5]" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-[#0F1D3A] tabular-nums">
            {progress.quizHistory.length > 0 ? `${avgQuizScore}%` : "—"}
          </p>
          <p className="mt-1 text-xs text-[#475569] tabular-nums">
            {progress.quizHistory.length > 0
              ? `Best score: ${bestQuizScore}%`
              : "Complete a grammar quiz"}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7E3F5] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[#64748B]">
            <span>Vocabulary Learned</span>
            <BookOpen className="w-4 h-4 text-[#5B3DF5]" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-[#0F1D3A] tabular-nums">
            {progress.learnedVocabIds.length}
            <span className="text-sm text-[#94A3B8]"> / {VOCABULARY_WORDS.length}</span>
          </p>
          <p className="mt-1 text-xs text-[#475569] tabular-nums">
            {progress.favoriteVocabIds.length} saved favourites
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7E3F5] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[#64748B]">
            <span>Daily Streak</span>
            <Flame className="w-4 h-4 text-[#5B3DF5]" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-[#0F1D3A] tabular-nums">
            {progress.streakDays} {progress.streakDays === 1 ? "Day" : "Days"}
          </p>
          <p className="mt-1 text-xs text-[#475569] tabular-nums">
            Today: {progress.todayMinutesCompleted} / {progress.dailyGoalMinutes} min
          </p>
        </div>
      </div>

      {/* Weekly Progress + Favourite Words */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-[#E7E3F5] bg-white p-6">
          <h2 className="font-display text-lg font-bold text-[#0F1D3A]">
            Weekly Progress
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Practice actions completed per day over the past week
          </p>

          <div className="mt-6 grid grid-cols-7 gap-3 items-end h-44 pt-4">
            {last7Days.map((day) => {
              const count = progress.weeklyActivity[day.key] || 0;
              const pct = count > 0 ? Math.max(16, Math.round((count / maxActivity) * 100)) : 8;
              return (
                <div key={day.key} className="flex flex-col items-center justify-end h-full gap-1.5">
                  <span className="font-mono text-xs text-[#0F1D3A] font-semibold tabular-nums">
                    {count}
                  </span>
                  <div className="w-full max-w-[40px] flex-1 flex items-end">
                    <div
                      className={`w-full rounded-t-lg transition-all duration-300 ${
                        count > 0 ? "bg-[#5B3DF5]" : "bg-[#EDE9FE]"
                      }`}
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-[#0F1D3A]">{day.label}</span>
                  <span className="font-mono text-[10px] text-[#64748B] tabular-nums">
                    {day.shortDate}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#E7E3F5] bg-[#FAF9FF] p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[#0F1D3A]">
                Saved Favourite Words
              </h2>
              <button
                type="button"
                onClick={() => onNavigate("vocabulary")}
                className="text-xs font-semibold text-[#5B3DF5] hover:underline cursor-pointer"
              >
                Open Vocabulary
              </button>
            </div>

            {favoriteWords.length === 0 ? (
              <p className="mt-4 text-sm text-[#64748B]">
                You haven&apos;t saved any favourite words yet. Visit Vocabulary to bookmark words
                you want to review.
              </p>
            ) : (
              <div className="mt-4 divide-y divide-[#E7E3F5]">
                {favoriteWords.slice(0, 5).map((w) => (
                  <div key={w.id} className="py-2.5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-[#0F1D3A]">{w.word}</p>
                      <p className="text-xs text-[#475569] truncate max-w-[240px]">{w.meaning}</p>
                    </div>
                    <span className="text-xs font-medium text-[#5B3DF5] shrink-0">{w.level}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quiz Scores Table */}
      <div className="rounded-2xl border border-[#E7E3F5] bg-white p-6">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0F1D3A]">Quiz Score History</h2>
            <p className="text-xs text-[#64748B]">
              Results from your completed grammar practice quizzes
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("grammar")}
            className="text-xs font-semibold text-[#5B3DF5] hover:underline cursor-pointer"
          >
            Take a Grammar Quiz
          </button>
        </div>

        {progress.quizHistory.length === 0 ? (
          <div className="rounded-xl bg-[#FAF9FF] border border-[#E7E3F5] p-6 text-center">
            <CheckCircle2 className="w-7 h-7 text-[#5B3DF5] mx-auto mb-2" />
            <p className="text-sm font-semibold text-[#0F1D3A]">No quiz attempts recorded yet</p>
            <p className="mt-1 text-xs text-[#64748B]">
              Complete any grammar quiz to track your score here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E7E3F5] text-xs text-[#64748B]">
                  <th className="py-2.5 pr-4 font-semibold">Topic</th>
                  <th className="py-2.5 px-4 font-semibold">Level</th>
                  <th className="py-2.5 px-4 font-semibold">Date</th>
                  <th className="py-2.5 pl-4 font-semibold text-right">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E3F5]">
                {progress.quizHistory.map((q) => {
                  const pct = Math.round((q.score / q.total) * 100);
                  return (
                    <tr key={q.id} className="hover:bg-[#FAF9FF]">
                      <td className="py-3 pr-4 font-semibold text-[#0F1D3A]">{q.topicTitle}</td>
                      <td className="py-3 px-4 text-xs text-[#475569]">{q.level}</td>
                      <td className="py-3 px-4 font-mono text-xs text-[#64748B] tabular-nums">
                        {new Date(q.date).toLocaleDateString()}
                      </td>
                      <td className="py-3 pl-4 text-right font-mono text-xs font-bold text-[#0F1D3A] tabular-nums">
                        {q.score} / {q.total} ({pct}%)
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
