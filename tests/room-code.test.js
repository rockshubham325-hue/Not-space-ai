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
  const code = "NS-0123456789ABCDEF01234567";
  assert.equal(normalizeRoomCode("  ns-0123456789abcdef01234567  "), code);
});

test("malformed and empty room codes are rejected", () => {
  for (const value of ["", "NS-123", "NS-GGGGGGGGGGGGGGGGGGGGGGGG", null, undefined]) {
    assert.equal(normalizeRoomCode(value), null);
  }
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
