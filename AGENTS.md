<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Bwales Maritime & Defence Academy (BMDA)

## Stack & Structure

- **Framework:** Next.js `16.5.1` (App Router, Turbopack), React `19.3.1`, TypeScript `strict` (`tsconfig.json`).
- **Styling & Type:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`) in `app/globals.css` + `Source_Sans_3` via `next/font/google` (`--font-source` / `font-sans`) in `app/layout.tsx`.
- **Data, Auth & Services:** Drizzle ORM + Postgres (`@neondatabase/serverless` / `pg`), Better Auth (`lib/auth.ts`), Zod (`lib/validations/`), Resend (`lib/email.ts`), Cloudflare Turnstile (`lib/turnstile.ts`).
- **Directories:**
  - `app/(public)/` — Public home page (`/`), `/exams`, `/facilities`, `/gallery`, `/videos` (`force-dynamic` layout).
  - `app/admin/` — Session-gated admin console (`/admin/login`, `/admin/enquiries`, `/admin/courses`, `/admin/academy`).
  - `app/api/auth/[...all]/route.ts` — Better Auth route handler.
  - `components/` — Public sections, interactive widgets (`enquiry-panel.tsx`, `hero-slider.tsx`), and admin forms.
  - `lib/` — Server reads (`content.ts`), Server Actions (`actions/`), Zod schemas (`validations/`), DB/auth/security helpers.
  - `drizzle/` — `schema.ts`, `auth-schema.ts`, `migrations/`, `submit-enquiry.sql`.
  - `docs/` — Product & technical specs (`design-system.md`, `frontend.md`, `backend.md`, `phase-1.md`, `PRD.md`).

## Design System & UI Rules

- **Authoritative Specs:** Follow `docs/design-system.md` (BMDA build theme) and `docs/frontend.md`. Earlier studies (Directions A, B, C) are unused—do not mix them in.
- **Tokens Only:** Use semantic theme tokens from `app/globals.css` (`bg-page`, `bg-surface`, `text-navy`, `text-soft`, `text-blue`, `bg-gold`, `border-line`, `text-danger`, `font-sans`) rather than raw hex values.
- **BMDA Visual Discipline:**
  - Gold (`--gold` / `.btn-gold`) is reserved exclusively for the primary **Enquire** action (header button and enquiry panel Send), with `--navy` text and `prefers-reduced-motion` support.
  - Keep square corners, `1px` `--line` hairlines, no drop shadows, and an 8px spacing scale (`8, 16, 24, 32, 48, 64, 96`).
  - Never add camouflage, stencil type, stock weapons, flags as backgrounds, countdown clocks, star ratings, animated counters, or hero lead forms.
- **Accessibility & Responsiveness:**
  - Semantic landmarks (`header`, `main#top`, `section`, `footer`), skip link (`#top`), and `2px` `--blue` `:focus-visible` outline.
  - Never mark form errors by color alone—always render a clear `--danger` error sentence under the field.
  - Minimum `16px` body/control text (`17px` default body, `1.5` line-height, `65ch` measure for academy copy). Verify layouts at mobile (~`390px`) and desktop (`>= 720px` / `960px`+) without horizontal overflow.

## Code Quality & Architecture

- **Server/Client Boundaries:** Keep public pages and data reads in Server Components (`lib/content.ts`). Mark `"use client"` only on interactive leaves (`enquiry-panel.tsx`, `hero-slider.tsx`, interactive forms). Never import `lib/db.ts`, `lib/auth.ts`, `server-only` modules, or secrets into Client Components.
- **Server Actions & Validation:** Every mutation lives in `lib/actions/` (`"use server"`), returns `ActionResult<T>` (`lib/action-result.ts`), checks `requireAdmin()` where privileged, and validates inputs server-side with shared Zod schemas in `lib/validations/` (plus Turnstile + rate limiting for `submitEnquiry`).
- **Logging & Privacy:** Use `lib/log.ts`; never log enquiry messages, passwords, session tokens, Turnstile tokens, or full phone numbers.
- **Modularity & Docs Sync:** Keep components small and single-purpose with no duplicated logic. When changing a product, design, or technical decision, update the matching `docs/*.md` files in the same change (per `.cursor/rules/`).

## Verification Commands

Run non-interactively from the repo root after changes:

- **Typecheck:** `npx tsc --noEmit`
- **Lint:** `npm run lint` (`eslint` via `eslint.config.mjs`; note: use `next/link` `<Link>` for internal routes rather than `<a>`)
- **Unit Tests:** `npm test` (`tsx --test lib/validations/enquiry.test.ts`)
- **Production Build:** `npm run build` (`next build`; requires loopback TCP for `@tailwindcss/turbopack` worker RPC)
- **Live Browser Check:** For any UI change, verify the running app (`npm run dev` at `http://localhost:3000`) in a real browser across mobile (~`390px`) and desktop viewports, checking console errors, focus states, and interactive flows (hero slider, enquiry panel).

