# Product Requirements Document

## Defence Academy Web Platform

| | |
| --- | --- |
| Status | Draft |
| Product | Public coaching site and private classroom for a defence academy |
| Region | Database on Neon in Singapore (`aws-ap-southeast-1`). Live video and recordings in AWS Mumbai (`ap-south-1`) |
| Audience | Prospective students, enrolled students, instructors, academy staff |

## 1. Summary

The academy needs one website that does two jobs, and that website replaces the Justdial page at [http://www.bmda.in/](http://www.bmda.in/).

Visitors learn about programmes, read course information, and send an enquiry. Enrolled students sign in and watch live lectures and recordings for the courses they are taking. A popular class will have thousands of students watching at once, including on phones.

The live page was read on 13 December 2026. The build order that beats it, and the blocks that are not copied, are in [docs/replace-bmda-in.md](replace-bmda-in.md).

The website never carries the video itself. Students ask the site for permission to watch. A content delivery network sends the video.

## 2. Problem

Enquiries, course facts, live classes, and recordings are easy to split across a brochure site, a form tool, and a generic meeting link. That split causes three failures:

- Staff lose track of who enquired about which course.
- A class link can be forwarded to people who have not enrolled.
- A meeting product built for small rooms cannot reliably serve thousands of viewers, and the academy does not own the recording library.

This product keeps marketing, forms, course information, access control, live class, and recordings in one system, with video delivery sized for a large lecture.

## 3. Goals

1. A visitor on a phone can understand the academy and submit an enquiry that reaches staff.
2. Staff can publish and update course information without a code deploy.
3. Only an enrolled student can watch a live class or a recording for that course.
4. One live lecture can be watched by about 5,000 concurrent students, and about 20 classes can run at the same time.
5. Every live class becomes a recording on that course, playable only by enrolled students.
6. Live video and recordings stay in India. Account and enquiry rows live on Neon in Singapore, on the free plan first and on Neon Launch when the free allowance is used up.

## 4. Non-goals

These are out of the first release:

- Online fee collection (Razorpay or any other gateway). Fees are displayed. Staff enroll students manually.
- Quizzes, assignments, certificates, and attendance grades.
- Native iOS or Android apps. The site must work well in a mobile browser.
- WhatsApp alerts to staff or students. A parent may tap a WhatsApp link. That link is contact, specified in [docs/replace-bmda-in.md](replace-bmda-in.md). It is not a chat widget and not an outbound alert.
- A classroom where thousands of students publish their own camera. Students watch. A few instructors publish.
- Two-way video. If a later release adds a student on camera, that is a small raise-hand seat. It does not change how the audience receives the lecture.
- Downloadable copies of recordings.

## 5. Users and roles

| Role | What they can do |
| --- | --- |
| Visitor | Read the landing page and public course pages. Submit an enquiry, a callback request, or an admission form. |
| Student | Sign in. See enrolled courses. Watch live sessions and recordings for those courses only. |
| Instructor | Sign in. Open the ingest details for their own live session. Teach from OBS or a similar encoder. |
| Admin | Sign in with an authenticator app. Manage courses, batches, enrollments, the class schedule, and the form inbox. |

A person may hold one role in the first release. Admin is the role that grants enrollment.

## 6. Product decisions

These choices are fixed for this release so engineering does not reopen them mid-build.

- Lectures are one-to-many. A few seconds of delay is acceptable. Viewers receive adaptive HLS. WebRTC is not the audience path.
- Playback is allowed only after the server checks the session and an active enrollment. The browser receives a short-lived playback grant, never a permanent media URL.
- One shared form pipeline stores every public submission. The first form is enquiry. Callback and admission reuse the same pipeline.
- Video infrastructure is not built until the public site, course pages, and accounts exist.
- The app tier is stateless. Extra copies of the website can be added without moving video.
- The public page takes its calm first screen from institute sites and its course facts from university course cards. Faculty lines, named results, a tappable phone number, and five questions come from defence-coaching sites. Layouts, colours, and menus from Major Kalshi Classes, Doon Indian Defence Academy, Delhi Career Group, BITS Pilani, and Online Manipal are not copied. Phase 1 does not include an app store, a cart, a blog, mock tests, spinning counters, or a form embedded in the hero. The comparison is in [docs/design-system.md](design-system.md).
- This site replaces bmda.in. Public courses are paths the academy prepares students for, with the current exam date and the official fee. The 2020 exam articles on the Justdial page are not imported. Contact, Marathi, and the photograph rule are in [docs/replace-bmda-in.md](replace-bmda-in.md).

## 7. Experience

### 7.1 Landing page

The home page is the public front door. It must be readable on a phone and useful to search engines.

Required sections, in this order:

- Header with the academy name and a primary action to enquire. A tap-to-call phone number is included when the academy has supplied one.
- Hero promise: “One preparation. A lifetime of command.” A sliding set of photographs of the academy, a class, and the owner sits beside it. “Know about the exams” opens the exam page. The enquiry form is not inside the hero.
- Up to three proof facts under the hero. Only figures the academy can stand behind. They do not animate.
- The academy introduction.
- Courses on the same page, each as a widget with who can join, the written exam, the application deadline, the official exam fee, and a short outline. The first paths are SPI / GSPI, NDA / Naval Academy, and Merchant Navy.
- Faculty, each person with a name, a role, and one line of credential.
- Up to three results: student name, exam, one sentence.
- How enquiry works, in three steps.
- Five questions: who can join, what the fee on the card is, that a seat is not guaranteed, where the academy is, and when staff call back.
- Footer with phone, email, city, and a link to `/privacy-policy`. The header is the only Enquire control on this page.
- An exam page at `/exams` with the full reading of the guides checked on 8 December 2026: SPI / GSPI, NDA / Naval Academy, CME / Army TES, AFMC, ICAR, NEST / NISER, and the Merchant Navy.
- A facilities page from the admissions pamphlet: hostel and accommodation, physical fitness and SSB preparation, regular tests, faculty, and career guidance, plus the campus address.
- A gallery page of captioned photographs, and a videos page that plays a film only when the academy has added a file.
- A privacy policy page at `/privacy-policy` covering admission enquiry data collection, phone/WhatsApp communication consent, sharing, retention, user choices, and academy contact details.

### 7.2 Enquiry and other forms

Public forms:

| Form | Purpose | Fields |
| --- | --- | --- |
| Enquiry | Ask about a course or the academy | Name, phone, email, course of interest, message |
| Callback | Ask staff to phone them | Name, phone, course of interest, preferred time |
| Admission | Start an application conversation | Name, phone, email, course of interest, city, message |

Every form shows why the data is collected, in plain language, before submit. The academy collects name, phone, email, and course interest for the purpose of responding to that request. Those rows are not reused for unrelated marketing.

After a successful submit, the visitor sees a confirmation on the page. Staff receive an email. The same row appears in the admin inbox, where staff can mark it new, contacted, or closed.

The course of interest is pre-filled when the visitor starts from a course page.

### 7.3 Course catalog and course information

Staff create and edit courses and batches in admin. The public site renders that content.

A public course page shows:

- Title, summary, duration, and eligibility
- Syllabus outline
- Faculty
- Upcoming batch and schedule summary
- Fee, as display text only
- Enquiry action tied to this course

An enrolled student opening the same course also sees:

- Full session schedule
- The live room when a class is scheduled or in progress
- Recordings of finished classes
- Private files, such as PDFs, issued the same way as video: a short-lived link after an enrollment check

Each public course has its own title and description for search.

### 7.4 Accounts and enrollment

- Students, instructors, and admins sign in with email and password.
- Admin accounts require a time-based authenticator code.
- An admin enrolls a student into a batch of a course.
- The student dashboard lists only that student's courses.
- A direct link to another course's private page, live room, recording, or file is denied.

### 7.5 Live class

Staff schedule a session against a course batch. The session has a title, start time, and end time.

The instructor page shows the ingest endpoint and stream key for that session only. Students never see the stream key.

An enrolled student opens a watch page and sees the lecture in an in-page player. The player can switch quality (360p, 720p, 1080p) so a phone on a weak network can still watch.

The site re-checks enrollment at the moment it issues the playback grant, not only when the page first loads.

A text question box is optional and only after the live player is stable. Questions travel through a separate chat path. They do not pass through the video servers.

### 7.6 Recordings

When a live class ends, the recording is attached to that course. Enrolled students see it on the course page. The player remembers where that student stopped.

A recording link expires. An expired link stops playing. There is no public file URL and no download button.

## 8. Requirements by phase

Each phase is usable on its own. Later phases must not be required for the public site to take enquiries.

### Phase 1 — Landing, enquiry, and form submission

**User stories**

- As a visitor, I can read what the academy offers and start an enquiry from my phone.
- As a staff member, I receive an email when someone enquires, and I can mark that enquiry as contacted.

**Acceptance criteria**

- Home page includes the sections in 7.1 and remains usable at a narrow phone width.
- Enquiry submit stores the row, shows confirmation, and emails staff.
- A second submission from the same phone number inside the rate-limit window is rejected.
- A submission that fails the human check is rejected.
- The admin inbox lists submissions and can move one from new to contacted to closed.

### Phase 1b — Replace the public Justdial page

The page from Phase 1 stays. This phase is what a parent still gets from bmda.in and does not yet get here: both phone numbers, email, a WhatsApp link, the place, real photographs, confirmed facilities, and Marathi. The audit and the acceptance list are in [docs/replace-bmda-in.md](replace-bmda-in.md).

**User stories**

- As a parent, I can call, mail, or open WhatsApp without a card covering the courses.
- As a parent who reads Marathi, I can read the same courses in Marathi.
- As a staff member, I publish a course only when the deadline and the official fee are current.

**Acceptance criteria**

- The footer shows both confirmed phones, the email, the place, and a WhatsApp link. An empty WhatsApp number hides the link.
- The header still has one Enquire control.
- English and Marathi show the same sections. Marathi course text comes from the academy’s Marathi guides.
- The three slides are photographs of this academy. Facilities appear only after staff confirm each one in a sentence.
- AFMC, ICAR, NEST, and the commercial-pilot article from the Justdial page are not on the site.

### Phase 2 — Courses and course information

**User stories**

- As an admin, I can publish a course and a batch without asking for a code deploy.
- As a visitor, I can open a course and enquire about that specific course.

**Acceptance criteria**

- Creating or editing a course in admin changes the public page.
- The public page shows eligibility, duration, syllabus outline, faculty, batch, fee, and an enquiry form with the course already selected.
- The catalog lists published courses and hides drafts.

### Phase 3 — Accounts and enrollment

**User stories**

- As an admin, I can enroll a student into a batch.
- As a student, I see only my courses.
- As an unenrolled student, I cannot open another course's private material by guessing the URL.

**Acceptance criteria**

- Student, instructor, and admin can sign in. Admin sign-in requires an authenticator code.
- The student dashboard lists enrolled courses only.
- A direct request for a private page or file without enrollment is denied and does not return the file.

### Phase 4 — Live streaming

**User stories**

- As an instructor, I can go live for a scheduled session with a desktop encoder.
- As an enrolled student, I can watch that session in the browser.
- As someone who is not enrolled, a copied watch link does not play the class.

**Acceptance criteria**

- Admin can schedule a session on a batch.
- The instructor page shows ingest details for that session only.
- The student player plays adaptive HLS from the video service, not from the website server.
- The server issues a short-lived playback grant only after an enrollment check.
- A load test of the playback-grant route covers the burst at class start for the scale target in section 10.

### Phase 5 — Recordings

**User stories**

- As a student, I can watch yesterday's class on my course and resume where I left off.
- As a visitor, I cannot open that recording.

**Acceptance criteria**

- A finished class appears on the enrolled course page without a manual file upload.
- Resume position is stored per student per recording.
- An expired playback grant stops playback.
- The recording object is not publicly readable.

### Phase 6 — Ready for the first large class

**User stories**

- As an operator, I can see whether the class is healthy and whether the video bill is leaving the expected range.
- As an operator, I can cut off a leaked stream key.

**Acceptance criteria**

- A billing alarm exists on live video delivery before the first large class.
- Dashboards show playback-grant errors and live video health.
- Extra copies of the website use Neon’s pooled connection string and do not exhaust database connections.
- A backup of the database has been restored once in a drill.
- A written runbook says how to rotate a stream key and end the session.
- A rehearsal with a few hundred simulated viewers is completed before a real large class.

## 9. Information architecture

Public:

- `/` landing
- `/courses` catalog
- `/courses/[slug]` course information
- `/enquiry` enquiry and related forms

Signed in:

- `/learn` student dashboard
- `/learn/courses/[slug]` enrolled course, schedule, recordings, files
- `/watch/[sessionId]` live or recording player
- `/teach/[sessionId]` instructor ingest details
- `/admin` courses, batches, enrollments, sessions, form inbox

## 10. Scale and performance

Design targets:

| Target | Number |
| --- | --- |
| Concurrent viewers on one class | 5,000 |
| Classes live at the same time | 20 |
| Registered students over time | 50,000 |
| Typical average bitrate | about 1.5 Mbps with adaptive quality |

5,000 viewers at about 1.5 Mbps is on the order of 7.5 Gbps. That traffic is served by Amazon IVS and CloudFront. The Next.js app does not proxy video bytes.

The website's busiest moment is the first minute of class, when students request a playback grant together. That route is stateless, rate-limited per user, and may cache the enrollment decision in Redis for a short time. The enrollment decision cache does not replace the rule that a grant is short-lived.

Viewer heartbeats are not written to PostgreSQL on a timer. Join and leave are stored. A live viewer count, if shown, lives in Redis. A 5,000-person class writing a heartbeat every 30 seconds would be about 170 database writes per second and is forbidden.

Adaptive renditions are 360p, 720p, and 1080p. Video delivery is the main operating cost. A billing alarm is required before the first large class.

Page targets for the public site, measured on a typical 4G phone profile in a later performance pass:

- Landing and course pages become readable quickly enough that the enquiry action is visible without waiting on video or heavy scripts.
- The watch page may wait on the player. It must not wait on the marketing page's assets.

## 11. Security and privacy

Access control is part of the product. A leaked class URL must expire, and it must fail for anyone who is not enrolled.

### Access

- Public pages: landing, catalog, course information, forms.
- Student: enrolled courses, their live sessions, their recordings, their files.
- Instructor: ingest secret for their own session, shown in the instructor page.
- Admin: content, enrollment, schedule, inbox. Admin requires TOTP.

### Playback

- Every playback grant is issued by the server after a session check and an active enrollment check.
- Live playback uses a short-lived Amazon IVS playback token.
- Recordings and private files use CloudFront signed URLs.
- S3 blocks public access. CloudFront uses origin access control. Buckets and the database are encrypted at rest.
- The application role in AWS can mint playback and read what it needs. It cannot delete the recording bucket.
- Recording-ready events are verified before a recording is marked available.

### Forms and accounts

- Server-side validation on every submission.
- Human verification (Cloudflare Turnstile), a honeypot field, and per-IP and per-phone rate limits.
- Errors shown to visitors are generic.
- Session cookies are `HttpOnly` and `SameSite=Lax`, and `Secure` in production. Local `http://localhost` leaves `Secure` off, because a browser will not store a Secure cookie on plain HTTP.
- State-changing form posts are protected against cross-site request forgery.
- Security headers include HSTS, a tight Content-Security-Policy, `nosniff`, and frame denial.

### Data

- Enquiry and account data is personal data under India's Digital Personal Data Protection Act. The form states the purpose. Fields stay limited to what staff need to respond.
- Logs must not contain playback tokens, passwords, or full phone numbers.
- Secrets live in AWS Secrets Manager, not in the repository.
- On Neon Free, a manual dump is the backup, because the restore window is 6 hours. On Neon Launch, restore history is kept for up to 7 days. One restore drill happens before launch. Recording objects keep S3 versioning.
- Dependency audit runs in CI.

## 12. Technical approach

The stack below is the one this PRD authorizes. A change of video vendor or a move away from Mumbai is a product decision, not an implementation detail, because it changes cost, data location, and the playback rules.

| Layer | Choice | Reason |
| --- | --- | --- |
| Web app | Next.js (App Router), TypeScript, Tailwind | Public pages need search indexing. The classroom lives in the same app. |
| Database | Neon Postgres, Drizzle. Free plan, then Launch. Region Singapore | Courses, users, enrollments, and forms need consistent records. The free plan costs $0. Launch bills only while the database is awake, about $6–20 a month for this workload |
| Auth | Better Auth, HTTP-only cookies | Roles for student, instructor, and admin. |
| Live video | Amazon IVS Standard, one channel per live class | Instructor sends RTMPS from OBS. IVS produces adaptive HLS for a large audience. |
| Recordings | IVS auto-record to private S3, play via CloudFront signed URLs | The academy owns the files in Mumbai. Links expire. |
| Cache and limits | ElastiCache Redis | Form rate limits and the short enrollment check at class start. |
| Email | Amazon SES | Enquiry alerts and account mail. |
| Human check | Cloudflare Turnstile | Blocks scripted form floods. |
| App hosting | Container on App Runner or ECS Fargate behind an ALB | Stateless copies of the site. |
| Edge | AWS WAF on the load balancer and on CloudFront | Cuts form floods and casual scraping. |
| CI | GitHub Actions | Lint, typecheck, tests, deploy. |

```mermaid
flowchart LR
  instructor[Instructor_OBS] -->|RTMPS| ivs[Amazon_IVS]
  ivs -->|HLS| viewers[Students]
  ivs -->|recording| s3[Private_S3]
  s3 --> cf[CloudFront_signed_URL]
  cf --> viewers
  student[Student_browser] --> app[Nextjs_app]
  app --> db[(PostgreSQL)]
  app --> redis[(Redis)]
  app -->|short_lived_playback_grant| student
  visitor[Visitor] -->|form| app
  app --> ses[SES_email]
```

### Data the product must store

- `users` and roles
- `courses` and `batches`
- `enrollments` linking a student to a batch
- `live_sessions` on a batch
- `recordings` attached to a session and course
- `watch_progress` per student per recording
- `form_submissions` with a type of enquiry, callback, or admission, plus a status of new, contacted, or closed

Private files use the same signed-URL rule as recordings. They do not need a separate public bucket.

## 13. Analytics and operations

The first release needs operational visibility more than a marketing analytics suite.

- Count of form submissions by type and status.
- Count of active enrollments per batch.
- Playback-grant success and failure rate during a live session.
- IVS health for the live channel.
- Billing alarm on IVS output hours.

A full product analytics tool can wait. Do not log playback URLs in order to build that tool.

## 14. Risks

| Risk | What we do about it |
| --- | --- |
| Video cost at 5,000 viewers exceeds the budget | Adaptive bitrate, billing alarm, and a cost check before the first large class |
| Everyone hits the site in the same second when class starts | Playback grants are cheap, cached on the enrollment read, and rate-limited. Video does not flow through the app |
| A student forwards a watch link | Short-lived grants and an enrollment check on every grant |
| A stream key leaks | Instructor-only display, plus a runbook to rotate the key and end the session |
| Form spam | Turnstile, honeypot, and rate limits |
| Database fills with viewer pings | Join and leave only. Live counts stay in Redis |

## 15. Release acceptance

The product is ready for a real large class when all of the following are true:

1. A visitor can submit an enquiry from a phone and staff can see it.
2. Staff can publish a course that appears on the public site with the correct fee, batch, and enquiry path.
3. An enrolled student can watch a live class, and an unenrolled person cannot.
4. That class appears later as a recording that resumes, with an expiring link.
5. The playback-grant path has been load-tested for class-start burst, and a rehearsal of a few hundred viewers has been watched on the dashboards.
6. Backups have been restored once, and the leaked stream-key runbook exists.

## 16. Open points

These do not block Phase 1. They should be settled before Phase 4.

- Academy display name, logo, colours, and the real course list for the first content load.
- Which staff inbox address receives enquiry email.
- Exact rate-limit numbers for forms (starting point: a small number of submits per phone and per IP per hour).
- Whether the first large class is closer to 1,000 or 5,000 concurrent viewers, so the billing alarm threshold matches the real batch.
- Preferred encoder for instructors (OBS is the default assumption).
