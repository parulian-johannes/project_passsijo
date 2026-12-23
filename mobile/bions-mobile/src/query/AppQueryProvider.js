import { useEffect } from 'react';
import { AppState } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { focusManager, onlineManager, QueryClientProvider } from '@tanstack/react-query';
import { isFirebaseBackend } from '../firebase/config';
import { isConnected } from './connection';
import { queryClient } from './queryClient';

// Backend BIONS di jaringan lokal tetap bisa dipakai tanpa internet, jadi internet hanya diperiksa untuk Firebase.
NetInfo.configure({ reachabilityShouldRun: () => isFirebaseBackend });

// Satu pendengar jaringan untuk seluruh app; dilepas oleh onlineManager lewat fungsi yang dikembalikan.
onlineManager.setEventListener((setOnline) =>
  NetInfo.addEventListener((net) => {
    const online = isConnected(net, isFirebaseBackend);
    if (online !== null) setOnline(online);
  }),
);

/**
 * Menghubungkan cache data server dengan HP (guide v1.3 §9.2): kembali ke app memuat ulang data yang sudah lama di
 * layar yang sedang dilihat, dan request yang tertunda karena offline berjalan begitu tersambung.
 *
 * @param {{ children: import('react').ReactNode }} props
 * @returns {JSX.Element}
 */
export function AppQueryProvider({ children }) {
  useEffect(() => {
    const update = (state) => focusManager.setFocused(state === 'active');
    const change = AppState.addEventListener('change', update);
    // Saat baru dibuka, HP bisa belum tahu keadaannya ('unknown' atau null): dibiarkan sampai ada kabar.
    if (['active', 'background', 'inactive'].includes(AppState.currentState)) update(AppState.currentState);
    return () => change.remove();
  }, []);
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
