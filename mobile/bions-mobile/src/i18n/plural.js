/**
 * Kata benda bahasa Inggris sesuai jumlahnya: 1 lot, 2 lots. Jumlah boleh sudah berupa teks ("1.200").
 *
 * @param {number|string} count
 * @param {string} one
 * @param {string} [many] Default: `one` + "s".
 * @returns {string} Mis. "2 lots".
 */
export const plural = (count, one, many = `${one}s`) => `${count} ${String(count) === '1' ? one : many}`;
