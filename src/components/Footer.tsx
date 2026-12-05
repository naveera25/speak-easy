import { CheckCircle2, X } from "lucide-react";
import { useState } from "react";
import { AppSection } from "../types";

interface FooterProps {
  onNavigate: (section: AppSection) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [modal, setModal] = useState<"contact" | "privacy" | null>(null);
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleAboutClick = () => {
    onNavigate("home");
    setTimeout(() => {
      document.getElementById("about-us")?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };

  const handleFeaturesClick = () => {
    onNavigate("home");
    setTimeout(() => {
      document.getElementById("features-overview")?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(contactEmail.trim())) {
      setContactError("Please enter a valid email address.");
      return;
    }
    if (contactMessage.trim().length < 5) {
      setContactError("Please write a short message before sending.");
      return;
    }
    setContactError(null);
    setContactSubmitted(true);
  };

  return (
    <footer className="bg-[#0F1D3A] text-white border-t border-[#1E2E52]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <span className="font-display text-xl font-extrabold tracking-tight text-white">
              SPEAK EASY
            </span>
            <p className="mt-2 text-sm text-[#CBD5E1] max-w-sm leading-relaxed">
              Speak Better. Learn Faster. Communicate With Confidence.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
            <div>
              <p className="font-display font-semibold text-white mb-3">Platform</p>
              <ul className="space-y-2 text-[#CBD5E1]">
                <li>
                  <button
                    type="button"
                    onClick={handleAboutClick}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleFeaturesClick}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Learning Features
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-display font-semibold text-white mb-3">Practice</p>
              <ul className="space-y-2 text-[#CBD5E1]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate("conversation")}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    AI Conversation
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate("sentence-correction")}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Sentence Correction
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-display font-semibold text-white mb-3">Study</p>
              <ul className="space-y-2 text-[#CBD5E1]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate("vocabulary")}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Vocabulary
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate("grammar")}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Grammar
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-display font-semibold text-white mb-3">Support</p>
              <ul className="space-y-2 text-[#CBD5E1]">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setContactSubmitted(false);
                      setContactError(null);
                      setModal("contact");
                    }}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Contact Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setModal("privacy")}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>© {new Date().getFullYear()} SPEAK EASY. All rights reserved.</p>
          <p>Interactive English learning for beginners, students, and job seekers.</p>
        </div>
      </div>

      {/* Modal for Contact Us & Privacy Policy */}
      {modal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1429]/60 backdrop-blur-xs p-4"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white text-[#0F1D3A] border border-[#E7E3F5] p-6 shadow-xl">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E7E3F5]">
              <h3 className="font-display text-lg font-bold">
                {modal === "contact" ? "Contact Us" : "Privacy Policy"}
              </h3>
              <button
                type="button"
                onClick={() => setModal(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-[#64748B] hover:bg-[#F5F3FF] hover:text-[#0F1D3A] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {modal === "contact" ? (
              <div className="mt-4">
                {contactSubmitted ? (
                  <div className="rounded-xl bg-[#F0ECFE] p-5 text-center">
                    <CheckCircle2 className="w-8 h-8 text-[#5B3DF5] mx-auto mb-2" />
                    <p className="font-display font-bold text-[#0F1D3A]">
                      Message received
                    </p>
                    <p className="mt-1 text-sm text-[#475569]">
                      Thank you for reaching out to SPEAK EASY. We appreciate your feedback.
                    </p>
                    <button
                      type="button"
                      onClick={() => setModal(null)}
                      className="mt-4 px-4 py-2 rounded-lg bg-[#0F1D3A] text-white text-xs font-semibold cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#0F1D3A] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#D9D2F2] text-sm focus:outline-none focus:border-[#5B3DF5]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-msg"
                        className="block text-xs font-semibold text-[#0F1D3A] mb-1.5"
                      >
                        How can we help?
                      </label>
                      <textarea
                        id="contact-msg"
                        rows={4}
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="Share a question, topic request, or feedback..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#D9D2F2] text-sm focus:outline-none focus:border-[#5B3DF5]"
                      />
                    </div>
                    {contactError && (
                      <p className="text-xs font-medium text-[#DC2626]">{contactError}</p>
                    )}
                    <div className="flex justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setModal(null)}
                        className="px-4 py-2 rounded-lg text-xs font-semibold text-[#475569] hover:bg-[#F5F3FF] cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-lg bg-[#0F1D3A] text-white text-xs font-semibold hover:bg-[#182B52] cursor-pointer"
                      >
                        Send Message
                      </button>
                    </div>
                  </form>
                )}
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-sm text-[#475569] leading-relaxed">
                <p>
                  SPEAK EASY stores your learning progress, quiz scores, daily streak, and saved
                  favourite vocabulary directly in your browser using local storage.
                </p>
                <p>
                  When you use AI Conversation Practice, Sentence Correction, or Speaking Feedback,
                  your practice text is sent securely through our server endpoint to generate
                  educational feedback. No personal passwords or payment details are collected.
                </p>
                <p>
                  You can clear your saved learning progress at any time from the My Progress page.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
