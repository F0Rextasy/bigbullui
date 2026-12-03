# Changelog

## [2.1.0](https://github.com/F0Rextasy/bigbullui/compare/v2.0.1...v2.1.0) (2026-12-03)

### Added

* **Real Visual Showcase Assets:** Added live Playwright-captured `docs/assets/hero-demo.gif` (669 KB, Warm Cream Paper <-> Night Stub theme switching and live interactions across `collapsible`, `tabs`, `switch`, `ticket-card`, `dialog`, and `admin-overview`) and `docs/assets/hero-comparison.png` (331 KB, apples-to-apples side-by-side comparison of a generic purple-gradient AI template vs. real rendered `bigbullui` Ticket Stub `admin-overview`), embedded in `README.md` via absolute raw GitHub URLs.
* **Ecosystem Discovery Manifests:** Added root `smithery.yaml` (stdio manifest for `npx -y bigbullui mcp`), root `glama.json` (Glama MCP directory manifest), and submission-ready `docs/awesome-design-md/bigbullui.md` for `VoltAgent/awesome-design-md`.
* **Automated Packaging, Manifest, and Copy Hygiene Tests:** Expanded `tests/cli.test.mjs` to assert `public/props.json` npm tarball inclusion and schema integrity, validate `smithery.yaml`, `glama.json`, `docs/awesome-design-md/bigbullui.md`, and README visual assets, and enforce zero em-dashes across `DESIGN.md`, `README.md`, `SKILL.md`, and `docs/awesome-design-md/bigbullui.md`.

### Changed

* **Agent Skill Hygiene:** Upgraded `SKILL.md` header to v2.1 and removed the literal em-dash character from the typography voice guideline.

### Fixed

* **`HoverCard` Escape Dismissal:** Prevented restored trigger focus on `Escape` from immediately re-opening `HoverCard` via `onFocus` and cleared pending open timers before scheduling new ones.

## [2.0.1](https://github.com/F0Rextasy/bigbullui/compare/v2.0.0...v2.0.1) (2026-12-03)

### Fixed

* **MCP `get_props` in Published npm Tarballs:** Emit a compact `public/props.json` from `scripts/generate-docs-json.mjs`, bundle `public/props.json`, `SKILL.md`, and `DESIGN.md` in `package.json` `"files"`, and update `bin/mcp.js` `propsIndex()` to read `public/props.json` (with `https://ui.bigbullapp.com/props.json` fallback) instead of `src/data/docs-content.json`.
* **Starter Template (`create-bigbull-app` 1.2.3):** Updated `packages/create-app/template/package.json` dependency from `"bigbullui": "^1.9.0"` to `"bigbullui": "^2.0.0"` and added a test guard keeping starter major versions synchronized with the root package.
* **CLI & Docs Consistency:** Listed `mcp` in `bin/cli.js` `printHelp()`, updated CLI fallback version to `2.0.1`, removed em-dash and emoji from the CLI banner, removed em-dashes from `DESIGN.md`, synced remaining `660` component counts in `app/docs/page.tsx` and `src/data/showcase.json` to `634`, and updated `tests/ssr-baseline.json` file count to `631`.

### Changed

* **README Accuracy & Cross-Links:** Switched README hero screenshots to absolute GitHub raw URLs for `npmjs.com`, clarified local MCP behavior (bundled catalog and props index with on-demand registry fetch), clarified v2.0 pruning scope, and added cross-links to companion F0Rextasy tools.

## [2.0.0](https://github.com/F0Rextasy/bigbullui/compare/v1.9.0...v2.0.0) (2026-12-03)

### Breaking Changes

* **Catalog Anti-Slop Pruning:** Removed 10 redundant `*-v2` duplicate components (`combobox-v2`, `countdown-v2`, `dropdown-menu-v2`, `pagination-v2`, `select-v2`, `sidebar-v2`, `stepper-v2`, `stopwatch-v2`, `tabbar-v2`, `skeleton-v2`) and 16 non-production game/seasonal gimmick components (`seasonal-pumpkin`, `seasonal-snow`, `gacha-pull`, `loot-box`, `boss-bar`, `low-hp-pulse`, `mana-bar`, `damage-vignette`, `fireworks`, `neon-sign`, `combo-counter`, `xp-bar`, `quest-list`, `quest-tracker`, `trophy-shelf`, `medal-display`) so every component in the catalog is production-ready.

### Changed

