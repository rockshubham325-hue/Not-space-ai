# Firebase setup — free-tier path

This version uses Firebase Authentication, Cloud Firestore and Firebase Hosting only. It does not require Cloud Functions or a billing account.

1. Keep the Firebase project on the Spark plan; do not enable billing.
2. Enable Email/Password under Authentication → Sign-in method.
3. Create Firestore in Production mode.
4. Paste the contents of `firestore.rules` into Firestore → Rules and publish.
5. The app creates rooms with an atomic Firestore batch and uses a random 96-bit room code to join.
6. Room creators may set an optional password (minimum 6 characters). The app stores a SHA-256 digest with the room-code lookup record and checks it before adding a member.

## Deployment
A Vite production build must be generated with `npm install` and `npm run build`, then the `dist` directory deployed to Firebase Hosting. This mobile-only workflow has not yet run the build or deployed Hosting.

## Security limits
This Spark-only design has no trusted server-side rate limiter. Room codes have high entropy, but automated guessing by authenticated users cannot be fully rate-limited with client-only Firestore rules. The optional room-password digest is readable to authenticated clients who know the room code, so this is an extra access hurdle, not strong server-enforced password security; use a long, unique passphrase and do not reuse important passwords. Messages are stored as readable Firestore documents and are not end-to-end encrypted. Do not use this MVP for sensitive conversations.
