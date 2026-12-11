import type { Metadata } from "next";
import { Button, Divider, Kpi, LevelUp, Panel, RankBadge, StatBar, StatRow, SystemAlert, Tag } from "awaken-ui";
import { MiniBars } from "../_components/MiniBars";
import { PageHeader } from "../_components/PageHeader";
import { notifications, player, weeklyXp } from "../_data/mock";

export const metadata: Metadata = { title: "Status" };

export default function StatusPage() {
  const xpPct = Math.round((player.xp.value / player.xp.max) * 100);
  return (
    <>
      <PageHeader eyebrow="Status" title="Player status">
        <div className="flex gap-3">
          <Button size="sm" variant="ghost">Inventory</Button>
          <Button size="sm" tone="gold" variant="solid">Allocate {player.points} points</Button>
        </div>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        {/* Identity + vitals */}
        <Panel title="Status" summon scanlines actions={<Tag tone="heal">Online</Tag>}>
          <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
            <div className="aw-fx-aura mx-auto grid size-32 place-items-center rounded-full" data-tone="umbra">
              <div className="grid size-28 place-items-center rounded-full bg-void-800 shadow-glow-umbra">
                <span className="aw-display text-4xl text-umbra-300">KV</span>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3">
              <div><dt className="aw-label">Name</dt><dd className="text-xl">{player.name}</dd></div>
              <div><dt className="aw-label">Level</dt><dd className="aw-display text-3xl aw-glow-text">{player.level}</dd></div>
              <div><dt className="aw-label">Job</dt><dd>{player.job}</dd></div>
              <div><dt className="aw-label">Rank</dt><dd><RankBadge rank={player.rank} /></dd></div>
              <div className="col-span-2"><dt className="aw-label">Title</dt><dd className="text-umbra-300">{player.title}</dd></div>
            </dl>
          </div>
          <Divider>Vitals</Divider>
          <div className="grid gap-4">
            <StatBar label="HP" kind="hp" {...player.hp} />
            <StatBar label="MP" kind="mp" {...player.mp} />
            <StatBar label={`XP · ${xpPct}% to Lv ${player.level + 1}`} kind="xp" {...player.xp} />
            <StatBar label="Fatigue" kind="heal" {...player.fatigue} criticalAt={0} />
          </div>
        </Panel>

        {/* Attributes */}
        <Panel title="Attributes" summon style={{ animationDelay: "120ms" }} footer={<Button size="sm" tone="gold">Distribute</Button>}>
          <div className="grid grid-cols-2 gap-x-6">
            {player.attributes.map((a) => (
              <StatRow key={a.code} label={a.code} value={a.value} delta={a.delta} />
            ))}
          </div>
          <Divider />
          <p className="flex items-center justify-between">
            <span className="aw-label">Available points</span>
            <span className="aw-display text-2xl text-status-gold aw-fx-breathe px-3" data-tone="gold">{player.points}</span>
          </p>
        </Panel>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Panel corners={false}><Kpi label="Gates cleared" value={1284} delta="+14 this week" countUp /></Panel>
        <Panel corners={false}><Kpi label="Legion size" value={312} delta="+9" countUp tone="umbra" /></Panel>
        <Panel corners={false}><Kpi label="Streak (days)" value={47} countUp tone="gold" /></Panel>
        <Panel corners={false}><Kpi label="Damage taken" value="−18%" delta="−4.2% vs last week" tone="gate" /></Panel>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Panel title="Experience · last 7 days" actions={<span className="aw-mono text-sm text-ink-300">166,200 XP</span>}>
          <MiniBars data={weeklyXp.map((d) => ({ label: d.day, value: d.xp }))} />
        </Panel>
        <Panel title="System log" flush>
          <div className="grid gap-3 p-4 aw-fx-stagger">
            {notifications.map((n) => (
              <SystemAlert key={n.title} tone={n.tone} title={n.title} animate={false}>
                {n.body}
              </SystemAlert>
            ))}
          </div>
        </Panel>
      </div>

      <Panel tone="gold" className="mt-6" corners>
        <LevelUp>Level {player.level - 1} → {player.level} · +5 stat points</LevelUp>
      </Panel>
    </>
  );
}
