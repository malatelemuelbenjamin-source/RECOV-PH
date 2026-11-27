# RECOVPH

Philippine lost-and-found and recovery information platform. Phase 1 implementation.

RECOVPH is an independent civic platform. It is **not** a government agency, police unit, or emergency service, and the code and copy never claim otherwise.

## What this repository contains

- A React 18 + TypeScript single-page app (Vite) with public pages (including the in-kind donations register), an authenticated workspace, and an administration workspace.
- An Express API backed by SQLite (`node:sqlite`, no native modules) providing authentication, sessions, authorization, audit logging, moderation, matching, messaging, and every Phase 1 module.
- The official Philippine Standard Geographic Code (PSGC) dataset, bundled and imported transactionally, so location selectors never offer invented places.
- No seed content: no demo users, reports, organizations, volunteers, donations, notifications, statistics, testimonials, or partnerships.

## Requirements

- Node.js **22 or newer** (uses the built-in `node:sqlite` module). Tested on Node 26.
- npm.

## Quick start (one command)

Requires Node.js 22+ and npm. From the project folder:

```bash
./setup.sh
```

The script installs dependencies from `package-lock.json`, builds the SPA, imports the bundled PSGC dataset when the database does not have it yet, and starts the server at <http://localhost:3003>. Stop it with Ctrl+C. Use `PORT=8080 ./setup.sh` for another port, or `RECOVPH_SKIP_GEO=1 ./setup.sh` to skip the geography import. Re-running it is safe.

On Windows, run it with `bash setup.sh`. Without a shell, the manual equivalent is:

```bash
npm ci
npm run build
npm run geo:import            # once per database; safe to re-run
npm start                     # production server on port 3003
```

To create the first super administrator, run this once in another terminal while the server is running:

```bash
node scripts/bootstrap-owner.js --email you@example.com --username owner --name "Your Name"
```

`bootstrap-owner.js` asks for a password on an interactive terminal, or reads `RECOVPH_OWNER_PASSWORD`. The password is never passed as a command-line argument. It must be at least 12 characters and contain lowercase, uppercase, a number, and a symbol.

Until a super administrator exists, the login page, registration page, and `/admin` show a **first-run notice** with this exact command and a copy button, so the setup step is visible instead of buried in documentation. The notice disappears as soon as the role exists.

Production build:

```bash
npm run build
NODE_ENV=production RECOVPH_SECRET="$(node -e "console.log(require('crypto').randomBytes(48).toString('hex'))")" npm start
```

The server does not load `.env` automatically. See `.env.example`. On hosted deployments set variables through the platform's secret store; never commit them.

To email verification and password-reset links instead of returning them to the client, configure one provider — Resend, Brevo, or any SMTP relay, all with free tiers — plus the canonical `RECOVPH_APP_URL`, which is required so emailed links can never be derived from a request's `Host` header. See [Transactional email](docs/EMAIL.md); `npm run verify:email` checks the wiring without a provider account.

## Scripts

| Script | Purpose |
| --- | --- |
| `./setup.sh` | Install, build, import geography if needed, and start on port 3003 (`PORT` to change it) |
| `npm run dev` | Start the server (API + Vite middleware) on port 3003 |
| `npm run build` | Build the SPA into `dist/` |
| `npm start` | Serve `dist/` and the API in production mode |
| `npm run typecheck` | TypeScript check, no emit |
| `npm run db:migrate` | Re-apply schema and configuration seed (idempotent) |
| `npm run seed:config` | Seed configuration only (permissions, roles, categories, settings, policy drafts) |
| `npm run geo:import` | Validate and import the bundled PSGC dataset transactionally |
| `npm run verify:email` | 52 email checks against local SMTP/HTTP fakes, no provider account needed |
| `npm run verify:all` | All five suites on disposable databases: Prompts 1–30 page/admin/smoke, 31–65 Phase 2 and 66–95 Phase 3 (649 checks) |
| `npm run verify:phase2` | 410 end-to-end checks for item details, claims, alerts, lifecycle, and the Prompt 50–64 recovery domains on a disposable database |
| `npm run verify:phase3` | 134 end-to-end checks for the Prompts 66–95 recovery network, including communities, campaigns, events, assessments, signals, handovers, custody, contributions, scoped moderation, safety signals, media, privacy, PWA and regression |
| `npm run email:check -- --to you@example.com` | Send one test message through the configured email provider |
| `node scripts/bootstrap-owner.js` | Create the first super administrator (server-side only) |
| `node scripts/smoke-test.js` | End-to-end API smoke test against a running server |
| `node scripts/verify-admin.js` | Admin screen response shapes and action-form bodies (disposable database) |
| `node scripts/verify-pages.js` | Every page's API surface for visitors, accounts, and administrators (disposable database) |

