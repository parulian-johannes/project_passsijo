import { texts as en } from './en/app';
import { texts as id } from './id/app';
import { localized } from './language';

/**
 * Semua teks UI dan pesan error (guide §11.3) dalam bahasa yang sedang dipakai. Tanpa library i18n.
 * Baca di dalam komponen atau fungsi, dan panggil useTheme()/useLanguage() di komponennya supaya ikut berganti.
 *
 * Teks baru ditulis di `id/` dan `en/` dengan kunci yang sama; tests/i18n.test.mjs memeriksanya.
 */
export const texts = localized({ id, en });
