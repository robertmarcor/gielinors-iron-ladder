export const ONBOARDING_TEXT = {
  hero: {
    titleLines: ["Gielenor's", "Iron Ladder"] as const,
    tagline: "Goal Setting & Progression Tracking",
  },

  description: {
    p1: "Gielinor's Iron Ladder is a progression guide built for new Ironmen stepping into the world of Gielenor for the first time \u2014 and experiencing old school RuneScape for the first time.",
    p2: {
      before:
        "Forget most efficient routes that skips big parts of the game and focuses on playing less. \nThis guide follows the rhythm of the game itself \u2014 weaving together quests, skill milestones, gear upgrades, and boss encounters into a journey that feels\u00a0",
      emphasis: "earned",
      after: "\u00a0at every step.",
    },
    p3: "Every piece of gear has a story. Every quest unlocks a door. Every level is a story to be remembered.",
  },

  features: [
    {
      icon: "/images/ui/tab/quests.png",
      title: "Roadmap",
      desc: "A curated path through quests, gear, and bosses — in the order the game was meant to be played.",
    },
    {
      icon: "/images/ui/tab/stats.png",
      title: "Character",
      desc: "Your skills, combat level, and quest points at a glance as you progress.",
    },
    {
      icon: "/images/ui/tab/combat.png",
      title: "Quests",
      desc: "Quest steps woven into your progression at exactly the right moment.",
    },
  ],
  form: {
    sectionLabel: "YOUR ACCOUNT",
    usernameLabel: "OSRS USERNAME",
    usernamePlaceholder: "Username",
    helpText:
      "Used to identify your save. No account creation required \u2014 your progress is stored locally on this device.",
    submitIdle: "BEGIN THE JOURNEY",
    submitLoading: "BEGINNING YOUR JOURNEY\u2026",
  },

  savedProfiles: {
    sectionLabel: "SAVED CHARACTERS",
    continueLabel: "CONTINUE",
    newCharacterLabel: "NEW CHARACTER",
  },

  errors: {
    empty: "Enter your OSRS username to begin.",
    tooLong: "OSRS usernames cannot exceed 12 characters.",
  },
} as const;
