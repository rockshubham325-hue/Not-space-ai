# NoteSpace AI — Code Audit & Verification Plan

Audit scope: public repository source and GitHub Actions as inspected on 2026-12-24. This is a source review, not a penetration test or a live Firebase test.

## Verified in CI
- Web workflow passed on commit `62cea3567d1e4ab8e96d3ef61b9c63956f5d7735`.
- Its regression step, Vite production build, and output checks passed.
- Android workflow passed on the same commit, including Capacitor sync, debug APK build, and artifact upload.
- The regression suite currently contains 10 Node test cases and checks room-code format, a 5,000-code uniqueness sample, normalization, invalid inputs, secure-random failure behavior, and selected Firestore-rule text patterns.
- The web workflow now runs the full suite 20 consecutive times (200 test-case executions per CI run, subject to any early failure).

## Important limits
- Static source-pattern checks are not Firestore Rules Simulator or Emulator tests.
- No real two-account signup/login, room create/join, realtime delivery, reload persistence, or unauthorized-access E2E test has been demonstrated.
- No live production URL or Vercel deployment is verified by CI.
- Android CI produces a debug APK, not a signed production release. Device installation, offline behavior, keyboard/navigation, and release signing remain unverified.
- CI success does not establish security or production readiness.

## Security and correctness findings
1. **Invite-code abuse controls — release blocker:** Firestore rules permit authenticated clients to read a room-code document by exact ID and create their own membership when the corresponding code/room relationship exists. The 96-bit random code makes guessing difficult, but client-only rules do not provide robust server-side rate limiting, abuse detection, or revocation workflow. Do not expose this as hardened invite security.
2. **Username uniqueness — not implemented:** profiles are keyed by Firebase UID; the signup flow stores a display name but does not reserve a normalized unique username. Do not advertise unique @handles yet.
3. **Message UX validation:** Firestore rules cap message text at 4,000 characters. The UI should enforce the same maximum before sending and show actionable errors.
4. **Privacy claims:** there is no E2EE, encrypted vault, biometric lock, disappearing-message scheduler, or emergency hide feature in the current implementation.
5. **Account lifecycle:** password reset, account deletion/export, block/report, and device/session management are not implemented.
6. **Configuration hygiene:** Firebase web config is client-side configuration, not an Admin credential. Keep all service-account credentials, private signing keys, and tokens out of the repository. Do not add billing or paid services without owner approval.

## Recommended implementation order
### P0 — before public launch
- Add Firestore Emulator + `@firebase/rules-unit-testing` tests for signed-out, non-member, member, owner, malformed payload, and cross-room access cases.
- Move invite redemption/member creation to a trusted server endpoint if server-side rate limiting and abuse controls are required. This may require a paid Firebase plan; do not enable Blaze or billing without explicit approval. Until then, keep the app private/test-only and clearly disclose limitations.
- Add client-side message length validation, error states, and retry behavior.
- Verify two-account live E2E on the deployed web app and Android device.

### P1 — core product
- Race-safe unique usernames (trusted transaction/reservation mechanism).
- Leave room, owner transfer/moderator roles, member list, room revocation, and report/block.
- Message pagination, search, replies, reactions, and explicit edit/delete policy.
- Password reset, account deletion, and privacy/data-retention controls.

### P2 — privacy and advanced features
- Threat model and independent cryptographic review before E2EE.
- Encrypted local vault, biometric lock, notification privacy, and session controls.
- Disappearing messages only after defining server retention, offline clients, backups, and deletion semantics.
- Optional AI only behind explicit per-action consent and approved cost model.
- Voice/video only after evaluating signaling, TURN relay, bandwidth, abuse, and sustainable free-tier limits.

## 20-pass regression command
Run `npm run test:repeat`. It executes the 10-test Node suite 20 times and stops immediately on a failed pass. This is repeatability testing, not 20 independent environments.
