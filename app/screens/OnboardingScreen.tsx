"use client";

import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import { ONBOARDING_TEXT } from "./OnboardingScreenText";
import GielinorLogo from "../components/GielinorLogo";
import IronmanBadge from "../components/badge/ironmanBadge";
import Image from "next/image";
import Footer from "../components/Footer";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.5,
    ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
  },
};

const PROFILES_KEY = "osrs_iron_profiles";

function readProfiles(): string[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(PROFILES_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistProfile(username: string) {
  const existing = readProfiles();
  if (!existing.includes(username)) {
    localStorage.setItem(PROFILES_KEY, JSON.stringify([...existing, username]));
  }
}

interface OnboardingScreenProps {
  onComplete: (username: string) => void;
}

export default function OnboardingScreen({
  onComplete,
}: OnboardingScreenProps) {
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [savedProfiles, setSavedProfiles] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);
  const [showNewForm, setShowNewForm] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => {
      setSavedProfiles(readProfiles());
      setMounted(true);
    }, 50);
    return () => clearTimeout(id);
  }, []);

  function completeOnboarding(name: string) {
    persistProfile(name);
    setSubmitting(true);
    setTimeout(() => onComplete(name), 600);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) {
      setError(ONBOARDING_TEXT.errors.empty);
      return;
    }
    if (trimmed.length > 12) {
      setError(ONBOARDING_TEXT.errors.tooLong);
      return;
    }
    setError("");
    completeOnboarding(trimmed);
  }

  const hasSaves = mounted && savedProfiles.length > 0;
  const formVisible = !hasSaves || showNewForm;

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden bg-background">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 bg-atmo-gradient" />
      <div className="pointer-events-none absolute inset-0 opacity-30 bg-noise-overlay" />

      {/* Scrollable content area — grows to fill space above footer */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-10">
        {/* Main card */}
        <div className="w-full max-w-2xl bg-card border-[3px] border-border shadow-[inset_2px_2px_0_rgba(255,255,255,0.12),inset_-2px_-2px_0_rgba(0,0,0,0.3),0_8px_48px_rgba(0,0,0,0.55),0_2px_8px_rgba(0,0,0,0.4)]">
          {/* Top ornamental border strip */}
          <div className="h-1 bg-gradient-accent-bar" />

          <div className="px-8 py-10 sm:px-12 sm:py-14">
            {/* Iron skull + logo */}
            <motion.div
              {...fadeUp}
              className="flex flex-col items-center gap-4 mb-8"
            >
              <GielinorLogo size={96} />
              <h1 className="font-display text-center leading-tight tracking-wider text-[clamp(1.5rem,4vw,2.25rem)] text-accent [text-shadow:0_2px_12px_rgba(201,150,42,0.4)]">
                {ONBOARDING_TEXT.hero.titleLines[0]}
                <br />
                {ONBOARDING_TEXT.hero.titleLines[1]}
              </h1>

              {/* Ornamental divider */}
              <div className="flex items-center gap-3 w-full max-w-xs">
                <div className="flex-1 h-px bg-accent/40" />
                <span className="text-accent/70">◆</span>
                <div className="flex-1 h-px bg-accent/40" />
              </div>

              <p className="font-body italic text-center text-lg text-muted-foreground">
                {ONBOARDING_TEXT.hero.tagline}
              </p>
            </motion.div>

            {/* Description */}
            <motion.div {...fadeUp} className="mb-8 space-y-3">
              <p className="font-body leading-relaxed text-base text-card-foreground text-center">
                {ONBOARDING_TEXT.description.p1}
              </p>
              <p className="font-body leading-relaxed text-base text-card-foreground text-center">
                {ONBOARDING_TEXT.description.p2.before}
                <em>{ONBOARDING_TEXT.description.p2.emphasis}</em>
                {ONBOARDING_TEXT.description.p2.after}
              </p>
              <p className="font-body leading-relaxed text-base text-card-foreground text-center">
                {ONBOARDING_TEXT.description.p3}
              </p>
            </motion.div>

            {/* Feature pills */}
            <motion.div {...fadeUp} className="grid gap-3 mb-10 sm:grid-cols-3">
              {ONBOARDING_TEXT.features.map((f) => (
                <div
                  key={f.title}
                  className="p-3 bg-secondary border border-border shadow-[inset_1px_1px_0_rgba(255,255,255,0.06)]"
                >
                  <div className="font-heading  tracking-widest mb-1 flex items-center gap-1.5 text-accent justify-center">
                    <Image src={f.icon} alt={f.title} width={16} height={16} />
                    <span>{f.title}</span>
                  </div>
                  <p className="font-body  leading-snug text-secondary-foreground text-center">
                    {f.desc}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Saved characters */}
            {hasSaves && (
              <motion.div {...fadeUp} className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex-1 h-px bg-border/50" />
                  <span className="font-heading  tracking-[0.2em] text-muted-foreground">
                    {ONBOARDING_TEXT.savedProfiles.sectionLabel}
                  </span>
                  <div className="flex-1 h-px bg-border/50" />
                </div>

                <div className="flex flex-col gap-2 mb-4">
                  {savedProfiles.map((profile) => (
                    <button
                      key={profile}
                      onClick={() => completeOnboarding(profile)}
                      disabled={submitting}
                      className="w-full flex items-center gap-3 p-3 text-left group transition-all duration-150 bg-secondary border border-border shadow-[inset_1px_1px_0_rgba(255,255,255,0.04)] hover:border-accent disabled:opacity-50"
                    >
                      <IronmanBadge size={14} />
                      <span className="font-heading  flex-1 text-card-foreground">
                        {profile}
                      </span>
                      <span className="font-heading  tracking-widest transition-transform duration-150 group-hover:translate-x-0.5 text-accent">
                        {ONBOARDING_TEXT.savedProfiles.continueLabel} →
                      </span>
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setShowNewForm((v) => !v)}
                  className="w-full font-heading  tracking-widest py-2 bg-transparent border border-dashed border-border text-muted-foreground transition-all duration-150 hover:border-muted-foreground hover:text-foreground"
                >
                  {showNewForm
                    ? "▲ HIDE"
                    : `+ ${ONBOARDING_TEXT.savedProfiles.newCharacterLabel}`}
                </button>
              </motion.div>
            )}

            {/* Divider */}
            {formVisible && (
              <motion.div {...fadeUp} className="flex items-center gap-3 mb-8">
                <div className="flex-1 h-px bg-border/50" />
                <span className="font-heading  tracking-[0.2em] text-muted-foreground">
                  {ONBOARDING_TEXT.form.sectionLabel}
                </span>
                <div className="flex-1 h-px bg-border/50" />
              </motion.div>
            )}

            {/* Username form */}
            {formVisible && (
              <motion.form {...fadeUp} onSubmit={handleSubmit}>
                <label
                  className="font-heading block  tracking-widest mb-2 text-muted-foreground"
                  htmlFor="username-input"
                >
                  {ONBOARDING_TEXT.form.usernameLabel}
                </label>

                <div className="relative mb-1">
                  <input
                    id="username-input"
                    type="text"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder={ONBOARDING_TEXT.form.usernamePlaceholder}
                    maxLength={12}
                    autoComplete="off"
                    spellCheck={false}
                    className={`w-full  tracking-wide px-4 py-3 outline-none transition-all duration-200 bg-secondary text-foreground border-2 shadow-[inset_2px_2px_0_rgba(0,0,0,0.25),inset_-1px_-1px_0_rgba(255,255,255,0.05)] focus:border-accent focus:shadow-[inset_2px_2px_0_rgba(0,0,0,0.25),0_0_0_1px_var(--accent)] ${error ? "border-[#9a2222]" : "border-border"}`}
                  />
                </div>

                {error && (
                  <p className="font-body  mb-3 text-[#c04444]">{error}</p>
                )}

                <p className="font-body  mb-6 text-muted-foreground">
                  {ONBOARDING_TEXT.form.helpText}
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full font-heading  tracking-[0.2em] py-3.5 transition-all duration-200 active:scale-[0.98] bg-accent text-accent-foreground border-2 border-border shadow-[inset_2px_2px_0_rgba(255,255,255,0.2),inset_-2px_-2px_0_rgba(0,0,0,0.3),0_4px_12px_rgba(0,0,0,0.3)] cursor-pointer enabled:hover:brightness-110 enabled:hover:-translate-y-px disabled:bg-muted disabled:shadow-none disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting
                    ? ONBOARDING_TEXT.form.submitLoading
                    : ONBOARDING_TEXT.form.submitIdle}
                </button>
              </motion.form>
            )}
          </div>
          {/* end inner padding */}

          {/* Bottom ornamental border strip */}
          <div className="h-1 bg-gradient-accent-bar" />
        </div>
        {/* end card */}
      </main>

      {/* Footer — always pinned to bottom */}
      <div className="relative z-10 shrink-0">
        <Footer />
      </div>
    </div>
  );
}
