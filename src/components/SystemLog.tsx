import type { HTMLAttributes, LiHTMLAttributes, ReactNode } from "react";
import { cx } from "../lib/cx";
import type { Tone } from "../lib/types";

/** A list of System messages. Put <LogItem>s inside. */
export function SystemLog({ className, ...rest }: HTMLAttributes<HTMLUListElement>) {
  return <ul className={cx("aw-log", className)} {...rest} />;
}

export interface LogItemProps extends Omit<LiHTMLAttributes<HTMLLIElement>, "title"> {
  tone?: Tone;
  /** Short caps label in the tone color, e.g. "Warning". */
  title: ReactNode;
  /** Right-aligned time or age. */
  time?: ReactNode;
}

/** One log line: diamond marker, caps title, message, time. */
export function LogItem({ tone = "system", title, time, className, children, ...rest }: LogItemProps) {
  return (
    <li data-tone={tone} className={cx("aw-log__item", className)} {...rest}>
      <span className="aw-log__mark" aria-hidden="true" />
      <span>
        <span className="aw-log__title aw-caps">{title}</span>
        {children}
      </span>
      {time !== undefined ? <span className="aw-log__time">{time}</span> : <span />}
    </li>
  );
}
