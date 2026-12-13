import type { Metadata } from "next";
import { campus, facilities } from "@/lib/facilities";

export const metadata: Metadata = {
  title: "Facilities — Bwales Maritime & Defence Academy",
  description: "Hostel, physical training, tests, faculty, and career guidance at BMDA, Satara Parisar, Chhatrapati Sambhajinagar.",
};

export default function FacilitiesPage() {
  return (
    <main id="top" className="py-8">
      <p className="mb-2 text-[13px] font-semibold tracking-[0.12em] text-blue uppercase">Facilities</p>
      <h1 className="max-w-[16ch] text-[40px] leading-none font-bold">What the academy provides</h1>
      <p className="mt-4 max-w-[65ch]">
        These are the facilities named on BMDA’s own admissions pamphlet. A line is here only when that pamphlet states it.
      </p>
      <div className="mt-6 grid gap-4 min-[720px]:grid-cols-2">
        {facilities.map((item) => (
          <article key={item.name} className="border border-line border-t-[3px] border-t-navy bg-surface p-5">
            <h2 className="text-[26px] leading-tight font-bold">{item.name}</h2>
            <p className="mt-2">{item.detail}</p>
          </article>
        ))}
      </div>
      <section className="mt-8 max-w-[65ch] border-t border-line pt-6">
        <h2 className="text-[26px] font-bold">Campus</h2>
        <p className="mt-3">
          {campus.lines[0]}
          <br />
          {campus.lines[1]}
        </p>
        <p className="mt-3">
          <a className="font-semibold no-underline" href={`tel:${campus.tel}`}>
            {campus.phone}
          </a>
        </p>
        <p className="mt-2 text-soft">The number is the one printed on the admissions pamphlet.</p>
      </section>
    </main>
  );
}
