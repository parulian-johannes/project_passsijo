import { texts } from '../i18n/texts';
import { useAccountStore } from '../store/useAccountStore';
import { useLanguage } from '../theme';
import { formatDateWib } from '../utils/datetime';
import { runName } from '../utils/runName';

/**
 * Akun dan run aktif untuk kotak "Akun yang ditampilkan" di PageHero.
 * @returns {{ name: string, detail: string }|null} Null sebelum akun terbaca.
 */
export function useShownAccount() {
  useLanguage();
  const isReady = useAccountStore((s) => s.status === 'ready');
  const label = useAccountStore((s) => s.accountLabel);
  const runNumber = useAccountStore((s) => s.activeRunNumber);
  const startedAt = useAccountStore((s) => s.runStartedAt);
  if (!isReady) return null;
  const since = startedAt ? formatDateWib(startedAt) : null;
  return { name: label ?? texts.simulationAccount, detail: texts.accountActiveSince(runName(runNumber), since) };
}