## Configuration

| Variable | Default | Meaning |
| --- | --- | --- |
| `PORT` | `3003` | HTTP port |
| `HOST` | `0.0.0.0` | Bind address |
| `NODE_ENV` | development | `production` serves `dist/` and marks cookies `Secure` behind HTTPS |
| `RECOVPH_DATA_DIR` | `server/data` | SQLite database and uploaded files |
| `RECOVPH_SECRET` | generated | Server-side signing secret; set a stable value in production |
| `RECOVPH_ALLOWED_HOSTS` | none | Comma-separated hostnames accepted by the dev server (needed for hosted previews) |
| `RECOVPH_EMAIL_PROVIDER` | none | `resend`, `brevo`, or `smtp`; unset means links are returned instead of emailed |
| `RECOVPH_EMAIL_API_KEY` | none | Resend/Brevo API key (environment only, never stored in the database) |
| `RECOVPH_EMAIL_FROM` | none | Sender, e.g. `RECOVPH <no-reply@yourdomain.com>` |
| `RECOVPH_SMTP_URL` | none | SMTP relay for `RECOVPH_EMAIL_PROVIDER=smtp` |
| `RECOVPH_APP_URL` | none | Absolute public origin used in emailed links. **Required whenever email delivery is configured**; email stays disabled without it |

Full detail, including DNS and troubleshooting, is in [Transactional email](docs/EMAIL.md).

## Architecture

```
src/                 React application
  components/        Design system and layouts
  lib/               API client, auth context, hooks, formatting
  pages/             Public, auth, workspace, and admin pages
server/
  index.js           Express bootstrap, security headers, CSRF/origin check, routing
  db.js              Schema, configuration seed, data helpers
  auth.js            Password hashing, sessions, requireAuth / optionalAuth
  util.js            HTTP errors, validation, pagination, rate limiting
  mailer.js          Resend/Brevo/SMTP delivery, quotas, provider status
  email-templates.js Branded verification, reset, and test messages
  events.js          Server-Sent Events hub (notifications and messages)
  psgc.js            PSGC import (validation + transaction)
  routes/            auth, core, reports, moderation, messages, safety,
                     privacy, help, directories, admin
scripts/             migrations, seeds, PSGC import, owner bootstrap, smoke test
data/psgc/2025-2Q/   Bundled official PSA PSGC data with attribution
docs/                Database, security, API, testing, and completion notes
```

The dev server serves `/api/*` from Express and everything else through Vite middleware on one port. In production the same server serves the built SPA and falls back to `index.html` for client routes.

## Fresh clone checklist

1. `npm install`
2. `node scripts/migrate.js`
3. `node scripts/import-psgc.js`
4. `node scripts/bootstrap-owner.js ...`
5. `npm run dev`

Steps 2–4 are safe to repeat; they never overwrite real user data and never insert demo content.

## Documentation

- [Database](docs/DATABASE.md)
- [Security model](docs/SECURITY.md)
- [API reference](docs/API.md)
- [Transactional email](docs/EMAIL.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Complete program coverage, Prompts 1–95](docs/ALL-PROMPTS.md)
- [Testing and verification](docs/TESTING.md)
- [Phase 1 completion matrix](docs/PHASE-1-COMPLETION.md)
- [Phase 2: items, claims, alerts, lifecycle](docs/PHASE-2.md)
- [Phase 3: nationwide recovery network](docs/PHASE-3.md)
- [Phase 3 final report](docs/PHASE-3-FINAL-REPORT.md)

## Phase 2 (implemented scope)

