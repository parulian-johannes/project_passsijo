import { StyleSheet, View } from 'react-native';
import { useIsOnline } from '../../hooks/useIsOnline';
import { texts } from '../../i18n/texts';
import { screenMargin, space, useTheme } from '../../theme';
import AppText from '../atoms/AppText';
import Icon from '../atoms/Icon';

/**
 * Baris tipis di bawah label Simulasi selama HP offline. Hilang sendiri begitu tersambung.
 * @returns {JSX.Element|null}
 */
export default function OfflineBar() {
  const { colors, styles } = useTheme(makeStyles);
  const isOnline = useIsOnline();
  if (isOnline) return null;
  return (
    <View style={styles.bar} accessibilityRole="alert" accessibilityLiveRegion="polite">
      <Icon name="wifi-slash" size={16} color={colors.ink2} />
      <View style={styles.message}>
        <AppText variant="caption" color={colors.ink}>
          {texts.offlineBar}
        </AppText>
      </View>
    </View>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s8,
    backgroundColor: colors.disabled,
    paddingVertical: space.s8,
    paddingHorizontal: screenMargin,
  },
  message: {
    flex: 1,
  },
});
