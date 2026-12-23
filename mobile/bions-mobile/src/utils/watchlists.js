/**
 * Aturan daftar pantauan, sama dengan web (frontend watchlistModel.js). Pengguna boleh punya sampai 10 daftar.
 * @typedef {import('../services/watchlistService').Watchlist} Watchlist
 * @typedef {import('../services/watchlistService').WatchlistItem} WatchlistItem
 */

/** Nama daftar utama. Ini data di server, jadi sama di kedua bahasa. */
export const DEFAULT_LIST_NAME = 'Pantauan Utama';

/**
 * Daftar yang dipakai bila pengguna tidak memilih: "Pantauan Utama", atau yang tertua (server mengurutkan begitu).
 * @param {Watchlist[]|null|undefined} lists
 * @returns {Watchlist|null}
 */
export function mainList(lists) {
  return lists?.find((list) => list.name === DEFAULT_LIST_NAME) ?? lists?.[0] ?? null;
}

/**
 * Daftar yang sedang dibuka di Pasar; kembali ke daftar utama bila pilihannya sudah dihapus.
 * @param {Watchlist[]|null|undefined} lists
 * @param {number|null} watchlistId
 */
export function chosenList(lists, watchlistId) {
  return lists?.find((list) => list.watchlistId === watchlistId) ?? mainList(lists);
}

/**
 * Daftar yang berisi sebuah saham.
 * @param {Watchlist[]|null|undefined} lists
 * @param {number} instrumentId
 * @returns {Watchlist[]}
 */
export function listsWith(lists, instrumentId) {
  return (lists ?? []).filter((list) => list.items.some((item) => item.instrumentId === instrumentId));
}

/**
 * Saham dari semua daftar, masing-masing sekali, dengan urutan daftar.
 * @param {Watchlist[]|null|undefined} lists
 * @returns {WatchlistItem[]}
 */
export function allWatched(lists) {
  const seen = new Map();
  for (const list of lists ?? []) {
    for (const item of list.items) if (!seen.has(item.instrumentId)) seen.set(item.instrumentId, item);
  }
  return [...seen.values()];
}
