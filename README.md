<div align="center">
  <img src="https://ui.bigbullapp.com/logo.svg" alt="bigbullui logo" width="88" />
  <h1>bigbullui</h1>
  <p><strong>Tactile React 19 + Tailwind CSS v4 components that don't look AI-generated.</strong></p>
  <p>634 zero-dependency React 19 components, 75 page blocks, and 1,099 custom icons in the Ticket Stub design language. Copy-paste, CLI, shadcn registry, zero-backend local MCP server, and <code>SKILL.md</code>. MIT licensed.</p>
  <p>
    <a href="https://www.npmjs.com/package/bigbullui"><img src="https://badge.fury.io/js/bigbullui.svg" alt="npm version" /></a>
    <a href="https://github.com/F0Rextasy/bigbullui/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT" /></a>
    <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19-blue.svg" alt="React 19" /></a>
    <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8.svg" alt="Tailwind CSS v4" /></a>
    <a href="https://github.com/F0Rextasy/bigbullui"><img src="https://img.shields.io/badge/dependencies-0-success.svg" alt="Zero Dependencies" /></a>
    <a href="https://github.com/F0Rextasy/bigbullui/actions/workflows/ci.yml"><img src="https://github.com/F0Rextasy/bigbullui/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
    <a href="https://t.me/BigBull_App"><img src="https://img.shields.io/badge/Telegram-Community-26A5E4?logo=telegram&logoColor=white" alt="Telegram Community" /></a>
    <a href="https://kreosus.com/f0rextasy"><img src="https://img.shields.io/badge/Kreosus-Support-E91E63" alt="Support on Kreosus" /></a>
  </p>
</div>

<p align="center">
  <img src="https://raw.githubusercontent.com/F0Rextasy/bigbullui/main/docs/assets/hero-light.png" alt="bigbullui Warm Cream Paper light theme showcase" width="49%" />
  <img src="https://raw.githubusercontent.com/F0Rextasy/bigbullui/main/docs/assets/hero-dark.png" alt="bigbullui Night Stub dark theme showcase" width="49%" />
</p>

## Why bigbullui

Every second web app shipped today looks like the same purple-gradient Tailwind template backed by 20 Radix and Lucide packages. **bigbullui** takes the opposite path:

<p align="center">
  <img src="https://raw.githubusercontent.com/F0Rextasy/bigbullui/main/docs/assets/hero-comparison.png" alt="Side-by-side comparison: generic purple-gradient AI template vs real bigbullui Ticket Stub admin-overview dashboard" width="100%" />
</p>

