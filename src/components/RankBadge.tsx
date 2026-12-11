import type { HTMLAttributes } from "react";
import { cx } from "../lib/cx";
import type { Rank } from "../lib/types";

export interface RankBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  rank: Rank;
  size?: "sm" | "md" | "lg" | "xl";
}

/** Octagonal rank letter, E (common) to S (legendary, pulses). */
export function RankBadge({ rank, size = "md", className, ...rest }: RankBadgeProps) {
  return (
    <span className={cx("aw-rank", className)} data-rank={rank} data-size={size} role="img" aria-label={`Rank ${rank}`} {...rest}>
      {rank}
    </span>
  );
}
