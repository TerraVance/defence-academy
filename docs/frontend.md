# Frontend

## Defence Academy, Phase 1

| | |
| --- | --- |
| Status | Build spec |
| Readers | The person implementing the public page, the enquiry panel, and the admin |
| Follows | [docs/phase-1.md](phase-1.md) for behaviour, [docs/design-system.md](design-system.md) for look and arrangement |

This phase is one Next.js application. The browser talks only to that application. There is no separate frontend host and no public REST API.

Build the **BMDA brand** in [docs/design-system.md](design-system.md): the crest, deep navy, royal blue, and gold on white. The page stays a calm first screen, with course facts on the widget and no hero form. Directions A, B, and C stay documented there as earlier studies. Switching the palette later replaces the token file. It does not change the data, the routes, or the server actions.

Do not recreate the reference sites in components. No countdown, no star rating, no animated stat, no six-field form in the hero, and no menu of app, cart, books, or mock tests.

## 1. Framework

| Piece | Choice | Why this one |
| --- | --- | --- |
| Runtime | Node.js, current LTS | Next.js server functions run here. Pin the major in `package.json` |
| Framework | Next.js App Router, current stable | The public page, the admin, and the form actions ship as one deploy |
| UI | React, the version Next.js requires | Server Components for the page, a client component only where the visitor types |
| Language | TypeScript, `strict` | The enquiry payload and the admin forms share types with the server |
| Style | Tailwind CSS | Tokens from the design document become CSS variables. Components use those names, not raw hex in class strings |
| Fonts | `next/font/google` | Source Sans 3 for headlines and body. The BMDA sheet does not name a face. The file is self-hosted by the build, so the page does not call Google at runtime |
| Validation | Zod | The same schema checks a step in the panel and the final payload on the server |
| Admin session | Better Auth | HTTP-only cookie. The client never stores a token |
| Human check | Cloudflare Turnstile, client widget plus server verify | The widget is the only third-party script on the public page |

Pin Next.js, React, and Tailwind to the versions installed on the day the project is created. Do not float them on `latest`.

### What runs where

| Surface | Where it renders | Why |
| --- | --- | --- |
| Header, hero, proof, academy, courses, faculty, results, steps, questions, footer | Server Component | The words are in the first HTML response. A phone on a slow network can read the academy before any script runs |
| Enquiry panel | Client Component | The thread is local state until the visitor presses Send |
| Admin lists | Server Component | Each screen reads Postgres on the server and paints the list |
| Admin forms | Server Component plus a small client field only if a control needs it | Submit goes through a server action. The session is checked on the server |
| Sign-in | Server action through Better Auth | The password never stays in React state after submit |

The public page does not fetch JSON after load. Courses and academy copy arrive as props from the server read. The enquiry panel receives the published course list as a prop, so opening the panel does not make another request.

After an admin save, the action calls `revalidatePath('/')` and `revalidatePath` for the admin route it came from. The next visit to the public page shows the new copy. The public page is dynamic. A long static cache would hide an edit until a rebuild.

### File layout

```text
app/
  layout.tsx                 fonts, tokens, skip link
  (public)/
    layout.tsx               header, footer, enquiry panel
    page.tsx                 home page, server component
    exams/page.tsx           full exam guide
    facilities/page.tsx
    gallery/page.tsx
    videos/page.tsx
  globals.css                token values for the active direction
  admin/
    layout.tsx               session gate, admin frame
    login/page.tsx
    enquiries/page.tsx
    courses/page.tsx
    courses/[id]/page.tsx
    academy/page.tsx
components/
  site-header.tsx
  hero.tsx
  hero-slider.tsx            client, three captioned photographs
  proof-strip.tsx
  academy-section.tsx
  course-list.tsx            course widgets, includes next batch
  faculty-list.tsx
  results.tsx
  enquiry-steps.tsx
  questions.tsx
  site-footer.tsx
  enquiry-panel.tsx          client
  admin-frame.tsx
lib/
  content.ts                 reads for the public page
  exams.ts                   exam guide checked on 8 December 2026
  facilities.ts              pamphlet facilities, campus, phone
  gallery.ts                 captioned photographs
  videos.ts                  films, empty until a file is added
  validations/enquiry.ts     Zod schema shared by panel and action
  actions/
    submit-enquiry.ts
    admin-enquiries.ts
    admin-courses.ts
    admin-academy.ts
```

