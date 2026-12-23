# Firebase setup for NoteSpace AI

This repository contains the app code and Firebase deployment configuration. It does **not** create a Firebase project inside your Google account automatically.

## 1. Create a Firebase project

1. Open https://console.firebase.google.com/ and sign in.
2. Select **Add project** and create a project named NoteSpace AI (or another name).
3. In Project settings, add a **Web app** and copy its Firebase web configuration.
4. In **Authentication → Sign-in method**, enable **Email/Password**.
5. In **Firestore Database**, create a database. For initial testing, choose a region close to your users and keep production data in that region.

## 2. Configure the local app

1. Clone this repository and run `npm install`.
2. Copy `.env.example` to `.env`.
3. Fill in the values from the Firebase Web App config:

```env
VITE_FIREBASE_API_KEY=your_web_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Use the exact values shown by Firebase; the storage bucket domain can vary by project.

Do not commit `.env`. The repository's `.gitignore` should keep it out of Git. Firebase web config is intended to be present in browser apps, but access must be protected by Authentication, Firestore Rules, and appropriate Firebase restrictions. Never put service-account JSON or Admin SDK private keys in a browser app.

## 3. Deploy Firestore rules and Hosting

Install the Firebase CLI:

```bash
npm install
npm install -g firebase-tools
firebase login
```

From the repository root, either copy `.firebaserc.example` to `.firebaserc` and replace the project ID, or select the project interactively:

```bash
firebase use --add
```

Then deploy the Firestore rules:

```bash
firebase deploy --only firestore:rules
```

Build and deploy the web app:

```bash
npm run build
firebase deploy --only hosting
```

The Hosting configuration serves the Vite production build from `dist` and rewrites app routes to `index.html`.

## 4. Verify before inviting users

- Create two test accounts in separate browsers/devices.
- Create a room with account A; join with account B using its room code.
- Send messages from both accounts and verify realtime updates.
- Refresh both browsers and sign back in to confirm messages persist.
- Test that a user who is not a room member cannot read its messages.

## Important security status

This is an early MVP. The current room-code joining flow is **not production hardened**: an authenticated user can attempt to join a room if they obtain its room code, and the client writes room membership directly. Before public launch, move room creation/joining to trusted server-side Cloud Functions or another authenticated backend, validate room codes server-side, add rate limiting and abuse controls, and tighten the Firestore rules.

Messages are currently stored as readable Firestore documents. They are **not end-to-end encrypted**. Do not use this app for sensitive or confidential conversations yet.
