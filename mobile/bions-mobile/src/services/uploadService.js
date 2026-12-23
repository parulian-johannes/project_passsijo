/**
 * Unggahan lampiran postingan (guide v1.3 §11.4; openapi tag Uploads). Isi file dikirim apa adanya dengan jenisnya
 * sendiri, bukan FormData atau base64. File baru dikarantina (PENDING) sampai selesai diperiksa.
 */
import { imageTypeOf, IMAGE_MAX_BYTES } from '../utils/uploads';
import { ApiError, request } from './apiClient';

/**
 * @typedef {{ fileId: number, status: 'PENDING'|'CLEAN'|'BLOCKED'|'FAILED', usable: boolean, type: string,
 *   sizeBytes: number }} StoredFile
 */

/** Jeda sebelum tiap pertanyaan status, kira-kira setengah menit seluruhnya. */
export const SCAN_WAITS_MS = [1000, 2000, 3000, 5000, 8000, 10000];

/**
 * Yang jelas ditolak server tidak dikirim: file kosong, terlalu besar, atau bukan gambar.
 *
 * @param {Uint8Array} bytes
 * @param {AbortSignal} [signal]
 * @returns {Promise<StoredFile>}
 * @throws {ApiError}
 */
export async function uploadPicture(bytes, signal) {
  if (bytes.length === 0) throw new ApiError({ code: 'EMPTY_FILE' });
  if (bytes.length > IMAGE_MAX_BYTES) throw new ApiError({ code: 'FILE_TOO_LARGE' });
  const type = imageTypeOf(bytes);
  if (!type) throw new ApiError({ code: 'UNSUPPORTED_FILE_TYPE' });
  return request('/uploads', { method: 'POST', file: { bytes, type }, timeoutMs: 60000, signal });
}

/** Hermes tidak punya DOMException; bentuknya sama dengan AbortError dari fetch. */
class AbortError extends Error {
  name = 'AbortError';
}

const pause = (ms, signal) =>
  new Promise((resolve, reject) => {
    const stop = () => {
      clearTimeout(timer);
      reject(new AbortError());
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', stop);
      resolve();
    }, ms);
    if (signal?.aborted) stop();
    else signal?.addEventListener('abort', stop, { once: true });
  });

/**
 * Tanya status sampai pemeriksaan selesai, dengan jumlah pertanyaan yang terbatas.
 *
 * @param {StoredFile} file
 * @param {AbortSignal} [signal]
 * @param {number[]} [waits=SCAN_WAITS_MS]
 * @returns {Promise<StoredFile>} Masih PENDING bila waktunya habis: belum boleh dipakai.
 */
export async function waitForScan(file, signal, waits = SCAN_WAITS_MS) {
  let latest = file;
  for (const ms of waits) {
    if (latest.status !== 'PENDING') break;
    await pause(ms, signal);
    latest = await request(`/uploads/${file.fileId}`, { signal });
  }
  return latest;
}
