import { Pressable, StyleSheet, View } from 'react-native';
import { texts } from '../../i18n/texts';
import { radius, space, useTheme } from '../../theme';
import { formatDateWib } from '../../utils/datetime';
import { formatPrice, formatRupiah, HIDDEN_MONEY, moneySign, percentOf } from '../../utils/money';
import { formatLots } from '../../utils/orders';
import AppText from '../atoms/AppText';
import Button from '../atoms/Button';
import Icon from '../atoms/Icon';

/**
 * Kartu posisi (frame I11 "Posisi"). Ketuk bagian atas → halaman saham. Isi: kode dan lot;
 * nilai pasar dan harga terakhir; rata-rata dan chip laba/rugi belum terealisasi (tanda + ikon arah +
 * persen dari biaya perolehan, tidak hanya warna). Baris bawah: lot yang bisa dijual dan tombol Jual.
 *
 * @param {object} props
 * @param {import('../../services/accountService').Position} props.position
 * @param {import('../../services/accountService').Holding|null} props.holding Nilai dari /performance.
 * @param {boolean} props.hidden Nilai pasar dan laba/rugi disembunyikan, juga dari label pembaca layar.
 * @param {() => void} props.onViewStock
 * @param {() => void} props.onSell Ke form Jual (frame I11 tombol "Jual").
 * @returns {JSX.Element}
 */
export default function PositionRow({ position, holding, hidden, onViewStock, onSell }) {
  const { colors, styles } = useTheme(makeStyles);
  const pnl = holding?.unrealizedProfitLoss ?? null;
  const sign = moneySign(pnl);
  const pnlColor = sign === 1 ? colors.gain : sign === -1 ? colors.loss : colors.ink2;
  const pnlTint = sign === 1 ? colors.gainSoft : sign === -1 ? colors.lossSoft : colors.disabled;
  const percent = percentOf(pnl, holding?.carryingCost ?? null);
  const average = formatPrice(position.averageCost);
  const price = formatPrice(holding?.price);
  const marketValue = formatRupiah(holding?.marketValue) ?? texts.notAvailable;
  const lots = formatLots(position.totalQuantity);
  const sellable = texts.sellableLine(formatLots(position.sellableQuantity));
  const pendingBuys = (position.pendingSettlements ?? []).filter((item) => item.side === 'BUY');
  const pnlText = sign !== null ? `${formatRupiah(pnl, { signed: true })}${percent ? ` (${percent.text})` : ''}` : null;
  const spokenValue = hidden ? texts.balanceHidden : [marketValue, pnlText].filter(Boolean).join(', ');

  // Bagian atas yang bisa diketuk dan tombol Jual dipisah, supaya tidak ada tombol di dalam tombol.
  return (
    <View style={styles.card}>
      <Pressable
        onPress={onViewStock}
        accessibilityRole="button"
        accessibilityLabel={[position.symbol, position.name, lots, spokenValue].filter(Boolean).join(', ')}
        accessibilityHint={texts.positionHint}
        style={({ pressed }) => [styles.main, pressed && styles.pressed]}
      >
        <View style={styles.row}>
          <View style={styles.flex}>
            <AppText variant="bodyStrong" numberOfLines={1}>
              {position.symbol}
            </AppText>
            <AppText variant="small" color={colors.ink3} numberOfLines={1}>
              {lots}
            </AppText>
          </View>
          <View style={styles.right}>
            <AppText variant="bodyStrong" align="right">
              {hidden ? HIDDEN_MONEY : marketValue}
            </AppText>
            {price ? (
              <AppText variant="caption" color={colors.ink3} align="right">
                {texts.priceLine(price)}
              </AppText>
            ) : null}
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.flex}>
            {average ? (
              <AppText variant="caption" color={colors.ink3}>
                {texts.averagePrice(average)}
              </AppText>
            ) : null}
          </View>
          {pnlText ? (
            <View style={[styles.pnl, { backgroundColor: pnlTint }]}>
              {sign !== 0 ? (
                <Icon name={sign === 1 ? 'caret-up-fill' : 'caret-down-fill'} size={12} color={pnlColor} />
              ) : null}
              <AppText variant="caption" color={pnlColor}>
                {hidden ? HIDDEN_MONEY : pnlText}
              </AppText>
            </View>
          ) : null}
        </View>

        {pendingBuys.map((item) => (
          <AppText key={`${item.dueAt}-${item.quantity}`} variant="caption" color={colors.warning}>
            {texts.pendingSettle(formatLots(item.quantity), formatDateWib(item.dueAt))}
          </AppText>
        ))}
      </Pressable>

      <View style={styles.bottom}>
        <View style={styles.flex}>
          <AppText variant="small" color={colors.ink2}>
            {sellable}
          </AppText>
        </View>
        <Button
          variant="secondary"
          title={texts.sell}
          accessibilityLabel={`${texts.sell} ${position.symbol}`}
          disabled={position.sellableQuantity === 0}
          onPress={onSell}
        />
      </View>
    </View>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  card: {
    borderRadius: radius.card,
    backgroundColor: colors.panel,
    overflow: 'hidden',
  },
  main: {
    gap: space.s12,
    padding: space.s20,
  },
  pressed: {
    backgroundColor: colors.bg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s12,
  },
  flex: {
    flex: 1,
    gap: space.s4,
  },
  right: {
    alignItems: 'flex-end',
    gap: space.s4,
  },
  pnl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s4,
    paddingVertical: 2,
    paddingHorizontal: space.s8,
    borderRadius: radius.pill,
  },
  bottom: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s12,
    paddingVertical: space.s8,
    paddingHorizontal: space.s20,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
});
