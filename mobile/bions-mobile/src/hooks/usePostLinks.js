import { useInstrumentDirectory } from './useCommunityData';

/**
 * Tujuan tautan di kartu postingan: halaman saham, riset, dan profil penulis. Dipakai feed, detail, dan halaman profil.
 *
 * @param {any} navigation
 * @returns {{ symbolAction: (symbol: string) => (() => void) | null,
 *   openResearch: (link: import('../services/communityService').ResearchLink) => void,
 *   openAuthor: (author: import('../services/communityService').PostAuthor) => void }}
 *   `symbolAction` null bila saham tidak ada di daftar pasar simulasi.
 */
export function usePostLinks(navigation) {
  const directory = useInstrumentDirectory();
  return {
    symbolAction: (symbol) => {
      const instrument = directory.data?.find((item) => item.symbol === symbol);
      return instrument
        ? () => navigation.navigate('StockDetail', { instrumentId: instrument.instrumentId, symbol })
        : null;
    },
    openResearch: ({ documentId, title }) => navigation.navigate('ResearchDetail', { documentId, title }),
    openAuthor: ({ handle }) => navigation.navigate('PublicProfile', { handle }),
  };
}
