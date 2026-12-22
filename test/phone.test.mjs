import assert from "node:assert/strict";
import { test } from "node:test";
import { calendarPanelPhone } from "../src/calendar-panel/phone.js";

test("phones: the header is drawn up to the screen's edges, taller when chosen", () => {
  const set = {};
  const host = (width) => ({ clientWidth: width, parentElement: {}, style: { setProperty: (k, v) => { set[k] = v; } }, toggleAttribute: (k, v) => { set[k] = v; } });
  const before = globalThis.getComputedStyle;
  globalThis.getComputedStyle = () => ({ paddingTop: "47px", paddingRight: "84px", paddingLeft: "0px" });
  try {
    calendarPanelPhone(host(382), "tall");
    assert.deepEqual(set, { "--ph-t": "47px", "--ph-r": "84px", "--ph-l": "0px", "ph-tall": true });
    calendarPanelPhone(host(382), "normal");
    assert.equal(set["ph-tall"], false);
    calendarPanelPhone(host(1200), "tall");
    assert.equal(set["ph-tall"], false);
  } finally {
    globalThis.getComputedStyle = before;
  }
});
