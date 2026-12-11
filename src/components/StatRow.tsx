import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../lib/cx";

export interface StatRowProps extends HTMLAttributes<HTMLDivElement> {
  /** Short attribute code: STR, AGI, VIT… */
  label: ReactNode;
  value: number | string;
  /** Change since last period; sign decides the color. */
  delta?: number;
}

/** Attribute line: label, big mono value, optional +/- delta. */
export function StatRow({ label, value, delta, className, ...rest }: StatRowProps) {
  return (
    <div className={cx("aw-stat", className)} {...rest}>
      <span className="aw-stat__label">{label}</span>
      <span className="aw-stat__value">{value}</span>
      {delta !== undefined && delta !== 0 && (
        <span className="aw-stat__delta" data-negative={delta < 0}>
          {delta > 0 ? "+" : "−"}
          {Math.abs(delta)}
        </span>
      )}
    </div>
  );
}
