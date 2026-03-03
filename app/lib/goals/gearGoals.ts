import type { GearGoal } from "../goalData";

export const GEAR_GOALS: GearGoal[] = [
  {
    id: "6",
    type: "gear",
    name: "Barrows Gloves",
    category: "Mid Game",
    icon: "https://oldschool.runescape.wiki/images/Barrows_gloves.png",
    tagline: "The best gloves in the game. Worth every quest.",
    description:
      "Barrows Gloves are purchased from the Culinaromancer's Chest in the Lumbridge Castle cellar after completing the full Recipe for Disaster quest. They cost 130,000 coins (104,000 with Elite Lumbridge & Draynor Diary).",
    why: "Barrows Gloves offer the second highest melee offensive bonuses of any gloves (+12 to all attack styles, +12 strength), the second highest ranged offensive bonus, and third highest magic bonus. They're the best all-around gloves in the game for almost every piece of content — from Slayer to Raids. Getting them is a long-term goal every ironman should plan around.",
    rewards: "Barrows Gloves (+12 all attack, +12 str, +12 all def)",
    completed: false,
    timeEst: "~40–80 hrs total",
    steps: [
      {
        id: 1,
        name: "Meet the base skill requirements",
        description:
          "Recipe for Disaster requires many skills across its subquests. Key requirements include: 40 Cooking, 53 Thieving, 59 Magic, 40 Ranged, 50 Firemaking, 50 Mining, 53 Fishing, 50 Agility, 48 Crafting.",
        done: false,
      },
      {
        id: 2,
        name: "Complete all prerequisite quests",
        description:
          "RfD has many subquests, each requiring specific quests first. Work through them progressively — Goblin Generals, Pirate Pete, Lumbridge Guide, Evil Dave, Skrach Uglogwee, Awowogei, Sir Amik Varze, and Culinaromancer.",
        done: false,
      },
      {
        id: 3,
        name: "Complete Recipe for Disaster",
        description:
          "Fight all 10 bosses in the Culinaromancer's lair. Recommended combat level 100+ for comfortable kills. Bring strong melee and ranged setups with plenty of food.",
        done: false,
        active: true,
      },
      {
        id: 4,
        name: "Buy from the Culinaromancer's Chest",
        description:
          "After completing RfD, open the Culinaromancer's Chest in the Lumbridge Castle cellar and purchase Barrows Gloves for 130,000 coins.",
        done: false,
      },
    ],
  },
];
