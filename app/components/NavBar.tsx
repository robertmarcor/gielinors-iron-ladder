import Image from "next/image";
import GielinorLogo from "./GielinorLogo";

export type NavTab = "adviser" | "tips" | "gearmap" | "community";

const NAV_TABS: { id: NavTab; label: string }[] = [
  { id: "adviser", label: "Activity Adviser" },
  { id: "tips", label: "Tips" },
  { id: "gearmap", label: "Gear Map" },
  { id: "community", label: "Community" },
];

interface NavBarProps {
  username: string;
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  onReset: () => void;
}

export default function NavBar({
  username,
  activeTab,
  onTabChange,
  onReset,
}: NavBarProps) {
  const highscoresUrl = `https://secure.runescape.com/m=hiscore_oldschool_ironman/hiscorepersonal?user1=${encodeURIComponent(username)}`;

  return (
    <nav className="shrink-0 h-12 flex items-center justify-between px-4 sm:px-6 bg-primary border-b-2 border-border z-50 shadow-[0_2px_8px_rgba(0,0,0,0.4)]">
      {/* Logo */}
      <button
        onClick={onReset}
        className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity duration-150"
      >
        <GielinorLogo size={24} />
        <span className="font-display tracking-wider text-primary-foreground text-[clamp(0.75rem,2vw,0.95rem)] [text-shadow:0_1px_4px_rgba(0,0,0,0.5)]">
          IRON LADDER
        </span>
      </button>

      {/* Nav links — desktop only */}
      <div className="hidden lg:flex items-center gap-6">
        {NAV_TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`font-heading  tracking-[0.12em] cursor-pointer transition-colors duration-150 ${
              activeTab === tab.id
                ? "text-primary-foreground border-b border-primary-foreground pb-px"
                : "text-primary-foreground/45 hover:text-primary-foreground/70"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Character badge — links to OSRS highscores */}
      <a
        href={highscoresUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 hover:opacity-80 transition-opacity duration-150"
      >
        <span className="hidden sm:inline font-heading  tracking-wider text-primary-foreground/60">
          {username}
        </span>
        <Image
          src="/images/ui/badges/ironman-badge.png"
          alt="Ironman"
          className="opacity-90"
          width={16}
          height={16}
        />
      </a>
    </nav>
  );
}
