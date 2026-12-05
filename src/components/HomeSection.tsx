import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  MessageSquare,
  Mic,
  PenLine,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";
import { AppSection, LearningLevel } from "../types";

interface HomeSectionProps {
  level: LearningLevel;
  onSelectLevel: (level: LearningLevel) => void;
  onNavigate: (section: AppSection) => void;
}

const LEVELS: LearningLevel[] = ["Beginner", "Intermediate", "Advanced"];

const FEATURES: {
  number: string;
  title: string;
  description: string;
  outcome: string;
  section: AppSection;
  icon: typeof MessageSquare;
  spanWide?: boolean;
}[] = [
  {
    number: "01.",
    title: "AI Conversation Practice",
    description:
      "Chat naturally about daily life, shopping, restaurants, office work, travel, and job interviews with polite grammar guidance.",
    outcome: "Practice 7 real-world scenarios",
    section: "conversation",
    icon: MessageSquare,
    spanWide: true,
  },
  {
    number: "02.",
    title: "Daily Vocabulary & Flashcards",
    description:
      "Learn new words every day with pronunciation guides, spoken audio, clear examples, and interactive flip flashcards.",
    outcome: "Save favourite words for review",
    section: "vocabulary",
    icon: BookOpen,
  },
  {
    number: "03.",
    title: "Grammar Lessons & Quizzes",
    description:
      "Master tenses, articles, prepositions, pronouns, sentence formation, and helping verbs with instant quiz explanations.",
    outcome: "6 core grammar modules",
    section: "grammar",
    icon: GraduationCap,
  },
  {
    number: "04.",
    title: "AI Sentence Correction",
    description:
      "Type any English sentence to see the corrected version, an easy explanation of the mistake, and a more natural phrasing.",
    outcome: "Instant AI writing feedback",
    section: "sentence-correction",
    icon: PenLine,
  },
  {
    number: "05.",
    title: "Daily Speaking Challenges",
    description:
      "Answer daily speaking topics using microphone dictation or text, and receive structured coaching to sound clearer.",
    outcome: "Interview and daily fluency prompts",
    section: "speaking",
    icon: Mic,
  },
  {
    number: "06.",
    title: "Progress & Streak Tracker",
    description:
      "Track completed lessons, quiz scores, learned vocabulary, daily streaks, and weekly activity saved in your browser.",
    outcome: "Stay consistent every day",
    section: "progress",
    icon: TrendingUp,
    spanWide: true,
  },
];

