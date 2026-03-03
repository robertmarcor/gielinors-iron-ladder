import type { QuestGoal } from "../goalData";

export const QUEST_GOALS: QuestGoal[] = [
  {
    id: "2",
    type: "quest",
    name: "Waterfall Quest",
    category: "Early Game",
    icon: "https://oldschool.runescape.wiki/images/Waterfall_Quest.png",
    tagline: "Skip the grind, skip straight to level 30.",
    description:
      "Investigate the legend of elven King Baxtorian and his hidden treasure beneath the Baxtorian Falls. No skill requirements — just items, a bit of running, and some dungeon navigation.",
    why: "Early on your character is weak — you're hitting 0s, losing fights, and struggling with anything that hits back. Waterfall Quest hands you 13,750 Attack and 13,750 Strength XP for free, jumping you from level 1 straight to level 30 in both. It's the single best thing you can do for a new ironman account before touching combat.",
    rewards: "13,750 Attack XP, 13,750 Strength XP, 1 Quest Point",
    completed: false,
    timeEst: "~45 min",
    steps: [
      {
        id: 1,
        name: "Gather required items",
        description:
          "You need: Rope (buy from any general store), 6 Air runes, 6 Earth runes, 6 Water runes. Grab food too — you'll be running past Fire Giants.",
        done: false,
      },
      {
        id: 2,
        name: "Speak to Almera",
        description:
          "Find Almera's house north-east of Baxtorian Falls (use a games necklace to teleport to Barbarian Outpost, then run south). Start the quest.",
        done: false,
      },
      {
        id: 3,
        name: "Get Glarial's Pebble",
        description:
          "Head to the Tree Gnome Village dungeon. Find Golrie locked in the west room — use the key from the nearby crate to free him. He gives you Glarial's Pebble.",
        done: false,
      },
      {
        id: 4,
        name: "Raid Glarial's Tomb",
        description:
          "Bank all weapons, armour, runes, and arrows before entering — the tomb restricts them. Use the pebble on the tombstone south-east of Baxtorian Falls. Grab Glarial's Amulet (from the chest) and Glarial's Urn (from the coffin).",
        done: false,
      },
      {
        id: 5,
        name: "Complete the Waterfall Dungeon",
        description:
          "Return to Almera, board the raft, use your rope on the rock then the dead tree to reach the waterfall entrance. Inside, grab the key from crates, then use one Air, Earth, and Water rune on each of the 6 pillars. Use the amulet on the Statue of Glarial, then the urn on the Chalice of Eternity.",
        done: false,
        active: true,
      },
    ],
    itemReqs: [
      { name: "Rope", quantity: 1, highlight: true },
      { name: "Air Rune", quantity: 6 },
      { name: "Earth Rune", quantity: 6 },
      { name: "Water Rune", quantity: 6 },
      { name: "Food (for dungeon)" },
    ],
    tips: [
      "You can complete this at level 3 combat with no skill requirements whatsoever. Just don't get hit.",
      "Bank everything before entering Glarial's Tomb — weapons, armour, runes, logs, and arrows are all restricted. Jewellery like a games necklace is fine.",
      "Inside the Waterfall Dungeon, attack a shadow spider in the first room — it's single combat, which stops Fire Giants from attacking you as you pass.",
      "Do NOT swim from the raft island without your rope. Use the rope on the rock, then the dead tree to reach the entrance.",
    ],
  },

  {
    id: "3",
    type: "quest",
    name: "Witch's House",
    category: "Early Game",
    icon: "https://oldschool.runescape.wiki/images/Witch%27s_House.png",
    tagline: "A witch, a mouse, and 6,325 Hitpoints XP.",
    description:
      "A boy in Taverley kicked his ball into the garden of a scary old witch. Help him retrieve it — and survive a four-stage boss in her shed.",
    why: "Witch's House hands you 6,325 free Hitpoints XP, pushing you from level 1 HP to around level 20. That extra cushion means you stop dying to everything and can actually engage with early combat content without sweating every single hit.",
    rewards: "6,325 Hitpoints XP, 4 Quest Points",
    completed: false,
    timeEst: "~20 min",
    steps: [
      {
        id: 1,
        name: "Grab Cheese from Draynor",
        description:
          "You'll need Cheese for the quest. When you're in Draynor Village, pop into Aggie's house — there's free Cheese on the table. Pick some up while you're there.",
        done: false,
      },
      {
        id: 2,
        name: "Talk to the Boy in Taverley",
        description:
          "Find the boy near the eastern gate entrance of Taverley. He'll explain his ball is trapped in the witch's garden. Start the quest.",
        done: false,
      },
      {
        id: 3,
        name: "Enter the witch's house",
        description:
          "Look under the pot north of the front door to find the door key. Read the diary inside. Go to the basement, search the boxes for Leather Gloves, then use the magnet from the cupboard. Use Cheese on the mouse hole — quickly use the magnet on the mouse to unlock the garden door.",
        done: false,
      },
      {
        id: 4,
        name: "Sneak through the garden",
        description:
          "The witch patrols the centre of the garden. Hug the hedges around the perimeter to avoid her. Search the fountain for a key, then unlock the shed.",
        done: false,
      },
      {
        id: 5,
        name: "Defeat the Witch's Experiment",
        description:
          "Kill the experiment four times — it changes form each time (Skavid lv19 → Spider lv30 → Bear lv42 → Wolf lv53). Do not flee or you restart from the beginning. Take the ball and return it to the boy.",
        done: false,
        active: true,
      },
    ],
    itemReqs: [
      { name: "Cheese", quantity: 1, highlight: true },
      { name: "Leather Gloves (obtainable in-quest)" },
      { name: "Weapon & food (for 4-phase fight)" },
    ],
    tips: [
      "Pick up Cheese for free from Aggie's house in Draynor Village — no need to buy it.",
      "Bring a few pieces of Cheese in case you miss the mouse. It's a quick interaction.",
      "The experiment fight is 4 consecutive phases with no break. Bring enough food for a level 53 wolf at the end.",
      "You can safespot phases 1 and 2 by cornering them in the north-east of the shed. Phases 3 and 4 can be safespotted from the south wall using Ranged or Magic.",
      "Do NOT let the witch see you after you've picked up the ball — she'll teleport you outside and you'll have to re-unlock the shed.",
    ],
  },
];