- **Zero 3rd-Party Dependencies:** Verified by automated integrity tests. Every component imports React and tiny in-tree helpers (`cn`, `focus-trap`, `floating`, `slot`) only. No Radix, Lucide, or Framer Motion bloat.
- **Ticket Stub Visual Identity:** Warm cream paper light mode (`#F6F0E0`), night stub dark mode (`#16120B`), stamp-red accents (`#B53524` / `#E8705A`), dashed perforation borders, and monospace micro labels.
- **Built for Humans and Coding Agents:** Ships with `SKILL.md`, `DESIGN.md` (plus submission-ready [`docs/awesome-design-md/bigbullui.md`](https://github.com/F0Rextasy/bigbullui/blob/main/docs/awesome-design-md/bigbullui.md)), `llms-full.txt`, per-component `/md/[slug]` endpoints, shadcn registry JSON, and a zero-backend local MCP server (`smithery.yaml` and `glama.json` included).
- **Accessible by Contract:** WAI-ARIA roles, roving tabindex, keyboard Escape stacks, `:focus-visible` outlines, `prefers-reduced-motion` fallbacks, and optional Windows Forced Colors (`bigbullui/high-contrast.css`).
- **634 Production Components:** Curated in v2.0 by removing 10 deprecated `*-v2` duplicates and 16 non-production game/seasonal gimmicks, plus 75 full page blocks and 1,099 custom icons.

### Interactive Walkthrough (Real Live Docs App)

<p align="center">
  <img src="https://raw.githubusercontent.com/F0Rextasy/bigbullui/main/docs/assets/hero-demo.gif" alt="Real bigbullui interactive demo toggling Warm Cream Paper and Night Stub themes across collapsible, tabs, ticket-card, dialog, and admin-overview" width="100%" />
</p>

## Quick Start

### 1. CLI (Recommended, copy-paste ownership)

```bash
npx bigbullui init
npx bigbullui add button collapsible dialog metric-card
```

### 2. AI Coding Agents (Claude Code, Codex, Cursor, Antigravity)

Install the agent skill file so your assistant picks real components and follows Ticket Stub anti-slop rules:

```bash
npx skills add F0Rextasy/bigbullui
```

Or connect the zero-backend local MCP server (bundled catalog and props index with on-demand registry fetch):

```bash
claude mcp add bigbullui -- npx -y bigbullui mcp
```

### 3. shadcn Registry or All-in-One npm

Every component and full page block is published as shadcn-compatible registry JSON:

```bash
npx shadcn@latest add https://ui.bigbullapp.com/r/collapsible.json
npx shadcn@latest add https://ui.bigbullapp.com/r/admin-overview.json
```

Or install as a single package:

```bash
npm install bigbullui
```

```css
@import "tailwindcss";
@import "bigbullui/css";
/* Optional: Windows High Contrast / forced-colors support */
/* @import "bigbullui/high-contrast.css"; */
```

```tsx
import { Button, Collapsible, MetricCard } from "bigbullui";

export function Example() {
  return <Button>Admit One</Button>;
}
```

### Companion Icon Package: `bigbullicons` (1,099 stroke icons)

```bash
npm install bigbullicons
```

```tsx
import { TicketIcon } from "bigbullicons";

export function Example() {
  return <TicketIcon size={20} />;
}
```

Single named icons tree-shake under 2 KB, or pull any single icon via `npx bigbullui add icon-ticket`. Browse live previews at [ui.bigbullapp.com/icons](https://ui.bigbullapp.com/icons).

## Measured Footprint (Real `esbuild` + gzip-9)

Bundled with React externalized, including the local `cn()` and accessibility helpers (0 external npm packages installed):

| Component | Minified | Gzipped | External Deps |
|---|---:|---:|---:|
| `button` | 10.13 KB | **3.43 KB** | 0 |
| `tabs` | 11.57 KB | **4.04 KB** | 0 |
| `collapsible` | 13.09 KB | **4.26 KB** | 0 |
| `metric-card` | 14.58 KB | **4.60 KB** | 0 |
| `dialog` (focus trap + Escape stack) | 14.67 KB | **5.20 KB** | 0 |
| `select` (full keyboard nav) | 14.87 KB | **5.36 KB** | 0 |

## Who is this NOT for?

- If your project must strictly match corporate Material Design or Apple HIG chrome out of the box, `bigbullui` is opinionated in the opposite direction.
- If you want a headless unstyled primitive library without visual direction, use Radix or Base UI directly. `bigbullui` is for developers who want zero third-party dependencies **and** an unmistakable tactile aesthetic out of the box (customizable via CSS variables in `bigbullui.css`).

## Components

<details open>
<summary><strong>Catalog Summary (634 Components · 75 Blocks)</strong> · browse full index at <a href="https://ui.bigbullapp.com/docs">ui.bigbullapp.com/docs</a></summary>

| Group | Count | Highlights |
|---|---:|---|
| **Form & Pickers**: inputs, pickers, toggles and controls | 131 | [`button`](https://ui.bigbullapp.com/docs/button), [`input`](https://ui.bigbullapp.com/docs/input), [`textarea`](https://ui.bigbullapp.com/docs/textarea), [`checkbox`](https://ui.bigbullapp.com/docs/checkbox), [`switch`](https://ui.bigbullapp.com/docs/switch), [`radio-group`](https://ui.bigbullapp.com/docs/radio-group) |
| **Ticket Stub & Display**: surfaces, badges, charts and data views | 365 | [`mention-input`](https://ui.bigbullapp.com/docs/mention-input), [`transfer-list`](https://ui.bigbullapp.com/docs/transfer-list), [`theme-toggle`](https://ui.bigbullapp.com/docs/theme-toggle), [`seat-map`](https://ui.bigbullapp.com/docs/seat-map), [`keypad`](https://ui.bigbullapp.com/docs/keypad), [`ticket-card`](https://ui.bigbullapp.com/docs/ticket-card) |
| **Feedback**: notices, alerts and status indicators | 66 | [`badge`](https://ui.bigbullapp.com/docs/badge), [`progress`](https://ui.bigbullapp.com/docs/progress), [`alert`](https://ui.bigbullapp.com/docs/alert), [`tooltip`](https://ui.bigbullapp.com/docs/tooltip), [`dialog`](https://ui.bigbullapp.com/docs/dialog), [`toast`](https://ui.bigbullapp.com/docs/toast) |
| **Navigation**: command bars, tabs, sidebars and wayfinding | 72 | [`kbd`](https://ui.bigbullapp.com/docs/kbd), [`separator`](https://ui.bigbullapp.com/docs/separator), [`section-heading`](https://ui.bigbullapp.com/docs/section-heading), [`sticky-bar`](https://ui.bigbullapp.com/docs/sticky-bar), [`resizable`](https://ui.bigbullapp.com/docs/resizable), [`scroll-area`](https://ui.bigbullapp.com/docs/scroll-area) |

Full catalog: [Component Docs](https://ui.bigbullapp.com/docs) · [Page Blocks](https://ui.bigbullapp.com/blocks) · [Icons](https://ui.bigbullapp.com/icons) · [llms-full.txt](https://ui.bigbullapp.com/llms-full.txt)
</details>

## More lightweight tools by F0Rextasy

| Tool | Purpose |
|---|---|
| [`mcpdiet`](https://github.com/F0Rextasy/mcpdiet) | Audit and compress MCP server tool schemas into slim on-demand skills to cut context token bloat |
| [`hudpill`](https://github.com/F0Rextasy/hudpill) | Ultra-light floating status HUD and TUI for monitoring background AI coding agents |
| [`slopgate`](https://github.com/F0Rextasy/slopgate) | Zero-LLM deterministic tree-sitter diff gate that catches AI code slop and leaked secrets before commit |
| [`shellveil`](https://github.com/F0Rextasy/shellveil) | Secret-masking wrapper and guardrails for AI coding agents running shell commands |
| [`readmeclip`](https://github.com/F0Rextasy/readmeclip) | Lightweight terminal and window demo recorder built for crisp README GIFs |

## Community & Support

- **Documentation & Live Playground:** https://ui.bigbullapp.com
- **Telegram Community:** https://t.me/BigBull_App
- **Support on Kreosus:** https://kreosus.com/f0rextasy
- **npm Package:** https://www.npmjs.com/package/bigbullui

## Star History

<a href="https://star-history.com/#F0Rextasy/bigbullui&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=F0Rextasy/bigbullui&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=F0Rextasy/bigbullui&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=F0Rextasy/bigbullui&type=Date" />
  </picture>
</a>

## License

MIT © 2026 F0Rextasy. Copy the code, own it.