* **CSS & Modern Web Hygiene:** Pruned 36 unreferenced/duplicate `@keyframes` from `bigbullui.css` (merged `slideIn` into `slide-in`), added native `color-scheme: light` / `color-scheme: dark` declarations for UA form controls and scrollbars.
* **Homepage, HeroShowcase & Agent Docs:** Replaced generic SaaS mockup and eyebrow pill with authentic Ticket Stub originals (`Collapsible`, verified library metrics, interactive controls with explicit `<label htmlFor>` associations), synced live component and block counts across `app/page.tsx` and `app/layout.tsx`, and added one-line agent setup commands (`npx skills add`, `claude mcp add`) on `/docs/agents`.
* **Agent Skill v2 & README:** Upgraded `SKILL.md` with component/block selection matrix and Ticket Stub anti-slop rules; added measured `esbuild` + gzip footprint table and real Warm Cream / Night Stub hero screenshots to `README.md`.

### Fixed

* **Parallel Test Race Condition:** Made `scripts/generate-icon-components.mjs` skip unchanged writes and rename atomically via temp file, eliminating the parallel `npm test` flake on `bigbullicons TicketIcon`.

## [1.9.0](https://github.com/F0Rextasy/bigbullui/compare/v1.8.0...v1.9.0) (2026-11-24)

### Added

* **Zero-Dep UI Primitives & Subpaths:** Add `floating`, `slot`, `presence`, `use-controllable-state`, `direction`, and `react-compat` primitives inside `src/components/ui/lib/` and expose `bigbullui/floating`, `bigbullui/slot`, `bigbullui/presence`, `bigbullui/use-controllable-state`, `bigbullui/direction`, and `bigbullui/react-compat` entrypoints
* **CLI & MCP Workflow Upgrades:** Add `diff`, `remove`, `info`, `--dry-run`, `bigbullui.json` config resolution, `BIGBULLUI_REGISTRY_BASE`, and SSRF host allowlist validation in `bin/cli.js`; add `get_block`, `get_props`, `resources/*`, `prompts/*`, and offline bundled JSON indexes (`public/components.json`, `blocks.json`, `icons.json`) in `bin/mcp.js`
* **Docs Studio & Interactive Developer Tools:** Add zero-dependency TSX/TS/CSS/Bash syntax highlighting + collapsible/numbered `CodeBox`, persisted `npm|pnpm|yarn|bun` selector, multi-file transitive source tabs, live WCAG AA `/docs/design` Theme Studio, isolated `/preview/[slug]` and `/preview/block/[slug]` iframe viewports with `PreviewErrorBoundary`, `/blocks` lazy preview thumbnails, real StackBlitz POST export, `.svg` download + `Copy SVG` + `strokeWidth` slider on `/icons/[name]`, and React Hook Form / Zod / Server Action recipes

### Changed

* **Overlays, Forms, Tables, RTL & CSS Architecture:** Upgrade overlay primitives, WAI-ARIA `DatePicker`/`Calendar` grids, `<form>` reset synchronization (`Checkbox`, `Switch`, `RadioGroup`, `Slider`), logical RTL utilities across 57+ components, deduplicated `@keyframes` and WCAG contrast tokens in `bigbullui.css` / `high-contrast.css`, `asChild` + `forwardRef` + `...props` forwarding, and data-driven props across all 75 page blocks
* **Props Coverage, Tests & A11y Gates:** Enforce `100%` prop coverage (`660/660` components, `2,602` props, `0` empty descriptions), validate all 741+ `public/r/*.json` manifests, expand `tests/dom.test.mjs`, `tests/cli.test.mjs`, and add `tests/site.test.mjs`, and pass 46 live Chromium `axe-core` scans across 21 routes (`0` critical/serious violations)
* **Subpackages (`bigbullicons 1.4.1`, `create-bigbull-app 1.2.2`):** Keep static icon exports server-safe with minified `tsup` chunks, add `Object.hasOwn`/`matchMedia`/`getTotalLength` guards in `bigbullicons`, and add `@/*` TS path alias + persistent `localStorage` `ThemeToggle` + empty-dir safety in `create-bigbull-app`

## [1.8.0](https://github.com/F0Rextasy/bigbullui/compare/v1.7.0...v1.8.0) (2026-11-22)

### Added

