import type { HTMLAttributes } from "react";
import { cx } from "../lib/cx";

/** One dormant band of KPIs separated by hairlines. Put <Kpi>s inside. */
export function KpiStrip({ className, ...rest }: HTMLAttributes<HTMLElement>) {
  return <section className={cx("aw-strip", className)} {...rest} />;
}
