import type { Metadata } from "next";
import Link from "next/link";
import { buttonAttrs, Panel, RankBadge, StatBar, Tag, type Rank } from "awaken-ui";
import { FilterLinks, param, withParams, type SearchParams } from "../_components/FilterLinks";
import { PageHeader } from "../_components/PageHeader";
import { raiders, type Raider } from "../_data/mock";

export const metadata: Metadata = { title: "Rankings" };

const sorts: Record<string, (a: Raider, b: Raider) => number> = {
  level: (a, b) => b.level - a.level,
  power: (a, b) => b.power - a.power,
  clears: (a, b) => b.clears - a.clears,
};
const ranks: Rank[] = ["S", "A", "B", "C", "D", "E"];

export default async function RankingsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams;
  const rank = param(sp, "rank") as Rank | undefined;
  const sort = param(sp, "sort") ?? "level";
  const q = (param(sp, "q") ?? "").trim().toLowerCase();

  const rows = raiders
    .filter((r) => (!rank || r.rank === rank) && (!q || `${r.name} ${r.guild}`.toLowerCase().includes(q)))
    .sort(sorts[sort] ?? sorts.level);
  const dist = ranks.map((r) => ({ rank: r, count: raiders.filter((x) => x.rank === r).length }));

  return (
    <>
      <PageHeader eyebrow="Association" title="National rankings" />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <Panel title="Leaderboard" flush actions={<span className="aw-mono text-sm text-ink-300">{rows.length} raiders</span>}>
          <div className="grid gap-3 border-b border-void-600 p-4">
            {/* GET form keeps the search in the URL; other filters ride along as hidden inputs. */}
            <form action="/rankings" className="flex gap-2">
              {rank && <input type="hidden" name="rank" value={rank} />}
              {sort !== "level" && <input type="hidden" name="sort" value={sort} />}
              <input className="aw-input" type="search" name="q" defaultValue={q} placeholder="Search name or guild…" aria-label="Search raiders" />
              <button type="submit" {...buttonAttrs({ variant: "solid" })}>Search</button>
            </form>
            <FilterLinks path="/rankings" name="rank" label="Rank" searchParams={sp} options={[{ label: "All" }, ...ranks.map((r) => ({ value: r, label: r }))]} />
            <FilterLinks path="/rankings" name="sort" label="Sort" searchParams={sp} options={[{ label: "Level" }, { value: "power", label: "Power" }, { value: "clears", label: "Clears" }]} />
          </div>
          <div className="overflow-x-auto">
            <table className="aw-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Raider</th>
                  <th>Rank</th>
                  <th data-align="end">Level</th>
                  <th data-align="end">Power</th>
                  <th data-align="end">Clears</th>
                  <th data-align="end">7d</th>
                </tr>
              </thead>
              <tbody className="aw-fx-stagger" key={`${rank}-${sort}-${q}`}>
                {rows.map((r, i) => (
                  <tr key={r.name} className={r.name === "Kael Varrow" ? "bg-umbra-500/10" : undefined}>
                    <td className="aw-mono text-ink-500">{String(i + 1).padStart(2, "0")}</td>
                    <td>
                      <div className="text-ink-100">{r.name}{r.name === "Kael Varrow" && <Tag tone="umbra" className="ml-2">You</Tag>}</div>
                      <div className="aw-muted text-sm">{r.guild}</div>
                    </td>
                    <td><RankBadge rank={r.rank} size="sm" /></td>
                    <td data-align="end" className="aw-mono">{r.level}</td>
                    <td data-align="end" className="aw-mono">{r.power.toLocaleString()}</td>
                    <td data-align="end" className="aw-mono">{r.clears}</td>
                    <td data-align="end" className={`aw-mono ${r.trend > 0 ? "text-status-heal" : r.trend < 0 ? "text-gate-400" : "text-ink-500"}`}>
                      {r.trend > 0 ? `▲${r.trend}` : r.trend < 0 ? `▼${-r.trend}` : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {rows.length === 0 && (
              <div className="p-6 text-ink-300">
                Nobody matches. <Link href={withParams("/rankings", {}, {})} className="text-system-400">Clear filters</Link>
              </div>
            )}
          </div>
        </Panel>

        <div className="grid content-start gap-6">
          <Panel title="Distribution">
            <div className="grid gap-3">
              {dist.map((d) => (
                <div key={d.rank} className="grid grid-cols-[auto_1fr] items-center gap-3">
                  <RankBadge rank={d.rank} size="sm" />
                  <StatBar label={`${d.count} ${d.count === 1 ? "raider" : "raiders"}`} value={d.count} max={raiders.length} hideValue criticalAt={0} kind={d.rank === "S" ? "xp" : d.rank === "A" || d.rank === "B" ? "umbra" : "sp"} />
                </div>
              ))}
            </div>
          </Panel>
          <Panel title="Top raider" tone="gold" className="relative overflow-hidden">
            <div className="grid justify-items-center gap-3 text-center">
              <div className="aw-fx-aura grid place-items-center rounded-full p-2" data-tone="gold">
                <RankBadge rank="S" size="xl" />
              </div>
              <p className="aw-display text-xl aw-fx-holo">{raiders[0].name}</p>
              <p className="aw-muted text-sm">{raiders[0].guild} · Lv {raiders[0].level}</p>
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}
