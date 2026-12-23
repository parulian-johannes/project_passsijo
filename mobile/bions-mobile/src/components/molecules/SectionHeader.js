import { Pressable, StyleSheet, View } from 'react-native';
import { space, useTheme } from '../../theme';
import AppText from '../atoms/AppText';
import Badge from '../atoms/Badge';

/**
 * Judul bagian, dengan tag pilar (INVEST, LEARN, CONNECT), keterangan, dan tautan. Tautan turun ke baris berikutnya
 * bila judulnya panjang atau teks diperbesar. Area tekan tautan diperbesar ke 48 lewat hitSlop.
 *
 * @param {object} props
 * @param {string} props.title
 * @param {{ tone: 'invest'|'learn'|'connect', label: string }} [props.pillar]
 * @param {string} [props.linkLabel]
 * @param {() => void} [props.onPressLink]
 * @param {string} [props.meta] Teks kecil di kanan sebelum tautan (mis. "4 saham", frame I2).
 * @returns {JSX.Element}
 */
export default function SectionHeader({ title, pillar, linkLabel, onPressLink, meta }) {
  const { colors } = useTheme();
  return (
    <View style={styles.wrapper}>
      <View style={styles.title}>
        <View style={styles.shrink} accessibilityRole="header">
          <AppText variant="section">{title}</AppText>
        </View>
        {pillar ? <Badge pill tone={pillar.tone} label={pillar.label} /> : null}
      </View>
      {meta ? (
        <AppText variant="small" color={colors.ink3}>
          {meta}
        </AppText>
      ) : null}
      {linkLabel && onPressLink ? (
        <Pressable
          onPress={onPressLink}
          hitSlop={15}
          accessibilityRole="link"
          accessibilityLabel={`${linkLabel}, ${title}`}
          style={({ pressed }) => pressed && styles.pressed}
        >
          <AppText variant="label" color={colors.ink} underline>
            {linkLabel}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: space.s12,
    rowGap: space.s4,
    paddingTop: space.s20,
    paddingBottom: space.s8,
    paddingHorizontal: space.s20,
  },
  title: {
    flexGrow: 1,
    flexShrink: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s12,
  },
  shrink: {
    flexShrink: 1,
  },
  pressed: {
    opacity: 0.6,
  },
});