`lib/db.ts`, `lib/auth.ts`, and `drizzle/` stay the server modules from [docs/phase-1.md](phase-1.md). Client components do not import them.

## 2. Aligning with the design

The design document is the source for colour, type, and arrangement. The frontend implements it with tokens, not with one-off colours in components.

### Tokens

`app/globals.css` defines the BMDA names. Components refer to `bg-page`, `bg-surface`, `text-navy`, `text-soft`, `bg-gold`, `text-blue`, `border-line`, and `text-danger`. Tailwind maps those names to the CSS variables.

| CSS variable | Value | Used for |
| --- | --- | --- |
| `--page` | `#F2F5FA` | Page background, cool gray |
| `--surface` | `#FFFFFF` | Header, course sheet, enquiry panel |
| `--navy` | `#0B2655` | Headlines, body, type on a gold button |
| `--soft` | `#3E4E6E` | Support lines, footer meta |
| `--blue` | `#0E5AA7` | Labels, text links, focus ring |
| `--gold` | `#E0B03A` | The header Enquire button. A slow sheen crosses it. Still gold when motion is reduced |
| `--line` | `#D5DEEA` | Hairlines |
| `--danger` | `#8E2F2F` | The error sentence under a field |

Body copy uses `--navy` on `--page` or `--surface`. On the public page, gold is the header Enquire control only: a base of `#E0B03A` with a light band moving across it about every 4.5 seconds. The header rule and the top edge of a sheet are navy. Paragraphs stay in navy. `prefers-reduced-motion` stops the sheen and leaves the still gold.

Type:

| Role | Face | Size |
| --- | --- | --- |
| Hero | Source Sans 3, weight 700 | 40px on a phone, 64px on a wide screen |
| Section title | Source Sans 3, weight 700 | 28px |
| Body, forms, admin | Source Sans 3 | 17px body, 16px minimum everywhere |
| Labels and buttons | Source Sans 3, weight 700 | 16px |

Line height for paragraphs is 1.5. The academy column is `max-width: 65ch`. Spacing is the 8px scale: 8, 16, 24, 32, 48, 64, 96. Corners are square. Sections are separated with a 1px `--line` rule. Shadows are not part of this theme.

`next/font` sets `--font-sans` on the root. Headlines, the enquiry panel, the body, and every admin screen use that one face. The header also shows the crest from `product/BMDA Logo.png`.

### Page arrangement

The public page is one column of regions, in this order, each with an `id` the header can scroll to:

1. `header` — sticky, white, with the BMDA crest and the academy name at the left, and a 2px navy rule along the bottom. Enquire here is the only gold button on the public page. A phone number is a `tel:` link next to it when the academy has supplied one. From 960px, Exams, Facilities, Gallery, Videos, About, and Courses are text links. Below that, the same links sit on a row under the bar.
2. `hero` — on a wide screen the words stay left and the photograph covers the right side of the viewport, full height, out to the screen edge. The left of that photograph blurs and fades into the page colour so the headline stays readable. On a phone the photograph is full width above the words and fades at the bottom. Slides are the academy, a class, and the owner, each with a caption. Arrows, dots, and a slow automatic advance. The headline is “One preparation. A lifetime of command.” Then one support line and a text link, “Know about the exams”, which opens `/exams`. The enquiry form is not in the hero.
3. `proof` — up to three facts, each a value and a label in the body face. No counting animation. A blank fact is omitted. If all three are blank, the strip is omitted.
4. `academy` — small sans label “The academy”, then the about text in the narrow measure, one paragraph per block. The copy is who BMDA is, the pamphlet paths, the five preparation lines, and the campus address.
5. `courses` — a grid of widgets, two columns from 720px and one below. Each widget is name, then four facts (who can join, written exam, apply by, official exam fee), the outline, and a text link to `/exams`. The fee is the exam’s fee. The widget has no Enquire button.
6. `faculty` — one person per row: name, role, credential. Same hairline as courses.
7. `results` — at most three. Name, exam, one sentence.
8. `how-it-works` — three steps. Stacked on a phone, in a row from 720px.
9. `questions` — five items. Question, then a short answer.
10. `footer` — phone, email, city, and text links to Exams, Facilities, Gallery, and Videos. No Enquire control.

