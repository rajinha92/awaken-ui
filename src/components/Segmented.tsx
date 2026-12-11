import type { HTMLAttributes } from "react";
import { cx } from "../lib/cx";

/** Container for a row of filter links / view switches. */
export function Segmented({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div role="group" className={cx("aw-segmented", className)} {...rest} />;
}

/**
 * Attributes for one item — spread onto next/link or <a>:
 * <Link href="?status=open" {...segmentAttrs(status === "open")}>Open</Link>
 */
export function segmentAttrs(active: boolean, className?: string) {
  return {
    className: cx("aw-segmented__item", className),
    "aria-current": active ? ("true" as const) : undefined,
  };
}
