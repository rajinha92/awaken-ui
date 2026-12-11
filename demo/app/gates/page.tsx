import type { Metadata } from "next";
import Link from "next/link";
import { buttonAttrs, Kpi, Panel, RankBadge, StatBar, SystemAlert, Tag, type Rank } from "awaken-ui";
import { FilterLinks, param, withParams, type SearchParams } from "../_components/FilterLinks";
import { PageHeader } from "../_components/PageHeader";
import { gates, type GateStatus } from "../_data/mock";

export const metadata: Metadata = { title: "Gate monitor" };

const statusTone: Record<GateStatus, "gate" | "warn" | "system" | "heal"> = { breaking: "gate", raiding: "warn", open: "system", sealed: "heal" };

export default async function GatesPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams;
  const rank = param(sp, "rank") as Rank | undefined;
  const status = param(sp, "status") as GateStatus | undefined;
  const list = gates.filter((g) => (!rank || g.rank === rank) && (!status || g.status === status));
  const live = gates.filter((g) => g.status !== "sealed");
  const breaking = gates.filter((g) => g.status === "breaking");
  const totalMana = live.reduce((s, g) => s + g.mana, 0);

  return (
    <>
      <PageHeader eyebrow="Ops" title="Gate monitor">
        <span className="aw-mono text-sm text-ink-300">Last sweep 00:00:14 ago</span>
      </PageHeader>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Panel corners={false}><Kpi label="Active gates" value={live.length} countUp /></Panel>
        <Panel corners={false} tone="gate" className="aw-fx-breathe"><Kpi label="Break risk" value={breaking.length} tone="gate" delta="+1 since 06:00" deltaIntent="bad" /></Panel>
        <Panel corners={false}><Kpi label="Mana load (kMU)" value={totalMana} countUp tone="umbra" /></Panel>
        <Panel corners={false}><Kpi label="Teams deployed" value={3} delta="−1 vs yesterday" tone="gold" /></Panel>
      </div>

      {breaking.length > 0 && (
        <div className="mt-6 grid gap-3">
          {breaking.map((g) => (
            <SystemAlert key={g.id} tone="gate" title="Dungeon break imminent" role="alert" icon="!!">
              <strong>{g.id}</strong> · {g.district} · Rank <strong>{g.rank}</strong> · stability <strong className="aw-mono">{g.stability}%</strong>
            </SystemAlert>
          ))}
        </div>
      )}

      <div className="my-6 grid gap-3">
        <FilterLinks path="/gates" name="rank" label="Rank" searchParams={sp} options={[{ label: "All" }, ...(["S", "A", "B", "C", "D", "E"] as const).map((r) => ({ value: r, label: r }))]} />
        <FilterLinks
          path="/gates"
          name="status"
          label="Status"
          searchParams={sp}
          options={[{ label: "All" }, { value: "breaking", label: "Breaking" }, { value: "raiding", label: "Raiding" }, { value: "open", label: "Open" }, { value: "sealed", label: "Sealed" }]}
        />
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 aw-fx-stagger" key={`${rank}-${status}`}>
        {list.map((g) => (
          <Panel
            key={g.id}
            title={g.id}
            tone={g.status === "breaking" ? "gate" : g.rank === "S" ? "gold" : "system"}
            className={g.status === "breaking" ? undefined : "aw-fx-hover"}
            actions={<Tag tone={statusTone[g.status]}>{g.status}</Tag>}
          >
            <div className={`-m-2 flex items-center gap-4 p-2 ${g.status === "breaking" ? "aw-fx-scan" : ""}`} data-tone={g.status === "breaking" ? "gate" : undefined}>
              <RankBadge rank={g.rank} size="lg" />
              <div>
                <p className="text-lg">{g.district}</p>
                <p className="aw-muted text-sm">Opened {g.opened}{g.assigned ? ` · ${g.assigned}` : " · unassigned"}</p>
              </div>
            </div>
            <div className="mt-4 grid gap-3">
              <StatBar label="Stability" value={g.stability} max={100} kind={g.stability < 30 ? "hp" : "heal"} criticalAt={0.3} />
              <StatBar label="Mana reading (kMU)" value={g.mana} max={10_000} kind="mp" criticalAt={0} />
            </div>
          </Panel>
        ))}
        {list.length === 0 && (
          <Panel title="Clear">
            <p className="text-ink-300">No gates match. </p>
            <Link href={withParams("/gates", {}, {})} {...buttonAttrs({ size: "sm", variant: "ghost" })}>Reset filters</Link>
          </Panel>
        )}
      </div>
    </>
  );
}
