import { StyleSheet, TextInput, View } from 'react-native';
import { radius, space, textStyle, useTheme } from '../../theme';
import { SEARCH_MAX_LENGTH } from '../../utils/market';
import Icon from '../atoms/Icon';

/**
 * Kotak cari saham menurut kode atau nama: latar kanvas, tinggi 48, ikon kaca pembesar.
 *
 * @param {object} props
 * @param {string} props.value
 * @param {(text: string) => void} props.onChangeText
 * @param {string} props.placeholder
 * @param {string} props.label Label pembaca layar.
 * @returns {JSX.Element}
 */
export default function FilterField({ value, onChangeText, placeholder, label }) {
  const { colors, styles, textScale } = useTheme(makeStyles);
  return (
    <View style={styles.box}>
      <Icon name="magnifying-glass" size={20} color={colors.ink3} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.ink3}
        accessibilityLabel={label}
        autoCapitalize="characters"
        autoCorrect={false}
        returnKeyType="search"
        maxLength={SEARCH_MAX_LENGTH}
        style={[textStyle('body', textScale), styles.input]}
      />
    </View>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  box: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s12,
    paddingHorizontal: space.s16,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.panel,
  },
  input: {
    flex: 1,
    color: colors.ink,
    paddingVertical: space.s8,
  },
});
