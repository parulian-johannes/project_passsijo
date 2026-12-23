/**
 * Bahasa yang sedang dipakai app: Indonesia (bawaan) atau Inggris, sama dengan `languageCode` di /me/preferences.
 *
 * Disimpan di modul kecil ini, bukan hanya di store, supaya fungsi biasa (pesan error, tanggal, status order) bisa
 * membacanya tanpa React. Yang mengubahnya hanya store/usePreferencesStore.
 */
export const LANGUAGES = ['id', 'en'];

let current = 'id';

/** @returns {'id'|'en'} */
export const getLanguage = () => current;

/** @param {'id'|'en'} language */
export function setLanguage(language) {
  if (LANGUAGES.includes(language)) current = language;
}

/**
 * Objek teks yang isinya selalu dalam bahasa yang sedang dipakai.
 *
 * Baca saat dipakai (di dalam komponen atau fungsi), jangan disalin ke konstanta di tingkat modul: salinannya tidak
 * ikut berganti bahasa.
 *
 * @template {object} T
 * @param {{ id: T, en: { [K in keyof T]: any } }} messages Kunci yang sama di kedua bahasa (tests/i18n.test.mjs).
 * @returns {Readonly<T>}
 */
export function localized(messages) {
  const result = {};
  for (const key of Object.keys(messages.id)) {
    Object.defineProperty(result, key, { enumerable: true, get: () => messages[current][key] });
  }
  return Object.freeze(result);
}
