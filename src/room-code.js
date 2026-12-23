const ROOM_CODE_PATTERN = /^NS-[A-F0-9]{24}$/;

export function makeRoomCode(cryptoProvider = globalThis.crypto) {
  if (!cryptoProvider?.getRandomValues) {
    throw new Error("Secure random number generation is unavailable.");
  }
  const bytes = new Uint8Array(12);
  cryptoProvider.getRandomValues(bytes);
  return "NS-" + Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("").toUpperCase();
}

export function normalizeRoomCode(value) {
  const normalized = String(value ?? "").trim().toUpperCase();
  return ROOM_CODE_PATTERN.test(normalized) ? normalized : null;
}

export function isValidRoomCode(value) {
  return typeof value === "string" && ROOM_CODE_PATTERN.test(value);
}
