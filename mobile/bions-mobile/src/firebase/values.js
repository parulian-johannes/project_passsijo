/** Nilai JavaScript ↔ Value Firestore REST. Bilangan bulat dikirim sebagai string, sesuai dokumentasi. */
export function encodeValue(value) {
  if (value === null) return { nullValue: null };
  if (typeof value === 'string') return { stringValue: value };
  if (typeof value === 'boolean') return { booleanValue: value };
  if (typeof value === 'number') return Number.isInteger(value) ? { integerValue: String(value) } : { doubleValue: value };
  if (Array.isArray(value)) return { arrayValue: { values: value.map(encodeValue) } };
  return { mapValue: { fields: encodeFields(value) } };
}

export function encodeFields(object) {
  const fields = {};
  for (const [key, value] of Object.entries(object)) if (value !== undefined) fields[key] = encodeValue(value);
  return fields;
}

export function decodeValue(value) {
  if ('integerValue' in value) return Number(value.integerValue);
  if ('arrayValue' in value) return (value.arrayValue.values ?? []).map(decodeValue);
  if ('mapValue' in value) return decodeFields(value.mapValue.fields);
  if ('nullValue' in value) return null;
  return value.stringValue ?? value.booleanValue ?? value.doubleValue ?? value.timestampValue ?? null;
}

export function decodeFields(fields) {
  const object = {};
  for (const [key, value] of Object.entries(fields ?? {})) object[key] = decodeValue(value);
  return object;
}
