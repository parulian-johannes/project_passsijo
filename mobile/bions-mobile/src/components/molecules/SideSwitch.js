import { texts } from '../../i18n/texts';
import { useTheme } from '../../theme';
import SegmentedControl from './SegmentedControl';

/**
 * Pilihan sisi order di form (frame I5/I12a): Beli jingga, Jual hijau, sama dengan warna sisi di daftar order.
 *
 * @param {object} props
 * @param {'BUY'|'SELL'} props.value
 * @param {(side: 'BUY'|'SELL') => void} props.onChange
 * @param {boolean} [props.disabled=false]
 * @returns {JSX.Element}
 */
export default function SideSwitch({ value, onChange, disabled = false }) {
  const { colors } = useTheme();
  return (
    <SegmentedControl
      label={texts.sideLabel}
      items={[
        { key: 'BUY', label: texts.sideBuy, color: colors.orangeInk },
        { key: 'SELL', label: texts.sideSell, color: colors.primaryInk },
      ]}
      value={value}
      onChange={onChange}
      disabled={disabled}
    />
  );
}
