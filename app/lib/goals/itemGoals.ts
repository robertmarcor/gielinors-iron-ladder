import type { ItemGoal } from "../goalData";

export const ITEM_GOALS: ItemGoal[] = [
  {
    id: "7",
    type: "item",
    name: "Herb Sack",
    category: "Mid Game",
    icon: "https://oldschool.runescape.wiki/images/Herb_sack.png",
    tagline: "Stop banking mid-task.",
    description:
      "The Herb Sack stores up to 30 of each grimy herb (450 total) in a single inventory slot. Purchased for 750 Slayer reward points from any Slayer master, or 250 points from Farmer Gricoller's Rewards at Tithe Farm. Requires 58 Herblore to buy — this cannot be boosted.",
    why: "During Slayer tasks like Aberrant Spectres, Chaos Druids, or Flesh Crawlers, herbs drop constantly and eat through your inventory in minutes. The Herb Sack collapses all of that into one slot, meaning longer tasks without banking and significantly more herbs collected per hour. On an ironman this directly translates to more potions and more GP.",
    rewards: "1 inventory slot replaces up to 30 herb stacks",
    completed: false,
    timeEst: "Varies (~20–40 hrs Slayer for points)",
    steps: [
      {
        id: 1,
        name: "Reach 58 Herblore",
        description:
          "You must have 58 Herblore to purchase the Herb Sack. This cannot be boosted. Ranarr potions, Irit potions, and Avantoe potions will get you there. Completing quests like Druidic Ritual, Jungle Potion, and Zogre Flesh Eaters gives early Herblore XP.",
        done: false,
      },
      {
        id: 2,
        name: "Accumulate 750 Slayer points",
        description:
          "Complete Slayer tasks from any master. Points scale with master difficulty — Konar, Nieve/Steve, and Duradel give the most. Doing every 10th task and every 50th task chains bonus points. Alternatively, grind Tithe Farm for 250 points (requires level 34 Farming).",
        done: false,
        active: true,
      },
      {
        id: 3,
        name: "Buy from a Slayer master",
        description:
          "Open the Slayer Rewards shop from any Slayer master and purchase the Herb Sack for 750 points. Keep it open — it will auto-deposit grimy herbs when picking them up.",
        done: false,
      },
    ],
  },

  {
    id: "8",
    type: "item",
    name: "Rune Pouch",
    category: "Mid Game",
    icon: "https://oldschool.runescape.wiki/images/Rune_pouch.png",
    tagline: "Three rune types. One inventory slot.",
    description:
      "The Rune Pouch stores 16,000 of up to three rune types in a single inventory slot. Runes stored inside can be used to cast spells directly. Costs 750 Slayer reward points, or can be bought via the Mage Training Arena for pizazz points.",
    why: "Without a Rune Pouch, carrying multiple spell setups (e.g. teleports + combat magic + utility spells) burns through your inventory fast. This single item frees up two slots permanently and is considered essential for any content requiring magic — Slayer, bossing, questing, and especially anything with prayer flicking or gear switching where every slot matters.",
    rewards: "2 free inventory slots for magic users",
    completed: false,
    timeEst: "Varies (~20–40 hrs Slayer for points)",
    steps: [
      {
        id: 1,
        name: "Accumulate 750 Slayer points",
        description:
          "Grind Slayer tasks — prioritise Konar, Nieve/Steve, or Duradel for the highest point rewards. Bonus points are awarded on every 10th and 50th task streak. You only need one rune pouch per account, so this is a one-time cost.",
        done: false,
        active: true,
      },
      {
        id: 2,
        name: "Buy from a Slayer master",
        description:
          "Open the Slayer Rewards shop and purchase the Rune Pouch for 750 points. Configure it with your most-used rune combination (e.g. law + air + water for teleports).",
        done: false,
      },
    ],
  },
];
