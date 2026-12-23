import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { texts } from '../../i18n/texts';
import { usePreferencesStore } from '../../store/usePreferencesStore';
import { space, TEXT_SCALES, useTheme } from '../../theme';
import { errorMessage } from '../../utils/errors';
import AppText from '../atoms/AppText';
import Notice from './Notice';
import SegmentedControl from './SegmentedControl';

const SIZE_KEYS = ['textSizeSmall', 'textSizeNormal', 'textSizeLarge', 'textSizeLargest'];

/** Pilihan ukuran teks terdekat; web atau server bisa menyimpan nilai di antaranya. */
function nearestScale(value) {
  return TEXT_SCALES.reduce((best, item) => (Math.abs(item - value) < Math.abs(best - value) ? item : best));
}

/**
 * Pilihan tema, bahasa, dan (opsional) ukuran teks. Langsung berlaku di seluruh app dan disimpan di akun; bila server
 * menolak, tampilan kembali ke semula dan pengguna diberi tahu. Dipakai di Profil (seperti menu akun web) dan
 * Pengaturan.
 *
 * @param {object} props
 * @param {boolean} [props.withTextSize=false]
 * @returns {JSX.Element}
 */
export default function DisplaySettings({ withTextSize = false }) {
  const { colors } = useTheme();
  const theme = usePreferencesStore((s) => s.theme);
  const languageCode = usePreferencesStore((s) => s.languageCode);
  const textScale = usePreferencesStore((s) => s.textScale);
  const saveDisplay = usePreferencesStore((s) => s.saveDisplay);
  const [failure, setFailure] = useState(null);

  async function change(changes) {
    setFailure(null);
    try {
      await saveDisplay(changes);
    } catch (error) {
      setFailure(error);
    }
  }

  return (
    <View style={styles.wrapper}>
      <Choice
        label={texts.displayTheme}
        items={[
          { key: 'LIGHT', label: texts.themeLight },
          { key: 'DARK', label: texts.themeDark },
          { key: 'SYSTEM', label: texts.themeSystem },
        ]}
        value={theme}
        onChange={(next) => change({ theme: next })}
      />
      <Choice
        label={texts.displayLanguage}
        items={[
          { key: 'id', label: texts.languageId },
          { key: 'en', label: texts.languageEn },
        ]}
        value={languageCode}
        onChange={(next) => change({ languageCode: next })}
      />
      {withTextSize ? (
        <Choice
          label={texts.displayTextSize}
          items={TEXT_SCALES.map((scale, index) => ({ key: String(scale), label: texts[SIZE_KEYS[index]] }))}
          value={String(nearestScale(textScale))}
          onChange={(next) => change({ textScale: Number(next) })}
        />
      ) : null}
      {failure ? <Notice kind="error" title={texts.displaySaveFailed} body={errorMessage(failure)} /> : null}
      {withTextSize ? (
        <AppText variant="small" color={colors.ink3}>
          {texts.displaySavedNote}
        </AppText>
      ) : null}
    </View>
  );
}

/** Judul pilihan di atas segmennya. */
function Choice({ label, ...control }) {
  const { colors } = useTheme();
  return (
    <View style={styles.choice}>
      <AppText variant="small" color={colors.ink2}>
        {label}
      </AppText>
      <SegmentedControl label={label} {...control} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: space.s16,
    paddingVertical: space.s8,
    paddingHorizontal: space.s20,
  },
  choice: {
    gap: space.s8,
  },
});
