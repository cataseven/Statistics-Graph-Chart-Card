import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

// Load the distributed card without registering browser elements.
const source = readFileSync(new URL("../statistics-graph-chart-card.js", import.meta.url), "utf8");
const processor = runInNewContext(source.replaceAll("import.meta.url", "undefined") + "\nDataProcessor", {
  window: {}, HTMLElement: class {}, customElements: { get() {}, define() {} },
});
const hour = 3600000;
const weighted = "time_weighted_avg";
const values = (rows) => Array.from(rows, (p) => p.v);
const calendar = (points, end, opts = {}) => processor.calendarGroup(
  points, "hour", weighted, end, "UTC", false, 1, { startMs: 0, nowMs: end, ...opts },
);

test("irregular state changes use elapsed time in both grouping modes", () => {
  const points = [{ t: 0, v: 1 }, { t: hour * 0.75, v: 3 }];
  assert.equal(processor.calendarGroup(points, "hour", "avg", hour, "UTC")[0].v, 2);
  assert.deepEqual(values(calendar(points, 2 * hour)), [1.5, 3]);
  assert.deepEqual(values(processor.groupPoints(points, hour, 0, 2 * hour, weighted)), [1.5, 3]);
});

test("clip the leading state and the live trailing bucket, ignoring zero-duration samples", () => {
  const points = [{ t: -hour, v: 2 }, { t: hour / 2, v: 99 }, { t: hour / 2, v: 4 }];
  const opts = { startMs: hour / 4, nowMs: hour * 0.75 };
  assert.deepEqual(values(calendar(points, hour, opts)), [3]);
  assert.deepEqual(values(processor.groupPoints(points, hour, opts.startMs, hour, weighted, false, opts)), [3]);
});

test("no backfill, unknown time is excluded, and zero is a valid state", () => {
  const points = [{ t: hour, v: 0 }, { t: 1.25 * hour, v: null }, { t: 1.75 * hour, v: 4 },
    { t: 2 * hour, v: null }, { t: 3 * hour, v: 1 }];
  assert.deepEqual(values(calendar(points, 4 * hour)), [null, 2, null, 1]);
  assert.deepEqual(values(processor.groupPoints(points, hour, 0, 4 * hour, weighted)), [null, 2, null, 1]);
});

test("honor state expiry and split repeated local hours on the DST transition", () => {
  assert.deepEqual(values(calendar([{ t: 0, v: 1 }], 2 * hour, { carryForwardMs: hour })), [1, null]);
  const start = Date.parse("2026-10-25T00:00:00Z");
  const points = [{ t: start, v: 1 }, { t: start + hour, v: 2 }];
  const end = start + 2 * hour;
  assert.deepEqual(values(processor.calendarGroup(points, "hour", weighted, end, "Europe/Rome",
    false, 1, { startMs: start, nowMs: end })), [1, 2]);
  assert.equal(processor.pickStatField({ mean: 17, state: 5 }, weighted), 17);
});
