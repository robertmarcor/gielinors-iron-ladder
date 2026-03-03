# OSRS Color Scheme

Tailwind v4 color tokens inspired by Old School RuneScape's dark client aesthetic — near-black slate panels, hard borders, and gold as the dominant text and accent colour.

---

## Default Theme (Dark)

Dark is the default (`:root`). Light activates via `@media (prefers-color-scheme: light)`.

| Token | Dark (default) | Light | Description |
|---|---|---|---|
| `background` | `#0f0f18` | `#e8e4d8` | Page canvas |
| `foreground` | `#ffd700` | `#0f0f18` | Default body text |
| `primary` | `#1c1c2a` | `#1c1c2a` | Navbar / primary panel surface |
| `primary-foreground` | `#ffd700` | `#ffd700` | Text on primary surfaces |
| `secondary` | `#252535` | `#d4cfc4` | Secondary panels / inset areas |
| `secondary-foreground` | `#c8c4a0` | `#2a2838` | Text on secondary surfaces |
| `accent` | `#c9962a` | `#b07818` | Gold coin / XP drop highlight |
| `accent-foreground` | `#0f0f18` | `#0f0f18` | Text on accent surfaces |
| `muted` | `#303040` | `#b8b4aa` | Disabled / placeholder surfaces |
| `muted-foreground` | `#78788a` | `#706c64` | Muted / subtle text |
| `border` | `#2c2c3e` | `#2c2c3e` | Panel edge separators |
| `card` | `#181826` | `#f0ece0` | Raised panel surface |
| `card-foreground` | `#ffd700` | `#0f0f18` | Text on card surfaces |

---

## Design Direction

**Dark (default):** Near-black slate (`#0f0f18`) with OSRS iconic yellow-gold (`#ffd700`) as the primary text and accent. Panels are layered dark slates (`#181826`, `#252535`). No brown tones — cold, sharp, authoritative. The gold does all the atmosphere work.

**Light:** A warm stone-parchment canvas (`#e8e4d8`) with the same dark primary panel and a slightly deeper gold for legibility. Keeps the editorial seriousness of the dark theme.

---

## Usage

```tsx
/* Page surface + default text */
<div className="bg-background text-foreground" />

/* Primary panel (navbar, key surfaces) */
<div className="bg-primary text-primary-foreground" />

/* Secondary panel */
<div className="bg-secondary text-secondary-foreground" />

/* Gold accent badge / XP label */
<span className="bg-accent text-accent-foreground" />

/* Raised card */
<div className="bg-card text-card-foreground border border-border" />

/* Placeholder / disabled text */
<p className="text-muted-foreground" />

/* Muted surface */
<div className="bg-muted" />
```

---

## Defined In

`app/globals.css` — CSS custom properties under `:root` (dark default) and `@media (prefers-color-scheme: light)`, mapped to Tailwind utilities via `@theme inline`.
