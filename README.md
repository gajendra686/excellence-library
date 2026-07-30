# Excellence Library Management System

Production-ready owner-operated library PWA using browser-native JavaScript and a Google Sheets / Apps Script backend.

## Setup and deployment

1. Create a Google Sheet for the library and open **Extensions → Apps Script**.
2. Add every `.gs` file from `GoogleAppsScript/` to that Apps Script project, preserving each filename. Save the project.
3. From the editor, run `configureOwner('owner@yourdomain.com', 'strong-password')`. Authorize it. This creates all required sheets. On the first Seats screen the backend seeds exactly 48 seats.
4. Deploy using **Deploy → New deployment → Web app**. Execute as **Me**. Set access to the users who may use the owner application, deploy, and copy the `/exec` URL.
5. Put that URL in `config.js` as `APP_CONFIG.API_URL`.
6. Host the browser files over HTTPS (GitHub Pages, Netlify, Cloudflare Pages, or equivalent). The PWA service worker requires HTTPS; it will not work from a local `file://` URL.

## Operational notes

- Passwords are SHA-256 hashed in Apps Script. Sessions are cached for six hours and are required for every private endpoint.
- The owner can reset the password in the Apps Script console with `resetOwnerPassword(email, newPassword)`.
- Google Apps Script web apps provide `doGet` and `doPost`; logical `UPDATE`, `DELETE`, and `SEARCH` methods are passed in a JSON POST request.
- Backup to Drive uses `backupFolderId` from Settings when provided, otherwise it writes to the account root Drive folder. Download/restore JSON backups are available in the app.
- Receipt and invoice numbers are generated server-side for payments. WhatsApp message generation is isolated in `Notification.gs`, so a WhatsApp provider can be integrated without altering student or payment logic.

## Project map

The frontend modules correspond directly to application areas. Apps Script separates request handling (`Code.gs`, `API.gs`), authentication, validation, database utilities, and business modules. Spreadsheet headers are centralized in `Sheets.gs`.
