"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Goal,
  GoalStep,
  BossGoal,
  QuestGoal,
  LevelGoal,
  BossDrop,
  ItemReq,
  SkillReq,
  TrainingMethod,
} from "../lib/goalData";

interface PreviewPanelProps {
  goal: Goal | null;
  onBack?: () => void;
  isMobileStack?: boolean;
  activeGoalId?: string | null;
  onSetActiveGoal?: (id: string) => void;
}

// ─── Step row ────────────────────────────────────────────────────────────────

function StepRow({ step, index }: { step: GoalStep; index: number }) {
  return (
    <div
      className={`flex gap-3 items-start pb-3 border-b border-dashed border-border ${step.done ? "opacity-50" : ""}`}
    >
      <div className="shrink-0 flex flex-col items-center w-7">
        <div
          className={`w-7 h-7 flex items-center justify-center  font-heading border-2 ${
            step.done
              ? "bg-muted border-border text-muted-foreground"
              : step.active
                ? "bg-accent border-accent text-accent-foreground shadow-[0_0_0_2px_rgba(201,150,42,0.3)]"
                : "bg-secondary border-border text-muted-foreground"
          }`}
        >
          {step.done ? "✓" : step.active ? "▶" : index + 1}
        </div>
        <div
          className={`w-0.5 flex-1 min-h-3 mt-0.5 ${step.done ? "bg-muted" : "bg-border"}`}
        />
      </div>

      <div className="flex-1 pb-1 min-w-0">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <span
            className={`font-heading  font-semibold ${
              step.done
                ? "text-muted-foreground line-through"
                : "text-card-foreground"
            }`}
          >
            {step.name}
          </span>
          {step.active && (
            <span className="font-heading  tracking-widest px-1.5 py-0.5 border border-accent text-accent bg-accent/10">
              IN PROGRESS
            </span>
          )}
        </div>
        {step.description && (
          <p className="font-body  leading-snug text-muted-foreground">
            {step.description}
          </p>
        )}
      </div>
    </div>
  );
}

// ─── Boss-specific sections ───────────────────────────────────────────────────

