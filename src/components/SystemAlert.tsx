import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../lib/cx";
import type { Tone } from "../lib/types";

export interface SystemAlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title?: ReactNode;
  tone?: Tone;
  /** Glyph inside the square. Default "!". */
  icon?: ReactNode;
  /** Slide in from the right on mount. Default true. */
  animate?: boolean;
}

/** Bracketed System notification. Use role="alert" for urgent messages. */
export function SystemAlert({ title = "Notification", tone = "system", icon = "!", animate = true, className, children, ...rest }: SystemAlertProps) {
  return (
    <div data-tone={tone} role="status" className={cx("aw-alert", animate && "aw-fx-notify", className)} {...rest}>
      <span className="aw-alert__icon" aria-hidden="true">{icon}</span>
      <div>
        <p className="aw-alert__title">[{title}]</p>
        {children && <div className="aw-alert__body">{children}</div>}
      </div>
    </div>
  );
}
