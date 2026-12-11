import Link from "next/link";
import { Divider, Kbd } from "awaken-ui";
import { NavLink } from "./NavLink";

const links = [
  { href: "/", label: "Overview" },
  { href: "/status", label: "Status" },
  { href: "/quests", label: "Quest log" },
  { href: "/gates", label: "Gate monitor" },
  { href: "/rankings", label: "Rankings" },
  { href: "/foundations", label: "Foundations" },
  { href: "/motion", label: "Motion & FX" },
];

/** Sidebar on desktop, top bar on mobile. */
export function Nav() {
  return (
    <aside className="border-b border-void-500/60 bg-void-900/80 backdrop-blur lg:sticky lg:top-0 lg:h-dvh lg:w-64 lg:border-r lg:border-b-0">
      <div className="flex items-center gap-3 px-5 py-5">
        <span className="aw-diamond" aria-hidden="true" />
        <Link href="/" className="aw-display text-sm text-system-300 no-underline">
          Awaken<span className="text-ink-500">/</span>UI
        </Link>
      </div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:pb-0" aria-label="Demo pages">
        {links.map((l) => (
          <NavLink key={l.href} href={l.href}>
            {l.label}
          </NavLink>
        ))}
      </nav>
      <div className="hidden px-5 lg:block">
        <Divider>v0.1</Divider>
        <p className="aw-muted text-sm">
          Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> nowhere — it&apos;s a demo.
        </p>
      </div>
    </aside>
  );
}
