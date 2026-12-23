/** Angka yang sama dengan pembaruan order di web (frontend orderPolling.js). */
const INTERVAL_MS = 5000;
const LONGEST_MS = 40000;
/** Petunjuk server yang lebih lama dari ini tidak diikuti, supaya layar tidak diam berjam-jam. */
const LONGEST_SERVER_WAIT_MS = 15 * 60 * 1000;

/**
 * Jeda sebelum pembaruan otomatis berikutnya: 5 detik, menjadi dua kali lipat tiap gagal berturut-turut (paling lama
 * 40 detik), dan tidak pernah lebih singkat dari Retry-After.
 *
 * @param {number} failures Kegagalan berturut-turut.
 * @param {number} [retryAfter] Detik, dari jawaban gagal terakhir.
 * @returns {number} Milidetik.
 */
export function refreshWait(failures, retryAfter) {
  const own = Math.min(INTERVAL_MS * 2 ** Math.min(failures, 10), LONGEST_MS);
  const server = failures > 0 && retryAfter > 0 ? Math.min(retryAfter * 1000, LONGEST_SERVER_WAIT_MS) : 0;
  return Math.max(own, server);
}