export function HomeSection({ level, onSelectLevel, onNavigate }: HomeSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [aboutImgFailed, setAboutImgFailed] = useState(false);

  const scrollToFeatures = () => {
    const el = document.getElementById("features-overview");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#FAF9FF] to-[#F4F1FE] border-b border-[#E7E3F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#5B3DF5] mb-3">
                Speak Better. Learn Faster. Communicate With Confidence.
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#0F1D3A] leading-[1.1] [text-wrap:balance]">
                Speak English With Confidence
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl">
                Improve your English every day with interactive lessons, AI conversations and fun
                practice activities.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate("dashboard")}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#0F1D3A] to-[#492CD9] hover:from-[#182B52] hover:to-[#5B3DF5] transition-all duration-150 shadow-sm cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B3DF5]"
                >
                  Start Learning
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={scrollToFeatures}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold text-[#0F1D3A] bg-white border border-[#D9D2F2] hover:bg-[#F8F7FF] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B3DF5]"
                >
                  Explore Features
                </button>
              </div>

              {/* Level Selector */}
              <div className="mt-8 pt-6 border-t border-[#E7E3F5]">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-medium text-[#64748B]">Your learning level</span>
                  <div
                    role="group"
                    aria-label="Select English learning level"
                    className="inline-flex items-center p-1 rounded-lg bg-[#EDE9FE]/70 border border-[#DFD7FB]"
                  >
                    {LEVELS.map((lvl) => {
                      const active = level === lvl;
                      return (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => onSelectLevel(lvl)}
                          className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            active
                              ? "bg-[#0F1D3A] text-white shadow-xs"
                              : "text-[#475569] hover:text-[#0F1D3A]"
                          }`}
                        >
                          {lvl}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-stretch">
              <div className="w-full rounded-2xl bg-white border border-[#E7E3F5] p-3 sm:p-4 shadow-sm flex items-center justify-center overflow-hidden">
                {!heroImgFailed ? (
                  <img
                    src="/src/assets/images/hero_english_communication_1796290976328.jpg"
                    alt="Two learners having an engaging English conversation at a study desk"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full min-h-[260px] max-h-[420px] object-cover rounded-xl"
                  />
                ) : (
                  <div className="w-full min-h-[300px] rounded-xl bg-gradient-to-br from-[#F0ECFE] via-white to-[#EDE9FE] flex flex-col items-center justify-center p-8 text-center">
                    <MessageSquare className="w-12 h-12 text-[#5B3DF5] mb-3" />
                    <p className="font-display font-bold text-lg text-[#0F1D3A]">
                      Interactive English Practice
                    </p>
                    <p className="text-sm text-[#475569] mt-1 max-w-xs">
                      Conversations, vocabulary flashcards, grammar quizzes, and speaking fluency.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Full-width 4-column audience strip */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: "English Beginners",
                detail: "Step-by-step explanations in simple, welcoming language.",
              },
              {
                title: "College Students",
                detail: "Build academic vocabulary, clear grammar, and presentation skills.",
              },
              {
                title: "Job Seekers",
                detail: "Practice confident answers and polite workplace phrasing.",
              },
              {
                title: "Interview Candidates",
                detail: "Rehearse real interview questions with AI feedback.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl bg-white border border-[#E7E3F5] px-5 py-4"
              >
                <p className="font-display text-sm font-bold text-[#0F1D3A]">{item.title}</p>
                <p className="mt-1 text-xs text-[#475569] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Features Section */}
      <section id="features-overview" className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#5B3DF5]">Learning Features</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1D3A] [text-wrap:balance]">
              Everything you need to practice English daily
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">
              Every module adapts to your chosen level—{level}—so you never feel overwhelmed and
              always see measurable progress.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <button
                  key={feature.title}
                  type="button"
                  onClick={() => onNavigate(feature.section)}
                  className={`group text-left rounded-2xl border border-[#E7E3F5] bg-[#FAF9FF] hover:bg-white hover:border-[#C7BAFA] p-6 transition-all duration-150 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B3DF5] ${
                    feature.spanWide ? "lg:col-span-2" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs font-semibold text-[#5B3DF5]">
                        {feature.number}
                      </span>
                      <span className="w-9 h-9 rounded-xl bg-[#EDE9FE] text-[#492CD9] flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#0F1D3A] group-hover:text-[#492CD9] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E7E3F5] flex items-center justify-between text-xs font-semibold text-[#0F1D3A]">
                    <span className="text-[#64748B] font-medium">{feature.outcome}</span>
                    <span className="inline-flex items-center gap-1 text-[#5B3DF5] group-hover:translate-x-0.5 transition-transform">
                      Open
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about-us" className="bg-[#F6F4FF] border-t border-[#E7E3F5] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex items-stretch">
              <div className="w-full rounded-2xl bg-white border border-[#E7E3F5] p-3 shadow-sm overflow-hidden flex items-center justify-center">
                {!aboutImgFailed ? (
                  <img
                    src="/src/assets/images/about_learning_community_1796290979005.jpg"
                    alt="Students and job seekers practicing English speaking and writing together"
                    referrerPolicy="no-referrer"
                    onError={() => setAboutImgFailed(true)}
                    className="w-full h-full min-h-[260px] max-h-[380px] object-cover rounded-xl"
                  />
                ) : (
                  <div className="w-full min-h-[280px] rounded-xl bg-gradient-to-br from-[#EDE9FE] to-white flex flex-col items-center justify-center p-8 text-center">
                    <GraduationCap className="w-12 h-12 text-[#0F1D3A] mb-3" />
                    <p className="font-display font-bold text-lg text-[#0F1D3A]">
                      Built for Real-World Fluency
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#5B3DF5]">About SPEAK EASY</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1D3A] [text-wrap:balance]">
                Beginner-friendly English learning designed for everyday confidence
              </h2>
              <p className="mt-4 text-base text-[#475569] leading-relaxed">
                SPEAK EASY helps learners improve English communication through interactive,
                judgment-free practice. Instead of memorizing dry rules alone, you practice real
                conversations, learn useful vocabulary, check your sentences with AI explanations,
                and speak aloud at your own pace.
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  "Polite, easy-to-understand grammar explanations for every mistake",
                  "Three clear levels—Beginner, Intermediate, and Advanced—that grow with you",
                  "Progress, streaks, and favourite words saved automatically in your browser",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#0F1D3A]">
                    <CheckCircle2 className="w-4 h-4 text-[#5B3DF5] mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onNavigate("conversation")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#0F1D3A] hover:bg-[#182B52] transition-colors cursor-pointer"
                >
                  Try AI Conversation Practice
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
