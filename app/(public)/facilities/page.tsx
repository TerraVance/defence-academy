import type { Metadata } from "next";
import Image from "next/image";
import { campus, facilities } from "@/lib/facilities";

export const metadata: Metadata = {
  title: "Facilities — Bwales Maritime & Defence Academy",
  description: "Hostel, physical training, tests, faculty, and career guidance at BMDA, Satara Parisar, Chhatrapati Sambhajinagar.",
};

export default function FacilitiesPage() {
  return (
    <main id="top">
      <section className="border-b-[3px] border-b-gold bg-navy-deep py-10 text-white">
        <div className="mx-auto w-[min(1140px,calc(100%-32px))] min-[720px]:w-[min(1140px,calc(100%-48px))]">
          <p className="text-xs font-bold tracking-[0.14em] text-gold uppercase">Training &amp; Hostel</p>
          <h1 className="font-display mt-2 max-w-[18ch] text-[44px] leading-[0.95] font-extrabold uppercase min-[720px]:text-[56px]">
            What the Academy Provides
          </h1>
          <p className="mt-4 max-w-[65ch] text-[#D7E4F8]">
            These six pillars come directly from BMDA&apos;s admissions pamphlet — combining classroom preparation, regular testing, physical fitness, SSB mentoring, and residential hostel care.
          </p>
        </div>
      </section>

      <div className="mx-auto w-[min(1140px,calc(100%-32px))] py-10 min-[720px]:w-[min(1140px,calc(100%-48px))]">
        <div className="grid gap-4 min-[720px]:grid-cols-2">
          {facilities.map((item) => (
            <article key={item.name} className="flex items-start gap-4 border border-line border-t-[3px] border-t-navy bg-surface p-5">
              <Image
                src={item.icon}
                alt=""
                width={108}
                height={68}
                className="h-16 w-24 shrink-0 object-contain"
              />
              <div>
                <h2 className="font-display text-[26px] leading-tight font-bold text-navy">{item.name}</h2>
                <p className="mt-1.5 text-soft">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-10 grid items-center gap-6 border border-line border-t-[3px] border-t-navy bg-surface p-6 min-[800px]:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="text-xs font-bold tracking-[0.12em] text-blue uppercase">Campus Location</p>
            <h2 className="font-display mt-1 text-[32px] leading-none font-bold text-navy uppercase">
              Visit BMDA, Satara Parisar
            </h2>
            <p className="mt-3 text-navy">
              {campus.lines[0]}
              <br />
              {campus.lines[1]}
            </p>
            <p className="mt-4">
              <a
                className="inline-block border border-navy bg-navy px-5 py-2.5 font-bold text-white no-underline transition-colors hover:bg-blue"
                href={`tel:${campus.tel}`}
              >
                Call {campus.phone}
              </a>
            </p>
            <p className="mt-2 text-sm text-soft">Official admissions helpline printed on the BMDA pamphlet.</p>
          </div>
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-line">
            <Image
              src="/images/archive/campus-building.png"
              alt="Bwales Maritime and Defence Academy building"
              fill
              sizes="(min-width: 800px) 48vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
