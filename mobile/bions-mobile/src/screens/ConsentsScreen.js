import { Fragment, useEffect, useState } from 'react';
import AppText from '../components/atoms/AppText';
import Card from '../components/atoms/Card';
import Skeleton from '../components/atoms/Skeleton';
import ConsentRow from '../components/molecules/ConsentRow';
import Divider from '../components/molecules/Divider';
import InlineError from '../components/molecules/InlineError';
import Notice from '../components/molecules/Notice';
import Screen from '../components/molecules/Screen';
import Toast from '../components/molecules/Toast';
import { useConsents } from '../hooks/useAccountData';
import { useFocusReload } from '../hooks/useFocusReload';
import { texts } from '../i18n/texts';
import { decideConsent } from '../services/meService';
import { space, useTheme } from '../theme';
import { consentAction, isRequired, shownConsents } from '../utils/consents';
import { errorMessage } from '../utils/errors';

/**
 * Persetujuan dan privasi (menu Profil dan Pengaturan). Setiap perubahan langsung dicatat di server untuk
 * versi yang sedang ditampilkan (POST /me/consents, keputusan yang sama tidak menambah apa pun).
 * Syarat layanan yang sudah disetujui tidak bisa dibatalkan dari app.
 *
 * @returns {JSX.Element}
 */
export default function ConsentsScreen({ navigation }) {
  const { colors } = useTheme();
  const focusTick = useFocusReload();
  const [tick, setTick] = useState(0);
  const query = useConsents(focusTick + tick);
  const [list, setList] = useState(null);
  const [savingCode, setSavingCode] = useState(null);
  const [failure, setFailure] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => setList(query.data), [query.data]);

  async function change(consent, on) {
    const action = consentAction(consent, on);
    if (!action || savingCode) return;
    setSavingCode(consent.purposeCode);
    setFailure(null);
    try {
      const saved = await decideConsent({ purposeCode: consent.purposeCode, version: consent.version, action });
      setList((previous) => previous.map((item) => (item.purposeCode === saved.purposeCode ? saved : item)));
      setToast(texts.consentSaved);
    } catch (error) {
      setFailure(error);
      if (error.code === 'POLICY_VERSION_OUTDATED') setTick((value) => value + 1);
    } finally {
      setSavingCode(null);
    }
  }

  let body;
  if (!list && query.error) {
    body = <InlineError title={texts.consentErrorTitle} error={query.error} onRetry={query.refetch} />;
  } else if (!list) {
    body = <Skeleton width="80%" height={20} />;
  } else {
    body = (
      <Card>
        {shownConsents(list).map((consent, index) => {
          const lockedOn = isRequired(consent) && consent.permitted;
          return (
            <Fragment key={consent.purposeCode}>
              {index > 0 ? <Divider kind="line" /> : null}
              <ConsentRow
                consent={consent}
                checked={consent.permitted}
                onChange={(next) => change(consent, next)}
                disabled={lockedOn || savingCode !== null || !consentAction(consent, !consent.permitted)}
              />
            </Fragment>
          );
        })}
      </Card>
    );
  }

  return (
    <Screen title={texts.menuConsents} onBack={() => navigation.goBack()} contentTop={space.s16}>
      {toast ? <Toast message={toast} onHide={() => setToast(null)} /> : null}
      <AppText color={colors.ink2}>{texts.consentIntro}</AppText>
      {failure ? <Notice kind="error" title={texts.settingsSaveFailed} body={errorMessage(failure)} /> : null}
      {body}
      <AppText variant="caption" color={colors.ink3}>
        {texts.consentTermsNote}
      </AppText>
    </Screen>
  );
}
