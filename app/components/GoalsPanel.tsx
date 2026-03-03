"use client";

import { useState } from "react";
import { FUTURE_GOALS, Goal, GoalCategory } from "../lib/goalData";
import Image from "next/image";

interface GoalsPanelProps {
  selectedGoalId: string | null;
  activeGoalId: string;
  onSelectGoal: (id: string) => void;
}

const CATEGORIES: GoalCategory[] = ["Early Game", "Mid Game", "Late Game"];

const CATEGORY_LABELS: Record<GoalCategory, string> = {
  "Early Game": "EARLY GAME",
  "Mid Game": "MID GAME",
  "Late Game": "LATE GAME",
};

const CATEGORY_DESC: Record<GoalCategory, string> = {
  "Early Game":
    "Combat foundations, iconic F2P quests, and your first taste of ironman self-sufficiency.",
  "Mid Game":
    "Members content unlocked. Slayer, questing, and gearing for the long haul.",
  "Late Game":
    "Boss farming, best-in-slot, and the rewards that define a finished account.",
};

function GoalCard({
  goal,
  isSelected,
  isActive,
  isCompleted,
  onClick,
  onToggleComplete,
}: {
  goal: Goal;
  isSelected: boolean;
  isActive: boolean;
  isCompleted: boolean;
  onClick: () => void;
  onToggleComplete: (e: React.MouseEvent) => void;
}) {
  const totalSteps = goal.steps.length;
  const completedSteps = goal.steps.filter((s) => s.done).length;
  const progressPct =
    totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

  const [sparkle, setSparkle] = useState<{
    x: number;
    y: number;
    frame: number;
  } | null>(null);

  function handleClick(e: React.MouseEvent) {
    const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setSparkle({ x, y, frame: 1 });
    setTimeout(() => setSparkle({ x, y, frame: 2 }), 60);
    setTimeout(() => setSparkle({ x, y, frame: 3 }), 120);
    setTimeout(() => setSparkle({ x, y, frame: 4 }), 180);
    setTimeout(() => setSparkle(null), 260);
    onClick();
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onClick()}
      className={`relative w-full text-left border-2 cursor-pointer transition-all duration-200 group ${
        isCompleted
          ? "bg-card border-border opacity-50"
          : isSelected
            ? "bg-secondary border-accent"
            : isActive
              ? "bg-card border-muted hover:bg-secondary hover:border-muted-foreground"
              : "bg-card border-border hover:bg-secondary hover:border-muted-foreground"
      }`}
    >
      {sparkle && (
        <Image
          src={`/images/ui/cross_sprites/yellow_frame${sparkle.frame}.png`}
          alt=""
          width={32}
          height={32}
          className="absolute pointer-events-none z-10"
          style={{ left: sparkle.x - 16, top: sparkle.y - 16 }}
        />
      )}
      <div className="p-3 flex gap-3 items-start">
        {/* Icon */}
        <div className="shrink-0 flex items-center justify-center text-2xl w-11 h-11 bg-secondary border border-border">
          {goal.icon ? (
            <Image src={goal.icon} alt={goal.name} width={24} height={24} />
          ) : (
            <span className="text-2xl">?</span>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-0.5">
            <span
              className={`font-heading  font-semibold leading-tight text-card-foreground ${isCompleted ? "line-through" : ""}`}
            >
              {goal.name}
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              {isActive && !isCompleted && (
                <span className="font-heading  tracking-widest px-1.5 py-0.5 bg-accent text-accent-foreground">
                  ACTIVE
                </span>
              )}
              {isCompleted && (
                <span className="font-heading  tracking-widest px-1.5 py-0.5 bg-muted text-muted-foreground">
                  DONE
                </span>
              )}
            </div>
          </div>

          <p className="font-body  leading-snug mb-2 line-clamp-2 text-muted-foreground">
            {goal.tagline}
          </p>

          <div className="font-heading  tracking-[0.06em] flex items-center gap-3 text-muted-foreground">
            <span>☰ {totalSteps} steps</span>
            <span>⏱ {goal.timeEst}</span>
          </div>

          {completedSteps > 0 && !isCompleted && (
            <div className="mt-2">
              <div className="h-1.5 bg-muted border border-border">
                <div
                  className="h-full bg-accent"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="font-heading  mt-0.5 text-muted-foreground">
                {completedSteps}/{totalSteps} steps complete
              </div>
            </div>
          )}
        </div>

        {/* Complete toggle + arrow */}
        <div className="shrink-0 self-center flex flex-col items-center gap-2">
          <button
            onClick={onToggleComplete}
            title={isCompleted ? "Mark incomplete" : "Mark complete"}
            className={`w-5 h-5 border-2 flex items-center justify-center transition-colors duration-150 ${
              isCompleted
                ? "bg-accent border-accent text-accent-foreground"
                : "border-muted-foreground hover:border-accent text-transparent hover:text-accent"
            }`}
          >
            <span className=" leading-none">✓</span>
          </button>
          <div className="transition-transform duration-200 group-hover:translate-x-0.5">
            <Image
              src={
                isSelected
                  ? "/images/ui/chevron/yellow_left_single.png"
                  : "/images/ui/chevron/gray_right_single.png"
              }
              alt=""
              width={12}
              height={12}
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function GoalsPanel({
  selectedGoalId,
  activeGoalId,
  onSelectGoal,
}: GoalsPanelProps) {
  const [completedGoals, setCompletedGoals] = useState<Set<string>>(
    () => new Set(FUTURE_GOALS.filter((g) => g.completed).map((g) => g.id)),
  );
  const [collapsedCats, setCollapsedCats] = useState<Set<GoalCategory>>(
    () => new Set(),
  );
  const [catFilter, setCatFilter] = useState<GoalCategory | "All">("All");

  const toggleComplete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompletedGoals((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleCategory = (cat: GoalCategory) => {
    setCollapsedCats((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) {
        next.delete(cat);
      } else {
        next.add(cat);
      }
      return next;
    });
  };

  const goalsByCategory = CATEGORIES.reduce<Record<GoalCategory, Goal[]>>(
    (acc, cat) => {
      acc[cat] = FUTURE_GOALS.filter((g) => g.category === cat);
      return acc;
    },
    { "Early Game": [], "Mid Game": [], "Late Game": [] },
  );

  return (
    <div className="flex flex-col overflow-y-auto bg-background">
      {/* Header */}
      <div className="px-5 py-4 shrink-0 bg-card border-b-2 border-border">
        <h2 className="font-heading  font-semibold tracking-widest text-card-foreground">
          PROGRESSION GOALS
        </h2>
        <p className="font-body  mt-0.5 italic text-muted-foreground">
          Select a goal to preview its roadmap and steps.
        </p>
        {/* Segment filter */}
        <div className="flex gap-2 mt-3">
          {(
            [
              ["All", "ALL"],
              ["Early Game", "EARLY"],
              ["Mid Game", "MID"],
              ["Late Game", "LATE"],
            ] as [GoalCategory | "All", string][]
          ).map(([cat, label]) => (
            <button
              key={cat}
              onClick={() => setCatFilter(cat)}
              className={`font-heading  tracking-[0.12em] px-2.5 py-1 border transition-colors duration-150 ${
                catFilter === cat
                  ? "bg-accent border-accent text-accent-foreground"
                  : "bg-card border-border text-muted-foreground hover:border-muted-foreground"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Goal list */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
        {CATEGORIES.map((category) => {
          if (catFilter !== "All" && catFilter !== category) return null;
          const goals = goalsByCategory[category];
          if (goals.length === 0) return null;

          const completedCount = goals.filter((g) =>
            completedGoals.has(g.id),
          ).length;
          const isCollapsed = collapsedCats.has(category);

          return (
            <section key={category}>
              {/* Category header — clickable to collapse */}
              <button
                onClick={() => toggleCategory(category)}
                className="w-full text-left mb-3 group"
              >
                <div className="flex items-center gap-3 mb-1">
                  <span className="font-heading  tracking-[0.15em] font-semibold text-accent">
                    {CATEGORY_LABELS[category]}
                  </span>
                  <span className="font-heading  tracking-widest text-muted-foreground">
                    {completedCount}/{goals.length}
                  </span>
                  <div className="flex-1 h-px bg-border" />
                  <Image
                    src="/images/ui/chevron/gray_down_single.png"
                    alt=""
                    width={12}
                    height={12}
                    className={`object-contain transition-transform duration-200 ${isCollapsed ? "-rotate-90" : ""}`}
                  />
                </div>
                {!isCollapsed && (
                  <p className="font-body  italic text-muted-foreground">
                    {CATEGORY_DESC[category]}
                  </p>
                )}
              </button>

              {!isCollapsed && (
                <div className="flex flex-col gap-2">
                  {goals.map((goal) => (
                    <GoalCard
                      key={goal.id}
                      goal={goal}
                      isSelected={goal.id === selectedGoalId}
                      isActive={goal.id === activeGoalId}
                      isCompleted={completedGoals.has(goal.id)}
                      onClick={() => onSelectGoal(goal.id)}
                      onToggleComplete={(e) => toggleComplete(goal.id, e)}
                    />
                  ))}
                </div>
              )}
            </section>
          );
        })}

        {/* Coming soon */}
        <div className="p-4 text-center bg-card border border-dashed border-border opacity-60">
          <p className="font-heading  tracking-widest mb-1 text-muted-foreground">
            MORE GOALS COMING
          </p>
          <p className="font-body  italic text-muted-foreground">
            Inferno, Raids, Desert Treasure II, and beyond.
          </p>
        </div>
      </div>
    </div>
  );
}
