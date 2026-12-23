/** Sampul profil: nama yang sama dan urutan yang sama dengan web (frontend/src/features/profile/profileCover.js). */
export const COVER_NAMES = ['portofolio', 'beranda', 'pasar', 'order'];

/**
 * Sampul sebuah profil: pilihan pemiliknya (`coverCode`), atau bila kosong dipilih dari handle supaya setiap orang
 * selalu melihat sampul yang sama. Hitungannya sama dengan web.
 *
 * @param {string} handle
 * @param {string|null} [coverCode]
 * @returns {string} Salah satu COVER_NAMES.
 */
export function coverName(handle, coverCode = null) {
  if (COVER_NAMES.includes(coverCode)) return coverCode;
  let sum = 0;
  for (const character of handle) sum = (sum * 31 + character.charCodeAt(0)) % 65521;
  return COVER_NAMES[sum % COVER_NAMES.length];
}

/**
 * Isi bagian postingan di halaman profil. Memblokir menyembunyikan postingan walaupun datanya masih ada di layar.
 *
 * @param {{ blocking: boolean, data: any, error: any }} state
 * @returns {'blocked'|'loading'|'error'|'ready'}
 */
export function profilePostsState({ blocking, data, error }) {
  if (blocking) return 'blocked';
  if (data) return 'ready';
  return error ? 'error' : 'loading';
}
