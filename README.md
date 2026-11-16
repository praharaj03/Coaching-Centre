# Future Foundation Coaching Centre

A dark coaching-centre website with a separate staff workspace. Built with Next.js 15, React, TypeScript, Tailwind CSS, MongoDB, and Nodemailer.

## Website structure

The public site includes a coaching homepage, Foundation/JEE/NEET programme pathways (`/courses`), admission enquiries and FAQs (`/admissions`), centre contact details (`/contact`), feedback (`/feedback`), and staff login (`/login`). Programme cards preselect the relevant admission enquiry. The interface uses a consistent dark appearance across desktop and mobile.

The staff workspace includes an overview dashboard (`/home`), student and faculty directories, enrollment, dated attendance, fee and salary status, and administrator-only record management. A responsive sidebar connects the workspace pages.

See [design and image details](docs/design-assets.md) for the visual direction and generated classroom asset.

## Run locally

Requires Node.js 22.19 or later and MongoDB.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Before staff login, add the settings from [.env.example](.env.example) to your existing `.env.local`. Do not overwrite an existing database URI. Generate `AUTH_SECRET` using the command in the example; configure an administrator email and a password of at least 12 characters. The optional teacher account can view staff records; administrator access is required for all record changes. Use different emails for each account.

No default credentials or public signup are enabled. `/auth` redirects to the staff login. Authentication uses signed, expiring, HTTP-only cookies with SameSite protection and Secure cookies in production. Changing the account password or signing secret invalidates existing sessions. Run production behind HTTPS. If a reverse proxy changes the request protocol or host, set `APP_ORIGIN` to the canonical public origin (for example `https://your-domain.example`).

## Records

`MONGODB_URI` configures MongoDB (`MONGO_URI` is also supported for existing setups). `MONGO_DB_NAME` chooses the dedicated application database and defaults to `future_foundation`. Run `npm run db:setup` to create the database and initialize its `centre_records` collection with an empty centre record. Setup is safe to rerun and preserves existing data. Add students and teachers from the admin dashboard; those records are shared by the directories, enrollment, attendance, and payment status pages.

Attendance is recorded per date, with separate present, absent, and not-recorded states. Attendance percentages count recorded days only. Fee and salary controls record a paid/unpaid status; they do not collect money or generate receipts.

For demonstration data, run `npm run db:seed`. This adds 50 fictional students and 20 fictional teachers, with names marked `(Demo)`, masked contact numbers, and sample attendance and payment statuses. It appends to existing records and uses stable sample IDs, so rerunning it does not create duplicate samples. It requires an explicit `MONGO_DB_NAME` in `.env.local`.

Writes check the administrator session on the server and use revision checks to preserve concurrent changes. Failed saves leave the form intact and display an error. The current single-centre storage design limits students and teachers to 1,000 each; a larger installation should use separate indexed collections and pagination.

## Feedback

See [SETUP_EMAIL.md](SETUP_EMAIL.md). Public feedback and admission enquiry forms call `/api/send-feedback`; it validates input and confirms success only after the SMTP server accepts the message. Missing configuration or delivery failure returns a visible error and an email contact link. Admission enquiries do not automatically enroll students. No form contents are logged.

## Verification

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Browser tests start an isolated local server on port 3100 with test-only credentials. They disable the real MongoDB connection and SMTP settings; UI record tests use an intercepted API fixture and do not modify your database or send email. Regression tests cover validation, record changes, attendance calculations, signed session integrity, expiry, and role checks. Live MongoDB and SMTP verification requires your configured services.

The instance-local request limiter is suitable for a single process. Use a shared limiter before scaling across replicas. Staff accounts are environment-managed; larger deployments should integrate a managed identity provider and centralized session revocation.

Dependency overrides pin patched PostCSS and brace-expansion releases and a patched minimatch for the TypeScript ESLint parser. Review them when upgrading Next.js or ESLint. The repository uses the flat ESLint configuration in `eslint.config.mjs`.
