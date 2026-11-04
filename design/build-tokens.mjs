// Regenerates ../tokens.css from tokens.json (the Signal design system's tokens).
// Run from the repo root after updating design/tokens.json:  node design/build-tokens.mjs
// Night is the default. Day applies when the visitor's system prefers light, unless they
// picked Night with the switch (html[data-theme]); the switch can also force Day.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const t = JSON.parse(readFileSync(join(here, "tokens.json"), "utf8"));
const themes = t.color.themes.map((th) => th.id);
const [primary] = themes;
const alias = (v) => String(v).replace(/^\{([^}]+)\}$/, "var(--$1)");
const valueFor = (tok, theme) =>
  typeof tok.value === "object" && tok.value !== null ? tok.value[theme] ?? tok.value[primary] : tok.value;

const colorBlock = (theme) =>
  t.color.tokens.map((tok) => `  --${tok.name}: ${alias(valueFor(tok, theme))};`).join("\n");

const rest = [];
rest.push("  /* type families */");
for (const [k, v] of Object.entries(t.type.families)) rest.push(`  --font-${k}: ${v};`);
for (const fam of ["spacing", "radius", "shadow", "size"]) {
  if (!t[fam]) continue;
  rest.push(`  /* ${fam} */`);
  for (const tok of t[fam].tokens) rest.push(`  --${tok.name}: ${tok.value};`);
}

const day = themes.includes("day") ? colorBlock("day") : null;
const css = `/* ${t.name} — generated from design/tokens.json by design/build-tokens.mjs. Do not edit by hand. */
:root {
  color-scheme: dark;
  /* color: ${primary} (default) */
${colorBlock(primary)}
${rest.join("\n")}
}
${day ? `@media (prefers-color-scheme: light) {
  :root:not([data-theme="night"]) {
    color-scheme: light;
${day.replace(/^/gm, "  ")}
  }
}
:root[data-theme="day"] {
  color-scheme: light;
${day}
}
` : ""}`;
writeFileSync(join(here, "..", "tokens.css"), css);
console.log(`tokens.css written (${themes.join(", ")})`);
