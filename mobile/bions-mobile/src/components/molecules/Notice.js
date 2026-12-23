import { StyleSheet, View } from 'react-native';
import { radius, space, useTheme } from '../../theme';
import AppText from '../atoms/AppText';
import Button from '../atoms/Button';
import Icon from '../atoms/Icon';

const makeKinds = (colors) => ({
  info: { bg: colors.primarySoft, fg: colors.primaryInk, icon: 'info', titleColor: colors.ink },
  warning: { bg: colors.warningSoft, fg: colors.warning, icon: 'warning', titleColor: colors.warning },
  error: { bg: colors.lossSoft, fg: colors.loss, icon: 'warning-circle', titleColor: colors.ink },
  stale: { bg: colors.warningSoft, fg: colors.warning, icon: 'clock-counter-clockwise', titleColor: colors.ink },
  offline: { bg: colors.disabled, fg: colors.ink2, icon: 'wifi-slash', titleColor: colors.ink },
});

/**
 * Pemberitahuan (komponen "Jenis=Info/Peringatan/Galat/Basi/Offline" di file v2):
 * ikon 20, judul 13 tebal, isi 13. Diumumkan ke pembaca layar sebagai alert.
 *
 * @param {object} props
 * @param {'info'|'warning'|'error'|'stale'|'offline'} props.kind
 * @param {string} props.title
 * @param {string} [props.body]
 * @param {{ label: string, onPress: () => void }} [props.action] Mis. "Coba lagi" pada pemberitahuan basi.
 * @returns {JSX.Element}
 */
export default function Notice({ kind, title, body, action }) {
  const { colors } = useTheme();
  const kinds = makeKinds(colors);
  const style = kinds[kind] ?? kinds.info;
  return (
    <View style={[styles.box, { backgroundColor: style.bg }]} accessibilityRole="alert">
      <Icon name={style.icon} size={20} color={style.fg} />
      <View style={styles.text}>
        <AppText variant="label" color={style.titleColor}>
          {title}
        </AppText>
        {body ? (
          <AppText variant="small" color={colors.ink2}>
            {body}
          </AppText>
        ) : null}
        {action ? (
          <View style={styles.action}>
            <Button title={action.label} variant="link" onPress={action.onPress} />
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    gap: space.s12,
    paddingVertical: space.s16,
    paddingHorizontal: space.s16,
    borderRadius: radius.r12,
  },
  text: {
    flex: 1,
    gap: space.s4,
  },
  /** Tombol tautan rata kiri dengan teks; tinggi sentuhnya tetap 48 dari Button. */
  action: {
    alignItems: 'flex-start',
    marginLeft: -space.s12,
    marginBottom: -space.s12,
  },
});
