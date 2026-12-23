import { Pressable, StyleSheet, View } from 'react-native';
import { texts } from '../../i18n/texts';
import { minTouchSize, useTheme } from '../../theme';
import AppText from '../atoms/AppText';

/**
 * Riset yang dirujuk sebuah postingan. Riset yang ditarik atau tidak lagi publik hanya disebut, tanpa judul.
 *
 * @param {object} props
 * @param {import('../../services/communityService').ResearchLink[]} props.links
 * @param {(link: import('../../services/communityService').ResearchLink) => void} props.onOpen
 * @returns {JSX.Element | null}
 */
export default function PostResearchLinks({ links, onOpen }) {
  const { colors, styles } = useTheme(makeStyles);
  if (links.length === 0) return null;
  return (
    <View>
      {links.map((link, index) => {
        const relation = texts.postResearch[link.relationship] ?? texts.postResearch.DISCUSSES;
        if (!link.available) {
          return (
            <View key={index} style={styles.row}>
              <AppText variant="small" color={colors.ink2}>
                {`${relation}: ${texts.postResearchGone}`}
              </AppText>
            </View>
          );
        }
        return (
          <Pressable
            key={index}
            onPress={() => onOpen(link)}
            accessibilityRole="link"
            accessibilityLabel={`${relation}: ${link.title}`}
            style={({ pressed }) => [styles.row, pressed && styles.pressed]}
          >
            <AppText variant="small" color={colors.ink2}>
              {`${relation}:`}
            </AppText>
            <AppText variant="label" color={colors.primaryInk} underline>
              {link.title}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const makeStyles = () =>
  StyleSheet.create({
    row: {
      minHeight: minTouchSize,
      justifyContent: 'center',
    },
    pressed: {
      opacity: 0.6,
    },
  });
