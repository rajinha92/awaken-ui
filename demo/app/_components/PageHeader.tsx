import type { ReactNode } from "react";

/** Page title, one line of context, and actions on the right. */
export function PageHeader({ title, description, children }: { title: ReactNode; description?: ReactNode; children?: ReactNode }) {
  return (
    <header className="mb-7 flex flex-wrap items-end justify-between gap-5">
      <div>
        <h1 className="aw-h1">{title}</h1>
        {description && <p className="mt-1.5 text-ink-300">{description}</p>}
      </div>
      {children}
    </header>
  );
}
