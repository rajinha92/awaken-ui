import type { Metadata } from "next";
import { Button, Panel, QuestItem, StatBar, SystemAlert, Tag } from "awaken-ui";
import { FilterLinks, param, type SearchParams } from "../_components/FilterLinks";
import { PageHeader } from "../_components/PageHeader";
import { quests, type Quest } from "../_data/mock";

export const metadata: Metadata = { title: "Quest log" };

function progressOf(q: Quest) {
  return q.objectives.filter((o) => o.current >= o.target).length;
}

function QuestBody({ q, wide }: { q: Quest; wide?: boolean }) {
  const done = progressOf(q);
  return (
    <div className={wide ? "grid gap-x-14 gap-y-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end" : undefined}>
      <div>
        <h3 className="aw-h2 mb-2 text-xl">{q.title}</h3>
        {q.objectives.map((o) => (
          <QuestItem key={o.label} {...o} />
        ))}
      </div>
      <div className={wide ? "grid gap-3 pb-2" : "mt-4 grid gap-3"}>
        <StatBar label="Objectives" value={done} max={q.objectives.length} kind={q.status === "failed" ? "hp" : "sp"} criticalAt={0} />
        <p>
          <span className="aw-label">{q.status === "failed" ? "Penalty " : "Reward "}</span>
          <span className={q.status === "failed" ? "text-gate-400" : "text-ink-100"}>{q.reward}</span>
        </p>
      </div>
    </div>
  );
}

export default async function QuestsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams;
  const status = param(sp, "status") ?? "active";
  const type = param(sp, "type");
  const list = quests.filter((q) => (status === "all" || q.status === status) && (!type || q.type === type));
  // The most urgent active quest gets the focus window; everything else stays dormant.
  const focus = list.find((q) => q.status === "active" && q.type === "daily") ?? list.find((q) => q.status === "active");
  const rest = list.filter((q) => q !== focus);

  return (
    <div className="grid gap-7">
      <PageHeader title="Quest log" description="Objectives update as you complete them. Daily quests reset at midnight.">
        <div className="flex flex-wrap gap-3">
          <FilterLinks
            path="/quests"
            name="status"
            label="Filter by status"
            searchParams={sp}
            options={[{ label: "Active" }, { value: "done", label: "Completed" }, { value: "failed", label: "Failed" }, { value: "all", label: "All" }]}
          />
          <FilterLinks
            path="/quests"
            name="type"
            label="Filter by type"
            searchParams={sp}
            options={[{ label: "Any type" }, { value: "daily", label: "Daily" }, { value: "main", label: "Main" }, { value: "hidden", label: "Hidden" }]}
          />
        </div>
      </PageHeader>

      {focus && (
        <div className="grid gap-4">
          {focus.type === "daily" && (
            <SystemAlert tone="gate" title="Warning" role="alert">
              Missing today&apos;s daily quest applies a <strong>penalty</strong>. Time left: <strong className="aw-mono">{focus.expires}</strong>
            </SystemAlert>
          )}
          <Panel
            level="focus"
            title={`${focus.type} quest`}
            actions={focus.expires && <span className="aw-mono text-sm text-system-300">{focus.expires}</span>}
            footer={
              <Button tone="gold" variant={progressOf(focus) === focus.objectives.length ? "solid" : "outline"} disabled={progressOf(focus) !== focus.objectives.length}>
                Claim reward
              </Button>
            }
          >
            <QuestBody q={focus} wide />
          </Panel>
        </div>
      )}

      {rest.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2" key={`${status}-${type}`}>
          {rest.map((q) => (
            <Panel
              key={q.id}
              level={q.type === "hidden" && q.status === "active" ? "active" : "dormant"}
              tone={q.type === "hidden" ? "umbra" : "system"}
              title={q.type === "hidden" ? "Hidden quest" : `${q.type[0].toUpperCase()}${q.type.slice(1)} quest`}
              actions={
                q.status === "done" ? <Tag tone="heal">Complete</Tag> : q.status === "failed" ? <Tag tone="gate">Failed</Tag> : q.expires ? <span className="aw-mono text-sm text-ink-300">{q.expires}</span> : null
              }
            >
              <QuestBody q={q} />
            </Panel>
          ))}
        </div>
      )}

      {list.length === 0 && (
        <Panel level="dormant" title="No quests here">
          <p className="text-ink-300">Nothing matches these filters. Try another status or type.</p>
        </Panel>
      )}
    </div>
  );
}
