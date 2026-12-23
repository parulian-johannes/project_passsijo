import Badge from './Badge';

/** Nada status dokumen, kasus bantuan, dan postingan → nada Badge. */
const TONES = {
  /** Berjalan, mis. "Sedang dibuat", "Perangkat ini". */
  process: 'active',
  /** Selesai baik, mis. "Siap". */
  done: 'gain',
  /** Selesai netral, mis. "Selesai", "Ditutup". */
  neutral: 'neutral',
  /** Menunggu orang lain, mis. "Menunggu tinjauan" (frame C1). */
  waiting: 'warning',
  /** Gagal. */
  error: 'loss',
};

/**
 * Label status dengan ikon (frame A7, A8, C1). Status selalu berupa teks + ikon, tidak hanya warna.
 *
 * @param {object} props
 * @param {string} props.label
 * @param {keyof typeof TONES} [props.tone='neutral']
 * @param {string} [props.icon] Nama ikon 14 dp.
 * @returns {JSX.Element}
 */
export default function StatusPill({ label, tone = 'neutral', icon }) {
  return <Badge label={label} tone={TONES[tone]} icon={icon} />;
}
