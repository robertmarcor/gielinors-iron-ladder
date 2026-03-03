import GielinorLogo from "./GielinorLogo";
import { FOOTER_TEXT } from "./FooterText";

export default function Footer() {
  return (
    <footer className="shrink-0 bg-primary border-t-2 border-border shadow-[0_-2px_8px_rgba(0,0,0,0.35)]">
      {/* Top accent line */}
      <div className="h-px bg-gradient-accent-bar opacity-60" />

      <div className="flex flex-col gap-4 px-8 py-5">
        {/* Logo row — full width */}
        <div className="flex items-center gap-2">
          <GielinorLogo size={22} />
          <span className="font-display  tracking-widest text-primary-foreground [text-shadow:0_1px_4px_rgba(0,0,0,0.5)]">
            {FOOTER_TEXT.branding.name}
          </span>
        </div>

        {/* 3-column content */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Col 1 — About */}
          <div className="flex flex-col gap-2">
            <span className="font-heading  tracking-[0.18em] text-muted-foreground">
              {FOOTER_TEXT.branding.sectionLabel}
            </span>
            <p className="font-body  italic text-muted-foreground/70 leading-relaxed">
              {FOOTER_TEXT.branding.tagline}
            </p>
          </div>

          {/* Col 2 — Links */}
          <div className="flex flex-col gap-2">
            <span className="font-heading  tracking-[0.18em] text-muted-foreground">
              {FOOTER_TEXT.links.sectionLabel}
            </span>
            {FOOTER_TEXT.links.items.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-heading  tracking-widest text-accent/70 hover:text-accent transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Col 3 — Credits */}
          <div className="flex flex-col gap-2">
            <span className="font-heading  tracking-[0.18em] text-muted-foreground">
              {FOOTER_TEXT.attribution.sectionLabel}
            </span>
            <p className="font-heading  tracking-widest text-muted-foreground">
              {FOOTER_TEXT.attribution.credit}{" "}
              <span className="text-accent">
                {FOOTER_TEXT.attribution.operator}
              </span>
            </p>
            <p className="font-body  italic text-muted-foreground/50 leading-relaxed">
              {FOOTER_TEXT.attribution.disclaimer1}
              <br />
              {FOOTER_TEXT.attribution.disclaimer2}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
