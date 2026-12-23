import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { radius, space, textStyle, useTheme } from '../../theme';
import AppText from './AppText';

/**
 * Kolom teks banyak baris (frame C4 "Postingan baru", A8 pesan bantuan): garis tealLine saat fokus,
 * garis merah bila ada error. Label hanya untuk pembaca layar kecuali `showLabel`.
 *
 * @param {object} props
 * @param {string} props.label
 * @param {string} props.value
 * @param {(text: string) => void} props.onChangeText
 * @param {string} [props.placeholder]
 * @param {string|null} [props.error]
 * @param {boolean} [props.editable=true]
 * @param {number} [props.minHeight=140]
 * @param {boolean} [props.showLabel=false]
 * @param {boolean} [props.autoFocus=false]
 * @returns {JSX.Element}
 */
export default function TextArea({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  editable = true,
  minHeight = 140,
  showLabel = false,
  autoFocus = false,
}) {
  const { colors, styles, textScale } = useTheme(makeStyles);
  const [isFocused, setFocused] = useState(false);
  return (
    <View style={styles.wrapper}>
      {showLabel ? (
        <AppText variant="small" color={colors.ink2}>
          {label}
        </AppText>
      ) : null}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.ink3}
        multiline
        textAlignVertical="top"
        editable={editable}
        autoFocus={autoFocus}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        accessibilityLabel={label}
        style={[
          textStyle('body', textScale),
          styles.input,
          { minHeight },
          isFocused && styles.focused,
          error ? styles.error : null,
          !editable && styles.disabled,
        ]}
      />
      {error ? (
        <View accessibilityRole="alert">
          <AppText variant="caption" color={colors.loss}>
            {error}
          </AppText>
        </View>
      ) : null}
    </View>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  wrapper: {
    gap: space.s8,
  },
  input: {
    paddingVertical: space.s12,
    paddingHorizontal: space.s16,
    borderWidth: 1,
    borderColor: colors.ink3,
    borderRadius: radius.r12,
    backgroundColor: colors.panel,
    color: colors.ink,
  },
  focused: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  error: {
    borderColor: colors.loss,
  },
  disabled: {
    backgroundColor: colors.bg,
  },
});
