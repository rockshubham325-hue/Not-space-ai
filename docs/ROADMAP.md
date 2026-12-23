# NoteSpace AI — Incremental Roadmap

This roadmap is intentionally staged. Work in order; do not start later stages while earlier stages have release-blocking defects.

## Phase 0 — Repository and build foundation
- [x] React + Vite scaffold committed.
- [x] Firebase client configuration committed.
- [x] Initial Firestore rules committed and manually published by project owner.
- [x] Capacitor Android wrapper configuration added.
- [x] GitHub Actions workflow files added for web hosting and Android APK build.
- [x] Initial web version polling hook added.
- [ ] Validate all workflows against the current default branch and correct any errors.
- [ ] Confirm reproducible npm install and production build.
- [ ] Add automated linting, tests, and Firebase Emulator security-rule tests.
- [ ] Confirm GitHub Actions secrets/permissions without exposing credentials.

## Phase 1 — Web MVP stability (priority)
- [ ] Verify signup, login, logout, and password reset.
- [ ] Verify room creation, invite code copy, joining, leaving, and membership.
- [ ] Verify realtime messaging and persistence after reload and on a second device.
- [ ] Validate Firestore rules against authorized and unauthorized scenarios.
- [ ] Fix UI errors, loading states, empty states, and mobile layout.
- [ ] Deploy web app on an approved free tier and verify the public URL.
- [ ] Add monitoring/error reporting only if a suitable free option exists and privacy is respected.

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
