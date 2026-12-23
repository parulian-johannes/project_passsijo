import { View } from 'react-native';
import { screenMargin, space, useTheme } from '../../theme';
import AppText from '../atoms/AppText';

/**
 * Kalimat pengantar di atas isi layar, sama dengan kalimat di bawah judul halaman web. Judulnya sudah ada di AppHeader.
 *
 * @param {{ text: string }} props
 * @returns {JSX.Element}
 */
export default function PageIntro({ text }) {
  const { colors } = useTheme();
  return (
    <View style={{ paddingTop: space.s16, paddingHorizontal: screenMargin }}>
      <AppText color={colors.ink2}>{text}</AppText>
    </View>
  );
}
