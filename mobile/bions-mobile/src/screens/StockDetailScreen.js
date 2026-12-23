import { useState } from 'react';
import { RefreshControl, StyleSheet, View } from 'react-native';
import AppText from '../components/atoms/AppText';
import Avatar from '../components/atoms/Avatar';
import Button from '../components/atoms/Button';
import Card from '../components/atoms/Card';
import AppHeader from '../components/molecules/AppHeader';
import BottomActionBar from '../components/molecules/BottomActionBar';
import EmptyState from '../components/molecules/EmptyState';
import LinkRow from '../components/molecules/LinkRow';
import InlineError from '../components/molecules/InlineError';
import Notice from '../components/molecules/Notice';
import PeriodSelector from '../components/molecules/PeriodSelector';
import PositionSummary from '../components/molecules/PositionSummary';
import PriceChart from '../components/molecules/PriceChart';
import RulesSheet from '../components/molecules/RulesSheet';
import Screen from '../components/molecules/Screen';
import SegmentedControl from '../components/molecules/SegmentedControl';
import StockSummary from '../components/molecules/StockSummary';
import TodayStats from '../components/molecules/TodayStats';
import Toast from '../components/molecules/Toast';
import { useFocusReload } from '../hooks/useFocusReload';
import { useWatchlists } from '../hooks/useHomeData';
import { useSessionLimits } from '../hooks/useOrderData';
import { useBars, useInstrument, usePosition, useQuote, useTodaySession } from '../hooks/useStockData';
import { useWatchlistToggle } from '../hooks/useWatchlistToggle';
import { texts } from '../i18n/texts';
import { useAccountStore } from '../store/useAccountStore';
import { cardMargin, space, useTheme } from '../theme';
import { formatShortDate, formatTimeWib } from '../utils/datetime';
import {
  barForDate,
  chartPeriods,
  chartPoints,
  dayChange,
  DEFAULT_PERIOD,
  isPriceDelayed,
  jakartaDate,
  latestPricedBar,
  tradingRulesRows,
} from '../utils/market';

/**
 * Detail saham (frame I3/I3b, I3c, S4, S5), satu kartu per bagian seperti di web: harga, grafik harga harian (lilin
 * atau garis), posisi, statistik, dan aturan perdagangan. Data: GET /instruments/{id}, /quote, /bars,
 * /market/sessions/today, posisi dari /positions + /performance, dan pantauan.
 * Perubahan harga dan statistik memakai hari bursa terakhir, jadi tetap ada saat libur atau sebelum buka.
 *
 * @returns {JSX.Element}
 */
