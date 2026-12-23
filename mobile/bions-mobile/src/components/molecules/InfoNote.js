import { StyleSheet, View } from 'react-native';
import { radius, space, useTheme } from '../../theme';
import AppText from '../atoms/AppText';
import Icon from '../atoms/Icon';

/**
 * Catatan kecil berikon di kotak teal lembut, mis. aturan settle atau keterangan daftar.
 * Lebih ringan dari Notice: tanpa judul, tidak diumumkan sebagai alert.
 *
 * @param {object} props
 * @param {string} props.text
 * @param {string} [props.icon='info']
 * @returns {JSX.Element}
 */
export default function InfoNote({ text, icon = 'info' }) {
  const { colors, styles } = useTheme(makeStyles);
  return (
    <View style={styles.note}>
      <Icon name={icon} size={16} color={colors.primaryInk} />
      <View style={styles.flex}>
        <AppText variant="caption" color={colors.ink2}>
          {text}
        </AppText>
      </View>
    </View>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  note: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s8,
    paddingVertical: space.s12,
    paddingHorizontal: space.s12,
    borderRadius: radius.r12,
    backgroundColor: colors.primarySoft,
  },
  flex: {
    flex: 1,
  },
});
