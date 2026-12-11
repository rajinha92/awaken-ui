#!/usr/bin/env node
// WCAG contrast check for the text/background pairs the system actually uses.
import { readFileSync } from "node:fs";
const t = JSON.parse(readFileSync(new URL("../tokens/tokens.json", import.meta.url), "utf8")).color;
const hex = (h) => h.replace("#", "").match(/../g).map((x) => parseInt(x, 16) / 255);
const lum = (h) => {
  const [r, g, b] = hex(h).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const bgs = { "void-950": t.void["950"].$value, "void-800": t.void["800"].$value, "void-700": t.void["700"].$value };
const fgs = {
  "ink-100": t.ink["100"].$value, "ink-300": t.ink["300"].$value, "ink-500": t.ink["500"].$value,
  "system-300": t.system["300"].$value, "system-400": t.system["400"].$value, "system-500": t.system["500"].$value,
  "shadow-300": t.shadow["300"].$value, "shadow-400": t.shadow["400"].$value, "gate-400": t.gate["400"].$value,
  "heal": t.status.heal.$value, "warn": t.status.warn.$value, "gold": t.status.gold.$value,
  ...Object.fromEntries(Object.entries(t.rank).map(([k, v]) => [`rank-${k}`, v.$value])),
};
let fail = 0;
for (const [bn, bv] of Object.entries(bgs)) for (const [fn, fv] of Object.entries(fgs)) {
  const r = ratio(fv, bv); const ok = r >= 4.5;
  if (!ok) fail++;
  console.log(`${ok ? "✓" : "✗"} ${fn.padEnd(11)} on ${bn}  ${r.toFixed(2)}:1`);
}
console.log(fail ? `\n${fail} pair(s) below 4.5:1` : "\nAll text pairs pass AA (4.5:1).");
process.exit(fail ? 1 : 0);
