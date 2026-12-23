# NoteSpace AI — Incremental Roadmap

Work in order. Do not start later stages while earlier stages have release-blocking defects.

## Phase 0 — Repository and build foundation
- [x] React + Vite scaffold committed.
- [x] Firebase client configuration committed.
- [x] Initial Firestore rules committed (owner reports publishing them; verify before release).
- [x] Capacitor Android wrapper configuration added.
- [x] GitHub Actions Android APK workflow added (build not yet verified).
- [x] Vercel SPA routing and deployment configuration added.
- [x] GitHub Actions web build check added.
- [x] Web regression suite and production build pass in GitHub Actions on commit 62cea35.\n- [x] Android debug APK build and artifact upload pass in GitHub Actions on commit 62cea35.\n- [ ] Confirm reproducible clean install with a committed lockfile.
- [ ] Add linting, component tests, and Firebase Emulator security-rule tests (static rules checks are not emulator tests).
- [x] Latest Web and Android workflows passed; earlier intermediate runs failed during dependency installation and were superseded by the successful latest commit.

## Phase 1 — Web MVP stability (current priority)\n- [ ] Enforce the 4,000-character message limit in the UI and improve send-error feedback.\n- [ ] Add Firestore Emulator authorization tests before treating rules as verified.\n- [ ] Keep invite-code redemption private/test-only until abuse controls are adequate.
- [ ] Import this repository into Vercel and deploy the Vite app.
- [ ] Add the Vercel production domain to Firebase Authentication → Authorized domains.
- [ ] Verify signup, login, logout, and password reset.
- [ ] Verify room creation, invite code copy, joining, and membership.
- [ ] Verify realtime messaging and persistence across reloads and a second device.
- [ ] Test Firestore rules for authorized and unauthorized users.
- [ ] Fix UI errors, loading states, empty states, and mobile layout.
- [ ] Verify the live public URL and update deployment documentation.

## Phase 2 — Messaging essentials
- [ ] Unique @username with race-safe enforcement.
- [ ] Profile edit and avatar.
- [ ] Room member list and owner/moderator roles.
- [ ] Leave room, block/report, and basic moderation.
- [ ] Message pagination, edit/delete policy, and search.
- [ ] Optional reactions, replies, pins, and read receipts.

## Phase 3 — Privacy and account controls
- [ ] Device/session management.
- [ ] App lock and biometric integration.
- [ ] Encrypted local vault.
- [ ] Disappearing messages with explicit expiry and deletion semantics.
- [ ] Emergency hide mode and notification privacy.
- [ ] E2EE protocol design, threat model, independent review, then implementation.

## Phase 4 — Android app
- [ ] Generate and test Android project from the verified web build.
- [ ] Test login persistence, keyboard behavior, navigation, permissions, and network loss.
- [ ] Create signed release key and store it securely outside the repository.
- [ ] Produce and verify a release APK/AAB.
- [ ] Document safe user-approved update path.

## Phase 5 — AI and collaboration
- [ ] Design optional AI assistant and privacy consent flow.
- [ ] Evaluate provider costs/free quotas before enabling model calls.
- [ ] Add summaries, translation, drafting, and note assistance behind explicit user action.
- [ ] Add voice/video only after a tested, sustainable architecture is selected.

## Phase 6 — Productivity and personalization
- [ ] Private/shared notes and secret notes.
- [ ] Private calendar and shared countdowns.
- [ ] Themes, wallpapers, nicknames, status, favorites, and pinned content.

## Release gates
- No production release with failing build or security tests.
- No billing or paid provider without explicit owner approval.
- No E2EE claim until implemented and reviewed.
- No automatic production data/security changes without backup and review.
- Keep README and Product Vision status current after each milestone.
