import Image from "next/image";
import Link from "next/link";
import { campus, facilities } from "@/lib/facilities";

export function AcademySection({ about }: { about: string }) {
  const paragraphs = about
    .split(/\n\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  if (paragraphs.length === 0) return null;

  return (
    <section id="academy" className="scroll-mt-24 bg-page py-12">
      <div className="mx-auto w-[min(1140px,calc(100%-32px))] min-[720px]:w-[min(1140px,calc(100%-48px))]">
        <div className="grid gap-10 min-[920px]:grid-cols-[1fr_1.05fr]">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-blue uppercase">The Academy</p>
            <h2 className="font-display mt-1 text-[34px] leading-none font-bold text-navy uppercase min-[720px]:text-[42px]">
              Discipline, Academics &amp; SSB Readiness Under One Roof
            </h2>

            <div className="mt-5 max-w-[65ch] space-y-4 text-navy">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 border border-line border-t-[3px] border-t-navy bg-surface">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/archive/campus-building.png"
                  alt="BMDA campus building at Deep Nagar, Satara Parisar, Chhatrapati Sambhajinagar"
                  fill
                  sizes="(min-width: 920px) 46vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 p-4">
                <div>
                  <p className="text-xs font-bold tracking-[0.1em] text-blue uppercase">Campus Address</p>
                  <p className="mt-1 text-[15px] font-semibold text-navy">
                    {campus.lines[0]} {campus.lines[1]}
                  </p>
                </div>
                <a
                  href={`tel:${campus.tel}`}
                  className="border border-navy bg-navy px-4 py-2 text-[14px] font-bold text-white no-underline transition-colors hover:bg-blue"
                >
                  {campus.phone}
                </a>
              </div>
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-xs font-bold tracking-[0.14em] text-blue uppercase">Training Standards</p>
                <h3 className="font-display mt-1 text-[28px] leading-none font-bold text-navy uppercase">
                  Why Students Choose BMDA
                </h3>
              </div>
              <Link className="btn-link text-[15px]" href="/facilities">
                All facilities
              </Link>
            </div>

            <div className="mt-5 grid gap-3">
              {facilities.map((item) => (
                <article
                  key={item.name}
                  className="flex items-start gap-4 border border-line bg-surface p-4 transition-colors hover:border-navy"
                >
                  <Image
                    src={item.icon}
                    alt=""
                    width={96}
                    height={60}
                    className="h-14 w-22 shrink-0 object-contain"
                  />
                  <div>
                    <h4 className="font-display text-[21px] leading-tight font-bold text-navy">{item.name}</h4>
                    <p className="mt-1 text-[15px] text-soft">{item.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
