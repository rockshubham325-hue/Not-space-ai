# NoteSpace AI

**Your space. Your conversations. Your control.**

NoteSpace AI is a privacy-focused, mobile-first messaging and personal-space project. Delivery order: **Web App first, Android app second**.

## Import and deploy the web app (Vercel)

The repository is configured for Vercel + Vite.

1. Open [Vercel New Project](https://vercel.com/new).
2. Sign in with GitHub and import `rockshubham325-hue/Not-space-ai`.
3. Keep the root directory as `./` and framework preset as **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy. Vercel's Git integration will create deployments for future pushes to the connected branch.

No Vercel token or deployment secret needs to be committed to this repository. Do not add secrets to GitHub source files.

## Firebase configuration

The current app connects to Firebase project `notespace-81659` using its public web-app configuration in `src/firebase.js`. This is not an Admin/service-account credential. In Firebase Authentication, add the Vercel production domain to **Authorized domains** after the first deployment. Keep Firestore rules from `firestore.rules` published.

## Local build

```bash
npm install
npm run build
npm run preview
```

## Current implementation status

This is an early MVP: email/password authentication, basic room creation/joining, and realtime Firestore text messages. A successful Vercel deployment and live end-to-end testing are not yet confirmed. Username uniqueness, E2EE, vault, disappearing messages, AI assistant, calls, and production Android release are not implemented.

## Important constraints

- Keep infrastructure on free tiers. Do not enable billing, Blaze, paid APIs, or paid resources without explicit approval.
- Vercel Hobby is intended for personal/non-commercial use; check current provider terms before commercial use.
- Do not commit private keys, service-account JSON, signing keys, passwords, or tokens.
- Never claim E2EE or other planned security features are complete until implemented and tested.
- Do not weaken Firestore rules to bypass errors.

## Project documentation

- [Complete Product Vision](docs/PRODUCT_VISION.md)
- [Incremental Roadmap](docs/ROADMAP.md)
- [Automatic Maintenance Policy](docs/AUTO_MAINTENANCE.md)
- [Firebase Setup](docs/FIREBASE_SETUP.md)
- [Security Notes](docs/SECURITY.md)\n- [Code Audit & Test Plan](docs/CODE_AUDIT_AND_TEST_PLAN.md)

Future requests should update this same repository incrementally. Inspect current files first, preserve working behavior, run checks, and update the roadmap only after verification.
