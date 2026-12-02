import Link from "next/link";
import { SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";
import { GlowDivider } from "@/components/site/glow-divider";
import { CodeBox } from "@/components/site/code-box";
import { HeroShowcase } from "@/components/site/hero-showcase";
import { ChromeIcon } from "@/components/site/chrome-icons";
import { categories, components } from "@/lib/registry-site";
import { cn } from "@/components/ui/lib/utils";
import { BLOCK_SLUGS, SITE_VERSION } from "@/lib/site-meta";
import { buildMetadata } from "@/lib/seo";

const TOTAL_COMPONENTS = components.length;
const TOTAL_BLOCKS = BLOCK_SLUGS.length;

export const metadata = buildMetadata({
  description: `Open-source library of ${TOTAL_COMPONENTS} zero-dependency React 19 components, ${TOTAL_BLOCKS} page blocks, and 1,099 custom stroke icons for Tailwind CSS v4.`,
  path: "/",
});

const features = [
  {
    tag: "01 · ZERO DEPENDENCIES",
    title: "Pure React 19 + Tailwind v4",
    desc: "Every component imports React and tiny in-tree helpers only. No Radix, Lucide, or Framer Motion packages inflating your bundle.",
  },
  {
    tag: "02 · CODE YOU OWN",
    title: "Copy, paste, or run the CLI",
    desc: "Install single source files into your repo via npx bigbullui, shadcn registry JSON, or all-in-one npm. Edit every line directly.",
  },
  {
    tag: "03 · TICKET STUB IDENTITY",
    title: "Warm paper light, night stub dark",
    desc: "Built on semantic CSS variables with @theme inline and native color-scheme support. Designed so your app does not look like a generic purple template.",
  },
  {
    tag: "04 · BUILT FOR HUMANS AND AGENTS",
    title: "SKILL.md, llms-full.txt, and offline MCP",
    desc: "Ship WAI-ARIA keyboard patterns alongside an agent skill file and local MCP server so Claude Code, Codex, and Cursor emit real components.",
  },
];

export default function Home() {
  const totalCount = TOTAL_COMPONENTS;
  const blockCount = TOTAL_BLOCKS;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      <main>
        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-4 pb-12 pt-10 text-center sm:px-6 sm:pb-16 sm:pt-16">
          {/* Plain typographic release line (no AI capsule pill) */}
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
            bigbullui v{SITE_VERSION} &middot; Ticket Stub Design System &middot; MIT
          </p>

          {/* Hero Title */}
          <h1 className="mx-auto mt-5 max-w-4xl text-balance text-3xl font-semibold leading-[1.06] tracking-[-0.04em] sm:text-6xl md:text-7xl">
            Tactile React 19 components that don&apos;t look AI-generated.
          </h1>

          {/* Hero Subtitle */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {totalCount} zero-dependency components, {blockCount} page blocks, and 1,099 custom stroke icons for
            Tailwind CSS v4. Copy-paste via CLI, shadcn registry, or local MCP.
          </p>

          {/* CTA Actions */}
          <div className="mx-auto mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/docs"
              className="inline-flex h-11 cursor-pointer items-center rounded-md bg-primary px-6 font-mono text-xs uppercase tracking-wider text-primary-foreground shadow-sm transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98]"
            >
              Browse {totalCount} Components
            </Link>
            <Link
              href="/docs/agents"
              className={cn(
                "inline-flex h-11 cursor-pointer items-center rounded-md border border-border bg-card px-6 font-mono text-xs uppercase tracking-wider text-foreground transition-colors hover:bg-secondary"
              )}
            >
              Agent Skill &amp; MCP
            </Link>
            <div className="w-full sm:w-auto">
              <CodeBox code="npx bigbullui init" />
            </div>
          </div>

          {/* Verified Metrics Bar */}
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-y-2 text-center font-mono text-[13px] text-muted-foreground sm:grid-cols-4 sm:gap-y-0">
            <span className="whitespace-nowrap"><strong className="text-base font-semibold text-foreground">{totalCount}</strong> Components</span>
            <span className="whitespace-nowrap"><strong className="text-base font-semibold text-foreground">{blockCount}</strong> Page Blocks</span>
            <span className="whitespace-nowrap"><strong className="text-base font-semibold text-foreground">0</strong> External Deps</span>
            <span className="whitespace-nowrap"><strong className="text-base font-semibold text-foreground">1,099</strong> Icons</span>
          </div>

          {/* Hero Showcase Demo */}
          <div className="mt-10 text-left sm:mt-14">
            <HeroShowcase total={totalCount} blockCount={blockCount} />
          </div>
        </section>

        <GlowDivider className="mx-auto max-w-5xl" />

        {/* Core Rules / Why bigbullui */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
            <div className="max-w-sm">
              <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                Four rules the library enforces.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Every file is verified by automated integrity tests: zero third-party imports, semantic tokens only, and WCAG AA contrast in both themes.
              </p>
            </div>

            <ol className="divide-y divide-dashed divide-border border-y border-border">
              {features.map((feat, index) => (
                <li key={feat.tag} className="group py-6 transition-colors hover:bg-secondary/30">
                  <h3 className={cn("font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent-strong", index === 0 ? "text-xl" : "text-base")}>
                    {feat.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{feat.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <GlowDivider className="mx-auto max-w-5xl" />

        {/* Quickstart + AI Agent Setup */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                Three commands to first render.
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Add source files with the CLI, or connect your coding agent directly via SKILL.md and local MCP.
              </p>
            </div>
            <Link
              href="/docs/installation"
              className="inline-flex items-center py-3.5 -my-3.5 font-mono text-xs uppercase tracking-wider text-accent-strong hover:underline"
            >
              Full setup guide
            </Link>
          </div>

          <div className="mt-10 min-w-0 divide-y divide-dashed divide-border overflow-hidden rounded-xl border-2 border-dashed border-border bg-card md:grid md:grid-cols-3 md:divide-x md:divide-y-0">
            <div className="min-w-0 space-y-3 p-6">
              <span className="font-mono text-xs font-semibold text-accent-strong">STEP 01</span>
              <h3 className="text-sm font-semibold">Initialize utils &amp; tokens</h3>
              <p className="text-xs text-muted-foreground">Generates the cn helper and wires Ticket Stub CSS tokens.</p>
              <CodeBox code="npx bigbullui init" />
            </div>

            <div className="min-w-0 space-y-3 p-6">
              <span className="font-mono text-xs font-semibold text-accent-strong">STEP 02</span>
              <h3 className="text-sm font-semibold">Add components you need</h3>
              <p className="text-xs text-muted-foreground">Copies zero-dependency .tsx files directly into your repo.</p>
              <CodeBox code="npx bigbullui add button collapsible metric-card" />
            </div>

            <div className="min-w-0 space-y-3 p-6">
              <span className="font-mono text-xs font-semibold text-accent-strong">STEP 03</span>
              <h3 className="text-sm font-semibold">Or wire your coding agent</h3>
              <p className="text-xs text-muted-foreground">Install the skill file or offline MCP server for Claude, Codex, and Cursor.</p>
              <CodeBox code="npx skills add F0Rextasy/bigbullui" />
            </div>
          </div>
        </section>

        <GlowDivider className="mx-auto max-w-5xl" />

        {/* Component Categories Directory */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                Browse {totalCount} components across {categories.length} categories.
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Form controls, data tables, charts, overlays, and tactile Ticket Stub surfaces.
              </p>
            </div>
            <Link
              href="/docs"
              className="font-mono text-xs uppercase tracking-wider text-accent-strong hover:underline"
            >
              All components
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => {
              const catCount = components.filter((c) => c.category === cat.id).length;
              return (
                <Link
                  key={cat.id}
                  href={`/docs#${cat.id}`}
                  className="group flex flex-col justify-between rounded-lg border border-border bg-card p-5 transition-[transform,border-color,box-shadow] duration-150 hover:-translate-y-0.5 hover:border-foreground/50 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-semibold tracking-tight text-foreground group-hover:text-accent-strong">
                        {cat.name}
                      </h3>
                      <span className="rounded border border-border bg-secondary px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                        {catCount}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {cat.description}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1 font-mono text-[11px] text-muted-foreground group-hover:text-foreground">
                    <span>Open category</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <GlowDivider className="mx-auto max-w-5xl" />

        {/* Own icon package */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                1,099 custom icons, zero Lucide bloat.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Hand-drawn stroke icons matching the Ticket Stub weight and geometry. Tree-shakes under 2 KB per named icon, or pull a single SVG file with the CLI.
              </p>
              <div className="mt-4 space-y-2">
                <CodeBox code="npm install bigbullicons" />
                <CodeBox code="npx bigbullui add icon-ticket" />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href="/icons"
                  className="inline-flex h-10 cursor-pointer items-center rounded-md bg-primary px-4 text-xs font-medium text-primary-foreground transition-transform duration-150 hover:scale-[1.02] active:scale-[0.97]"
                >
                  Browse the icon set
                </Link>
                <a
                  href="https://www.npmjs.com/package/bigbullicons"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 cursor-pointer items-center rounded-md border border-border bg-transparent px-4 text-xs font-medium transition-colors hover:bg-secondary"
                >
                  bigbullicons on npm
                </a>
              </div>
            </div>
            <div className="grid min-w-0 grid-cols-6 gap-2 sm:grid-cols-8 lg:grid-cols-6" aria-hidden="true">
              {(
                ["ticket", "stub", "stamp", "gate", "blocks", "showcase", "theme", "perforation", "dashboard", "storefront", "service", "auth"] as const
              ).map((name) => (
                <span
                  key={name}
                  className="flex aspect-square items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:border-foreground/50 hover:text-accent-strong"
                >
                  <ChromeIcon name={name} size={22} />
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
