import type { Metadata } from "next";
import Image from "next/image";
import { examChecked, examIconForId, exams } from "@/lib/exams";

export const metadata: Metadata = {
  title: "Know about the exams — Bwales Maritime & Defence Academy",
  description: "SPI, NDA, the Naval Academy, CME, AFMC, ICAR, NEST, and the Merchant Navy. Dates, fees, and papers checked on 8 December 2026.",
};

export default function ExamsPage() {
  return (
    <main id="top">
      <section className="border-b-[3px] border-b-gold bg-navy-deep py-10 text-white">
        <div className="mx-auto w-[min(1140px,calc(100%-32px))] min-[720px]:w-[min(1140px,calc(100%-48px))]">
          <p className="text-xs font-bold tracking-[0.14em] text-gold uppercase">2027 Officer &amp; Entrance Guide</p>
          <h1 className="font-display mt-2 max-w-[18ch] text-[44px] leading-[0.95] font-extrabold uppercase min-[720px]:text-[56px]">
            Know About the Exams
          </h1>
          <p className="mt-4 max-w-[65ch] text-[#D7E4F8]">
            These notes were checked on {examChecked}. They are BMDA’s reading of the notices, not a government announcement, and a place is not guaranteed. Where a 2027 date was still waited, that is stated in the section.
          </p>
          <nav className="mt-6 flex flex-wrap gap-2" aria-label="Exams on this page">
            {exams.map((exam) => (
              <a
                key={exam.id}
                className="inline-flex items-center gap-2 border border-white/25 bg-navy px-3.5 py-2 text-[14px] font-bold text-white no-underline transition-colors hover:border-gold hover:text-gold"
                href={`#${exam.id}`}
              >
                <Image src={examIconForId(exam.id)} alt="" width={20} height={20} className="h-5 w-5 object-contain" />
                {exam.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto w-[min(1140px,calc(100%-32px))] py-6 min-[720px]:w-[min(1140px,calc(100%-48px))]">
        {exams.map((exam) => (
          <article key={exam.id} id={exam.id} className="my-6 scroll-mt-24 border border-line bg-surface">
            <div className="flex items-center gap-4 border-b-2 border-b-gold bg-navy px-6 py-4 text-white">
              <Image
                src={examIconForId(exam.id)}
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 shrink-0 object-contain"
              />
              <div>
                <h2 className="font-display text-[32px] leading-none font-bold uppercase">{exam.name}</h2>
                <p className="mt-1 text-sm text-[#BFD0EC]">{exam.place}</p>
              </div>
            </div>

            <div className="p-6">
              <p className="max-w-[65ch] text-[17px] text-navy">{exam.summary}</p>
              <dl className="mt-5 grid gap-3 min-[720px]:grid-cols-2">
                {exam.facts.map((fact) => (
                  <div key={fact.label} className="border border-line bg-page p-3.5">
                    <dt className="text-xs font-bold tracking-[0.1em] text-blue uppercase">{fact.label}</dt>
                    <dd className="mt-1 text-[16px] text-navy">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              {exam.blocks.map((block) => (
                <div key={block.title} className="mt-6 max-w-[65ch] border-t border-line pt-4">
                  <h3 className="font-display text-[24px] font-bold text-navy uppercase">{block.title}</h3>
                  {block.body.map((paragraph) => (
                    <p key={paragraph} className="mt-2 text-soft">
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
