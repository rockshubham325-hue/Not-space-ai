# NoteSpace AI — Product Vision & Complete Feature Specification

## 1. Product goal
NoteSpace AI is a privacy-focused, mobile-first messaging and personal-space app. It should feel simple for everyday users while offering private rooms, reliable messaging, useful AI assistance, and carefully controlled privacy features.

**Product promise:** Your space. Your conversations. Your control.

## 2. Product principles
- Mobile-first, responsive web app first; Android app built from the same codebase second.
- Free-first infrastructure. Prefer genuinely free tiers and open-source tools. Never enable billing or a paid service without explicit owner approval.
- Privacy by design: collect the minimum data, explain what is stored, and never claim end-to-end encryption unless it is implemented and independently tested.
- Reliability before feature count. Every feature needs tests, error states, accessibility, and a rollback path.
- Incremental delivery: implement in small stages, test each stage, then move on.
- No silent destructive actions. Database migrations, security-rule changes, account deletion, and production data repairs require review and backups.

## 3. Accounts and identity
### Planned
- Email/password signup and login.
- Display name and unique @username.
- Profile photo and optional short status.
- Password reset and sign-out from all sessions.
- Optional Google sign-in, only if it can be supported without adding paid requirements.
- Account export and account deletion flow with clear confirmation.

### Requirements
- Enforce username uniqueness on a trusted backend or another race-safe mechanism before advertising it as unique.
- Never store plaintext passwords in the app database.
- Provide clear validation and useful authentication errors.

## 4. Messaging and rooms
### Planned
- One-to-one conversations.
- Group rooms with a room name, unique invite code, and optional password.
- Create room, join room, leave room, and invite members.
- Realtime message delivery and persistent history across refreshes and devices.
- Text messages first; attachments, image sharing, replies, reactions, edits, and message deletion later.
- Room member list, owner/moderator roles, mute/block/report controls.
- Search messages and pin/star important messages.
- Read receipts and typing indicators only after privacy and data-cost review.

### Room security
- Invite codes must have high entropy and must not be enumerable.
- Joining should be rate-limited when a trusted backend is available. Client-only rules cannot provide robust server-side rate limiting.
- Validate membership and message ownership in Firestore Security Rules.
- Avoid exposing room metadata or member lists to non-members.
- Define clear ownership transfer and room deletion behavior before launch.

## 5. AI assistant
### Planned
- Optional AI helper inside the app for summaries, drafting, translation, and explaining shared notes.
- User must explicitly invoke AI; do not send private messages to an AI provider in the background.
- Show what content is being shared with the AI and let users cancel.
- Provide per-room and per-message controls for AI access.
- Add quotas and transparent usage information.

### Constraints
- AI model/API use may incur costs. AI features must remain disabled until a sustainable free option or an explicitly approved budget is available.
- Never advertise AI as free or unlimited unless the provider's current terms and quotas support that claim.
- Do not use private conversations for model training without explicit consent.

## 6. Privacy and security features
### Planned
- App PIN lock and biometric unlock where supported by the operating system.
- Private vault for user-selected files/notes.
- Disappearing messages with clear expiry semantics.
- Delete-after-seen and one-time secret messages.
- Emergency privacy mode that quickly hides sensitive app content.
- Secret notification previews and configurable lock-screen visibility.
- Session/device management and security alerts.

### Security requirements
- End-to-end encryption (E2EE) is a future major milestone, not currently implemented. It requires a reviewed protocol, key management, device recovery strategy, and independent security review.
- HTTPS transport and Firebase security rules do not equal E2EE.
- A PIN screen alone does not encrypt server-stored content.
- Never put service-account JSON, admin credentials, private signing keys, or secrets in the frontend or public Git repository.
- Keep security rules least-privilege and test them in the Firebase Emulator before release.
- Threat-model lost devices, compromised accounts, malicious room members, invite-code guessing, and backup exposure.

## 7. Calls and communication
### Planned
- Voice calls.
- Video calls.
- Call permissions, ringing, missed-call history, mute, speaker, camera controls.
- Evaluate WebRTC and signaling options with strict free-tier/cost limits before implementation.
- Clearly document that TURN relay traffic or hosted calling services may incur costs; do not promise unlimited free calls.

