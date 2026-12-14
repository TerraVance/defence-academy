export type ProofFact = { label: string; value: string };

export const guideProfile = {
  heroTitle: "One preparation. A lifetime of command.",
  heroSubtitle:
    "After class 10, SPI and GSPI. After class 12, NDA, the Naval Academy, and the Merchant Navy.",
  about: [
    "Bwales Maritime & Defence Academy prepares students in Chhatrapati Sambhajinagar for a life in uniform. After class 10 the paths are SPI and GSPI. After class 12 they are NDA, the Naval Academy, the College of Military Engineering, AFMC, ICAR, NEST, and the Merchant Navy.",
    "Staff check the class, the date of birth, and the subjects, then help the student and the parents finish the form before the deadline. BMDA is a training and counselling academy. It is not the exam authority, and a place is not guaranteed.",
    "The academy’s admissions pamphlet names what preparation here includes: experienced faculty, regular test series, physical fitness and SSB preparation, hostel and accommodation, and career guidance.",
    "The campus is Plot no. 168, Deep Nagar, Satara Parisar, Rajlaxmi Residency, Chhatrapati Sambhajinagar 431010. Admissions: +91 87666 43012. These notes follow that pamphlet and the guides checked on 8 December 2026.",
  ].join("\n\n"),
  phone: "",
  email: "",
  city: "Chhatrapati Sambhajinagar",
  proofFacts: [
    { value: "20 Feb 2027", label: "SPI form closes" },
    { value: "4 Apr 2027", label: "SPI written exam" },
    { value: "11 Apr 2027", label: "NDA-I written exam" },
  ],
};

export const guideCourses = [
  {
    id: "00000000-0000-4000-8000-000000000001",
    name: "SPI / GSPI",
    eligibility: "After class 10",
    duration: "4 April 2027",
    nextBatch: "20 February 2027",
    feeText: "₹450 + processing",
    outline:
      "Two years at the institute: science, physical training, and preparation for the NDA written exam and the SSB. Boys at Chhatrapati Sambhajinagar. Girls at Nashik.",
    sortOrder: 1,
  },
  {
    id: "00000000-0000-4000-8000-000000000002",
    name: "NDA / Naval Academy",
    eligibility: "After class 12",
    duration: "11 April 2027",
    nextBatch: "22 December 2026, 6 pm",
    feeText: "₹100",
    outline:
      "NDA-I 2027. Mathematics 300 marks and the General Ability Test 600 marks, then the SSB. Army and Navy need class 12. Air Force and the Naval Academy need physics, chemistry, and mathematics.",
    sortOrder: 2,
  },
  {
    id: "00000000-0000-4000-8000-000000000003",
    name: "Merchant Navy",
    eligibility: "After class 12, PCM",
    duration: "May 2027, estimate",
    nextBatch: "Feb–Apr 2027, estimate",
    feeText: "On the IMU notice",
    outline:
      "IMU-CET. Marine engineering, nautical science, or naval architecture. Class 12 with physics, chemistry, and mathematics, at least 60 percent.",
    sortOrder: 3,
  },
];

export const guideFaqs = [
  {
    id: "00000000-0000-4000-8000-000000000101",
    question: "Who can join?",
    answer:
      "After class 10, SPI and GSPI. After class 12, NDA, the Naval Academy, and the Merchant Navy. The subject stream decides which of the class-12 paths fit.",
  },
  {
    id: "00000000-0000-4000-8000-000000000102",
    question: "What does the fee cover?",
    answer:
      "The amount on each card is the exam’s own application fee. The academy’s fee is discussed when we call. It is not printed here.",
  },
  {
    id: "00000000-0000-4000-8000-000000000103",
    question: "Does this guarantee a seat?",
    answer: "No. BMDA helps with the form. The hall ticket and the result come from the exam authority.",
  },
  {
    id: "00000000-0000-4000-8000-000000000104",
    question: "Where are you?",
    answer: "Chhatrapati Sambhajinagar, Maharashtra.",
  },
  {
    id: "00000000-0000-4000-8000-000000000105",
    question: "When will someone call?",
    answer: "The next working day.",
  },
];
