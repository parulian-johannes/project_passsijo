/**
 * Salinan pilihan tampilan (tema, bahasa, ukuran teks) di HP ini, supaya layar pertama dan layar Masuk sudah memakai
 * tampilan terakhir sebelum akun terbaca. Bukan data pribadi; disimpan lewat SecureStore karena app tidak punya
 * penyimpanan lain (panduan v1.3: "public device defaults only"). Nilai yang berlaku tetap dari akun.
 */
import * as SecureStore from 'expo-secure-store';

const KEY = 'bions.display';

/** Dibaca langsung (sinkron) saat app dibuka, supaya tidak sempat tampil dengan tema atau bahasa lain. */
export function readDisplay() {
  try {
    return JSON.parse(SecureStore.getItem(KEY) ?? 'null');
  } catch {
    return null;
  }
}

/** Gagal menyimpan tidak mengganggu: hanya layar sebelum masuk yang kembali ke bawaan. */
export async function saveDisplay(value) {
  await SecureStore.setItemAsync(KEY, JSON.stringify(value)).catch(() => {});
}

const COMPACT_KEY = 'bions.compactRows';

/** Baris daftar ringkas: pilihan untuk HP ini saja, tidak ikut ke akun. */
export function readCompactRows() {
  try {
    return SecureStore.getItem(COMPACT_KEY) === 'true';
  } catch {
    return false;
  }
}

export async function saveCompactRows(value) {
  await SecureStore.setItemAsync(COMPACT_KEY, String(value)).catch(() => {});
}
