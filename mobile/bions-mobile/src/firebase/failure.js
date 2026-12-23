/**
 * Penolakan dengan bentuk yang sama seperti error backend. apiClient mengubahnya menjadi ApiError; di sini tidak
 * mengimpor ApiError supaya tidak ada impor melingkar.
 */
export class BackendFailure extends Error {
  constructor(status, code, details) {
    super(code);
    this.name = 'BackendFailure';
    Object.assign(this, { status, code, details });
  }
}

export const fail = (status, code, details) => {
  throw new BackendFailure(status, code, details);
};

/** 400 dengan bentuk `details[]` yang dibaca form. */
export const invalid = (field, issue, extra = {}) => fail(400, 'VALIDATION_FAILED', [{ field, issue, ...extra }]);
