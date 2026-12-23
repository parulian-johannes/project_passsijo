import { Platform, StyleSheet, View } from 'react-native';
import { cardMargin, radius, space, useTheme } from '../../theme';

/**
 * Kartu seperti di web: latar panel, sudut 24, bayangan tipis. Tidak bisa ditekan.
 *
 * @param {object} props
 * @param {import('react').ReactNode} props.children Isi kartu.
 * @param {boolean} [props.flush=false] Tanpa padding: isi berupa baris yang mengatur padding sendiri.
 * @param {boolean} [props.inset=false] Beri jarak dari tepi layar (untuk isi Screen `fullWidth`).
 * @returns {JSX.Element}
 */
export default function Card({ children, flush = false, inset = false }) {
  const { styles } = useTheme(makeStyles);
  return <View style={[styles.card, !flush && styles.padded, inset && styles.inset]}>{children}</View>;
}

const makeStyles = (colors) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.panel,
      borderRadius: radius.card,
      ...Platform.select({
        ios: { shadowColor: colors.scrim, shadowOpacity: 0.06, shadowRadius: 3, shadowOffset: { width: 0, height: 1 } },
        android: { elevation: 1 },
      }),
    },
    padded: {
      padding: space.s20,
      gap: space.s12,
    },
    inset: {
      marginHorizontal: cardMargin,
    },
  });
