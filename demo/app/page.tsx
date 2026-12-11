import Link from "next/link";
import { buttonAttrs, Panel, RankBadge, StatBar, SystemAlert } from "awaken-ui";

const levels = [
  { level: "dormant" as const, name: "Dormant", body: "A hairline and nothing else. Lists, tables and secondary stats: things you glance at." },
  { level: "active" as const, name: "Active", body: "A soft glow. Whatever is live or selected: the row you are on, a gauge that is changing." },
  { level: "focus" as const, name: "Focus", body: "Corner brackets, full glow, and the page's one entrance animation. One per screen, for what needs you now." },
];

export default function Home() {
  return (
    <div className="grid gap-20 pb-10">
      <section className="flex justify-center pt-6">
        <Panel level="focus" title="Notification" className="w-full max-w-[820px]" actions={<span className="aw-mono text-sm text-ink-500">v0.2</span>}>
          <div className="grid gap-5 px-2 pt-3 pb-2 sm:px-4">
            <h1 className="font-display text-4xl leading-[1.02] font-bold sm:text-[3.5rem] [text-shadow:0_0_24px_rgba(47,168,255,.35)]">
              Interfaces that answer only to you.
            </h1>
            <p className="max-w-[60ch] text-xl text-ink-300">
              Awaken UI is a dark HUD design system for dashboards and game-like tools: glowing windows, rank badges, stat gauges and motion
              written in CSS. Tokens, Tailwind and React.
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-3.5">
              <code className="aw-mono flex h-12 items-center bg-void-900 px-4 text-[15px] shadow-[inset_0_0_0_1px_var(--aw-color-void-500)]">
                <span className="text-ink-500">$&nbsp;</span>npm i awaken-ui
              </code>
              <Link href="/status" {...buttonAttrs({ variant: "solid", size: "lg" })}>
                Open the demo
              </Link>
              <a href="https://github.com/rajinha92/awaken-ui#readme" {...buttonAttrs({ size: "lg" })}>
                Read the docs
              </a>
            </div>
          </div>
        </Panel>
      </section>

      <section aria-labelledby="levels">
        <h2 id="levels" className="font-display text-3xl font-semibold">Light is the hierarchy</h2>
        <p className="mt-2 mb-8 max-w-[62ch] text-ink-300">
          There are no drop shadows. A surface earns light by how much it matters right now, and only one window per screen is fully awake.
        </p>
        <div className="grid gap-8 md:grid-cols-3">
          {levels.map((l) => (
            <div key={l.level} className="grid gap-4">
              <Panel level={l.level} summon={false} className="grid h-38 place-items-center" aria-hidden="true">
                <span className={l.level === "focus" ? "aw-caps aw-glow-text" : l.level === "active" ? "font-display font-semibold text-system-300" : "font-display font-semibold text-ink-500"}>
                  {l.name}
                </span>
              </Panel>
              <div>
                <h3 className="aw-h2 text-xl">{l.name}</h3>
                <p className="mt-1 text-ink-300">{l.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="parts">
        <h2 id="parts" className="mb-6 font-display text-3xl font-semibold">The parts</h2>
        <div className="aw-strip">
          <div className="grid content-start gap-4">
            <p className="aw-label">Gauges</p>
            <StatBar label="Health" kind="hp" value={18420} max={21300} />
            <StatBar label="Mana" kind="mp" value={6150} max={9800} />
            <StatBar label="Experience" kind="sp" value={742300} max={1000000} criticalAt={0} />
          </div>
          <div className="grid content-start gap-4">
            <p className="aw-label">Rank ladder</p>
            <div className="flex flex-wrap gap-2.5">
              {(["E", "D", "C", "B", "A", "S"] as const).map((r) => (
                <RankBadge key={r} rank={r} size="lg" style={{ "--size": "44px" } as React.CSSProperties} />
              ))}
            </div>
            <p className="text-ink-300">Rank colours live only inside the badge, so they never compete with the interface.</p>
          </div>
          <div className="grid content-start gap-4">
            <p className="aw-label">Actions and alerts</p>
            <div className="flex flex-wrap gap-2.5">
              <button type="button" {...buttonAttrs({ variant: "solid" })}>Confirm</button>
              <button type="button" {...buttonAttrs()}>Inspect</button>
              <button type="button" {...buttonAttrs({ tone: "gold", variant: "solid" })}>Claim reward</button>
            </div>
            <SystemAlert tone="gate" title="Warning" animate={false}>A rank S gate opened in your district.</SystemAlert>
          </div>
        </div>
      </section>
    </div>
  );
}
