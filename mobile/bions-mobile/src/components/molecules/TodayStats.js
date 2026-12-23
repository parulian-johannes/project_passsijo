import { StyleSheet, View } from 'react-native';
import { texts } from '../../i18n/texts';
import { radius, space, useTheme } from '../../theme';
import { priceRange } from '../../utils/market';
import { formatInteger, formatPrice, toCents } from '../../utils/money';
import AppText from '../atoms/AppText';
import Card from '../atoms/Card';
import SectionHeader from './SectionHeader';

/** Warna titik status perdagangan; status tetap tertulis, tidak hanya warna. */
const STATUS_DOT = { TRADING: 'gain', HALTED: 'warning', SUSPENDED: 'loss', CLOSED: 'ink3' };

/**
 * "Statistik hari ini" (frame I3b) dalam satu kartu: rentang harian (terendah–tertinggi) dengan penanda
 * harga terakhir, lalu kisi dua kolom: pembukaan, tutup sebelumnya, volume, status, dan rentang periode grafik.
 * Tanpa harga hari ini, isinya hari bursa terakhir dan judulnya menyebut tanggalnya.
 * Nilai yang belum ada → "Belum tersedia".
 *
 * @param {object} props
 * @param {import('../../services/instrumentService').Bar|null} props.dayBar Dari latestPricedBar().
 * @param {string|null} props.dayLabel Tanggal `dayBar` bila bukan hari ini, mis. "10 Des".
 * @param {import('../../services/instrumentService').Bar[]|null} props.bars Bar periode grafik.
 * @param {string} props.periodLabel
 * @param {string|undefined} props.tradingStatus
 * @param {string|null} [props.lastPrice] Untuk penanda di bilah rentang harian.
 * @returns {JSX.Element}
 */
export default function TodayStats({ dayBar, dayLabel, bars, periodLabel, tradingStatus, lastPrice = null }) {
  const { colors, styles, layoutScale } = useTheme(makeStyles);
  const statusLabel = texts.tradingStatus[tradingStatus] ?? null;
  return (
    <Card flush>
      <SectionHeader title={dayLabel ? texts.statsTitleOn(dayLabel) : texts.statsTitle} />
      <View style={styles.card}>
        <DayRange low={dayBar?.low ?? null} high={dayBar?.high ?? null} last={lastPrice ?? dayBar?.close} />
        <View style={styles.rule} />
        <View style={styles.grid}>
          <Cell label={texts.statOpen} value={formatPrice(dayBar?.open)} />
          <Cell label={texts.statPrevClose} value={formatPrice(dayBar?.previousClose)} />
          <Cell label={texts.statVolume} value={dayBar ? formatInteger(dayBar.volume) : null} />
          <Cell
            label={texts.statTradingStatus}
            value={statusLabel}
            dot={colors[STATUS_DOT[tradingStatus]]}
            wide={layoutScale > 1.1}
          />
          <Cell label={texts.statRange(periodLabel)} value={priceRange(bars)} wide />
        </View>
      </View>
    </Card>
  );
}

/** Bilah terendah–tertinggi hari itu; penanda harga terakhir bila ketiganya terbaca dan rentangnya > 0. */
function DayRange({ low, high, last }) {
  const { styles } = useTheme(makeStyles);
  const lowCents = toCents(low);
  const highCents = toCents(high);
  const lastCents = toCents(last);
  let position = null;
  if (lowCents !== null && highCents !== null && lastCents !== null && highCents > lowCents) {
    const clamped = lastCents < lowCents ? lowCents : lastCents > highCents ? highCents : lastCents;
    // Hanya untuk posisi gambar (persen), bukan perhitungan uang.
    position = Number(((clamped - lowCents) * 1000n) / (highCents - lowCents)) / 10;
  }

  return (
    <View style={styles.range}>
      <View style={styles.rangeLabels}>
        <Cell label={texts.statLow} value={formatPrice(low)} />
        <Cell label={texts.statHigh} value={formatPrice(high)} alignRight />
      </View>
      {position !== null ? (
        <View style={styles.track} accessible={false} importantForAccessibility="no-hide-descendants">
          <View style={[styles.fill, { width: `${position}%` }]} />
          <View style={[styles.marker, { left: `${position}%` }]} />
        </View>
      ) : null}
    </View>
  );
}

function Cell({ label, value, dot = null, wide = false, alignRight = false }) {
  const { colors, styles } = useTheme(makeStyles);
  const align = alignRight ? 'right' : 'left';
  return (
    <View
      style={[styles.cell, wide && styles.wide, alignRight && styles.right]}
      accessible
      accessibilityLabel={`${label}: ${value ?? texts.notAvailable}`}
    >
      <AppText variant="caption" color={colors.ink3} align={align}>
        {label}
      </AppText>
      <View style={styles.valueRow}>
        {dot && value ? <View style={[styles.dot, { backgroundColor: dot }]} /> : null}
        <View style={styles.value}>
          <AppText variant="valueStrong" color={value ? colors.ink : colors.ink3} align={align} fit>
            {value ?? texts.notAvailable}
          </AppText>
        </View>
      </View>
    </View>
  );
}

const MARKER = 14;

const makeStyles = (colors) => StyleSheet.create({
  card: {
    gap: space.s16,
    paddingTop: space.s8,
    paddingBottom: space.s20,
    paddingHorizontal: space.s20,
  },
  range: {
    gap: space.s12,
  },
  /** Tanpa gap: dua sel 50% sudah memenuhi lebar; gap membuat kolom Tertinggi keluar dari kartu. */
  rangeLabels: {
    flexDirection: 'row',
  },
  track: {
    height: 6,
    marginHorizontal: MARKER / 2,
    borderRadius: radius.pill,
    backgroundColor: colors.disabled,
  },
  fill: {
    height: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
  },
  marker: {
    position: 'absolute',
    top: -(MARKER - 6) / 2,
    width: MARKER,
    height: MARKER,
    marginLeft: -MARKER / 2,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.panel,
    backgroundColor: colors.primary,
  },
  rule: {
    height: 1,
    backgroundColor: colors.line,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: space.s16,
  },
  cell: {
    width: '50%',
    gap: space.s4,
    paddingRight: space.s8,
  },
  wide: {
    width: '100%',
  },
  right: {
    alignItems: 'flex-end',
    paddingRight: 0,
    paddingLeft: space.s8,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s8,
  },
  value: {
    flexShrink: 1,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radius.pill,
  },
});
