import Link from "next/link";
import { NavLink } from "./NavLink";

const links = [
  { href: "/", label: "Overview" },
  { href: "/status", label: "Status" },
  { href: "/quests", label: "Quest log" },
  { href: "/gates", label: "Gate monitor" },
  { href: "/rankings", label: "Rankings" },
  { href: "/foundations", label: "Foundations" },
  { href: "/motion", label: "Motion" },
];

/** Sidebar on desktop, top bar on mobile. */
export function Nav() {
  return (
    <aside className="border-b border-void-600 bg-void-900/80 backdrop-blur lg:sticky lg:top-0 lg:h-dvh lg:w-58 lg:shrink-0 lg:border-r lg:border-b-0">
      <div className="flex items-center gap-3 px-6 pt-7 pb-6">
        <span className="aw-diamond" aria-hidden="true" />
        <Link href="/" className="font-display text-lg font-bold tracking-[0.04em] text-ink-100 no-underline">
          Awaken
        </Link>
      </div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:pb-0" aria-label="Demo pages">
        {links.map((l) => (
          <NavLink key={l.href} href={l.href}>
            {l.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
