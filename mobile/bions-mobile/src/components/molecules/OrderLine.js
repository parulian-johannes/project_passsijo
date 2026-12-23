import { Pressable, StyleSheet, View } from 'react-native';
import { texts } from '../../i18n/texts';
import { space, useTheme } from '../../theme';
import { formatDateTimeWib } from '../../utils/datetime';
import { formatPrice } from '../../utils/money';
import { formatLots } from '../../utils/orders';
import AppText from '../atoms/AppText';
import OrderStatusBadge from '../atoms/OrderStatusBadge';

/**
 * Baris order di Beranda: "Beli BNSA", "1 lot, limit 5.350,00", waktu kirim, dan status. Ditekan membuka Detail order.
 *
 * @param {object} props
 * @param {import('../../services/orderService').OrderSummary} props.order
 * @param {(order: import('../../services/orderService').OrderSummary) => void} props.onPress
 * @returns {JSX.Element}
 */
export default function OrderLine({ order, onPress }) {
  const { colors, styles } = useTheme(makeStyles);
  const title = `${texts.orderSide(order.side)} ${order.symbol}`;
  const line = texts.orderLine(formatLots(order.quantity), formatPrice(order.limitPrice) ?? texts.notAvailable);
  const when = formatDateTimeWib(order.submittedAt ?? order.queuedAt);
  return (
    <Pressable
      onPress={() => onPress(order)}
      accessibilityRole="button"
      accessibilityLabel={[title, line, texts.orderStatus[order.status], when].filter(Boolean).join(', ')}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.head}>
        <AppText variant="bodyStrong">{title}</AppText>
        <OrderStatusBadge status={order.status} />
      </View>
      <AppText variant="small" color={colors.ink2}>
        {line}
      </AppText>
      {when ? (
        <AppText variant="caption" color={colors.ink3}>
          {when}
        </AppText>
      ) : null}
    </Pressable>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    row: {
      minHeight: 68,
      gap: 2,
      paddingVertical: space.s12,
      paddingHorizontal: space.s20,
    },
    pressed: {
      backgroundColor: colors.bg,
    },
    /** Label status yang panjang turun ke baris berikutnya, tidak menyempitkan rincian di bawahnya. */
    head: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'space-between',
      columnGap: space.s12,
      rowGap: space.s4,
      paddingBottom: 2,
    },
  });
