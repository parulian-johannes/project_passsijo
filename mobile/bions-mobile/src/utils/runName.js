/**
 * Nama run di layar, sama di kedua bahasa. Nomornya `runNumber` dari server: hitungan run milik akun itu sendiri
 * (1 = run pertama). `paperRunId` adalah ID bersama semua akun, jadi hanya untuk request dan tidak pernah
 * ditampilkan, juga tidak sebagai pengganti bila nomornya belum diketahui.
 *
 * @param {number|null|undefined} runNumber
 * @returns {string} Mis. "Run 2", atau "Run" bila nomornya belum diketahui.
 */
export const runName = (runNumber) => (runNumber ? `Run ${runNumber}` : 'Run');
