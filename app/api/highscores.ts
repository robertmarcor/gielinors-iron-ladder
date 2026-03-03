/**
 * OSRS Hiscores API utility.
 *
 * This must be called server-side (Server Component, Server Action, or
 * Next.js Route Handler) — the Jagex endpoint does not allow CORS from
 * browsers. The `next: { revalidate }` option caches results via Next.js
 * fetch cache so repeated calls within the window are free.
 */

import type { IronmanMode, Skill } from "../lib/playerData";

// ---------------------------------------------------------------------------
// Endpoints
// ---------------------------------------------------------------------------

type HiscoresMode = IronmanMode | "normal";

const HISCORES_BASE: Record<HiscoresMode, string> = {
  normal:
    "https://secure.runescape.com/m=hiscore_oldschool/index_lite.ws",
  ironman:
    "https://secure.runescape.com/m=hiscore_oldschool_ironman/index_lite.ws",
  hardcore:
    "https://secure.runescape.com/m=hiscore_oldschool_hardcore_ironman/index_lite.ws",
  ultimate:
    "https://secure.runescape.com/m=hiscore_oldschool_ultimate/index_lite.ws",
};

// ---------------------------------------------------------------------------
// Skill order — must match the exact order the API returns rows
// ---------------------------------------------------------------------------

const HISCORES_SKILL_ORDER = [
  "overall",
  "attack",
  "defence",
  "strength",
  "hitpoints",
  "ranged",
  "prayer",
  "magic",
  "cooking",
  "woodcutting",
  "fletching",
  "fishing",
  "firemaking",
  "crafting",
  "smithing",
  "mining",
  "herblore",
  "agility",
  "thieving",
  "slayer",
  "farming",
  "runecraft",
  "hunter",
  "construction",
  "sailing",
] as const;

export type HiscoresSkillKey = (typeof HISCORES_SKILL_ORDER)[number];

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface SkillEntry {
  rank: number;
  level: number;
  xp: number;
}

export type HiscoresSkills = Record<HiscoresSkillKey, SkillEntry>;

export interface HiscoresData {
  username: string;
  mode: HiscoresMode;
  skills: HiscoresSkills;
  /** Total level pulled from the "overall" row */
  totalLevel: number;
  /** Raw CSV text for debugging */
  raw?: string;
}

export class HiscoresError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = "HiscoresError";
  }
}

// ---------------------------------------------------------------------------
// Parsing
// ---------------------------------------------------------------------------

function parseRow(line: string): SkillEntry {
  const [rank, level, xp] = line.split(",").map(Number);
  return {
    rank: isNaN(rank) ? -1 : rank,
    level: isNaN(level) ? 1 : level,
    xp: isNaN(xp) ? 0 : xp,
  };
}

function parseHiscoresText(text: string): HiscoresSkills {
  const lines = text.trim().split("\n");
  const skills = {} as HiscoresSkills;

  HISCORES_SKILL_ORDER.forEach((key, i) => {
    skills[key] = lines[i] ? parseRow(lines[i]) : { rank: -1, level: 1, xp: 0 };
  });

  return skills;
}

// ---------------------------------------------------------------------------
// Fetch
// ---------------------------------------------------------------------------

/**
 * Fetches a player's hiscores. Cached for 5 minutes via Next.js fetch cache.
 *
 * @throws {HiscoresError} if the player is not found or the API returns an error.
 */
export async function fetchHiscores(
  username: string,
  mode: HiscoresMode = "normal",
  /** Cache TTL in seconds. Pass 0 to opt out of caching. */
  revalidate = 300,
): Promise<HiscoresData> {
  const url = `${HISCORES_BASE[mode]}?player=${encodeURIComponent(username)}`;

  const res = await fetch(url, {
    next: revalidate > 0 ? { revalidate } : { revalidate: 0 },
  });

  if (!res.ok) {
    if (res.status === 404) {
      throw new HiscoresError(
        `Player "${username}" not found on the ${mode} hiscores.`,
        404,
      );
    }
    throw new HiscoresError(
      `Hiscores API responded with ${res.status}.`,
      res.status,
    );
  }

  const text = await res.text();
  const skills = parseHiscoresText(text);

  return {
    username,
    mode,
    skills,
    totalLevel: skills.overall.level,
  };
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Converts raw hiscores data into the `Skill[]` shape used by `PLAYER_DATA`,
 * excluding "overall" (which is derived, not a skill).
 */
export function hiscoresSkillsToPlayerSkills(
  skills: HiscoresSkills,
): Skill[] {
  return (HISCORES_SKILL_ORDER.filter((k) => k !== "overall") as Exclude<
    HiscoresSkillKey,
    "overall"
  >[]).map((key) => ({
    key,
    label: key.charAt(0).toUpperCase() + key.slice(1),
    level: skills[key].level,
  }));
}

/**
 * Calculates OSRS combat level from hiscores skills.
 * Formula: base = 0.25 * (defence + hitpoints + floor(prayer / 2))
 *          combat = floor(base + max(
 *            0.325 * (attack + strength),          // melee
 *            0.325 * floor(ranged * 1.5),           // ranged
 *            0.325 * floor(magic * 1.5),            // magic
 *          ))
 */
export function calculateCombatLevel(skills: HiscoresSkills): number {
  const def = skills.defence.level;
  const hp = skills.hitpoints.level;
  const prayer = skills.prayer.level;
  const atk = skills.attack.level;
  const str = skills.strength.level;
  const ranged = skills.ranged.level;
  const magic = skills.magic.level;

  const base = 0.25 * (def + hp + Math.floor(prayer / 2));
  const melee = 0.325 * (atk + str);
  const rangedCombat = 0.325 * Math.floor(ranged * 1.5);
  const magicCombat = 0.325 * Math.floor(magic * 1.5);

  return Math.floor(base + Math.max(melee, rangedCombat, magicCombat));
}

/**
 * Returns the XP required to reach a given level (standard OSRS formula).
 */
export function xpForLevel(level: number): number {
  let xp = 0;
  for (let l = 1; l < level; l++) {
    xp += Math.floor(l + 300 * Math.pow(2, l / 7));
  }
  return Math.floor(xp / 4);
}

/**
 * Returns the level a player is at given raw XP.
 */
export function levelFromXp(xp: number): number {
  for (let level = 98; level >= 1; level--) {
    if (xp >= xpForLevel(level + 1)) return level + 1;
  }
  return 1;
}
