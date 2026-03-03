export type GoalCategory = "Early Game" | "Mid Game" | "Late Game";
export type GoalType = "boss" | "quest" | "level" | "gear" | "item";

export interface GoalStep {
  id: number;
  name: string;
  description?: string;
  done?: boolean;
  active?: boolean;
}

export interface SkillReq {
  skill: string;
  level: number;
}

export interface ItemReq {
  name: string;
  quantity?: number;
  highlight?: boolean;
}

export interface TrainingMethod {
  name: string;
  xpPerHour: string;
  notes?: string;
  recommended?: boolean;
}

export interface BossDrop {
  name: string;
  rarity?: string;
  notable?: boolean;
}

interface BaseGoal {
  id: string;
  name: string;
  category: GoalCategory;
  icon?: string;
  tagline: string;
  description: string;
  rewards?: string;
  completed: boolean;
  timeEst: string;
  why?: string;
  steps: GoalStep[];
}

export interface BossGoal extends BaseGoal {
  type: "boss";
  drops?: BossDrop[];
  recommended?: string[];
  tips?: string[];
}

export interface QuestGoal extends BaseGoal {
  type: "quest";
  itemReqs?: ItemReq[];
  skillReqs?: SkillReq[];
  tips?: string[];
}

export interface LevelGoal extends BaseGoal {
  type: "level";
  trainingMethods?: TrainingMethod[];
}

export interface GearGoal extends BaseGoal {
  type: "gear";
}

export interface ItemGoal extends BaseGoal {
  type: "item";
}

export type Goal = BossGoal | QuestGoal | LevelGoal | GearGoal | ItemGoal;

// ── Data ─────────────────────────────────────────────────────────────────────
import { BOSS_GOALS } from "./goals/bossGoals";
import { QUEST_GOALS } from "./goals/questGoals";
import { LEVEL_GOALS } from "./goals/levelGoals";
import { GEAR_GOALS } from "./goals/gearGoals";
import { ITEM_GOALS } from "./goals/itemGoals";

export const FUTURE_GOALS: Goal[] = [
  ...BOSS_GOALS,
  ...QUEST_GOALS,
  ...LEVEL_GOALS,
  ...GEAR_GOALS,
  ...ITEM_GOALS,
];
