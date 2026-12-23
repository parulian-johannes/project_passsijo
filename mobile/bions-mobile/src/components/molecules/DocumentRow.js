import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { texts } from '../../i18n/texts';
import { minTouchSize, space, useTheme } from '../../theme';
import { documentStatus, documentSubtitle, documentTitle } from '../../utils/documents';
import AppText from '../atoms/AppText';
import Icon from '../atoms/Icon';
import StatusPill from '../atoms/StatusPill';

/**
 * Satu dokumen (frame A7): ikon PDF (merah bila siap, abu-abu bila belum), judul, run + tanggal, status,
 * lalu tombol unduh 48 dp. Unduh nonaktif sampai dokumen siap; app tidak membuat PDF pengganti.
 *
 * @param {object} props
 * @param {import('../../services/documentService').SimDocument} props.document
 * @param {number|null} props.runNumber Nomor run akun untuk dokumen ini, atau null bila belum diketahui.
 * @param {boolean} props.isBusy Sedang mengunduh dokumen ini.
 * @param {() => void} props.onDownload
 * @returns {JSX.Element}
 */
export default function DocumentRow({ document, runNumber, isBusy, onDownload }) {
  const { colors } = useTheme();
  const status = documentStatus(document);
  const title = documentTitle(document);
  const subtitle = documentSubtitle(document, runNumber);
  const disabled = !status.ready || isBusy;
  return (
    <Pressable
      onPress={onDownload}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${subtitle}. ${status.label}`}
      accessibilityHint={status.ready ? texts.docDownloadHint : texts.docNotReadyHint}
      accessibilityState={{ disabled, busy: isBusy }}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Icon name="file-pdf" size={24} color={status.ready ? colors.loss : colors.ink3} />
      <View style={styles.text}>
        <AppText variant="bodyStrong">{title}</AppText>
        <AppText variant="small" color={colors.ink2}>
          {isBusy ? texts.researchDownloading : subtitle}
        </AppText>
        <StatusPill label={status.label} tone={status.tone} icon={status.icon} />
      </View>
      <View style={styles.button}>
        {isBusy ? (
          <ActivityIndicator color={colors.primaryInk} />
        ) : (
          <Icon name="download-simple" size={24} color={status.ready ? colors.primaryInk : colors.line} />
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  /** Frame A7 "Dokumen": padding 12/20, jarak 12, tombol unduh di kanan. */
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s12,
    paddingVertical: space.s12,
    paddingLeft: space.s20,
    paddingRight: space.s12,
  },
  text: {
    flex: 1,
    gap: space.s4,
  },
  button: {
    width: minTouchSize,
    height: minTouchSize,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
});
