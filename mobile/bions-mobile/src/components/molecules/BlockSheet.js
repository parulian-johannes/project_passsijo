import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { texts } from '../../i18n/texts';
import { useTheme } from '../../theme';
import { errorMessage } from '../../utils/errors';
import AppText from '../atoms/AppText';
import Button from '../atoms/Button';
import BottomSheet from './BottomSheet';

/**
 * Konfirmasi sebelum memblokir: blokir mengakhiri saling mengikuti, dan membukanya tidak mengembalikan itu.
 *
 * @param {object} props
 * @param {boolean} props.visible
 * @param {string} props.name
 * @param {boolean} props.isBlocking Permintaan sedang dikirim: lembar tidak bisa ditutup.
 * @param {() => Promise<any>} props.onBlock Mengembalikan null bila berhasil, atau error dari server.
 * @param {() => void} props.onClose
 * @returns {JSX.Element}
 */
export default function BlockSheet({ visible, name, isBlocking, onBlock, onClose }) {
  const { colors } = useTheme();
  const [error, setError] = useState(null);

  useEffect(() => {
    if (visible) setError(null);
  }, [visible]);

  async function confirm() {
    setError(null);
    const failure = await onBlock();
    if (failure) setError(errorMessage(failure));
    else onClose();
  }

  return (
    <BottomSheet
      visible={visible}
      onClose={isBlocking ? () => {} : onClose}
      title={texts.profileBlockTitle(name)}
      closeLabel={texts.cancel}
    >
      <AppText color={colors.ink2}>{texts.profileBlockText}</AppText>
      {error ? (
        <View accessibilityRole="alert">
          <AppText variant="small" color={colors.loss}>
            {error}
          </AppText>
        </View>
      ) : null}
      <Button
        title={texts.profileBlock}
        onPress={confirm}
        loading={isBlocking}
        loadingTitle={texts.profileBlocking}
      />
    </BottomSheet>
  );
}
