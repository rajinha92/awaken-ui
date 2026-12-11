"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "awaken-ui";

export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const active = usePathname() === href;
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cx(
        "flex shrink-0 items-center px-3 py-2.5 font-semibold no-underline transition-colors duration-150",
        active ? "bg-system-500/10 text-ink-100 shadow-[inset_2px_0_0_var(--aw-color-system-400)]" : "text-ink-300 hover:bg-system-500/6 hover:text-ink-100",
      )}
    >
      {children}
    </Link>
  );
}
