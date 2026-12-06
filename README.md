# InfoVibex Edge

Market information, manually published daily levels, a historical mapping audit, and community links.

## Stack

- Next.js App Router and TypeScript
- Firebase Web SDK for public daily-level and market-update reads
- Firebase Admin SDK for protected admin writes and optional data migration
- Recharts for published, recorded mapping outcomes

## Firebase setup

1. Copy `.env.example` to `.env.local` and set the Firebase Web App values from Firebase Console → Project settings → Your apps.
2. Set `FIREBASE_ADMIN_PROJECT_ID`, `FIREBASE_ADMIN_CLIENT_EMAIL`, and `FIREBASE_ADMIN_PRIVATE_KEY` from a Firebase service account. These are server-only. Grant that service account permission to read and write Firestore.
3. Set `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and a random `ADMIN_SESSION_SECRET` of at least 32 characters in `.env.local`. Production sign-in requires an admin password of at least 16 characters; the local test password is intentionally too weak for production.
4. In Firebase Console → Firestore Database → Rules, publish the rules from `firestore.rules`. They permit public reads only for records with `status: "published"` and prohibit browser writes; admin writes go through the protected server API.
5. Start the app with `npm run dev` and open `/admin`.

The admin panel can create, edit, publish, archive, and delete daily levels and market updates, and view/delete contact form submissions in the private `contact_enquiries` collection. Public contact submissions are validated and saved through the server API; browser access to the collection remains denied by Firestore rules. Extra support/resistance levels and custom fields use simple add/remove rows rather than requiring JSON entry. The admin panel uses an HTTP-only signed session cookie; credentials and Firebase Admin keys are never sent to the browser. Direct Firestore Console edits remain supported. Public reads query for published records and sort locally, so no composite indexes are required.

## Adding a daily level

Create a document in the `daily_levels` collection. An auto-generated document ID is fine. Only these root fields are needed:

- `title` (string): instrument name
- `date` (string): `YYYY-MM-DD`
- `status` (string): set to `published` to show the record
- `marketData` is optional. Add only the fields you want to display, such as `market_bias` (`Bullish`, `Bearish`, `Sideways`, or `Neutral`), support/resistance, targets, and stop loss. If `market_bias` is omitted, the site displays `Neutral`.

`description`, `notes`, `createdAt`, `updatedAt`, `publishedAt`, `version`, and author fields are optional; you do not need to create them manually. The admin panel sets timestamps automatically for records it saves. Use actual, verified market information. The website displays the latest 30 published documents.

The public mapping audit and monthly returns are derived directly from published daily levels with recorded outcomes. Market updates can also be added to `market_updates` in Firestore; only published records are shown.

To record a verified mapping result, edit the daily-level document's `marketData` map. Set `outcome_status` to `successful` or `unsuccessful` and add `actual_outcome`. For the monthly return chart, also set `realized_return_pct` to the verified percentage as a number; `result_points` is an optional numeric field. Pending records are excluded from the historical audit.

To add a market update manually, create a document in `market_updates` with only `title` (string), `content` (string), `date` (`YYYY-MM-DD` string or Firestore Timestamp), and `status` set to `published`. `category` is optional and defaults to `Market update`; `createdAt`, `updatedAt`, and `publishedAt` are not needed. The admin panel fills timestamps automatically.

WhatsApp and Telegram channel URLs are optional and configured with `NEXT_PUBLIC_WHATSAPP_URL` and `NEXT_PUBLIC_TELEGRAM_URL`. The app does not fetch external market prices or embed external market-data widgets. Firebase Storage is not used; reference charts can be linked by public HTTPS URL.

## Existing Supabase data migration

The optional migration utility exports existing Supabase data into a private JSON backup, then imports supported records into Firestore while preserving IDs, timestamps, publication states, and outcomes. It is idempotent and does not delete or modify source records.

Use a private environment containing `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and Firebase Admin credentials:

```sh
npm run migrate:supabase -- --export
npm run migrate:supabase -- --import .\private-backups\supabase-export.json
```

Keep the export private. Existing chart-image URLs are preserved as references; the script does not copy Storage objects or delete anything from Supabase. The Supabase project and source data remain untouched. Do not commit credentials or exported personal data.

## Commands

```sh
npm run dev
npm run build
```

Market information and mapping outcomes are informational and do not guarantee future results. Trading involves risk of loss; this website does not provide financial, legal, tax, or investment advice.
