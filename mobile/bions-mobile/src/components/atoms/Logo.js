import { Image } from 'react-native';
import { useTheme } from '../../theme';

/** Berkas yang sama dengan logo di web (frontend/public/assets/brand). */
const files = {
  light: require('../../../assets/bions-logo-full.png'),
  dark: require('../../../assets/bions-logo-white.png'),
};
const RATIO = 790 / 309;

/**
 * Logo BIONS. Di tema gelap memakai versi putih karena tulisan hijau tuanya tidak terbaca di atas latar gelap.
 *
 * @param {object} props
 * @param {number} [props.height=28]
 * @returns {JSX.Element}
 */
export default function Logo({ height = 28 }) {
  const { scheme } = useTheme();
  return (
    <Image
      source={files[scheme]}
      style={{ height, width: Math.round(height * RATIO) }}
      resizeMode="contain"
      accessibilityRole="image"
      accessibilityLabel="BIONS"
      accessibilityIgnoresInvertColors
    />
  );
}
