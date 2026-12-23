import { Fragment } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { texts } from '../../i18n/texts';
import { space, useTheme } from '../../theme';
import { researchByline } from '../../utils/research';
import AppText from '../atoms/AppText';
import Divider from './Divider';
import SectionBody from './SectionBody';
import SectionCard from './SectionCard';

/**
 * Kartu "Riset terbaru" di Beranda: judul, lalu penerbit, tanggal terbit, dan versinya.
 *
 * @param {object} props
 * @param {ReturnType<typeof import('../../hooks/useResearchData').useLatestResearch>} props.query
 * @param {(item: any) => void} props.onOpen
 * @param {() => void} props.onSeeAll
 * @returns {JSX.Element}
 */
export default function LatestResearch({ query, onOpen, onSeeAll }) {
  const { colors, styles } = useTheme(makeStyles);
  return (
    <SectionCard
      title={texts.researchLatest}
      pillar={{ tone: 'learn', label: texts.pillarLearn }}
      linkLabel={texts.researchAll}
      onPressLink={onSeeAll}
    >
      <SectionBody query={query} errorTitle={texts.researchErrorTitle} emptyText={texts.researchEmptyBody}>
        {(items) =>
          items.map((item, index) => (
            <Fragment key={item.documentId}>
              {index > 0 ? <Divider /> : null}
              <Pressable
                onPress={() => onOpen(item)}
                accessibilityRole="button"
                style={({ pressed }) => [styles.item, pressed && styles.pressed]}
              >
                <AppText>{item.title}</AppText>
                <AppText variant="small" color={colors.ink2}>
                  {researchByline(item)}
                </AppText>
              </Pressable>
            </Fragment>
          ))
        }
      </SectionBody>
    </SectionCard>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    item: {
      gap: space.s4,
      paddingVertical: space.s12,
      paddingHorizontal: space.s20,
    },
    pressed: {
      backgroundColor: colors.bg,
    },
  });
