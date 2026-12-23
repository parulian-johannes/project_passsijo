import test from 'node:test';
import assert from 'node:assert/strict';

const { isSlideConfirmed, slideOffset } = await import('../src/utils/slide.js');
const { parseId } = await import('../src/utils/ids.js');

const release = (offset, extra = {}) => ({ offset, travel: 200, isCanceled: false, isInterrupted: false, ...extra });

test('a slide confirms only past 80% of the rail', () => {
  assert.equal(isSlideConfirmed(release(158)), false);
  assert.equal(isSlideConfirmed(release(160)), false); // tepat 80%
  assert.equal(isSlideConfirmed(release(162)), true);
  assert.equal(isSlideConfirmed(release(200)), true);
});

test('a slide the system canceled, or that lost the app, never confirms', () => {
  assert.equal(isSlideConfirmed(release(200, { isCanceled: true })), false);
  assert.equal(isSlideConfirmed(release(200, { isInterrupted: true })), false);
  assert.equal(isSlideConfirmed(release(0, { travel: 0 })), false); // rel belum diukur
});

test('the knob stays on the rail', () => {
  assert.deepEqual([-50, 0, 90, 500].map((x) => slideOffset(x, 200)), [0, 0, 90, 200]);
});

test('only a positive whole number is an id', () => {
  assert.equal(parseId('42'), 42);
  assert.equal(parseId(42), 42);
  for (const bad of ['', '0', '-1', '1.5', '042', '1e3', 'abc', '42/cancel', ' 42', '9'.repeat(16), null, undefined, {}, NaN]) {
    assert.equal(parseId(bad), null, String(bad));
  }
});
