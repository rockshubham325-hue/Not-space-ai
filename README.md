# NoteSpace AI

**Your space. Your conversations. Your control.**

NoteSpace AI is a privacy-focused, mobile-first messaging and personal-space project. The intended delivery order is **Web App first, Android app second**, using one shared codebase wherever practical.

## Product vision
The complete planned feature set, architecture principles, privacy requirements, free-tier constraints, and honest implementation status are documented in [Product Vision](docs/PRODUCT_VISION.md).

The staged implementation plan is in [Roadmap](docs/ROADMAP.md).

## Current project status
This repository contains an early React + Vite + Firebase MVP scaffold, initial Firestore rules, and Android/Web deployment workflow configuration. These files are not proof of a successful live deployment. Builds and real-device flows still need verification.

## Non-negotiable constraints
- Free-tier first. Do not enable billing, paid services, or a paid API without explicit owner approval.
- Web app before Android app.
- Never claim E2EE, secure vault, AI, calls, or automatic repair are complete until implemented and tested.
- Never commit private keys, service-account JSON, signing keys, or passwords.
- Do not automatically weaken security rules or modify production data to hide errors.

## Main docs
- [Complete Product Vision](docs/PRODUCT_VISION.md)
- [Incremental Roadmap](docs/ROADMAP.md)
- [Automatic Maintenance Policy](docs/AUTO_MAINTENANCE.md)
- [Firebase Setup](docs/FIREBASE_SETUP.md)
- [Security Notes](docs/SECURITY.md)

## Working agreement
Future requests should be implemented incrementally in this repository. Before each change, inspect the current code, preserve working behavior, run relevant checks, and update the roadmap/status. A feature is complete only after testing and verification.
