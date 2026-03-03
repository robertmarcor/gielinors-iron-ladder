export type IronmanMode = "ironman" | "hardcore" | "ultimate";

export interface Skill {
  key: string;
  label: string;
  level: number;
}

export interface PlayerModel {
  combatLevel: number;
  totalLevel: number;
  questPoints: number;
  ironmanMode: IronmanMode;
  activeGoalId: string;
  skills: Skill[];
}

export const PLAYER_DATA: PlayerModel = {
  combatLevel: 3,
  totalLevel: 38,
  questPoints: 0,
  ironmanMode: "ironman",
  activeGoalId: "dragon-slayer",
  skills: [
    { key: "attack", label: "Attack", level: 1 },
    { key: "hitpoints", label: "Hitpoints", level: 10 },
    { key: "mining", label: "Mining", level: 1 },
    { key: "strength", label: "Strength", level: 1 },
    { key: "agility", label: "Agility", level: 1 },
    { key: "smithing", label: "Smithing", level: 1 },
    { key: "defence", label: "Defence", level: 1 },
    { key: "herblore", label: "Herblore", level: 1 },
    { key: "fishing", label: "Fishing", level: 1 },
    { key: "ranged", label: "Ranged", level: 1 },
    { key: "thieving", label: "Thieving", level: 1 },
    { key: "cooking", label: "Cooking", level: 1 },
    { key: "prayer", label: "Prayer", level: 1 },
    { key: "crafting", label: "Crafting", level: 1 },
    { key: "firemaking", label: "Firemaking", level: 1 },
    { key: "magic", label: "Magic", level: 1 },
    { key: "fletching", label: "Fletching", level: 1 },
    { key: "woodcutting", label: "Woodcutting", level: 1 },
    { key: "runecraft", label: "Runecraft", level: 1 },
    { key: "slayer", label: "Slayer", level: 1 },
    { key: "farming", label: "Farming", level: 1 },
    { key: "construction", label: "Construction", level: 1 },
    { key: "hunter", label: "Hunter", level: 1 },
    { key: "sailing", label: "Sailing", level: 1 },
  ],
};
