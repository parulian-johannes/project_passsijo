/** Tinjauan yang lebih lama dari ini harus dimuat ulang dan dibaca lagi sebelum dikonfirmasi. */
export const REVIEW_MAX_AGE_MS = 5 * 60_000;

/**
 * Pemeriksaan terakhir sebelum order atau dana dikirim, sebelum ada request apa pun (guide v1.3 §10.2).
 *
 * @param {object} now
 * @param {string|null} now.appState AppState.currentState
 * @param {boolean} now.isOnline
 * @param {boolean} now.isSameOwner Pengguna, akun, dan run masih sama dengan yang ditinjau.
 * @param {number|null} [now.reviewedAt] Kapan angka tinjauan dimuat (ms); null bila tidak ada batas umur.
 * @param {number} [now.time]
 * @returns {'APP_INACTIVE'|'OFFLINE_NOT_SENT'|'REVIEW_CHANGED'|'REVIEW_STALE'|null} null: boleh dikirim.
 */
export function whyNotSend({ appState, isOnline, isSameOwner, reviewedAt = null, time = Date.now() }) {
  if (appState !== 'active') return 'APP_INACTIVE';
  if (!isOnline) return 'OFFLINE_NOT_SENT';
  if (!isSameOwner) return 'REVIEW_CHANGED';
  if (reviewedAt != null && time - reviewedAt > REVIEW_MAX_AGE_MS) return 'REVIEW_STALE';
  return null;
}
