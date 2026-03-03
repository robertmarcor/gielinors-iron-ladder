"use client";

const FEATURES = [
  {
    icon: "🗺",
    title: "Custom Activity Builder",
    body: "Create your own step-by-step activity guides tailored to your ironman's current gear and stats.",
  },
  {
    icon: "⚙",
    title: "Gear Progression Designer",
    body: "Build and share your own gear progression paths. Map routes for any budget or playstyle.",
  },
  {
    icon: "👥",
    title: "Browse Community Builds",
    body: "Discover routes and activities created by other players. Filter by total level, playstyle, or content type.",
  },
  {
    icon: "⭐",
    title: "Rate & Comment",
    body: "Upvote guides that helped you, leave tips in the comments, and contribute to a growing knowledge base.",
  },
];

export default function CommunityPanel() {
  return (
    <div className="flex-1 overflow-y-auto bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-8 py-16 flex flex-col items-center text-center">
        {/* Coming soon badge */}
        <div className="font-heading  tracking-[0.2em] px-3 py-1.5 border-2 border-accent/40 text-accent/70 mb-8">
          COMING SOON
        </div>

        {/* Main heading */}
        <h1 className="font-display text-3xl sm:text-4xl text-card-foreground tracking-wide leading-tight mb-4">
          Community Hub
        </h1>

        <p className="font-body  italic text-muted-foreground leading-relaxed max-w-lg mb-12">
          When the project is complete, the community hub will open — a platform
          for ironmen to share their own activities, gear progressions, and
          strategies with each other.
        </p>

        {/* Feature cards */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="bg-card border-2 border-border p-5 text-left opacity-60 relative overflow-hidden"
            >
              {/* Lock overlay hint */}
              <div className="absolute top-3 right-3">
                <span className="font-heading  tracking-widest text-muted-foreground/40 border border-border px-1.5 py-0.5">
                  LOCKED
                </span>
              </div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="text-xl leading-none grayscale">{f.icon}</span>
                <span className="font-heading  tracking-widest text-card-foreground/70">
                  {f.title}
                </span>
              </div>
              <p className="font-body  italic text-muted-foreground/60 leading-relaxed">
                {f.body}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="flex flex-col items-center gap-2">
          <span className="font-heading  tracking-[0.15em] text-muted-foreground/50">
            ☠ IRONMAN ONLY
          </span>
          <p className="font-body  italic text-muted-foreground/40">
            This feature will be available once the core ladder is complete.
          </p>
        </div>
      </div>
    </div>
  );
}
