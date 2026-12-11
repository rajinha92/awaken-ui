# Motion, transitions & effects

Motion is how the System *materializes*. It should feel mechanical and deliberate: fast in, hard stop. All effects are pure CSS (`effects.css` + `hud.css`) — zero runtime JS — and every one of them is switched off under `prefers-reduced-motion: reduce` while keeping its final state.

See them all, with a **Replay** button, on the demo's `/motion` page.

## Tokens

| Duration | Value | Use |
| --- | --- | --- |
| `blink` | 90ms | Flicker frames |
| `fast` | 160ms | Hover, press, focus |
| `base` | 280ms | Toasts, gauges, content rises |
| `summon` | 520ms | Windows opening |
| `ritual` | 1200ms | Level-up, rank-up, flash |

| Easing | Curve | Use |
| --- | --- | --- |
| `snap` | `cubic-bezier(.2,.9,.1,1)` | Default for UI |
| `summon` | `cubic-bezier(.16,1,.3,1)` | Windows unfolding |
| `dissolve` | `cubic-bezier(.7,0,.84,0)` | Exits |

CSS: `var(--aw-motion-duration-base)`, `var(--aw-motion-easing-snap)`. Tailwind v4: `ease-snap`, `ease-summon`, `ease-dissolve`.

## Enter / exit

| Class | React | Effect |
| --- | --- | --- |
| `.aw-fx-summon` | `<Panel level="focus">` (default) or `<Panel summon>` | **Signature entrance**: a line of light stretches, then the window unfolds vertically with a bright flash. |
| `.aw-fx-dismiss` | — | Reverse: collapses into a line and burns out. |
| `.aw-fx-notify` | `<SystemAlert>` (default) | Slides in from the right while a clip reveals it. |
| `.aw-fx-rise` | — | 12px rise + fade for content blocks. |
| `.aw-fx-dissolve` | — | Blurs and brightens away (deleting, consuming). |
| `.aw-fx-stagger` | — | Children rise one after another, 60ms apart (lists, grids, table rows). |
| `.aw-materialize` | — | Older, softer version of summon. |

Delay anything with `style={{ "--aw-delay": "200ms" }}` or `animationDelay`.

**Replay without state:** give the animated subtree a React `key` that changes (the demo uses `?replay=n` in the URL, and filter pages key their grids by the current filters, so results re-stagger on every filter change).

## Light & energy

| Class | React | Effect |
| --- | --- | --- |
| `.aw-fx-scan` | — | A bright line sweeps down every 4.5s — "analyzing", breaking gates. |
| `.aw-fx-aura` | — | Rotating blurred conic aura behind avatars / S-rank (uses `@property` angle). Tone via `data-tone`. |
| `.aw-fx-border-run` | — | A light travels around the border — hidden or special items. |
| `.aw-fx-breathe` | — | Slow glow in/out — something waiting on the user (unclaimed reward). |
| `.aw-fx-embers` | `<Embers tone>` | Motes rising from the bottom of a positioned box. |
| `.aw-pulse` | `<RankBadge rank="S">`, critical `<StatBar>` | Brightness pulse. |
| `.aw-statbar__fill::after` | `<StatBar>` | Sheen sweeping across gauges; width transitions on value change. |

## Text

| Class | React | Effect |
| --- | --- | --- |
| `.aw-fx-glitch` | `<GlitchText text>` | Cyan/red RGB-split slices every 3s. |
| `.aw-fx-type` | `<Typewriter text>` | Types one line (40ms/char) with a blinking caret. |
| `.aw-fx-count` | `<CountUp to>` / `<Kpi countUp>` | Integer counts up from 0 (CSS `@property` + counter). No thousands separators. |
| `.aw-fx-holo` | — | Moving holographic gradient fill — legendary drops only. |
| `.aw-flicker` | — | Two quick flickers — a signal coming back. |
| `.aw-levelup__word` | `<LevelUp>` | Gold word rises out of blur with collapsing letter-spacing. |

## Interaction

| Class | Effect |
| --- | --- |
| `.aw-btn` | Hover: fill brightens + outer glow; active: 1px press; focus-visible ring. |
| `.aw-fx-hover` | Cards lift 2px and glow on hover. |
| `.aw-fx-shake` | 380ms shake — denied / invalid. Re-mount (change `key`) to replay. |
| `.aw-fx-flash` | Fixed full-screen radial flash for big events. |
| `.aw-input:focus` | Blue ring + glow. |
| `.aw-table tr:hover` | Faint blue row wash. |

## Page transitions

`effects.css` includes `@view-transition { navigation: auto; }`: in browsers with cross-document View Transitions, the old page dissolves and the new one rises. For same-document transitions call `document.startViewTransition()`; in Next.js App Router enable `experimental.viewTransition` and use React's `<ViewTransition>`.

## Guidance

- **One ritual per screen.** Summon the main window; stagger the rest. Don't summon twelve KPI tiles.
- Loops (`scan`, `aura`, `breathe`, `embers`, `glitch`) are for things that are *alive* or *need attention*. At most two looping effects visible at once.
- Never animate layout-critical text the user must read immediately (except `Typewriter` on short system lines).
- Exits are faster than entrances.
