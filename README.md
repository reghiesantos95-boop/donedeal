# Done Deal by Jett Lau

A separate Done Deal by Jett Lau showroom inspired by the supplied Facebook page and Luzio’s inventory/admin work. This is a new project and uses its own database, assets, and login session.

## Run locally

Node.js 24 or newer is required.

1. Copy `.env.example` to `.env` and configure SMTP. Set `FINANCING_EMAIL` to the inbox that should receive financing inquiries; if blank, inquiries go to `SMTP_USER`.
2. Install dependencies with `npm install`.
3. Start with `npm start` and open http://127.0.0.1:4175.
4. Open http://127.0.0.1:4175/admin to configure the first admin and publish real motorcycle listings.

The financing page sends submissions directly to the configured email inbox. The customer receives an in-page success only after the email provider accepts the email. The inquiry asks for contact and preference details; it does not collect identity, banking, income or document attachments. No financing rate, approval, address or contact number is assumed. Public showroom location and business channels can be added after you provide confirmed details.

No motorcycles are preloaded. Add actual units from the admin dashboard. The project stores its SQLite database, uploads, and backups in its own `data/` folder. `.env`, data, logs and dependency packages are excluded from Git.
