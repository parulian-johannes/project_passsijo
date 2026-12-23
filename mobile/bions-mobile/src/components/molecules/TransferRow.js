import { StyleSheet, View } from 'react-native';
import { texts } from '../../i18n/texts';
import { radius, space, useTheme } from '../../theme';
import { formatTimeWib } from '../../utils/datetime';
import { formatRupiah } from '../../utils/money';
import AppText from '../atoms/AppText';
import Icon from '../atoms/Icon';

/** Warna teks status; status selalu tertulis, tidak hanya warna. */
const STATUS_COLOR = { COMPLETED: 'gain', FAILED: 'loss', REQUESTED: 'warning' };

/**
 * Satu baris riwayat dana virtual (tidak ada frame khusus; susunan mengikuti daftar transaksi wondr):
 * ikon bulat, jenis + jam (tanggal ada di judul kelompok), nominal tebal + status di kanan.
 * Tambah dana bertanda +, tarik dana −; yang gagal tanpa tanda karena kas tidak berubah.
 *
 * @param {object} props
 * @param {import('../../services/transferService').Transfer} props.transfer
 * @returns {JSX.Element}
 */
export default function TransferRow({ transfer }) {
  const { colors, styles } = useTheme(makeStyles);
  const isTopUp = transfer.direction === 'TOP_UP';
  const isFailed = transfer.status === 'FAILED';
  const time = formatTimeWib(transfer.completedAt ?? transfer.failedAt ?? transfer.createdAt);
  // Hanya jam: nama dompet simulasi sama untuk semua baris dan membuat teks terpotong.
  const subtitle = time;
  const amount = formatRupiah(transfer.amount);
  const amountText = isFailed ? amount : `${isTopUp ? '+' : '−'}${amount}`;
  const status = texts.transferStatus[transfer.status] ?? null;
  const title = isTopUp ? texts.topUpLabel : texts.withdrawLabel;

  return (
    <View
      style={styles.row}
      accessible
      accessibilityLabel={[title, subtitle, amountText, status].filter(Boolean).join(', ')}
    >
      <View style={[styles.circle, isFailed && styles.circleFailed]}>
        <Icon name={isTopUp ? 'plus' : 'minus'} size={20} color={isFailed ? colors.loss : colors.primaryInk} />
      </View>
      <View style={styles.text}>
        <AppText>{title}</AppText>
        <AppText variant="caption" color={colors.ink3} numberOfLines={1}>
          {subtitle}
        </AppText>
      </View>
      <View style={styles.right}>
        <AppText variant="bodyStrong" align="right" color={isFailed ? colors.ink3 : colors.ink}>
          {amountText}
        </AppText>
        {status ? (
          <AppText variant="captionStrong" align="right" color={colors[STATUS_COLOR[transfer.status]] ?? colors.ink3}>
            {status}
          </AppText>
        ) : null}
      </View>
    </View>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  row: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s12,
    paddingVertical: space.s12,
  },
  circle: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleFailed: {
    backgroundColor: colors.lossSoft,
  },
  text: {
    flex: 1,
    gap: space.s4,
  },
  right: {
    alignItems: 'flex-end',
    gap: space.s4,
  },
});
