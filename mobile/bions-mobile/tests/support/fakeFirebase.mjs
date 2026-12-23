/**
 * Tiruan kecil Firebase Authentication dan Firestore REST di memori, mengikuti bentuk di dokumentasi resmi. Aturan
 * Firestore TIDAK dijalankan di sini; itu hanya bisa diuji di proyek Firebase.
 */
import { decodeValue } from '../../src/firebase/values.js';

const b64 = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');
const reply = (status, body) => new Response(JSON.stringify(body), { status });
const authError = (message) => reply(400, { error: { code: 400, message } });
const storeError = (code, status, message = status) => reply(code, { error: { code, status, message } });

export function fakeFirebase() {
  const accounts = new Map(); // email -> { password, uid }
  const documents = new Map(); // path -> { fields, updateTime }
  const calls = [];
  let clock = 0;
  const state = { documents, accounts, calls, before: null, expired: new Set() };

  const tokens = (uid, email) => {
    clock += 1;
    return { idToken: `h.${b64({ user_id: uid, email, n: clock })}.s`, refreshToken: `refresh-${uid}`, expiresIn: '3600', localId: uid };
  };

  function auth(url, init) {
    if (url.includes('securetoken')) {
      const uid = new URLSearchParams(init.body).get('refresh_token')?.replace('refresh-', '');
      const email = [...accounts].find(([, item]) => item.uid === uid)?.[0];
      if (!email) return authError('INVALID_REFRESH_TOKEN');
      const { idToken, refreshToken } = tokens(uid, email);
      return reply(200, { id_token: idToken, refresh_token: refreshToken, expires_in: '3600', user_id: uid });
    }
    const body = JSON.parse(init.body);
    if (url.includes(':delete')) {
      const { email } = JSON.parse(Buffer.from(body.idToken.split('.')[1], 'base64url').toString());
      accounts.delete(email);
      return reply(200, {});
    }
    const known = accounts.get(body.email);
    if (url.includes(':signUp')) {
      if (known) return authError('EMAIL_EXISTS');
      accounts.set(body.email, { password: body.password, uid: `uid${accounts.size + 1}` });
      return reply(200, tokens(accounts.get(body.email).uid, body.email));
    }
    if (!known || known.password !== body.password) return authError('INVALID_LOGIN_CREDENTIALS');
    return reply(200, tokens(known.uid, body.email));
  }

  const pathOf = (name) => name.split('/documents/')[1];
  const documentOf = (path) => ({ name: `projects/p/databases/(default)/documents/${path}`, ...documents.get(path) });

  function commit({ writes }) {
    for (const { update, currentDocument } of writes) {
      if (!currentDocument) continue;
      const found = documents.get(pathOf(update.name));
      if (currentDocument.exists === false && found) return storeError(409, 'ALREADY_EXISTS');
      if (currentDocument.updateTime && found?.updateTime !== currentDocument.updateTime) return storeError(400, 'FAILED_PRECONDITION');
    }
    for (const write of writes) {
      if (write.delete) documents.delete(pathOf(write.delete));
      else documents.set(pathOf(write.update.name), { fields: write.update.fields, updateTime: `t${(clock += 1)}` });
    }
    return reply(200, { writeResults: writes.map(() => ({})), commitTime: `t${clock}` });
  }

  function runQuery({ structuredQuery: { from, where, orderBy, limit } }) {
    let rows = [...documents.keys()].filter((path) => path.startsWith(`${from[0].collectionId}/`)).map(documentOf);
    if (where) {
      const { field, op, value } = where.fieldFilter;
      const wanted = [decodeValue(value)].flat();
      if (op === 'IN' && (wanted.length === 0 || wanted.length > 30)) return storeError(400, 'INVALID_ARGUMENT');
      rows = rows.filter((row) => wanted.includes(decodeValue(row.fields[field.fieldPath])));
    }
    if (orderBy) {
      const key = (row) => decodeValue(row.fields[orderBy[0].field.fieldPath]);
      rows.sort((a, b) => (key(a) < key(b) ? 1 : -1));
    }
    rows = rows.slice(0, limit ?? rows.length);
    return reply(200, rows.length > 0 ? rows.map((document) => ({ document })) : [{ readTime: 't' }]);
  }

  state.fetch = async (url, init = {}) => {
    calls.push({ url, method: init.method, headers: init.headers });
    const forced = await state.before?.(url, init);
    if (forced) return forced;
    if (!url.startsWith('https://firestore.')) return auth(url, init);
    const token = init.headers.Authorization?.slice(7);
    if (!token || state.expired.has(token)) return storeError(401, 'UNAUTHENTICATED');
    if (url.endsWith(':commit')) return commit(JSON.parse(init.body));
    if (url.endsWith(':runQuery')) return runQuery(JSON.parse(init.body));
    if (url.endsWith(':batchGet')) {
      return reply(200, JSON.parse(init.body).documents.map((name) => (documents.has(pathOf(name)) ? { found: documentOf(pathOf(name)) } : { missing: name })));
    }
    const path = pathOf(url);
    return documents.has(path) ? reply(200, documentOf(path)) : storeError(404, 'NOT_FOUND', `Document "${path}" not found.`);
  };
  state.failWith = (code, status, message) => storeError(code, status, message);
  return state;
}
