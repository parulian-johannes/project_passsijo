import { Pressable, StyleSheet } from 'react-native';
import { space, useTheme } from '../../theme';
import { supportStatus } from '../../utils/support';
import AppText from '../atoms/AppText';
import StatusPill from '../atoms/StatusPill';

/**
 * Satu kasus bantuan (frame A8 "Kasus Anda"): subjek tebal, baris status bertanggal, label status di kanan.
 *
 * @param {object} props
 * @param {import('../../services/supportService').SupportCase} props.item
 * @param {() => void} props.onPress
 * @returns {JSX.Element}
 */
export default function SupportCaseRow({ item, onPress }) {
  const { colors, styles } = useTheme(makeStyles);
  const status = supportStatus(item);
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${item.subject}. ${status.line}. ${status.label}`}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <AppText variant="bodyStrong" numberOfLines={2}>
        {item.subject}
      </AppText>
      <AppText variant="small" color={colors.ink2}>
        {status.line}
      </AppText>
      <StatusPill label={status.label} tone={status.tone} icon={status.icon} />
    </Pressable>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  /** Baris 16/20 seperti daftar Dokumen: status di bawah, supaya judul memakai seluruh lebar. */
  row: {
    minHeight: 72,
    gap: space.s4,
    paddingVertical: space.s16,
    paddingHorizontal: space.s20,
    backgroundColor: colors.panel,
  },
  pressed: {
    backgroundColor: colors.bg,
  },
});
