import { useEffect, useState } from 'react';
import { AppState, StyleSheet, View } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { useReduceMotion } from '../../hooks/useReduceMotion';
import { radius, space, useTheme } from '../../theme';
import { isSlideConfirmed, slideOffset } from '../../utils/slide';
import AppText from '../atoms/AppText';
import Icon from '../atoms/Icon';

const THUMB = 48;
const INSET = space.s4;

/**
 * Geser untuk konfirmasi (guide v1.3 §6.4). Jarak geser diukur dari lebar rel yang sebenarnya. Hanya geseran yang
 * dilepas setelah melewati 80% yang memanggil `onConfirm`; yang lebih pendek, dibatalkan, atau terputus karena app
 * ditinggalkan kembali ke awal tanpa mengirim apa pun.
 *
 * Rel ini tidak dibacakan pembaca layar. Pemakainya wajib menyediakan tombol dengan `onConfirm` yang sama
 * (hooks/useGuardedSubmit yang menjaga satu tinjauan satu kiriman).
 *
 * @param {object} props
 * @param {string} props.title Mis. "Geser untuk kirim order beli".
 * @param {() => void} props.onConfirm
 * @param {boolean} [props.disabled=false]
 * @returns {JSX.Element}
 */
export default function SlideToConfirm({ title, onConfirm, disabled = false }) {
  const { colors, styles } = useTheme(makeStyles);
  const isReduced = useReduceMotion();
  const [railWidth, setRailWidth] = useState(0);
  const travel = Math.max(0, railWidth - THUMB - 2 * INSET);
  const offset = useSharedValue(0);
  const isInterrupted = useSharedValue(false);

  // Lebar rel berubah atau tombol dimatikan: mulai dari awal lagi.
  useEffect(() => {
    offset.value = 0;
  }, [travel, disabled, offset]);

  useEffect(() => {
    const change = AppState.addEventListener('change', (next) => {
      if (next === 'active') return;
      isInterrupted.value = true;
      offset.value = 0;
    });
    return () => change.remove();
  }, [isInterrupted, offset]);

  const pan = usePanGesture({
    enabled: !disabled && travel > 0,
    onBegin: () => {
      isInterrupted.value = false;
    },
    onUpdate: (event) => {
      if (!isInterrupted.value) offset.value = slideOffset(event.translationX, travel);
    },
    onDeactivate: (event) => {
      const isConfirmed = isSlideConfirmed({
        offset: offset.value,
        travel,
        isCanceled: event.canceled,
        isInterrupted: isInterrupted.value,
      });
      offset.value = isReduced ? 0 : withSpring(0);
      if (isConfirmed) scheduleOnRN(onConfirm);
    },
  });
  const thumbStyle = useAnimatedStyle(() => ({ transform: [{ translateX: offset.value }] }));

  return (
    <View
      style={[styles.rail, disabled && styles.disabled]}
      onLayout={(event) => setRailWidth(event.nativeEvent.layout.width)}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      aria-hidden
    >
      <View style={styles.title} pointerEvents="none">
        <AppText variant="bodyStrong" color={colors.primaryInk} align="center">
          {title}
        </AppText>
      </View>
      <GestureDetector gesture={pan}>
        <Animated.View style={[styles.thumb, thumbStyle]} testID="slide-thumb">
          <Icon name="caret-right" size={24} color={colors.onBright} />
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  rail: {
    minHeight: THUMB + 2 * INSET,
    justifyContent: 'center',
    padding: INSET,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
  },
  disabled: {
    opacity: 0.5,
  },
  /** Teks tidak pernah tertutup tombol saat diam, juga bila membungkus dua baris. */
  title: {
    paddingVertical: space.s8,
    paddingLeft: THUMB + space.s8,
    paddingRight: space.s16,
  },
  thumb: {
    position: 'absolute',
    left: INSET,
    width: THUMB,
    height: THUMB,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: colors.action,
  },
});
