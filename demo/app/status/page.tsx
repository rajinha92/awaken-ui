import type { Metadata } from "next";
import { Button, Kpi, KpiStrip, LogItem, Panel, RankBadge, StatBar, SystemLog, Tag, XpRing } from "awaken-ui";
import { WeekBars } from "../_components/WeekBars";
import { notifications, player, weeklyXp } from "../_data/mock";

export const metadata: Metadata = { title: "Status" };

const attributeNames: Record<string, string> = { STR: "Strength", AGI: "Agility", VIT: "Vitality", INT: "Intellect", PER: "Perception", SEN: "Sense" };

export default function StatusPage() {
  const progress = player.xp.value / player.xp.max;
  const weekTotal = weeklyXp.reduce((s, d) => s + d.xp, 0);

  return (
    <div className="grid gap-7">
      <header className="flex flex-wrap items-end justify-between gap-5">
        <div className="flex items-center gap-4">
          <RankBadge rank={player.rank} size="lg" />
          <div>
            <h1 className="aw-h1">{player.name}</h1>
            <p className="mt-1 text-ink-300">{player.job}, {player.title.toLowerCase()}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button>Inventory</Button>
          <Button tone="gold" variant="solid">Allocate {player.points} points</Button>
        </div>
      </header>

      {/* The one focus window on this screen. */}
      <Panel level="focus" title="Status" actions={<Tag tone="heal">Online</Tag>}>
        <div className="grid items-center gap-x-10 gap-y-8 md:grid-cols-[auto_minmax(0,1fr)] xl:grid-cols-[auto_minmax(0,1fr)_minmax(0,0.8fr)]">
          <XpRing
            className="justify-self-center"
            value={player.level}
            progress={progress}
            caption={`${Math.round(progress * 100)}% to ${player.level + 1}`}
            aria-label={`Level ${player.level}, ${Math.round(progress * 100)} percent of the way to level ${player.level + 1}`}
          />
          <div className="grid gap-4.5">
            <StatBar label="Health" kind="hp" {...player.hp} />
            <StatBar label="Mana" kind="mp" {...player.mp} />
            <StatBar label="Experience" kind="sp" {...player.xp} criticalAt={0} />
            <StatBar label="Fatigue" kind="heal" {...player.fatigue} criticalAt={0} />
          </div>
          <div className="md:col-span-2 xl:col-span-1">
            <p className="aw-label mb-1">Attributes</p>
            {player.attributes.map((a) => (
              <div key={a.code} className="aw-stat">
                <span className="aw-stat__label">{attributeNames[a.code]}</span>
                <span className="aw-stat__value">{a.value}</span>
                <span className="aw-stat__delta" data-negative={a.delta < 0}>
                  {a.delta === 0 ? <span className="text-ink-500">—</span> : `${a.delta > 0 ? "+" : "−"}${Math.abs(a.delta)}`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Panel>

      <KpiStrip aria-label="This week">
        <Kpi label="Gates cleared" value="1,284" delta="+14 this week" />
        <Kpi label="Legion size" value={312} delta="+9 this week" />
        <Kpi label="Daily streak" value="47 days" delta="Best: 61" deltaIntent="neutral" />
        <Kpi label="Damage taken" value="−18%" delta="Better than last week" deltaIntent="good" />
      </KpiStrip>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel level="dormant" title="Experience, last 7 days" actions={<span className="aw-mono text-sm text-ink-300">{weekTotal.toLocaleString()} XP</span>}>
          <WeekBars data={weeklyXp.map((d) => ({ label: d.day, value: d.xp }))} />
        </Panel>
        <Panel level="dormant" title="System log">
          <SystemLog>
            {notifications.map((n) => (
              <LogItem key={n.title} tone={n.tone} title={n.title} time={n.time}>
                {n.body}
              </LogItem>
            ))}
          </SystemLog>
        </Panel>
      </div>
    </div>
  );
}
