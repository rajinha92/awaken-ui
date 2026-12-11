# Awaken UI

**A dark-fantasy "System HUD" design system, inspired by the System window in *Solo Leveling*** — glowing translucent windows, rank badges, HP/MP/XP gauges, quest logs and a CSS-only motion layer for dashboards that feel like a game interface.

**Light is the hierarchy:** surfaces are `dormant` (hairline), `active` (soft glow) or `focus` (corner brackets, full glow, summon entrance) — and only one window per screen is fully awake. See the [changelog](CHANGELOG.md) for what changed in 0.2.

Tokens · CSS · Tailwind v4 theme · Tailwind v3 preset · React components (server-component safe) · zero-JS effects.

![Status dashboard](docs/screenshots/status.png)

| | |
| --- | --- |
| ![Overview](docs/screenshots/home.png) | ![Gate monitor](docs/screenshots/gates.png) |
| ![Quest log](docs/screenshots/quests.png) | ![Rankings](docs/screenshots/rankings.png) |

---

## Contents

- [Install](#install)
- [Quick start](#quick-start) — [Next.js + Tailwind v4](#nextjs-app-router--tailwind-v4) · [Tailwind v3](#tailwind-v3) · [Plain CSS / any framework](#plain-css--any-framework)
- [Fonts](#fonts)
- [Using the tokens](#using-the-tokens)
- [Components](#components)
- [Motion & effects](#motion--effects)
- [Demo app](#demo-app)
- [What's in the package](#whats-in-the-package)
- [Developing & publishing](#developing--publishing)
- Docs: [Mood & voice](docs/mood-and-voice.md) · [Foundations](docs/foundations.md) · [HUD patterns](docs/hud.md) · [Motion](docs/motion.md)

---

## Install

```bash
npm install awaken-ui
# or: pnpm add awaken-ui · yarn add awaken-ui · bun add awaken-ui
```

React ≥ 18 is a peer dependency (only needed if you use the components; the CSS works anywhere).

## Quick start

### Next.js (App Router) + Tailwind v4

**1. Global CSS** — `app/globals.css`:

```css
@import "tailwindcss";
@import "awaken-ui/styles.css"; /* tokens + HUD + effects */
@import "awaken-ui/theme.css";  /* maps tokens into Tailwind: bg-void-950, text-system-300, shadow-glow-umbra… */
```

**2. Fonts + page chrome** — `app/layout.tsx` (see [Fonts](#fonts) for other options):

```tsx
import "@fontsource/oxanium/700.css";
import "@fontsource/oxanium/800.css";
import "@fontsource/rajdhani/500.css";
import "@fontsource/rajdhani/600.css";
import "@fontsource/rajdhani/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* aw-root = base type & colors, aw-grid-bg = tactical grid background */}
      <body className="aw-root aw-grid-bg">{children}</body>
    </html>
  );
}
```

**3. Use it** — components are plain server components (no `"use client"` needed):

```tsx
import { Button, LogItem, Panel, RankBadge, StatBar, SystemAlert, SystemLog, XpRing } from "awaken-ui";

export default function Page() {
  return (
    <main className="mx-auto grid max-w-3xl gap-6 p-10">
      <SystemAlert title="Notification">A new objective has been received.</SystemAlert>

      {/* The one focus window: brackets, full glow, summon entrance. */}
      <Panel level="focus" title="Status" actions={<RankBadge rank="S" size="sm" />}>
        <div className="flex flex-wrap items-center gap-8">
          <XpRing value={87} progress={0.74} caption="74% to 88" />
          <div className="grid flex-1 gap-4">
            <StatBar label="Health" kind="hp" value={18420} max={21300} />
            <StatBar label="Mana" kind="mp" value={6150} max={9800} />
          </div>
        </div>
      </Panel>

      {/* Everything else stays dormant. */}
      <Panel level="dormant" title="System log">
        <SystemLog>
          <LogItem tone="gold" title="Level up" time="05:12">You reached level 87.</LogItem>
        </SystemLog>
      </Panel>

      <Button variant="solid" tone="gold">Claim reward</Button>
    </main>
  );
}
```

Tailwind utilities you get from `theme.css`:

| Utility | From token |
| --- | --- |
| `bg-void-950` … `bg-void-500`, `text-ink-100/300/500` | `color.void`, `color.ink` |
| `text-system-300`, `bg-system-500/10`, `border-umbra-500` | `color.system`, `color.umbra`, `color.mana`, `color.gate` |
| `text-status-heal`, `text-status-gold`, `bg-rank-s` | `color.status`, `color.rank` |
| `font-display`, `font-ui`, `font-mono` | `font.family` |
| `tracking-hud`, `tracking-wide` | `font.tracking` |
| `shadow-glow-system`, `shadow-glow-umbra`, `shadow-glow-gate`, `shadow-glow-gold` | `glow.*` |
| `text-shadow-glow` | `glow.text` |
| `ease-snap`, `ease-summon`, `ease-dissolve` | `motion.easing` |

### Tailwind v3

```js
// tailwind.config.js
module.exports = {
  presets: [require("awaken-ui/tailwind-preset").default],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
};
```

```css
/* globals.css */
@import "awaken-ui/styles.css";
@tailwind base;
@tailwind components;
@tailwind utilities;
```

The preset adds the same colors (`bg-void-950`, `text-umbra-300`…), `font-display/ui/mono`, `tracking-hud`, `shadow-glow-*`, `ease-snap` and `duration-fast/base/summon/ritual`.

### Plain CSS / any framework

No React, no Tailwind — just classes:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/awaken-ui@0.2.0/dist/fonts.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/awaken-ui@0.2.0/dist/styles.css" />

<body class="aw-root aw-grid-bg">
  <section class="aw-panel aw-fx-summon" data-tone="system" data-level="focus" data-corners="true">
    <header class="aw-panel__header">
      <span class="aw-diamond"></span>
      <h2 class="aw-panel__title">Notification</h2>
    </header>
    <div class="aw-panel__body">
      <p>You have reached level <span class="aw-mono">87</span>.</p>
      <button class="aw-btn" data-variant="solid">Confirm</button>
    </div>
  </section>
</body>
```

Or with a bundler: `import "awaken-ui/styles.css";` (Vue, Svelte, Astro, Remix…).

## Fonts

The system uses three free Google fonts: **Oxanium** (display), **Rajdhani** (UI/body) and **JetBrains Mono** (numbers). The token stacks already name them, so any of these works:

| Option | How |
| --- | --- |
| **Fontsource** (self-hosted, recommended) | `npm i @fontsource/oxanium @fontsource/rajdhani @fontsource/jetbrains-mono` and import the weights (see the layout above). |
| **next/font** | Load with `next/font/google`, then point the tokens at the generated variables:<br>`:root { --aw-font-family-display: var(--font-oxanium); --aw-font-family-ui: var(--font-rajdhani); --aw-font-family-mono: var(--font-jetbrains); }` |
| **Google Fonts CSS** | `import "awaken-ui/fonts.css"` (an `@import` of Google Fonts). |

## Using the tokens

One source of truth: [`tokens/tokens.json`](tokens/tokens.json) (W3C/DTCG format), shipped in the package.

```css
/* CSS variables — every token is --aw-<path> */
.card { background: var(--aw-color-void-800); box-shadow: var(--aw-glow-umbra); transition: transform var(--aw-motion-duration-fast) var(--aw-motion-easing-snap); }
```

```ts
// TypeScript — typed values and var() references
import { tokens, cssVar } from "awaken-ui";

tokens.color.system[500];          // "#2FA8FF"
tokens.motion.duration.summon;     // "520ms"
cssVar["color-rank-s"];            // "var(--aw-color-rank-s)"  ← use in inline styles / charts
```

```js
// Raw JSON (Style Dictionary, Figma Tokens, etc.)
import tokens from "awaken-ui/tokens.json";
```

Re-theme at runtime by overriding variables on any element, e.g. `:root { --aw-color-system-500: #00e0ff; }`.

Full reference: [docs/foundations.md](docs/foundations.md).

## Components

```ts
import {
  Panel, Button, ButtonLink, buttonAttrs, StatBar, RankBadge, SystemAlert, QuestItem, StatRow, Kpi, KpiStrip,
  XpRing, SystemLog, LogItem, Segmented, segmentAttrs, Divider, Tag, Input, Kbd, LevelUp,
  GlitchText, Typewriter, CountUp, Embers, cx,
} from "awaken-ui";
```

| Component | Key props |
| --- | --- |
| `<Panel>` | `title`, `level` (`dormant`·`active`·`focus`), `tone` (`system`·`umbra`·`gate`·`gold`), `actions`, `footer`, `corners`, `summon`, `scanlines`, `flush` |
| `<XpRing>` | `value`, `progress` (0–1), `label`, `caption`, `size`, `segments` |
| `<KpiStrip>` | Wrap `<Kpi>`s in one dormant band |
| `<SystemLog>` / `<LogItem>` | `tone`, `title`, `time`, children = message |
| `<Segmented>` / `segmentAttrs(active)` | Segmented control; spread onto `next/link` items |
| `<Button>` / `<ButtonLink>` | `variant` (`outline`·`solid`·`ghost`), `size` (`sm`·`md`·`lg`), `tone` |
| `buttonAttrs(opts)` | Spread onto any element — `<Link href="/x" {...buttonAttrs({ variant: "solid" })}>` |
| `<StatBar>` | `label`, `value`, `max`, `kind` (`hp`·`mp`·`xp`·`sp`·`umbra`·`heal`), `criticalAt`, `hideValue` |
| `<RankBadge>` | `rank` (`E`…`S`), `size` (`sm`·`md`·`lg`·`xl`) |
| `<SystemAlert>` | `title`, `tone`, `icon`, `animate` — add `role="alert"` for urgent messages |
| `<QuestItem>` | `label`, `current`, `target`, `unit` |
| `<StatRow>` | `label`, `value`, `delta` |
| `<Kpi>` | `label`, `value`, `delta`, `deltaIntent` (`good`·`bad`·`neutral`), `tone`, `countUp` |
| `<Divider>`, `<Tag tone>`, `<Input>`, `<Kbd>` | Primitives |
| `<LevelUp>` | `word`, children = subtitle |
| `<GlitchText text>`, `<Typewriter text>`, `<CountUp to duration>`, `<Embers tone>` | Effects |

Every component is a small stateless function: no hooks, no context, works in React Server Components, forwards native props and `className`. Patterns and rules: [docs/hud.md](docs/hud.md).

### Filters belong in the URL

Dashboards in the demo keep filter state in query params (`/gates?rank=S&status=breaking`) and render filter options as links in a segmented control — no client state:

```tsx
<Segmented aria-label="Filter by rank">
  <Link href="/gates" {...segmentAttrs(!rank)}>Any rank</Link>
  <Link href="/gates?rank=S" {...segmentAttrs(rank === "S")}>S</Link>
</Segmented>
```

See [`demo/app/_components/FilterLinks.tsx`](demo/app/_components/FilterLinks.tsx) for a reusable version.

## Motion & effects

CSS only, opt-in classes, all disabled under `prefers-reduced-motion`.

| Enter / exit | Light & energy | Text | Interaction |
| --- | --- | --- | --- |
| `aw-fx-summon` (signature) | `aw-fx-scan` | `aw-fx-glitch` | `aw-fx-hover` |
| `aw-fx-dismiss` | `aw-fx-aura` | `aw-fx-type` | `aw-fx-shake` |
| `aw-fx-notify` | `aw-fx-border-run` | `aw-fx-count` | `aw-fx-flash` |
| `aw-fx-rise`, `aw-fx-dissolve` | `aw-fx-breathe` | `aw-fx-holo` | button / input / row transitions |
| `aw-fx-stagger` | `aw-fx-embers`, `aw-pulse` | `aw-flicker`, `aw-levelup` | View Transitions between pages |

```tsx
<Panel title="Status" summon />                       {/* window unfolds from a line of light */}
<ul className="aw-fx-stagger">…</ul>                  {/* children rise 60ms apart */}
<div className="aw-fx-aura" data-tone="umbra">…</div>  {/* rotating aura */}
<Kpi label="Gates cleared" value={1284} countUp />     {/* counts up, CSS only */}
```

Details, tokens and guidance: [docs/motion.md](docs/motion.md).

## Demo app

`demo/` is a Next.js 16 + Tailwind v4 app built only from this package:

| Route | What it shows |
| --- | --- |
| `/` | Overview, hero, component sampler |
| `/status` | Player dashboard: XP ring, vitals and attributes in one focus window; KPI strip; weekly XP chart; system log |
| `/quests` | Quest log: the most urgent quest awake, the rest dormant; `?status=` and `?type=` filters |
| `/gates` | Ops dashboard: focus window for the most critical gate, sortable table with inline gauges, `?rank=` / `?status=` filters |
| `/rankings` | Leaderboard table with search (`?q=`), rank filter and sort, distribution |
| `/foundations` | Every token rendered |
| `/motion` | Every effect, with a stateless **Replay** (`?replay=n`) |

```bash
git clone https://github.com/rajinha92/awaken-ui.git
cd awaken-ui
npm install
npm run demo          # builds the library, then starts the demo on http://localhost:3000
```

To deploy it on Vercel, import the repo and set **Root Directory** to `demo`; [`demo/vercel.json`](demo/vercel.json) installs from the workspace root and builds the library before the app.

## What's in the package

| Import | File |
| --- | --- |
| `awaken-ui` | React components, `tokens`, `cssVar`, types |
| `awaken-ui/styles.css` | tokens + HUD + effects (everything except fonts and Tailwind theme) |
| `awaken-ui/tokens.css` · `hud.css` · `effects.css` | The three layers separately |
| `awaken-ui/theme.css` | Tailwind v4 `@theme inline` mapping |
| `awaken-ui/tailwind-preset` | Tailwind v3 preset |
| `awaken-ui/fonts.css` | Google Fonts `@import` |
| `awaken-ui/tokens.json` | Source tokens (DTCG) |

## Developing & publishing

```bash
npm install
npm run tokens      # tokens.json → tokens.css, theme.css, tailwind-preset.ts, tokens.ts
npm run build       # tokens + tsup (ESM/CJS/d.ts) + CSS bundle into dist/
npm run typecheck
npm run contrast    # WCAG AA check of every text/background token pair
npm run demo        # run the demo app
```

Edit **only** `tokens/tokens.json` for token changes; generated files say so in their first line.

### Publishing to npm

**Automatic (recommended):** the repo includes [`.github/workflows/publish.yml`](.github/workflows/publish.yml). One-time setup: create an npm *Automation* token (npmjs.com → Access Tokens) and add it to the repo as the secret `NPM_TOKEN`. Then:

```bash
npm version patch          # or minor / major — bumps package.json and creates a git tag
git push --follow-tags     # the workflow builds, typechecks and publishes with provenance
```

**Manual:**

```bash
npm login
npm publish                # prepublishOnly runs build + typecheck first
```

## License & credits

MIT © Rafael Farias.

**Inspiration:** Awaken UI is a fan-made design system inspired by the look and feel of the System interface in *Solo Leveling*, the web novel by Chugong and its webtoon and anime adaptations: cold blue status windows, rank letters from E to S, quests and gauges. It is an original interpretation — it contains no artwork, logos, characters, names or text from the series, and it is not affiliated with or endorsed by the creators, publishers or studios behind it.

Fonts (Oxanium, Rajdhani, JetBrains Mono) are under the SIL Open Font License.
