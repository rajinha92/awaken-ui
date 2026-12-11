import Link from "next/link";
import { Button, buttonAttrs, Embers, GlitchText, Kpi, Panel, RankBadge, StatBar, SystemAlert, Tag, Typewriter } from "awaken-ui";

const demos = [
  { href: "/status", title: "Status window", body: "Player dashboard: vitals, attributes, weekly XP, notifications.", tone: "system" as const },
  { href: "/quests", title: "Quest log", body: "Objectives with progress, filters in the URL, failure states.", tone: "gold" as const },
  { href: "/gates", title: "Gate monitor", body: "Ops dashboard: threat levels, stability gauges, alerts.", tone: "gate" as const },
  { href: "/rankings", title: "Rankings", body: "Leaderboard table with rank, search and sort via query params.", tone: "umbra" as const },
  { href: "/foundations", title: "Foundations", body: "Every token: color, type, spacing, glow, ranks.", tone: "system" as const },
  { href: "/motion", title: "Motion & FX", body: "Summon, scan, glitch, aura, embers, count-up — with replay.", tone: "umbra" as const },
];

export default function Home() {
  return (
    <div className="grid gap-10">
      <section className="relative grid gap-6 overflow-hidden py-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <Embers tone="system" />
        <div className="relative grid gap-5 aw-fx-stagger">
          <p className="aw-label text-system-400">[Design system · v0.1]</p>
          <h1 className="aw-display text-4xl leading-none sm:text-6xl">
            <GlitchText text="You have" />
            <br />
            <span className="aw-glow-text">awakened.</span>
          </h1>
          <p className="max-w-xl text-lg text-ink-300">
            A dark-fantasy HUD design system: glowing System windows, rank badges, stat gauges and a motion layer built for
            dashboards that feel like a game interface. Tokens, CSS, Tailwind v3/v4 and React.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/status" {...buttonAttrs({ variant: "solid", size: "lg" })}>
              Open the status window
            </Link>
            <Link href="/foundations" {...buttonAttrs({ size: "lg" })}>
              Browse tokens
            </Link>
          </div>
          <code className="aw-mono text-sm text-ink-500">npm i awaken-ui</code>
        </div>

        <Panel title="Notification" summon className="relative">
          <div className="grid gap-4">
            <p className="text-lg">
              <Typewriter text="An interface has bound itself to you." />
            </p>
            <p className="text-ink-300">Link status pending. Confirm to continue.</p>
            <StatBar label="Sync" value={92} max={100} kind="mp" hideValue />
          </div>
          <div className="mt-5 flex gap-3">
            <Button variant="solid">Confirm</Button>
            <Button tone="gate" variant="ghost">Decline</Button>
          </div>
        </Panel>
      </section>

      <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Panel corners={false}><Kpi label="Tokens" value={80} countUp /></Panel>
        <Panel corners={false}><Kpi label="Components" value={18} countUp tone="umbra" /></Panel>
        <Panel corners={false}><Kpi label="FX classes" value={21} countUp tone="gold" /></Panel>
        <Panel corners={false}><Kpi label="Runtime JS for FX" value="0 kB" /></Panel>
      </section>

      <section>
        <h2 className="aw-label mb-4">[Demo pages]</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 aw-fx-stagger">
          {demos.map((d) => (
            <Link key={d.href} href={d.href} className="no-underline text-inherit">
              <Panel title={d.title} tone={d.tone} className="aw-fx-hover h-full" actions={<Tag tone={d.tone}>Open</Tag>}>
                <p className="text-ink-300">{d.body}</p>
              </Panel>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <SystemAlert tone="gold" title="Quest complete">
          Reward claimed: <strong>+3 stat points</strong>.
        </SystemAlert>
        <SystemAlert tone="gate" title="Warning" icon="!!">
          A rank <strong>S</strong> gate has appeared in your district.
        </SystemAlert>
      </section>

      <section className="flex flex-wrap items-center gap-4">
        <span className="aw-label">Ranks</span>
        {(["E", "D", "C", "B", "A", "S"] as const).map((r) => (
          <RankBadge key={r} rank={r} size="lg" />
        ))}
      </section>
    </div>
  );
}
