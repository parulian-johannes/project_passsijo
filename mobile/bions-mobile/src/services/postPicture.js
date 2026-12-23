/**
 * Gambar postingan sebagai file di cache app, supaya komponen Image membacanya dari penyimpanan dan bukan dari
 * memori JavaScript. Lampiran tidak pernah berubah isi, jadi gambar yang sudah lengkap tidak diunduh lagi.
 */
import { File, Paths } from 'expo-file-system';
import { downloadPostPicture } from './communityService';

const EXTENSIONS = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' };

/** Unduhan yang terputus meninggalkan file kosong atau terpotong; ukurannya dibandingkan dengan data server. */
function isComplete(file, sizeBytes) {
  return file.exists && file.size > 0 && (sizeBytes == null || file.size === sizeBytes);
}

/**
 * @param {number} postId
 * @param {import('./communityService').PostAttachment} picture
 * @param {AbortSignal} [signal]
 * @returns {Promise<string>} URI file untuk `<Image source={{ uri }} />`.
 * @throws {import('./apiClient').ApiError}
 */
export async function loadPostPicture(postId, picture, signal) {
  const extension = EXTENSIONS[picture.type] ?? 'img';
  const file = new File(Paths.cache, `postingan-${postId}-${picture.attachmentId}.${extension}`);
  if (isComplete(file, picture.sizeBytes)) return file.uri;
  const { bytes } = await downloadPostPicture(postId, picture, signal);
  file.create({ overwrite: true });
  await file.write(bytes);
  return file.uri;
}
