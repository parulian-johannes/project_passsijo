import test, { afterEach, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

process.env.EXPO_PUBLIC_API_BASE_URL = 'http://api.test';
const { useAuthStore } = await import('../src/store/useAuthStore.js');
const { ApiError } = await import('../src/services/apiClient.js');
const { uploadPicture, waitForScan } = await import('../src/services/uploadService.js');
const { createPost } = await import('../src/services/communityService.js');
const u = await import('../src/utils/uploads.js');

const PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3]);
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1]);
const WEBP = new Uint8Array([0x52, 0x49, 0x46, 0x46, 9, 9, 9, 9, 0x57, 0x45, 0x42, 0x50]);
const stored = (status, usable = status === 'CLEAN') => ({ fileId: 9001, status, usable, type: 'image/png' });
const json = (status, body) => new Response(JSON.stringify(body), { status });
const realFetch = globalThis.fetch;
let calls;
const answers = (...list) => {
  globalThis.fetch = async (url, init) => {
    calls.push({ path: String(url).replace('http://api.test/api/v1', ''), ...init });
    return list[Math.min(calls.length, list.length) - 1]();
  };
};

beforeEach(() => {
  calls = [];
  useAuthStore.setState({ status: 'signedIn', accessToken: 'tok', user: { userId: 1 } });
});
afterEach(() => {
  globalThis.fetch = realFetch;
});

test('the type comes from the first bytes, not from a name', () => {
  assert.equal(u.imageTypeOf(PNG), 'image/png');
  assert.equal(u.imageTypeOf(JPEG), 'image/jpeg');
  assert.equal(u.imageTypeOf(WEBP), 'image/webp');
  assert.equal(u.imageTypeOf(new TextEncoder().encode('%PDF-1.7 ...')), null);
  assert.equal(u.imageTypeOf(new Uint8Array()), null);
});

test('the raw bytes are sent with their own type and the access token', async () => {
  answers(() => json(202, stored('PENDING')));
  assert.equal((await uploadPicture(PNG)).fileId, 9001);
  const [call] = calls;
  assert.deepEqual([call.method, call.path], ['POST', '/uploads']);
  assert.equal(call.body, PNG);
  assert.equal(call.headers['Content-Type'], 'image/png');
  assert.equal(call.headers.Authorization, 'Bearer tok');
});

test('an empty file, a file over 5 MB and a file that is no picture are not sent', async () => {
  answers(() => json(202, stored('PENDING')));
  const big = new Uint8Array(u.IMAGE_MAX_BYTES + 1);
  big.set(PNG);
  await assert.rejects(uploadPicture(new Uint8Array()), { code: 'EMPTY_FILE' });
  await assert.rejects(uploadPicture(big), { code: 'FILE_TOO_LARGE' });
  await assert.rejects(uploadPicture(new Uint8Array([1, 2, 3])), { code: 'UNSUPPORTED_FILE_TYPE' });
  assert.equal(calls.length, 0);
});

test('the scan is asked about until it is done, a limited number of times', async () => {
  answers(
    () => json(200, stored('PENDING')),
    () => json(200, stored('CLEAN')),
  );
  const done = await waitForScan(stored('PENDING'), undefined, [1, 1, 1, 1]);
  assert.equal(u.uploadStage(done), 'ready');
  assert.deepEqual(calls.map((call) => call.path), ['/uploads/9001', '/uploads/9001']);

  calls = [];
  answers(() => json(200, stored('PENDING')));
  const late = await waitForScan(stored('PENDING'), undefined, [1, 1, 1]);
  assert.equal(u.uploadStage(late), 'checking');
  assert.equal(calls.length, 3);

  calls = [];
  await waitForScan(stored('BLOCKED'), undefined, [1]);
  assert.equal(calls.length, 0);
});

test('only a clean file that is still stored may be used', () => {
  assert.equal(u.uploadStage(stored('CLEAN')), 'ready');
  assert.equal(u.uploadStage(stored('CLEAN', false)), 'refused');
  assert.equal(u.uploadStage(stored('BLOCKED')), 'refused');
  assert.equal(u.uploadStage(stored('FAILED')), 'refused');
  assert.equal(u.uploadStage(stored('PENDING', true)), 'checking');
});

test('choosing another picture stops the waiting', async () => {
  answers(() => json(200, stored('PENDING')));
  const task = new AbortController();
  const waiting = waitForScan(stored('PENDING'), task.signal, [50, 50]);
  task.abort();
  await assert.rejects(waiting, { name: 'AbortError' });
  await assert.rejects(waitForScan(stored('PENDING'), task.signal, [50]), { name: 'AbortError' });
  assert.equal(calls.length, 0);
});

test('refusals are explained, with the limit of the server', async () => {
  answers(() => json(413, { error: { code: 'FILE_TOO_LARGE', message: 'x', details: { maxBytes: 2 * 1024 * 1024 } } }));
  const refusal = await uploadPicture(PNG).catch((error) => error);
  assert.equal(u.uploadErrorMessage(refusal), 'Gambar terlalu besar. Pilih gambar paling besar 2 MB.');
  assert.match(u.uploadErrorMessage(new ApiError({ code: 'FILE_TOO_LARGE' })), /5 MB/);
  assert.match(u.uploadErrorMessage(new ApiError({ status: 429, code: 'TOO_MANY_UPLOADS' })), /satu jam/);
  assert.match(u.uploadErrorMessage(new ApiError({ status: 503, code: 'UPLOADS_DISABLED' })), /tanpa gambar/);
  assert.match(u.uploadErrorMessage(new ApiError({ status: 503, code: 'SERVICE_PAUSED' })), /^Unggah gambar/);
  assert.match(u.uploadErrorMessage(new ApiError({ code: 'OFFLINE_NOT_SENT' })), /.+/);
});

test('the post names its picture by file id', async () => {
  answers(() => json(201, { postId: 1, status: 'PUBLISHED' }));
  await createPost({ body: 'a', conflictDisclosure: 'b', symbols: [], attachments: [9001] });
  assert.deepEqual(JSON.parse(calls[0].body).attachments, [9001]);
});
