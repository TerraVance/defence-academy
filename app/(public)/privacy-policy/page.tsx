import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Bwales Maritime & Defence Academy",
  description:
    "Privacy Policy for Bwales Maritime & Defence Academy (BMDA), Effective Date: 15 December 2026.",
};

type PolicySection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  afterBullets?: string[];
  contact?: {
    organization: string;
    address: string;
    phoneLabel: string;
    phoneHref: string;
  };
};

const policySections: PolicySection[] = [
  {
    id: "introduction",
    heading: "1. Introduction",
    paragraphs: [
      "Bwales Maritime & Defence Academy (BMDA) respects your privacy and is committed to protecting the personal information provided by prospective students and their parents or guardians.",
    ],
  },
  {
    id: "information-we-collect",
    heading: "2. Information We Collect",
    paragraphs: ["Through our Facebook and Instagram admission enquiry forms, we may collect:"],
    bullets: [
      "Parent or guardian's name",
      "Contact number",
      "City or location",
      "Student's current educational standard",
      "Course preferences",
      "Residential education preferences",
    ],
    afterBullets: ["Our enquiry forms are intended for parents, guardians and adult applicants."],
  },
  {
    id: "purpose-of-collecting-information",
    heading: "3. Purpose of Collecting Information",
    paragraphs: ["The information collected may be used for:"],
    bullets: [
      "Admission enquiries and counselling",
      "NDA and SPI course information",
      "Academic programme and fee-related information",
      "Campus visit coordination",
      "Career guidance",
      "Follow-up communication regarding admission enquiries",
    ],
  },
  {
    id: "communication",
    heading: "4. Communication",
    paragraphs: [
      "By submitting an admission enquiry form, you agree that our authorized admission team may contact you through phone calls or WhatsApp regarding your enquiry.",
      "You may request to stop further communication at any time.",
    ],
  },
  {
    id: "information-sharing",
    heading: "5. Information Sharing",
    paragraphs: [
      "Information may be accessed by authorized BMDA staff and authorized service providers assisting with admission enquiries, communication and campaign management.",
      "We do not sell personal information.",
    ],
  },
  {
    id: "data-security-and-retention",
    heading: "6. Data Security and Retention",
    paragraphs: [
      "BMDA takes reasonable measures to protect personal information against unauthorized access, misuse and disclosure.",
      "Information is retained only for as long as reasonably necessary for the stated purposes or applicable legal requirements.",
    ],
  },
  {
    id: "your-choices",
    heading: "7. Your Choices",
    paragraphs: [
      "You may contact BMDA to request access to, correction or deletion of your personal information, or to withdraw your consent for further communication, subject to applicable legal requirements.",
    ],
  },
  {
    id: "contact-information",
    heading: "8. Contact Information",
    contact: {
      organization: "Bwales Maritime & Defence Academy (BMDA)",
      address:
        "Gat No. 168, Deepnagar, Satara Parisar, Opposite Rajlaxmi Residency, Chhatrapati Sambhajinagar, Maharashtra – 431010.",
      phoneLabel: "+91 87666 43012",
      phoneHref: "tel:+918766643012",
    },
  },
  {
    id: "updates-to-this-policy",
    heading: "9. Updates to This Policy",
    paragraphs: [
      "This privacy policy may be updated from time to time to reflect changes in our services, data-handling practices or applicable requirements.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main id="top">
      <section className="border-b-[3px] border-b-gold bg-navy-deep py-10 text-white">
        <div className="mx-auto w-[min(1140px,calc(100%-32px))] min-[720px]:w-[min(1140px,calc(100%-48px))]">
          <p className="text-xs font-bold tracking-[0.14em] text-gold uppercase">
            Bwales Maritime &amp; Defence Academy (BMDA)
          </p>
          <h1 className="font-display mt-2 text-[44px] leading-[0.95] font-extrabold uppercase min-[720px]:text-[56px]">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-[65ch] text-[#D7E4F8]">Effective Date: 15 December 2026</p>
        </div>
      </section>

      <div className="mx-auto w-[min(1140px,calc(100%-32px))] py-10 min-[720px]:w-[min(1140px,calc(100%-48px))]">
        <article className="max-w-[820px] border border-line border-t-[3px] border-t-navy bg-surface p-6 min-[720px]:p-8">
          <div className="space-y-6">
            {policySections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className={index === 0 ? "scroll-mt-24" : "scroll-mt-24 border-t border-line pt-6"}
              >
                <h2 className="font-display text-[26px] leading-tight font-bold text-navy uppercase">
                  {section.heading}
                </h2>

                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-3 max-w-[65ch] text-navy">
                    {paragraph}
                  </p>
                ))}

                {section.bullets ? (
                  <ul className="mt-3 max-w-[65ch] list-disc space-y-1.5 pl-5 text-navy marker:text-blue">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}

                {section.afterBullets?.map((paragraph) => (
                  <p key={paragraph} className="mt-3 max-w-[65ch] text-navy">
                    {paragraph}
                  </p>
                ))}

                {section.contact ? (
                  <address className="mt-3 max-w-[65ch] space-y-2 not-italic text-navy">
                    <p className="font-semibold">{section.contact.organization}</p>
                    <p>{section.contact.address}</p>
                    <p>
                      Contact:{" "}
                      <a className="btn-link" href={section.contact.phoneHref}>
                        {section.contact.phoneLabel}
                      </a>
                    </p>
                  </address>
                ) : null}
              </section>
            ))}
          </div>
        </article>
      </div>
    </main>
  );
}
