export type ExamFact = { label: string; value: string };
export type ExamBlock = { title: string; body: string[] };

export type ExamGuide = {
  id: string;
  name: string;
  place: string;
  summary: string;
  facts: ExamFact[];
  blocks: ExamBlock[];
};

export const examChecked = "8 December 2026";

export const exams: ExamGuide[] = [
  {
    id: "spi",
    name: "SPI / GSPI",
    place: "Services Preparatory Institute, Chhatrapati Sambhajinagar, and GSPI, Nashik",
    summary:
      "SPI is not NDA. It is a residential class 11 and 12 programme that prepares a student for the NDA written exam and the SSB. Maharashtra set up SPI in 1977. Boys study at Chhatrapati Sambhajinagar. Girls study at GSPI, Nashik.",
    facts: [
      { label: "Who can join", "value": "Unmarried. Born from 1 July 2010 to 1 July 2013, both days included. Sitting class 10 in 2027 and eligible for class 11 in June 2027." },
      { label: "Domicile", "value": "Maharashtra, or the notified parts of Karnataka: Bidar, Belagavi, and Karwar." },
      { label: "Apply by", "value": "20 February 2027. The form is open." },
      { label: "Hall ticket", "value": "From 20 March 2027." },
      { label: "Written exam", "value": "Sunday 4 April 2027. One English paper, 150 questions, 600 marks, 3 hours, on an OMR sheet." },
      { label: "Exam fee", "value": "₹450 plus the processing charge. Card or net banking. No demand draft." },
      { label: "2027–28 batch", "value": "Boys: 51st batch at SPI. Girls: 5th batch at GSPI." },
    ],
    blocks: [
      {
        title: "The paper",
        body: [
          "Mathematics is 75 questions and 300 marks. The General Ability Test is 75 questions and 300 marks. The 2027 notice bases the paper mainly on class 9 and 10.",
          "English covers reading, tenses, articles, prepositions, voice, vocabulary, spelling, sentence correction, and idioms. General knowledge covers India and the world, science, awards, national institutions, and a basic picture of the defence services. Reasoning covers series, direction, coding, order, and analogy.",
          "The institute’s eligibility pages have asked for English, mathematics, and science, and for at least 60 percent in class 9 and class 10. The 2027 advertisement did not print that percentage again. The current advertisement is the rule.",
        ],
      },
      {
        title: "After the written exam",
        body: [
          "The 2026 brochure’s later dates are estimates for 2027, not a fresh notice: result in the third week of April, interview and medical in April and May, final list in the second week of May, training from the first week of June. The 2027 notice did not fix those dates.",
          "The interview is SPI’s own interview, not the SSB. A student should be able to answer, in English, who they are, why they want SPI, a strength, something about their place, and a recent news item. The medical panel follows current UPSC NDA standards. The 2027 advertisement did not print a chest measurement.",
          "The 2026 brochure selected 60 boys and 30 girls. The 2027 seat count, reservation, and cut-off were not confirmed on 8 December 2026. Centres that year included Nagpur, Amravati, Nashik, Pune, Mumbai, Kolhapur, Latur, and Chhatrapati Sambhajinagar. The 2027 centre is printed on the hall ticket.",
        ],
      },
      {
        title: "Training and fees at the institute",
        body: [
          "Two years of science, NDA study, regular tests, physical training, games, drill, and SSB-style tasks. Boys apply at spicsn.com. Girls apply at girlspinashik.spicsn.com.",
          "The institute’s own pages have listed residence at ₹5,000 a month, six months in advance (₹30,000), and a deposit of ₹3,000, or ₹1,500 for SC and ST. Those figures are not a promise of the 2027–28 fee sheet. A withdrawal after joining may not return the fee. BMDA’s own fee is discussed on the phone. It is not printed here.",
          "The path after SPI is still the UPSC NDA exam, then the SSB and the medical. Finishing SPI does not give a seat at NDA and does not give a job.",
        ],
      },
    ],
  },
  {
    id: "nda",
    name: "NDA / Naval Academy",
    place: "National Defence Academy, Khadakwasla, Pune. Naval Academy at Ezhimala, Kerala",
    summary:
      "One UPSC written exam, then the SSB, for officer training in the Army, the Navy, and the Air Force after class 12. The Naval Academy uses the same paper. There is no separate NDA–NA fee and no second paper.",
    facts: [
      { label: "Who can join", "value": "Unmarried men and women. For NDA-I 2027, born from 1 July 2008 to 1 July 2011, both days included. Nationality as in the UPSC notice." },
      { label: "Education", "value": "Army: class 12 in any stream. Navy, Air Force, and the Naval Academy: class 12 with physics, chemistry, and mathematics. A student sitting class 12 may apply. A class 11 student may not." },
      { label: "NDA-I 2027", "value": "Apply from 2 December 2026 to 22 December 2026, 6 pm. Written exam 11 April 2027." },
      { label: "NDA-II 2027", "value": "Apply from 12 May 2027 to 1 June 2027. Written exam 19 September 2027. Dates are the UPSC calendar." },
      { label: "Exam fee", "value": "₹100. Women, SC, ST, and eligible wards of JCO, NCO, and OR are exempt as the notice states." },
      { label: "Written paper", "value": "Mathematics 300 marks in 2½ hours. General Ability Test 600 marks in 2½ hours. Written total 900. SSB is another 900. Grand total 1,800." },
    ],
    blocks: [
      {
        title: "The paper",
        body: [
          "Objective questions on an OMR sheet. A wrong answer costs one third of that question’s marks. Mathematics and the general-knowledge part of the GAT are in Hindi and English. The English section is in English. There is no Marathi paper.",
          "Mathematics covers algebra, matrices and determinants, trigonometry, analytical geometry, differential and integral calculus, differential equations, vectors, and statistics and probability.",
          "GAT English is 200 marks: grammar, vocabulary, and comprehension. General knowledge is 400 marks: physics, chemistry, general science, history, the freedom movement, geography, and current affairs.",
        ],
      },
      {
        title: "SSB, medical, and training",
        body: [
          "Stage I is the Officer Intelligence Rating and the Picture Perception and Description Test. Stage II is the psychological tests, the group tasks, the interview, and the conference, over about five days. The medical board checks eyesight, hearing, and the standard for that service. Flying may add CPSS.",
          "NDA-I 2027 listed 394 provisional places: Army 208, Navy 42, Air Force 120, Naval Academy 24. The Navy wing’s 42 are 37 men and 5 women. The Naval Academy’s 24 are 21 men and 3 women. These counts can change.",
          "Navy wing cadets train at NDA and then at the Naval Academy. The 10+2 Naval Academy entry is about a four-year B.Tech at Ezhimala. Both need class 12 with physics, chemistry, and mathematics. Apply at upsconline.nic.in. After the last submit, the form cannot be changed.",
          "About three years of joint training at NDA, then the service academy. A commission follows the service rules. Clearing the form is not a job. The Merchant Navy is a different, commercial path. The Indian Navy also publishes a separate 10+2 B.Tech entry, based on JEE Main, at joinindiannavy.gov.in. That entry is not this UPSC exam.",
        ],
      },
    ],
  },
  {
    id: "cme",
    name: "CME / Army TES",
    place: "College of Military Engineering, Pune, through the Army’s 10+2 Technical Entry Scheme",
    summary:
      "CME is the Army’s military-engineering college. There is no separate CME entrance after class 12. The path is Army TES. The Army then allots training at CME, MCTE, or MCEME under its own rules.",
    facts: [
      { label: "TES-57", "value": "Applications ran from 14 October to 12 November 2026 and are closed. It asked for JEE Main 2026. SSB was expected in February or March 2027. Course start was listed as July 2027." },
      { label: "Who could apply", "value": "Unmarried men, about 16½ to 19½ years. For TES-57, born from 1 January 2008 to 1 January 2011. Class 12 with physics, chemistry, and mathematics, at least 60 percent, and JEE Main sat in the relevant year." },
      { label: "TES fee", "value": "Usually none. JEE Main has its own fee." },
      { label: "TES-58", "value": "A new notice is expected in 2027. No date was published on 8 December 2026." },
    ],
    blocks: [
      {
        title: "How selection works",
        body: [
          "A JEE Main score does not by itself select anyone. The Army shortlists, then the SSB, the medical, and the merit list. Training is about four years and leads, on the Army’s terms, to an engineering degree and a Permanent Commission.",
          "TES-57 dates come from a secondary report. The original Army notice should be checked before anyone relies on them. The next step for a class 12 student is JEE Main 2027 and the next TES notice, at joinindianarmy.nic.in.",
        ],
      },
      {
        title: "JEE Main 2027",
        body: [
          "TES uses Paper 1, the B.E. / B.Tech paper. Session 1 applications closed in November 2026, with the exam on 20–24 and 28 January 2027. Session 2 applications run from 5 January to 3 February 2027, with a late window of 4–7 February, and the exam on 2–7 April 2027.",
          "Paper 1 is a computer test of three hours in physics, chemistry, and mathematics. The usual shape is 75 questions and 300 marks: 20 multiple choice and 5 numerical per subject, +4 for a right answer, −1 for a wrong one, and 0 if left blank. The 2027 information bulletin is the final rule. The paper is offered in scheduled languages, including Marathi.",
          "A student sitting class 12 in 2027, or one who passed in the two years the rules allow, may sit JEE. The TES age limit is separate. For one paper in India the general men’s fee has been ₹1,000, with a late fee of ₹500. Other categories differ. If a student sits both sessions, the better NTA score is the one that counts. TES still needs its own Army application.",
        ],
      },
    ],
  },
  {
    id: "afmc",
    name: "AFMC",
    place: "Armed Forces Medical College, Pune",
    summary:
      "MBBS at AFMC starts with NEET-UG. After NEET, a candidate registers on the Medical Counselling Committee site, chooses AFMC, and may be called to Pune for screening, interview, and the medical.",
    facts: [
      { label: "NEET 2027", "value": "NTA’s plan was an application in February or March 2027 and the exam in May 2027. The final notice was still waited on 8 December 2026." },
      { label: "Who can join", "value": "Indian nationality, and the other conditions in the notice. Unmarried. At least 17 on 31 December of the year of admission. First attempt at class 12, with English, physics, chemistry, and biology. PCB together at least 60 percent. Mathematics passed at class 10." },
      { label: "NEET paper", "value": "The 2026 shape, until the 2027 bulletin says otherwise: Physics 45 questions and 180 marks, Chemistry 45 and 180, Biology 90 and 360. Three hours, +4 / −1 / 0. Thirteen languages, including Marathi." },
      { label: "Seats", "value": "The last AFMC note spoke of 145 Indian seats and 5 government-sponsored foreign students. The 2027 number was not out. Men and women are counted separately." },
    ],
    blocks: [
      {
        title: "AFMC’s own screening",
        body: [
          "AFMC’s bar is stricter than NEET’s general qualifying rule. A shortlisted candidate is called to Pune. Screening includes a test of English, comprehension, and logic (ToELR), a psychological assessment, an interview, document checks, and the service medical. The year’s brochure sets the marks and the cut-off.",
          "The course is about 4½ years plus a one-year internship. Service in the Armed Forces Medical Services is bound by an agreement, and a parent signs. The bond amount, the type of service, and the length belong in the 2027 brochure. This is not an ordinary civilian MBBS seat.",
          "NEET’s usual qualifying percentile has been the 50th for unreserved and EWS, and the 40th for SC, ST, and OBC, with a separate rule for persons with disability. AFMC’s shortlist cut-off is higher and changes by year. Fees for NEET 2027 and for AFMC screening had not been published.",
        ],
      },
    ],
  },
  {
    id: "icar",
    name: "ICAR",
    place: "Indian Council of Agricultural Research, through CUET-UG",
    summary:
      "ICAR’s all-India seats use the CUET-UG score. The degrees include B.Sc. (Hons.) in agriculture, horticulture, forestry, fisheries, and community science, and B.Tech. in agricultural engineering, food technology, and biotechnology.",
    facts: [
      { label: "Who can join", "value": "Class 12 with at least three main subjects from physics, chemistry, mathematics, biology, and agriculture, as that course requires. In 2026 the aggregate was 50 percent for general, OBC-NCL, EWS, and UPS, and 40 percent for SC, ST, the third gender, and persons with disability." },
      { label: "2027 window", "value": "NTA’s plan was an application in February or March and the exam in May or June. The final notice, and the ICAR counselling dates, were still waited." },
      { label: "2026 paper", "value": "Each subject was 50 questions in 60 minutes, marked +5 / −1 / 0. The 2027 bulletin can change this." },
    ],
    blocks: [
      {
        title: "How to apply",
        body: [
          "Apply at cuet.nta.nic.in and choose the domain subjects the course needs. A wrong subject can shut a student out of ICAR counselling. After the result, ICAR counselling is a separate registration at icar.org.in, following the instructions on icarexam.net. Fees, cut-offs, and colleges change by university and category.",
          "Maharashtra’s own agriculture seats are a different door, through MHT-CET and the state admission. They are not this ICAR all-India quota.",
        ],
      },
    ],
  },
  {
    id: "nest",
    name: "NEST / NISER",
    place: "NISER, Jatni, Odisha, and UM-DAE CEBS, Mumbai",
    summary:
      "NEST is the single exam for the five-year integrated M.Sc. at NISER and at UM-DAE CEBS. There is no separate NISER entrance. The subjects are physics, chemistry, mathematics, and biology.",
    facts: [
      { label: "2027 dates", "value": "Not final on 8 December 2026. The working estimate was an application from January to April and the exam in June. Counselling follows on its own notice." },
      { label: "Who could sit in 2026", "value": "Class 12 in the science stream, including students who passed in 2024 or 2025 or were sitting in 2026. The passing-year rule for 2027 must be read in that year’s brochure. General, OBC, and EWS needed at least 60 percent. SC and ST needed 55 percent. The 2026 brochure set no maximum age." },
      { label: "The paper", "value": "Computer-based, three hours, four sections of 60 marks. The best three sections count, with a section minimum, out of 180. Usually 20 questions a section, marked +3 / −1 / 0. Hindi and English. The 2027 paper can change." },
      { label: "2026 fee", "value": "₹700 for women and for eligible SC, ST, and persons with disability. Other candidates pay the fee in that year’s brochure. The 2027 fee was not published." },
    ],
    blocks: [
      {
        title: "NISER after the exam",
        body: [
          "Apply at nestexam.in. NISER then runs its own counselling from the NEST rank. A rank alone does not allot a seat. In 2026 NISER listed 200 regular seats and 2 extra seats for eligible students from Jammu and Kashmir and Ladakh. The 2027 count was not published.",
          "Study is the class 11 and 12 NCERT course in the four sciences. Eligible integrated M.Sc. students may be considered for the DAE DISHA scholarship of ₹60,000 a year. The terms, and whether it continues, have to be checked. The 2027 seats were not announced with that figure.",
        ],
      },
    ],
  },
  {
    id: "imu",
    name: "Merchant Navy",
    place: "Indian Maritime University, through IMU-CET",
    summary:
      "IMU-CET is the door to marine engineering, nautical science, the diploma in nautical science, and naval architecture. This is the commercial Merchant Navy. It is not the Indian Navy, and it is not the Naval Academy exam.",
    facts: [
      { label: "Courses", "value": "B.Tech. Marine Engineering, 4 years, engine. B.Sc. Nautical Science, 3 years, deck. DNS, 1 year of pre-sea training, then sea time. B.Tech. Naval Architecture and Ocean Engineering, 4 years." },
      { label: "Who can join", "value": "For the usual sea-going degree, class 12 with physics, chemistry, and mathematics, at least 60 percent on average, and English at least 50 percent in class 10 or 12. Category relaxations apply. The 2027 prospectus is the rule." },
      { label: "Medical", "value": "A doctor approved by the Directorate General of Shipping. Eyesight rules differ for deck and engine. Check them before paying a fee." },
      { label: "2027 dates", "value": "Not final. The estimate was an application from February to April and the exam in May. In 2026 the CET was on 24 May and counselling was in June." },
      { label: "2026 paper", "value": "200 objective questions, about 3 hours: English, general aptitude, physics, chemistry, and mathematics. A wrong answer cost 0.25. The 2027 method and fee were not final." },
    ],
    blocks: [
      {
        title: "After the CET",
        body: [
          "Register at imu.edu.in. Campus counselling is a separate registration. An affiliated institute, especially for DNS, may also require a sponsorship. Ask for the DG Shipping approval, the IMU affiliation, the full fee, the refund rule, and the sponsorship in writing. Do not treat a foreign job or a salary as promised.",
          "Deck moves from trainee to officer through sea service and competency exams. The engine side does the same through marine-engineering certificates. Time at sea is long. The syllabus is class 12 mathematics, physics, and chemistry, plus English grammar and comprehension, and numerical and logical aptitude.",
        ],
      },
    ],
  },
];

