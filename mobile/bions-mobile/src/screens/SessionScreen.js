import { ActivityIndicator } from 'react-native';
import AppText from '../components/atoms/AppText';
import Button from '../components/atoms/Button';
import Screen from '../components/molecules/Screen';
import { texts } from '../i18n/texts';
import { useAuthStore } from '../store/useAuthStore';
import { useTheme } from '../theme';
import { errorMessage } from '../utils/errors';

/**
 * Status "checking", atau gagal memulihkan sesi (mis. tanpa jaringan).
 * @returns {JSX.Element}
 */
export default function SessionScreen() {
  const { colors } = useTheme();
  const status = useAuthStore((s) => s.status);
  const restoreError = useAuthStore((s) => s.restoreError);
  const restore = useAuthStore((s) => s.restore);
  const logout = useAuthStore((s) => s.logout);

  return (
    <Screen>
      {status === 'restoreFailed' ? (
        <>
          <AppText color={colors.loss}>{errorMessage(restoreError)}</AppText>
          <Button title={texts.retry} onPress={restore} />
          <Button title={texts.logoutButton} variant="secondary" onPress={logout} />
        </>
      ) : (
        <>
          <ActivityIndicator color={colors.primary} accessibilityLabel={texts.loading} />
          <AppText align="center" color={colors.ink2}>
            {texts.loading}
          </AppText>
        </>
      )}
    </Screen>
  );
}