* **Exports & Subpaths:** Re-export `isSafeUrl`, `escapeRegExp`, `lockBodyScroll`, and `registerEscapeLayer` from the root `bigbullui` barrel and expose `bigbullui/hooks`, `bigbullui/focus-trap`, and `bigbullui/use-ticket-audio` package subpaths
* **Configurable Helpers:** Add optional `synonyms` prop on `CommandPalette` (removing hardcoded locale-specific keywords) and `templateUrl` / `titlePrefix` props on `DocsStackblitzButton`
* **Real Browser Testing & A11y Coverage:** Add headless Chromium Playwright interaction tests (`tests/dom.test.mjs`) covering 44 core components (`BIGBULL_REQUIRE_DOM=1` enforced in CI) and expand `scripts/a11y-scan.mjs` to 32 `axe-core` scans across light/dark modes and open overlay states
* **AST Docs Generator:** Extract component `*Props` interfaces/types and JSDoc comments directly via TypeScript AST (`scripts/lib/extract-props.mjs`) with `--check` drift verification in `scripts/generate-docs-json.mjs`
* **Starter Template (`create-bigbull-app 1.2.1`):** Configure `Inter_Tight` and `JetBrains_Mono` font variables (`--font-inter-tight`, `--font-jetbrains-mono`), `suppressHydrationWarning`, and an interactive `ThemeToggle`

### Changed

* **Cleaner Package Output (`tsup`):** Disable Rollup splitting (`bundle: false`, `splitting: false`) and rewrite relative ESM/type specifiers to explicit `.mjs` extensions, cutting `npm pack` file count from 3,979 to 2,657 with zero `chunk-*` files while fixing `"sideEffects": ["*.css"]`
* **Strict CSS & Motion Architecture:** Move all 176 inline component `<style>` blocks into `bigbullui.css`, deduplicate/fix missing `@keyframes`, switch sweep/waveform animations to GPU-friendly `transform`, and preserve non-motion color/opacity transitions under `@media (prefers-reduced-motion: reduce)`
* **Strict Lint Baseline:** Resolve all 192 ESLint warnings and upgrade `@typescript-eslint/no-unused-vars`, `react-hooks/exhaustive-deps`, and 6 React Compiler rules to `"error"` in `eslint.config.mjs`
* **Docs Performance & SEO:** Switch `DocsSearch` to lazy-fetch `/components.json` and `/icons.json` on open/focus, add per-component `description`/`canonical`/OpenGraph/Twitter metadata, deprecation banners, and move SSR/test temporary outputs to `os.tmpdir()`

### Fixed

* Fix `cn()` utility conflict resolution (byte-identical with `bin/cli.js`), shared `focus-trap.ts` focus locking/Escape stacking across 18 overlays, and keyboard/ARIA semantics across 21 interactive controls
* Connect previously ignored props/callbacks across `SplitFlap`, `Receipt`, `Meter`, `OrgChart`, `AudioPlayer`, `EmojiPicker`, `PhoneInput`, `EmailInput`, `TaskList`, `ScatterPlot`, and peers; eliminate SSR `new Date()`/locale hydration mismatches across calendar/timer widgets
* Fix behavioral edge cases in `DateRangePicker`, `Truncate`, `CartDrawer`, `ConfirmDialog`, `FileInput`, `TimeRangePicker`, `AddToCartButton`, `BottomSheet`, `HorizonChart`, `SparkBars`, `CalendarHeatmap`, `UserCard`, and `SignaturePad`
* Remove duplicate `"Zero dependencies"` badges on lib docs pages and update outdated `cn()` copy on the homepage

### Security

* Harden `RichTextEditor` paste sanitization (`setHTML` + allowlisted `DOMParser` fallback) and replace `window.prompt` links with an inline safe-URL bar
* Enforce HTTPS-only redirects and atomic writes in `bin/cli.js` and `bin/mcp.js`, validate `DocsStackblitzButton` `templateUrl` via `isSafeUrl`, and guard `ThemeProvider` storage/media access with `try/catch`

### Deprecated

* Mark 10 duplicate `*-v2` variants (`select-v2`, `combobox-v2`, `dropdown-menu-v2`, `pagination-v2`, `sidebar-v2`, `stepper-v2`, `stopwatch-v2`, `tabbar-v2`, `countdown-v2`, `skeleton-v2`) with `status: "deprecated"` and `replacedBy` canonical links, plus `@deprecated` notices on `DocsPropPlayground` and `DocsStackblitzButton` ahead of v2.0.0

## [1.7.0](https://github.com/F0Rextasy/bigbullui/compare/v1.6.1...v1.7.0) (2026-11-18)

### Added

