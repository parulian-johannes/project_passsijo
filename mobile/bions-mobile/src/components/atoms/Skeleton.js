import { View } from 'react-native';
import { radius, useTheme } from '../../theme';

/**
 * Kerangka pemuat (komponen "Umpan balik/Kerangka" di file v2). Hanya bentuk; teks
 * "Memuat ..." dan accessibilityState busy diberikan oleh wadahnya.
 *
 * @param {object} props
 * @param {number|`${number}%`} props.width
 * @param {number} props.height
 * @returns {JSX.Element}
 */
export default function Skeleton({ width, height }) {
  const { colors } = useTheme();
  return <View style={{ width, height, borderRadius: radius.badge, backgroundColor: colors.disabled }} />;
}
