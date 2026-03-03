"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { PLAYER_DATA, type Skill } from "../lib/playerData";
import { FUTURE_GOALS } from "../lib/goalData";
import Divider from "./Divider";

type SyncStatus = "idle" | "loading" | "success" | "error";
const SKILLS_CACHE_KEY = "gielinor_skills_cache";

interface CharacterPanelProps {
  username: string;
  activeGoalId: string | null;
  onResetUser: () => void;
}

const AVATAR_STORAGE_KEY = "gielinor_avatar";

export default function CharacterPanel({
  username,
  activeGoalId,
  onResetUser,
}: CharacterPanelProps) {
  const activeGoal = FUTURE_GOALS.find((g) => g.id === activeGoalId);

  const [syncedSkills, setSyncedSkills] = useState<Skill[] | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(SKILLS_CACHE_KEY);
      return raw ? (JSON.parse(raw) as Skill[]) : null;
    } catch {
      return null;
    }
  });
  const [syncedTotal, setSyncedTotal] = useState<number | null>(() => {
    if (typeof window === "undefined") return null;
    const raw = localStorage.getItem(SKILLS_CACHE_KEY + "_total");
    return raw ? Number(raw) : null;
  });
  const [syncedCombat, setSyncedCombat] = useState<number | null>(() => {
    if (typeof window === "undefined") return null;
    const raw = localStorage.getItem(SKILLS_CACHE_KEY + "_combat");
    return raw ? Number(raw) : null;
  });
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("idle");
  const [syncError, setSyncError] = useState<string | null>(null);

  const player = {
    ...PLAYER_DATA,
    skills: syncedSkills ?? PLAYER_DATA.skills,
    totalLevel: syncedTotal ?? PLAYER_DATA.totalLevel,
    combatLevel: syncedCombat ?? PLAYER_DATA.combatLevel,
  };

  async function handleSync() {
    setSyncStatus("loading");
    setSyncError(null);
    try {
      const mode = PLAYER_DATA.ironmanMode;
      const res = await fetch(
        `/api/highscores?username=${encodeURIComponent(username)}&mode=${mode}`,
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Unknown error");
      setSyncedSkills(json.skills);
      setSyncedTotal(json.totalLevel);
      setSyncedCombat(json.combatLevel);
      localStorage.setItem(SKILLS_CACHE_KEY, JSON.stringify(json.skills));
      localStorage.setItem(
        SKILLS_CACHE_KEY + "_total",
        String(json.totalLevel),
      );
      localStorage.setItem(
        SKILLS_CACHE_KEY + "_combat",
        String(json.combatLevel),
      );
      setSyncStatus("success");
      setTimeout(() => setSyncStatus("idle"), 2500);
    } catch (err) {
      setSyncError(err instanceof Error ? err.message : "Fetch failed.");
      setSyncStatus("error");
      setTimeout(() => setSyncStatus("idle"), 4000);
    }
  }
  const [avatarSrc, setAvatarSrc] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(AVATAR_STORAGE_KEY);
  });
  const [avatarHovered, setAvatarHovered] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleAvatarClick() {
    if (avatarSrc) {
      setModalOpen(true);
    } else {
      fileInputRef.current?.click();
    }
  }

  function handleReplace() {
    setModalOpen(false);
    fileInputRef.current?.click();
  }

  function handleRemove() {
    setAvatarSrc(null);
    localStorage.removeItem(AVATAR_STORAGE_KEY);
    setModalOpen(false);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      setAvatarSrc(result);
      localStorage.setItem(AVATAR_STORAGE_KEY, result);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }
  const activeGoalTotalSteps = activeGoal?.steps.length ?? 0;
  const activeGoalDoneSteps =
    activeGoal?.steps.filter((s) => s.done).length ?? 0;
  const progressPct =
    activeGoalTotalSteps > 0
      ? Math.round((activeGoalDoneSteps / activeGoalTotalSteps) * 100)
      : 0;

  return (
    <aside className="flex flex-col overflow-y-auto bg-card border-r-2 border-border">
      {/* Character card */}
      <div className="p-4 flex flex-col items-center gap-3 border-b-2 border-border">
        <span className="font-heading  tracking-widest self-start text-muted-foreground">
          CHARACTER
        </span>

        {/* Avatar */}
        <div
          role="button"
          tabIndex={0}
          aria-label="Upload avatar"
          onClick={handleAvatarClick}
          onKeyDown={(e) => e.key === "Enter" && handleAvatarClick()}
          onMouseEnter={() => setAvatarHovered(true)}
          onMouseLeave={() => setAvatarHovered(false)}
          className="relative flex items-center justify-center text-3xl w-[72px] h-[72px] bg-secondary border-2 border-border shadow-[inset_2px_2px_0_rgba(0,0,0,0.3),inset_-1px_-1px_0_rgba(255,255,255,0.06)] cursor-pointer overflow-hidden"
        >
          {avatarSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarSrc}
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          ) : (
            <Image
              src="/gielinors-iron-ladder-avatar.svg"
              alt="Default avatar"
              width={72}
              height={72}
              className="w-full h-full object-cover"
            />
          )}
          <div
            className={`absolute inset-0 flex flex-col items-center justify-center gap-0.5 bg-black/60 transition-opacity duration-150 ${
              avatarHovered ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className=" leading-none">📷</span>
            <span className="font-heading text-xs tracking-widest text-white leading-none">
              {avatarSrc ? "CHANGE" : "UPLOAD"}
            </span>
          </div>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />

        {/* Name + ironman badge */}
        <div className="flex items-center justify-center gap-1.5">
          <Image
            src="/images/ui/badges/ironman-badge.png"
            alt="Ironman"
            className="pb-1.5"
            width={14}
            height={14}
          />
          <span className="font-heading  font-semibold tracking-wide text-card-foreground">
            {username}
          </span>
        </div>

        {/* Stats row */}
        <div className="w-full grid grid-cols-3 text-center bg-secondary border border-border">
          {[
            { label: "Combat", value: player.combatLevel },
            { label: "Total", value: player.totalLevel },
            { label: "QP", value: player.questPoints },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className={`py-2 ${i < 2 ? "border-r border-border" : ""}`}
            >
              <div className="font-heading  font-bold text-accent">
                {stat.value}
              </div>
              <div className="font-heading  -tracking-widest text-muted-foreground">
                {stat.label.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Active goal */}
      <div className="p-4 border-b-2 border-border">
        <span className="font-heading  tracking-widest block mb-2 text-muted-foreground">
          ACTIVE GOAL
        </span>

        {activeGoal ? (
          <div className="p-3 bg-secondary border border-border">
            <div className="font-heading  font-semibold mb-1 flex items-center gap-1.5 text-card-foreground">
              {activeGoal.icon && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activeGoal.icon}
                  alt=""
                  width={16}
                  height={16}
                  className="object-contain"
                />
              )}
              <span>{activeGoal.name}</span>
            </div>
            <p className="font-body  mb-2 leading-snug text-muted-foreground">
              {activeGoal.tagline}
            </p>

            <div className="h-2 mb-1 bg-muted border border-border">
              <div
                className="h-full bg-accent transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="font-heading  flex justify-between text-muted-foreground">
              <span>
                {activeGoalDoneSteps}/{activeGoalTotalSteps} steps
              </span>
              <span>{progressPct}%</span>
            </div>
          </div>
        ) : (
          <p className="font-body  italic text-muted-foreground">
            No active goal selected.
          </p>
        )}
      </div>

      {/* Skills grid */}
      <div className="p-4 flex-1">
        <div className="flex items-center gap-1.5 mb-2">
          <Image
            src="/images/ui/tab/stats.png"
            alt="Stats"
            width={14}
            height={14}
            className="object-contain"
          />
          <span className="font-heading  tracking-widest text-muted-foreground">
            LEVELS
          </span>
          <button
            onClick={handleSync}
            disabled={syncStatus === "loading"}
            title="Sync from hiscores"
            className={`ml-auto font-heading text-xs tracking-widest px-1.5 py-0.5 border cursor-pointer transition-all duration-150 disabled:cursor-not-allowed ${
              syncStatus === "success"
                ? "border-green-700 text-green-400"
                : syncStatus === "error"
                  ? "border-red-700 text-red-400"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-muted-foreground"
            }`}
          >
            {syncStatus === "loading"
              ? "SYNCING…"
              : syncStatus === "success"
                ? "✓ SYNCED"
                : syncStatus === "error"
                  ? "✗ FAILED"
                  : "↻ SYNC"}
          </button>
        </div>

        {syncStatus === "error" && syncError && (
          <p className="font-body  text-red-400 mb-1.5 leading-snug">
            {syncError}
          </p>
        )}
        <Divider />
        <div className="overflow-hidden">
          <div className="grid grid-cols-3">
            {player.skills.map((skill) => {
              const isMaxed = skill.level === 99;
              const textColor = isMaxed ? "text-green-400" : "text-foreground";
              return (
                <div
                  key={skill.key}
                  title={skill.label}
                  className="relative flex items-center py-1.5 justify-center gap-1.5"
                  style={{
                    backgroundImage:
                      "url('/images/skill/skills-background2.png')",
                    backgroundSize: "100% 100%",
                  }}
                >
                  <Image
                    src={`/images/skill/${skill.key}.png`}
                    alt={skill.label}
                    width={24}
                    height={24}
                  />
                  <span className={`font-heading  font-bold ${textColor}`}>
                    {skill.level}
                  </span>
                </div>
              );
            })}
          </div>

          <Divider />
          {/* Total row */}
          <div className="flex items-center gap-1.5 px-1.5 py-1 justify-between">
            <Image
              src="/images/ui/tab/combat.png"
              alt="Combat"
              width={24}
              height={24}
            />
            <span className="font-heading font-bold  tracking-widest ">
              {player.combatLevel}
            </span>
            <Image
              src="/images/skill/total.png"
              alt="Total level"
              width={24}
              height={24}
            />
            <span className="font-heading  font-bold text-accent">
              {player.totalLevel}
            </span>
          </div>
        </div>
      </div>

      {/* Change character */}
      <div className="p-4 mt-auto border-t-2 border-border">
        <button
          onClick={onResetUser}
          className="w-full font-heading  tracking-widest py-2 bg-transparent text-muted-foreground border border-border cursor-pointer transition-all duration-150 hover:text-foreground hover:border-muted-foreground"
        >
          ↩ CHANGE CHARACTER
        </button>
      </div>
      {/* Avatar action modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-card border-2 border-border shadow-lg w-56 flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-border">
              <span className="font-heading  tracking-widest text-muted-foreground">
                AVATAR
              </span>
            </div>
            <button
              onClick={handleReplace}
              className="font-heading  tracking-widest text-left px-4 py-3 text-card-foreground border-b border-border cursor-pointer hover:bg-secondary transition-colors duration-100"
            >
              📷 REPLACE IMAGE
            </button>
            <button
              onClick={handleRemove}
              className="font-heading  tracking-widest text-left px-4 py-3 text-destructive cursor-pointer hover:bg-secondary transition-colors duration-100"
            >
              ✕ REMOVE IMAGE
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