* **bigbullicons (`1.4.0`):** Export 1,099 tree-shakeable named icon components (`TicketIcon`, `HomeIcon`, etc.) from the main entrypoint alongside the [`bigbullicons/dynamic`](https://ui.bigbullapp.com/icons) subpath for dynamic `<StampIcon name="..." />` lookups
* **Page Blocks & Explorer:** Add typed `Props` interfaces, `className` / HTML attribute spreading, optional `onAction` callbacks, and live search/sort/filter wiring across all 75 blocks, plus an interactive `/blocks/[slug]` code/preview/viewport/theme viewer
* **Docs & Search:** Complete `660/660` component usage examples and interactive `use-ticket-audio` preview, lazy per-wave preview chunk loading, paginated `/icons` gallery with detail page links, and Cmd+K search for icons, blocks, and guides
* **Scaffolder (`create-bigbull-app 1.2.0`):** Support `.` current directory scaffolding, `--help` / `-v`, package manager auto-detection (`pnpm`/`yarn`/`bun`/`npm`), `react-jsx` TypeScript template config, and `optimizePackageImports: ["bigbullui"]`

### Changed

* **Overlays & Design Tokens:** Move modals/popovers onto shared portal, reference-counted scroll-lock, and stacked `Escape` handling; include `border-color`, `.light` override specificity, and `@media (prefers-reduced-motion: reduce)` directly in shipped `bigbullui.css` while stripping `@source "./dist"` in `CLI init`/`tokens`
* **CSS Merge & Benchmarks:** Add zero-dependency Tailwind utility conflict resolution to `cn()` and switch `calc-sizes.mjs` / `/benchmarks` to `esbuild` bundled+minified ESM + gzip measurements
* **Registry & CLI/MCP:** Resolve transitive sibling dependencies via BFS for UI items, output proper `components/blocks/<slug>.tsx` targets, pin raw fetches to `v${VERSION}` tags with `main` fallback, and add `list --blocks` / `list --icons`
* **CI & Packaging:** Harden `ci.yml` and `publish.yml` with SHA-pinned actions, `--check` generator gates, `publint`/`attw` checks for root and `packages/icons`, and tag-version verification

### Fixed

* Fix uncontrolled mode (`defaultValue`) in `Select`, `SelectV2`, `Combobox`, and `RadioCards`; eliminate infinite sync loops in `CheckboxGroup`, `Listbox`, and `MultiSelect`
* Eliminate XSS vectors in `MarkdownEditor`, `RichTextEditor` (node-moving `DOMParser` whitelist), `Dock`, and `HtmlPreview` (`sandbox=""`)
* Fix `forwardRef`/`memo` SSR crashes (`AvatarGroup`, `Carousel`, `OrgChart`, `SankeyChart`), SSR hydration mismatches (`useLocalStorage`, time/random components), ReDoS bounds in `RegexTester`/`RegexVisualizer`, `TimezoneSelect` offset formatting, `SerialInput`/`TagInput` regex escaping, and `DataTable`/`DualSlider`/`Tooltip`/`Tabs`/`Accordion` accessibility
* Fix duplicate `<SiteNav />`/`<main>` landmarks on `/docs/migrate`, `/docs/help`, `/docs/shortcuts`, `search-store.ts` host handoff on unmount, dynamic backtick fences in `/md/[slug]`, and OG image catalog validation

### Security

* Add `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy` headers in `next.config.ts`; validate `https?://` links in `/showcase`; untrack `.devlog`, `.codegraph`, and copied skill/agent files from git

### Deprecated

* `DocsPropPlayground` and `DocsStackblitzButton` exports from the root `bigbullui` barrel (internal docs helpers slated for removal in v2.0.0)

## [1.5.2](https://github.com/F0Rextasy/bigbullui/compare/bigbullui-v1.5.1...bigbullui-v1.5.2) (2026-11-04)


### Bug Fixes

* preserve `"use client"` directives across `dist/` ESM and CJS entrypoints (`tsup.config.ts`)
* add `@source "./dist";` to `bigbullui.css` so Tailwind CSS v4 scans installed package classes
* remove invalid `@ui/` and `@components/` target prefixes in `public/r/*.json` for `shadcn add` compatibility
* fix `Popover` and `DropdownMenu` trigger re-open race condition, Escape focus return, ARIA attributes, and keyboard navigation
* stabilize `Dialog`, `Sheet`, `Drawer`, and `AlertDialog` focus-trap effects with callback refs and wire `AlertDialogActionButton` `destructive` styling
* fix `RichTextEditor` duplicate content rendering and global `selectionchange` listener; add `MarkdownPreview` URL XSS sanitization and semantic `h1`-`h4` headings
* harden `useMediaQuery`, `useCopy`, `useHotkey`, `useIntersection`, and `focus-trap.ts` selectors
* fix 170 root component zero-prop SSR crashes across `src/components/ui/*.tsx` and translate leftover Turkish UI strings
* add explicit `type="button"` across 117 UI components and enforce via `tests/integrity.test.mjs`
* support transitive BFS `registryDependencies` and npm-installed `add --all` in `bin/cli.js`; add in-memory index caching and fix block URLs in `bin/mcp.js`
* support `lib` entries (`hooks`, `focus-trap`, `use-ticket-audio`) in `/docs/[slug]`, `/md/[slug]`, and `sitemap.ts`; fix `Avatar` `src` error reset and `create-bigbull-app` package name sanitization
* deduplicate ~140 KB of icon path data in `src/components/site/icon-data.tsx`, split `component-preview.tsx` into `wave-core.tsx`, and add behavioral component tests (`tests/components.test.mjs`)
* improve CLI dependency installs, icon updates, and quality gates ([a43b0fb](https://github.com/F0Rextasy/bigbullui/commit/a43b0fbd5c5dcdf687d1fcd260d810a3b74b43e8))

## [1.5.1](https://github.com/F0Rextasy/bigbullui/compare/bigbullui-v1.5.0...bigbullui-v1.5.1) (2026-11-04)


### Bug Fixes

* **ci:** call publish from release-please via reusable workflow ([537e4fa](https://github.com/F0Rextasy/bigbullui/commit/537e4fafebbffcb4026c95ac5ceaff094ff334f1))

## [1.5.0](https://github.com/F0Rextasy/bigbullui/compare/bigbullui-v1.4.1...bigbullui-v1.5.0) (2026-10-29)


### Features

* /create bundle builder (pick components, icons, theme into one CLI command) ([c40f327](https://github.com/F0Rextasy/bigbullui/commit/c40f3275ce62190199c8c505a0c3672ecd08ad74))
* 1023 stamp icons, animation variants, singleton CSS, icons 1.1.2 ([12bc4fa](https://github.com/F0Rextasy/bigbullui/commit/12bc4fa2194733977ef0d95d664f974377959cc8))
* 11 hand-drawn Essentials icons (batch 1) ([beb7cee](https://github.com/F0Rextasy/bigbullui/commit/beb7ceef4286dcd29580fa9e8b2446654f335925))
* 11 new components, sidebar big-text restore, icon fixes, heatmap/treemap visual fixes, stock images ([6afd59f](https://github.com/F0Rextasy/bigbullui/commit/6afd59f46ad3a4dd6fd5eecca142717a7f79270c))
* 12 booking vertical blocks (restaurant to conference) ([7baa579](https://github.com/F0Rextasy/bigbullui/commit/7baa5797d97494777dbd271f01d3eff3f6525927))
* 16 more Essentials icons (batch 4) ([8208786](https://github.com/F0Rextasy/bigbullui/commit/82087866e8d1f39b2bdffcd8cecb9eb42882c398))
* 165 new components with isNew dots, props tables, wave20 previews, chart fixes, try-scene redesign, stock images, readme site links ([b846078](https://github.com/F0Rextasy/bigbullui/commit/b8460783a9e43adb299f93e335cfe7a89f69c047))
* 170+ new components, shadcn-style docs sidebar, ticket logo + favicons ([40ba7c9](https://github.com/F0Rextasy/bigbullui/commit/40ba7c9581313ddb0ab8b47d7f83dfc7adb48aa0))
* 20 more Essentials icons (batch 2) ([a2ba773](https://github.com/F0Rextasy/bigbullui/commit/a2ba77324e4d1f468afc3e74912c6f09a7715a48))
* 20 more Essentials icons (batch 3) ([d1bce33](https://github.com/F0Rextasy/bigbullui/commit/d1bce33d8baa472ce3de2f9034ccfd2bcb9cb3fe))
* 200+ new components, blocks, search P0, mobile fixes, a11y noontrast pass, TR docs, CI gates ([6dad11a](https://github.com/F0Rextasy/bigbullui/commit/6dad11a6355f02104da2d45e0602b07806707818))
* 26 operations/storefront/service blocks, shadcn registry JSONs, CLI full list, hydration-safe countdown/live-clock, preview fixes ([a4fee13](https://github.com/F0Rextasy/bigbullui/commit/a4fee13b301d85d331b8cf9fe51a79895c702282))
* 8 new ticket components, agent files, installation and tokens docs ([ca82d60](https://github.com/F0Rextasy/bigbullui/commit/ca82d60616be1c850b4b59a6cfac02f8f7bb7eed))
* 9 booking vertical blocks (restaurant to gym) ([469f988](https://github.com/F0Rextasy/bigbullui/commit/469f9881aae202e031a72a1ede1c59d70cd6d52c))
* add 19 new ticket stub components reaching 104 total ([6506dc1](https://github.com/F0Rextasy/bigbullui/commit/6506dc1718d0d86107660fc039743fdd0cd3918f))
* add 5 new ticket components (kanban-lite, gantt-lite, sidebar, stopwatch, countup) reaching 85 total ([d355f45](https://github.com/F0Rextasy/bigbullui/commit/d355f45ebd280cc721fdffb1912255182d2b3f7f))
* add 5 new ticket components (navbar, autocomplete, lightbox, transfer-list, tree-nav) reaching 75 total ([fe26d31](https://github.com/F0Rextasy/bigbullui/commit/fe26d31b60a4583e53e1c373019ddd5f1aa94298))
* add 5 new ticket components (time-input, masked-input, date-picker, menubar, video-frame) reaching 65 total ([24ad3b9](https://github.com/F0Rextasy/bigbullui/commit/24ad3b9ea48c17b24283762c13c8b01f7fc79b2d))
* add 5 new ticket stub components (audio-mini, section-heading, dual-slider, tour, mention-input) reaching 70 total ([e7837e9](https://github.com/F0Rextasy/bigbullui/commit/e7837e920f9d528b56990686e1bd0b07295b74e0))
* add vercel speed insights and update homepage url ([1ba4bf9](https://github.com/F0Rextasy/bigbullui/commit/1ba4bf9d54f27fc07b47eb7cd4ad7c805329f6b3))
* add yandex webmaster verification file and meta tag ([195cb8c](https://github.com/F0Rextasy/bigbullui/commit/195cb8c5521eb936741efb7bcfad0b3e02fddff0))
* bigbullicons package, icons gallery page, emoji-free ui components ([0ee525d](https://github.com/F0Rextasy/bigbullui/commit/0ee525dbbab8bdcd86031dea37e0aa38fdf6766b))
* blocks explorer, theme studio page, extended nav icon set ([e51762b](https://github.com/F0Rextasy/bigbullui/commit/e51762bdfff343930b4760d25ef564bcd332fd60))
* button, input, card, badge (zero-dependency) ([42e4444](https://github.com/F0Rextasy/bigbullui/commit/42e444493f6596935ba6c35461e5a841a41a081a))
* CLI update and doctor commands ([b4c3ba6](https://github.com/F0Rextasy/bigbullui/commit/b4c3ba6436b37b4e4e16e9905100746491b36c40))
* CometButton signature component with cursor glare and light sweep ([13da879](https://github.com/F0Rextasy/bigbullui/commit/13da879bf0dd853ff3c44c5b9b1aa85c0f41943c))
* complete english translation across all components, purge novelty components, and update ecosystem roadmap ([946e8cc](https://github.com/F0Rextasy/bigbullui/commit/946e8ccc27955b7125be8adabffa9c78dd6c87bf))
* create-bigbull-app starter scaffold ([89619d2](https://github.com/F0Rextasy/bigbullui/commit/89619d2aceb63a7532963c20214121b545c06d8f))
* custom domain rollout — readme links, og image, vercel analytics ([99410f9](https://github.com/F0Rextasy/bigbullui/commit/99410f98f206fc0d153b55fe576444611361600c))
* design lab batch 2 — 10 more directions (11-20), 20 total ([809e77d](https://github.com/F0Rextasy/bigbullui/commit/809e77db025a89fdd186811ad1bdcdc703aa7854))
* design lab with 10 original directions (button + card each) ([248e31b](https://github.com/F0Rextasy/bigbullui/commit/248e31bb32f26ce89fdbaca93070acf7f7d2b6ed))
* docs pages — preview, usage copy, source copy, props tables ([9e90b9a](https://github.com/F0Rextasy/bigbullui/commit/9e90b9ab9b493d8700b93bdca072b41a40318764))
* expand library to 60 ticket stub components with animated previews and categorized docs ([c9a7b79](https://github.com/F0Rextasy/bigbullui/commit/c9a7b79d80dfb6c037ebbee340da61a56c62f7eb))
* final 9 Essentials icons (100/100) + rocket fin/flame fix ([b58a20e](https://github.com/F0Rextasy/bigbullui/commit/b58a20ed3a8de58887eb33fe38d745f4852eea82))
* from-scratch aria primitives — accordion, tabs, tooltip, dialog ([f153966](https://github.com/F0Rextasy/bigbullui/commit/f15396643a6dde286944fbb6d23600742f2978e1))
* full mobile responsiveness — mobile drawer nav, docs sidebar bar, touch preview canvas ([e997406](https://github.com/F0Rextasy/bigbullui/commit/e997406d0c4532b77c24f893863bbc909cdfd8c1))
* GEO layer (AI-bot robots, FAQ schema, blocks sitemap, llms refresh) ([ab4fd05](https://github.com/F0Rextasy/bigbullui/commit/ab4fd055d2040007d16869dd4b314d95ad6d4d27))
* get_icon tool in MCP server ([c8cca6a](https://github.com/F0Rextasy/bigbullui/commit/c8cca6ad8f5dd15a77cd79177a798ca5d81b240d))
* landing page + site components (code copy, nav, preview) ([69a3484](https://github.com/F0Rextasy/bigbullui/commit/69a3484cf99112f38af2c386e9cedd4b06ac94b8))
* landing showroom with 6 live demos, steps section removed ([06d5067](https://github.com/F0Rextasy/bigbullui/commit/06d5067073ec8ce702d90ef95bb6e1362ad14791))
* living-ink mechanic prototype — InkButton + InkCard as lab tile 21 ([8ae2944](https://github.com/F0Rextasy/bigbullui/commit/8ae29448025939638ab3f8eb6e13517350983aa2))
* llms.txt live, blocks roadmap + growth checklist in TODO ([2b29698](https://github.com/F0Rextasy/bigbullui/commit/2b29698197f974d53bda833d75b1a5dda591b141))
* logical RTL props across blocks and docs site ([6369610](https://github.com/F0Rextasy/bigbullui/commit/63696109709d174c7bb041ac2e9b1f6c150ca917))
* logo everywhere — readme header, site footer image ([d31d86a](https://github.com/F0Rextasy/bigbullui/commit/d31d86a16a3260851f6baedd52ba26f38dd7fede))
* npm package setup — tsup build, exports, styles.css, readme, license ([74b6472](https://github.com/F0Rextasy/bigbullui/commit/74b64729d533feeebc3cd2f01921bb90fabcf160))
* per-icon pages, CLI icon download, gallery categories, mobile overflow fixes, counts ([78a48f0](https://github.com/F0Rextasy/bigbullui/commit/78a48f0d76f3e1db311393f0f226dd755d2e8e95))
* premium non-ticket og image ([5b3d409](https://github.com/F0Rextasy/bigbullui/commit/5b3d40959555ed6be5c9f0c80e3af27b0180a04e))
* PWA web manifest ([e5b06a9](https://github.com/F0Rextasy/bigbullui/commit/e5b06a95e792fc27d346d7bcc71f64a81ef16e56))
* search-first docs, new-dot system, chart fixes, readme site links, 130+ new components ([0fe222f](https://github.com/F0Rextasy/bigbullui/commit/0fe222f0c71a7668f81edcef7f88ce79d132e3c1))
* semantic status tokens, English UI copy, registry tooling, a11y gates, RTL logical props, animated surfaces ([faab45a](https://github.com/F0Rextasy/bigbullui/commit/faab45ae6496fd67c2fff309a7fef32b453da0dc))
* showcase landing (install, playground, catalog, tokens) + TODO roadmap with work split ([ba69412](https://github.com/F0Rextasy/bigbullui/commit/ba69412d2c77f8f0c5426d94055115a2308cd088))
* signature ticket icon motifs with draw-in animation, theme studio links ([f1ac4b5](https://github.com/F0Rextasy/bigbullui/commit/f1ac4b5ecfcb874a7ea9d2a9475be04d4dd265e1))
* site nav icon system, emoji-free mobile menu, live counts, icon palette tasks ([31cb9f0](https://github.com/F0Rextasy/bigbullui/commit/31cb9f0c9c2ac3ebe730ae609b7f8042615275a6))
* StackBlitz starter export in create flow ([0a0cccb](https://github.com/F0Rextasy/bigbullui/commit/0a0cccbbc032d66bd4cc91000eb490aabf34459d))
* star component, github stars badge, footer logo, cmdk docs search, a-z sidebar ([5c38d02](https://github.com/F0Rextasy/bigbullui/commit/5c38d02a82f1e79ff6faccbbfdedfa9047823317))
* swiss extras — input, badges and newsletter form vignette in tile 09 ([ccb0a4c](https://github.com/F0Rextasy/bigbullui/commit/ccb0a4c0b9889b6087cfc3a399642d34746dd4c3))
* text-based interlocked bb logomark (nav) + matching favicon ([c48c63c](https://github.com/F0Rextasy/bigbullui/commit/c48c63cfc01430d6e0a8b7ee9b3fdd17bf345a29))
* ticket stub identity rollout across library, comet retired ([5b7942c](https://github.com/F0Rextasy/bigbullui/commit/5b7942c96d6425fee036c18d4e8d8a5c9c13cb57))
* TODO roadmap expansion, public clips dir with dialog demo gif ([799d6dc](https://github.com/F0Rextasy/bigbullui/commit/799d6dc7ab867db8215bc7eb6f8b5029205029f2))
* TR docs removed, shared site chrome, honest showcase, 6 content blocks, concurrent-edit protocol, props floor, visual manifest ([114c22c](https://github.com/F0Rextasy/bigbullui/commit/114c22c18bd5d0a89701abaabe9b311c36f84153))
* zero-dep MCP server, registry indexes, shadcn block entries ([93def88](https://github.com/F0Rextasy/bigbullui/commit/93def88206410ce653d27ebdc2e760581dd485c2))
* zero-dependency base — tokens, mini cn, own theme provider, inline svg icons ([bcab759](https://github.com/F0Rextasy/bigbullui/commit/bcab7599d592469001eb5c7b50561784200010ec))


### Bug Fixes

* CI lint green — real errors fixed, compiler advisories to warn, hook bugs fixed ([a8defeb](https://github.com/F0Rextasy/bigbullui/commit/a8defeb9af24740d05075fbdc59be2c558660370))
* **ci:** authenticate npm publish with NPM_TOKEN ([ddac3c9](https://github.com/F0Rextasy/bigbullui/commit/ddac3c99e11101d72207c1794308bfda52ecde43))
* **ci:** let npm use OIDC instead of the setup-node token ([01f3728](https://github.com/F0Rextasy/bigbullui/commit/01f3728e8dc9e7ebe9604c3fb78c860420fc5f0b))
* **ci:** publish packages by explicit folder path ([fb61e5a](https://github.com/F0Rextasy/bigbullui/commit/fb61e5ad8ca2a6242d37f453389a2654f9d0ab9f))
* draw icons at measured pen speed ([29b6a16](https://github.com/F0Rextasy/bigbullui/commit/29b6a163970e4469f5da3b1761c9db8aec2f6300))
* escape XML entities in changelog feed ([a6db746](https://github.com/F0Rextasy/bigbullui/commit/a6db74678f49e6d295582e4bb3b360ff438b0c72))
* explicit test file path (node20+24 compatible) ([6864a29](https://github.com/F0Rextasy/bigbullui/commit/6864a29ece2fe1459eadeeaa8cf3dc52e47df4f4))
* generate derived data before tests and typecheck in CI ([a83c647](https://github.com/F0Rextasy/bigbullui/commit/a83c647b2d6829b06d5d8ddd800534e4c8bb0394))
* make bigbullui skill discoverable ([e6b7a46](https://github.com/F0Rextasy/bigbullui/commit/e6b7a46ccb74002954dc65b4f6e3cf80a4b1a2c3))
* make CI hermetic and repair Windows SSR path ([9609503](https://github.com/F0Rextasy/bigbullui/commit/9609503a615ac157a68b2f1620c41af8b2d8229e))
* node20-compatible test glob (fixes CI) ([7d19867](https://github.com/F0Rextasy/bigbullui/commit/7d19867cd553fce7f26cb353cbda60f23dcaa945))
* remove useCallback inside loop in flyout-menu and scroll-spy-nav ([da2479f](https://github.com/F0Rextasy/bigbullui/commit/da2479ff77eb1603cf14e187e9af61fab6b1582f))
* repair CI ordering and pre-existing lint errors ([ea062b5](https://github.com/F0Rextasy/bigbullui/commit/ea062b53f9494a7bd854adc0f7ecc722d5bedbc4))
* repair CI, dark mode coverage, motion and icon rendering ([4fb5521](https://github.com/F0Rextasy/bigbullui/commit/4fb5521b6b42c20b54e6bd0b870f8b759ba28be1))
* repair component previews and simplify docs for v1.4.1 ([96ccfcb](https://github.com/F0Rextasy/bigbullui/commit/96ccfcb4203cc4125c43f03f6874d06b4af63c55))
* **search:** global single-host palette, fuzzy token match, TR/EN synonyms, keyboard nav ([7841094](https://github.com/F0Rextasy/bigbullui/commit/7841094a161929d35b854ce7d3f7bc16eeebcb96))
* **search:** TR/EN synonym keyword enrichment per component ([03bd359](https://github.com/F0Rextasy/bigbullui/commit/03bd3598929e34c403496f3642ee1ed2bf20eb12))
* ship cn helper as registry lib so shadcn installs work out of the box ([46dfb8f](https://github.com/F0Rextasy/bigbullui/commit/46dfb8fccf225a0230cc9fc5fa39c2f89c505ae0))
* visual QA charts batch — candlestick/funnel/gauge/heatmap/histogram/line/area/sankey/stacked/waterfall/org-chart, sidebar big-text restore ([a0dc5bf](https://github.com/F0Rextasy/bigbullui/commit/a0dc5bfde397bae86f8c4179f3967641dfe1408e))
