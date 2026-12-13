import type { Metadata } from "next";
import { examChecked, exams } from "@/lib/exams";

export const metadata: Metadata = {
  title: "Know about the exams — Bwales Maritime & Defence Academy",
  description: "SPI, NDA, the Naval Academy, CME, AFMC, ICAR, NEST, and the Merchant Navy. Dates, fees, and papers checked on 8 December 2026.",
};

export default function ExamsPage() {
  return (
    <main id="top" className="py-8">
      <p className="mb-2 text-[13px] font-semibold tracking-[0.12em] text-blue uppercase">Exams</p>
      <h1 className="max-w-[18ch] text-[40px] leading-none font-bold">Know about the exams</h1>
      <p className="mt-4 max-w-[65ch]">
        These notes were checked on {examChecked}. They are BMDA’s reading of the notices, not a government announcement, and a place is not guaranteed. Where a 2027 date was still waited, that is said in the section.
      </p>
      <nav className="mt-6 flex flex-wrap gap-x-5 gap-y-2" aria-label="Exams on this page">
        {exams.map((exam) => (
          <a key={exam.id} className="btn-link" href={`#${exam.id}`}>
            {exam.name}
          </a>
        ))}
      </nav>
      {exams.map((exam) => (
        <article key={exam.id} id={exam.id} className="scroll-mt-28 border-t border-line py-8">
          <h2 className="text-[32px] leading-none font-bold">{exam.name}</h2>
          <p className="mt-2 text-soft">{exam.place}</p>
          <p className="mt-4 max-w-[65ch]">{exam.summary}</p>
          <dl className="mt-5 grid gap-4 min-[720px]:grid-cols-2">
            {exam.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs font-semibold tracking-[0.08em] text-blue uppercase">{fact.label}</dt>
                <dd className="mt-1">{fact.value}</dd>
              </div>
            ))}
          </dl>
          {exam.blocks.map((block) => (
            <div key={block.title} className="mt-6 max-w-[65ch]">
              <h3 className="text-[22px] font-bold">{block.title}</h3>
              {block.body.map((paragraph) => (
                <p key={paragraph} className="mt-2">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </article>
      ))}
    </main>
  );
}
