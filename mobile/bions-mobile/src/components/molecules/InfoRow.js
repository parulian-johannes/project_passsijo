import { StyleSheet, View } from 'react-native';
import { texts } from '../../i18n/texts';
import { space, useTheme } from '../../theme';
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
  const { colors } = useTheme();
  return (
    <View style={styles.row}>
      <View style={styles.label}>
        <AppText color={colors.ink3}>{label}</AppText>
      </View>
      <AppText
        variant={strong ? 'bodyStrong' : 'body'}
        align="right"
        color={value ? (valueColor ?? colors.ink) : colors.ink3}
      >
        {value || texts.notAvailable}
      </AppText>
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
});
