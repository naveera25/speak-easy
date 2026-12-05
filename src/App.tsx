import { useEffect, useState } from "react";
import { ConversationPractice } from "./components/ConversationPractice";
import { DashboardSection } from "./components/DashboardSection";
import { Footer } from "./components/Footer";
import { GrammarSection } from "./components/GrammarSection";
import { HomeSection } from "./components/HomeSection";
import { Navbar } from "./components/Navbar";
import { ProgressSection } from "./components/ProgressSection";
import { SentenceCorrectionSection } from "./components/SentenceCorrectionSection";
import { SpeakingChallengeSection } from "./components/SpeakingChallengeSection";
import { VocabularySection } from "./components/VocabularySection";
import { useLearningProgress } from "./hooks/useLearningProgress";
import { AppSection } from "./types";

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>("home");
  const {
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
  } = useLearningProgress();

  const handleNavigate = (section: AppSection) => {
    setActiveSection(section);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeSection]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F1D3A]">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activeSection === "home" && (
          <HomeSection
            level={progress.level}
            onSelectLevel={setLevel}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === "dashboard" && (
          <DashboardSection
            progress={progress}
            onSelectLevel={setLevel}
            onUpdateName={setLearnerName}
            onUpdateDailyGoal={setDailyGoalMinutes}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === "conversation" && (
          <ConversationPractice
            level={progress.level}
            onSelectLevel={setLevel}
            onConversationTurn={recordConversationTurn}
          />
        )}

        {activeSection === "vocabulary" && (
          <VocabularySection
            level={progress.level}
            onSelectLevel={setLevel}
            learnedIds={progress.learnedVocabIds}
            favoriteIds={progress.favoriteVocabIds}
            onToggleLearned={toggleLearnedVocab}
            onToggleFavorite={toggleFavoriteVocab}
          />
        )}

        {activeSection === "grammar" && (
          <GrammarSection
            level={progress.level}
            onSelectLevel={setLevel}
            completedGrammarIds={progress.completedGrammarIds}
            onRecordQuiz={recordQuizAttempt}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === "sentence-correction" && (
          <SentenceCorrectionSection
            level={progress.level}
            onSelectLevel={setLevel}
            history={progress.correctionHistory}
            onRecordCorrection={recordCorrection}
          />
        )}

        {activeSection === "speaking" && (
          <SpeakingChallengeSection
            level={progress.level}
            onSelectLevel={setLevel}
            completedSpeakingIds={progress.completedSpeakingIds}
            onMarkComplete={markSpeakingComplete}
          />
        )}

        {activeSection === "progress" && (
          <ProgressSection
            progress={progress}
            onResetProgress={resetProgress}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
