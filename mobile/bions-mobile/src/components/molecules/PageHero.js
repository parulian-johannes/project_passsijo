import { StyleSheet, View } from 'react-native';
import { texts } from '../../i18n/texts';
import { cardMargin, radius, space, useTheme } from '../../theme';
import AppText from '../atoms/AppText';

/**
 * Judul halaman seperti di web pada lebar HP: panel berwarna dengan judul, satu kalimat pengantar, dan kotak akun yang
 * sedang ditampilkan. Tanpa `surface` hanya judul dan kalimat di atas latar halaman (Dana virtual, Dokumen, ...).
 * Kotak akun hanya keterangan: pengguna punya satu akun, jadi tidak ada yang dipilih.
 *
 * @param {object} props
 * @param {string} props.title
 * @param {string} [props.intro]
 * @param {'surfaceLime'|'surfaceSky'|'surfaceButter'|'surfacePeach'|'surfaceLavender'|'surfaceBlush'} [props.surface]
 * @param {{ name: string, detail: string|null }|null} [props.account]
 * @param {import('react').ReactNode} [props.children] Isi tambahan di bawah kalimat pengantar.
 * @returns {JSX.Element}
 */
export default function PageHero({ title, intro, surface, account = null, children }) {
  const { colors, styles } = useTheme(makeStyles);
  return (
    <View style={[styles.hero, surface ? [styles.panel, { backgroundColor: colors[surface] }] : styles.plain]}>
      <View style={styles.text}>
        <View accessibilityRole="header">
          <AppText variant="page" fit={!title.includes(' ')}>
            {title}
          </AppText>
        </View>
        {intro ? <AppText color={colors.ink2}>{intro}</AppText> : null}
      </View>
      {account ? (
        <View
          style={styles.account}
          accessible
          accessibilityLabel={[`${texts.accountShown}: ${account.name}`, account.detail].filter(Boolean).join(', ')}
        >
          <AppText variant="bodyStrong">{account.name}</AppText>
          {account.detail ? (
            <AppText variant="small" color={colors.ink2}>
              {account.detail}
            </AppText>
          ) : null}
        </View>
      ) : null}
      {children}
    </View>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    hero: {
      gap: space.s16,
    },
    panel: {
      marginHorizontal: cardMargin,
      marginTop: space.s8,
      paddingVertical: space.s32,
      paddingHorizontal: space.s24,
      borderRadius: radius.hero,
    },
    plain: {
      paddingTop: space.s16,
      paddingHorizontal: space.s20,
    },
    text: {
      gap: space.s4,
    },
    account: {
      alignSelf: 'flex-start',
      maxWidth: '100%',
      paddingVertical: space.s8,
      paddingHorizontal: space.s16,
      borderWidth: 1,
      borderColor: colors.ink3,
      borderRadius: radius.r12,
      backgroundColor: colors.panel,
    },
  });
