import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { minTouchSize, space, useTheme } from '../../theme';
import AppText from '../atoms/AppText';
import Icon from '../atoms/Icon';

/**
 * Baris tautan yang bisa dibuka-tutup (frame I7 "Apa yang terjadi setelah dikirim?").
 *
 * @param {object} props
 * @param {string} props.title
 * @param {string[]} [props.items] Poin isi, ditampilkan bernomor (mode lipat).
 * @param {() => void} [props.onPress] Bila ada, baris membuka lembar (mis. I7b) alih-alih melipat isi.
 * @returns {JSX.Element}
 */
export default function Disclosure({ title, items = [], onPress }) {
  const { colors } = useTheme();
  const [isOpen, setOpen] = useState(false);
  return (
    <View>
      <Pressable
        onPress={onPress ?? (() => setOpen((open) => !open))}
        accessibilityRole="button"
        accessibilityState={onPress ? undefined : { expanded: isOpen }}
        style={({ pressed }) => [styles.header, pressed && styles.pressed]}
      >
        <View style={styles.flex}>
          <AppText color={colors.ink}>{title}</AppText>
        </View>
        {/* File desain tidak punya caret-up: caret-down diputar. */}
        <View style={isOpen ? styles.flipped : null}>
          <Icon name="caret-down" size={20} color={colors.ink} />
        </View>
      </Pressable>
      {isOpen ? (
        <View style={styles.body}>
          {items.map((item, index) => (
            <View key={item} style={styles.item}>
              <AppText variant="small" color={colors.ink3}>{`${index + 1}.`}</AppText>
              <View style={styles.flex}>
                <AppText variant="small" color={colors.ink2}>
                  {item}
                </AppText>
              </View>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: minTouchSize,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s8,
    paddingHorizontal: space.s20,
  },
  pressed: {
    opacity: 0.5,
  },
  flex: {
    flex: 1,
  },
  flipped: {
    transform: [{ rotate: '180deg' }],
  },
  body: {
    paddingTop: space.s4,
    paddingHorizontal: space.s20,
    paddingBottom: space.s24,
    gap: space.s12,
  },
  item: {
    flexDirection: 'row',
    gap: space.s8,
  },
});
