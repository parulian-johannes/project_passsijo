import { Pressable, StyleSheet, View } from 'react-native';
import { texts } from '../../i18n/texts';
import { minTouchSize, space, useTheme } from '../../theme';
import AppText from '../atoms/AppText';
import Avatar from '../atoms/Avatar';
import Icon from '../atoms/Icon';
import Logo from '../atoms/Logo';

/**
 * Bilah atas lima tab, sama dengan header web di lebar HP: logo, aksi halaman (opsional), lonceng dengan jumlah belum
 * dibaca, dan avatar menuju Profil. Judul halaman ada di PageHero. Layar di atas tab memakai AppHeader.
 *
 * @param {object} props
 * @param {string|null|undefined} props.name Nama untuk inisial avatar.
 * @param {number} [props.unreadCount=0]
 * @param {() => void} props.onPressNotifications
 * @param {() => void} [props.onPressProfile] Kosong di tab Profil.
 * @param {{ icon: string, label: string, onPress: () => void }} [props.action] Aksi halaman, mis. cari saham.
 * @returns {JSX.Element}
 */
export default function AppBar({ name, unreadCount = 0, onPressNotifications, onPressProfile, action }) {
  const { colors, styles } = useTheme(makeStyles);
  return (
    <View style={styles.bar}>
      <Logo />
      <View style={styles.flex} />
      {action ? (
        <Pressable
          onPress={action.onPress}
          accessibilityRole="button"
          accessibilityLabel={action.label}
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
        >
          <Icon name={action.icon} size={24} />
        </Pressable>
      ) : null}
      <Pressable
        onPress={onPressNotifications}
        accessibilityRole="button"
        accessibilityLabel={texts.notificationsLabel(unreadCount)}
        style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
      >
        <Icon name="bell" size={24} />
        {unreadCount > 0 ? (
          <View style={styles.count}>
            <AppText variant="captionStrong" color={colors.onBright}>
              {unreadCount > 99 ? '99+' : String(unreadCount)}
            </AppText>
          </View>
        ) : null}
      </Pressable>
      {onPressProfile ? (
        <Pressable
          onPress={onPressProfile}
          accessibilityRole="button"
          accessibilityLabel={texts.profileLabel}
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
        >
          <Avatar name={name} />
        </Pressable>
      ) : null}
    </View>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    bar: {
      minHeight: 60,
      flexDirection: 'row',
      alignItems: 'center',
      gap: space.s4,
      paddingVertical: space.s4,
      paddingLeft: space.s20,
      paddingRight: space.s12,
      backgroundColor: colors.panel,
    },
    flex: {
      flex: 1,
    },
    iconButton: {
      width: minTouchSize,
      height: minTouchSize,
      alignItems: 'center',
      justifyContent: 'center',
    },
    pressed: {
      opacity: 0.6,
    },
    count: {
      position: 'absolute',
      top: space.s4,
      right: space.s4,
      minWidth: 18,
      minHeight: 18,
      paddingHorizontal: space.s4,
      borderRadius: 9,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.orange,
    },
  });
