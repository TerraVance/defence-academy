# Backend

## Defence Academy, Phase 1

| | |
| --- | --- |
| Status | Build spec |
| Readers | The person implementing persistence, auth, and the server actions |
| Follows | [docs/phase-1.md](phase-1.md) for behaviour, [docs/frontend.md](frontend.md) for the action contracts the interface already expects |

The backend is the server half of the same Next.js app. It is not a second service. Server actions and server-side reads are the API. Neon is reached only from this process. The browser never receives a database URL, the Turnstile secret, or the email API key.

Proof facts are staff-typed text, at most three, and the public page renders them as written. The server does not count visitors, selections, or app downloads to fill those facts. Phase 1 stores one enquiry shape. It does not add the extra lead forms, carts, or content types seen on the reference coaching sites. That boundary is recorded in [docs/design-system.md](design-system.md).

## 1. Shape

| Piece | Choice | Why |
| --- | --- | --- |
| Language | TypeScript, `strict` | The same types cross the action boundary described in the frontend spec |
| Database | Neon Postgres, Singapore (`aws-ap-southeast-1`) | Free now. The same project moves to Neon Launch when the free compute allowance runs out. See [docs/phase-1.md](phase-1.md) |
| Access | Drizzle ORM | Schema and migrations live in the repo. Queries are typed |
| Driver for the running app | `@neondatabase/serverless` with `drizzle-orm/neon-http`, using the pooled `DATABASE_URL`, when the host is Neon | Each server invocation does its work and releases. The Neon pooler holds the real Postgres connections. A Node `pg` pool kept warm would burn the free 100 compute-hours. Local Docker is not a Neon HTTP endpoint, so a `localhost` URL uses `pg` with `drizzle-orm/node-postgres` instead. The queries are the same. An admin save that replaces several lists opens one Neon WebSocket, runs that transaction, and closes it. It is not left open |
| Migrations | `drizzle-kit` using `DATABASE_URL_UNPOOLED` | The direct connection supports the locks a migration needs. The HTTP driver is for application queries |
| Validation | Zod, one schema per write | `lib/validations/enquiry.ts` is the schema the panel and `submitEnquiry` both import |
| Admin session | Better Auth, HTTP-only cookie | Email and password. Public registration stays off. One admin is seeded |
| Email | Resend | One message to `ENQUIRY_TO_EMAIL` after the row is committed |
| Human check | Cloudflare Turnstile siteverify | Called from the action, before any write |
| Rate limit | Rows in Postgres | No Redis in this phase |

Do not enable Neon’s data API, auth product, or object storage. Drizzle is the only reader and writer.

### Process rules

- Application code imports `lib/db.ts` and uses `DATABASE_URL`. Migration commands are the only code that reads `DATABASE_URL_UNPOOLED`.
- Nothing on a timer connects to Neon. A health check that runs every minute keeps the compute awake and exhausts the free plan.
- Email is sent after the enquiry transaction commits. A slow or failed email must not roll back a row the academy already has.
- Logs are structured lines. They may contain an enquiry id, an action name, and a failure code. They must not contain the message, the password, the session token, the Turnstile token, or a full phone number.

## 2. Layout

```text
lib/
  db.ts                      Drizzle client, HTTP driver, pooled URL
  auth.ts                    Better Auth, requireAdmin()
  content.ts                 Public and admin reads
  rate-limit.ts              Phone and IP windows
  email.ts                   Resend send
  turnstile.ts               Siteverify
  validations/
    enquiry.ts
    course.ts
    academy.ts
  actions/
    submit-enquiry.ts
    admin-enquiries.ts
    admin-courses.ts
    admin-academy.ts
drizzle/
  schema.ts
  migrations/                Generated SQL, committed
scripts/
  seed-admin.ts              Run once per environment
```

`lib/db.ts`, `lib/auth.ts`, and `lib/actions/*` are server-only. They are not imported from `enquiry-panel.tsx`.

## 3. Schema

Ids are UUIDs generated in the database. Timestamps are `timestamptz` in UTC. Text from visitors is stored trimmed. The phone is stored in a single normalised form: digits only, so `98765 43210` and `9876543210` are the same value.

