# Replace bmda.in

| | |
| --- | --- |
| Status | The build order for the public site that takes over from the live page |
| Read on | 13 December 2026 |
| Live site | [http://www.bmda.in/](http://www.bmda.in/) |
| Follows | [docs/phase-1.md](phase-1.md) for the page already in the app. Later classroom phases stay in [docs/PRD.md](PRD.md) |

## Decision

The new site replaces the Justdial page at bmda.in. Better means a parent can trust the facts, reach the academy in one tap, and read the page on a phone in daylight. It also means staff own the enquiries, and enrolled students later get a real classroom.

Copying every block on the live page would make the new site worse. The live page is one scrolling Justdial template. Its useful facts are the phone numbers, the email, the place, and a real photograph of cadets. The rest is unfinished template text, exam articles from 2020, and widgets that sit on top of the words.

## What the live page contains

Checked in a browser on 13 December 2026. The page is served by Justdial (`jdomni`). It has no separate course URLs.

| On the page | What a parent actually gets |
| --- | --- |
| Top bar | `+91-7767843556`, `+91-8669024979`, `bwalesmaritimeacademy@gmail.com`, “Satara Parisar”, and Log In / Sign Up |
| Menu | Home, Courses, About Us, Why Us, More. These stay on the same page |
| Hero | “Trusted Centre for Defence Careers” over a photograph of cadets, plus Enquire Now |
| Services line | “We of Recruitment Courses for…” then Indian Army, Indian Air Force, Indian Navy, Paramilitary Forces |
| Amenities | The sentence “Click here to edit the text.” Then Hostel, Mess, Play Ground, Hospital, Library |
| Courses | NDA pattern (marks and timing only), then AFMC MBBS 2020, a one-line CME note, a one-line study-material note, DNS, GP Rating, a long commercial-pilot article, ICAR AIEEA UG 2020, NEST 2020, and NISER |
| Contact card | A floating card with the two mobiles and the Gmail address, plus a WhatsApp button to `917767843556` |
| Footer | The same phones and email, a Justdial mark, a 4.3 rating, and unrelated Justdial categories (books, CCTV). A language menu lists ten languages and does not translate the course text |

Enquire Now, the floating card, and WhatsApp all ask for a conversation. None of them gives the academy an inbox it controls.

## Where the live page fails

- The headline is cut off: “We of Recruitment Courses for…”.
- Amenities still show the template instruction, “Click here to edit the text.”
- AFMC, ICAR, and NEST are written as 2020 application guides. Dates, fees, and age limits on that page are six years old.
- NDA is an exam-pattern table with no class, no deadline, and no fee. SPI / GSPI, which the academy’s own 2027 guide leads with, is absent. Merchant Navy is split into DNS and GP Rating with no current exam date.
- Commercial pilot, agriculture, and NISER sit in the same list as defence courses, with no statement of what BMDA itself teaches.
- The email in the top bar overflows the screen. The contact card and the WhatsApp button cover the courses.
- Log In and Sign Up are Justdial’s. They are not a student classroom.
- The language menu does not translate the page. The academy’s own guides are in Marathi.
- The title calls the city Aurangabad. The academy’s current copy uses Chhatrapati Sambhajinagar.
- Justdial hosts the page, the lead, and the photograph files. The academy does not own the enquiry.

## Where this app is already ahead

Phase 1, as built, already beats the live page on the parts that were making it untrustworthy:

- SPI / GSPI, NDA / Naval Academy, and Merchant Navy, with who can join, the written exam, the deadline, and the official exam fee, from the guides checked on 8 December 2026.
- One Enquire control, in the header. The submission is stored, emailed to staff, and marked new, contacted, or closed.
- Staff edit the words without a developer, and without a Justdial template sentence.
- The page is readable on a phone. Gold is one button. There is no floating card.
- The later phases in the PRD replace Log In with a real enrollment, and replace the “study material” sentence with private files, a live class, and recordings the academy owns.

## What we still owe, and the order we build it

Each step is usable on its own. Do not start the classroom until the public page can stand in for bmda.in.

### 1. Contact a parent can use

The live page’s real service is that a parent can call, mail, or open WhatsApp. The new page leaves the phone blank because the guides did not print it.

Add the contact the live page already publishes, after staff confirm the numbers are still the ones they answer:

| Field | Candidate from the live page |
| --- | --- |
| Phone | `+91 7767843556` |
| Second phone | `+91 8669024979` |
| Email | `bwalesmaritimeacademy@gmail.com` |
| WhatsApp | The first phone, as a link, not a chat widget |
| Place | Satara Parisar, Chhatrapati Sambhajinagar |

The header keeps one gold Enquire. On a wide screen the first phone sits beside it as a `tel:` link. The footer lists both phones, the email, the place, and WhatsApp as text links. Nothing is fixed to the corner.

WhatsApp alerts stay out. A parent tapping a link is contact. The academy does not send WhatsApp messages from this app.

Admin gains a second phone and a WhatsApp number on the academy form. An empty WhatsApp number hides the link.

### 2. Photographs of this academy

The live hero’s strength is a real group of cadets. The new slider still includes a labelled sample portrait. Before the domain points here, the three slides are photographs of this academy, a class, and the owner, each with a caption. Sample pictures come off. Do not hotlink Justdial’s image files.

### 3. Facilities, gallery, and video

`/facilities` lists what the admissions pamphlet names: hostel and accommodation, physical fitness and SSB preparation, regular tests, faculty, and career guidance. The campus line is Plot no. 168, Deep Nagar, Satara Parisar, Rajlaxmi Residency, Chhatrapati Sambhajinagar 431010, and the pamphlet phone is `+91 87666 43012`. Hostel, mess, playground, hospital, and library from the Justdial page stay off, because that page still said “Click here to edit the text.”

`/gallery` shows the photographs, with a sample labelled as a sample. `/videos` plays a film when a file is added, and until then says that no film has been added. The exam guide is `/exams`, with every path in the guides checked on 8 December 2026. Home cards stay the short three. The long reading, including CME, AFMC, ICAR, and NEST, lives on the exam page, with estimates marked as estimates.

### 4. Marathi, as a real second reading

Parents in this city read the Marathi guides. The Justdial menu lists ten languages and leaves the courses in English.

The public page has English and Marathi. English stays the default until the Marathi fields are filled. A control in the header switches language and remembers the choice on this device. The same sections exist in both languages: hero, about, courses, faculty, results, questions, and the fixed labels (Enquire, Courses, the form).

Staff edit both languages on the academy form and on each course. The first Marathi course text comes from `product/BMDA_SPI_GSPI_2027_Marathi_Guide.pdf` and `product/BMDA_2027_Entrance_Exam_Guide_Marathi.pdf`, checked the same way the English facts were. Machine translation is not the source.

### 5. Courses the academy actually teaches

A course is published only when staff can fill who can join, the written exam, the application deadline, and the official exam fee. That rule already keeps SPI / GSPI, NDA / Naval Academy, and Merchant Navy.

The 2020 AFMC, ICAR, and NEST articles are not imported. The commercial-pilot essay is not imported. Army, Air Force, Navy, and Paramilitary stay as the outcomes inside the course outlines, not as four extra cards with no date.

If staff still prepare DNS, GP Rating, or another path, they add that course in admin with current facts. Phase 2 then gives each published course its own page, which is how a parent reads one exam without a wall of unrelated text. The enquiry from that page opens with that course already chosen.

### 6. Sign-in that means enrollment

Log In and Sign Up stay off the public header until Phase 3. On that day, a student signs in and sees only the courses they are enrolled in. A visitor does not see a login that leads to Justdial.

### 7. The classroom, which the live page only names

“Study material” on the live page is one sentence. Phases 3 to 6 replace it: private files for an enrolled student, a live class that a forwarded link cannot play, and a recording that resumes. Video stays in Mumbai. That is the part of “better” the Justdial page cannot do.

## What we do not bring across

- The Justdial header, footer, rating, and category links.
- The floating contact card and the round WhatsApp button.
- The template sentence and any amenity staff have not confirmed.
- Exam copy dated 2020, and any course without a current deadline and fee.
- A language menu that does not translate.
- Log In before there is an enrollment.
- A second gold Enquire on the hero, on each course, or in the footer.
- Keyword stuffing in the title. The title is the academy name. Each course page, in Phase 2, carries its own title.

## Done when bmda.in can be retired

1. A parent on a phone can read SPI, NDA, and Merchant Navy with current dates, in English or Marathi.
2. They can call either published number, send email, or open WhatsApp, and the page does not cover the courses to offer it.
3. Enquire still lands in the admin inbox.
4. The photographs are of this academy. The sample portrait is gone.
5. Facilities on the page are ones staff have confirmed in a sentence.
6. The public header has no login until a student can sign in and see only their courses.
