import { Image, StyleSheet, View } from 'react-native';
import { radius, useTheme } from '../../theme';

const PICTURES = {
  learn: { surface: 'surfaceLavender', image: require('../../../assets/illustrations/beranda-pelajari.webp') },
  market: { surface: 'surfaceSky', image: require('../../../assets/illustrations/pasar-hero.webp') },
  company: { surface: 'surfaceButter', image: require('../../../assets/illustrations/beranda-evaluasi.webp') },
};
const BY_TYPE = { MARKET_BRIEF: 'market', SECTOR: 'market', COMPANY: 'company', DISCLOSURE: 'company' };
const HEIGHT = { card: 96, page: 160 };

/**
 * Sampul riset. Server tidak mengirim gambar riset, jadi gambarnya dari app dan dipilih dari jenis risetnya. Tingginya
 * tetap, supaya isi di bawahnya tidak bergeser saat gambar muncul. Hiasan: tidak dibacakan pembaca layar.
 *
 * @param {{ documentType: string, size?: 'card'|'page' }} props
 * @returns {JSX.Element}
 */
export default function ResearchCover({ documentType, size = 'card' }) {
  const { colors } = useTheme();
  const picture = PICTURES[BY_TYPE[documentType] ?? 'learn'];
  return (
    <View
      style={[
        styles.cover,
        { height: HEIGHT[size], backgroundColor: colors[picture.surface] },
        size === 'page' && styles.page,
      ]}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
    >
      <Image source={picture.image} style={styles.image} resizeMode="cover" accessible={false} />
    </View>
  );
}

const styles = StyleSheet.create({
  cover: {
    overflow: 'hidden',
  },
  page: {
    borderRadius: radius.card,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
