# HUD patterns

## Three levels of light

Light is the hierarchy. A surface earns glow by how much it matters right now.

| Level | Looks like | Use for |
| --- | --- | --- |
| `dormant` | Hairline, no glow, sentence-case heading | Lists, tables, charts, secondary stats: things you glance at |
| `active` (default) | Soft glow, caps title with diamond | What is live or selected |
| `focus` | Corner brackets, full glow, summon entrance | **One per screen**: what needs the user now |

```tsx
<Panel level="focus" title="Status">…</Panel>            {/* the one awake window */}
<Panel level="dormant" title="System log">…</Panel>       {/* everything else */}
```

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
- Brackets (focus only) sit **5px outside** the box. Give focus panels at least 8px of room from overflow-hidden parents.
- KPI rows go in one `<KpiStrip>`, not a grid of separate panels.

## Components

| Component | Class | Notes |
| --- | --- | --- |
| `Panel` | `.aw-panel` | `title`, `level` (`dormant`·`active`·`focus`), `tone`, `actions`, `footer`, `corners`, `summon`, `scanlines`, `flush` |
| `XpRing` | `.aw-ring` | `value`, `progress` (0–1), `label`, `caption`, `size`, `segments` — the status core |
| `KpiStrip` | `.aw-strip` | Dormant band of `Kpi`s with hairline dividers |
| `SystemLog`, `LogItem` | `.aw-log` | `LogItem`: `tone`, `title` (caps), `time`, children = message |
| `Segmented`, `segmentAttrs(active)` | `.aw-segmented` | Filter / view switch; spread `segmentAttrs` onto links |
| `Button`, `ButtonLink`, `buttonAttrs()` | `.aw-btn` | Chamfered. `variant`: `outline` · `solid` · `ghost`; `size`: `sm` · `md` · `lg`; `tone`. `buttonAttrs` styles any element (e.g. `next/link`). |
| `StatBar` | `.aw-statbar` | HP/MP/XP gauge with 10% ticks and a sheen. `kind`: `hp` · `mp` · `xp` · `sp` · `umbra` · `heal`. Pulses at or below `criticalAt` (default 20%). `role="meter"`. |
| `RankBadge` | `.aw-rank` | Octagon E–S, `size` `sm`→`xl`. S pulses. |
| `SystemAlert` | `.aw-alert` | `[TITLE]` + body, glyph square, slides in. Pass `role="alert"` when urgent. |
| `QuestItem` | `.aw-quest` | Checkbox + label + `[current/target unit]`; complete when current ≥ target. |
| `StatRow` | `.aw-stat` | `STR 312 +6` attribute line. |
| `Kpi` | `.aw-kpi` | Big number + delta; `countUp` animates integers; `deltaIntent` (`good`·`bad`·`neutral`) overrides the delta colour. |
| `Divider` | `.aw-divider` | Gradient rule, optional centered label. |
| `Tag` | `.aw-tag` | Uppercase chip; tones include `heal` and `warn`. |
| `Input` | `.aw-input` | Dark field, blue focus glow. |
| `Kbd` | `.aw-kbd` | Key cap. |
| `LevelUp` | `.aw-levelup` | Ritual banner; sizes to its container. |
| — | `.aw-table` | Leaderboards / logs: tracked headers, hover rows, `data-align="end"` for numbers. |

All components are stateless server-safe React (no hooks, no `"use client"`), forward every native prop, and accept `className`.

## Layout rules

1. **One window = one job.** Title it with what it *is* ("Attributes", "Gate G-1187"), not what to do.
2. **One focus window per screen.** Everything else is dormant or active.
3. **Gold means reward.** Level-ups, claimable rewards, point allocation. Not daily quests, not S-rank chrome. Rank colours appear only inside rank badges.
4. **Danger is red and announced**: `tone="gate"` + `role="alert"` + text. Never red without words.
5. **Numbers right-aligned and mono** in tables; value **and** max in gauges.
6. **Grid of windows, 24–28px gaps.** KPIs live in one `KpiStrip`.
7. **Filters live in the URL** (`?status=active&rank=S`), rendered as a `Segmented` control — see the demo's `FilterLinks`.
8. **Caps are the System's voice only**: window titles, alerts, log titles. Labels, buttons, tags and table headers are sentence case.
9. Focus is always visible: 2px `system-400` outline, 3px offset.

## Accessibility

- Text contrast ≥ 4.5:1 for every token pair used for text (`npm run contrast`).
- Gauges expose `role="meter"` with min/max/now; rank badges `role="img"` with "Rank S".
- Status is never color-only: quests show a check mark and the numbers, tags carry words.
- All motion stops under `prefers-reduced-motion: reduce`; end states are preserved.
