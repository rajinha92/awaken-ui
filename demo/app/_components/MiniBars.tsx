/** Tiny CSS bar chart. Bars grow in with a stagger. */
export function MiniBars({ data, max }: { data: { label: string; value: number }[]; max?: number }) {
  const top = max ?? Math.max(...data.map((d) => d.value));
  return (
    <div className="grid h-40 grid-flow-col items-end gap-2 aw-fx-stagger" role="img" aria-label={data.map((d) => `${d.label} ${d.value.toLocaleString()}`).join(", ")}>
      {data.map((d) => (
        <div key={d.label} className="grid h-full grid-rows-[1fr_auto] gap-2">
          <div className="flex items-end">
            <div
              className="w-full bg-linear-to-t from-system-700 to-system-400 shadow-glow-system transition-[height] duration-300 ease-snap"
              style={{ height: `${(d.value / top) * 100}%` }}
              title={d.value.toLocaleString()}
            />
          </div>
          <span className="aw-label text-center text-xs">{d.label}</span>
        </div>
      ))}
    </div>
  );
}
