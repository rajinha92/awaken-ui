import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cx } from "../lib/cx";
import type { BarKind } from "../lib/types";

export interface StatBarProps extends HTMLAttributes<HTMLDivElement> {
  label: ReactNode;
  value: number;
  max: number;
  kind?: BarKind;
  /** Pulse when value/max falls at or below this ratio. Default 0.2. Set 0 to disable. */
  criticalAt?: number;
  /** Hide the "value / max" readout. */
  hideValue?: boolean;
}

/** HP / MP / XP gauge with tick marks and a moving sheen. */
export function StatBar({ label, value, max, kind = "sp", criticalAt = 0.2, hideValue, className, style, ...rest }: StatBarProps) {
  const ratio = max > 0 ? Math.min(Math.max(value / max, 0), 1) : 0;
  return (
    <div
      className={cx("aw-statbar", className)}
      data-kind={kind}
      data-critical={criticalAt > 0 && ratio <= criticalAt}
      style={{ "--aw-pct": `${ratio * 100}%`, ...style } as CSSProperties}
      {...rest}
    >
      <div className="aw-statbar__meta">
        <span className="aw-label">{label}</span>
        {!hideValue && (
          <span className="aw-statbar__value">
            {value.toLocaleString()} / {max.toLocaleString()}
          </span>
        )}
      </div>
      <div className="aw-statbar__track" role="meter" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-label={typeof label === "string" ? label : undefined}>
        <div className="aw-statbar__fill" />
      </div>
    </div>
  );
}
