import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../lib/cx";
import type { Tone } from "../lib/types";

export interface PanelProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Window title, rendered uppercase with a diamond glyph. */
  title?: ReactNode;
  tone?: Tone;
  /** Right side of the header (tags, buttons, timers). */
  actions?: ReactNode;
  footer?: ReactNode;
  /** Glowing corner brackets. Default true. */
  corners?: boolean;
  /** Play the "summon" entrance once on mount. */
  summon?: boolean;
  /** Add CRT scanlines over the panel. */
  scanlines?: boolean;
  /** Remove body padding (tables, media). */
  flush?: boolean;
}

/** The System window: translucent, glowing, bracketed. */
export function Panel({
  title,
  tone = "system",
  actions,
  footer,
  corners = true,
  summon = false,
  scanlines = false,
  flush = false,
  className,
  children,
  ...rest
}: PanelProps) {
  return (
    <section
      data-tone={tone}
      data-corners={corners}
      className={cx("aw-panel", summon && "aw-fx-summon", scanlines && "aw-scanlines", className)}
      {...rest}
    >
      {(title || actions) && (
        <header className="aw-panel__header">
          <span className="aw-diamond" aria-hidden="true" />
          <h2 className="aw-panel__title">{title}</h2>
          {actions}
        </header>
      )}
      <div className="aw-panel__body" style={flush ? { padding: 0 } : undefined}>
        {children}
      </div>
      {footer && <footer className="aw-panel__footer">{footer}</footer>}
    </section>
  );
}
