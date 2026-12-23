import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { readCompactRows, saveCompactRows } from '../services/displayStorage';
import { useAuthStore } from './useAuthStore';
import { usePreferencesStore } from './usePreferencesStore';

/**
 * Keadaan tampilan yang hanya milik HP ini (panduan v1.3 §4.3 dan §9.1). Tidak pernah dikirim ke server.
 *
 * - `balanceVisible`: saldo sedang dibuka, untuk Beranda, Portofolio, dan Order. Hanya di memori: selalu mulai
 *   tertutup, dan hanya pengguna yang membukanya (tombol mata atau ketuk dua kali di kartu saldo). Tertutup lagi saat
 *   app tidak aktif (hooks/usePrivacyGuard), saat keluar atau berganti pengguna, dan saat pengaturan "Sembunyikan
 *   saldo" dinyalakan. Jawaban server yang datang belakangan tidak pernah membuka saldo.
 * - `prefs.compactRows`: baris daftar lebih rapat. Diingat di HP, juga setelah keluar.
 *
 * Ambil satu nilai per selector, mis. `useUiStore((s) => s.balanceVisible)`.
 */
export const useUiStore = create(
  immer((set) => ({
    balanceVisible: false,
    prefs: { compactRows: readCompactRows() },

    toggleBalance: () =>
      set((state) => {
        state.balanceVisible = !state.balanceVisible;
      }),
    hideBalance: () =>
      set((state) => {
        state.balanceVisible = false;
      }),
    /** @param {boolean} compactRows */
    setCompactRows: (compactRows) => {
      set((state) => {
        state.prefs.compactRows = compactRows;
      });
      saveCompactRows(compactRows);
    },
  })),
);

const { hideBalance } = useUiStore.getState();

useAuthStore.subscribe((state, previous) => {
  if (state.status !== previous.status || state.user?.userId !== previous.user?.userId) hideBalance();
});

usePreferencesStore.subscribe((state, previous) => {
  if (state.hideBalances && !previous.hideBalances) hideBalance();
});
