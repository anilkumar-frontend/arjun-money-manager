# Arjun Money Manager — Simple & Clean Purple

## Files
- `index.html` — app layout
- `style.css` — responsive purple design and dark theme
- `script.js` — income, expenses, savings goals, RD, reports and backup
- `manifest.json` / `service-worker.js` — PWA install and offline cache
- `icons/` — app icons

## Deploy to GitHub Pages
Upload the contents of this folder to the root of `anilkumar-frontend/arjun-money-manager`, replacing the existing files. Keep the repository's `icons` folder if it contains other assets; this ZIP includes its own icon files.

## Data safety
The app deliberately keeps the existing localStorage key `arjun_money_manager_test_v1` and the existing transaction structure so data already saved in this browser can continue to load. Back up your data before replacing files.

## Current limitations
Data is stored only in the current browser/device. Google sign-in and cloud sync are not configured. CSV export opens in Excel; PDF export is available through Print / Save PDF. CSV is not a native `.xlsx` workbook.
