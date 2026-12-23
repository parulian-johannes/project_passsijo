import test from 'node:test';
import assert from 'node:assert/strict';
import { chartLayout, indexAt } from '../src/utils/chart.js';
import { chartPoints } from '../src/utils/market.js';

const AREA = { width: 200, top: 10, bottom: 110, volumeHeight: 40 };
const bar = (day, open, high, low, close, volume) => ({
  sessionDate: `2026-12-0${day}`,
  open: open && `${open}.00`,
  high: high && `${high}.00`,
  low: low && `${low}.00`,
  close: `${close}.00`,
  volume,
});
const POINTS = chartPoints([bar(1, 100, 120, 90, 110, 1000), bar(2, 110, 115, 95, 100, 500)]);

test('candles: the axis covers the highs and lows, up and down are told apart', () => {
  const { items, ticks, slot } = chartLayout(POINTS, { ...AREA, kind: 'candle' });
  assert.equal(slot, 100);
  assert.deepEqual(items.map((item) => item.x), [50, 150]);
  assert.deepEqual(items.map((item) => item.isUp), [true, false]);
  assert.deepEqual([ticks[0].cents, ticks[2].cents], [12000n, 9000n]);
  assert.equal(items[0].highY, 10);
  assert.equal(items[0].lowY, 110);
  assert.ok(items[0].bodyTop < items[0].bodyTop + items[0].bodyHeight);
});

test('line: only closing prices set the axis, its colour follows the first open like the web', () => {
  const layout = chartLayout(POINTS, { ...AREA, kind: 'line' });
  assert.deepEqual([layout.ticks[0].cents, layout.ticks[2].cents], [11000n, 10000n]);
  assert.deepEqual(layout.items.map((item) => item.y), [10, 110]);
  assert.equal(layout.isUp, true, 'last close 100 is not below the first open 100');
});

test('the last price widens the axis and gets its own height', () => {
  const layout = chartLayout(POINTS, { ...AREA, kind: 'line', lastCents: 12000n });
  assert.equal(layout.lastY, 10);
  assert.ok(layout.items[0].y > 10);
  assert.equal(chartLayout(POINTS, { ...AREA, kind: 'line' }).lastY, null);
});

test('volume bars scale to the largest; a day without volume has no bar', () => {
  const heights = (points) => chartLayout(points, { ...AREA, kind: 'candle' }).items.map((item) => item.volumeHeight);
  assert.deepEqual(heights(POINTS), [40, 20]);
  assert.deepEqual(heights(chartPoints([bar(1, 100, 120, 90, 110, 0), bar(2, 110, 115, 95, 100, null)])), [0, 0]);
});

test('one price all along, or a missing open, still gives finite positions', () => {
  const flat = chartPoints([bar(1, null, null, null, 100, 1), bar(2, 100, 100, 100, 100, 1)]);
  for (const kind of ['candle', 'line']) {
    for (const item of chartLayout(flat, { ...AREA, kind }).items) {
      assert.ok(Object.values(item).every((value) => typeof value === 'boolean' || Number.isFinite(value)), kind);
      assert.ok(item.bodyHeight > 0, 'the candle stays visible');
    }
  }
});

test('touching picks the day in that lane, also past the edges', () => {
  assert.deepEqual([-5, 0, 99, 100, 199, 500].map((x) => indexAt(x, 100, 2)), [0, 0, 0, 1, 1, 1]);
  assert.equal(indexAt(10, 0, 2), 0);
});