function BossDropsSection({ drops }: { drops: BossDrop[] }) {
  const notable = drops.filter((d) => d.notable);
  const rest = drops.filter((d) => !d.notable);

  return (
    <div className="px-5 py-4 border-b-2 border-border">
      <div className="font-heading  tracking-[0.15em] mb-3 text-muted-foreground">
        NOTABLE DROPS
      </div>
      <div className="flex flex-col gap-1">
        {notable.map((drop) => (
          <div
            key={drop.name}
            className="flex items-center justify-between px-3 py-2 bg-[#1a1200] border border-[#4a3800]"
          >
            <span className="font-heading  text-[#c9962a]">{drop.name}</span>
            {drop.rarity && (
              <span className="font-heading  tracking-widest text-[#7a5a1a]">
                {drop.rarity}
              </span>
            )}
          </div>
        ))}
        {rest.map((drop) => (
          <div
            key={drop.name}
            className="flex items-center justify-between px-3 py-1.5 bg-secondary border border-border"
          >
            <span className="font-body  text-card-foreground">{drop.name}</span>
            {drop.rarity && (
              <span className="font-heading  tracking-widest text-muted-foreground">
                {drop.rarity}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function BossRecommendedSection({ items }: { items: string[] }) {
  return (
    <div className="px-5 py-4 border-b-2 border-border">
      <div className="font-heading  tracking-[0.15em] mb-3 text-muted-foreground">
        RECOMMENDED
      </div>
      <div className="flex flex-col gap-1.5">
        {items.map((item) => (
          <div key={item} className="flex items-center gap-2">
            <span className="text-accent  leading-none">▸</span>
            <span className="font-body  text-card-foreground">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BossTipsSection({ tips }: { tips: string[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="px-5 py-4 border-b-2 border-border">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between group cursor-pointer"
      >
        <div className="font-heading  tracking-[0.15em] text-muted-foreground group-hover:text-card-foreground transition-colors">
          TIPS &amp; MECHANICS
        </div>
        <span
          className={`text-muted-foreground  transition-transform duration-200 ${open ? "" : "-rotate-90"}`}
        >
          ▾
        </span>
      </button>

      {open && (
        <div className="mt-3 flex flex-col gap-2">
          {tips.map((tip, i) => (
            <div
              key={i}
              className="flex gap-2.5 px-3 py-2 bg-[#0a0d14] border-l-2 border-[#1a3a6a]"
            >
              <span className="font-heading  text-[#5a8acc] shrink-0 mt-0.5">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="font-body  leading-snug text-muted-foreground">
                {tip}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Quest-specific sections ──────────────────────────────────────────────────

function QuestReqsSection({
  itemReqs,
  skillReqs,
}: {
  itemReqs?: ItemReq[];
  skillReqs?: SkillReq[];
}) {
  if (!itemReqs?.length && !skillReqs?.length) return null;

  return (
    <div className="px-5 py-4 border-b-2 border-border">
      {skillReqs && skillReqs.length > 0 && (
        <div className="mb-4">
          <div className="font-heading  tracking-[0.15em] mb-2 text-muted-foreground">
            SKILL REQUIREMENTS
          </div>
          <div className="flex flex-wrap gap-1.5">
            {skillReqs.map((req) => (
              <div
                key={req.skill}
                className="flex items-center gap-1.5 px-2.5 py-1 bg-[#0f2b0f] border border-[#2d6a2d]"
              >
                <span className="font-heading  text-[#6aaa6a]">
                  {req.level}
                </span>
                <span className="font-body  text-[#4a8a4a]">{req.skill}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {itemReqs && itemReqs.length > 0 && (
        <div>
          <div className="font-heading  tracking-[0.15em] mb-2 text-muted-foreground">
            ITEM REQUIREMENTS
          </div>
          <div className="flex flex-col gap-1">
            {itemReqs.map((req) => (
              <div
                key={req.name}
                className={`flex items-center justify-between px-3 py-1.5 border ${
                  req.highlight
                    ? "bg-[#1a0808] border-[#6a1a1a]"
                    : "bg-secondary border-border"
                }`}
              >
                <span
                  className={`font-body  ${req.highlight ? "text-[#cc5555]" : "text-card-foreground"}`}
                >
                  {req.name}
                </span>
                {req.quantity && (
                  <span className="font-heading  tracking-widest text-muted-foreground">
                    ×{req.quantity}
                  </span>
                )}
                {req.highlight && (
                  <span className="font-heading  tracking-widest px-1 py-0.5 bg-[#6a1a1a]/30 text-[#cc5555]">
                    KEY
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function QuestTipsSection({ tips }: { tips: string[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="px-5 py-4 border-b-2 border-border">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between group cursor-pointer"
      >
        <div className="font-heading  tracking-[0.15em] text-muted-foreground group-hover:text-card-foreground transition-colors">
          TIPS
        </div>
        <span
          className={`text-muted-foreground  transition-transform duration-200 ${open ? "" : "-rotate-90"}`}
        >
          ▾
        </span>
      </button>
      {open && (
        <div className="mt-3 flex flex-col gap-2">
          {tips.map((tip, i) => (
            <div
              key={i}
              className="flex gap-2.5 px-3 py-2 bg-[#1a1200] border-l-2 border-[#7a5a1a]"
            >
              <span className="font-heading  text-[#c9962a] shrink-0 mt-0.5">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="font-body  leading-snug text-muted-foreground">
                {tip}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Level-specific sections ──────────────────────────────────────────────────

function LevelTrainingSection({ methods }: { methods: TrainingMethod[] }) {
  return (
    <div className="px-5 py-4 border-b-2 border-border">
      <div className="font-heading  tracking-[0.15em] mb-3 text-muted-foreground">
        TRAINING METHODS
      </div>
      <div className="flex flex-col gap-2">
        {methods.map((method) => (
          <div
            key={method.name}
            className={`px-3 py-2.5 border ${
              method.recommended
                ? "bg-[#0f2b0f] border-[#2d6a2d]"
                : "bg-secondary border-border"
            }`}
          >
            <div className="flex items-center justify-between mb-0.5">
              <span
                className={`font-heading  ${method.recommended ? "text-[#6aaa6a]" : "text-card-foreground"}`}
              >
                {method.name}
              </span>
              {method.recommended && (
                <span className="font-heading  tracking-widest px-1 py-0.5 bg-[#2d6a2d]/40 text-[#6aaa6a]">
                  BEST
                </span>
              )}
            </div>
            <div className="font-heading  tracking-widest text-muted-foreground">
              {method.xpPerHour} xp/hr
            </div>
            {method.notes && (
              <p className="font-body  mt-1 italic text-muted-foreground">
                {method.notes}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Type-specific extra sections ────────────────────────────────────────────

function GoalTypeExtras({ goal }: { goal: Goal }) {
  if (goal.type === "boss") {
    const boss = goal as BossGoal;
    return (
      <>
        {boss.recommended && boss.recommended.length > 0 && (
          <BossRecommendedSection items={boss.recommended} />
        )}
        {boss.drops && boss.drops.length > 0 && (
          <BossDropsSection drops={boss.drops} />
        )}
        {boss.tips && boss.tips.length > 0 && (
          <BossTipsSection tips={boss.tips} />
        )}
      </>
    );
  }

  if (goal.type === "quest") {
    const quest = goal as QuestGoal;
    return (
      <>
        <QuestReqsSection
          itemReqs={quest.itemReqs}
          skillReqs={quest.skillReqs}
        />
        {quest.tips && quest.tips.length > 0 && (
          <QuestTipsSection tips={quest.tips} />
        )}
      </>
    );
  }

  if (goal.type === "level") {
    const level = goal as LevelGoal;
    return (
      <>
        {level.trainingMethods && level.trainingMethods.length > 0 && (
          <LevelTrainingSection methods={level.trainingMethods} />
        )}
      </>
    );
  }

  return null;
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function PreviewPanel({
  goal,
  onBack,
  isMobileStack,
  activeGoalId,
  onSetActiveGoal,
}: PreviewPanelProps) {
  const isActive = !!goal && goal.id === activeGoalId;
  if (!goal) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4 p-8 text-center bg-card border-l-2 border-border">
        <motion.div
          className="text-4xl text-muted"
          animate={{ opacity: [1, 0.55, 1] }}
          transition={{ duration: 2.5, ease: "easeInOut", repeat: Infinity }}
        >
          ◆
        </motion.div>
        <p className="font-heading  tracking-widest text-muted-foreground">
          SELECT A GOAL
        </p>
        <p className="font-body  italic max-w-[180px] text-muted-foreground">
          Choose a goal from the list to preview its roadmap and steps.
        </p>
      </div>
    );
  }

  const completedCount = goal.steps.filter((s) => s.done).length;
  const totalCount = goal.steps.length;
  const progressPct =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <motion.div
      initial={isMobileStack ? { x: "100%" } : false}
      animate={{ x: 0 }}
      transition={{
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      }}
      className={`flex flex-col overflow-hidden h-full bg-card ${
        isMobileStack ? "" : "border-l-2 border-border"
      }`}
    >
      {/* Mobile back button */}
      {isMobileStack && onBack && (
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-3 font-heading  tracking-[0.15em] shrink-0 bg-primary text-primary-foreground border-b-2 border-border cursor-pointer transition-colors hover:bg-primary/80"
        >
          ← BACK TO GOALS
        </button>
      )}

      {/* Goal header */}
      <div className="px-5 py-4 shrink-0 bg-secondary border-b-2 border-border">
        <div className="flex items-start gap-3">
          <div className="shrink-0 flex items-center justify-center text-2xl w-12 h-12 bg-card border-2 border-border overflow-hidden">
            {goal.icon ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={goal.icon}
                alt={goal.name}
                className="w-full h-full object-contain"
              />
            ) : (
              <span className="text-2xl">?</span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <div className="font-heading  tracking-widest text-accent">
                {goal.category.toUpperCase()}
              </div>
              <div className="font-heading  tracking-widest px-1.5 py-0.5 bg-secondary border border-border text-muted-foreground">
                {goal.type.toUpperCase()}
              </div>
            </div>
            <h2 className="font-heading  font-semibold leading-tight text-secondary-foreground">
              {goal.name}
            </h2>
            <p className="font-body  italic mt-0.5 text-muted-foreground">
              {goal.tagline}
            </p>
          </div>
        </div>

        {totalCount > 0 && (
          <div className="mt-3">
            <div className="h-2 bg-muted border border-border">
              <div
                className="h-full bg-accent transition-[width] duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="font-heading flex justify-between mt-0.5  text-muted-foreground">
              <span>{goal.timeEst}</span>
              <span>
                {completedCount}/{totalCount} steps · {progressPct}%
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto">
        {/* Description */}
        <div className="px-5 py-4 border-b-2 border-border">
          <p className="font-body leading-relaxed text-base text-card-foreground">
            {goal.description}
          </p>
          {goal.why && (
            <div className="mt-3 pl-3 py-2 border-l-2 border-accent/50">
              <div className="font-heading  tracking-widest mb-1 text-muted-foreground">
                WHY THIS MATTERS
              </div>
              <p className="font-body  leading-snug italic text-muted-foreground">
                {goal.why}
              </p>
            </div>
          )}
        </div>

        {/* Rewards */}
        {goal.rewards && (
          <div className="mx-5 my-4 px-4 py-3 flex items-center gap-3 bg-secondary border border-accent shadow-[0_0_12px_rgba(201,150,42,0.1)]">
            <span className="text-xl shrink-0">🏆</span>
            <div>
              <div className="font-heading  tracking-widest text-accent">
                REWARDS
              </div>
              <div className="font-body  text-secondary-foreground">
                {goal.rewards}
              </div>
            </div>
          </div>
        )}

        {/* Type-specific extra sections (boss drops, recommended, tips; quest reqs; level methods) */}
        <GoalTypeExtras goal={goal} />

        {/* Steps */}
        {goal.steps.length > 0 ? (
          <div className="px-5 pb-6 pt-4">
            <div className="font-heading  tracking-[0.15em] mb-3 text-muted-foreground">
              STEPS · {goal.steps.length}
            </div>
            <div className="flex flex-col">
              {goal.steps.map((step, i) => (
                <StepRow key={step.id} step={step} index={i} />
              ))}
            </div>
          </div>
        ) : (
          <div className="px-5 py-6 text-center">
            <p className="font-body  italic text-muted-foreground">
              Detailed steps for this goal are coming soon.
            </p>
          </div>
        )}
      </div>

      {/* Footer actions */}
      <div className="px-5 py-4 shrink-0 flex flex-col gap-2 bg-secondary border-t-2 border-border">
        <button
          onClick={() => goal && onSetActiveGoal?.(goal.id)}
          disabled={isActive || !onSetActiveGoal}
          className={`w-full font-heading  tracking-[0.15em] py-3 border-2 transition-all duration-150 shadow-[inset_2px_2px_0_rgba(255,255,255,0.2),inset_-2px_-2px_0_rgba(0,0,0,0.3)] ${
            isActive
              ? "bg-secondary text-accent border-accent cursor-default"
              : "bg-accent text-accent-foreground border-border cursor-pointer hover:brightness-110"
          }`}
        >
          {isActive ? "✓ ACTIVE GOAL" : "SET AS ACTIVE GOAL"}
        </button>
        <button className="w-full font-heading  tracking-[0.12em] py-2 bg-transparent text-muted-foreground border border-border cursor-pointer transition-all duration-150 hover:text-foreground hover:border-muted-foreground">
          VIEW FULL GUIDE
        </button>
      </div>
    </motion.div>
  );
}