- **Structured item reporting.** Category-driven identification fields, private serial/notes kept separate from public attributes, custody reporting for found items, and an explicit visibility preference.
- **Ownership claims.** Signed-in users can claim a found-item report with a private explanation. Reviewers record decisions with a note; approval only permits a supervised handover, which must be recorded separately. A claim is never proof of ownership.
- **Saved-search alerts.** Filters saved from the public directory produce in-app notifications when a reviewer actually publishes a matching report.
- **Lifecycle.** Owners can reopen closed cases; published listings expire (default 90 days) and are archived with a recorded reason, never deleted.
- **Administration.** Item subcategories and fields are managed at `/admin/item-catalog`; claims are reviewed at `/admin/claims`.

Full detail, including what is *not* implemented, is in [Phase 2](docs/PHASE-2.md).

## Phase 3 (implemented scope)

- **Communities.** A PSGC-derived region/province/city/municipality/barangay directory with genuine membership, community feeds, member-only posting and strict privacy.
- **Campaigns, notices, events and knowledge.** A shared, server-validated review workflow with publisher authorization, PSGC coverage, registration and attendance kept separate, approved media, source references, expiry and scored training assessments.
- **Coordination.** Partner referrals with consent disclosure, safe-handover records, restricted case rooms, escalation and authorised export summaries.
- **Trust and safety.** Moderator-only governance/safety workflows with administrator-granted geographic scopes, automatic reviewable safety signals, content reports, a moderation queue and audit history.
- **Recovery coordination.** Case-scoped workspaces with reviewed recovery signals, two-sided handover confirmation, recorded custody, milestone timelines, secure JSON/CSV exports and contribution history derived only from genuine activity.
- **Experience.** Language/accessibility preferences, reviewer-approved translations, derived onboarding, user-controlled digest preferences, a privacy-safe area map view, browser-local report drafts and an installable public-shell PWA with an offline indicator.

Full detail, per-prompt status and verified limitations are in [Phase 3](docs/PHASE-3.md) and the [final report](docs/PHASE-3-FINAL-REPORT.md).

## Limitations you must know before deploying

- **No row-level security database.** SQLite has no RLS. Authorization is enforced in server code for every request; there is no database-level policy layer. Read [Security](docs/SECURITY.md) before making any claim about "RLS".
- **Email is optional until you configure it.** With Resend, Brevo, or SMTP configured, verification and password-reset links are emailed and never returned by the API. With nothing configured, links are returned to the requesting client so the flows stay usable, visibly labelled `not_configured`; that fallback is for development and must not be used for a public launch. SMS, push, and Google sign-in providers do not exist, and OTP phone verification is deliberately unavailable rather than simulated.
- **The deployment is a single Node process with SQLite and local uploads.** It works on any host with a persistent disk (Render with a disk, Railway, Fly.io, a VPS, Docker) but **not** on Vercel, Netlify, or Cloudflare Workers as-is, which have no persistent filesystem and no `node:sqlite`. See [Deployment](docs/DEPLOYMENT.md) for the exact requirements and what a serverless migration would involve.
- **No payment processing.** Monetary donations are disabled; the platform only supports in-kind donation records with inspection and distribution logs.
- **Legal policies are drafts.** The Terms, Privacy Policy, and related drafts require review by a qualified Philippine privacy lawyer. The app labels them as drafts and does not claim compliance certification.
- **PSGC data is the 2025 2nd-quarter release**, not the current quarter. Counts differ slightly from PSA's published summary because the importer keeps HUC/ICC pseudo-provinces and Manila's sub-districts; see [Database](docs/DATABASE.md).
- **Matching is advisory.** The matching engine produces suggestions with recorded signals; a human reviewer decides relevance, and the UI never presents a suggestion as a confirmed match.
- **Claims are advisory too.** A claim, an identity check, an approval, or a recorded handover never establishes legal ownership. Reviewers record what was checked; the platform does not adjudicate disputes.
- **Phase 2 covers Prompts 31–65** and **Phase 3 covers Prompts 66–95**, the complete Phase 3 community-network specification provided in this project (see [Phase 2](docs/PHASE-3.md) and the [Phase 3 final report](docs/PHASE-3-FINAL-REPORT.md)). Prompts 96–150 are not present in the supplied specification and are not part of this build.
- **Phase 3 has deliberate limits.** Volunteer, assistance, organisation and messaging prompts extend the existing Phase 1 systems rather than duplicating them. Assessments are knowledge checks, not certifications; the map is a privacy-safe area list, not a street map; offline drafts are browser-local without attachments or background sync; machine translation and external notification delivery are not configured. See the [final report](docs/PHASE-3-FINAL-REPORT.md).
