import type { BossGoal } from "../goalData";

export const BOSS_GOALS: BossGoal[] = [
  {
    id: "1",
    type: "boss",
    name: "Kill Brutus",
    category: "Early Game",
    icon: "https://oldschool.runescape.wiki/images/thumb/Brutus.png/280px-Brutus.png?eda9e",
    tagline: "Moo.",
    description:
      "Brutus is an early-game free-to-play boss found in the Lumbridge cow field. You must complete The Ides of Milk quest before you can fight him as a repeatable boss encounter.",
    why: "Brutus is the most accessible boss in the game, teaching core bossing mechanics like special attack dodging. He drops decent early-game gear upgrades and is an excellent source of beginner clue scrolls.",
    rewards: "Mooleta, Bottomless Milk Bucket, Clue Scrolls",
    completed: false,
    timeEst: "~30 min",
    steps: [
      {
        id: 1,
        name: "Complete The Ides of Milk",
        description:
          "You must complete this F2P quest before Brutus becomes a repeatable boss. It's a short quest found in Lumbridge.",
        done: false,
      },
      {
        id: 2,
        name: "Gear up",
        description:
          "Bring a mithril scimitar or better, some food, and activate Protect from Melee if you have it.",
        done: false,
      },
      {
        id: 3,
        name: "Fight Brutus",
        description:
          "Head to the Lumbridge cow field and challenge Brutus. Watch for his charge and stomp special attacks — step out of the highlighted area when you see them.",
        done: false,
        active: true,
      },
    ],
    drops: [
      { name: "Mooleta", rarity: "5/150", notable: true },
      { name: "Bottomless Milk Bucket", rarity: "4/150", notable: true },
      { name: "Cow Slippers", rarity: "1/150", notable: true },
      { name: "Clue Scroll (Beginner)", rarity: "1/15", notable: true },
      { name: "Clue Scroll (Easy)", rarity: "1/40" },
      { name: "Bull Bones", rarity: "Always" },
      { name: "Raw T-bone Steak", rarity: "Always" },
    ],
    recommended: [
      "Mithril Scimitar or better",
      "Trout / Salmon (food)",
      "Protect from Melee prayer",
      "Ranged gear (optional, for safespotting)",
    ],
    tips: [
      "Brutus has two special attacks — a charge and a stomp. Watch for the wind-up animation and step out of the highlighted tile before it lands.",
      "You can safespot him on nearby scenery like plants or troughs, but he will eventually charge through or move around them after a few ticks.",
      "Protect from Melee completely negates his standard attacks. Save food only for the specials.",
      "He counts as a Cow for Slayer tasks assigned by Turael or Spria — efficient early XP.",
    ],
  },
];
