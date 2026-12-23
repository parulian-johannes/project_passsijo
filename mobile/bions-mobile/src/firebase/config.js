/**
 * Pilihan backend. Mode dev (`npx expo start`) memakai proyek Firebase sebagai backend sementara; app yang dibangun
 * (preview, production) memakai backend BIONS. `EXPO_PUBLIC_BACKEND=firebase` atau `=api` mengganti pilihan itu.
 * Nilainya dibaca saat bundel dibuat, jadi jalankan `npx expo start -c` setelah mengubah .env.
 *
 * Kunci web Firebase bukan rahasia (ikut di dalam app). Yang melindungi data adalah firebase/firestore.rules.
 */
const isDevMode = typeof __DEV__ !== 'undefined' && __DEV__;

export const isFirebaseBackend = (process.env.EXPO_PUBLIC_BACKEND || (isDevMode ? 'firebase' : 'api')) === 'firebase';

export const firebaseConfig = {
  apiKey: (process.env.EXPO_PUBLIC_FIREBASE_API_KEY ?? '').trim(),
  projectId: (process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID ?? '').trim(),
};