`/exams` is one column of exam sections, with a jump list under the title. `/facilities` is a grid of the pamphlet lines, then the campus address. `/gallery` is a grid of captioned photographs. `/videos` plays a file with controls when `lib/videos.ts` has one, and otherwise shows a still and says no film has been added.

Direction B or C, when chosen, changes this file and `course-list.tsx` only:

| Direction | What changes in the frontend |
| --- | --- |
| B, Parade ground | Token values, Barlow Condensed for headlines and index numbers, a sticky numbered index from 960px, courses as a 4px-radius grid |
| C, Night briefing | Token values, dark public page, courses as one column of raised panels, admin layout forced to the light ivory background |

The section order, the enquiry steps, and the server actions stay as they are.

### Enquiry panel

The panel is a dialog with two screens. On open, focus moves to the first field. Tab stays inside it. Escape and the close control return focus to the control that opened it. The page behind it dims to 40 percent. Opening the panel does not scroll the page.

Width is 400px from 720px up, and the screen width below that. The top edge is a 3px navy rule on white. The Send button is the gold control. Corners stay square. Motion between the two screens is a 160ms fade.

| Screen | Fields | Client check |
| --- | --- | --- |
| 1 | Name | Trimmed, 2 to 80 characters |
| 1 | Phone | Indian mobile after spaces are removed |
| 1 | Course | A published course id, or `unsure` |
| 2 | Email | Email shape |
| 2 | Message | Optional, at most 1000 characters |
| 2 | Consent | The purpose line is visible. Send is the consent |

Screen one ends with Continue. Screen two ends with Send. The visitor chooses the course on screen one, including Not sure yet, and can change it before Send.

A failed field stays on that screen and shows one sentence in `--danger` under the field. The sentence names the problem (“Enter a 10-digit mobile number”). The server repeats the same checks. A rate-limit failure and a Turnstile failure both surface as “Please try again in a little while.” The panel does not say whether the phone number was seen before.

### Admin

Admin uses Source Sans 3 only, including titles, so a long inbox is easy to scan. Density is tighter: 16px between rows, 24px between groups. The frame is a left column with Enquiries, Courses, and Academy, and a main column with one task. Below 720px the nav becomes a top bar.

Sign-in is one panel centred on `--page`, with the academy name in Source Sans 3 above it. There is no marketing header on `/admin`.

Status and published state are words: New, Contacted, Closed, Published, Hidden. Colour may support the word. The word is always present.

## 3. API

The API is a set of server actions. Each action is a function in `lib/actions/` with `"use server"`. The browser does not call Neon, Resend, or the Turnstile siteverify URL. Those calls happen inside the action.

Shared result shape:

```ts
type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: "invalid" | "rate_limited" | "unauthorised" | "unavailable"; field?: string; message: string }
```

`message` is safe to show in the interface. `field` is set when the visitor can fix one step. Actions log failures without the enquiry message, the full phone number, or the session token.

### Public

**Read the home page.** Not an action. `lib/content.ts` runs inside the server component.

