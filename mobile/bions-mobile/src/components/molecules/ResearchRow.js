import { Pressable, StyleSheet, View } from 'react-native';
import { texts } from '../../i18n/texts';
import { cardMargin, radius, space, useTheme } from '../../theme';
import { formatDateWib } from '../../utils/datetime';
import { researchByline, researchTypeLabel } from '../../utils/research';
import AppText from '../atoms/AppText';
import Avatar from '../atoms/Avatar';
import Button from '../atoms/Button';

/** Baris kedua: jenis riset dan saham yang dibahas (pengganti ringkasan; API tidak mengirim ringkasan). */
function topicLine(item) {
  const symbols = item.symbols?.length ? item.symbols.join(', ') : null;
  return [researchTypeLabel(item.documentType), symbols].filter(Boolean).join(' · ');
}

/**
 * Satu riset di daftar (frame L1 "Riset lainnya"): judul tebal, topik, lalu penerbit, tanggal, versi.
 *
 * @param {object} props
 * @param {import('../../services/researchService').ResearchListItem} props.item
 * @param {(item: any) => void} props.onPress
 * @returns {JSX.Element}
 */
export default function ResearchRow({ item, onPress }) {
  const { colors, ripple, styles } = useTheme(makeStyles);
  return (
    <Pressable
      android_ripple={ripple}
      onPress={() => onPress(item)}
      accessibilityRole="button"
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <AppText variant="bodyStrong">{item.title}</AppText>
      <AppText variant="small" color={colors.ink2}>
        {topicLine(item)}
      </AppText>
      <AppText variant="caption" color={colors.ink3}>
        {researchByline(item)}
      </AppText>
    </Pressable>
  );
}

/**
 * Riset terbaru di atas daftar, seperti di web: kartu dengan tanggal + versi, judul besar, topik, penerbit dengan
 * avatar dan jumlah lampiran, lalu tombol "Baca riset".
 *
 * @param {object} props
 * @param {import('../../services/researchService').ResearchListItem} props.item
 * @param {(item: any) => void} props.onPress
 * @returns {JSX.Element}
 */
export function ResearchFeature({ item, onPress }) {
  const { colors, styles } = useTheme(makeStyles);
  const version = item.currentVersion;
  const hasFile = Boolean(version?.file?.available);
  return (
    <View style={styles.feature}>
      {version?.publishedAt ? (
        <AppText variant="small" color={colors.ink2}>
          {texts.researchFeaturedLine(formatDateWib(version.publishedAt), version.versionNo)}
        </AppText>
      ) : null}
      <View accessibilityRole="header">
        <AppText variant="section">{item.title}</AppText>
      </View>
      <AppText color={colors.ink2}>{topicLine(item)}</AppText>
      <View style={styles.author}>
        <Avatar name={item.publisher} />
        <View style={styles.flex}>
          <AppText variant="small">{item.publisher}</AppText>
          <AppText variant="caption" color={colors.ink3}>
            {hasFile ? texts.researchAttachments(1) : texts.researchNoAttachment}
          </AppText>
        </View>
      </View>
      <Button
        variant="secondary"
        title={texts.researchOpen}
        accessibilityLabel={`${texts.researchOpen}: ${item.title}`}
        onPress={() => onPress(item)}
      />
    </View>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  row: {
    gap: space.s4,
    paddingVertical: space.s16,
    paddingHorizontal: space.s20,
  },
  feature: {
    gap: space.s12,
    marginHorizontal: cardMargin,
    padding: space.s20,
    borderRadius: radius.card,
    backgroundColor: colors.panel,
  },
  author: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s12,
    paddingVertical: space.s4,
  },
  flex: {
    flex: 1,
  },
  pressed: {
    backgroundColor: colors.bg,
  },
});
