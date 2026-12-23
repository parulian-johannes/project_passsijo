import { texts } from '../i18n/texts';
import { errorMessage } from './errors';

/** Batas bawaan server untuk gambar (UPLOAD_IMAGE_MAX_BYTES). Server dengan batas lain menolak sendiri (413). */
export const IMAGE_MAX_BYTES = 5 * 1024 * 1024;
export const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp'];

const startsWith = (bytes, signature, from = 0) => signature.every((value, index) => bytes[from + index] === value);

/**
 * Jenis gambar dari byte pertamanya, seperti yang diperiksa server; nama file bisa salah.
 * @param {Uint8Array} bytes
 * @returns {'image/png'|'image/jpeg'|'image/webp'|null}
 */
export function imageTypeOf(bytes) {
  if (startsWith(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return 'image/png';
  if (startsWith(bytes, [0xff, 0xd8, 0xff])) return 'image/jpeg';
  if (startsWith(bytes, [0x52, 0x49, 0x46, 0x46]) && startsWith(bytes, [0x57, 0x45, 0x42, 0x50], 8)) return 'image/webp';
  return null;
}

/**
 * Keadaan file di server. Hanya file yang lolos pemeriksaan dan masih tersimpan yang boleh dilampirkan.
 * @param {{ status: string, usable: boolean }} file
 * @returns {'ready'|'checking'|'refused'}
 */
export function uploadStage(file) {
  if (file.status === 'CLEAN' && file.usable === true) return 'ready';
  return file.status === 'PENDING' ? 'checking' : 'refused';
}

const megabytes = (bytes) => Math.max(1, Math.floor(bytes / (1024 * 1024)));

/**
 * Kenapa gambar belum bisa dipakai, dalam bahasa pengguna.
 * @param {{ code?: string, details?: any }} error
 * @returns {string}
 */
export function uploadErrorMessage(error) {
  if (error?.code === 'FILE_TOO_LARGE') {
    const details = Array.isArray(error.details) ? error.details[0] : error.details;
    return texts.pictureTooLarge(megabytes(details?.maxBytes ?? IMAGE_MAX_BYTES));
  }
  return texts.pictureErrors[error?.code] ?? errorMessage(error);
}
