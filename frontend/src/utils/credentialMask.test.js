import { describe, expect, it } from 'vitest';
import { MASKS, maskEmail, maskUsername, redactSecrets } from './credentialMask.js';

describe('maskEmail', () => {
  it('keeps the first letter of the name and of the host, and the rest of the domain', () => {
    expect(maskEmail('raka.demo@example.test')).toBe('r***@e***.test');
    expect(maskEmail('qa.fe.1223@mail.bni.co.id')).toBe('q***@m***.bni.co.id');
    expect(maskEmail('a@b')).toBe('a***@b***');
  });

  it('always uses three stars, so the length stays hidden', () => {
    expect(maskEmail('x@example.test')).toBe(maskEmail('xylophone.player@example.test'));
    expect(maskUsername('rak1')).toBe('ra***1');
    expect(maskUsername('ra_very_long_name_1')).toBe('ra***1');
  });

  it('hides a value that is not an address like a name, and gives nothing for no value', () => {
    expect(maskEmail('not-an-address')).toBe('n***');
    expect(maskEmail('@example.test')).toBe('@***');
    expect(maskEmail('')).toBe('');
    expect(maskEmail(null)).toBe('');
    expect(maskEmail(42)).toBe('');
  });

  it('does not cut a character in half', () => {
    expect(maskEmail('élodie@exemple.fr')).toBe('é***@e***.fr');
  });
});

describe('maskUsername', () => {
  it('keeps two letters and the last one', () => {
    expect(maskUsername('raka_demo')).toBe('ra***o');
    expect(maskUsername('qa_fe_1223')).toBe('qa***3');
  });

  it('keeps only the first letter of a short name', () => {
    expect(maskUsername('abc')).toBe('a***');
    expect(maskUsername('a')).toBe('a***');
  });

  it('gives nothing for no value', () => {
    expect(maskUsername('')).toBe('');
    expect(maskUsername(undefined)).toBe('');
  });

  it('is reachable by kind', () => {
    expect(MASKS.username('raka_demo')).toBe('ra***o');
    expect(MASKS.email('raka.demo@example.test')).toBe('r***@e***.test');
    expect(Object.isFrozen(MASKS)).toBe(true);
  });
});

describe('redactSecrets', () => {
  const jwt = 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIn0.c2lnbmF0dXJl';

  it('replaces a Bearer header, a JWT and token fields', () => {
    expect(redactSecrets(`Authorization: Bearer ${jwt}`)).toBe('Authorization: Bearer [REDACTED]');
    expect(redactSecrets(`token ${jwt} here`)).toBe('token [REDACTED] here');
    expect(redactSecrets('{"accessToken":"mock-access.1.2"}')).toBe('{"accessToken":"[REDACTED]"}');
    expect(redactSecrets('refresh_token=abc123&x=1')).toBe('refresh_token=[REDACTED]&x=1');
  });

  it('leaves ordinary text alone and accepts any value', () => {
    expect(redactSecrets('Order 12 was placed.')).toBe('Order 12 was placed.');
    expect(redactSecrets(undefined)).toBe('');
    expect(redactSecrets(new Error('Bearer abc.def'))).toBe('Error: Bearer [REDACTED]');
  });
});
