import { StyleSheet, View } from 'react-native';
import { cardMargin, radius, space, useTheme } from '../../theme';
import AppText from '../atoms/AppText';

/**
 * Wadah putih bersudut lengkung untuk daftar FlatList yang panjang (Pasar): baris tetap item FlatList
 * terpisah (virtualisasi jalan), tiap potongan memakai garis kiri-kanan, kepala dan kaki menutup sudut.
 * Pakai: ListBoxTop di ListHeaderComponent, ListBoxRow di renderItem, ListBoxLine sebagai pemisah,
 * ListBoxBottom di ListFooterComponent.
 */

/**
 * @param {{ title?: string|null, meta?: string|null }} props Judul opsional di kepala wadah.
 * @returns {JSX.Element}
 */
export function ListBoxTop({ title = null, meta = null }) {
  const { colors, styles } = useTheme(makeStyles);
  return (
    <View style={[styles.box, styles.top]}>
      {title ? (
        <View style={styles.head} accessibilityRole="header">
          <AppText variant="section">{title}</AppText>
          {meta ? (
            <AppText variant="caption" color={colors.ink3}>
              {meta}
            </AppText>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

/** @param {{ children: import('react').ReactNode }} props */
export function ListBoxRow({ children }) {
  const { styles } = useTheme(makeStyles);
  return <View style={styles.box}>{children}</View>;
}

/** Garis antarbaris, menjorok 20 dari kiri. */
export function ListBoxLine() {
  const { styles } = useTheme(makeStyles);
  return (
    <View style={styles.box}>
      <View style={styles.line} />
    </View>
  );
}

export function ListBoxBottom() {
  const { styles } = useTheme(makeStyles);
  return <View style={[styles.box, styles.bottom]} />;
}

const makeStyles = (colors) => StyleSheet.create({
  box: {
    marginHorizontal: cardMargin,
    backgroundColor: colors.panel,
  },
  top: {
    minHeight: space.s16,
    borderTopLeftRadius: radius.card,
    borderTopRightRadius: radius.card,
  },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: space.s20,
    paddingBottom: space.s4,
    paddingHorizontal: space.s20,
  },
  line: {
    height: 1,
    marginLeft: space.s20,
    backgroundColor: colors.line,
  },
  bottom: {
    height: space.s16,
    borderBottomLeftRadius: radius.card,
    borderBottomRightRadius: radius.card,
    marginBottom: space.s12,
  },
});
