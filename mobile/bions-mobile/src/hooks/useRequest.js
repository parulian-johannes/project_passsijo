import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Pola baca data (guide §10.1): { data, error, isLoading, refetch, updatedAt }, ditambah `refreshQuietly` dan
 * `failures` untuk pembaruan otomatis (useAutoRefresh).
 *
 * - `key` adalah string primitif yang menggambarkan parameter (mis. "cash:1"); request diulang saat berubah.
 * - `enabled` false menunda request (mis. menunggu accountId).
 * - Data lama tetap disimpan saat muat ulang gagal, supaya layar bisa menampilkan state basi
 *   ("per <jam>") alih-alih mengganti saldo dengan 0 (guide §10.2).
 *
 * @template T
 * @param {(signal: AbortSignal) => Promise<T>} fetcher Fungsi async yang memanggil service.
 * @param {string} key
 * @param {{ enabled?: boolean, reloadKey?: number }} [options] reloadKey: naikkan untuk memuat ulang (mis. saat fokus).
 * @returns {{ data: T | null, error: any, isLoading: boolean, refetch: () => void, updatedAt: number | null,
 *   refreshQuietly: () => void, failures: number }} `refreshQuietly` memuat ulang tanpa menyalakan `isLoading`;
 *   `failures` jumlah kegagalan berturut-turut.
 */
export function useRequest(fetcher, key, { enabled = true, reloadKey = 0 } = {}) {
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;
  const [state, setState] = useState({ data: null, error: null, isLoading: enabled, updatedAt: null, failures: 0 });
  const [retryTick, setRetryTick] = useState(0);
  const isQuiet = useRef(false);

  useEffect(() => {
    if (!enabled) return undefined;
    const controller = new AbortController();
    if (!isQuiet.current) setState((previous) => ({ ...previous, isLoading: true }));
    isQuiet.current = false;

    async function run() {
      try {
        const data = await fetcherRef.current(controller.signal);
        if (!controller.signal.aborted) {
          setState({ data, error: null, isLoading: false, updatedAt: Date.now(), failures: 0 });
        }
      } catch (failure) {
        if (failure.name === 'AbortError' || controller.signal.aborted) return;
        setState((previous) => ({
          ...previous,
          error: failure,
          isLoading: false,
          failures: previous.failures + 1,
        }));
      }
    }

    run();
    return () => controller.abort();
  }, [key, enabled, reloadKey, retryTick]);

  const refetch = useCallback(() => setRetryTick((tick) => tick + 1), []);
  const refreshQuietly = useCallback(() => {
    isQuiet.current = true;
    setRetryTick((tick) => tick + 1);
  }, []);
  return { ...state, refetch, refreshQuietly };
}
