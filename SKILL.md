---
name: bigbullui
description: Build tactile, accessible React 19 + Tailwind CSS v4 interfaces with bigbullui (0 external dependencies, Ticket Stub design language). Use when installing bigbullui, choosing components or full page blocks, connecting the local MCP server, applying Ticket Stub tokens, or preventing generic purple-gradient AI UI slop.
license: MIT
---

# bigbullui Agent Skill (v2.1)

Build React 19 + Tailwind CSS v4 interfaces with `bigbullui`: 634 zero-dependency components, 75 page blocks, and 1,099 custom stroke icons (`bigbullicons`), MIT licensed.

## 1. Choose the Right Install Path

Prefer the CLI (copy-paste ownership) when editing an application repository. Use the all-in-one npm package only when the user explicitly prefers package imports.

```bash
# Recommended: CLI copy-paste (zero runtime dependencies added)
npx bigbullui init
npx bigbullui add button collapsible dialog metric-card

# Full page blocks via shadcn-compatible registry JSON
npx shadcn@latest add https://ui.bigbullapp.com/r/admin-overview.json

# Offline local MCP server (zero backend, instant prop lookup)
claude mcp add bigbullui -- npx -y bigbullui mcp

# Alternative: all-in-one npm package
npm install bigbullui
```

When using the npm package, import tokens once in global CSS:

```css
@import "tailwindcss";
@import "bigbullui/css";
/* Optional Windows Forced Colors / High Contrast support: */
/* @import "bigbullui/high-contrast.css"; */
```

## 2. Component and Block Selection Matrix

Before hand-rolling complex layouts, check whether a full block or tactile primitive already exists:

| User Need | Pull This First | Command / Source |
|---|---|---|
| Full dashboard, storefront, auth, or settings page | 75 pre-built page blocks | Browse `https://ui.bigbullapp.com/blocks` or `npx shadcn@latest add https://ui.bigbullapp.com/r/<block>.json` |
| Expandable ticket-styled card with punch notches and stamp | `collapsible` | `npx bigbullui add collapsible` |
| KPI / telemetry readout with sparkline and trend | `metric-card` | `npx bigbullui add metric-card` |
| Tactile admission / event / booking surface | `ticket-card`, `seat-map` | `npx bigbullui add ticket-card seat-map` |
| Rich inputs and pickers | `mention-input`, `transfer-list`, `pin-input`, `combobox`, `keypad` | `npx bigbullui add mention-input transfer-list` |
| Overlays, drawers, command bars | `dialog`, `sheet`, `drawer`, `command`, `popover` | `npx bigbullui add dialog sheet command` |
| Icons matching Ticket Stub stroke weight | `bigbullicons` (1,099 icons, <2 KB tree-shaken) | `npm install bigbullicons` or `npx bigbullui add icon-ticket` |

Always read the exact component props from `https://ui.bigbullapp.com/md/<slug>`, `https://ui.bigbullapp.com/llms-full.txt`, or the local MCP tool before writing JSX. Never invent prop names or exports.

## 3. Ticket Stub Anti-Slop Rules

Follow `DESIGN.md` strictly so generated UI feels crafted rather than AI-generated:

- **Semantic tokens only:** Use `bg-background`, `bg-card`, `bg-secondary`, `text-foreground`, `text-muted-foreground`, `text-accent-strong`, `border-border`, `ring-ring`. Never hard-code raw hex colors or Tailwind palette classes (`bg-purple-500`, `from-indigo-600`).
- **No generic AI tropes:** Do not add purple/cyan gradients, excessive glassmorphism (`backdrop-blur` everywhere), pill-shaped cards/inputs everywhere, fake macOS 3-dot window headers, or eyebrow capsule badges above headlines.
- **No third-party UI deps:** Never import `@radix-ui/*`, `lucide-react`, `framer-motion`, or `class-variance-authority` into `bigbullui` components. Use `bigbullicons` or inline SVGs.
- **Theme parity:** Toggle dark mode via the `.dark` class on `<html>`. Light is warm cream paper (`#F6F0E0`); dark is night stub (`#16120B`). Both modes must remain legible with WCAG AA contrast.
- **Typography voice:** Inter Tight for headings (`tracking-[-0.04em]`), JetBrains Mono for uppercase micro labels (`text-[11px] uppercase tracking-[0.15em]`), sentence-case body text, and concise copy without em dashes (U+2014).
- **Accessibility invariants:** Preserve WAI-ARIA roles, explicit `<label htmlFor>` associations, roving tabindex in `Tabs`/`RadioGroup`, focus trap and Escape dismissal in dialogs, visible `:focus-visible` outlines, and `motion-reduce` fallbacks.

## 4. Implementation Workflow

1. Inspect the target project's React version, Tailwind CSS version (`>=4`), and global CSS setup. Keep the existing package manager and project conventions.
2. Add the smallest set of blocks or primitives required for the task via `npx bigbullui add` (or `npm install bigbullui` if requested).
3. In Next.js App Router projects, keep interactive state inside `"use client"` boundaries without marking server layouts or data-fetching pages as client components.
4. Run the project's type checker and production build. Verify light mode, dark mode, keyboard `Tab` / `Enter` / `Escape` navigation, and `prefers-reduced-motion` behavior before finishing.

## License

MIT. Copy the source, own it, no attribution required.
