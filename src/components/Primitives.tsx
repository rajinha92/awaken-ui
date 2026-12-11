import type { HTMLAttributes, InputHTMLAttributes, ReactNode } from "react";
import { cx } from "../lib/cx";
import type { Tone } from "../lib/types";

/** Gradient rule; optional centered label. */
export function Divider({ children, className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div role="separator" className={cx("aw-divider", "aw-label", className)} {...rest}>
      {children}
    </div>
  );
}

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone | "heal" | "warn";
}

/** Small uppercase chip. */
export function Tag({ tone = "system", className, ...rest }: TagProps) {
  return <span data-tone={tone} className={cx("aw-tag", className)} {...rest} />;
}

/** Dark field with a system-blue focus glow. */
export function Input({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cx("aw-input", className)} {...rest} />;
}

/** Keyboard key. */
export function Kbd({ className, ...rest }: HTMLAttributes<HTMLElement>) {
  return <kbd className={cx("aw-kbd", className)} {...rest} />;
}

export interface LevelUpProps extends HTMLAttributes<HTMLDivElement> {
  /** The big word. Default "Level Up". */
  word?: ReactNode;
  children?: ReactNode;
}

/** Ritual banner: gold display word rising into place. One per screen. */
export function LevelUp({ word = "Level Up", className, children, ...rest }: LevelUpProps) {
  return (
    <div className={cx("aw-levelup", className)} data-tone="gold" role="status" {...rest}>
      <span className="aw-levelup__word">{word}</span>
      {children && <div className="aw-label">{children}</div>}
    </div>
  );
}
