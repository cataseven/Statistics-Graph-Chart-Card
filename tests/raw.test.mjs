import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../statistics-graph-chart-card.js", import.meta.url), "utf8");
const Card = runInNewContext(source.replaceAll("import.meta.url", "undefined") + "\nStatisticsGraphChartCard", {
  window: {}, HTMLElement: class {}, customElements: { get() {}, define() {} },
});

test("raw timeline skips thinning regardless of width and returns to normal for Hour", () => {
  const card = Object.create(Card.prototype);
  card._config = { chart_mode: "timeline", group_by: "hour" };
  card._entities = [{ graph_type: "line" }];
  card._baseQuery = { gby: "hour", autoScale: true };
  card.offsetWidth = 250;
  card._overrideGroupBy = "raw";
  card._applyQueryOverrides(card._config);
  assert.equal(card._config.group_by, "raw");
  assert.equal(card._config.auto_scale_points, false);
  assert.equal(card._thinAt(), Infinity);
  card._overrideGroupBy = null;
  card._applyQueryOverrides(card._config);
  assert.equal(card._thinAt(), 500);
  assert.equal(card._config.auto_scale_points, true);
});

test("raw Recorder lines hold the last known state only for display", () => {
  const card = Object.create(Card.prototype);
  card._config = { chart_mode: "timeline", group_by: "raw" };
  card._hass = { config: { time_zone: "UTC" } };
  const hour = 3600000;
  card._nowStampMs = 30 * hour;
  const rows = [{ t: 16 * hour, v: 7 }, { t: 17 * hour, v: 6 }];
  const plot = (data = rows, options = {}) => card._bucketSeries(data,
    { entity: "sensor.outdoor", graph_type: "line", ...options }, false, 0, 24 * hour, 0);
  assert.equal(plot().tailToMs, 24 * hour);
  assert.equal(plot().points.length, 2);
  assert.equal(plot([...rows, { t: 18 * hour, v: null }]).tailToMs, null);
  assert.equal(plot(rows, { carry_forward_ms: hour }).tailToMs, 18 * hour);
  card._nowStampMs = 20 * hour;
  assert.equal(plot().tailToMs, 20 * hour);
});

test("live raw readings retain unavailable states and zeroes", () => {
  const id = "sensor.outdoor";
  const card = Object.assign(Object.create(Card.prototype), {
    _config: { chart_mode: "timeline", group_by: "raw" },
    _entities: [{ entity: id, graph_type: "line" }],
    _prevStamps: {},
    _liveBuffer: {},
    _scheduleLiveFlush() {},
  });
  for (const [i, state] of ["6", "unavailable", "0"].entries()) {
    const last_changed = new Date((i + 1) * 1000).toISOString();
    card._processHassChanges({ states: { [id]: { state, last_changed, attributes: {} } } });
  }
  assert.deepEqual(Array.from(card._liveBuffer[id], (p) => p.v), [6, null, 0]);
});
