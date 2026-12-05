import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Search,
  Volume2,
} from "lucide-react";
import { useMemo, useState } from "react";
import { VOCABULARY_WORDS } from "../data/learningData";
import { LearningLevel } from "../types";
import { speakText } from "../utils/speech";

interface VocabularySectionProps {
  level: LearningLevel;
  onSelectLevel: (level: LearningLevel) => void;
  learnedIds: string[];
  favoriteIds: string[];
  onToggleLearned: (wordId: string) => void;
  onToggleFavorite: (wordId: string) => void;
}

const LEVELS: LearningLevel[] = ["Beginner", "Intermediate", "Advanced"];

export function VocabularySection({
  level,
  onSelectLevel,
  learnedIds,
  favoriteIds,
  onToggleLearned,
  onToggleFavorite,
}: VocabularySectionProps) {
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [filterMode, setFilterMode] = useState<"all" | "favorites" | "learned">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const levelWords = useMemo(
    () => VOCABULARY_WORDS.filter((w) => w.level === level),
    [level]
  );

  // Deterministic Word of the Day per level
  const dailyWord = useMemo(() => {
    const dayOfMonth = new Date().getDate();
    return levelWords[dayOfMonth % levelWords.length] ?? levelWords[0];
  }, [levelWords]);

  const safeIndex = cardIndex % levelWords.length;
  const activeCard = levelWords[safeIndex] ?? levelWords[0];

  const filteredList = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return levelWords.filter((w) => {
      if (filterMode === "favorites" && !favoriteIds.includes(w.id)) return false;
      if (filterMode === "learned" && !learnedIds.includes(w.id)) return false;
      if (
        query &&
        !w.word.toLowerCase().includes(query) &&
        !w.meaning.toLowerCase().includes(query)
      ) {
        return false;
      }
      return true;
    });
  }, [levelWords, filterMode, favoriteIds, learnedIds, searchQuery]);

  const handleLevelSwitch = (lvl: LearningLevel) => {
    onSelectLevel(lvl);
    setCardIndex(0);
    setIsFlipped(false);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCardIndex((prev) => (prev - 1 + levelWords.length) % levelWords.length);
  };

  const handleNext = () => {
    setIsFlipped(false);
    setCardIndex((prev) => (prev + 1) % levelWords.length);
  };

  const isDailyFav = favoriteIds.includes(dailyWord.id);
  const isDailyLearned = learnedIds.includes(dailyWord.id);
  const isCardFav = favoriteIds.includes(activeCard.id);
  const isCardLearned = learnedIds.includes(activeCard.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-[#E7E3F5]">
        <div>
          <p className="text-sm font-semibold text-[#5B3DF5]">Daily Vocabulary</p>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#0F1D3A]">
            Build Your Everyday Word Bank
          </h1>
          <p className="mt-2 text-sm text-[#475569] max-w-2xl">
            Study today&apos;s featured word, flip interactive flashcards to test your memory, and
            save favourite words for quick review.
          </p>
        </div>

        <div
          role="group"
          aria-label="Vocabulary level"
          className="inline-flex p-1 rounded-xl bg-[#F0ECFE] border border-[#DFD7FB] self-start"
        >
          {LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => handleLevelSwitch(lvl)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                level === lvl ? "bg-[#0F1D3A] text-white" : "text-[#475569] hover:text-[#0F1D3A]"
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Top Row: Word of the Day + Interactive Flashcard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Daily Word Spotlight */}
        <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#0F1D3A] to-[#2B1F70] text-white p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[#D5CCFF]">
                Word of the Day · {dailyWord.level}
              </span>
              <button
                type="button"
                onClick={() => speakText(dailyWord.word)}
                aria-label={`Listen to pronunciation of ${dailyWord.word}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Listen
              </button>
            </div>

            <div className="mt-5">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                {dailyWord.word}
              </h2>
              <p className="mt-1 font-mono text-sm text-[#D5CCFF]">
                {dailyWord.pronunciation} · {dailyWord.partOfSpeech}
              </p>
            </div>

            <div className="mt-5 space-y-3 text-sm">
              <div>
                <p className="text-xs font-medium text-[#CBD5E1]">Simple Meaning</p>
                <p className="mt-0.5 text-white leading-relaxed">{dailyWord.meaning}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#CBD5E1]">Example Sentence</p>
                <p className="mt-0.5 text-[#EDE9FE] italic">&ldquo;{dailyWord.example}&rdquo;</p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#CBD5E1]">Synonyms</p>
                <p className="mt-0.5 text-white">{dailyWord.synonyms.join(", ")}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onToggleLearned(dailyWord.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                isDailyLearned
                  ? "bg-white text-[#0F1D3A]"
                  : "bg-white/15 text-white hover:bg-white/25"
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isDailyLearned ? "Learned" : "Mark as Learned"}
            </button>
            <button
              type="button"
              onClick={() => onToggleFavorite(dailyWord.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                isDailyFav
                  ? "bg-[#5B3DF5] text-white"
                  : "bg-white/15 text-white hover:bg-white/25"
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              {isDailyFav ? "Saved Favourite" : "Save Favourite"}
            </button>
          </div>
        </div>

        {/* Interactive Flashcard Deck */}
        <div className="lg:col-span-7 rounded-2xl border border-[#E7E3F5] bg-[#FAF9FF] p-6 sm:p-7 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F1D3A]">
                Interactive Flashcards
              </h2>
              <p className="text-xs text-[#64748B]">
                Click the card to flip between word and meaning
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-[#5B3DF5] tabular-nums">
              Card {safeIndex + 1} of {levelWords.length}
            </span>
          </div>

          {/* 3D Flip Container */}
          <div className="perspective-1000 w-full">
            <div
              role="button"
              tabIndex={0}
              aria-label={`Flashcard for ${activeCard.word}. Click or press Enter to flip.`}
              onClick={() => setIsFlipped((prev) => !prev)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setIsFlipped((prev) => !prev);
                }
              }}
              className={`relative w-full min-h-[250px] transition-transform duration-500 transform-style-3d cursor-pointer ${
                isFlipped ? "rotate-y-180" : ""
              }`}
            >
              {/* Front Side */}
              <div className="absolute inset-0 backface-hidden rounded-2xl bg-white border border-[#DFD7FB] p-6 sm:p-8 flex flex-col items-center justify-center text-center shadow-xs">
                <p className="text-xs font-medium text-[#64748B]">
                  {activeCard.partOfSpeech} · {activeCard.level}
                </p>
                <p className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#0F1D3A]">
                  {activeCard.word}
                </p>
                <p className="mt-2 font-mono text-sm text-[#5B3DF5]">
                  {activeCard.pronunciation}
                </p>
                <p className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                  <RotateCw className="w-3.5 h-3.5" />
                  Tap card to reveal meaning &amp; example
                </p>
              </div>

              {/* Back Side */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-white border border-[#5B3DF5] p-6 sm:p-8 flex flex-col justify-center text-left shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xl font-bold text-[#0F1D3A]">
                    {activeCard.word}
                  </span>
                  <span className="font-mono text-xs text-[#5B3DF5]">
                    {activeCard.pronunciation}
                  </span>
                </div>
                <p className="mt-3 text-sm text-[#0F1D3A] leading-relaxed">
                  <span className="font-semibold">Meaning: </span>
                  {activeCard.meaning}
                </p>
                <p className="mt-2 text-sm text-[#475569] italic">
                  &ldquo;{activeCard.example}&rdquo;
                </p>
                <p className="mt-3 text-xs text-[#64748B]">
                  <span className="font-semibold text-[#0F1D3A]">Synonyms: </span>
                  {activeCard.synonyms.join(" · ")}
                </p>
              </div>
            </div>
          </div>

          {/* Flashcard Controls */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous flashcard"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-[#E7E3F5] text-xs font-semibold text-[#0F1D3A] hover:bg-[#F0ECFE] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Prev
              </button>
              <button
                type="button"
                onClick={() => setIsFlipped((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E7E3F5] text-xs font-semibold text-[#0F1D3A] hover:bg-[#F0ECFE] cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
                Flip
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next flashcard"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-[#E7E3F5] text-xs font-semibold text-[#0F1D3A] hover:bg-[#F0ECFE] cursor-pointer"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => speakText(`${activeCard.word}. ${activeCard.example}`)}
                aria-label={`Pronounce ${activeCard.word}`}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-[#E7E3F5] text-xs font-semibold text-[#5B3DF5] hover:bg-[#F0ECFE] cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                Hear
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleFavorite(activeCard.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  isCardFav
                    ? "bg-[#5B3DF5] text-white"
                    : "bg-white border border-[#E7E3F5] text-[#0F1D3A] hover:bg-[#F0ECFE]"
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                {isCardFav ? "Favourited" : "Favourite"}
              </button>
              <button
                type="button"
                onClick={() => onToggleLearned(activeCard.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  isCardLearned
                    ? "bg-[#16A34A] text-white"
                    : "bg-[#0F1D3A] text-white hover:bg-[#182B52]"
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {isCardLearned ? "Learned" : "Mark Learned"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Vocabulary Library */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F0ECFE] border border-[#DFD7FB] self-start">
            {(
              [
                { id: "all", label: `All (${levelWords.length})` },
                {
                  id: "favorites",
                  label: `Favourites (${levelWords.filter((w) => favoriteIds.includes(w.id)).length})`,
                },
                {
                  id: "learned",
                  label: `Learned (${levelWords.filter((w) => learnedIds.includes(w.id)).length})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterMode(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  filterMode === tab.id
                    ? "bg-white text-[#0F1D3A] shadow-xs"
                    : "text-[#475569] hover:text-[#0F1D3A]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search words or meanings..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-[#DFD7FB] text-sm text-[#0F1D3A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#5B3DF5]"
            />
          </div>
        </div>

        {filteredList.length === 0 ? (
          <div className="rounded-2xl border border-[#E7E3F5] bg-[#FAF9FF] p-8 text-center">
            <p className="font-display font-bold text-[#0F1D3A]">No matching words found</p>
            <p className="mt-1 text-sm text-[#64748B]">
              Try clearing your search or switching back to All words.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredList.map((item) => {
              const fav = favoriteIds.includes(item.id);
              const learned = learnedIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#E7E3F5] bg-white p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#0F1D3A]">
                          {item.word}
                        </h3>
                        <p className="font-mono text-xs text-[#5B3DF5]">
                          {item.pronunciation} · {item.partOfSpeech}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakText(item.word)}
                        aria-label={`Listen to ${item.word}`}
                        className="p-2 rounded-lg bg-[#FAF9FF] text-[#5B3DF5] hover:bg-[#EDE9FE] transition-colors cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="mt-3 text-sm text-[#0F1D3A]">{item.meaning}</p>
                    <p className="mt-2 text-xs text-[#475569] italic">
                      &ldquo;{item.example}&rdquo;
                    </p>
                    <p className="mt-2 text-xs text-[#64748B]">
                      <span className="font-semibold text-[#0F1D3A]">Synonyms: </span>
                      {item.synonyms.join(", ")}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E7E3F5] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(item.id)}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                        fav
                          ? "bg-[#EDE9FE] text-[#492CD9]"
                          : "text-[#64748B] hover:bg-[#FAF9FF] hover:text-[#0F1D3A]"
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      {fav ? "Saved" : "Save"}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleLearned(item.id)}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                        learned
                          ? "bg-[#DCFCE7] text-[#166534]"
                          : "text-[#0F1D3A] bg-[#FAF9FF] hover:bg-[#EDE9FE]"
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {learned ? "Learned" : "Mark Learned"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
