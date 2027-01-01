# Arjun ♥ Salma Money Manager

Love-theme responsive personal finance tracker (static/PWA).

## Working features
- Income, expenses, savings funds and recurring-deposit entry tracking
- Cash and bank balances, dashboard totals and goal progress cards
- Transaction lists with delete controls
- Period reports, date-wise transaction reports and savings reports
- JSON export and JSON backup import
- Offline-capable PWA shell and mobile install manifest

## Storage and cloud login
This build stores records in the browser's local storage on the current device. Google/Gmail authentication and Firebase cloud sync are **not configured**. To enable secure cross-device sync, connect the Firebase project, enable Google sign-in, configure the authorized GitHub Pages domain, and add Firestore rules scoped to the signed-in user's UID. Do not publish service-account credentials.

## Publish
Upload the contents of this folder to the existing GitHub repository (keep `index.html`, `style.css`, `script.js`, `manifest.json`, `service-worker.js`, and `icons/` in the repository root).
