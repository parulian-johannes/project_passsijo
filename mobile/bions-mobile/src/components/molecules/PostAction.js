import { Pressable, StyleSheet } from 'react-native';
import { minTouchSize, space, useTheme } from '../../theme';
import AppText from '../atoms/AppText';
import Icon from '../atoms/Icon';

/**
 * Aksi kecil di bawah postingan dan balasan: ikon + teks (Suka, Balas, Laporkan).
 *
 * @param {object} props
 * @param {string} props.icon
 * @param {string} [props.iconColor]
 * @param {string} props.label
 * @param {() => void} props.onPress
 * @param {boolean} [props.disabled=false]
 * @param {boolean} [props.selected] Untuk aksi yang bisa menyala, mis. Suka.
 * @param {string} [props.hint]
 * @returns {JSX.Element}
 */
export default function PostAction({ icon, iconColor, label, onPress, disabled = false, selected, hint }) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={hint}
      accessibilityState={selected === undefined ? { disabled } : { disabled, selected }}
      style={({ pressed }) => [styles.action, (pressed || disabled) && styles.pressed]}
    >
      <Icon name={icon} size={20} color={iconColor ?? colors.ink2} />
      <AppText variant="small" color={colors.ink2}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  action: {
    minHeight: minTouchSize,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s8,
  },
  pressed: {
    opacity: 0.6,
  },
});
