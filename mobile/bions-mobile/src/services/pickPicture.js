import { File } from 'expo-file-system';
import { IMAGE_MAX_BYTES, IMAGE_TYPES } from '../utils/uploads';
import { ApiError } from './apiClient';

/**
 * Pemilih file bawaan HP. App hanya menerima file yang dipilih, jadi tidak perlu izin membaca galeri. File aslinya
 * milik pengguna: tidak pernah diubah atau dihapus.
 *
 * @returns {Promise<{ uri: string, read: () => Promise<Uint8Array> }|null>} null bila dibatalkan.
 */
export async function pickPicture() {
  const picked = await File.pickFileAsync({ mimeTypes: IMAGE_TYPES, multipleFiles: false });
  if (!picked || picked.canceled) return null;
  const file = picked.result;
  return {
    uri: file.uri,
    read: async () => {
      // Ukuran dilihat dulu, supaya file raksasa tidak dibaca ke memori.
      if (file.size > IMAGE_MAX_BYTES) throw new ApiError({ code: 'FILE_TOO_LARGE' });
      return file.bytes();
    },
  };
}
