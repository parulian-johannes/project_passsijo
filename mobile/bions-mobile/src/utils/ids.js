const ID = /^[1-9][0-9]{0,14}$/;

/**
 * Nomor data dari tautan atau parameter layar, diperiksa sebelum dipakai untuk memanggil server.
 * @param {unknown} value Mis. 1001 atau "1001".
 * @returns {number|null} null bila bukan bilangan bulat positif yang wajar.
 */
export function parseId(value) {
  if (typeof value !== 'string' && typeof value !== 'number') return null;
  return ID.test(String(value)) ? Number(value) : null;
}
