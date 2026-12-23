import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { texts } from '../../i18n/texts';
import { minTouchSize, space, useTheme } from '../../theme';
import { formatWhenWib } from '../../utils/datetime';
import { moneySign } from '../../utils/money';
import AppText from '../atoms/AppText';
import Badge from '../atoms/Badge';
import Icon from '../atoms/Icon';
import MoneyText from '../atoms/MoneyText';
import DoubleTapArea from './DoubleTapArea';

/**
 * Angka total ekuitas dengan laba/rugi sejak run dimulai, seperti di kartu "Total ekuitas" web. Dipakai Beranda dan
 * Portofolio. Tombol mata menutup semua nilai rupiah; tombol ⓘ membuka rumus dan waktu hitungnya.
 *
 * @param {object} props
 * @param {import('../../services/accountService').Performance} props.performance
 * @param {boolean} props.hidden
 * @param {() => void} props.onToggleHidden
 * @returns {JSX.Element}
 */
export default function EquityFigure({ performance, hidden, onToggleHidden }) {
  const { colors, layoutScale } = useTheme();
  // Dengan teks besar, jumlah puluhan juta ke atas tidak muat memakai ukuran judul halaman.
  const variant = layoutScale > 1.25 ? 'heading' : layoutScale > 1.1 ? 'figure' : 'page';
  const [showFormula, setShowFormula] = useState(false);
  const sign = moneySign(performance.netProfitLoss);
  const signColor = sign === 1 ? colors.gain : sign === -1 ? colors.loss : colors.ink;
  const when = performance.asOf ? texts.asOf(formatWhenWib(performance.asOf, (time) => time)) : null;
  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <AppText color={colors.ink2}>{texts.totalEquity}</AppText>
        <Pressable
          onPress={() => setShowFormula((open) => !open)}
          hitSlop={(minTouchSize - 18) / 2}
          accessibilityRole="button"
          accessibilityLabel={texts.equityInfoLabel}
          accessibilityState={{ expanded: showFormula }}
          style={({ pressed }) => pressed && styles.pressed}
        >
          <Icon name="info" size={18} color={colors.ink3} />
        </Pressable>
        <View style={styles.flex} />
        <Pressable
          onPress={onToggleHidden}
          hitSlop={(minTouchSize - 24) / 2}
          accessibilityRole="button"
          accessibilityLabel={hidden ? texts.showBalance : texts.hideBalance}
          style={({ pressed }) => pressed && styles.pressed}
        >
          <Icon name={hidden ? 'eye-slash' : 'eye'} size={24} color={colors.ink2} />
        </Pressable>
      </View>
      <DoubleTapArea onDoubleTap={onToggleHidden} style={styles.wrapper}>
        <MoneyText value={performance.totalEquity} variant={variant} hidden={hidden} />
        {performance.valuationComplete === false ? (
          <AppText variant="small" color={colors.ink3}>
            {texts.valuationIncomplete}
          </AppText>
        ) : null}
        {sign !== null ? (
          <View style={styles.profit}>
            <MoneyText
              value={performance.netProfitLoss}
              variant="bodyStrong"
              color={signColor}
              signed
              hidden={hidden}
            />
            <AppText color={colors.ink2}>{texts.equityNet}</AppText>
          </View>
        ) : null}
      </DoubleTapArea>
      {showFormula ? (
        <AppText variant="small" color={colors.ink2}>
          {[texts.equityFormula, when].filter(Boolean).join('. ')}
        </AppText>
      ) : null}
      {performance.valuationStale ? (
        <Badge tone="warning" icon="clock-counter-clockwise" label={texts.valuationStale} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: space.s8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s8,
  },
  flex: {
    flex: 1,
  },
  profit: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'baseline',
    columnGap: space.s8,
  },
  pressed: {
    opacity: 0.6,
  },
});
