import { createContext, useContext, useEffect, useMemo } from 'react';
import { Appearance, useColorScheme } from 'react-native';
import { usePreferencesStore } from '../store/usePreferencesStore';
import { palettes } from './colors';
import { resolveScheme, stylesFor } from './scheme';

const DisplayContext = createContext({ scheme: 'light', colors: palettes.light, languageCode: 'id', textScale: 1 });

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
  const scheme = resolveScheme(choice, useColorScheme());

  // Dialog, keyboard, dan bagian lain milik sistem ikut tema yang dipilih di app.
  useEffect(() => {
    Appearance.setColorScheme?.(choice === 'SYSTEM' ? 'unspecified' : scheme);
  }, [choice, scheme]);

  const value = useMemo(
    () => ({ scheme, colors: palettes[scheme], languageCode, textScale }),
    [scheme, languageCode, textScale],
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
 * @returns {{ scheme: 'light'|'dark', colors: import('./colors').Colors, textScale: number, styles: T }}
 */
export function useTheme(makeStyles) {
  const { scheme, colors, textScale } = useContext(DisplayContext);
  return { scheme, colors, textScale, styles: makeStyles ? stylesFor(makeStyles, colors) : undefined };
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
