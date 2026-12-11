import type { ReactNode } from "react";

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4 aw-fx-rise">
      <div>
        <p className="aw-label text-system-400">[{eyebrow}]</p>
        <h1 className="aw-display mt-1 text-3xl text-ink-100 sm:text-4xl">{title}</h1>
      </div>
      {children}
    </header>
  );
}
