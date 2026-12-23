# Automatic maintenance policy

## Automatic updates
- The web client checks `/version.json` once at startup and every 60 seconds.
- When a newer deployed version is detected, the page reloads to load the new build.
- A failed/offline version check is ignored; it must never interrupt an active session.
- Increment the version string in `public/version.json` for every release.

## Automatic recovery
- CI must install dependencies and run the production build before deployment.
- Retry only transient network/deployment failures. Do not repeatedly retry code or configuration errors.
- A failed build must never be deployed.
- Keep the previous successful deployment available for rollback.
- Runtime recovery may reload the page only after an uncaught fatal UI error; preserve user-entered unsent text where possible.

## Safety boundaries
- Never let the client rewrite source code, Firestore rules, credentials, or production data automatically.
- Never expose Firebase Admin SDK keys or service-account JSON in the browser or repository.
- Security-rule changes, database migrations, authentication changes, and destructive repairs require review and backup.
- Android updates are delivered through a signed APK release or Google Play update flow. Android does not permit a normal app to silently replace its own installed APK.

## Current status
The version polling hook is implemented for the web client. This does not yet implement autonomous source-code repair, rollback automation, or Android in-app update delivery. Those require CI/CD credentials, release signing, tests, and explicit release controls.
