import { Pressable, StyleSheet, View } from 'react-native';
import { space, useTheme } from '../../theme';
import AppText from '../atoms/AppText';
import Badge from '../atoms/Badge';

/**
 * Judul bagian, dengan tag pilar (INVEST, LEARN, CONNECT), keterangan, dan tautan. Dengan tag: tag di kiri dan tautan di
 * kanan pada satu baris, lalu judul di bawahnya memakai seluruh lebar. Tanpa tag: keterangan atau tautan di kanan judul,
 * dan turun ke baris berikutnya bila tidak muat. Area tekan tautan diperbesar ke 48 lewat hitSlop.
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
  const heading = (
    <View style={styles.title} accessibilityRole="header">
      <AppText variant="section">{title}</AppText>
    </View>
  );
  const aside = (
    <>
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
    </>
  );
  if (pillar) {
    return (
      <View style={styles.wrapper}>
        <View style={styles.row}>
          <Badge pill tone={pillar.tone} label={pillar.label} />
          {aside}
        </View>
        {heading}
      </View>
    );
  }
  return (
    <View style={[styles.wrapper, styles.row]}>
      {heading}
      {aside}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: space.s8,
    paddingTop: space.s20,
    paddingBottom: space.s8,
    paddingHorizontal: space.s20,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: space.s12,
    rowGap: space.s4,
  },
  title: {
    flexShrink: 1,
  },
  pressed: {
    opacity: 0.6,
  },
});
