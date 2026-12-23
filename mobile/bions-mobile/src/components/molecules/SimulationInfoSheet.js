import { StyleSheet, View } from 'react-native';
import { texts } from '../../i18n/texts';
import { space, useTheme } from '../../theme';
import AppText from '../atoms/AppText';
import Icon from '../atoms/Icon';
import BottomSheet from './BottomSheet';

/** Tiga poin frame S11, masing-masing dengan ikon 22 dan jarak 12. */
const POINTS = [
  { key: 'money', icon: 'wallet', text: 'simulationPointMoney' },
  { key: 'price', icon: 'chart-line-up', text: 'simulationPointPrice' },
  { key: 'order', icon: 'receipt', text: 'simulationPointOrder' },
];

/**
 * Lembar "Apa itu mode simulasi?" (frame S11). Dibuka dari ikon info di label Simulasi, di layar mana pun.
 *
 * @param {object} props
 * @param {boolean} props.visible
 * @param {() => void} props.onClose
 * @returns {JSX.Element}
 */
export default function SimulationInfoSheet({ visible, onClose }) {
  const { colors } = useTheme();
  return (
    <BottomSheet visible={visible} onClose={onClose} title={texts.simulationInfoTitle} closeLabel={texts.understood}>
      <View style={styles.points}>
        {POINTS.map((point) => (
          <View key={point.key} style={styles.point}>
            <Icon name={point.icon} size={22} color={colors.primaryInk} />
            <View style={styles.text}>
              <AppText>{texts[point.text]}</AppText>
            </View>
          </View>
        ))}
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  points: {
    gap: space.s12,
    paddingBottom: space.s8,
  },
  point: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.s12,
  },
  text: {
    flex: 1,
  },
});
