import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { minTouchSize, space, useTheme } from '../../theme';
import AppText from '../atoms/AppText';
import Icon from '../atoms/Icon';

/**
 * Bilah tab (komponen "Aktif=*" di file v2): garis atas 1, item tinggi 56, ikon 24, label 12.
 * Tab aktif: ikon versi fill + teks tebal teal/900. Tidak aktif: ikon garis + teks ink/500.
 * Lebar tab mengikuti labelnya, supaya "Komunitas" yang tebal tidak mengecil atau terpotong di layar 360.
 * Dipakai sebagai `tabBar` di bottom-tabs. Ikon per route diambil dari `options.tabBarIconName`.
 *
 * @param {import('@react-navigation/bottom-tabs').BottomTabBarProps} props
 * @returns {JSX.Element}
 */
export default function TabBar({ state, descriptors, navigation }) {
  const { colors, ripple, styles } = useTheme(makeStyles);
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom }]} accessibilityRole="tablist">
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isActive = state.index === index;
        const label = options.title ?? route.name;
        const iconName = options.tabBarIconName ?? 'house';
        const color = isActive ? colors.primaryInk : colors.ink3;

        function handlePress() {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!isActive && !event.defaultPrevented) navigation.navigate(route.name);
        }

        return (
          <Pressable
            android_ripple={ripple}
            key={route.key}
            onPress={handlePress}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={label}
            style={({ pressed }) => [styles.item, pressed && styles.pressed]}
          >
            <Icon name={isActive ? `${iconName}-fill` : iconName} size={24} color={color} />
            <AppText variant={isActive ? 'captionStrong' : 'caption'} color={color} align="center" maxScale={1.15} fit>
              {label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.panel,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  item: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 'auto',
    minWidth: minTouchSize,
    minHeight: 56,
    alignItems: 'center',
    paddingTop: space.s8,
    paddingBottom: space.s4,
    paddingHorizontal: 2,
    gap: space.s4,
  },
  pressed: {
    opacity: 0.6,
  },
});
