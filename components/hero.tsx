import Image from "next/image";
import Link from "next/link";
import { HeroSlider } from "@/components/hero-slider";
import type { ProofFact } from "@/drizzle/schema";
import { campus } from "@/lib/facilities";

export function Hero({
  title,
  subtitle,
  facts,
  phone,
}: {
  title: string;
  subtitle: string;
  facts: ProofFact[];
  phone?: string;
}) {
  const displayPhone = phone?.trim() || campus.phone;
  const tel = displayPhone.replace(/[^\d+]/g, "");

  return (
    <section className="relative overflow-hidden border-b-[3px] border-b-gold bg-navy-deep text-white">
      <div
        aria-hidden
        className="bg-command-grid pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-blue/25 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-4 right-6 hidden opacity-15 min-[960px]:block"
      >
        <Image
          src="/images/archive/fighter-jet-cutout.png"
          alt=""
          width={220}
          height={85}
          className="h-auto w-48"
        />
      </div>

      <div className="relative z-10 mx-auto w-[min(1140px,calc(100%-32px))] py-10 min-[720px]:w-[min(1140px,calc(100%-48px))] min-[900px]:py-14">
        <div className="grid items-center gap-8 min-[900px]:grid-cols-[1.02fr_1.18fr] min-[900px]:gap-10">
          <div>
            <div className="inline-flex items-center gap-2 border border-gold/40 bg-navy/80 px-3 py-1 text-xs font-bold tracking-[0.14em] text-gold uppercase">
              <span aria-hidden className="inline-block h-1.5 w-1.5 bg-gold" />
              Army · Navy · Air Force · Merchant Navy
            </div>

            {title ? (
              <h1 className="font-display mt-4 text-[46px] leading-[0.95] font-extrabold tracking-[0.01em] text-white uppercase min-[600px]:text-[56px] min-[960px]:text-[66px]">
                {title}
              </h1>
            ) : null}

            <div aria-hidden className="mt-4 h-1 w-20 bg-gold" />

            {subtitle ? (
              <p className="mt-4 max-w-[46ch] text-[18px] leading-relaxed text-[#D7E4F8]">
                {subtitle}
              </p>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                className="inline-flex items-center gap-2 bg-surface px-5 py-3 text-[16px] font-bold text-navy no-underline transition-colors hover:bg-gold"
                href="/exams"
              >
                Explore 2027 Exams
              </Link>
              {tel ? (
                <a
                  className="inline-flex items-center gap-2 border border-white/30 bg-white/10 px-4 py-3 text-[16px] font-bold text-white no-underline transition-colors hover:border-gold hover:text-gold"
                  href={`tel:${tel}`}
                >
                  Call {displayPhone}
                </a>
              ) : null}
            </div>

            {facts.length > 0 ? (
              <div className="mt-8 grid gap-3 min-[540px]:grid-cols-3">
                {facts.map((fact) => (
                  <div
                    key={`${fact.value}-${fact.label}`}
                    className="border border-white/15 border-t-2 border-t-gold bg-white/[0.06] px-3.5 py-3"
                  >
                    <strong className="font-display block text-[26px] leading-none font-bold tracking-wide text-white">
                      {fact.value}
                    </strong>
                    <span className="mt-1.5 block text-[13px] font-semibold text-[#B9CCE8]">
                      {fact.label}
                    </span>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div className="relative">
            <HeroSlider />
          </div>
        </div>
      </div>
    </section>
  );
}
