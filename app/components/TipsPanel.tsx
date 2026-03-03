"use client";

interface Tip {
  icon: string;
  title: string;
  badge: string;
  badgeColor: string;
  body: string;
  bullets: string[];
  link?: { label: string; href: string };
}

const TIPS: Tip[] = [
  {
    icon: "🍖",
    title: "Combo Eating",
    badge: "SURVIVAL",
    badgeColor: "bg-red-900/60 text-red-300 border-red-800",
    body: "Stack two food items in a single tick to burst heal without wasting ticks. Essential for high-risk PvM.",
    bullets: [
      "Karambwan + any food — eat both in the same tick",
      "Shark + Karambwan = ~36 HP in one tick",
      "Brew + Restore sip counts as a combo with food",
      "Pre-eat before entering high-damage phases",
    ],
  },
  {
    icon: "🔌",
    title: "RuneLite Plugins",
    badge: "SETUP",
    badgeColor: "bg-blue-900/60 text-blue-300 border-blue-800",
    body: "These free RuneLite plugins make ironman progression significantly smoother.",
    bullets: [
      "Item Goals — track drop rates & items needed",
      "Boss Timers — monitor personal kill times",
      "Loot Tracker — log drops per boss/activity",
      "Ironman Toolbox — manage tasks & checklist",
      "GPU Plugin — smoother performance in fights",
    ],
    link: {
      label: "RuneLite Plugin Hub",
      href: "https://runelite.net/plugin-hub",
    },
  },
  {
    icon: "⚡",
    title: "Tick Manipulation & Tile Skipping",
    badge: "EFFICIENCY",
    badgeColor: "bg-yellow-900/60 text-yellow-300 border-yellow-800",
    body: "Cut travel time drastically by using diagonal tile movement and shortcut stacking.",
    bullets: [
      "Walk diagonally instead of orthogonally when possible",
      "Click 1 tile past doorways to avoid door-loading delay",
      "Use Agility shortcuts to skip long walking paths",
      "Home Teleport: plan it during downtime, not mid-activity",
    ],
  },
  {
    icon: "⚔",
    title: "DPS Calculator",
    badge: "BOSSING",
    badgeColor: "bg-green-900/60 text-green-300 border-green-800",
    body: "Always verify your gear setup with a DPS calculator before grinding an upgrade — sometimes the jump is smaller than you think.",
    bullets: [
      "Bitterkoekje DPS Calc — most accurate for OSRS",
      "Compare your current BIS vs next realistic upgrade",
      "Check attack style bonuses (crush vs stab vs slash)",
      "Prayer flicking can outperform a full tier of gear",
    ],
    link: {
      label: "Bitterkoekje DPS Calc",
      href: "https://bitterkoekje.github.io/BiS%20Generator/generator.html",
    },
  },
  {
    icon: "🧪",
    title: "Herblore Efficiency",
    badge: "SKILLING",
    badgeColor: "bg-purple-900/60 text-purple-300 border-purple-800",
    body: "As an ironman, herbs are your most bottlenecked resource. Farm every patch on every run.",
    bullets: [
      "Unlock Hosidius Herb Patch asap — no disease",
      "Use Celastrus & Mahogany for Farm XP alongside herbs",
      "Grimy herbs from Wintertodt supplement early supply",
      "Automate with herb sack + herb patch teleports",
    ],
  },
  {
    icon: "🗺",
    title: "Questing Priority",
    badge: "PROGRESSION",
    badgeColor: "bg-amber-900/60 text-amber-300 border-amber-800",
    body: "Certain quests unlock content worth hundreds of hours of grinding. Do these early.",
    bullets: [
      "Dragon Slayer II — Void, Dragon gear usage",
      "Legends Quest — Karamja diary, Cape of Legends",
      "Regicide — broad bolts, elf content",
      "Desert Treasure — Ancient Magicks",
    ],
  },
];

export default function TipsPanel() {
  return (
    <div className="flex-1 overflow-y-auto bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h2 className="font-heading  tracking-[0.2em] text-muted-foreground mb-1">
            KNOWLEDGE BASE
          </h2>
          <h1 className="font-display text-2xl text-card-foreground tracking-wide">
            Tips & Tricks
          </h1>
          <p className="font-body  text-muted-foreground mt-2 italic">
            Practical ironman knowledge — efficiency over everything.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TIPS.map((tip) => (
            <div
              key={tip.title}
              className="bg-card border-2 border-border flex flex-col gap-3 p-5 shadow-[0_2px_8px_rgba(0,0,0,0.3)] hover:border-accent/40 transition-colors duration-150"
            >
              {/* Card header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl leading-none">{tip.icon}</span>
                  <span className="font-heading  tracking-wide text-card-foreground">
                    {tip.title}
                  </span>
                </div>
                <span
                  className={`shrink-0 font-heading  tracking-[0.15em] px-2 py-0.5 border ${tip.badgeColor}`}
                >
                  {tip.badge}
                </span>
              </div>

              {/* Body */}
              <p className="font-body  italic text-muted-foreground leading-relaxed">
                {tip.body}
              </p>

              {/* Bullets */}
              <ul className="flex flex-col gap-1.5">
                {tip.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-px font-heading  text-accent leading-none">
                      ▸
                    </span>
                    <span className="font-body  text-card-foreground/80">
                      {b}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Optional link */}
              {tip.link && (
                <a
                  href={tip.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto font-heading  tracking-widest text-accent/70 hover:text-accent transition-colors duration-150 self-start"
                >
                  → {tip.link.label}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
