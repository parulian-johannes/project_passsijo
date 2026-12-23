/** Jarak volume tertinggi dari dasar strip volume, supaya hari tanpa volume tetap berbeda dari hari kecil. */
const MIN_BAR = 1;
const MAX_CANDLE_WIDTH = 14;

/**
 * Letak titik, lilin, dan batang volume dalam piksel. Satu hari menempati satu lajur dengan lebar sama, jadi titik
 * garis, lilin, dan batang volumenya segaris. Harga dibandingkan sebagai BigInt; Number hanya untuk piksel.
 *
 * @param {ReturnType<typeof import('./market').chartPoints>} points Minimal satu titik.
 * @param {{ kind: 'candle'|'line', width: number, top: number, bottom: number, volumeHeight: number,
 *   lastCents?: bigint|null }} area `lastCents`: harga terakhir dari quote, ikut menentukan rentang sumbu.
 */
export function chartLayout(points, { kind, width, top, bottom, volumeHeight, lastCents = null }) {
  const isCandle = kind === 'candle';
  let min = lastCents;
  let max = lastCents;
  for (const point of points) {
    const values = isCandle ? [point.lowCents, point.highCents, point.openCents, point.cents] : [point.cents];
    for (const value of values) {
      if (value === null) continue;
      if (min === null || value < min) min = value;
      if (max === null || value > max) max = value;
    }
  }
  const range = max - min;
  const yOf = (cents) => {
    const ratio = range === 0n ? 0.5 : Number(((cents - min) * 10000n) / range) / 10000;
    return bottom - ratio * (bottom - top);
  };
  const slot = width / points.length;
  const candleWidth = Math.min(Math.max(slot * 0.6, 1), MAX_CANDLE_WIDTH);
  const maxVolume = Math.max(0, ...points.map((point) => point.volume ?? 0));

  return {
    slot,
    candleWidth,
    lastY: lastCents === null ? null : yOf(lastCents),
    ticks: [max, min + range / 2n, min].map((cents) => ({ cents, y: yOf(cents) })),
    /** Garis: naik bila penutupan terakhir tidak di bawah pembukaan pertama di periode ini (sama dengan web). */
    isUp: points[points.length - 1].cents >= (points[0].openCents ?? points[0].cents),
    items: points.map((point, index) => {
      const open = point.openCents ?? point.cents;
      const openY = yOf(isCandle ? open : point.cents);
      const closeY = yOf(point.cents);
      return {
        x: slot * (index + 0.5),
        y: closeY,
        isUp: point.cents >= open,
        bodyTop: Math.min(openY, closeY),
        bodyHeight: Math.max(Math.abs(openY - closeY), 1.5),
        highY: isCandle && point.highCents !== null ? yOf(point.highCents) : Math.min(openY, closeY),
        lowY: isCandle && point.lowCents !== null ? yOf(point.lowCents) : Math.max(openY, closeY),
        volumeHeight:
          point.volume && maxVolume > 0 ? Math.max(MIN_BAR, (point.volume / maxVolume) * volumeHeight) : 0,
      };
    }),
  };
}

/** Hari di lajur yang disentuh; `x` di luar grafik memakai lajur paling tepi. */
export function indexAt(x, slot, count) {
  if (!(slot > 0)) return 0;
  return Math.min(count - 1, Math.max(0, Math.floor(x / slot)));
}