### `academy_profile`

One row. The application updates it in place. The seed creates it.

| Column | Notes |
| --- | --- |
| `id` | UUID primary key |
| `hero_title` | Required |
| `hero_subtitle` | Required |
| `about` | Required |
| `phone` | Shown in the footer |
| `email` | Shown in the footer. This is the public contact, not `ENQUIRY_TO_EMAIL` |
| `city` | Shown in the footer |
| `proof_facts` | Up to three objects, each `label` and `value`. Blank entries are not rendered. Values are typed by staff. Nothing on the page counts them up |
| `updated_at` | Set on every save |

### `faculty`

| Column | Notes |
| --- | --- |
| `id` | UUID primary key |
| `name` | Required |
| `role` | Required. For example “Mathematics” or “SSB” |
| `credential` | One line. Years, regiment, or the exams they teach |
| `sort_order` | Integer |

### `testimonials`

| Column | Notes |
| --- | --- |
| `id` | UUID primary key |
| `student_name` | Required |
| `exam` | Required. For example “NDA” |
| `quote` | One sentence |
| `sort_order` | The public page shows the first three |

### `faqs`

| Column | Notes |
| --- | --- |
| `id` | UUID primary key |
| `question` | Required |
| `answer` | Required, short |
| `sort_order` | The public page shows five, in this order of topics: who can join, what the fee on the card is, that a seat is not guaranteed, where the academy is, when staff call back |

The first seed inserts those five questions with the answers from the guides when the table is empty. An empty answer is omitted from the public page.

### `courses`

| Column | Notes |
| --- | --- |
| `id` | UUID primary key |
| `name` | Required |
| `eligibility` | Who can join. Shown on the public widget |
| `duration` | The written-exam line. Shown on the public widget. The column name stays `duration` |
| `next_batch` | The application deadline. Empty means the public row omits the line |
| `fee_text` | The official exam fee, display only. This is not the academy’s fee and there is no numeric charge in this phase |
| `outline` | The short syllabus on the row |
| `sort_order` | Integer. Public and admin lists use this, then name |
| `published` | Default false. The public page reads `published = true` only |
| `created_at`, `updated_at` | |

Index: `(published, sort_order)`.

### `enquiries`

| Column | Notes |
| --- | --- |
| `id` | UUID primary key |
| `name`, `phone`, `email` | From the validated payload. `phone` is digits only |
| `course_id` | Nullable UUID. Set when the visitor chose a published course. Null when they chose “Not sure yet”. Foreign key to `courses`, `ON DELETE RESTRICT` |
| `course_label` | The course name at submit time, or `Not sure yet`. Later edits to the course do not rewrite old enquiries |
| `message` | Empty string when the visitor skipped it |
| `consent_at` | The server clock at insert. A payload with `consent: false` never reaches insert |
| `status` | `new`, `contacted`, or `closed`. Default `new` |
| `ip_hash` | Hex SHA-256, not the raw address |
| `created_at` | |

Indexes: `(created_at DESC)` for the inbox, `(status, created_at DESC)` for the filter.

### `enquiry_rate_limits`

| Column | Notes |
| --- | --- |
| `bucket_key` | Primary key. `phone:` or `ip:` plus the hex hash |
| `window_start` | Start of the current one-hour window |
| `count` | Attempts recorded inside that window |

The hash input is a server pepper plus the normalised phone, or the pepper plus the request IP. The pepper is `RATE_LIMIT_PEPPER`. A copy of the table then does not yield a list of phone numbers.

Better Auth creates its own user and session tables. This phase adds no role column. Registration is disabled, and the seed script creates the only user. Any valid session is an admin. Before student accounts exist, add a role and reject non-admins in `requireAdmin`. Opening registration before that role exists would make every new account an admin.

## 4. Request paths

### Public read

`lib/content.ts` `getHomePage()`:

1. Read the single academy profile, including the proof facts.
2. Read faculty ordered by `sort_order`.
3. Read the first three testimonials by `sort_order`.
4. Read FAQs by `sort_order`, skipping rows with an empty answer.
5. Read courses where `published` is true, ordered by `sort_order`, then `name`.
6. Return all of them. If the profile row is missing, return an empty profile object so the page still renders.

