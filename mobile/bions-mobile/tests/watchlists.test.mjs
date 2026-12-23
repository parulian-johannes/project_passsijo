import test from 'node:test';
import assert from 'node:assert/strict';

const w = await import('../src/utils/watchlists.js');

const a = { instrumentId: 1, symbol: 'AAA' };
const b = { instrumentId: 2, symbol: 'BBB' };
const c = { instrumentId: 3, symbol: 'CCC' };
const oldest = { watchlistId: 10, name: 'Bank', items: [a, b] };
const main = { watchlistId: 11, name: 'Pantauan Utama', items: [b, c] };

test('main list: "Pantauan Utama", else the oldest, else none', () => {
  assert.equal(w.mainList([oldest, main]), main);
  assert.equal(w.mainList([oldest]), oldest);
  assert.equal(w.mainList([]), null);
  assert.equal(w.mainList(null), null);
});

test('chosen list falls back to the main list when the choice is gone', () => {
  assert.equal(w.chosenList([oldest, main], 10), oldest);
  assert.equal(w.chosenList([oldest, main], 99), main);
  assert.equal(w.chosenList([oldest, main], null), main);
  assert.equal(w.chosenList([], null), null);
});

test('stocks of all lists together, each once; which lists hold a stock', () => {
  assert.deepEqual(w.allWatched([oldest, main]), [a, b, c]);
  assert.deepEqual(w.allWatched(null), []);
  assert.deepEqual(w.listsWith([oldest, main], 2), [oldest, main]);
  assert.deepEqual(w.listsWith([oldest, main], 3), [main]);
  assert.deepEqual(w.listsWith(null, 3), []);
});