## 8. Personal productivity and social features
### Planned
- Private notes and shared secret notes.
- Private calendar and shared countdowns.
- Favorites, pinned messages, starred content.
- Custom chat wallpapers, themes, and partner/friend nicknames.
- Custom status and profile customization.
- One-time secret notes and scheduled message expiry.
- Optional lightweight games/activities only if they do not compromise performance or privacy.

## 9. UX and design
- Premium dark theme with black/charcoal surfaces and orange accent.
- Clean typography, clear navigation, responsive layouts, and accessible contrast.
- Touch-friendly controls and support for small Android screens.
- Fast loading, meaningful empty states, loading states, offline/error feedback.
- Do not make visual polish a substitute for security or functionality.

## 10. Automatic maintenance and updates
### Planned
- CI checks on every code change: dependency install, lint/type checks when configured, tests, and production build.
- Prevent deployment when checks fail.
- Diagnose build/runtime failures and offer safe, bounded repair suggestions.
- Retry only transient failures; do not loop endlessly on code/configuration errors.
- Preserve the last known-good deployment and document rollback.
- Web app checks a version manifest and refreshes when a newer deployment is available.
- Android updates use a signed release/Play Store or user-approved APK install. Android cannot silently replace its own installed APK.

### Safety boundaries
- No autonomous rewriting of production source, Firestore rules, credentials, or user data without review.
- No automatic security-rule relaxation to make an error disappear.
- Back up before migrations or destructive repairs.
- Report the exact error, proposed fix, tests run, and rollback path.

## 11. Platform and architecture
### Delivery order
1. Responsive web app MVP.
2. Web app tests and free-tier deployment.
3. Android package from the same web codebase (Capacitor or another suitable wrapper).
4. Native integrations only when they provide clear value.

### Current technology direction
- React + Vite frontend.
- Firebase Authentication and Cloud Firestore for current MVP.
- Firebase Spark plan as the required initial constraint.
- Firebase Hosting only if current Spark limits and project configuration support the required deployment.
- GitHub as the source of truth; GitHub Actions for build/test/release automation.
- Reassess architecture if a feature cannot be implemented safely within free-tier constraints.

## 12. Free-tier policy
- Keep the project on free plans by default.
- Never add a billing account, enable Blaze, purchase a domain, use paid APIs, or create paid resources without explicit approval.
- Monitor quotas and provide graceful limits before reaching them.
- If a requirement cannot be delivered safely and reliably for free, explain the trade-off and defer it rather than silently introducing costs.
- Free tiers can change; verify provider limits before relying on them.

## 13. Current implementation status (must be kept honest)
The repository currently contains an early MVP scaffold:
- React/Vite app shell.
- Firebase client configuration.
- Email/password authentication UI and basic auth flow.
- Basic room creation/joining and Firestore realtime message UI.
- Initial Firestore rules and basic dark/orange styling.
- Capacitor configuration and a GitHub Actions Android APK workflow have been added.
- A Firebase Hosting workflow/configuration has been added but deployment credentials and successful live deployment are not confirmed.
- A web version-check/reload hook has been added; it only works after a new version is deployed.

Not yet verified or not implemented:
- Successful production deployment and live end-to-end tests.
- Robust server-side invite-code rate limiting under Spark-only constraints.
- Unique usernames enforced safely.
- E2EE, private vault encryption, biometric lock, emergency mode, disappearing messages.
- AI assistant, voice/video calls, attachments, advanced moderation, calendar.
- Autonomous source-code repair and automatic rollback.
- Signed production Android release and in-app update delivery.

Do not change this section to claim a feature is complete until it is implemented, tested, and verified.

## 14. Definition of done for every feature
A feature is complete only when:
1. Requirements and privacy implications are documented.
2. UI works on a small Android screen and desktop browser.
3. Authentication and authorization are enforced server-side/rules-side.
4. Loading, empty, offline, and error states are handled.
5. Automated tests pass, including negative/security cases where relevant.
6. Production build succeeds.
7. Deployment is verified.
8. Known limitations are documented and rollback is possible.
