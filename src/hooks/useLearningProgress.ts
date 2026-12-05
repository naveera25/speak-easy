import { useCallback, useEffect, useState } from "react";
import {
  LearningLevel,
  LearningProgress,
  QuizAttempt,
  SentenceCorrectionResult,
} from "../types";

const STORAGE_KEY = "speak_easy_progress_v1";

function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

const DEFAULT_PROGRESS: LearningProgress = {
  learnerName: "Learner",
  level: "Beginner",
  dailyGoalMinutes: 15,
  todayMinutesCompleted: 0,
  streakDays: 1,
  lastActiveDate: getTodayKey(),
  completedGrammarIds: [],
  completedSpeakingIds: [],
  learnedVocabIds: [],
  favoriteVocabIds: [],
  quizHistory: [],
  weeklyActivity: {
    [getTodayKey()]: 1,
  },
  correctionHistory: [],
};

function loadInitialProgress(): LearningProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<LearningProgress>;
    const today = getTodayKey();
    const yesterday = getYesterdayKey();

    let streakDays = typeof parsed.streakDays === "number" ? parsed.streakDays : 1;
    let todayMinutesCompleted =
      typeof parsed.todayMinutesCompleted === "number" ? parsed.todayMinutesCompleted : 0;

    if (parsed.lastActiveDate && parsed.lastActiveDate !== today) {
      todayMinutesCompleted = 0;
      if (parsed.lastActiveDate === yesterday) {
        streakDays += 1;
      } else {
        streakDays = 1;
      }
    }

    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      streakDays,
      todayMinutesCompleted,
      lastActiveDate: today,
      completedGrammarIds: Array.isArray(parsed.completedGrammarIds) ? parsed.completedGrammarIds : [],
      completedSpeakingIds: Array.isArray(parsed.completedSpeakingIds) ? parsed.completedSpeakingIds : [],
      learnedVocabIds: Array.isArray(parsed.learnedVocabIds) ? parsed.learnedVocabIds : [],
      favoriteVocabIds: Array.isArray(parsed.favoriteVocabIds) ? parsed.favoriteVocabIds : [],
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
      weeklyActivity: parsed.weeklyActivity && typeof parsed.weeklyActivity === "object" ? parsed.weeklyActivity : { [today]: 1 },
      correctionHistory: Array.isArray(parsed.correctionHistory) ? parsed.correctionHistory : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useLearningProgress() {
  const [progress, setProgress] = useState<LearningProgress>(loadInitialProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  const bumpActivity = useCallback((prev: LearningProgress, minutesToAdd = 3): LearningProgress => {
    const today = getTodayKey();
    return {
      ...prev,
      lastActiveDate: today,
      todayMinutesCompleted: prev.todayMinutesCompleted + minutesToAdd,
      weeklyActivity: {
        ...prev.weeklyActivity,
        [today]: (prev.weeklyActivity[today] || 0) + 1,
      },
    };
  }, []);

  const setLevel = useCallback((level: LearningLevel) => {
    setProgress((prev) => ({ ...prev, level }));
  }, []);

  const setLearnerName = useCallback((learnerName: string) => {
    setProgress((prev) => ({ ...prev, learnerName: learnerName.trim() || "Learner" }));
  }, []);

  const setDailyGoalMinutes = useCallback((minutes: number) => {
    setProgress((prev) => ({ ...prev, dailyGoalMinutes: minutes }));
  }, []);

  const toggleLearnedVocab = useCallback(
    (wordId: string) => {
      setProgress((prev) => {
        const exists = prev.learnedVocabIds.includes(wordId);
        const learnedVocabIds = exists
          ? prev.learnedVocabIds.filter((id) => id !== wordId)
          : [...prev.learnedVocabIds, wordId];
        const next = { ...prev, learnedVocabIds };
        return exists ? next : bumpActivity(next, 2);
      });
    },
    [bumpActivity]
  );

  const toggleFavoriteVocab = useCallback((wordId: string) => {
    setProgress((prev) => {
      const exists = prev.favoriteVocabIds.includes(wordId);
      const favoriteVocabIds = exists
        ? prev.favoriteVocabIds.filter((id) => id !== wordId)
        : [...prev.favoriteVocabIds, wordId];
      return { ...prev, favoriteVocabIds };
    });
  }, []);

  const recordQuizAttempt = useCallback(
    (attempt: Omit<QuizAttempt, "id" | "date">) => {
      setProgress((prev) => {
        const key = `${attempt.topicId}:${attempt.level}`;
        const completedGrammarIds = prev.completedGrammarIds.includes(key)
          ? prev.completedGrammarIds
          : [...prev.completedGrammarIds, key];

        const entry: QuizAttempt = {
          ...attempt,
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          date: new Date().toISOString(),
        };

        const next: LearningProgress = {
          ...prev,
          completedGrammarIds,
          quizHistory: [entry, ...prev.quizHistory].slice(0, 30),
        };
        return bumpActivity(next, 5);
      });
    },
    [bumpActivity]
  );

  const markSpeakingComplete = useCallback(
    (challengeId: string) => {
      setProgress((prev) => {
        const completedSpeakingIds = prev.completedSpeakingIds.includes(challengeId)
          ? prev.completedSpeakingIds
          : [...prev.completedSpeakingIds, challengeId];
        return bumpActivity({ ...prev, completedSpeakingIds }, 4);
      });
    },
    [bumpActivity]
  );

  const recordConversationTurn = useCallback(() => {
    setProgress((prev) => bumpActivity(prev, 2));
  }, [bumpActivity]);

  const recordCorrection = useCallback(
    (result: SentenceCorrectionResult) => {
      setProgress((prev) => {
        const item: SentenceCorrectionResult = {
          ...result,
          id: `${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        const next: LearningProgress = {
          ...prev,
          correctionHistory: [item, ...prev.correctionHistory].slice(0, 12),
        };
        return bumpActivity(next, 2);
      });
    },
    [bumpActivity]
  );

  const resetProgress = useCallback(() => {
    const fresh: LearningProgress = {
      ...DEFAULT_PROGRESS,
      lastActiveDate: getTodayKey(),
      weeklyActivity: { [getTodayKey()]: 1 },
    };
    setProgress(fresh);
  }, []);

  return {
    progress,
    setLevel,
    setLearnerName,
    setDailyGoalMinutes,
    toggleLearnedVocab,
    toggleFavoriteVocab,
    recordQuizAttempt,
    markSpeakingComplete,
    recordConversationTurn,
    recordCorrection,
    resetProgress,
  };
}
