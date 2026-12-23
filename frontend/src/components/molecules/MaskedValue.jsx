import { useState } from 'react';
import { useT } from '../../i18n/index.js';
import { MASKS } from '../../utils/credentialMask.js';
import { COMPONENT_MESSAGES } from '../messages.js';

/**
 * A piece of sign-in data (an e-mail address, a user name) that is masked until its owner asks to see it (molecule).
 * "r***@e***.test" with a "Tampilkan" button; the button shows the full value and becomes "Sembunyikan". It starts masked every time it is
 * drawn: what was shown is not remembered. The mask is for the screen (a shoulder, a screen share), not a security boundary.
 *
 * @param {object} props
 * @param {string} props.value the full value
 * @param {'email' | 'username'} props.kind which mask (utils/credentialMask.js)
 * @param {string} props.label what the value is, for the button's accessible name ("Tampilkan Email")
 * @param {string} [props.className]
 */
export function MaskedValue({ value, kind, label, className = '' }) {
  const t = useT(COMPONENT_MESSAGES);
  const [shown, setShown] = useState(false);
  const mask = MASKS[kind] ?? MASKS.username;
  return (
    <span className={`inline-flex min-w-0 flex-wrap items-center gap-x-2 ${className}`.trim()}>
      <span className="min-w-0 break-all" data-masked={shown ? undefined : ''}>{shown ? value : mask(value)}</span>
      <button
        type="button"
        aria-pressed={shown}
        aria-label={t(shown ? 'mask.hideLabel' : 'mask.showLabel', { label })}
        onClick={() => setShown((current) => !current)}
        className="mo-ulink focus-ring inline-flex min-h-11 items-center rounded-sm px-1 text-label font-bold text-primary-ink underline"
      >
        {t(shown ? 'mask.hide' : 'mask.show')}
      </button>
    </span>
  );
}
