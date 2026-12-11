import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Button, buttonAttrs, CountUp, Embers, GlitchText, LevelUp, Panel, RankBadge, StatBar, SystemAlert, tokens, Typewriter } from "awaken-ui";
import { param, type SearchParams } from "../_components/FilterLinks";
import { PageHeader } from "../_components/PageHeader";

export const metadata: Metadata = { title: "Motion & FX" };

function Demo({ name, cls, children }: { name: string; cls: string; children: ReactNode }) {
  return (
    <Panel level="dormant" title={name} actions={<code className="aw-mono text-xs text-ink-300">{cls}</code>}>
      <div className="relative grid min-h-36 place-items-center overflow-hidden">{children}</div>
    </Panel>
  );
}

export default async function MotionPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams;
  // Changing ?replay= remounts every demo (new React keys), replaying one-shot animations — no client state.
  const replay = Number(param(sp, "replay") ?? 0);

  return (
    <>
      <PageHeader title="Motion and effects" description="Every effect is CSS only and stops under reduced motion. Use one entrance per screen.">
        <Link href={`/motion?replay=${replay + 1}`} scroll={false} {...buttonAttrs({ variant: "solid" })}>
          ↻ Replay all
        </Link>
      </PageHeader>

      <Panel level="dormant" title="Timing tokens" className="mb-6">
        <div className="grid gap-3 sm:grid-cols-5">
          {Object.entries(tokens.motion.duration).map(([k, v]) => (
            <div key={k}><p className="aw-label">{k}</p><p className="aw-mono text-lg">{v}</p></div>
          ))}
        </div>
        <p className="mt-4 text-ink-300">
          Easing: <code className="aw-mono text-system-300">snap</code> for UI, <code className="aw-mono text-system-300">summon</code> for windows,{" "}
          <code className="aw-mono text-system-300">dissolve</code> for exits. Every effect is disabled under <code className="aw-mono">prefers-reduced-motion</code>.
        </p>
      </Panel>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3" key={replay}>
        <Demo name="Summon" cls=".aw-fx-summon">
          <Panel level="focus" title="System" className="w-56"><p className="text-ink-300">Window unfolds from a line of light.</p></Panel>
        </Demo>
        <Demo name="Notify" cls=".aw-fx-notify">
          <SystemAlert title="Quest" className="w-full">New objective received.</SystemAlert>
        </Demo>
        <Demo name="Dismiss" cls=".aw-fx-dismiss">
          <div className="aw-fx-dismiss" style={{ animationDelay: "900ms" }}>
            <Panel level="active" title="Closing" className="w-56"><p className="text-ink-300">Collapses back into light.</p></Panel>
          </div>
        </Demo>
        <Demo name="Stagger" cls=".aw-fx-stagger">
          <div className="grid w-full gap-2 aw-fx-stagger">
            {["Objective one", "Objective two", "Objective three", "Objective four"].map((t) => (
              <div key={t} className="bg-void-700 px-3 py-2 text-ink-300">{t}</div>
            ))}
          </div>
        </Demo>
        <Demo name="Scan" cls=".aw-fx-scan">
          <div className="aw-fx-scan grid h-32 w-full place-items-center bg-void-800 shadow-glow-system" data-tone="system">
            <span className="aw-label">Analyzing target</span>
          </div>
        </Demo>
        <Demo name="Aura" cls=".aw-fx-aura">
          <div className="aw-fx-aura grid place-items-center rounded-full p-4" data-tone="umbra"><RankBadge rank="S" size="xl" /></div>
        </Demo>
        <Demo name="Border run" cls=".aw-fx-border-run">
          <div className="aw-fx-border-run grid h-28 w-full place-items-center bg-void-800" data-tone="umbra">
            <span className="aw-caps text-umbra-300">Hidden quest</span>
          </div>
        </Demo>
        <Demo name="Breathe" cls=".aw-fx-breathe">
          <Button tone="gold" className="aw-fx-breathe">Claim reward</Button>
        </Demo>
        <Demo name="Embers" cls=".aw-fx-embers">
          <div className="relative grid h-36 w-full place-items-center bg-void-900"><Embers tone="umbra" /><span className="aw-caps text-umbra-300">Legion</span></div>
        </Demo>
        <Demo name="Glitch" cls=".aw-fx-glitch">
          <span className="font-display font-bold text-3xl"><GlitchText text="Error 0x1187" /></span>
        </Demo>
        <Demo name="Typewriter" cls=".aw-fx-type">
          <Typewriter text="Daily quest has arrived." />
        </Demo>
        <Demo name="Count up" cls=".aw-fx-count">
          <span className="font-display font-bold text-5xl aw-glow-text"><CountUp to={742300} duration={1600} /></span>
        </Demo>
        <Demo name="Holo" cls=".aw-fx-holo">
          <span className="font-display font-bold text-3xl aw-fx-holo">Legendary drop</span>
        </Demo>
        <Demo name="Flicker" cls=".aw-flicker">
          <span className="font-display font-bold text-2xl aw-glow-text aw-flicker">Signal restored</span>
        </Demo>
        <Demo name="Gauge fill + critical pulse" cls=".aw-statbar">
          <div className="grid w-full gap-3">
            <StatBar label="HP" kind="hp" value={1800} max={21300} />
            <StatBar label="MP" kind="mp" value={6150} max={9800} />
          </div>
        </Demo>
        <Demo name="Shake" cls=".aw-fx-shake">
          <Button tone="gate" className="aw-fx-shake" style={{ animationDelay: "400ms" }}>Access denied</Button>
        </Demo>
        <Demo name="Hover lift" cls=".aw-fx-hover">
          <Panel level="active" title="Hover me" className="aw-fx-hover w-56"><p className="text-ink-300">Lifts and glows.</p></Panel>
        </Demo>
        <Demo name="Level up (ritual)" cls=".aw-levelup">
          <LevelUp>Lv 86 → 87</LevelUp>
        </Demo>
      </div>

      <Panel level="dormant" title="Page transitions" className="mt-6">
        <p className="text-ink-300">
          <code className="aw-mono text-system-300">effects.css</code> opts into cross-document View Transitions: the old page dissolves and the new one
          rises. Click between demo pages in a browser that supports it to see it.
        </p>
      </Panel>
    </>
  );
}
