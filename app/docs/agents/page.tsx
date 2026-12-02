import { readFileSync } from "node:fs";
import { join } from "node:path";
import { CodeBox } from "@/components/site/code-box";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI Agents",
  description: "Use bigbullui with Claude Code, Codex, Cursor, and Antigravity via SKILL.md, /llms-full.txt, per-component /md/[slug], and the offline MCP server.",
  path: "/docs/agents",
});

const duties = [
  {
    title: "Install via CLI or registry",
    text: "Run npx bigbullui init and add only the components or page blocks needed, with zero third-party packages.",
  },
  {
    title: "Use typed props",
    text: "Every component is strictly typed with zero any casts. Inspect /md/[slug] or the local MCP server before writing JSX.",
  },
  {
    title: "Preserve accessibility",
    text: "Keep WAI-ARIA roles, roving tabindex, keyboard Escape handling, visible focus rings, and motion-reduce fallbacks intact.",
  },
  {
    title: "Hold the Ticket Stub language",
    text: "Use semantic tokens only (warm cream light, night stub dark, stamp red accent). Never inject purple gradients or Radix/Lucide imports.",
  },
];

export default function AgentsPage() {
  const skill = readFileSync(join(process.cwd(), "SKILL.md"), "utf8");

  return (
    <article className="space-y-10">
      <header className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-[-0.03em]">AI Agents</h1>
        <p className="text-muted-foreground">
          Connect Claude Code, Codex, Cursor, or Antigravity to bigbullui using the skill file or offline MCP server.
        </p>
      </header>

      <section className="space-y-3 rounded-lg border border-dashed border-border bg-card p-5">
        <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent-strong">
          One-line agent setup
        </h2>
        <div className="space-y-2">
          <CodeBox code="npx skills add F0Rextasy/bigbullui" />
          <CodeBox code="claude mcp add bigbullui -- npx -y bigbullui mcp" />
          <CodeBox code="npx bigbullui init" />
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {duties.map((duty, i) => (
          <div key={duty.title} className="rounded-lg border border-border bg-card p-5">
            <span className="font-mono text-sm text-accent-strong">0{i + 1}</span>
            <h2 className="mt-2 font-medium">{duty.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{duty.text}</p>
          </div>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">SKILL.md</h2>
        <CodeBox code={skill} block maxHeight="480px" />
      </section>
    </article>
  );
}
