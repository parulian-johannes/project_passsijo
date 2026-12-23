import { StyleSheet, View } from 'react-native';
import { texts } from '../../i18n/texts';
import { radius, space, useTheme } from '../../theme';
import AppText from '../atoms/AppText';

const STATS = ['followers', 'following', 'posts'];

/**
 * Tiga angka publik sebuah profil: pengikut, mengikuti, dan postingan terbit. Selama belum diketahui tampil "–",
 * bukan 0.
 *
 * @param {object} props
 * @param {{ followers: number, following: number, posts: number }|null|undefined} props.stats
 * @returns {JSX.Element}
 */
export default function ProfileStats({ stats }) {
  const { colors, styles } = useTheme(makeStyles);
  return (
    <View style={styles.row}>
      {STATS.map((key) => {
        const value = stats ? texts.profileCount(stats[key]) : '–';
        return (
          <View
            key={key}
            style={styles.tile}
            accessible
            accessibilityLabel={`${texts.profileStats[key]}: ${stats ? value : texts.profileCountUnknown}`}
          >
            <AppText variant="headerTitle" align="center" fit>
              {value}
            </AppText>
            <AppText variant="caption" color={colors.ink2} align="center" fit>
              {texts.profileStats[key]}
            </AppText>
          </View>
        );
      })}
    </View>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      gap: space.s8,
    },
    tile: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: space.s12,
      paddingHorizontal: space.s4,
      borderRadius: radius.r12,
      backgroundColor: colors.bg,
    },
  });
