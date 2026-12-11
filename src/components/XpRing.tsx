import { useId, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../lib/cx";

export interface XpRingProps extends HTMLAttributes<HTMLDivElement> {
  /** The big number in the middle, usually the level. */
  value: ReactNode;
  /** Progress from 0 to 1 (e.g. XP toward the next level). */
  progress: number;
  /** Small text above the number. Default "Level". */
  label?: ReactNode;
  /** Small mono text under the number, e.g. "74% to 88". */
  caption?: ReactNode;
  /** Diameter in px. Default 232. */
  size?: number;
  /** Number of segments around the ring. Default 40. */
  segments?: number;
  /** Accessible description, e.g. "Level 87, 74 percent to level 88". */
  "aria-label"?: string;
}

/** Segmented progress ring around a big numeral — the status core. */
export function XpRing({
  value,
  progress,
  label = "Level",
  caption,
  size = 232,
  segments = 40,
  className,
  style,
  "aria-label": ariaLabel,
  ...rest
}: XpRingProps) {
  const r = 96;
  const c = 2 * Math.PI * r;
  const seg = c / segments;
  const dash = `${(seg * 0.74).toFixed(2)} ${(seg * 0.26).toFixed(2)}`;
  const p = Math.min(Math.max(progress, 0), 1);
  // useId keeps SVG ids unique and stable across server and client renders.
  const id = `aw-ring-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <div
      className={cx("aw-ring", className)}
      role="img"
      aria-label={ariaLabel ?? `${typeof label === "string" ? label : ""} ${typeof value === "string" || typeof value === "number" ? value : ""}, ${Math.round(p * 100)}%`.trim()}
      style={{ "--aw-ring-size": `${size}px`, ...style } as CSSProperties}
      {...rest}
    >
      <svg viewBox="0 0 232 232" aria-hidden="true">
        <defs>
          <mask id={`${id}-m`} maskUnits="userSpaceOnUse">
            <circle cx="116" cy="116" r={r} fill="none" stroke="#fff" strokeWidth="16" strokeDasharray={`${(c * p).toFixed(2)} ${c.toFixed(2)}`} transform="rotate(-90 116 116)" />
          </mask>
          <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--aw-color-system-200)" />
            <stop offset="1" stopColor="var(--aw-color-system-500)" />
          </linearGradient>
        </defs>
        <circle className="aw-ring__track" cx="116" cy="116" r={r} fill="none" strokeWidth="10" strokeDasharray={dash} transform="rotate(-90 116 116)" />
        <circle className="aw-ring__fill" cx="116" cy="116" r={r} fill="none" stroke={`url(#${id}-g)`} strokeWidth="10" strokeDasharray={dash} transform="rotate(-90 116 116)" mask={`url(#${id}-m)`} />
        <circle className="aw-ring__inner" cx="116" cy="116" r="80" fill="none" strokeWidth="1" />
      </svg>
      <div className="aw-ring__center" aria-hidden="true">
        {label && <span className="aw-ring__label">{label}</span>}
        <span className="aw-ring__value">{value}</span>
        {caption && <span className="aw-ring__caption">{caption}</span>}
      </div>
    </div>
  );
}
