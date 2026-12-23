import { StyleSheet, View } from 'react-native';
import { texts } from '../../i18n/texts';
import { space, useLanguage } from '../../theme';
import Button from '../atoms/Button';
import Notice from './Notice';

/**
 * Pengingat di Beranda bila ada niat order yang hasilnya belum pasti (mis. aplikasi ditutup saat
 * mengirim). Guide §12.3: pertahankan niat + key dan pastikan lewat GET /requests/{key}.
 *
 * @param {object} props
 * @param {{ symbol: string }} props.pending
 * @param {() => void} props.onConfirm
 * @returns {JSX.Element}
 */
export default function PendingOrderBanner({ pending, onConfirm }) {
  useLanguage();
  return (
    <View style={styles.wrapper}>
      <Notice kind="stale" title={texts.pendingBannerTitle} body={texts.confirmingBody} />
      <Button variant="secondary" title={`${texts.pendingBannerAction} (${pending.symbol})`} onPress={onConfirm} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: space.s8,
  },
});
