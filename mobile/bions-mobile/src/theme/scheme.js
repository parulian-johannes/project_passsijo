/**
 * Pilihan tema di akun (`theme` di /me/preferences) → tema yang ditampilkan.
 *
 * @param {'SYSTEM'|'LIGHT'|'DARK'} choice
 * @param {string|null|undefined} system Tema perangkat dari useColorScheme().
 * @returns {'light'|'dark'}
 */
export function resolveScheme(choice, system) {
  if (choice === 'LIGHT') return 'light';
  if (choice === 'DARK') return 'dark';
  return system === 'dark' ? 'dark' : 'light';
}

const cache = new WeakMap();

/**
 * Style untuk satu palet, dibuat sekali lalu dipakai ulang oleh semua komponen yang sama.
 *
 * @template T
 * @param {(colors: import('./colors').Colors) => T} makeStyles Fungsi di tingkat modul (bukan dibuat saat render).
 * @param {import('./colors').Colors} colors
 * @returns {T}
 */
export function stylesFor(makeStyles, colors) {
  let byPalette = cache.get(makeStyles);
  if (!byPalette) {
    byPalette = new Map();
    cache.set(makeStyles, byPalette);
  }
  if (!byPalette.has(colors)) byPalette.set(colors, makeStyles(colors));
  return byPalette.get(colors);
}
