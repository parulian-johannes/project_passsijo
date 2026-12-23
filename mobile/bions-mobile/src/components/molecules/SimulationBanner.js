import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { texts } from '../../i18n/texts';
import { screenMargin, space, useTheme } from '../../theme';
import AppText from '../atoms/AppText';
import Icon from '../atoms/Icon';
import SimulationInfoSheet from './SimulationInfoSheet';

/**
 * Label Simulasi (komponen "Simulasi/Label" di file v2), tampil di setiap layar tepat di bawah
 * status bar (guide §13.6). Tinggi 32: padding 8 + teks 16.
 * Ikon info membuka lembar "Apa itu mode simulasi?" (frame S11). Area tekan diperbesar ke 48 lewat hitSlop.
 *
 * @returns {JSX.Element}
 */
export default function SimulationBanner() {
  const { colors, styles } = useTheme(makeStyles);
  const [isInfoOpen, setInfoOpen] = useState(false);

  return (
    <View style={styles.banner}>
      <Icon name="flask" size={16} color={colors.onBright} />
      <View style={styles.message}>
        <AppText variant="caption" color={colors.onBright} numberOfLines={2}>
          {texts.simulationBanner}
        </AppText>
      </View>
      <Pressable
        onPress={() => setInfoOpen(true)}
        hitSlop={space.s16}
        accessibilityRole="button"
        accessibilityLabel={texts.simulationInfoLabel}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <Icon name="info" size={16} color={colors.onBright} />
      </Pressable>
      <SimulationInfoSheet visible={isInfoOpen} onClose={() => setInfoOpen(false)} />
    </View>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  banner: {
    minHeight: 32,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s8,
    backgroundColor: colors.sim,
    paddingVertical: space.s8,
    paddingHorizontal: screenMargin,
  },
  message: {
    flex: 1,
  },
  pressed: {
    opacity: 0.6,
  },
});
