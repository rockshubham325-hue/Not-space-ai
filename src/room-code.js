const LEGACY_ROOM_CODE_PATTERN = /^NS-[A-F0-9]{24}$/;
export function makeRoomCode(cryptoProvider = globalThis.crypto) {
  if (!cryptoProvider?.getRandomValues) throw new Error("Secure random number generation is unavailable.");
  const bytes = new Uint8Array(3);
  cryptoProvider.getRandomValues(bytes);
  return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("").toUpperCase();
}
export function normalizeRoomCode(value) {
  const normalized = String(value ?? "").trim().toUpperCase();
  const shortCode = normalized.replace(/^NS-/, "");
  if (/^[A-F0-9]{6}$/.test(shortCode)) return shortCode;
  return LEGACY_ROOM_CODE_PATTERN.test(normalized) ? normalized : null;
}
export function isValidRoomCode(value) {
  return typeof value === "string" && (/^[A-F0-9]{6}$/.test(value) || LEGACY_ROOM_CODE_PATTERN.test(value));
}
