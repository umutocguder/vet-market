# 11Clinics

Website and patient panel for veterinary clinics. A clinic opens an account, writes its details and publishes its site at `clinics.11hopem.com/<slug>`. Pet owners ask for appointments and prescription renewals there, and open health records, lab results and hospital stays through secret links.

One Cloudflare Worker (Hono, server-side JSX), one D1 database, one R2 bucket for pictures and nightly backups.

## Run

```bash
npm ci
cp .dev.vars.example .dev.vars
npm run dev
```

The site opens at http://localhost:8791, a sample clinic at http://localhost:8791/demo.

```bash
npm run lint
npm test
```

## Layout

- `src/core`: accounts, sessions, limits, page shell, legal texts, backup.
- `src/clinic/kinds.ts`: every record type and its fields. Forms, validation and lists follow it.
- `src/clinic/panel.tsx`: the clinic's panel. `src/clinic/site.tsx`: public and shared pages.
- `src/clinic/demo.ts`: the made-up sample clinic.
- `migrations`: database schema. `scripts/restore.mjs`: turns a backup into SQL.

## First publish

Needs the owner's approval. Read `SECURITY.md` first.

```bash
npx wrangler d1 create 11clinics --jurisdiction eu
npx wrangler r2 bucket create 11clinics-files --jurisdiction eu
npx wrangler secret put SECRET
npm run migrate
npm run deploy
```

Put the database id from the first command into `wrangler.jsonc`. `SECRET` is a long random text. Do not change it later: recovery codes are hashed with it and would stop working.

Created by [11Hopem](https://11hopem.com). Copyright (c) 2026 11Hopem. All rights reserved.