export function examHrefForCourse(name: string): string {
  const label = name.toLowerCase();
  if (label.includes("spi")) return "/exams#spi";
  if (label.includes("nda") || label.includes("naval")) return "/exams#nda";
  if (label.includes("cme") || label.includes("tes")) return "/exams#cme";
  if (label.includes("afmc") || label.includes("neet")) return "/exams#afmc";
  if (label.includes("icar") || label.includes("cuet")) return "/exams#icar";
  if (label.includes("nest") || label.includes("niser")) return "/exams#nest";
  if (label.includes("merchant") || label.includes("imu")) return "/exams#imu";
  return "/exams";
}

export function examIconForId(id: string): string {
  switch (id) {
    case "spi":
      return "/images/courses/spi.png";
    case "nda":
      return "/images/courses/nda.png";
    case "cme":
      return "/images/courses/cme.png";
    case "afmc":
      return "/images/courses/afmc.png";
    case "icar":
      return "/images/courses/icar.png";
    case "nest":
      return "/images/courses/nest.png";
    case "imu":
      return "/images/courses/merchant-navy-gold.png";
    default:
      return "/images/courses/nda.png";
  }
}

export function examIconForCourse(name: string): string {
  const label = name.toLowerCase();
  if (label.includes("spi")) return "/images/courses/spi.png";
  if (label.includes("nda-na") || label.includes("naval")) return "/images/courses/nda-na.png";
  if (label.includes("nda")) return "/images/courses/nda.png";
  if (label.includes("cme") || label.includes("tes")) return "/images/courses/cme.png";
  if (label.includes("afmc") || label.includes("neet")) return "/images/courses/afmc.png";
  if (label.includes("icar")) return "/images/courses/icar.png";
  if (label.includes("niser")) return "/images/courses/niser.png";
  if (label.includes("nest")) return "/images/courses/nest.png";
  if (label.includes("merchant")) return "/images/courses/merchant-navy-gold.png";
  if (label.includes("imu")) return "/images/courses/imu.png";
  return "/images/courses/nda.png";
}

