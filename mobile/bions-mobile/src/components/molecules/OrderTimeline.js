import { StyleSheet, View } from 'react-native';
import { space, useTheme } from '../../theme';
import AppText from '../atoms/AppText';
import Icon from '../atoms/Icon';

/**
 * Riwayat order (frame I13 "Riwayat"): ikon 20, teks 13, waktu 12. Terbaru di atas.
 *
 * @param {object} props
 * @param {Array<{ key: string, icon: string, text: string, time: string }>} props.items Sudah siap tampil.
 * @param {string} props.emptyText
 * @returns {JSX.Element}
 */
export default function OrderTimeline({ items, emptyText }) {
  const { colors } = useTheme();
  if (items.length === 0) {
    return (
      <View style={styles.wrapper}>
        <AppText variant="small" color={colors.ink3}>
          {emptyText}
        </AppText>
      </View>
    );
  }
  return (
    <View style={styles.wrapper}>
      {items.map((item) => (
        <View key={item.key} style={styles.row} accessible accessibilityLabel={`${item.text}, ${item.time}`}>
          <Icon name={item.icon} size={20} color={colors.ink2} />
          <View style={styles.text}>
            <AppText variant="small">{item.text}</AppText>
            {item.time ? (
              <AppText variant="caption" color={colors.ink3}>
                {item.time}
              </AppText>
            ) : null}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  /** Tanpa padding samping: diletakkan di dalam DetailCard "Riwayat". */
  wrapper: {
    paddingVertical: space.s4,
  },
  row: {
    flexDirection: 'row',
    gap: space.s12,
    paddingVertical: space.s8,
  },
  text: {
    flex: 1,
    gap: space.s4,
  },
});
