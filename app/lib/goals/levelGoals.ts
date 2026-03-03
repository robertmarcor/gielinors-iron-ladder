import type { LevelGoal } from "../goalData";

export const LEVEL_GOALS: LevelGoal[] = [
  {
    id: "4",
    type: "level",
    name: "Level 5 Thieving",
    category: "Early Game",
    icon: "https://oldschool.runescape.wiki/images/Thieving_icon_%28detail%29.png",
    tagline: "Steal cake. Eat cake. Repeat.",
    description:
      "Reach level 5 Thieving by pickpocketing men in Lumbridge or Edgeville. Level 5 unlocks bakery stalls, which let you steal Cakes — a reliable and free food source throughout early game.",
    why: "Cakes restore 12 HP total (4 HP per slice, 3 slices per cake) and are dirt cheap to steal repeatedly. As an ironman you can't buy food, so getting a free, renewable food source early makes a massive difference to your survivability and grinding pace.",
    rewards: "Access to Bakery Stalls (free Cake supply)",
    completed: false,
    timeEst: "~10 min",
    steps: [
      {
        id: 1,
        name: "Pickpocket Men to level 5",
        description:
          "Men and women in Lumbridge, Edgeville, or Al Kharid can be pickpocketed at level 1. You need only ~50 successful pickpockets to reach level 5. Each gives 8 Thieving XP.",
        done: false,
        active: true,
      },
      {
        id: 2,
        name: "Start stealing from Bakery Stalls",
        description:
          "The closest stall to early ironman content is in Ardougne Market (members) or Kourend Castle Courtyard. Each steal gives 16 XP and a Cake, Bread, or Chocolate Slice.",
        done: false,
      },
    ],
    trainingMethods: [
      {
        name: "Pickpocket Men / Women",
        xpPerHour: "~3,000",
        notes:
          "Available from level 1. Found in Lumbridge, Edgeville, Al Kharid. Only takes ~50 pickpockets to hit level 5.",
        recommended: true,
      },
      {
        name: "Bakery Stall (once unlocked)",
        xpPerHour: "~15,000",
        notes:
          "Requires level 5. Drops Cake (most common), Bread, or Chocolate Slice. Ardougne Market has two stalls close together.",
      },
    ],
  },

  {
    id: "5",
    type: "level",
    name: "40 Attack",
    category: "Early Game",
    icon: "https://oldschool.runescape.wiki/images/Attack_icon_%28detail%29.png",
    tagline: "The Rune Scimitar is waiting.",
    description:
      "Grind Attack to level 40 to wield the Rune Scimitar — the strongest melee weapon available in free-to-play and the backbone of early ironman combat.",
    why: "The Rune Scimitar has a +45 slash bonus and +44 strength bonus at 4-tick attack speed. It's the best F2P weapon by a wide margin and will carry you through early slayer, bossing, and questing. Nothing else comes close until you unlock member's content.",
    rewards: "Rune Scimitar access (+45 slash, +44 str)",
    completed: false,
    timeEst: "~3–5 hrs",
    steps: [
      {
        id: 1,
        name: "Complete Waterfall Quest",
        description:
          "If you haven't already — Waterfall Quest gives 13,750 Attack XP, taking you from level 1 to 30 instantly. Do this first, it saves hours.",
        done: false,
      },
      {
        id: 2,
        name: "Train from 30 → 40 Attack",
        description:
          "Use an Adamant Scimitar (requires 30 Attack) on Cows, Goblins, or Al Kharid Warriors. Set your attack style to Accurate for Attack XP.",
        done: false,
        active: true,
      },
      {
        id: 3,
        name: "Obtain a Rune Scimitar",
        description:
          "As an ironman you'll need to acquire one via drops or smithing. Fire Giants drop it at 1/128, Zamorak Warriors at 1/50. Alternatively, smith one at level 90 Smithing (much later). For now, farm Fire Giants or grab a Rune Sword from the Champions' Guild (32 QP).",
        done: false,
      },
    ],
    trainingMethods: [
      {
        name: "Waterfall Quest (skip to 30)",
        xpPerHour: "N/A",
        notes: "Do this first — 13,750 free Attack XP with no level requirements.",
        recommended: true,
      },
      {
        name: "Al Kharid Warriors (lv9)",
        xpPerHour: "~10,000–15,000",
        notes: "Respawn quickly, close to a bank. Good AFK early option from level 20+.",
        recommended: true,
      },
      {
        name: "Cows / Goblins",
        xpPerHour: "~8,000–12,000",
        notes:
          "Low level cannon fodder. Fine for the very early levels before you have decent gear.",
      },
      {
        name: "Barbarians (Barbarian Village)",
        xpPerHour: "~15,000–20,000",
        notes: "Decent XP from level 25+. Drop useful early loot. No bank nearby — bring food.",
      },
    ],
  },
];
