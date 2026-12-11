import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cx } from "../lib/cx";
import type { Tone } from "../lib/types";

export interface KpiProps extends HTMLAttributes<HTMLDivElement> {
  label: ReactNode;
  value: number | string;
  /** e.g. "+12.4%". A leading "-" or "−" turns it red. */
  delta?: string;
  tone?: Tone;
  /** Force the delta color ("neutral" = grey). By default a leading "-"/"−" is bad (red), anything else good (green). */
  deltaIntent?: "good" | "bad" | "neutral";
  /** Count up from 0 on mount (integers only, CSS-driven, no thousands separators). */
  countUp?: boolean;
}

/** Big number tile for dashboards. */
export function Kpi({ label, value, delta, deltaIntent, tone = "system", countUp, className, ...rest }: KpiProps) {
  const canCount = countUp && typeof value === "number" && Number.isInteger(value);
  return (
    <div className={cx("aw-kpi", className)} data-tone={tone} {...rest}>
      <span className="aw-label">{label}</span>
      <span className="aw-kpi__value">
        {canCount ? (
          <span className="aw-fx-count" style={{ "--aw-to": value } as CSSProperties} aria-label={String(value)} />
        ) : (
          value
        )}
      </span>
      {delta && (
        <span className="aw-kpi__delta" data-intent={deltaIntent} data-negative={deltaIntent ? deltaIntent === "bad" : /^[-−]/.test(delta)}>
          {delta}
        </span>
      )}
    </div>
  );
}
