# Bwales Maritime & Defence Academy

Phase 1 is one public page, the enquiry panel, and `/admin`. The plan to replace the live Justdial site at bmda.in is in [docs/replace-bmda-in.md](docs/replace-bmda-in.md).

## Local setup

1. Start Postgres 17: `docker compose up -d`
2. Copy `.env.example` to `.env.local` and fill `BETTER_AUTH_SECRET`, `RATE_LIMIT_PEPPER`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
3. `npm run db:migrate`
4. `npm run db:seed`
5. `npm run dev`

The public page is [http://localhost:3000](http://localhost:3000). Exams, facilities, the gallery, and videos are `/exams`, `/facilities`, `/gallery`, and `/videos`. Staff sign in at [http://localhost:3000/admin](http://localhost:3000/admin).

The Turnstile keys in `.env.example` are Cloudflare’s always-pass test keys. Replace them before a public deploy. Leave `RESEND_API_KEY` empty until a sender is verified. A saved enquiry still succeeds when email is not configured.
