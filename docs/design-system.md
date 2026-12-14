# Design directions

## Bwales Maritime & Defence Academy, Phase 1

| | |
| --- | --- |
| Status | The BMDA brand is the build theme. Directions A, B, and C stay below as earlier studies and are unused |
| Applies to | The public page, the enquiry panel, and the admin |
| Product shape | A home page, plus exams, facilities, gallery, videos, and privacy policy, and `/admin`. See [docs/phase-1.md](phase-1.md) |

The site is built in the BMDA brand: the crest in [product/BMDA Logo.png](../product/BMDA%20Logo.png) and the colours in [product/BMDA Brand Color Palette Guide.png](../product/BMDA%20Brand%20Color%20Palette%20Guide.png). Directions A, B, and C are earlier studies kept in this file. They are not mixed into the brand.

What this document refuses, in every direction: camouflage patterns, stencil headlines, fake medals, stock photos of weapons, and the national flag used as a background. Those read as costume. Official service crests are not used unless the academy has written permission.

## How the reference sites were used

These public pages were read in December 2026 and used as evidence. Their layouts, colours, headlines, and menus were not copied.

| Site | What was worth keeping | What stays out of this academy |
| --- | --- | --- |
| [BITS Pilani, Pilani campus](https://www.bits-pilani.ac.in/pilani/) | A calm first screen, one next step, proof that does not shout | The news river and the department catalog. This phase is one page |
| [Online Manipal](https://www.onlinemanipal.com/mahe-online-degree-courses) | Duration, eligibility, and fee visible before a form | Countdown scholarships, star ratings, and a lead form repeated down the page |
| [Doon Indian Defence Academy](https://www.doonida.in/) | A teacher with a role and one line of credential | A long gallery and repeated “best coaching” claims |
| [Delhi Career Group](https://delhicareergroup.com/) | A named result, a phone number a parent can tap, and a few direct questions | Facility grids, many centres, and the same story told three times |
| [Major Kalshi Classes](https://www.majorkalshiclasses.com/) | A phone number and a course list | The six-field form inside the hero, spinning counters, and the menu of app, cart, books, and mock tests |

The page keeps the calm first screen, the course facts, and the faculty lines from that comparison. Colour and the header mark come from the BMDA brand, not from Direction A.

The academy’s own live page, [bmda.in](http://www.bmda.in/), was read on 13 December 2026. It is a Justdial template, and this product replaces it. The two phone numbers, the email, the place, and a real photograph of cadets are the pieces worth keeping. The template sentence, the 2020 exam articles, the floating contact card, the WhatsApp bubble, the language menu that does not translate, and the Log In link stay out. The build order is in [docs/replace-bmda-in.md](replace-bmda-in.md).

Phase 1 also leaves out login, a cart, an app download, a blog, a mock test, and a scholarship clock. Those features are how the coaching sites get longer. They are not how this page gets clearer.

## What stays the same in every direction

The content order does not change. Only the visual system changes.

```text
Phone                          Wide screen
┌─────────────────────┐        ┌──────────────────────────────────┐
│ Name   Call  Enquire│        │ Name  Call  About  Courses  Enquire│
├─────────────────────┤        ├──────────────────────────────────┤
│ Hero                │        │ Hero                             │
│ Three proof facts   │        │ Three proof facts                │
│ Academy             │        │ Academy                          │
│ Courses             │        │ Courses                          │
│ Faculty             │        │ Faculty                          │
│ Results             │        │ Results                          │
│ How enquiry works   │        │ How enquiry works                │
│ Five questions      │        │ Five questions                   │
│ Footer              │        │ Footer                           │
└─────────────────────┘        └──────────────────────────────────┘
```

| Region | Arrangement |
| --- | --- |
| Header | Sticky, white with a 3px deep-navy top bar. The transparent BMDA crest sits at the left, with “Bwales Maritime & Defence Academy” and “Chhatrapati Sambhajinagar · Maharashtra” beside it. On a phone the name shortens to BMDA so Enquire stays on one line, and Exams, Facilities, Gallery, Videos, About, and Courses sit on a row under the bar. Enquire in the header is the signature shimmering gold button. A `tel:` link (`+91 87666 43012` fallback) sits beside it. |
| Hero | Full-bleed deep-navy (`#07193A`) command stage with subtle coordinate grid lines and a jet silhouette accent. Left side carries the tri-service badge, condensed uppercase headline (“One preparation. A lifetime of command.”), supporting line, “Explore 2027 Exams” action, call link, and up to three proof facts in dark-glass brass-topped cards with no counting animation. Right side displays the framed `HeroSlider` showcasing real BMDA cadet parade, tri-service cadets, flag ceremony, campus building, and sports photos with corner reticle markers, captions, and slide controls. |
| Pathways | Full-width surface strip displaying all 10 officer and science entry pathways (NDA, NDA-NA, SPI/GSPI, CME/TES, AFMC, IMU-CET, Merchant Navy, ICAR, NEST, NISER) with gold course emblems in navy badges linking to `/exams`. |
| Academy | Two-column layout: left holds the academy copy in a `65ch` measure plus the Satara Parisar campus building card and helpline; right lists the six illustrated training pillars (faculty, test series, physical fitness & SSB, disciplined environment, hostel, career guidance). |
| Courses | Published courses only, in the admin’s sort order, as dossier cards (two per row from `760px`). Each card has a deep-navy header bar with its matching gold course emblem, four exam facts (`who can join`, `written exam`, `apply by`, `official exam fee`), the outline, a link to `/exams`, and a navy `Enquire about <course>` button that pre-selects the course in the enquiry panel. |
| Ground Spirit | Full-bleed deep-navy (`#0B2655`) strip highlighting real BMDA flag ceremony, physical training, and outdoor sports photographs linking to `/gallery`. |
| Exams | One page, `/exams`. Deep-navy header with quick jump pills and course emblems; every 2027 path in the guides with facts and detail blocks. |
| Facilities | One page, `/facilities`. Deep-navy header, the six illustrated pamphlet pillars, and the campus building card with address and phone. |
| Gallery | One page, `/gallery`. Real BMDA archive photographs of the Independence Day parade, tri-service cadets, flag ceremony, campus, and sports. |
| Videos | One page, `/videos`. A film with controls when a file exists; otherwise the BMDA parade still and a link to `/gallery`. |
| Privacy Policy | One page, `/privacy-policy`. Deep-navy header and structured policy document covering admission enquiry data collection, communication consent, sharing, retention, and contact information. |
| Faculty | Two-column cards from `720px`: role, name, and one line of credential. |
| Results | Up to three quote cards with a gold top rule: quote, student name, and exam. No star ratings. |
| How enquiry works | Three numbered steps (`01`–`03`) in a row from `720px` with an action to open the enquiry panel. |
| Questions | Five accordion items with `+`/`−` toggle indicators. |
| Footer | Deep-navy (`#07193A`) footer with gold top rule, BMDA crest, motto, campus address, phone, email, links to Exams, Facilities, Gallery, Videos, About, and Courses, and a Privacy Policy link in the bottom bar. No Enquire control. |
| Enquiry panel | Fixed. Bottom edge on a phone, bottom-right on a wide screen. Two screens, then success. Screen one is name, mobile, and course. Screen two is email, an optional note, the purpose line, and Send. |
| Admin | Same tokens as the public page, used densely with `Source Sans 3`. No hero. Left navigation: Enquiries, Courses, Academy. Sign-in is a single panel in the centre. |

Shared rules:

- Body text is at least 16px. Line height for paragraphs is about 1.5.
- Spacing uses an 8px step: 8, 16, 24, 32, 48, 64, 96.
- Navy carries the page: headlines, body, the header rule, and the top edge of a sheet. Royal blue is for labels and text links. On the public page, gold is only the header Enquire button, with navy type on it. A slow light crosses that button so the eye finds the one action. It does not flash, bounce, or count down. When the visitor has asked the system to reduce motion, the button is a still gold. Gold is never a bar, a heading, a paragraph, or a button repeated down the page.
- Focus is a 2px royal-blue ring, offset from the control. Colour alone never marks a field error. An error also has a short sentence at that step.
- Motion elsewhere is a fade or a short slide under 200ms. The Enquire button is the exception: one slow gold sheen, about 4.5 seconds for a full pass. No parallax, no counters that spin up from zero.
- The sliding photographs are real pictures of this academy, a class, and the owner. A sample page may use stand-in pictures, labelled as samples. Stock weapons, flags, and camouflage stay out.

## Build theme — BMDA

The academy name is Bwales Maritime & Defence Academy. The header uses the transparent BMDA crest badge (`public/images/bmda-logo-badge.png`).

Display headlines use `Barlow Condensed` (600, 700, 800) for military-academy authority; body copy, forms, and admin screens use `Source Sans 3` (400, 600, 700).

| Token | Hex | Use |
| --- | --- | --- |
| Deep Navy | `#0B2655` | Command bands, card headers, body text on light surfaces, type on gold buttons |
| Command Navy | `#07193A` | Hero and footer full-bleed backgrounds |
| Royal Blue | `#0E5AA7` | Labels, text links, focus ring |
| Sky Blue | `#87CEFA` | Subtle command-grid hairlines only |
| Gold / Brass | `#E0B03A` / `#FFD700` | Header Enquire & Send buttons, course emblems, hairline accents |
| White | `#FFFFFF` | Header, pathway cards, course interiors, enquiry panel |
| Cool Gray | `#F2F5FA` | Light section background |
| Hairline | `#D5DEEA` | Rules and card borders |
| Danger | `#8E2F2F` | Form errors only |

The brand sheet pairs deep navy and white for institutional authority, and navy and gold for key actions. Gold buttons remain limited to the header Enquire button and panel Send control.

## Direction A — Prospectus

Earlier study. Unused. The colours below are not the build.

**Type of design.** Editorial. The page should feel like a well-printed prospectus that happens to be a website: paper, ink, a brass rule, and type that is allowed to be large.

**Arrangement.** Generous margins. On a wide screen the words sit left and the photograph slider sits right. On a phone the slider is first. The headline is left-aligned, not centred. The three proof facts sit under the support line as a quiet row, body type, separated by hairlines. The academy text sits in a narrow measure under a small brass label, “The academy”. Courses are widgets: two on a wide screen, one on a phone. Each is a raised sheet with a brass top edge, four facts, the outline, and a solid Enquire button. Faculty is the same row pattern: name, then role and credential in the soft ink. Results are three short quotations, the sentence in the serif and the name and exam in the sans. Questions are a hairline list, question in the sans semibold, answer beneath. The enquiry panel looks like a small sheet of the same paper, with a brass top edge.

**Colour**

| Token | Hex | Use |
| --- | --- | --- |
| Paper | `#F4EFE6` | Page background |
| Paper raised | `#FBF8F2` | Header, course widget, enquiry panel |
| Ink | `#1A1814` | Headlines and body |
| Ink soft | `#5C564C` | Supporting lines, footer |
| Brass | `#8A6232` | The one accent: Enquire, focus, the thin rule under the header, the active admin item |
| Line | `#E2D8C8` | Hairlines between courses and sections |
| Danger | `#8E2F2F` | Form errors only |

Brass on paper meets contrast for large text and buttons. Body text stays ink on paper. Do not set paragraphs in brass.

**Type**

| Role | Face | Notes |
| --- | --- | --- |
| Headlines | Fraunces | Optical size, weight 560. The hero is the only place it is very large |
| Everything else | Source Sans 3 | 400 for body, 600 for labels and buttons |

Hero on a phone: about 40px. Hero on a wide screen: about 64px. Section titles: 28px. Body: 17px.

**Shape.** Corners are square. Buttons are text with a brass underline, or a solid brass rectangle with paper-coloured type for the sticky Enquire control. Shadows are not used. Separation is the hairline.

## Direction B — Parade ground

**Type of design.** Systematic. A clear grid, numbered sections, and a page that feels drilled rather than decorated. This is the contemporary training-institute look.

**Arrangement.** On a wide screen the header is short, and a left index stays in view: 01 Academy, 02 Courses, 03 Faculty, 04 Results, 05 Questions. The index highlights the section in view. Content sits in the remaining column, aligned to a 12-column grid with a wide gutter. The hero is two lines, the three proof facts, and a saffron Enquire button. Courses are equal cards in two columns, three on a very wide screen, one column on a phone. Each card shows the course name, duration, eligibility, next batch, the fee, the outline, and a full-width Enquire. Faculty cards use the same grid: name, role, credential. Results are three cards. The questions are numbered 01–05. The enquiry panel is a square docked sheet. Its header shows “1 of 2” or “2 of 2”. Admin uses the same left index pattern, which keeps the public page and the staff tools in one system.

**Colour**

| Token | Hex | Use |
| --- | --- | --- |
| Sand | `#E8E2D6` | Page background |
| Chalk | `#F7F4EE` | Cards, header, enquiry panel |
| Field | `#1C3329` | Headlines, header text, footer background |
| Field soft | `#3E5348` | Secondary text on sand |
| Saffron | `#C4511A` | The one accent: Enquire, focus, current index item |
| Line | `#D5CFC3` | Card borders and section rules |
| Danger | `#9B2C2C` | Form errors only |

The footer is field green with chalk text, so the page has a clear end. Saffron is not used for headings.

**Type**

| Role | Face | Notes |
| --- | --- | --- |
| Headlines and index numbers | Barlow Condensed | 600, slightly tight tracking. Used for headlines and the 01–04 index only |
| Body, forms, admin | Source Sans 3 | 400 and 600 |

Hero on a phone: about 36px. Hero on a wide screen: about 56px, condensed, so a long academy name still fits one or two lines. Body: 16px.

**Shape.** Corners are 4px. Cards have a 1px line and no shadow. The Enquire button is solid saffron with chalk text. The sticky launcher is a saffron square with the word Enquire, not an icon alone.

## Direction C — Night briefing

**Type of design.** Cinematic and quiet. A dark field, ivory type, and a single gold line. It looks expensive when the type is large and the page is mostly empty. It looks cheap when it is crowded with cards, glows, and gradients.

**Arrangement.** The hero is the tallest region: one ivory sentence, a gold rule about 48px wide, the three proof facts in ivory soft, and a gold text button. There is no photograph. Academy text is ivory on the dark field, same narrow measure as Direction A. Courses are a single column even on a wide screen, each one a dark raised panel with the next batch and the fee in gold and Enquire as a gold outline button. Faculty uses the same single column: name, role, credential. Results are three short blocks. Questions are a single column of gold labels and ivory answers. The enquiry panel is the same dark raised colour. Admin does not stay dark all day. Staff screens use the ivory background and night-coloured text from the same palette, so a long inbox session is readable. The public page is the only dark surface.

**Colour**

| Token | Hex | Use |
| --- | --- | --- |
| Night | `#141611` | Public page background |
| Night raised | `#1E211A` | Course panels, enquiry panel, header |
| Ivory | `#E7E1D4` | Headlines and body on night |
| Ivory soft | `#A39E92` | Supporting lines |
| Gold | `#C6A15B` | The one accent: rule, Enquire, focus, fees |
| Line | `#2C3028` | Panel borders |
| Danger | `#E07A72` | Form errors on the dark panel |

Ivory on night is the body pair. Gold is for short labels, the fee, and buttons. A full sentence in gold will fail contrast, so it is not used that way.

**Type**

| Role | Face | Notes |
| --- | --- | --- |
| Headlines | Fraunces | Weight 500, ivory |
| Body and admin | Source Sans 3 | 400 and 600 |

Hero on a phone: about 40px. Hero on a wide screen: about 68px. Body: 17px. Very little text is set in all capitals, and only for a label such as “Courses”.

**Shape.** Corners are 2px. No glow, no gradient, no glass. The gold rule is 1px. Elevation is a change of background from Night to Night raised, not a drop shadow.

## Enquiry panel, all directions

The panel is 400px wide on a large screen and full width along the bottom on a phone. It opens over the page. The page behind it dims by 40 percent. Escape and a close control dismiss it. Opening it does not scroll the page.

Inside, from top to bottom:

1. A one-line title, “Enquire”, and the close control.
2. Screen one: name, mobile, and course, then Continue. The visitor chooses the course, including Not sure yet.
3. Screen two: email, an optional note, the purpose line, and Send. The purpose line says the academy uses the details to reply to this enquiry.
4. A success line after a successful send.

Both screens are visible as a form, not as a chain of one-question chat bubbles. The visitor can return from screen two to screen one before Send.

## Admin, all directions

| Screen | Arrangement |
| --- | --- |
| Sign in | One panel, vertically centred. Email, password, one submit. The academy name sits above the panel in the headline face. |
| Enquiries | A list, newest first. Each row is name, course, time, and a status word: New, Contacted, Closed. A filter for those three states sits above the list. Opening a row shows the full message and the status control. |
| Courses | The same list pattern. Published and hidden are words, not coloured dots alone. The editor is a single column in the order the public widget shows them, including next batch. |
| Academy | One scrolling form in groups: hero and about, the three proof facts, phone, email, city, faculty, three results, and five questions. Save is sticky at the bottom of the form on a phone. |

Admin type is the body face even when the public headlines are serif or condensed. Staff are scanning, not reading a prospectus.

## Direction in use

| If the academy should feel | Direction |
| --- | --- |
| The academy’s own crest and palette | **BMDA. This is the build.** |
| Established, calm, and easy for a parent to trust | A. Prospectus. Earlier study, unused |
| Current, ordered, and closer to the admin tools | B. Parade ground. Documented, unused |
| Dark, sparse, and premium, with a light admin | C. Night briefing. Documented, unused |

The build uses the BMDA crest, the palette above, and Source Sans 3. A, B, and C stay in this file as earlier studies.
