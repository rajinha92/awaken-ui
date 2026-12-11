# Changelog

## 0.2.0 — design refresh

A design critique found that every surface glowed the same, so nothing stood out. This release makes light the hierarchy.

### Added
- `Panel` `level` prop: `dormant` (hairline, quiet sentence-case heading), `active` (soft glow, default) and `focus` (corner brackets, full glow, summon entrance). Use one focus window per screen.
- `XpRing`: segmented progress ring around a big numeral (the status core).
- `KpiStrip`: KPIs in one dormant band separated by hairlines.
- `SystemLog` and `LogItem`: System messages as rows with a tone marker, caps title and time.
- `Segmented` and `segmentAttrs()`: segmented control for URL-driven filters.
- `Kpi` `deltaIntent="neutral"`.
- CSS helpers: `.aw-caps` (the System's voice), `.aw-h1`, `.aw-h2`.

### Changed
- Labels, buttons, tags and table headers are sentence case. Caps are reserved for window titles in active and focus panels, alerts and log titles.
- Corner brackets and the summon entrance now default to `focus` panels only. `corners` and `summon` still override.
- Buttons are 44px tall (34px small) for touch targets.
- Table header cells are styled only inside `<thead>`; row headers (`<th scope="row">`) look like cells.
- Demo app rebuilt to the redesign: one focus window per page, dormant tables and lists, gold only for rewards.

### Migration
- Panels that relied on brackets by default: add `level="focus"` (or `corners`).
- Code that relied on uppercase `.aw-label`: use `.aw-caps` for that text.

## 0.1.0

First release.
