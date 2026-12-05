export type LearningLevel = "Beginner" | "Intermediate" | "Advanced";

export type AppSection =
  | "home"
  | "dashboard"
  | "conversation"
  | "vocabulary"
  | "grammar"
  | "sentence-correction"
  | "speaking"
  | "progress";

export interface VocabularyWord {
  id: string;
  word: string;
  partOfSpeech: string;
  pronunciation: string;
  meaning: string;
  example: string;
  synonyms: string[];
  level: LearningLevel;
}

export type GrammarTopicId =
  | "tenses"
  | "articles"
  | "prepositions"
  | "pronouns"
  | "sentence-formation"
  | "helping-verbs";

export interface GrammarQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GrammarLevelContent {
  summary: string;
  rules: { title: string; detail: string; example: string }[];
  commonMistake: { wrong: string; right: string; note: string };
  quiz: GrammarQuestion[];
}

export interface GrammarTopic {
  id: GrammarTopicId;
  title: string;
  shortDesc: string;
  levels: Record<LearningLevel, GrammarLevelContent>;
}

export interface ConversationTopic {
  id: string;
  title: string;
  description: string;
  starterPrompts: Record<LearningLevel, string[]>;
  aiOpening: Record<LearningLevel, string>;
}

export interface SpeakingChallenge {
  id: string;
  title: string;
  prompt: string;
  category: string;
  tips: Record<LearningLevel, string[]>;
  usefulPhrases: Record<LearningLevel, string[]>;
}

export interface QuizAttempt {
  id: string;
  topicId: GrammarTopicId;
  topicTitle: string;
  level: LearningLevel;
  score: number;
  total: number;
  date: string;
}

export interface SentenceCorrectionResult {
  id?: string;
  originalSentence: string;
  correctedSentence: string;
  isAlreadyCorrect: boolean;
  grammarFocus: string;
  explanation: string;
  naturalAlternative: string;
  createdAt?: string;
}

export interface ConversationFeedback {
  reply: string;
  hasMistake: boolean;
  correction: string;
  explanation: string;
  naturalAlternative: string;
  encouragement: string;
}

export interface SpeakingFeedback {
  strengths: string;
  grammarFeedback: string;
  polishedVersion: string;
  keyVocabulary: string[];
  encouragement: string;
}

export interface LearningProgress {
  learnerName: string;
  level: LearningLevel;
  dailyGoalMinutes: number;
  todayMinutesCompleted: number;
  streakDays: number;
  lastActiveDate: string;
  completedGrammarIds: string[]; // format: `${topicId}:${level}`
  completedSpeakingIds: string[];
  learnedVocabIds: string[];
  favoriteVocabIds: string[];
  quizHistory: QuizAttempt[];
  weeklyActivity: Record<string, number>; // YYYY-MM-DD -> activities completed
  correctionHistory: SentenceCorrectionResult[];
}
