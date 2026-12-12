// The ha-* charter: no filled button. A button is outlined on a see-through face; the main action shows by an accent
// outline and icon (a delete by the error colour), never by a filled background (a light tint on hover only).
import assert from "node:assert/strict";
import { test } from "node:test";
import { calendarCardSource as source } from "./source.mjs";

// The card's styles are JS string literals: every CSS rule of the bundle, [selector, declarations].
const CSS = source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/'\s*\+\s*'/g, "").replace(/'\s*\+\s*\/\/[^\n]*\n\s*'/g, "");
const RULES = [...CSS.matchAll(/([^{}`;'"]+)\{([^{}]*)\}/g)].map((m) => [m[1].trim().replace(/\s+/g, " "), m[2]]);
const rule = (sel) => RULES.filter(([s]) => s.split(",").map((x) => x.trim()).includes(sel)).map(([, d]) => d).join(";");
const FILLED = /background(?:-color)?:\s*(?!\s|transparent|none|color-mix\(in srgb, var\([^)]*\)\)?\s*(?:[0-8]|10)%, transparent\))[^;]+/;
const OUTLINE = /border: 1px solid color-mix\(in srgb, var\(--primary-text-color[^)]*\) 18%, transparent\)/;

test("charter: no filled button", () => {
  const buttons = RULES.filter(([s]) => /\.fbtn\b|\.wtoday\b/.test(s) && !/focus/.test(s));
  assert.ok(buttons.length, "button rules found");
  for (const [sel, decl] of buttons) assert.doesNotMatch(decl, FILLED, sel);
  for (const sel of [".pop .fbtn", ".wtoday"]) {
    assert.match(rule(sel), OUTLINE, sel);
  }
  assert.match(rule(".pop .fbtn"), /background: transparent/);
  assert.match(rule(".pop .fbtn"), /border-radius: 18px/);
  assert.match(rule(".pop .fbtn.primary"), /border-color: color-mix\(in srgb, var\(--c\) 60%, transparent\)/);
});
