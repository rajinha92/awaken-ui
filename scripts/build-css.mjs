#!/usr/bin/env node
// Copies each stylesheet to dist/ and inlines src/styles/index.css into dist/styles.css.
import { copyFileSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = resolve(root, "src/styles");
const dist = resolve(root, "dist");
mkdirSync(dist, { recursive: true });

for (const f of ["tokens.css", "hud.css", "effects.css", "theme.css", "fonts.css"]) copyFileSync(resolve(src, f), resolve(dist, f));

const bundle = readFileSync(resolve(src, "index.css"), "utf8").replace(/@import\s+"\.\/([\w.-]+)";/g, (_, f) =>
  `/* ── ${f} ── */\n` + readFileSync(resolve(src, f), "utf8"),
);
writeFileSync(resolve(dist, "styles.css"), bundle);
console.log("✓ dist/styles.css + individual stylesheets");
