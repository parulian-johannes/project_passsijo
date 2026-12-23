import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { texts } from '../i18n/texts';
import { addWatchlistItem, createWatchlist, removeWatchlistItem } from '../services/watchlistService';
import { errorMessage } from '../utils/errors';
import { DEFAULT_LIST_NAME, listsWith, mainList } from '../utils/watchlists';

/**
 * Simpan/hapus saham di pantauan, untuk banyak baris sekaligus (frame I1, I4b/I4c), dengan aturan yang sama
 * seperti web:
 * - belum ada di daftar mana pun: disimpan ke "Pantauan Utama" atau daftar tertua; daftar dibuat dulu bila belum ada;
 * - ada di satu daftar: dihapus dari daftar itu;
 * - ada di beberapa daftar: tidak ada yang dihapus diam-diam, pengguna diajak membuka daftarnya.
 * Bila satu daftar sedang dibuka (`openList`), bintang hanya mengubah daftar itu.
 * Tanpa update optimistis: bintang berubah setelah server menjawab dan daftar dimuat ulang. Tambah/hapus idempoten.
 *
 * @param {ReturnType<typeof import('./useHomeData').useWatchlists>} watchlists
 * @param {{ openList?: import('../services/watchlistService').Watchlist|null,
 *   onManage: (watchlistId: number) => void }} options `onManage` menerima daftar pertama yang berisi saham itu.
 * @returns {{ isSaved: (instrumentId: number) => boolean, busyId: number|null,
 *   toggle: (instrumentId: number) => void, message: string|null, clearMessage: () => void }}
 */
export function useWatchlistEditor(watchlists, { openList = null, onManage }) {
  const [busyId, setBusyId] = useState(null);
  const [message, setMessage] = useState(null);
  const controller = useRef(null);
  const { data: lists, refetch } = watchlists;

  useEffect(() => () => controller.current?.abort(), []);

  const holdersOf = (instrumentId) => listsWith(openList ? [openList] : lists, instrumentId);

  async function save(instrumentId, holder) {
    controller.current = new AbortController();
    const { signal } = controller.current;
    setBusyId(instrumentId);
    try {
      if (holder) {
        await removeWatchlistItem(holder.watchlistId, instrumentId, signal);
        setMessage(texts.removedFromWatchlist(holder.name));
      } else {
        const target = openList ?? mainList(lists) ?? (await createWatchlist(DEFAULT_LIST_NAME, signal));
        await addWatchlistItem(target.watchlistId, instrumentId, signal);
        setMessage(texts.addedToWatchlist(target.name));
      }
      refetch();
    } catch (failure) {
      if (failure.name !== 'AbortError') Alert.alert(texts.watchlistSaveError, errorMessage(failure));
    } finally {
      if (!signal.aborted) setBusyId(null);
    }
  }

  function toggle(instrumentId) {
    if (busyId != null) return;
    const holders = holdersOf(instrumentId);
    if (holders.length <= 1) {
      save(instrumentId, holders[0] ?? null);
      return;
    }
    Alert.alert(texts.watchlistSeveralTitle, texts.watchlistSeveralBody(holders.map((list) => list.name).join(', ')), [
      { text: texts.cancel, style: 'cancel' },
      { text: texts.watchlistOpen, onPress: () => onManage(holders[0].watchlistId) },
    ]);
  }

  const clearMessage = useCallback(() => setMessage(null), []);
  return { isSaved: (id) => holdersOf(id).length > 0, busyId, toggle, message, clearMessage };
}

/**
 * Bintang pantauan untuk satu saham (Detail saham).
 *
 * @param {ReturnType<typeof import('./useHomeData').useWatchlists>} watchlists
 * @param {number} instrumentId
 * @param {(watchlistId: number) => void} onManage Membuka daftar pantauan itu di Pasar.
 * @returns {{ isSaved: boolean, isBusy: boolean, toggle: () => void, message: string|null, clearMessage: () => void }}
 */
export function useWatchlistToggle(watchlists, instrumentId, onManage) {
  const editor = useWatchlistEditor(watchlists, { onManage });
  return {
    isSaved: editor.isSaved(instrumentId),
    isBusy: editor.busyId != null,
    toggle: () => editor.toggle(instrumentId),
    message: editor.message,
    clearMessage: editor.clearMessage,
  };
}
