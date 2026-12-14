# Phase 1 — Landing, enquiry, and form submission

| | |
| --- | --- |
| Status | Ready to build |
| Users | Visitor and admin |
| Shape | One public page, plus a private admin |
| Depends on | [docs/PRD.md](PRD.md) for the full product. This document replaces the Phase 1 page map in that PRD: courses, academy information, and enquiry all live on the home page. Look and type are the BMDA brand in [docs/design-system.md](design-system.md). The work that replaces [bmda.in](http://www.bmda.in/) comes after this phase and is written in [docs/replace-bmda-in.md](replace-bmda-in.md). |

## 1. Aim

Ship a home page a prospective student can read on a phone, the exam, facilities, gallery, and video pages, and a private admin the academy can run without a developer.

The page was shaped by reading BITS Pilani, Online Manipal, Doon Indian Defence Academy, Delhi Career Group, and Major Kalshi Classes. The useful pieces are a calm first screen, course facts before a form, faculty with a credential, three real results, a tappable phone number, and five direct questions. Their menus, hero forms, spinning counters, and repeated lead forms were not brought across. The full comparison is in [docs/design-system.md](design-system.md).

A visitor landing on the page should be able to:

- Understand what the academy is
- See every course the academy wants to advertise, on that same page
- Open an enquiry panel that behaves like a short chat and submit their details

An admin should be able to:

- Sign in
- Edit the words and facts shown on the page
- Add, edit, hide, and reorder courses
- Read enquiries and mark each one new, contacted, or closed
- Receive an email when a new enquiry arrives

This phase stores content and form rows. It does not include student login, payments, live class, or recordings. Those stay in later phases. The database chosen here is Postgres, so those phases extend the same database.

**Done when**

- The public page shows academy information and the published courses from the database, with no second marketing page required.
- The enquiry panel walks the visitor through the form one step at a time and stores a valid submission.
- A repeated submit from the same phone number inside the rate-limit window is rejected.
- Staff get an email, and the same row appears in the admin inbox.
- An admin can change a course or the academy introduction and see that change on the public page after refresh.
- A visitor who opens `/admin` is asked to sign in.

## 2. What the visitor sees

The home page is `/`. Exams, facilities, the gallery, videos, and the privacy policy are their own pages: `/exams`, `/facilities`, `/gallery`, `/videos`, and `/privacy-policy`. The header links reach the program and media pages, and the footer (plus the enquiry panel) links to `/privacy-policy`. About and Courses still scroll on the home page. The layout is designed for a phone first, then a wide screen.

| Section | What it shows |
| --- | --- |
| Header | Academy name, text links to Exams, Facilities, Gallery, Videos, About, and Courses, and Enquire. On a phone those links sit on a row under the bar so Enquire stays on one line. A tap-to-call number sits beside Enquire only when the academy has supplied one |
| Hero | The promise is “One preparation. A lifetime of command.” Then a short support line and a text link, “Know about the exams”, which opens `/exams`. Up to three proof facts sit underneath. On a wide screen the photograph covers the whole right side and blurs toward the left so the words stay on the page colour. On a phone it sits above the words and fades at the bottom. Slides are the academy, a class, and the owner, each with a caption. Only facts the academy can stand behind. The numbers do not animate |
| Academy | Who the academy is, who it trains, where it is based, and how training is delivered. The words come from the admissions pamphlet in `product/` and the guides checked on 8 December 2026 |
| Courses | One widget per published course. Two sit side by side on a wide screen, one on a phone. Each shows name, who can join, the written exam, the application deadline, the official exam fee, a short outline, and a text link to the matching section of `/exams`. The printed amount is the exam’s fee, not the academy’s. The widget has no Enquire button. The first three are SPI / GSPI, NDA / Naval Academy, and Merchant Navy, from the guides checked on 8 December 2026 |
| Faculty | Each person: name, role, and one line of credential. No stock portraits |
| Results | Up to three lines: student name, exam, and one sentence |
| How enquiry works | Three short steps: send details, the academy checks age and subjects, the student applies before the date |
| Questions | Five short answers: who can join, what the fee on the card is, that a seat is not guaranteed, where the academy is, and when staff call back |
| Footer | Phone, email, city, text links to Exams, Facilities, Gallery, and Videos, and a Privacy Policy link. The header is the only Enquire control |
| Exams | `/exams`. The full reading of the guides checked on 8 December 2026: SPI / GSPI, NDA / Naval Academy, CME / Army TES, AFMC, ICAR, NEST / NISER, and the Merchant Navy. Each section says who can join, the dates, the fee, the paper, and what happens next. A date the guide marked as an estimate stays marked that way. This is not a government notice |
| Facilities | `/facilities`. Hostel and accommodation, physical fitness and SSB preparation, regular tests, faculty, and career guidance, as named on the admissions pamphlet, plus the campus address and the pamphlet phone |
| Gallery | `/gallery`. The academy, a class, and the owner. A sample picture is labelled as a sample |
| Videos | `/videos`. A film plays when the academy has added a file. Until then the page says so and points at the gallery |
| Privacy Policy | `/privacy-policy`. BMDA Privacy Policy covering admission enquiry forms, communication consent, sharing, retention, choices, and contact information |

There is no separate enquiry page in this phase. The short course cards stay on the home page. The long exam reading is `/exams`. The enquiry panel is available from every public page.

### Enquiry panel

The panel is a short form on a sheet of the same page, fixed to the bottom corner on a wide screen and to the bottom edge on a phone. It is not a live conversation with a person, and it does not use a chat server. It has two screens, then a success line. A six-step chat is slower than reading the course and tapping call.

Screens, in order:

1. Name, mobile number, and course. The course list is the published courses, plus "Not sure yet".
2. Email, an optional note, one line on why the details are collected, and Send. The academy uses the details to reply to this enquiry.
3. A success message. Staff email goes out. The panel can be closed.

The visitor chooses the course on screen 1, including Not sure yet, and can change it before Send.

Invalid phone or email is asked again in the panel. The server checks the same rules. The panel never tells the visitor whether that phone number was seen before.

## 3. What the admin sees

Admin lives at `/admin`. Phase 1 has a single role: admin. There is no student account yet.

| Screen | What staff do there |
| --- | --- |
| Sign in | Email and password |
| Enquiries | List newest first. Filter by status. Open one row to see name, phone, email, course, message, and time. Set status to new, contacted, or closed |
| Courses | Create and edit a course. Fields: name, who can join, written exam, apply by, exam fee, short outline, sort order, published or hidden. Those four lines are stored as `eligibility`, `duration`, `next_batch`, and `fee_text` |
| Academy page | Edit hero text, about text, the three proof facts, contact phone, contact email, city, faculty, the three results, and the five questions |

Hidden courses stay in the database and disappear from the public page. Deleting a course is allowed only when no enquiry points at it. Otherwise the admin hides it, so old enquiries keep the course name.

## 4. Framework

**Next.js (App Router) with React and TypeScript.**

Phase 1 is a public page plus a small authenticated admin plus a form API. Next.js covers all three in one project:

- The public page is a React page, rendered on the server, so the course text is in the first HTML response and can be indexed.
- The admin is more routes in the same app, behind a session check.
- The enquiry submission and the admin saves are server functions in the same app. There is no second backend service to host, secure, and pay for.

Supporting libraries:

| Piece | Choice | Role in this phase |
| --- | --- | --- |
| UI | Tailwind CSS | Layout, the single page, and the enquiry panel |
| Database access | Drizzle ORM | Typed queries against Postgres |
| Validation | Zod | Shared rules for the enquiry panel and every admin form |
| Admin sign-in | Better Auth | Email and password, HTTP-only session cookie. The same library can grow into student accounts in a later phase |
| Email | Resend | One email to staff per enquiry |
| Human check | Cloudflare Turnstile | Runs before the enquiry is accepted |

Node.js is the runtime. The App Router version shipped with the current Next.js stable release is the one to install. Pin both in `package.json` when the project is created.

A separate Express or Nest server is the wrong shape here. Enquiry volume is small, and the admin is a handful of forms. A second process would need its own host and a second deploy for no extra capability.

## 5. Tech stack for this phase

| Layer | Choice | Aim |
| --- | --- | --- |
| Language | TypeScript | One language for the page, the admin, and the server |
| Framework | Next.js App Router, React | Single page, admin, and API in one deploy |
| Styling | Tailwind CSS | Fast, consistent layout for a long single page and a small chat panel |
| Database | Postgres | Courses, academy copy, and enquiries. Same engine the later phases already assume |
| ORM | Drizzle | Schema lives in the repo and migrations are explicit |
| Auth | Better Auth | Admin session only, until student accounts exist |
| Validation | Zod | Reject bad phone numbers and empty courses before they are stored |
| Email | Resend, free plan | Staff notification. 3,000 emails a month and 100 a day on the free plan (checked December 2026) |
| Bot check | Cloudflare Turnstile | Free. Stops scripted enquiry floods |
| Rate limit | A small table in Postgres | Enough for this volume, so Phase 1 does not add Redis |
| App host | See section 7 | Serves the page and the server functions |
| Database host | Neon Postgres, Singapore (`aws-ap-southeast-1`). Free plan now, Launch plan when it grows. See section 6 | $0 today. The paid step bills only while the database is awake |

Video, Redis, AWS IVS, S3, and a web application firewall are later phases. They are idle cost in this one.

### Expected monthly cost while building and at launch

| Item | While a developer is building | When the academy site is public |
| --- | --- | --- |
| Database | $0, Neon Free, Singapore | $0 while the project stays inside 1 GB and 100 compute-hours a month. After that, Neon Launch is about $6–10 a month for a database that is awake in the daytime and asleep at night, or about $20 a month if a 1 GB compute never sleeps |
| App host | $0 on a local machine, and a preview deploy | About $20 on Vercel Pro, because the free Hobby plan is limited to personal, non-commercial use (Vercel Terms, section 4, checked December 2026). A smaller VPS is the cheaper public option in section 7 |
| Email | $0, Resend free plan | $0 until staff email passes 100 messages in a day or 3,000 in a month |
| Turnstile | $0 | $0 |

Enquiry storage for a year of normal coaching-centre traffic stays far under 1 GB. The bill that shows up first is the public website host, not the database.

## 6. Database hosting

**Neon Postgres in Singapore (`aws-ap-southeast-1`) is the database for this product.** Phase 1 starts on the free plan. When the free allowance is used up, the same project moves to Neon Launch. There is no migration to another vendor.

Neon has no Mumbai region. Enquiry and account rows live in Singapore. Live video and recordings still stay in AWS Mumbai. The enquiry form still states why the academy collects the details.

The Next.js server connects with Drizzle over the Postgres connection string. Neon’s own auth, data API, and object storage stay unused. Visitors never receive a database credential.

Prices below were checked in December 2026. Confirm them on Neon’s pricing page before the paid upgrade.

### Now: Neon Free

- $0, no credit card
- 1 GB storage per project
- 100 compute-hours per project each month
- 5 GB egress per project
- The compute sleeps after 5 minutes of inactivity and wakes on the next query
- Restore history is 6 hours

1 GB is years of course text and enquiry rows. The limit that matters is compute time. A health check or a pool that never goes idle will burn the 100 hours and Neon will suspend the compute until the next month. The app must use the pooled connection string and must not ping the database on a timer.

Export a `pg_dump` after the first real enquiries, and before any schema change. The free history window is too short to be the only copy.

### After scaling: Neon Launch

Move to Launch when a normal month would pass 100 compute-hours, or before the public site is left awake all day. Launch keeps the same database and the same connection strings.

- No monthly minimum. Invoices under $0.50 are not collected
- Compute is $0.106 per CU-hour, billed only while the compute is awake
- Storage is $0.35 per GB-month
- A 1 GB compute (0.25 CU) awake about 8–12 hours a day is about $6–10 a month
- The same compute left running all month is about $20 a month
- Restore history can be set up to 7 days
- Protected branches are available, so a production branch can require extra confirmation before a reset

Thousands of students watching a live class do not raise this bill. Video bytes go through Amazon IVS and CloudFront. Postgres holds courses, enquiries, accounts, and enrollments. Stay on a 1 GB compute for that workload. Neon’s Scale plan ($0.222 per CU-hour) is a later security upgrade for an IP allow-list and a private network, not a cheaper step.

### Development database

Local Postgres in Docker, same major version as Neon. Developers run migrations against that. The Neon free project is the shared preview and the first production database.

### Connections

| Variable | Use |
| --- | --- |
| `DATABASE_URL` | Neon’s pooled connection string. The running app uses only this |
| `DATABASE_URL_UNPOOLED` | Neon’s direct connection string. Drizzle migrations use only this |

## 7. Where the app runs

The app is one Next.js deployment. It serves the public page, the admin, and the server functions.

| Host | Price | Fit |
| --- | --- | --- |
| Local `next dev` | $0 | Daily building |
| Vercel Hobby | $0 | Personal previews only. The terms limit Hobby to personal or non-commercial use, so the academy's public site should not stay here |
| Vercel Pro | $20 per month, including $20 of usage credit | The direct way to publish this Next.js app, with commercial use allowed. Phase 1 traffic sits inside that credit |
| A small VPS (for example a Hetzner CX or equivalent, about $4–6 a month) running `next start` behind Caddy or nginx | Lowest bill for a commercial site | Same codebase. More setup: process restart, TLS, and deploys. Sensible if $20 is the wrong first bill |

Build on a laptop. Publish the academy site on Vercel Pro, or on the small VPS if the lower price is the priority. The database host does not have to be the app host. Neon in Singapore plus either app host is a normal setup.

Put the app close to the database when the host allows it. Vercel functions should prefer Singapore, because that is where Neon runs.

## 8. Backend

The backend is the server half of the Next.js app. Browsers talk only to this app. The database password, the email API key, and the Turnstile secret stay on the server.

```mermaid
flowchart LR
  visitor[Visitor_browser] --> page[Nextjs_page]
  visitor --> panel[Enquiry_panel]
  panel --> action[Server_action]
  admin[Admin_browser] --> adminRoutes[Admin_routes]
  page --> db[(Neon_Postgres_Singapore)]
  action --> db
  action --> resend[Resend]
  adminRoutes --> db
  action --> turnstile[Turnstile]
```

### Modules

| Module | Responsibility |
| --- | --- |
| `content` | Read and update the academy profile and courses. The public page reads published courses only |
| `enquiries` | Validate a submission, write the row, send staff email, list and update status for admin |
| `auth` | Admin sign-in, session cookie, sign-out. Every `/admin` mutation checks the session on the server |
| `rateLimit` | Count recent submissions by phone number and by IP address in Postgres |

### Public server actions

| Action | Who | Behaviour |
| --- | --- | --- |
| Load home page | Visitor | Read the academy profile, proof facts, faculty, results, questions, and published courses. Render them in the page |
| Submit enquiry | Visitor | Check Turnstile, validate with Zod, apply rate limits, insert the row, email staff, return a generic success or a generic failure |

The submit response is the same for a duplicate phone and for a validation failure that should not be spelled out. Field errors that help the visitor fix a typo (bad email format, missing name) are the exception, and they are returned to the screen that holds that field.

### Admin server actions

All of these require an admin session.

| Action | Behaviour |
| --- | --- |
| Sign in / sign out | Better Auth email and password |
| List and update enquiries | Filter by status, set new / contacted / closed |
| Save course | Create or update, including next batch. Publish flag controls the public page |
| Save academy profile | Hero, about, phone, email, city, up to three proof facts, faculty, up to three results, and the five questions |

### Validation

| Field | Rule |
| --- | --- |
| Name | Required, trimmed, 2 to 80 characters |
| Phone | Required, Indian mobile shape after stripping spaces |
| Email | Required, normal email shape |
| Course | Required, and must be a published course id or the explicit "Not sure yet" value |
| Message | Optional, max 1000 characters |
| Consent | Required, recorded as a timestamp on the row |

### Rate limit

Stored in Postgres so Phase 1 has one datastore.

- 3 submissions per phone number per hour
- 10 submissions per IP address per hour

A fourth attempt from the same phone inside the hour is stored as nothing and the panel shows a generic "try again later" line. Limits are constants in code so they can be tightened without a schema change.

### Email

On a successful insert, the server sends one message through Resend to a staff address held in an environment variable. The message contains the name, phone, email, course, and message. If email fails, the enquiry row stays saved and the failure is logged without the full phone number. The visitor still sees success, because the academy has the row.

### Environment

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon pooled connection string, Singapore. Used by the running app |
| `DATABASE_URL_UNPOOLED` | Neon direct connection string. Used by Drizzle migrations only |
| `BETTER_AUTH_SECRET` | Session signing |
| `RESEND_API_KEY` | Staff email |
| `ENQUIRY_TO_EMAIL` | Inbox that receives enquiries |
| `TURNSTILE_SECRET_KEY` | Server-side check of the enquiry panel |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Widget key, safe to expose |

Secrets live in the host's environment settings, not in the git repository.

### Tables

`academy_profile` — one row

- hero title, hero subtitle, about text, phone, email, city, up to three proof facts (label and value), updated time

`faculty`

- id, name, role, credential (one line), sort order

`testimonials`

- id, student name, exam, one-sentence quote, sort order. The public page shows at most three

`faqs`

- id, question, answer, sort order. The public page shows five: who can join, what the fee on the card is, that a seat is not guaranteed, where the academy is, and when staff call back

`courses`

- id, name, who can join (`eligibility`), written exam (`duration`), apply by (`next_batch`), exam fee (`fee_text`), outline, sort order, published flag, timestamps

`enquiries`

- id, name, phone, email, course id (empty when they chose "Not sure yet"), course label captured at submit time, message, consent time, status (`new`, `contacted`, `closed`), IP hash, timestamps

`enquiry_rate_limits`

- key (phone or IP hash), window start, count

Better Auth adds its own user and session tables. Phase 1 seeds one admin user through a script. There is no public registration.

The IP address is stored as a hash so the rate limit works and logs are not a list of visitor addresses.

## 9. Security in this phase

- Admin mutations run only after the server reads the session. Hiding a button is not the control.
- Session cookie is `HttpOnly` and `SameSite=Lax`. It is `Secure` in production. Local `http://localhost` leaves `Secure` off, because a browser will not store a Secure cookie on plain HTTP.
- Enquiry and admin forms are validated on the server with Zod.
- Turnstile is checked on the server with the secret key.
- Postgres is reached over TLS with the Neon connection string. Storage on Neon is encrypted at rest.
- The database password is not in client code. The public page receives course text only. Neon’s data API stays off.
- Logs omit the enquiry message, the full phone number, and the session token.
- Security headers on the app: HSTS, `nosniff`, and frame denial. The enquiry panel is part of this site, so the page is not embedded elsewhere.
- On the free plan, take a manual dump after the first real enquiries and before any schema change. The restore window is 6 hours. On Launch, keep up to 7 days of history and restore one drill copy before the site is treated as production.

## 10. Project layout to create

```text
app/
  page.tsx                 public single page
  admin/login/page.tsx
  admin/enquiries/page.tsx
  admin/courses/page.tsx
  admin/academy/page.tsx
components/
  enquiry-panel.tsx        chat-style form
  course-card.tsx
lib/
  db.ts                    Drizzle client
  content.ts
  enquiries.ts
  rate-limit.ts
  auth.ts
drizzle/
  schema.ts
```

## 11. Left for later phases

Student and instructor accounts, batches as their own records, a multi-page course catalog, payments, live streaming, recordings, Redis, and the AWS video stack. The enquiry table and the course table from this phase stay. Later phases add columns and new tables beside them.
