/** Bagian rel yang harus dilewati sebelum dilepas (guide v1.3 §6.4). */
export const CONFIRM_AT = 0.8;

/** Posisi tombol geser untuk jarak jari, tidak keluar dari rel. Berjalan di UI thread. */
export function slideOffset(translationX, travel) {
  'worklet';
  return Math.min(travel, Math.max(0, translationX));
}

/**
 * Apakah geseran yang baru dilepas berarti konfirmasi. Tepat 80% belum cukup; geseran yang dibatalkan sistem atau
 * terputus karena app ditinggalkan tidak pernah dihitung.
 *
 * @param {{ offset: number, travel: number, isCanceled: boolean, isInterrupted: boolean }} release
 * @returns {boolean}
 */
export function isSlideConfirmed({ offset, travel, isCanceled, isInterrupted }) {
  'worklet';
  return !isCanceled && !isInterrupted && travel > 0 && offset > travel * CONFIRM_AT;
}
