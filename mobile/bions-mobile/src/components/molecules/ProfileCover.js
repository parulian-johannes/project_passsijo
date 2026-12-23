import { Image, StyleSheet, View } from 'react-native';
import { radius, useTheme } from '../../theme';
import { coverName } from '../../utils/profile';

/** Gambar yang sama dengan sampul profil di web (frontend/public/assets/illustrations). */
const COVERS = {
  portofolio: { surface: 'surfaceButter', image: require('../../../assets/illustrations/portofolio-hero.webp') },
  beranda: { surface: 'surfaceLime', image: require('../../../assets/illustrations/beranda-hero.webp') },
  pasar: { surface: 'surfaceSky', image: require('../../../assets/illustrations/pasar-hero.webp') },
  order: { surface: 'surfacePeach', image: require('../../../assets/illustrations/daftar-order.webp') },
};
/** Semua gambar sampul berukuran 1360 × 595–600. */
const IMAGE_RATIO = 1360 / 595;

/**
 * Sampul di atas kartu profil. Hiasan, jadi dilewati pembaca layar. Tanpa handle (belum punya profil atau masih
 * dimuat) hanya bidang warna setinggi sampul.
 *
 * @param {object} props
 * @param {string|null} [props.handle]
 * @param {string|null} [props.coverCode] Sampul yang dipilih pemiliknya.
 * @param {'card'|'page'} [props.size='card']
 * @returns {JSX.Element}
 */
export default function ProfileCover({ handle = null, coverCode = null, size = 'card' }) {
  const { colors } = useTheme();
  const cover = handle ? COVERS[coverName(handle, coverCode)] : null;
  const height = size === 'page' ? 128 : 96;
  return (
    <View
      style={[styles.cover, { height, backgroundColor: cover ? colors[cover.surface] : colors.primarySoft }]}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
    >
      {cover ? (
        <Image
          source={cover.image}
          style={[styles.image, { height, width: height * IMAGE_RATIO }]}
          resizeMode="contain"
          accessible={false}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  cover: {
    overflow: 'hidden',
    borderTopLeftRadius: radius.card,
    borderTopRightRadius: radius.card,
  },
  image: {
    position: 'absolute',
    right: 0,
    bottom: 0,
  },
});