Returns the academy profile, up to three proof facts, faculty in sort order, at most three results, the five questions, and the published courses ordered by `sortOrder`. A missing profile renders the page shell with empty sections rather than throwing a visitor-facing stack trace. Draft courses are omitted. Empty proof facts, and a faculty, result, or question list with no rows, are omitted from the page.

**`submitEnquiry`**

Called once, when the visitor presses Send.

| Input | Rule |
| --- | --- |
| `name` | Required. Trimmed, 2 to 80 characters |
| `phone` | Required. Indian mobile after spaces are removed |
| `courseId` | A published course id, or `unsure` |
| `email` | Required. Email shape |
| `message` | Optional, at most 1000 characters |
| `consent` | Must be true. The server stores the time |
| `turnstileToken` | Required. Verified with the secret key before the row is written |

On success the action writes the enquiry, stores the course name as it was at that moment, emails staff, and returns `{ ok: true, data: { status: "received" } }`. The panel then shows the success line. If the email send fails, the row stays and the visitor still sees success.

On failure the panel stays open. `invalid` plus `field` returns the visitor to the screen that holds that field. `rate_limited` and a failed Turnstile check both return the generic try-again message. Limits are 3 submissions per phone per hour and 10 per IP hash per hour.

The action does not create a row for a failed check.

### Admin

Every admin action reads the session first. A missing or non-admin session returns `unauthorised`. The UI then sends the browser to `/admin/login`. Hiding a button is not the check.

| Action | Input | Success |
| --- | --- | --- |
| `signIn` | Email, password, through Better Auth | Session cookie set, redirect to `/admin/enquiries` |
| `signOut` | None | Session cleared, redirect to `/admin/login` |
| `listEnquiries` | Optional status filter: `new`, `contacted`, `closed` | Rows, newest first: id, name, phone, email, course label, message, status, created time |
| `setEnquiryStatus` | Enquiry id, next status | Updated status. Then `revalidatePath("/admin/enquiries")` |
| `listCourses` | None | All courses, including hidden, in sort order |
| `saveCourse` | Id when editing, plus name, who can join, written exam, apply by, exam fee, outline, sort order, published | Saved course. `revalidatePath("/")` and the courses admin path. A published course with an empty name is `invalid` |
| `saveAcademy` | Hero, about, up to three proof facts, phone, email, city, faculty rows, up to three results, five questions | Saved profile and lists. `revalidatePath("/")` and `/admin/academy` |

`listEnquiries` is a server read used by the enquiries page, same as the home page read. It is listed here so the admin screen has one contract. It is not callable from the public page.

Deleting a course is allowed only when no enquiry points at it. Otherwise `saveCourse` with `published: false` is the action the UI offers, and the button label is Hide.

### What the client sends

The enquiry panel keeps the draft in memory. It posts the whole draft once. It does not post each step. Posting each step would count against the rate limit and would store half-finished conversations.

Turnstile runs on screen two, before Send. The token is one field on that single call.

Admin forms post with the server action bound to the form. The client does not attach the session. The cookie travels with the request, and the action reads it.

## 4. Practices that keep this small

- One Zod schema in `lib/validations/enquiry.ts` is imported by the panel and by `submitEnquiry`. The phone rule lives in that file once.
- Server Components are the default. `"use client"` is on `enquiry-panel.tsx` and `hero-slider.tsx`, because the slider moves on a timer and the panel keeps a draft.
- The public page has no client-side data cache. There is nothing to invalidate in the browser when an admin edits a course.
- The hero slider shows three real photographs: the academy, a class, and the owner. Until those exist, the sample page in `preview/` uses labelled stand-ins. Other regions stay type and rules.
- Focus rings use the accent and are visible on the paper background. Buttons and fields have accessible names. The dialog has `aria-labelledby` pointing at “Enquire”.
- Secrets stay in server environment variables. `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is the only public key, and it is the widget site key.

Later phases add routes under the same app. They use the same token names, the same action result shape, and the same session check. The enquiry schema and the course list stay.
