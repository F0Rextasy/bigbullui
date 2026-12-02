"use client";

import * as React from "react";
import Link from "next/link";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { MetricCard } from "@/components/ui/metric-card";
import { Alert } from "@/components/ui/alert";
import { Rating } from "@/components/ui/rating";
import { Stepper } from "@/components/ui/stepper";
import { PinInput } from "@/components/ui/pin-input";
import { Collapsible } from "@/components/ui/collapsible";

export function HeroShowcase({ total, blockCount }: { total: number; blockCount: number }) {
  const [activeTab, setActiveTab] = React.useState("originals");
  const [strictTokens, setStrictTokens] = React.useState(true);
  const [radiusStep, setRadiusStep] = React.useState(8);
  const [projectName, setProjectName] = React.useState("ticket-desk");
  const [saved, setSaved] = React.useState(false);
  const [rating, setRating] = React.useState(5);
  const [stepperVal, setStepperVal] = React.useState(3);
  const [pinVal, setPinVal] = React.useState("2026");

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="motion-safe:animate-rise w-full overflow-hidden rounded-xl border-2 border-border bg-card shadow-sm">
      {/* Authentic Ticket Stub Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-border bg-secondary/40 px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-sm border border-accent bg-accent/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-accent-strong">
            ADMIT ONE
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            REACT 19 &middot; TAILWIND V4 &middot; <strong className="font-semibold text-foreground">0 EXTERNAL DEPS</strong>
          </span>
        </div>

        <Link
          href="/docs"
          className="inline-flex items-center py-3.5 -my-3.5 font-mono text-xs uppercase tracking-wider text-accent-strong hover:underline"
        >
          Browse all {total} components
        </Link>
      </div>

      {/* Tabs Navigation */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="p-4 sm:p-6">
        <div className="flex items-center overflow-x-auto pb-2 max-sm:[mask-image:linear-gradient(to_right,black_84%,transparent)]">
          <TabsList className="inline-flex shrink-0 gap-1.5 whitespace-nowrap rounded-lg border border-border bg-secondary/50 p-1">
            <TabsTrigger value="originals">Ticket Stub Originals</TabsTrigger>
            <TabsTrigger value="forms">Forms &amp; Controls</TabsTrigger>
            <TabsTrigger value="elements">Buttons &amp; Badges</TabsTrigger>
            <TabsTrigger value="feedback">Feedback &amp; Inputs</TabsTrigger>
          </TabsList>
        </div>

        {/* TAB 1: TICKET STUB ORIGINALS (Verified Library Evidence) */}
        <TabsContent value="originals" className="space-y-6 pt-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <MetricCard
              title="RUNTIME DEPENDENCIES"
              value="0"
              periodLabel="React + local cn() only"
              trend={{ value: "No Radix / Lucide", direction: "up" }}
              sparklineData={[18, 12, 6, 3, 1, 0, 0, 0]}
              badge="VERIFIED"
            />
            <MetricCard
              title="CRAFTED COMPONENTS"
              value={`${total}`}
              periodLabel={`${blockCount} full page blocks`}
              trend={{ value: "MIT copy-paste", direction: "up" }}
              sparklineData={[120, 210, 310, 420, 510, 580, 610, total]}
              badge="V2.0"
              statusDot="active"
            />
            <MetricCard
              title="CUSTOM STROKE ICONS"
              value="1,099"
              periodLabel="bigbullicons companion"
              trend={{ value: "<2 KB tree-shaken", direction: "up" }}
              sparklineData={[200, 350, 520, 680, 810, 940, 1020, 1099]}
              badge="SVG"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Tactile Ticket Stub Collapsible with Punch Notches */}
            <Collapsible
              defaultOpen
              serial="STUB #02000"
              badge="ZERO DEPS"
              status="valid"
              stampText="ADMITTED"
              title="Perforated Ticket Disclosure"
              subtitle="Punch notches, dashed tear line, and keyboard-safe reveal."
              notch
            >
              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between rounded border border-dashed border-border bg-card p-2.5">
                  <span className="font-semibold text-foreground">Light Surface</span>
                  <span className="text-muted-foreground">#F6F0E0 Warm Cream Paper</span>
                </div>
                <div className="flex items-center justify-between rounded border border-dashed border-border bg-card p-2.5">
                  <span className="font-semibold text-foreground">Dark Surface</span>
                  <span className="text-muted-foreground">#16120B Night Stub</span>
                </div>
                <div className="flex items-center justify-between rounded border border-dashed border-border bg-card p-2.5">
                  <span className="font-semibold text-foreground">Stamp Accent</span>
                  <span className="text-accent-strong">#B53524 / #E8705A</span>
                </div>
              </div>
            </Collapsible>

            {/* Interactive Token Controls */}
            <div className="space-y-5 rounded-lg border border-border bg-card p-5">
              <div className="flex items-center justify-between border-b border-dashed border-border pb-3">
                <div>
                  <h3 className="text-sm font-semibold tracking-tight">Live Control Check</h3>
                  <p className="text-xs text-muted-foreground">Keyboard, focus ring, and state feedback</p>
                </div>
                <Badge variant="accent">INTERACTIVE</Badge>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <span className="text-xs font-medium text-foreground">Enforce semantic tokens only</span>
                    <p className="text-[11px] text-muted-foreground">Switch between warm cream and night stub</p>
                  </div>
                  <Switch checked={strictTokens} onCheckedChange={setStrictTokens} aria-label="Enforce semantic tokens only" />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground">Base Corner Radius</span>
                    <span className="font-mono text-accent-strong">{radiusStep}px</span>
                  </div>
                  <Slider value={radiusStep} onValueChange={setRadiusStep} min={2} max={14} aria-label="Base corner radius in pixels" />
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <Button size="sm" variant="default" onClick={handleSave}>
                    {saved ? "Saved" : "Apply Preview"}
                  </Button>
                  <span className="font-mono text-[11px] text-muted-foreground" aria-live="polite">
                    {saved ? "State updated cleanly." : strictTokens ? "Semantic mode active" : "Custom overrides enabled"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* TAB 2: FORMS */}
        <TabsContent value="forms" className="pt-4">
          <div className="mx-auto max-w-xl space-y-6 rounded-lg border border-border bg-card p-6 sm:p-8">
            <div className="border-b border-dashed border-border pb-4">
              <h3 className="text-lg font-semibold tracking-tight">Project Configuration</h3>
              <p className="text-xs text-muted-foreground">
                Accessible form controls using native label associations and Tailwind v4 tokens.
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="hero-project-name" className="block font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Project Slug
                </label>
                <Input
                  id="hero-project-name"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="ticket-desk"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="hero-registry-url" className="block font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Registry Endpoint
                </label>
                <Input
                  id="hero-registry-url"
                  defaultValue="https://ui.bigbullapp.com/r/button.json"
                  placeholder="https://..."
                />
              </div>

              <div className="flex items-center justify-between rounded-lg border border-dashed border-border p-3">
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold text-foreground">Include SKILL.md for coding agents</p>
                  <p className="text-[11px] text-muted-foreground">Guides Claude Code, Codex, and Cursor to pick Ticket Stub tokens</p>
                </div>
                <Switch defaultChecked aria-label="Include SKILL.md for coding agents" />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4">
                <Button variant="outline" size="sm" onClick={() => setProjectName("ticket-desk")}>
                  Reset
                </Button>
                <Button variant="default" size="sm" onClick={handleSave}>
                  {saved ? "Saved" : "Save Config"}
                </Button>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* TAB 3: CORE UI & BUTTONS */}
        <TabsContent value="elements" className="space-y-6 pt-4">
          <div className="space-y-4 rounded-lg border border-border bg-card p-6">
            <h3 className="text-sm font-semibold tracking-tight">Button Variants</h3>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="default">Admit One</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Read Docs</Button>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-4 rounded-lg border border-border bg-card p-6">
              <h3 className="text-sm font-semibold tracking-tight">Semantic Badges</h3>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default">DEFAULT</Badge>
                <Badge variant="accent">STAMP RED</Badge>
                <Badge variant="secondary">MUTED</Badge>
                <Badge variant="outline">OUTLINE</Badge>
              </div>
            </div>

            <div className="space-y-4 rounded-lg border border-border bg-card p-6">
              <h3 className="text-sm font-semibold tracking-tight">Interactive Rating</h3>
              <div className="flex items-center gap-3">
                <Rating value={rating} onValueChange={setRating} />
                <span className="font-mono text-xs text-muted-foreground">({rating} / 5)</span>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* TAB 4: FEEDBACK & INPUTS */}
        <TabsContent value="feedback" className="space-y-6 pt-4">
          <div className="space-y-4">
            <Alert tone="accent" title="ZERO-DEPENDENCY CONTRACT">
              All {total} components compile with React and local helpers only. Copy, paste, and own every line.
            </Alert>
            <Alert tone="info">
              Tailwind CSS v4 inline tokens with native light and dark color-scheme support.
            </Alert>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-3 rounded-lg border border-border bg-card p-6">
              <h3 className="text-sm font-semibold tracking-tight">Numeric Stepper</h3>
              <p className="text-xs text-muted-foreground">Keyboard-bounded counter control</p>
              <Stepper value={stepperVal} onValueChange={setStepperVal} min={1} max={10} />
            </div>

            <div className="space-y-3 rounded-lg border border-border bg-card p-6">
              <h3 className="text-sm font-semibold tracking-tight">PIN / OTP Input</h3>
              <p className="text-xs text-muted-foreground">Segmented verification fields</p>
              <PinInput value={pinVal} onValueChange={setPinVal} length={4} />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
