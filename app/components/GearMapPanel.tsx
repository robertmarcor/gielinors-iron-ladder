"use client";

interface GearBox {
  label: string;
  tier: "starter" | "mid" | "high" | "endgame";
}

interface GearTrack {
  style: string;
  icon: string;
  boxes: GearBox[];
}

const TIER_STYLES: Record<GearBox["tier"], string> = {
  starter: "bg-card border-border text-card-foreground/70",
  mid: "bg-card border-accent/30 text-card-foreground",
  high: "bg-accent/10 border-accent/60 text-accent",
  endgame: "bg-accent/20 border-accent text-accent font-bold",
};

const TRACKS: GearTrack[] = [
  {
    style: "Melee",
    icon: "⚔",
    boxes: [
      { label: "Rune", tier: "starter" },
      { label: "Barrows (Guthan/Dharok)", tier: "mid" },
      { label: "Bandos", tier: "high" },
      { label: "Torva", tier: "endgame" },
    ],
  },
  {
    style: "Ranged",
    icon: "🏹",
    boxes: [
      { label: "Black D'hide", tier: "starter" },
      { label: "Blessed D'hide", tier: "mid" },
      { label: "Armadyl", tier: "high" },
      { label: "Masori", tier: "endgame" },
    ],
  },
  {
    style: "Magic",
    icon: "🔮",
    boxes: [
      { label: "Mystic", tier: "starter" },
      { label: "Ahrim's", tier: "mid" },
      { label: "Ancestral", tier: "high" },
      { label: "Virtus", tier: "endgame" },
    ],
  },
  {
    style: "Weapon — Melee",
    icon: "🗡",
    boxes: [
      { label: "Whip / Dragon Scimitar", tier: "starter" },
      { label: "Abyssal Tentacle", tier: "mid" },
      { label: "Blade of Saeldor", tier: "high" },
      { label: "Scythe of Vitur", tier: "endgame" },
    ],
  },
  {
    style: "Weapon — Ranged",
    icon: "🎯",
    boxes: [
      { label: "Magic Shortbow / RCB", tier: "starter" },
      { label: "Blowpipe", tier: "mid" },
      { label: "Toxic Blowpipe + Arma CBow", tier: "high" },
      { label: "Twisted Bow", tier: "endgame" },
    ],
  },
  {
    style: "Weapon — Magic",
    icon: "🪄",
    boxes: [
      { label: "Trident of the Seas", tier: "starter" },
      { label: "Trident of the Swamp", tier: "mid" },
      { label: "Sang Staff", tier: "high" },
      { label: "Tumeken's Shadow", tier: "endgame" },
    ],
  },
  {
    style: "Amulet",
    icon: "📿",
    boxes: [
      { label: "Amulet of Glory", tier: "starter" },
      { label: "Amulet of Fury", tier: "mid" },
      { label: "Amulet of Torture / Anguish", tier: "high" },
      { label: "Amulet of Rancour", tier: "endgame" },
    ],
  },
  {
    style: "Prayer",
    icon: "🙏",
    boxes: [
      { label: "Proselyte", tier: "starter" },
      { label: "Monk Robes + Mitra", tier: "mid" },
      { label: "Devout Boots + Holy Wrench", tier: "high" },
      { label: "Elysian + Inquisitor's", tier: "endgame" },
    ],
  },
];

const TIER_LEGEND: { label: string; tier: GearBox["tier"] }[] = [
  { label: "Starter", tier: "starter" },
  { label: "Mid", tier: "mid" },
  { label: "High", tier: "high" },
  { label: "Endgame", tier: "endgame" },
];

function Arrow() {
  return (
    <div className="flex items-center justify-center shrink-0 w-6">
      <span className="font-heading text-muted-foreground/40 text-base leading-none">
        →
      </span>
    </div>
  );
}

function GearBoxNode({ box }: { box: GearBox }) {
  return (
    <div
      className={`flex items-center justify-center px-3 py-2 border-2 text-center min-w-[100px] max-w-[140px] flex-1 ${TIER_STYLES[box.tier]}`}
    >
      <span className="font-heading  tracking-[0.08em] leading-tight">
        {box.label}
      </span>
    </div>
  );
}

export default function GearMapPanel() {
  return (
    <div className="flex-1 overflow-y-auto bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <h2 className="font-heading  tracking-[0.2em] text-muted-foreground mb-1">
            PROGRESSION GUIDE
          </h2>
          <h1 className="font-display text-2xl text-card-foreground tracking-wide">
            Gear Map
          </h1>
          <p className="font-body  text-muted-foreground mt-2 italic">
            A streamlined path from early-game to endgame for each combat style.
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <span className="font-heading  tracking-[0.15em] text-muted-foreground">
            TIER:
          </span>
          {TIER_LEGEND.map((l) => (
            <div
              key={l.tier}
              className={`flex items-center gap-1.5 px-2.5 py-1 border-2 ${TIER_STYLES[l.tier]}`}
            >
              <span className="font-heading  tracking-widest">
                {l.label.toUpperCase()}
              </span>
            </div>
          ))}
        </div>

        {/* Tracks */}
        <div className="flex flex-col gap-3">
          {TRACKS.map((track) => (
            <div
              key={track.style}
              className="bg-card border-2 border-border px-4 py-3 shadow-[0_2px_6px_rgba(0,0,0,0.25)]"
            >
              {/* Track label */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-base leading-none">{track.icon}</span>
                <span className="font-heading  tracking-[0.15em] text-muted-foreground">
                  {track.style.toUpperCase()}
                </span>
              </div>

              {/* Boxes + arrows */}
              <div className="flex flex-wrap items-center gap-1">
                {track.boxes.map((box, i) => (
                  <div key={box.label} className="flex items-center gap-1">
                    <GearBoxNode box={box} />
                    {i < track.boxes.length - 1 && <Arrow />}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p className="font-body  italic text-muted-foreground/50 mt-6 text-center">
          Gear progression is a guide, not a rule. Use DPS calculator to verify
          each upgrade is worth grinding.
        </p>
      </div>
    </div>
  );
}
