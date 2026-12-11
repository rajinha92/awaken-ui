import type { Metadata } from "next";
import { Button, Panel, QuestItem, StatBar, SystemAlert, Tag } from "awaken-ui";
import { FilterLinks, param, type SearchParams } from "../_components/FilterLinks";
import { PageHeader } from "../_components/PageHeader";
import { quests, type Quest } from "../_data/mock";

export const metadata: Metadata = { title: "Quest log" };

const toneFor = (q: Quest) => (q.status === "failed" ? "gate" : q.type === "hidden" ? "umbra" : q.type === "daily" ? "gold" : "system");

export default async function QuestsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams;
  const status = param(sp, "status") ?? "active";
  const type = param(sp, "type");
  const list = quests.filter((q) => (status === "all" || q.status === status) && (!type || q.type === type));

  return (
    <>
      <PageHeader eyebrow="Quests" title="Quest log" />

      <div className="mb-6 grid gap-3">
        <FilterLinks
          path="/quests"
          name="status"
          label="Status"
          searchParams={sp}
          options={[{ label: "Active" }, { value: "done", label: "Completed" }, { value: "failed", label: "Failed" }, { value: "all", label: "All" }]}
        />
        <FilterLinks
          path="/quests"
          name="type"
          label="Type"
          searchParams={sp}
          options={[{ label: "Any" }, { value: "daily", label: "Daily" }, { value: "main", label: "Main" }, { value: "hidden", label: "Hidden" }]}
        />
      </div>

      {status === "active" && !type && (
        <SystemAlert tone="gate" title="Warning" className="mb-6" role="alert">
          Failing to complete the daily quest applies a <strong>penalty</strong>. Time remaining: <strong className="aw-mono">06:12:44</strong>
        </SystemAlert>
      )}

      {list.length === 0 ? (
        <Panel title="No quests">
          <p className="text-ink-300">No quests match these filters.</p>
        </Panel>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 aw-fx-stagger" key={`${status}-${type}`}>
          {list.map((q) => {
            const done = q.objectives.filter((o) => o.current >= o.target).length;
            return (
              <Panel
                key={q.id}
                title={q.type === "hidden" ? "Hidden quest" : `${q.type} quest`}
                tone={toneFor(q)}
                className={q.type === "hidden" ? "aw-fx-border-run" : undefined}
                actions={
                  q.status === "done" ? <Tag tone="heal">Complete</Tag> : q.status === "failed" ? <Tag tone="gate">Failed</Tag> : q.expires ? <span className="aw-mono text-sm text-ink-300">{q.expires}</span> : null
                }
                footer={
                  q.status === "active" ? (
                    <Button size="sm" tone={toneFor(q)} variant={done === q.objectives.length ? "solid" : "outline"} disabled={done !== q.objectives.length}>
                      Claim reward
                    </Button>
                  ) : undefined
                }
              >
                <h3 className="aw-display mb-3 text-lg">{q.title}</h3>
                <div className="grid">
                  {q.objectives.map((o) => (
                    <QuestItem key={o.label} {...o} />
                  ))}
                </div>
                <div className="mt-4 grid gap-3">
                  <StatBar label="Progress" value={done} max={q.objectives.length} kind={q.status === "failed" ? "hp" : "xp"} criticalAt={0} />
                  <p className="text-sm">
                    <span className="aw-label">Reward </span>
                    <span className={q.status === "failed" ? "text-gate-400" : "text-status-gold"}>{q.reward}</span>
                  </p>
                </div>
              </Panel>
            );
          })}
        </div>
      )}
    </>
  );
}