This function is called from the server component only. It is not a server action, so the visitor’s browser cannot invoke it with a forged body.

### `submitEnquiry` (Current Phase: Direct WhatsApp Only)

Database configuration (`lib/db.ts`, `drizzle/`, `drizzle.config.ts`, `docker-compose.yml`), Better Auth (`/api/auth/*`, `lib/auth.ts`), and `/admin/*` routes are removed for now. `getHomePage()` in `lib/content.ts` reads directly from `lib/guide-copy.ts`, and `submitEnquiry` validates the enquiry with `enquiryDetailsSchema` (plus optional Turnstile verification when both `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` are configured) and returns `{ ok: true, data: { status: "received", whatsappUrl } }` targeting `+91 87666 43012` (`https://wa.me/918766643012?text=...`). The database transaction spec below is kept as reference for the next phase.

### `submitEnquiry` (Phase 2 Database Spec)

Order is the security property. Bot checks and validation happen before a transaction. The transaction is short. Email happens after commit.

```mermaid
sequenceDiagram
  participant Panel
  participant Action as submitEnquiry
  participant Turnstile
  participant DB as Neon
  participant Mail as Resend
  Panel->>Action: name, phone, email, course, message, consent, token
  Action->>Action: Zod
  Action->>Turnstile: siteverify
  Turnstile-->>Action: pass or fail
  Action->>DB: transaction, rate limit, insert
  DB-->>Action: enquiry id
  Action->>Mail: staff email
  Action-->>Panel: received
```

Inside the transaction:

1. Hash the phone and the IP.
2. Lock the two `enquiry_rate_limits` rows (`SELECT … FOR UPDATE`). The HTTP driver does not hold an interactive transaction across round trips, so this step uses the Neon serverless WebSocket or a single SQL function that does the check and the insert together. Prefer one SQL statement or a database function invoked through Drizzle, so the count and the insert commit or roll back as one unit. Do not check the limit in one request and insert in a later request.
3. If the phone bucket is inside the last hour and `count` is already 3, stop. The IP limit is 10 in the same way. A new window resets `count` to 1.
4. If `courseId` is not `unsure`, load that course. It must still be published. Copy `name` into `course_label`. If it is missing or hidden, return `invalid` on `courseId`.
5. Insert the enquiry with `status = new` and increment both buckets.

Then, outside the transaction, call Resend. On email failure, log the enquiry id and the provider error code, and still return `{ ok: true, data: { status: "received" } }`.

Limits and Turnstile failures return `rate_limited` or `unavailable` with the message `Please try again in a little while.` Zod failures return `invalid`, the field name, and a sentence the panel can show on that step. No enquiry row is written on any failure.

The action reads the client IP from the platform header (`x-forwarded-for`, first hop). If the header is missing, the IP bucket is skipped and the phone bucket still applies.

### Admin

`requireAdmin()` loads the Better Auth session. No session returns `unauthorised` and the action writes nothing.

| Action | Write |
| --- | --- |
| `setEnquiryStatus` | Updates `status` for that id. Unknown id is `invalid` |
| `saveCourse` | Insert or update, including `next_batch`. Empty `name` is `invalid`. Then `revalidatePath("/")` and the courses admin path |
| `saveAcademy` | Updates the profile, and replaces the faculty, testimonial, and FAQ lists from the form, then revalidates `/` and `/admin/academy` |
| Hide course | `saveCourse` with `published: false` |
| Delete course | Allowed only when no `enquiries.course_id` references it. The foreign key is `ON DELETE RESTRICT`, so a delete that races an insert fails and the action returns `invalid` with a message to hide the course instead |

Reads for the admin screens live in `lib/content.ts` next to `getHomePage()`: `listEnquiries(status?)`, `listCourses()` including hidden rows, `getAcademyProfile()`. They call `requireAdmin()` before querying. The public page never calls them.

Sign-in and sign-out go through Better Auth. The login action redirects to `/admin/enquiries` on success. A failed password returns a single message, “Email or password is not right,” for both an unknown email and a wrong password.

