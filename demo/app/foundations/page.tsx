import type { Metadata } from "next";
import { Divider, Panel, RankBadge, tokens } from "awaken-ui";
import { PageHeader } from "../_components/PageHeader";

export const metadata: Metadata = { title: "Foundations" };

const groups = Object.entries(tokens.color) as [string, Record<string, string>][];
const typeScale = [
  { name: "4xl · display", cls: "font-display font-bold", size: tokens.font.size["4xl"], sample: "Awaken" },
  { name: "3xl · display", cls: "font-display font-bold", size: tokens.font.size["3xl"], sample: "Level 87" },
  { name: "2xl · display", cls: "font-display font-semibold", size: tokens.font.size["2xl"], sample: "Gate monitor" },
  { name: "xl · ui", cls: "", size: tokens.font.size.xl, sample: "The window answers only to you." },
  { name: "lg · ui", cls: "", size: tokens.font.size.lg, sample: "Objectives update in real time." },
  { name: "md · ui (body)", cls: "", size: tokens.font.size.md, sample: "Body copy is Rajdhani 500 at 17px for legibility on dark glass." },
  { name: "label", cls: "aw-label", size: "0.9375rem", sample: "Available points" },
  { name: "caps · system voice", cls: "aw-caps text-system-300", size: "0.8125rem", sample: "Dungeon break imminent" },
  { name: "sm · mono", cls: "aw-mono", size: tokens.font.size.sm, sample: "18,420 / 21,300  ·  06:12:44" },
];

export default function FoundationsPage() {
  return (
    <>
      <PageHeader title="Foundations" description="Every token in tokens.json, rendered. Edit that file and run npm run tokens." />

      <Panel level="dormant" title="Color">
        <div className="grid gap-6">
          {groups.map(([group, shades]) => (
            <div key={group}>
              <p className="aw-label mb-2 capitalize">{group}</p>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                {Object.entries(shades).map(([shade, hex]) => (
                  <div key={shade} className="grid gap-1">
                    <div className="h-14 shadow-[inset_0_0_0_1px_rgba(232,241,255,.08)]" style={{ background: hex, boxShadow: group === "void" || group === "ink" ? undefined : `0 0 18px ${hex}55` }} />
                    <span className="text-sm text-ink-100">{group}-{shade}</span>
                    <span className="aw-mono text-xs text-ink-500">{hex}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Panel level="dormant" title="Type">
          <div className="grid gap-4">
            {typeScale.map((t) => (
              <div key={t.name} className="grid gap-1 border-b border-void-600 pb-3 last:border-0">
                <span className="aw-mono text-xs text-ink-500">{t.name} · {t.size}</span>
                <span className={t.cls} style={{ fontSize: t.size }}>{t.sample}</span>
              </div>
            ))}
          </div>
          <Divider>Families</Divider>
          <ul className="grid gap-1 text-ink-300">
            <li><span className="font-display font-semibold text-ink-100">Oxanium</span> — display, titles, numbers that matter</li>
            <li><span className="text-ink-100">Rajdhani</span> — UI and body, weight 500+</li>
            <li><span className="aw-mono text-ink-100">JetBrains Mono</span> — stats, timers, logs</li>
          </ul>
        </Panel>

        <div className="grid content-start gap-6">
          <Panel level="dormant" title="Glow (by tone)">
            <div className="grid grid-cols-2 gap-5">
              {(Object.keys(tokens.glow) as (keyof typeof tokens.glow)[]).filter((k) => k !== "text").map((k) => (
                <div key={k} className="grid h-20 place-items-center bg-void-800" style={{ boxShadow: tokens.glow[k] }}>
                  <span className="aw-label">{k}</span>
                </div>
              ))}
            </div>
            <p className="mt-5 aw-glow-text font-display font-bold">glow-text</p>
          </Panel>
          <Panel level="dormant" title="Spacing and radius">
            <div className="grid gap-2">
              {Object.entries(tokens.space).filter(([k]) => k !== "0").map(([k, v]) => (
                <div key={k} className="flex items-center gap-3">
                  <span className="aw-mono w-20 shrink-0 whitespace-nowrap text-xs text-ink-500">space-{k}</span>
                  <div className="h-2 bg-system-500 shadow-glow-system" style={{ width: v }} />
                  <span className="aw-mono text-xs text-ink-300">{v}</span>
                </div>
              ))}
            </div>
            <Divider />
            <div className="flex gap-4">
              {Object.entries(tokens.radius).map(([k, v]) => (
                <div key={k} className="grid justify-items-center gap-1">
                  <div className="size-12 bg-void-700 shadow-[inset_0_0_0_1px_var(--aw-color-system-500)]" style={{ borderRadius: v }} />
                  <span className="aw-mono text-xs text-ink-500">{k}</span>
                </div>
              ))}
            </div>
          </Panel>
          <Panel level="dormant" title="Ranks">
            <div className="flex flex-wrap gap-3">
              {(["E", "D", "C", "B", "A", "S"] as const).map((r) => <RankBadge key={r} rank={r} size="lg" />)}
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}
