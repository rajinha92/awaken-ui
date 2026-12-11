import type { CSSProperties, HTMLAttributes } from "react";
import { cx } from "../lib/cx";
import type { Tone } from "../lib/types";

export interface GlitchTextProps extends HTMLAttributes<HTMLSpanElement> {
  text: string;
}

/** RGB-split glitch every few seconds. */
export function GlitchText({ text, className, ...rest }: GlitchTextProps) {
  return (
    <span className={cx("aw-fx-glitch", className)} data-text={text} {...rest}>
      {text}
    </span>
  );
}

export interface TypewriterProps extends HTMLAttributes<HTMLSpanElement> {
  /** One line; typed at 40ms per character. */
  text: string;
}

/** Types one line of System text with a blinking caret. Monospace reads best. */
export function Typewriter({ text, className, style, ...rest }: TypewriterProps) {
  return (
    <span
      className={cx("aw-fx-type", "aw-mono", className)}
      style={{ "--aw-chars": text.length, ...style } as CSSProperties}
      aria-label={text}
      {...rest}
    >
      {text}
    </span>
  );
}

export interface CountUpProps extends HTMLAttributes<HTMLSpanElement> {
  to: number;
  /** Milliseconds. Default 1200. */
  duration?: number;
}

/** CSS-only integer counter from 0 to `to`. */
export function CountUp({ to, duration = 1200, className, style, ...rest }: CountUpProps) {
  return (
    <span
      className={cx("aw-fx-count", className)}
      style={{ "--aw-to": Math.round(to), "--aw-count-duration": `${duration}ms`, ...style } as CSSProperties}
      aria-label={String(to)}
      {...rest}
    />
  );
}

export interface EmbersProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
}

/** Rising motes behind content. Parent must be position: relative. */
export function Embers({ tone = "umbra", className, ...rest }: EmbersProps) {
  return <span data-tone={tone} className={cx("aw-fx-embers", className)} aria-hidden="true" {...rest} />;
}
