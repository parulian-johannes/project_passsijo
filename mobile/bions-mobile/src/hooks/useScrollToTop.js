import { useEffect, useRef } from 'react';

/**
 * Daftar yang kembali ke atas saat tab yang sedang terbuka ditekan lagi: tab bawah (event `tabPress`) atau tab atas
 * di Investasi (`reselectTick` naik).
 *
 * @param {any} navigation
 * @param {number} reselectTick
 * @returns {import('react').RefObject<import('react-native').FlatList>} Pasang sebagai `ref` FlatList.
 */
export function useScrollToTop(navigation, reselectTick) {
  const list = useRef(null);
  const seen = useRef(reselectTick);

  useEffect(
    () =>
      navigation.addListener('tabPress', () => {
        if (navigation.isFocused()) list.current?.scrollToOffset({ offset: 0, animated: true });
      }),
    [navigation],
  );

  useEffect(() => {
    if (seen.current === reselectTick) return;
    seen.current = reselectTick;
    list.current?.scrollToOffset({ offset: 0, animated: true });
  }, [reselectTick]);

  return list;
}
