# NoteSpace AI

Responsive React + Vite messaging MVP using Firebase Authentication and Cloud Firestore.

## Included in this first commit
- Email/password sign-up and sign-in
- Display-name profile
- Create a group room and generate a share code
- Join a room by code
- Realtime Firestore messages
- Responsive black/orange interface

## Local setup
1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and enter your Firebase Web App configuration.
4. In Firebase Console, enable Authentication → Email/Password and create a Cloud Firestore database.
5. Deploy `firestore.rules` in Firebase Console → Firestore → Rules.
6. Run `npm run dev`. Run `npm run build` for a production build.

## Important limitations before public launch
This is an MVP starter, not a production-audited messenger. Room-code join is intentionally basic and needs server-side rate limiting, abuse controls and stronger authorization before handling sensitive conversations. The current rules allow a signed-in user to read a room document and self-join if they know its ID; use callable Cloud Functions to validate invite codes and create membership records before public launch. Username uniqueness is not enforced. Messages are **not end-to-end encrypted**. AI assistant, voice/video, private vault, disappearing messages and biometric lock are not implemented. Never commit real secrets or use open Firestore rules.
