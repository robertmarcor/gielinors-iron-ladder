"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FUTURE_GOALS } from "../lib/goalData";
import { PLAYER_DATA } from "../lib/playerData";
import CharacterPanel from "../components/CharacterPanel";
import GoalsPanel from "../components/GoalsPanel";
import PreviewPanel from "../components/PreviewPanel";
import NavBar, { NavTab } from "../components/NavBar";
import TipsPanel from "../components/TipsPanel";
import GearMapPanel from "../components/GearMapPanel";
import CommunityPanel from "../components/CommunityPanel";
import Footer from "../components/Footer";
import Image from "next/image";
import IronmanBadge from "../components/badge/ironmanBadge";

interface DashboardProps {
  username: string;
  onReset: () => void;
}

type MobileView = "goals" | "preview";

const MOBILE_TABS: { id: NavTab; icon: string; label: string }[] = [
  { id: "adviser", icon: "📋", label: "Adviser" },
  { id: "tips", icon: "💡", label: "Tips" },
  { id: "gearmap", icon: "🗺", label: "Gear Map" },
  { id: "community", icon: "🌍", label: "Community" },
];

export default function Dashboard({ username, onReset }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<NavTab>("adviser");
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(
    PLAYER_DATA.activeGoalId,
  );
  const [activeGoalId, setActiveGoalId] = useState<string>(
    PLAYER_DATA.activeGoalId,
  );
  const [mobileView, setMobileView] = useState<MobileView>("goals");
  const [avatarSrc, setAvatarSrc] = useState<string | null>(null);
  useEffect(() => {
    const id = setTimeout(() => {
      setAvatarSrc(localStorage.getItem("gielinor_avatar") ?? null);
    }, 50);
    return () => clearTimeout(id);
  }, []);

  const selectedGoal =
    FUTURE_GOALS.find((g) => g.id === selectedGoalId) ?? null;

  function handleSelectGoal(id: string) {
    setSelectedGoalId(id);
    setMobileView("preview");
  }

  function handleTabChange(tab: NavTab) {
    setActiveTab(tab);
    if (tab !== "adviser") setMobileView("goals");
  }

  return (
    <>
      <div className="flex flex-col h-screen overflow-hidden bg-background">
        {/* ── WIP Banner ──────────────────────────────────────────────────────── */}
        <div className="shrink-0 flex items-center justify-center gap-2 h-6 bg-amber-900/70 border-b border-amber-700/60 px-4">
          <span className=" leading-none">🚧</span>
          <span className="font-heading text-xs  tracking-[0.18em] text-amber-300/90">
            WORK IN PROGRESS — MORE COMING SOON
          </span>
          <span className=" leading-none">🚧</span>
        </div>

        <NavBar
          username={username}
          activeTab={activeTab}
          onTabChange={handleTabChange}
          onReset={onReset}
        />

        {/* ── Non-adviser tabs (full-width) ────────────────────────────────────── */}
        {activeTab === "tips" && (
          <div className="flex-1 overflow-hidden flex flex-col">
            <TipsPanel />
          </div>
        )}
        {activeTab === "gearmap" && (
          <div className="flex-1 overflow-hidden flex flex-col">
            <GearMapPanel />
          </div>
        )}
        {activeTab === "community" && (
          <div className="flex-1 overflow-hidden flex flex-col">
            <CommunityPanel />
          </div>
        )}

        {/* ── Activity Adviser ─────────────────────────────────────────────────── */}
        {activeTab === "adviser" && (
          <>
            {/* Desktop: 3-column */}
            <div className="hidden lg:grid flex-1 overflow-hidden grid-cols-[260px_1fr_320px]">
              <CharacterPanel
                username={username}
                activeGoalId={activeGoalId}
                onResetUser={onReset}
              />
              <GoalsPanel
                selectedGoalId={selectedGoalId}
                activeGoalId={activeGoalId}
                onSelectGoal={(id) => setSelectedGoalId(id)}
              />
              <PreviewPanel
                goal={selectedGoal}
                activeGoalId={activeGoalId}
                onSetActiveGoal={setActiveGoalId}
              />
            </div>

            {/* Tablet: 2-column + slide-in overlay */}
            <div className="hidden md:grid lg:hidden flex-1 overflow-hidden grid-cols-[220px_1fr]">
              <CharacterPanel
                username={username}
                activeGoalId={activeGoalId}
                onResetUser={onReset}
              />
              <GoalsPanel
                selectedGoalId={selectedGoalId}
                activeGoalId={activeGoalId}
                onSelectGoal={(id) => setSelectedGoalId(id)}
              />

              <AnimatePresence>
                {selectedGoalId && (
                  <motion.div
                    key="preview-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-40 flex bg-black/60 backdrop-blur-sm"
                    onClick={(e) => {
                      if (e.target === e.currentTarget) setSelectedGoalId(null);
                    }}
                  >
                    <motion.div
                      initial={{ x: "100%" }}
                      animate={{ x: 0 }}
                      exit={{ x: "100%" }}
                      transition={{
                        duration: 0.3,
                        ease: [0.22, 1, 0.36, 1] as [
                          number,
                          number,
                          number,
                          number,
                        ],
                      }}
                      className="ml-auto w-[360px] h-full overflow-hidden shadow-[-4px_0_24px_rgba(0,0,0,0.5)]"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <PreviewPanel
                        goal={selectedGoal}
                        onBack={() => setSelectedGoalId(null)}
                        isMobileStack
                        activeGoalId={activeGoalId}
                        onSetActiveGoal={setActiveGoalId}
                      />
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile: stacked layout */}
            <div className="flex md:hidden flex-col flex-1 overflow-hidden">
              {/* Character banner */}
              <div className="shrink-0 flex items-center gap-3 px-4 py-2.5 bg-card border-b-2 border-border shadow-[0_2px_8px_rgba(0,0,0,0.25)]">
                {avatarSrc ? (
                  <Image src={avatarSrc} alt="Avatar" width={48} height={48} />
                ) : (
                  <Image
                    src="/gielinors-iron-ladder-avatar.svg"
                    alt="Avatar"
                    width={48}
                    height={48}
                  />
                )}

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-heading  font-semibold text-card-foreground">
                      {username}
                    </span>
                    <IronmanBadge size={16} />
                  </div>
                  <div className="font-heading  flex gap-3 text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Image
                        src="/images/ui/tab/combat.png"
                        alt="Combat"
                        width={16}
                        height={16}
                      />
                      <span>{PLAYER_DATA.combatLevel}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Image
                        src="/images/ui/tab/stats.png"
                        alt="Skills"
                        width={16}
                        height={16}
                      />
                      <span>{PLAYER_DATA.totalLevel}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Image
                        src="/images/ui/tab/quests.png"
                        alt="Quests"
                        width={16}
                        height={16}
                      />
                      <span>{PLAYER_DATA.questPoints} QP</span>
                    </div>
                  </div>
                </div>

                {selectedGoal &&
                  selectedGoal.steps.length > 0 &&
                  (() => {
                    const done = selectedGoal.steps.filter(
                      (s) => s.done,
                    ).length;
                    const total = selectedGoal.steps.length;
                    return (
                      <div className="shrink-0 text-right">
                        <div className="font-heading  tracking-[0.08em] text-accent">
                          {done}/{total}
                        </div>
                        <div className="h-1.5 w-16 mt-0.5 bg-muted border border-border">
                          <div
                            className="h-full bg-accent"
                            style={{
                              width: `${Math.round((done / total) * 100)}%`,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })()}
              </div>

              {/* Content area */}
              <div className="flex-1 overflow-hidden relative">
                {mobileView === "goals" && (
                  <div className="absolute inset-0 overflow-y-auto">
                    <GoalsPanel
                      selectedGoalId={selectedGoalId}
                      activeGoalId={activeGoalId}
                      onSelectGoal={handleSelectGoal}
                    />
                  </div>
                )}
                {mobileView === "preview" && selectedGoal && (
                  <div className="absolute inset-0 overflow-y-auto">
                    <PreviewPanel
                      goal={selectedGoal}
                      onBack={() => setMobileView("goals")}
                      isMobileStack
                      activeGoalId={activeGoalId}
                      onSetActiveGoal={setActiveGoalId}
                    />
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* ── Mobile tab bar ───────────────────────────────────────────────────── */}
        <div className="flex md:hidden shrink-0 items-stretch h-14 bg-primary border-t-2 border-border shadow-[0_-2px_8px_rgba(0,0,0,0.35)]">
          {MOBILE_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`flex-1 flex flex-col items-center justify-center gap-0.5 cursor-pointer border-r border-border last:border-r-0 transition-colors ${
                activeTab === tab.id
                  ? "text-primary-foreground"
                  : "text-primary-foreground/40"
              }`}
            >
              <span className="text-lg leading-none">{tab.icon}</span>
              <span className="font-heading  tracking-[0.08em]">
                {tab.label.toUpperCase()}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Footer ──────────────────────────────────────────────────────────── */}
      <Footer />
    </>
  );
}
