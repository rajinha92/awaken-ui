import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../lib/cx";

export interface QuestItemProps extends HTMLAttributes<HTMLDivElement> {
  label: ReactNode;
  current: number;
  target: number;
  /** Suffix after the numbers, e.g. "km". */
  unit?: string;
}

/** One objective row. Complete when current >= target. */
export function QuestItem({ label, current, target, unit, className, ...rest }: QuestItemProps) {
  const done = current >= target;
  return (
    <div className={cx("aw-quest", className)} data-done={done} {...rest}>
      <span className="aw-quest__check" role="img" aria-label={done ? "Complete" : "Incomplete"} />
      <span className="aw-quest__label">{label}</span>
      <span className="aw-quest__progress">
        [{Math.min(current, target)}/{target}{unit ? ` ${unit}` : ""}]
      </span>
    </div>
  );
}
