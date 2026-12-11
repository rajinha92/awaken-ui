# HUD patterns

## Anatomy of a System window (`<Panel>` / `.aw-panel`)

```
 ┌─                                          ─┐   ← corner brackets (::before, tone-hi, glowing)
   ◆ WINDOW TITLE                    [action]     ← header: diamond + display caps + actions
   ──────────── gradient rule ────────────
   body                                           ← 20px padding, ink-100 text
                                   [footer btn]   ← optional footer, right-aligned
 └─                                          ─┘
```

- Fill: `void-800` at 84% + a 7% tone wash from the top, with `backdrop-filter: blur(10px)` so the grid shows through.
- Border: no CSS border — the 1px line is part of `--aw-tone-glow`.
- Brackets sit **5px outside** the box. Give panels at least 8px of room from overflow-hidden parents, or set `corners={false}`.
- Use `corners={false}` for dense grids of small tiles (KPI rows) so brackets don't crowd each other.

## Components

| Component | Class | Notes |
| --- | --- | --- |
| `Panel` | `.aw-panel` | `title`, `tone`, `actions`, `footer`, `corners`, `summon`, `scanlines`, `flush` |
| `Button`, `ButtonLink`, `buttonAttrs()` | `.aw-btn` | Chamfered. `variant`: `outline` · `solid` · `ghost`; `size`: `sm` · `md` · `lg`; `tone`. `buttonAttrs` styles any element (e.g. `next/link`). |
| `StatBar` | `.aw-statbar` | HP/MP/XP gauge with 10% ticks and a sheen. `kind`: `hp` · `mp` · `xp` · `sp` · `umbra` · `heal`. Pulses at or below `criticalAt` (default 20%). `role="meter"`. |
| `RankBadge` | `.aw-rank` | Octagon E–S, `size` `sm`→`xl`. S pulses. |
| `SystemAlert` | `.aw-alert` | `[TITLE]` + body, glyph square, slides in. Pass `role="alert"` when urgent. |
| `QuestItem` | `.aw-quest` | Checkbox + label + `[current/target unit]`; complete when current ≥ target. |
| `StatRow` | `.aw-stat` | `STR 312 +6` attribute line. |
| `Kpi` | `.aw-kpi` | Big number + delta; `countUp` animates integers; `deltaIntent` overrides good/bad color. |
| `Divider` | `.aw-divider` | Gradient rule, optional centered label. |
| `Tag` | `.aw-tag` | Uppercase chip; tones include `heal` and `warn`. |
| `Input` | `.aw-input` | Dark field, blue focus glow. |
| `Kbd` | `.aw-kbd` | Key cap. |
| `LevelUp` | `.aw-levelup` | Ritual banner; sizes to its container. |
| — | `.aw-table` | Leaderboards / logs: tracked headers, hover rows, `data-align="end"` for numbers. |

All components are stateless server-safe React (no hooks, no `"use client"`), forward every native prop, and accept `className`.

## Layout rules

1. **One window = one job.** Title it with what it *is* ("Attributes", "Gate G-1187"), not what to do.
2. **One gold thing per screen.** Gold is reward; if two things are gold, neither is.
3. **Danger is red and announced**: `tone="gate"` + `role="alert"` + text. Never red without words.
4. **Numbers right-aligned and mono** in tables; value **and** max in gauges.
5. **Grid of windows, 24px gaps** (`gap-6`). KPI rows: 16px (`gap-4`) and `corners={false}`.
6. **Filters live in the URL** (`?status=active&rank=S`), rendered as `ghost` buttons with the active one `solid` — see the demo's `FilterLinks`.
7. Focus is always visible: 2px `system-400` outline, 3px offset.

## Accessibility

- Text contrast ≥ 4.5:1 for every token pair used for text (`npm run contrast`).
- Gauges expose `role="meter"` with min/max/now; rank badges `role="img"` with "Rank S".
- Status is never color-only: quests show a check mark and the numbers, tags carry words.
- All motion stops under `prefers-reduced-motion: reduce`; end states are preserved.