export const coursePathways = [
  { code: "NDA", label: "National Defence Academy", href: "/exams#nda", icon: "/images/courses/nda.png" },
  { code: "NDA-NA", label: "Naval Academy (10+2)", href: "/exams#nda", icon: "/images/courses/nda-na.png" },
  { code: "SPI / GSPI", label: "Services Preparatory Inst.", href: "/exams#spi", icon: "/images/courses/spi.png" },
  { code: "CME / TES", label: "Army Technical Entry", href: "/exams#cme", icon: "/images/courses/cme.png" },
  { code: "AFMC", label: "Armed Forces Medical", href: "/exams#afmc", icon: "/images/courses/afmc.png" },
  { code: "IMU-CET", label: "Indian Maritime Univ.", href: "/exams#imu", icon: "/images/courses/imu.png" },
  { code: "Merchant Navy", label: "Deck & Marine Engg.", href: "/exams#imu", icon: "/images/courses/merchant-navy-gold.png" },
  { code: "ICAR", label: "Agricultural Research", href: "/exams#icar", icon: "/images/courses/icar.png" },
  { code: "NEST", label: "National Entrance Screen", href: "/exams#nest", icon: "/images/courses/nest.png" },
  { code: "NISER", label: "Science Ed. & Research", href: "/exams#nest", icon: "/images/courses/niser.png" },
] as const;
