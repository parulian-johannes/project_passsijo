import { useAuthStore } from '../store/useAuthStore';
import { useUnreadCount } from './useHomeData';

/**
 * Isi AppBar yang sama di kelima tab: inisial pengguna, jumlah notifikasi belum dibaca, dan tujuannya.
 *
 * @param {any} navigation
 * @param {number} reloadKey
 */
export function useAppBar(navigation, reloadKey) {
  const name = useAuthStore((s) => s.user?.username ?? null);
  const unread = useUnreadCount(reloadKey);
  return {
    name,
    unreadCount: unread.data ?? 0,
    onPressNotifications: () => navigation.navigate('Notifications'),
    onPressProfile: () => navigation.navigate('Profile'),
  };
}
