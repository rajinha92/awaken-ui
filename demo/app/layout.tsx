import type { Metadata } from "next";
// Self-hosted fonts via Fontsource (works offline, no Google request at runtime).
import "@fontsource/oxanium/500.css";
import "@fontsource/oxanium/700.css";
import "@fontsource/oxanium/800.css";
import "@fontsource/rajdhani/500.css";
import "@fontsource/rajdhani/600.css";
import "@fontsource/rajdhani/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import { Nav } from "./_components/Nav";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Awaken UI — System HUD design system", template: "%s · Awaken UI" },
  description: "Dashboards and pages built with the Awaken UI design system.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="aw-root aw-grid-bg">
        <div className="flex min-h-dvh flex-col lg:flex-row">
          <Nav />
          <main className="flex-1 px-5 py-8 lg:px-10 lg:py-10">
            <div className="mx-auto max-w-7xl">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}
