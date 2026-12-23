import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../theme';
import { toInitials } from '../../utils/user';
import AppText from './AppText';

/**
 * Avatar inisial seperti di web: lingkaran hijau tua dengan inisial putih, sama di tema terang dan gelap.
 * Dekoratif: pembaca layar membaca label dari elemen induknya.
 *
 * @param {object} props
 * @param {string|null|undefined} props.name
 * @param {number} [props.size=36]
 * @returns {JSX.Element}
 */
export default function Avatar({ name, size = 36 }) {
  const { colors } = useTheme();
  return (
    <View
      style={[styles.avatar, { width: size, height: size, borderRadius: size / 2, backgroundColor: colors.tealDeep }]}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
    >
      <AppText variant={size > 48 ? 'heading' : 'captionStrong'} color={colors.onDeep}>
        {toInitials(name)}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
