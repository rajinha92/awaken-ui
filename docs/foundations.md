# Foundations

All values live in [`tokens/tokens.json`](../tokens/tokens.json) (W3C design-token format). `npm run tokens` turns them into CSS variables (`--aw-*`), a Tailwind v4 theme, a Tailwind v3 preset and a typed `tokens` object. The demo's **Foundations** page renders every token.

## Color

Dark-only by design: the HUD is light on darkness. All text pairs below pass WCAG AA (4.5:1) on `void-950`, `void-800` and `void-700` — run `npm run contrast` to check.

### Surfaces — `void`
| Token | Hex | Use |
| --- | --- | --- |
| `void-950` | `#03050A` | Page background |
| `void-900` | `#070B14` | App shell, sidebars |
| `void-800` | `#0B1220` | Panel fill (≈84% opacity over the grid) |
| `void-700` | `#111A2E` | Inputs, raised rows |
| `void-600` | `#1A2640` | Dividers, gauge tracks |
| `void-500` | `#2A3A5C` | Resting borders |

### Text — `ink`
| Token | Hex | Use |
| --- | --- | --- |
| `ink-100` | `#E8F1FF` | Primary text (cold white, never `#FFF`) |
| `ink-300` | `#A9BBD9` | Secondary text, labels |
| `ink-500` | `#7C8DB0` | Muted text, placeholders |

### Voices
| Group | Key shade | Role |
| --- | --- | --- |
| `system` 200–900 | `500 #2FA8FF` | The interface. Borders, primary actions, focus (`400`), headings in windows (`300`). |
| `mana` 400/600 | `400 #4FF0FF` | MP, cooldowns, magic resources. |
| `umbra` 300–900 | `500 #8A4DFF` | Rare dark power: summons, premium, hidden content. |
| `gate` 400–900 | `500 #FF3355` | Danger, destructive actions, HP, breaking states. Text uses `400`. |
| `status.heal` | `#3DFFA2` | Success, complete, positive deltas. |
| `status.warn` | `#FFB020` | Warnings, timers running out, in-progress. |
| `status.gold` | `#FFD15C` | Rewards, level-up, legendary. |

### Rank ladder
`E #8C96A8` → `D #5FD38A` → `C #4FA8FF` → `B #A77BFF` → `A #FF8A3D` → `S #FFD15C`.
Grey → green → blue → violet → orange → gold, so ranks differ in lightness *and* hue. Always pair with the letter (`<RankBadge>`), never color alone.

### Tones
Components take a `tone`: `system` (default), `umbra`, `gate`, `gold`. A tone sets `--aw-tone`, `--aw-tone-hi`, `--aw-tone-lo`, `--aw-tone-fill`, `--aw-tone-rgb` and `--aw-tone-glow` on the element, so anything inside can match it. Put `data-tone="…"` on any element to use the same variables yourself.

## Typography

| Family | Token | Use |
| --- | --- | --- |
| **Oxanium** 500–800 | `font-family-display` | Window titles, page titles, big numbers. Uppercase, tracked `0.18em`. |
| **Rajdhani** 500–700 | `font-family-ui` | Body, labels, buttons. Never below 500 weight — it is thin. |
| **JetBrains Mono** 400–700 | `font-family-mono` | Stats, timers, IDs, logs. Tabular numbers. |

Scale (rem): `xs .75` · `sm .875` · `md 1.0625` (body, 17px) · `lg 1.25` · `xl 1.625` · `2xl 2.25` · `3xl 3.25` · `4xl 4.5`.
Tracking: `tight -0.01em` · `normal 0.01em` · `hud 0.18em` (labels, titles) · `wide 0.32em` (ritual words).

Helpers: `.aw-display`, `.aw-label`, `.aw-mono`, `.aw-glow-text`, `.aw-muted`.

## Space & shape

- Spacing: 4px base — `space-1` 0.25rem … `space-16` 4rem. It matches Tailwind's default scale, so `p-4` = `space-4`.
- Radius: **windows are hard-edged (`none`)**. `xs` 2px for chips and inputs, `sm` 4px, `pill` only for gauges.
- Corners are **chamfered** (cut at 45°) on buttons, gauges and badges via `clip-path`, and **bracketed** on panels.

## Elevation = glow

There are no drop shadows. Importance is light:

| Token | Use |
| --- | --- |
| `glow-system` | Default window |
| `glow-umbra` | Umbra window, avatars |
| `glow-gate` | Danger window, breaking states |
| `glow-gold` | Reward / ritual window |
| `glow-text` | Glowing headings (`.aw-glow-text`) |

Each glow = 1px hairline + near halo + far halo + faint inner light.

## Backgrounds

- `.aw-grid-bg` — 32px tactical grid at 4.5% opacity, a blue bloom from the top and a violet one from the bottom-right.
- `.aw-scanlines` — 1px/3px CRT lines in screen blend. Use on one or two windows per screen, not everywhere.
