import { View } from 'react-native';
import { texts } from '../../i18n/texts';
import { screenMargin, space, useTheme } from '../../theme';
import AppText from '../atoms/AppText';

/**
 * Kalimat penutup halaman, sama dengan kaki halaman web: semua saldo, harga, dan order adalah simulasi.
 * @returns {JSX.Element}
 */
export default function Disclaimer() {
  const { colors } = useTheme();
  return (
    <View style={{ paddingVertical: space.s12, paddingHorizontal: screenMargin }}>
      <AppText variant="small" color={colors.ink3}>
        {texts.disclaimer}
      </AppText>
    </View>
  );
}
