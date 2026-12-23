import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { radius, space, textStyle, useTheme } from '../../theme';
import { formatPrice } from '../../utils/money';
import AppText from '../atoms/AppText';
import Icon from '../atoms/Icon';
import PresetChips from './PresetChips';

/** Tinggi kotak isian, sama dengan isian angka di form order. */
const BOX_HEIGHT = 68;

/**
 * Isian jumlah uang (komponen "Isian jumlah", frame I17): label, kotak dengan awalan "Rp", pilihan cepat,
 * bantuan, error. Nilai disimpan sebagai string angka (rupiah tanpa sen) dan ditampilkan dengan titik ribuan;
 * pemanggil yang membersihkan isinya (onlyDigits). Garis teal saat fokus, merah bila ada error.
 *
 * @param {object} props
 * @param {string} props.label
 * @param {string|null} [props.aside] Keterangan kecil di kanan label, mis. "Bisa ditarik Rp…".
 * @param {string} props.value Hanya angka, mis. "1000000".
 * @param {(text: string) => void} props.onChangeText
 * @param {Array<{ key: string, label: string, isActive: boolean, onPress: () => void }>} [props.presets]
 * @param {string} [props.presetsLabel]
 * @param {string|null} [props.help]
 * @param {string|null} [props.error]
 * @param {boolean} [props.editable=true]
 * @returns {JSX.Element}
 */
export default function AmountField({
  label,
  aside = null,
  value,
  onChangeText,
  presets = [],
  presetsLabel,
  help,
  error,
  editable = true,
}) {
  const { colors, styles, textScale } = useTheme(makeStyles);
  const [isFocused, setFocused] = useState(false);
  let borderColor = colors.line;
  if (error) borderColor = colors.loss;
  else if (isFocused) borderColor = colors.primary;
  const shown = value ? formatPrice(`${value}.00`, { cents: false }) : '';

  return (
    <View style={styles.wrapper}>
      <View style={styles.labelRow}>
        <AppText variant="label">{label}</AppText>
        {aside ? (
          <AppText variant="caption" color={colors.ink3} align="right">
            {aside}
          </AppText>
        ) : null}
      </View>
      <View style={[styles.box, { borderColor }]}>
        <AppText variant="heading" color={colors.ink2}>
          Rp
        </AppText>
        <TextInput
          value={shown}
          onChangeText={onChangeText}
          keyboardType="number-pad"
          editable={editable}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="0"
          placeholderTextColor={colors.ink3}
          accessibilityLabel={label}
          accessibilityHint={error ?? help ?? undefined}
          style={[textStyle('title', textScale), styles.input]}
        />
      </View>
      <PresetChips label={presetsLabel} items={presets} disabled={!editable} />
      {error ? (
        <View style={styles.message} accessibilityRole="alert" accessibilityLiveRegion="polite">
          <Icon name="warning-circle" size={16} color={colors.loss} />
          <View style={styles.messageText}>
            <AppText variant="caption" color={colors.loss}>
              {error}
            </AppText>
          </View>
        </View>
      ) : help ? (
        <AppText variant="caption" color={colors.ink3}>
          {help}
        </AppText>
      ) : null}
    </View>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  wrapper: {
    gap: space.s8,
  },
  labelRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: space.s12,
    rowGap: space.s4,
  },
  box: {
    minHeight: BOX_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s8,
    paddingHorizontal: space.s16,
    borderWidth: 1.5,
    borderRadius: radius.r12,
    backgroundColor: colors.bg,
  },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: BOX_HEIGHT - 4,
    padding: 0,
    color: colors.ink,
  },
  message: {
    flexDirection: 'row',
    gap: space.s8,
  },
  messageText: {
    flex: 1,
  },
});
