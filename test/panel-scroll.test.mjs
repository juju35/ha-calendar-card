// The panel's page does not move when it is drawn again on a phone (skipped without Chromium, but not in CI): the folded top bar takes
// the dates' navigation out of the page before it is measured.
// Without the browser's scroll anchoring, which hides the jump in Chromium.
import assert from "node:assert/strict";
import { test } from "node:test";
import { calendarCardSource, calendarPanelSource } from "./source.mjs";

let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {}
const browser = await chromium?.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}).catch((err) => {
  if (process.env.CI) throw err;
  return null;
});
test.after(() => browser?.close());

test("a redraw keeps the scroll of the panel on a phone", { skip: !browser && "no Chromium" }, async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 400 } });
  await page.clock.setFixedTime(Date.parse("2026-10-26T09:40:00Z"));
  await page.setContent('<!doctype html><body style="margin:0"></body>');
  for (const content of [calendarCardSource, calendarPanelSource]) await page.addScriptTag({ content });
  const out = await page.evaluate(async () => {
    const frames = async (n) => {
      while (n--) await new Promise(requestAnimationFrame);
    };
    document.scrollingElement.style.overflowAnchor = "none";
    const el = document.createElement("calendar-agenda-panel");
    el.panel = { config: {} };
    el.hass = {
      states: { "calendar.home": { entity_id: "calendar.home", state: "off", attributes: { friendly_name: "Home" } } },
      entities: {},
      devices: {},
      language: "en",
      locale: { language: "en" },
      themes: {},
      callApi: async () => [],
      callWS: async () => null,
    };
    document.body.append(el);
    await frames(6);
    window.scrollTo(0, 1e6);
    await frames(6);
    window.scrollTo(0, 1e6);
    await frames(2);
    const drawn = el.shadowRoot.querySelector(".panel");
    const state = () => [window.scrollY, document.scrollingElement.scrollHeight, el.hasAttribute("pf-folded"), el.style.minHeight];
    const before = state();
    let draws = 0;
    const page = el._drawPage;
    el._drawPage = function (...args) {
      draws++;
      return page.apply(this, args);
    };
    el._sig = null;
    el._tick = null;
    el._update();
    await frames(6);
    return { draws, kept: drawn.isConnected, before, after: state() };
  });
  assert.ok(out.draws && out.before[0] > 0 && out.before[2], "drawn again, scrolled and folded");
  assert.ok(out.kept, "drawn again in place");
  assert.deepEqual(out.after, out.before);
});
