# Steward OS

VVIP Personal Stewardship OS is a private, responsive personal-operations platform for body transformation, fitness, nutrition, recovery, health records, grooming, wardrobe and public readiness. It runs as a static React PWA on GitHub Pages, with optional Firebase production storage and Google Apps Script automation.

The repository starts in **demo mode** when Firebase variables are absent. Demo records are synthetic, clearly labelled and kept in memory. Production mode requires Firebase Authentication and uses Firestore plus private Storage.

## What works

- Executive dashboard and responsive desktop/mobile navigation.
- Today timeline with completion, reasoned skip and one-occurrence rescheduling.
- Validated quick entry for weight/waist, blood pressure, meals, workouts and appointments.
- Twelve weeks of isolated synthetic chart data; reset and clear controls.
- Body, nutrition, training, recovery, vitals/labs, skin, grooming, hair/beard, dental, wardrobe and public-event views.
- Recurring daily, selected-weekday, every-N-day, weekly, monthly and one-time routines.
- Private progress uploads with consent, hidden previews and authenticated blob retrieval.
- Calendar, printable daily brief, weekly report, CSV/JSON export (private media excluded).
- Principal/steward/specialist permission model and immediate specialist revocation.
- PWA/offline shell, friendly error handling, inactivity blur and keyboard command palette (`Ctrl/Cmd + K`).
- Strict Firestore/Storage rules, Firebase indexes and a GitHub Pages workflow. The optional Apps Script project is kept local for manual upload.

## Repository map

```text
src/
  components/      shell, charts, forms and accessible UI primitives
  config/          Firebase initialization
  data/            generated synthetic demo records
  pages/           lazy-loaded product modules
  services/        Firestore and private Storage operations
  store/           shared demo/production application state
  types/           normalized TypeScript domain contracts
  utils/           calculations and recurrence engine
  validation/      Zod schemas
apps-script/       local-only Calendar, email, reminders and Sheets backup (not committed)
docs/              architecture and security operations
tests/             calculation, recurrence and validation tests
.github/workflows/ automated GitHub Pages build and deployment
```

## Prerequisites and local run

Install the current Node.js LTS (Node 24 recommended) and npm. Then:

```bash
npm install
npm run dev
```

Open the URL Vite prints. With no `.env`, the app opens directly in safe demo mode. Validate a production build with:

```bash
npm test
npm run build
npm run preview
```

## Firebase production setup

1. Create a Firebase project and a Web App.
2. Enable **Authentication → Email/Password**. Create the initial principal Auth user.
3. Create Firestore in your required region and enable Storage. Choose regions and retention appropriate for private health information.
4. Copy `.env.example` to `.env` and fill the six `VITE_FIREBASE_*` web-app identifiers. Do not add service-account credentials.
5. Install the Firebase CLI, sign in, copy `.firebaserc.example` to `.firebaserc`, and replace the project ID.
6. Deploy access controls before using real information:

   ```bash
   firebase deploy --only firestore:rules,firestore:indexes,storage
   ```

7. The initial principal ID is the principal Auth UID. Create `principals/{uid}/profile/main` with the profile fields defined in `src/types/models.ts`, or sign in and use the seeded profile shape as a guide.
8. For another user, create `principals/{principalId}/access/{userUid}` with `active: true`, a supported `role`, and explicit boolean `permissions`. Never grant by email or by knowing an ID alone.
9. Enable Firebase App Check and monitoring before production use.

Firebase client configuration is not a secret. Authentication and deployed rules protect records. Never place service accounts or Google private keys in the frontend.

## GitHub Pages deployment

1. Push the repository to a GitHub repository with `main` as the deployment branch.
2. In **Settings → Pages**, select **GitHub Actions** as the source.
3. Add the Firebase values as repository **Actions secrets** using the names in `.env.example`. Add `VITE_APPS_SCRIPT_ENDPOINT` only when configured.
4. Push to `main`. `.github/workflows/deploy.yml` installs dependencies, runs tests, builds and deploys `dist`.

Vite uses a relative base (`./`) and the UI uses `HashRouter`, so `https://username.github.io/repository-name/` and deep-route refreshes work without a custom 404 page. If a host requires an explicit base, set `VITE_BASE_PATH=/repository-name/`.

## Apps Script

The `apps-script/` directory is intentionally excluded from GitHub and remains in the local project for manual upload to Google Apps Script. Script IDs, calendar IDs, spreadsheet IDs, authorized emails and shared secrets belong in `PropertiesService`, never committed source. Firebase remains the primary login and record system.

## Backup, restore and deletion

- Export selected records through Reports before material changes. JSON/CSV omit media by default.
- Schedule managed Firestore exports and protected Storage backups; a Google Sheet receives summaries only.
- Keep `.env` and permission configuration in a secure recovery system.
- Test restoration into a non-production Firebase project.
- For account deletion: require recent reauthentication, offer export, delete private Storage, delete every principal subcollection and access record, delete the principal document, then delete the Auth account. Verify backups follow the stated retention policy.

## Privacy warnings

This application is not a physician and does not diagnose. Thresholds must be configured with the appropriate clinician. Medication is record-only. Photos are not used to identify, score attractiveness, infer body fat or diagnose disease. Do not store government IDs, passport data, banking information, real media or health documents in GitHub.

## Troubleshooting

- **Demo mode appears in production:** one or more Firebase build-time secrets is absent. All required Firebase variables must be present during `npm run build`.
- **Permission denied:** confirm the signed-in UID, principal path, `principalId` field, access document and deployed rules.
- **Photo upload denied:** confirm authentication, file type (JPEG/PNG/WebP/PDF), size under 15 MB and deployed Storage rules.
- **GitHub Pages is blank:** confirm the Actions build succeeded and Pages uses GitHub Actions. Keep `HashRouter` and the relative base.
- **Apps Script fails:** use the `/exec` deployment URL, review execution permissions and Script Properties, and redeploy after code changes.
- **Calendar duplicates:** persist the returned Calendar event ID and update it instead of creating a new event.

See [architecture](docs/ARCHITECTURE.md) and [security operations](docs/SECURITY.md) for production review.
