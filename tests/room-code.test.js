import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { isValidRoomCode, makeRoomCode, normalizeRoomCode } from "../src/room-code.js";

test("generated room codes match the Firestore format", () => {
  assert.match(makeRoomCode(), /^NS-[A-F0-9]{24}$/);
});
test("room code generation uses unique values across a large sample", () => {
  const values = new Set(Array.from({ length: 5000 }, () => makeRoomCode()));
  assert.equal(values.size, 5000);
});
test("normalization trims whitespace and accepts lowercase input", () => {
  assert.equal(normalizeRoomCode("  ns-0123456789abcdef01234567  "), "NS-0123456789ABCDEF01234567");
});
test("malformed and empty room codes are rejected", () => {
  for (const value of ["", "NS-123", "NS-GGGGGGGGGGGGGGGGGGGGGGGG", null, undefined]) assert.equal(normalizeRoomCode(value), null);
  assert.equal(isValidRoomCode("NS-0123456789ABCDEF01234567"), true);
  assert.equal(isValidRoomCode("ns-0123456789abcdef01234567"), false);
});
test("Firestore rules enforce member-only message access and bounded message text", async () => {
  const rules = await readFile(new URL("../firestore.rules", import.meta.url), "utf8");
  assert.match(rules, /allow read: if isMember\(roomId\)/);
  assert.match(rules, /request\.resource\.data\.text\.size\(\) <= 4000/);
  assert.match(rules, /allow update, delete: if false/);
  assert.match(rules, /function signedIn\(\)/);
});
test("secure randomness is mandatory and fails closed when unavailable", () => {
  assert.throws(() => makeRoomCode(null), /Secure random number generation is unavailable/);
  assert.throws(() => makeRoomCode({}), /Secure random number generation is unavailable/);
});
test("room code generation uses all 12 random bytes in stable uppercase hex form", () => {
  const provider = { getRandomValues(bytes) { bytes.set([0, 1, 15, 16, 127, 128, 254, 255, 10, 11, 12, 13]); return bytes; } };
  assert.equal(makeRoomCode(provider), "NS-00010F107F80FEFF0A0B0C0D");
});
test("normalization rejects wrong prefixes, lengths, punctuation and embedded whitespace", () => {
  for (const value of ["XX-0123456789ABCDEF01234567", "NS-0123456789ABCDEF0123456", "NS-0123456789ABCDEF012345678", "NS-0123456789ABCDEG01234567", "NS-0123456789ABCDEF 1234567", "NS_0123456789ABCDEF01234567"]) assert.equal(normalizeRoomCode(value), null);
});
test("normalization handles non-string values without throwing", () => {
  for (const value of [0, false, {}, [], Symbol("code")]) assert.equal(normalizeRoomCode(value), null);
});
test("Firestore rules deny broad collection listing and client-side message mutation", async () => {
  const rules = await readFile(new URL("../firestore.rules", import.meta.url), "utf8");
  assert.match(rules, /allow list: if false/);
  assert.match(rules, /match \/messages\/\{messageId\}/);
  assert.match(rules, /allow update, delete: if false/);
  assert.match(rules, /request\.resource\.data\.uid == request\.auth\.uid/);
  const app = await readFile(new URL("../src/App.jsx", import.meta.url), "utf8");
  assert.match(app, /maxLength=\{4000\}/);
});