### Seed

`scripts/seed-admin.ts` runs once per environment with `ADMIN_EMAIL` and `ADMIN_PASSWORD` in the environment, not in the repo. It creates the Better Auth user if that email is absent. If the profile, course, or FAQ table is empty, it inserts the guide copy checked on 8 December 2026: the academy profile, the three paths (SPI / GSPI, NDA / Naval Academy, Merchant Navy), and the five questions with answers. Re-running it does not reset the password of an existing user and does not overwrite academy copy, courses, or FAQ answers.

## 5. Validation

| Field | Server rule |
| --- | --- |
| Name | Trim, length 2–80 |
| Phone | Strip spaces and a leading `+91` or `0`. What remains is 10 digits starting with 6, 7, 8, or 9 |
| Email | Trim, lowercase, one `@`, a domain with a dot, max 200 characters |
| Course | `unsure` or a UUID of a course that is published at insert time |
| Message | Trim, max 1000, empty allowed |
| Consent | Literal `true` |
| Course name, who can join, written exam, apply by, exam fee, outline | Trimmed strings with the lengths in `lib/validations/course.ts`. Stored as `eligibility`, `duration`, `next_batch`, and `fee_text`. `name` at least 2 characters. Apply-by (`next_batch`) may be empty. `sort_order` an integer |
| Academy fields | Trimmed. `hero_title` and `about` required. At most three proof facts, each with a label and a value. Faculty name, role, and credential required on each row. Each testimonial is a name, an exam, and one sentence, and at most three are stored. Five FAQ rows, question and answer required before that row is shown |
| Academy fields seed | The five FAQ topics exist after the first seed, with the answers from the guides. A later empty answer is omitted from the public page |

Zod is the gate. Drizzle writes the parsed value, not the raw form body.

## 6. Environment

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon pooled URL. Application runtime |
| `DATABASE_URL_UNPOOLED` | Neon direct URL. `drizzle-kit` only |
| `BETTER_AUTH_SECRET` | Session signing. Long random value |
| `BETTER_AUTH_URL` | Public origin of this app, used by Better Auth |
| `RESEND_API_KEY` | Sending |
| `ENQUIRY_FROM_EMAIL` | Verified sender on the Resend domain |
| `ENQUIRY_TO_EMAIL` | Staff inbox |
| `TURNSTILE_SECRET_KEY` | Siteverify. Server only |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Widget. Public by design |
| `RATE_LIMIT_PEPPER` | Mixed into phone and IP hashes |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Seed script only. Not required at runtime |

Production secrets live in the host’s environment settings. `.env` is for the local machine and is not committed. `.env.example` lists the names with empty values.

## 7. Migrations and connections

- Change `drizzle/schema.ts`, run `drizzle-kit generate`, review the SQL, commit it.
- Apply migrations with the unpooled URL from a developer machine or a release step. The application process does not migrate on boot. A cold start that migrates is how two instances apply the same SQL at once.
- Local development uses Docker Postgres 17, the same major version Neon offers for new projects. The schema does not use Neon-only types. A `localhost` `DATABASE_URL` uses the `pg` driver. A Neon host uses the HTTP driver.
- The pooled URL is for queries. Using it for migrations is how a session-level lock times out under the pooler.

On Neon Free, take a `pg_dump` after the first real enquiries and before applying a migration. The restore window is 6 hours. On Launch, set the history window to 7 days and restore one dump into a branch once before calling the database production.

## 8. Failure behaviour

| Situation | Result |
| --- | --- |
| Neon asleep | The first query pays the wake time. The action waits within its normal timeout. The visitor sees `unavailable` only if that timeout fires |
| Neon compute suspended for the month | `unavailable`. No partial enquiry |
| Turnstile down | `unavailable`. No insert |
| Resend down | Enquiry kept. Visitor sees success. Log the enquiry id |
| Duplicate click on Send | Two rows are possible. The panel disables Send while the action runs. At this volume a duplicate is a staff inconvenience, not a second system |
| Admin save when the session expired | `unauthorised`. The form is not written |

`unavailable` uses the same visitor sentence as the rate limit. The log line carries the specific code.
