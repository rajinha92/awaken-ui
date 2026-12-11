/** Seven-day bar chart. Only the best day is lit; the rest stay dormant. */
export function WeekBars({ data }: { data: { label: string; value: number }[] }) {
  const top = Math.max(...data.map((d) => d.value));
  return (
    <div className="grid gap-2">
      <div
        role="img"
        aria-label={data.map((d) => `${d.label} ${d.value.toLocaleString()}`).join(", ")}
        className="grid h-44 grid-cols-7 items-end gap-2.5 border-b border-void-500"
      >
        {data.map((d) => (
          <div
            key={d.label}
            title={d.value.toLocaleString()}
            className={d.value === top ? "bg-linear-to-b from-system-300 to-system-500 shadow-glow-system" : "bg-[#1A3A66]"}
            style={{ height: `${(d.value / top) * 100}%` }}
          />
        ))}
      </div>
      <div className="grid grid-cols-7 gap-2.5 text-center text-sm text-ink-300">
        {data.map((d) => (
          <span key={d.label} className={d.value === top ? "font-bold text-system-300" : undefined}>
            {d.label}
          </span>
        ))}
      </div>
    </div>
  );
}
