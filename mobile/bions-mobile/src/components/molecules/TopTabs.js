import { Pressable, StyleSheet, View } from 'react-native';
import { space, useTheme } from '../../theme';
import AppText from '../atoms/AppText';

/**
 * Tab atas (komponen "Tab Investasi", frame I1/I11/I14): label 15, tinggi 44 + indikator 3,
 * tab aktif teal/900 tebal. Dibuat sendiri supaya tidak menambah dependensi navigasi.
 *
 * @param {object} props
 * @param {string} props.label Label kelompok untuk pembaca layar.
 * @param {Array<{ key: string, label: string }>} props.items
 * @param {string} props.value Kunci tab aktif.
 * @param {(key: string) => void} props.onChange
 * @returns {JSX.Element}
 */
export default function TopTabs({ label, items, value, onChange }) {
  const { colors, ripple, styles } = useTheme(makeStyles);
  return (
    <View style={styles.bar} accessibilityRole="tablist" accessibilityLabel={label}>
      {items.map((item) => {
        const isActive = item.key === value;
        return (
          <Pressable
            android_ripple={ripple}
            key={item.key}
            onPress={() => onChange(item.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            style={({ pressed }) => [styles.tab, pressed && styles.pressed]}
          >
            <View style={styles.label}>
              <AppText
                variant={isActive ? 'bodyStrong' : 'body'}
                color={isActive ? colors.ink : colors.ink2}
                align="center"
                maxScale={1.25}
                fit
              >
                {item.label}
              </AppText>
            </View>
            <View style={[styles.indicator, isActive && styles.indicatorActive]} />
          </Pressable>
        );
      })}
    </View>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  bar: {
    flexDirection: 'row',
    paddingHorizontal: space.s12,
    backgroundColor: colors.panel,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  tab: {
    flex: 1,
  },
  pressed: {
    opacity: 0.6,
  },
  label: {
    minHeight: 45,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indicator: {
    height: 3,
  },
  indicatorActive: {
    backgroundColor: colors.primary,
  },
});
