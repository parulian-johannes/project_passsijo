import { Text } from 'react-native';
import { textStyle, useTheme } from '../../theme';

/**
 * Teks dengan preset tipografi. Setiap Text memakai style sendiri (tanpa cascade).
 *
 * @param {object} props
 * @param {keyof typeof import('../../theme/typography').typeScale} [props.variant='body'] Preset dari theme/typography.
 * @param {string} [props.color] Warna teks dari useTheme(). Default: `ink`.
 * @param {'left'|'center'|'right'} [props.align='left'] Perataan teks.
 * @param {number} [props.numberOfLines] Batasi jumlah baris untuk teks panjang.
 * @param {number} [props.maxScale] Batas pembesaran untuk label di ruang tetap (tab), agar tidak terpotong.
 * @param {boolean} [props.fit=false] Satu baris yang mengecil (sampai 70%) bila tidak muat, bukan terpotong "…".
 *   Untuk angka uang: digit tidak boleh hilang di layar sempit (frame R1, 360 dp).
 * @param {boolean} [props.tabular=false] Angka berlebar sama (tabular), supaya kolom harga lurus.
 * @param {boolean} [props.underline=false] Garis bawah, untuk tautan (tidak hanya dibedakan warna).
 * @param {string} [props.accessibilityLabel] Label pembaca layar bila berbeda dari teks.
 * @param {import('react').ReactNode} props.children Isi teks.
 * @returns {JSX.Element}
 */
export default function AppText({
  variant = 'body',
  color,
  align = 'left',
  numberOfLines,
  maxScale,
  fit = false,
  tabular = false,
  underline = false,
  accessibilityLabel,
  children,
}) {
  const { colors, textScale } = useTheme();
  return (
    <Text
      numberOfLines={fit ? 1 : numberOfLines}
      adjustsFontSizeToFit={fit}
      minimumFontScale={fit ? 0.7 : undefined}
      maxFontSizeMultiplier={maxScale ? Math.max(1, maxScale / textScale) : undefined}
      accessibilityLabel={accessibilityLabel}
      style={[
        textStyle(variant, maxScale ? Math.min(textScale, maxScale) : textScale),
        {
          color: color ?? colors.ink,
          textAlign: align,
          fontVariant: tabular ? ['tabular-nums'] : undefined,
          textDecorationLine: underline ? 'underline' : 'none',
        },
      ]}
    >
      {children}
    </Text>
  );
}
