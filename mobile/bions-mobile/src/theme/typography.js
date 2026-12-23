/**
 * Tipografi BIONS Mobile. Nama preset mengikuti style di file v2
 * (BIONS/Type/<ukuran>-<bobot>/<tinggi baris>).
 *
 * Catatan: Verdana tidak punya Semi Bold asli. Bobot 600 memakai face terdekat.
 * Android tidak punya Verdana; app akan memakai font sistem. Perlu dicek di device (B9).
 */
export const fontFamily = 'Verdana';

/** @type {Record<string, {fontSize: number, lineHeight: number, fontWeight: '400'|'600'|'700'}>} */
export const typeScale = {
  /** 32-700/40. Judul halaman, sama dengan `text-page` di web. */
  page: { fontSize: 32, lineHeight: 40, fontWeight: '700' },
  /** 23-400/32. Judul kartu, sama dengan `text-section` di web. */
  section: { fontSize: 23, lineHeight: 32, fontWeight: '400' },
  /** 28-700/34 */
  figure: { fontSize: 28, lineHeight: 34, fontWeight: '700' },
  /** 20-700/26 */
  title: { fontSize: 20, lineHeight: 26, fontWeight: '700' },
  /** 18-700/24 */
  heading: { fontSize: 18, lineHeight: 24, fontWeight: '700' },
  /** 16-700/22. Judul header. */
  headerTitle: { fontSize: 16, lineHeight: 22, fontWeight: '700' },
  /** 16-600/22. Judul bagian, mis. "Pantauan". */
  sectionTitle: { fontSize: 16, lineHeight: 22, fontWeight: '600' },
  /** 15-600/22. Nilai kecil di kartu saldo. */
  valueStrong: { fontSize: 15, lineHeight: 22, fontWeight: '600' },
  /** 15-400/22 */
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' },
  /** 15-700/22 */
  bodyStrong: { fontSize: 15, lineHeight: 22, fontWeight: '700' },
  /** 13-600/18 */
  label: { fontSize: 13, lineHeight: 18, fontWeight: '600' },
  /** 13-400/18. Label isian dan keterangan kecil. */
  small: { fontSize: 13, lineHeight: 18, fontWeight: '400' },
  /** 12-700/16. Label tab aktif, inisial avatar, angka notifikasi. */
  captionStrong: { fontSize: 12, lineHeight: 16, fontWeight: '700' },
  /** 12-400/16 */
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '400' },
};

/** Pilihan ukuran teks di Pengaturan. Server menerima 0,85 sampai 1,5. */
export const TEXT_SCALES = [0.85, 1, 1.25, 1.5];

/**
 * Style teks untuk satu preset pada ukuran teks pilihan pengguna. Pembesaran huruf dari pengaturan HP tetap berlaku
 * di atasnya (`allowFontScaling` tidak dimatikan).
 *
 * @param {keyof typeof typeScale} variant
 * @param {number} [scale=1] `textScale` dari useTheme().
 */
export function textStyle(variant, scale = 1) {
  const { fontSize, lineHeight, fontWeight } = typeScale[variant];
  return {
    fontFamily,
    fontSize: Math.round(fontSize * scale * 10) / 10,
    lineHeight: Math.round(lineHeight * scale),
    fontWeight,
  };
}
