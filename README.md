# Arjun Money Manager

A mobile-friendly personal income, expense, savings and RD tracker.

## Files
- `index.html` — page structure
- `style.css` — layout and styling
- `script.js` — tracker logic and local browser storage
- `manifest.json` — installable PWA metadata
- `service-worker.js` — offline app caching
- `icons/` — app icons

## GitHub upload
Upload the complete contents of this folder to the root of a GitHub repository.

## Important current limitations
- This is still a local browser test version. Data is stored in this browser on this device.
- Google sign-in, Firebase cloud sync and automatic Google Sheets sync are NOT configured.
- Use the Data tab to export a JSON backup before clearing browser data or changing devices.
- The current app supports the existing tracker features; it does not yet generate a true `.xlsx` workbook.
- For PWA installation, deploy over HTTPS (GitHub Pages provides HTTPS).
