import type { Metadata } from "next";
import Link from "next/link";
import { Button, Panel, RankBadge, Segmented, segmentAttrs, StatBar, type Rank } from "awaken-ui";
import { FilterLinks, param, withParams, type SearchParams } from "../_components/FilterLinks";
import { PageHeader } from "../_components/PageHeader";
import { gates, type GateStatus } from "../_data/mock";

export const metadata: Metadata = { title: "Gate monitor" };

const rankColor: Record<Rank, string> = { E: "text-rank-e", D: "text-rank-d", C: "text-rank-c", B: "text-rank-b", A: "text-rank-a", S: "text-rank-s" };
const statusLabel: Record<GateStatus, { text: string; cls: string }> = {
  breaking: { text: "Breaking", cls: "font-bold text-gate-400" },
  raiding: { text: "Raiding", cls: "font-semibold text-status-warn" },
  open: { text: "Open", cls: "font-semibold text-ink-300" },
  sealed: { text: "Sealed", cls: "font-semibold text-status-heal" },
};

export default async function GatesPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams;
  const rank = param(sp, "rank") as Rank | undefined;
  const status = param(sp, "status") as GateStatus | undefined;
  const live = gates.filter((g) => g.status !== "sealed");
  const critical = [...gates].filter((g) => g.status === "breaking").sort((a, b) => a.stability - b.stability)[0];
  const rows = gates
    .filter((g) => (!rank || g.rank === rank) && (!status || g.status === status))
    .sort((a, b) => a.stability - b.stability);

  return (
    <div className="grid gap-7">
      <PageHeader title="Gate monitor" description={`${live.length} open gates in the city. Last sweep 14 seconds ago.`}>
        <FilterLinks
          path="/gates"
          name="status"
          label="Filter by status"
          searchParams={sp}
          options={[{ label: "All" }, { value: "breaking", label: "Breaking" }, { value: "raiding", label: "Raiding" }, { value: "open", label: "Open" }, { value: "sealed", label: "Sealed" }]}
        />
      </PageHeader>

      {critical && (
        <Panel
          level="focus"
          tone="gate"
          title="Dungeon break imminent"
          role="alert"
          actions={<span className="aw-mono text-sm text-gate-400">{critical.id}</span>}
          footer={
            <>
              <Button tone="gate">Open briefing</Button>
              <Button tone="gate" variant="solid">Dispatch reserve team</Button>
            </>
          }
        >
          <div className="grid items-center gap-x-12 gap-y-7 md:grid-cols-2 xl:grid-cols-[1.1fr_0.8fr_1.1fr]">
            <div className="flex items-center gap-5">
              <RankBadge rank={critical.rank} size="xl" style={{ "--size": "84px" } as React.CSSProperties} />
              <div>
                <p className="font-display text-[1.75rem] font-semibold leading-tight">{critical.district}</p>
                <p className="mt-1 text-ink-300">Open for {critical.opened.replace(" ago", "")}. Assigned to {critical.assigned ?? "nobody"}.</p>
              </div>
            </div>
            <div>
              <p className="aw-label">Break expected in</p>
              <p className="aw-mono text-[2.75rem] leading-tight text-gate-400 [text-shadow:0_0_16px_rgba(255,51,85,.55)]">02:14:08</p>
            </div>
            <div className="grid gap-3.5 md:col-span-2 xl:col-span-1">
              <StatBar label="Stability" kind="hp" value={critical.stability} max={100} />
              <StatBar label="Mana reading (kMU)" kind="mp" value={critical.mana} max={10_000} criticalAt={0} />
            </div>
          </div>
        </Panel>
      )}

      <Panel
        level="dormant"
        flush
        title="All gates"
        actions={
          <Segmented aria-label="Filter by rank">
            {[undefined, "S", "A", "B", "C", "D", "E"].map((r) => (
              <Link key={r ?? "all"} href={withParams("/gates", sp, { rank: r })} scroll={false} {...segmentAttrs(rank === r)}>
                {r ?? "Any rank"}
              </Link>
            ))}
          </Segmented>
        }
      >
        <div className="overflow-x-auto pb-2">
          <table className="aw-table min-w-[860px]">
            <thead>
              <tr>
                <th scope="col">Gate</th>
                <th scope="col">District</th>
                <th scope="col">Rank</th>
                <th scope="col">Status</th>
                <th scope="col" className="w-[24%]">Stability</th>
                <th scope="col" data-align="end">Mana (kMU)</th>
                <th scope="col">Team</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((g) => (
                <tr key={g.id} className={g.status === "sealed" ? "text-ink-300" : undefined}>
                  <th scope="row" className={`aw-mono text-left text-sm font-normal ${g.status === "breaking" ? "text-gate-400" : ""}`}>{g.id}</th>
                  <td>{g.district}</td>
                  <td className={`font-display font-extrabold ${rankColor[g.rank]}`}>{g.rank}</td>
                  <td className={statusLabel[g.status].cls}>{statusLabel[g.status].text}</td>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="aw-statbar__track flex-1" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={g.stability} aria-label={`${g.id} stability`}>
                        <div className="h-full" style={{ width: `${g.stability}%`, background: g.status === "breaking" ? "var(--aw-color-gate-500)" : g.status === "sealed" ? "var(--aw-color-void-500)" : "var(--aw-color-system-400)" }} />
                      </div>
                      <span className="aw-mono w-10 text-right text-sm">{g.stability}%</span>
                    </div>
                  </td>
                  <td data-align="end" className="aw-mono text-sm">{g.mana.toLocaleString()}</td>
                  <td className={g.assigned ? undefined : "text-status-warn"}>{g.assigned ?? "Unassigned"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && (
            <p className="px-6 py-8 text-ink-300">
              No gates match these filters. <Link href="/gates" className="text-system-300">Show all gates</Link>
            </p>
          )}
        </div>
      </Panel>
    </div>
  );
}
