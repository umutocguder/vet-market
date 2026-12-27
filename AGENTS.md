# 11Clinics rules

11Clinics is a website and patient panel for veterinary clinics (repository: `vet-market`). It does not sell medicine, take payments or run a marketplace.

- Stack: Hono on one Cloudflare Worker, D1, R2. Same shape as 11Suite. No new dependency without a reason.
- Every query on clinic data carries the clinic id. A new route needs a test that another clinic and a visitor cannot reach it.
- Pages behind a secret link never show the owner's name, phone or the chip number.
- No real person, clinic, patient, medicine brand or review in code, tests or the sample clinic.
- Medical numbers in `public/js/tools.js` need a named source.
- Interface texts are Turkish, code and addresses are English.
- Run `npm run lint` and `npm test` before a commit. `SECURITY.md` holds the release check.

## Shared rules
Language, tests, signature, branches, commits, publishing and security follow the shared rules: read `/Users/umut/AGENTS.md` first.
Work on `dev`; `master` is only for shipped versions.
