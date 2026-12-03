# bigbullui Design System (Ticket Stub)

> Tactile admission-ticket aesthetic for React 19 and Tailwind CSS v4: warm cream paper in light mode, night stub charcoal in dark mode, stamp-red ink accents, dashed perforation rules, and zero third-party UI dependencies.

- **Website:** https://ui.bigbullapp.com
- **Repository:** https://github.com/F0Rextasy/bigbullui
- **License:** MIT
- **Stack:** React 19, Tailwind CSS v4 (`@theme inline`), CSS custom properties, inline SVG (`bigbullicons`)

## 1. Visual Theme and Atmosphere

`bigbullui` replaces generic purple-gradient SaaS chrome with the physical tactility of well-printed theater and transit admission stubs. Surfaces carry subtle warm paper tone, crisp ink outlines, dashed tear perforations, punch notches, and stamp-red action emphasis. Dark mode (`Night Stub`) is a dedicated low-glare warm dark palette rather than a mechanical inversion.

## 2. Color Palette and Semantic Tokens

All colors are defined in `bigbullui.css` as CSS variables (`:root, .light` and `.dark`) and mapped via Tailwind CSS v4 `@theme inline`. Components reference semantic utilities only (`bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `text-accent-strong`, `border-border`, `ring-ring`) and never embed raw hex values.

| Semantic Token | Light (Warm Cream Paper) | Dark (Night Stub) | Role |
|---|---|---|---|
| `--background` | `#f6f0e0` | `#16120b` | Page canvas |
| `--foreground` | `#17130c` | `#f3ead3` | Primary ink copy |
| `--card` | `#fffdf5` | `#1e1810` | Elevated ticket surfaces |
| `--card-foreground` | `#17130c` | `#f3ead3` | Card ink copy |
| `--muted` / `--secondary` | `#ece3cc` | `#241e13` | Subtle panels and tabs |
| `--muted-foreground` | `#6f6350` | `#b0a284` | Secondary labels and metadata |
| `--primary` | `#17130c` | `#f3ead3` | High-contrast primary actions |
| `--primary-foreground` | `#fbf5e8` | `#16120b` | Primary action text |
| `--accent` | `#b53524` | `#c34a31` | Stamp-red fill and indicators |
| `--accent-strong` | `#b53524` | `#e8705a` | High-contrast accent text |
| `--accent-foreground` | `#fff6e8` | `#fff6e6` | Text on accent fills |
| `--border` | `#8f8066` | `#7a6b51` | Structural and dashed borders |
| `--input` | `#807157` | `#86775c` | Form field borders |
| `--ring` | `#bc3a28` | `#e0573d` | `:focus-visible` focus outline |
| `--success` | `#27693c` | `#5cb86e` | Validated / admitted states |
| `--warning` | `#9a4a08` | `#e8a13e` | Standby / caution states |
| `--destructive` | `#b3261e` | `#ff6369` | Destructive / void states |
| `--info` | `#2a648f` | `#6fb3dd` | Informational notices |

Native browser controls and scrollbars inherit `color-scheme: light` and `color-scheme: dark`. Optional Windows Forced Colors / High Contrast overrides ship in `bigbullui/high-contrast.css`.

## 3. Typography and Hierarchy

- **Display and UI Sans:** `Inter Tight` (`--font-inter-tight`, fallback `ui-sans-serif, system-ui, sans-serif`).
  - Headings use weight `600` with tight display tracking (`tracking-[-0.04em]` for H1, `tracking-[-0.03em]` for H2) and compact line-height (`0.96` to `1.06`).
  - Body text uses sentence case with relaxed line-height (`leading-relaxed`).
- **Monospace Metadata:** `JetBrains Mono` (`--font-jetbrains-mono`, fallback `ui-monospace, monospace`).
  - Uppercase micro labels (`text-[11px] uppercase tracking-[0.15em]`), serial numbers, timestamps, badges, KPI readouts, and tabular numeric figures.

## 4. Layout, Geometry, and Surface Details

- **Base Radius:** `--radius: 0.5rem` (`--radius-sm: 4px`, `--radius-md: 6px`, `--radius-lg: 8px`, `--radius-xl: 12px`). Avoid overly pill-rounded containers (`rounded-2xl` / `rounded-3xl` everywhere).
- **Perforation Language:** Use `border-dashed` and `border-2 border-dashed border-border` for tear lines, dividers, and secondary badges; pair solid outer frames with inner dashed outlines on modals and cards.
- **No Fake Window Chrome:** Avoid decorative macOS three-dot title bars, neon glow halos, heavy `backdrop-blur` glassmorphism stacks, or floating pill badges above headlines.

## 5. Motion and Reduced-Motion Contract

- **Easing Curve:** `--ease-snap: cubic-bezier(0.16, 1, 0.3, 1)` for crisp tactile response.
- **Micro-Interactions:** Subtle scale shifts (`hover:scale-[1.02]`, `active:scale-[0.97]`) over `150ms` to `300ms`.
- **Entrance Keyframes:** `fade-in`, `fade-in-up`, `scale-in`, `rise-in`, and `stamp-press` live in `bigbullui.css`.
- **Accessibility Fallback:** Every motion class honors `@media (prefers-reduced-motion: reduce)` and `motion-reduce:*` to disable movement while retaining crisp color and opacity transitions.

## 6. Dark Mode Strategy

Class-based theming via `.dark` on `<html>`, wired through Tailwind v4 `@custom-variant dark (&:is(.dark *):not(:where(.light, .light *)))`. Do not rely solely on `prefers-color-scheme` media queries; persist user choice via a lightweight provider with an inline head script to prevent flash of wrong theme.

## 7. Component Engineering Rules

- **Zero External Runtime Dependencies:** Import React and tiny local helpers (`cn`, `focus-trap`, `floating`, `slot`, `presence`, `use-controllable-state`) only. Never import `@radix-ui/*`, `lucide-react`, `framer-motion`, or `class-variance-authority`.
- **WAI-ARIA and Keyboard First:** Explicit `<label htmlFor>` links, ARIA roles (`tablist`, `dialog`, `switch`), roving `tabIndex`, focus traps with stacked `Escape` handling in overlays, and visible `:focus-visible` outlines.
- **Copy Discipline:** Short, direct English UI copy; uppercase reserved for monospace micro labels; no emoji in UI chrome; no em dashes in copy or documentation.

## 8. Quick Usage

```bash
# Copy-paste CLI (recommended)
npx bigbullui init
npx bigbullui add button collapsible dialog metric-card ticket-card

# Coding agent skill + local MCP server
npx skills add F0Rextasy/bigbullui
claude mcp add bigbullui -- npx -y bigbullui mcp
```
