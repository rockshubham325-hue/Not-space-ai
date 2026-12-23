# NoteSpace AI — Product Vision & Complete Feature Specification

## Product goal
NoteSpace AI is a privacy-focused, mobile-first messaging and personal-space app.

**Product promise:** Your space. Your conversations. Your control.

## Principles
- Responsive web app first; Android app second.
- Free-tier first. Never enable billing, paid APIs, or paid resources without explicit approval.
- Privacy by design and minimum data collection.
- Reliability before feature count.
- No silent destructive production changes.

## Accounts and identity
Planned: email/password signup/login, unique @username, display name, avatar, status, password reset, session management, account export/deletion, optional Google sign-in.

Username uniqueness must be enforced using a race-safe trusted mechanism before being advertised as unique.

## Messaging and rooms
Planned: one-to-one chat, group rooms, invite codes/passwords, room membership and roles, persistent realtime messages, attachments, replies, reactions, edits/deletes, search, pins, receipts, typing indicators, block/report/moderation.

Current MVP supports basic room creation/joining and realtime text messages. Do not assume advanced messaging controls exist.

## AI assistant
Planned: opt-in summaries, drafting, translation, and note assistance. AI must only receive content after explicit user action and consent. AI remains disabled until a sustainable free option or explicitly approved budget is available. Never claim free/unlimited AI without verified provider terms.

## Privacy and security
Planned: PIN/biometric lock, encrypted local vault, disappearing messages, delete-after-seen, one-time secrets, emergency hide mode, private notifications, device/session controls.

E2EE is not implemented. HTTPS and Firestore rules do not equal E2EE. A reviewed protocol, key management, recovery strategy, and independent review are required before any E2EE claim.

Never put service-account JSON, Admin credentials, private signing keys, or secrets in frontend code or this public repository.

## Calls and productivity
Planned: voice/video (evaluate WebRTC and costs first), private/shared notes, secret notes, calendar, countdowns, themes, wallpapers, nicknames, status, favorites, and pinned content. No unlimited-free calling promise.

## Platform and deployment
1. Web app: React + Vite, deployed by importing this GitHub repository into Vercel.
2. Firebase Authentication + Cloud Firestore for current MVP.
3. Android: Capacitor wrapper from the verified web build.
4. GitHub remains the source of truth; CI checks builds.

Vercel configuration includes SPA fallback routing and security/cache headers. Vercel Git integration deployment itself still requires the repository owner to connect/import the repo in their Vercel account. No deployment token is stored in this repo.

Vercel Hobby is for personal/non-commercial use; confirm current provider terms before commercial use. Keep Firebase on Spark; do not enable Blaze or billing without explicit approval.

## Automatic maintenance
Planned: CI checks, safe diagnosis, bounded retries, last-known-good deployments, rollback documentation, web version checking, and user-approved signed Android updates. Autonomous source rewriting, production data repair, and silent Android APK replacement are not implemented and must not be claimed.

## Current implementation status
Present in repository:
- React + Vite app shell and black/orange responsive UI.
- Firebase public web-app configuration.
- Email/password authentication flow.
- Basic room creation/joining and realtime Firestore text-message UI.
- Initial Firestore rules.
- Capacitor configuration and Android APK workflow.
- Vercel deployment config and GitHub Actions build check.

Not yet verified or not implemented:
- Successful Vercel production deployment and live end-to-end tests.
- Security-rule emulator tests and robust invite-code rate limiting.
- Race-safe unique usernames.
- E2EE, encrypted vault, biometric lock, emergency mode, disappearing messages.
- AI assistant, voice/video, attachments, advanced moderation, calendar.
- Signed production Android release and automatic repair/rollback.

## Definition of done
A feature is complete only after implementation, mobile/desktop checks, authorization enforcement, error/offline states, relevant automated tests, successful production build, verified deployment, documented limitations, and rollback path.