export default function StockDetailScreen({ navigation, route }) {
  const { colors } = useTheme();
  const { instrumentId, symbol } = route.params;
  const accountId = useAccountStore((s) => s.activeAccountId);
  const paperRunId = useAccountStore((s) => s.activePaperRunId);

  const focusTick = useFocusReload();
  const [pullTick, setPullTick] = useState(0);
  const reloadKey = focusTick + pullTick;
  const [period, setPeriod] = useState(DEFAULT_PERIOD);
  const [chartKind, setChartKind] = useState('candle');
  const [isRulesOpen, setRulesOpen] = useState(false);

  const instrument = useInstrument(instrumentId);
  const quote = useQuote(instrumentId, reloadKey);
  const bars = useBars(instrumentId, period, reloadKey);
  const session = useTodaySession();
  const holding = usePosition(accountId, instrumentId, reloadKey);
  const watchlists = useWatchlists(reloadKey);
  const toggle = useWatchlistToggle(watchlists, instrumentId, (watchlistId) =>
    navigation.navigate('Main', { screen: 'Invest', params: { tab: 'market', list: 'watchlist', watchlistId } }),
  );

  const stock = instrument.data;
  const lastQuote = quote.data;
  const today = jakartaDate();
  const dayBar = latestPricedBar(bars.data);
  const dayLabel = dayBar && dayBar.sessionDate !== today ? formatShortDate(dayBar.sessionDate) : null;
  const isOffline = Boolean(quote.error) && Boolean(lastQuote);
  const isQuoteOld = isOffline || isPriceDelayed(lastQuote, session.data);
  const change = isOffline ? null : dayChange(lastQuote, dayBar, session.data);
  const limits = useSessionLimits(
    {
      accountId,
      paperRunId,
      instrumentId,
      side: 'BUY',
      lotSize: stock?.lotSize,
      lastPrice: lastQuote?.lastPrice ?? null,
      todayBar: barForDate(bars.data, today),
      bars,
      session,
    },
    reloadKey,
  );
  const canSell = holding.data?.position.sellableQuantity !== 0;
  const isSuspended = stock?.status === 'SUSPENDED' || lastQuote?.tradingStatus === 'SUSPENDED';
  const isHalted = lastQuote?.tradingStatus === 'HALTED';
  const periods = chartPeriods();
  const periodLabel = periods.find((item) => item.key === period)?.label ?? '';
  const openOrder = (side) => navigation.navigate('OrderForm', { side, instrumentId, symbol: stock?.symbol ?? symbol });

  // Order saat status bukan TRADING masih terbuka (MB-D13, guide §13.5): app tidak memblokir,
  // hanya memberi tahu lewat Notice; server yang menolak bila perlu.

  const header = (
    <AppHeader
      variant="stack"
      title={stock?.symbol ?? symbol}
      onBack={() => navigation.goBack()}
      rightAction={
        !(watchlists.error && !watchlists.data)
          ? {
              icon: toggle.isSaved ? 'star-fill' : 'star',
              label: toggle.isSaved ? texts.removeFromWatchlist : texts.addToWatchlist,
              onPress: toggle.toggle,
              disabled: toggle.isBusy || watchlists.isLoading,
            }
          : undefined
      }
    />
  );

  if (!stock && instrument.error) {
    const isMissing = instrument.error.status === 404;
    return (
      <Screen header={header} contentTop={16}>
        {isMissing ? (
          <EmptyState
            icon="warning-circle"
            title={texts.stockNotFoundTitle}
            body={texts.stockNotFoundBody}
            actionLabel={texts.back}
            onAction={() => navigation.goBack()}
          />
        ) : (
          <InlineError title={texts.stockErrorTitle} error={instrument.error} onRetry={instrument.refetch} />
        )}
      </Screen>
    );
  }

  const rulesRows = tradingRulesRows({
    instrument: stock,
    lastPrice: lastQuote?.lastPrice ?? null,
    limits,
    session: session.data,
    formatTime: formatTimeWib,
  });

  return (
    <>
      <Screen
        noBottomInset
        fullWidth
        header={header}
        refreshControl={
          <RefreshControl
            refreshing={pullTick > 0 && (quote.isLoading || bars.isLoading)}
            onRefresh={() => setPullTick((tick) => tick + 1)}
            tintColor={colors.primaryInk}
          />
        }
        footer={
          <BottomActionBar reason={!stock ? texts.loadingRulesReason : canSell ? null : texts.nothingToSell}>
            {/* Frame I3: Jual (kiri) hanya bila punya posisi; Beli (kanan) selalu ada. */}
            {holding.data ? (
              <Button
                flex
                variant="secondary"
                title={texts.sell}
                disabled={!stock || !canSell}
                onPress={() => openOrder('SELL')}
              />
            ) : null}
            <Button flex variant="primary" title={texts.buy} disabled={!stock} onPress={() => openOrder('BUY')} />
          </BottomActionBar>
        }
      >
        <View style={styles.sections}>
          {toggle.message ? <Toast message={toggle.message} onHide={toggle.clearMessage} /> : null}

          {isSuspended || isHalted || isOffline ? (
            <View style={styles.notice}>
              {isSuspended ? <Notice kind="warning" title={texts.suspendedTitle} body={texts.suspendedBody} /> : null}
              {!isSuspended && isHalted ? (
                <Notice kind="warning" title={texts.haltedTitle} body={texts.haltedBody} />
              ) : null}
              {isOffline ? <Notice kind="offline" title={texts.offlineTitle} body={texts.offlineBody} /> : null}
            </View>
          ) : null}

          {!lastQuote && quote.error && quote.error.code !== 'QUOTE_NOT_FOUND' ? (
            <InlineError title={texts.stockErrorTitle} error={quote.error} onRetry={quote.refetch} />
          ) : (
            <Card>
              <StockSummary
                avatar={<Avatar name={stock?.symbol ?? symbol} size={48} />}
                symbol={stock?.symbol ?? symbol}
                name={stock?.name ?? ''}
                lastPrice={lastQuote?.lastPrice ?? null}
                change={change}
                changeDay={dayLabel ?? texts.today}
                observedAt={lastQuote?.observedAt ?? null}
                isOld={isQuoteOld}
              />
            </Card>
          )}

          <Card>
            <View accessibilityRole="header">
              <AppText variant="section">{texts.chartTitle}</AppText>
            </View>
            <SegmentedControl
              label={texts.chartKindLabel}
              items={[
                { key: 'candle', label: texts.chartKindCandle },
                { key: 'line', label: texts.chartKindLine },
              ]}
              value={chartKind}
              onChange={setChartKind}
            />
            <PriceChart
              points={bars.data ? chartPoints(bars.data) : null}
              kind={chartKind}
              lastPrice={lastQuote?.lastPrice ?? null}
              isLoading={bars.isLoading}
              error={bars.error}
              onRetry={bars.refetch}
              accessibilityLabel={texts.chartLabel(stock?.symbol ?? symbol, periodLabel)}
            />
            <PeriodSelector
              options={periods}
              value={period}
              onChange={setPeriod}
              accessibilityLabel={texts.periodLabel}
            />
          </Card>

          {holding.data ? (
            <Card flush>
              <PositionSummary position={holding.data.position} holding={holding.data.holding} />
            </Card>
          ) : null}

          <TodayStats
            dayBar={dayBar}
            dayLabel={dayLabel}
            bars={bars.data}
            periodLabel={periodLabel}
            tradingStatus={lastQuote?.tradingStatus}
            lastPrice={lastQuote?.lastPrice ?? null}
          />

          <Card flush>
            <LinkRow title={texts.rulesTitle} subtitle={texts.rulesSubtitle} onPress={() => setRulesOpen(true)} />
          </Card>

          <View style={styles.note}>
            <AppText variant="caption" color={colors.ink3}>
              {texts.syntheticNote}
            </AppText>
          </View>
        </View>
      </Screen>

      <RulesSheet
        visible={isRulesOpen}
        onClose={() => setRulesOpen(false)}
        title={texts.rulesSheetTitle(stock?.symbol ?? symbol)}
        rows={rulesRows}
      />
    </>
  );
}

const styles = StyleSheet.create({
  sections: {
    gap: space.s12,
    paddingTop: space.s12,
    paddingHorizontal: cardMargin,
  },
  notice: {
    gap: space.s8,
  },
  note: {
    paddingHorizontal: space.s8,
  },
});
