import { createContext, useContext, useEffect, useMemo } from 'react';
import { Appearance, useColorScheme, useWindowDimensions } from 'react-native';
import { usePreferencesStore } from '../store/usePreferencesStore';
import { palettes } from './colors';
import { resolveScheme, stylesFor } from './scheme';

/** Di bawah lebar ini, label dan jumlah uang sering tidak muat sebaris. */
const NARROW_WIDTH = 340;

/** Riak sentuhan Android (`android_ripple`); di iOS sentuhan ditandai gaya `pressed` tiap komponen. */
const RIPPLE = {
  light: { color: 'rgba(0, 0, 0, 0.1)' },
  dark: { color: 'rgba(255, 255, 255, 0.16)' },
};

const DisplayContext = createContext({
  scheme: 'light',
  colors: palettes.light,
  languageCode: 'id',
  textScale: 1,
  layoutScale: 1,
});

/**
 * Tema, bahasa, dan ukuran teks untuk seluruh app, dari preferensi pengguna. Dipasang sekali di App.js.
 *
 * @param {object} props
 * @param {import('react').ReactNode} props.children
 * @returns {JSX.Element}
 */
export function ThemeProvider({ children }) {
  const choice = usePreferencesStore((s) => s.theme);
  const languageCode = usePreferencesStore((s) => s.languageCode);
  const textScale = usePreferencesStore((s) => s.textScale);
  // Ukuran teks di app dikali ukuran font HP; layar sempit (HP kecil) dihitung seperti teks yang sedikit lebih besar.
  // Angka ini menentukan apakah susunan baris perlu berubah.
  const { width, fontScale } = useWindowDimensions();
  const layoutScale = textScale * fontScale * (width < NARROW_WIDTH ? 1.15 : 1);
  const scheme = resolveScheme(choice, useColorScheme());

  // Dialog, keyboard, dan bagian lain milik sistem ikut tema yang dipilih di app.
  useEffect(() => {
    Appearance.setColorScheme?.(choice === 'SYSTEM' ? 'unspecified' : scheme);
  }, [choice, scheme]);

  const value = useMemo(
    () => ({ scheme, colors: palettes[scheme], languageCode, textScale, layoutScale }),
    [scheme, languageCode, textScale, layoutScale],
  );
  return <DisplayContext.Provider value={value}>{children}</DisplayContext.Provider>;
}

/**
 * Warna (dan style) untuk tema yang sedang tampil. Komponen yang memakainya digambar ulang saat tema, bahasa, atau
 * ukuran teks berubah, tanpa kehilangan isi formulir, posisi gulir, atau titik grafik yang dipilih.
 *
 * @template T
 * @param {(colors: import('./colors').Colors) => T} [makeStyles] `const makeStyles = (colors) => StyleSheet.create({...})`
 *   di tingkat modul.
 * @returns {{ scheme: 'light'|'dark', colors: import('./colors').Colors, textScale: number, layoutScale: number,
 *   ripple: { color: string }, styles: T }} `textScale` untuk ukuran huruf; `layoutScale` (ikut ukuran font dan lebar HP) untuk memilih susunan baris.
 */
export function useTheme(makeStyles) {
  const { scheme, colors, textScale, layoutScale } = useContext(DisplayContext);
  const ripple = RIPPLE[scheme];
  return { scheme, colors, ripple, textScale, layoutScale, styles: makeStyles ? stylesFor(makeStyles, colors) : undefined };
}

/**
 * Bahasa yang sedang tampil. Panggil di komponen yang memakai `texts` atau fungsi tanggal/status tetapi tidak
 * memakai useTheme(), supaya tulisannya ikut berganti.
 *
 * @returns {'id'|'en'}
 */
export function useLanguage() {
  return useContext(DisplayContext).languageCode;
}
