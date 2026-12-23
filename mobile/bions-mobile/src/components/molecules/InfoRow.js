import { StyleSheet, View } from 'react-native';
import { texts } from '../../i18n/texts';
import { largeTextRow, space, useTheme } from '../../theme';
import AppText from '../atoms/AppText';

/**
 * Baris label–nilai (komponen "Tata letak=Sejajar", tinggi 38). Nilai kosong → "Belum tersedia".
 *
 * @param {object} props
 * @param {string} props.label
 * @param {string|null|undefined} props.value
 * @param {string} [props.valueColor] Mis. warna untung/rugi; nilai tetap diberi tanda +/− (guide §5.3).
 * @param {boolean} [props.strong=false] Nilai tebal (mis. "Jumlah" di frame I17b).
 * @returns {JSX.Element}
 */
export default function InfoRow({ label, value, valueColor, strong = false }) {
  const { colors, layoutScale } = useTheme();
  const isLarge = layoutScale > 1.1;
  return (
    <View style={[styles.row, isLarge && largeTextRow.row]}>
      <View style={isLarge ? largeTextRow.label : styles.label}>
        <AppText color={colors.ink3}>{label}</AppText>
      </View>
      <View style={isLarge ? largeTextRow.value : styles.value}>
        <AppText
          variant={strong ? 'bodyStrong' : 'body'}
          align="right"
          color={value ? (valueColor ?? colors.ink) : colors.ink3}
        >
          {value || texts.notAvailable}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 38,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s12,
    paddingVertical: space.s8,
  },
  label: {
    flex: 1,
  },
  /** Nilai panjang membungkus, tidak mendesak label. */
  value: {
    flexShrink: 1,
    maxWidth: '72%',
  },
});
