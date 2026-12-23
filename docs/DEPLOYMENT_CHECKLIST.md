# NoteSpace AI deployment checklist

- [ ] Create Firebase project in your Google account.
- [ ] Register a Firebase Web App and configure local `.env`.
- [ ] Enable Email/Password Authentication.
- [ ] Create Firestore Database in the intended region.
- [ ] Review `firestore.rules` before deploying.
- [ ] Run `npm install` and `npm run build`.
- [ ] Deploy Firestore rules with `firebase deploy --only firestore:rules`.
- [ ] Deploy Hosting with `firebase deploy --only hosting`.
- [ ] Test sign-up, sign-in, room creation, joining, realtime chat, refresh, and persistence with two accounts.
- [ ] Harden room-code validation and membership writes with trusted server-side functions.
- [ ] Add rate limiting, abuse reporting, account deletion, privacy policy, and data-retention controls.
- [ ] Implement and independently review end-to-end encryption before describing messages as private/E2EE.

**Do not launch publicly** while room joining and authorization are still using the current MVP rules.
