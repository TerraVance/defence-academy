import Image from "next/image";
import Link from "next/link";
import { coursePathways } from "@/lib/exams";

export function PathwaysStrip() {
  return (
    <section aria-label="Defence and maritime career pathways" className="border-b border-line bg-surface py-8">
      <div className="mx-auto w-[min(1140px,calc(100%-32px))] min-[720px]:w-[min(1140px,calc(100%-48px))]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-blue uppercase">10 Officer &amp; National Entry Paths</p>
            <h2 className="font-display mt-1 text-[32px] leading-none font-bold text-navy uppercase">
              Every Path Into Uniform &amp; Service
            </h2>
          </div>
          <Link className="btn-link text-[15px]" href="/exams">
            View all 2027 exam details
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 min-[640px]:grid-cols-3 min-[960px]:grid-cols-5">
          {coursePathways.map((item) => (
            <Link
              key={item.code}
              href={item.href}
              className="group flex items-center gap-3 border border-line bg-page p-3 text-navy no-underline transition-colors hover:border-navy hover:bg-surface"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-navy p-2">
                <Image
                  src={item.icon}
                  alt=""
                  width={36}
                  height={36}
                  className="h-8 w-8 object-contain"
                />
              </span>
              <span className="min-w-0">
                <strong className="font-display block text-[19px] leading-none font-bold tracking-wide text-navy group-hover:text-blue">
                  {item.code}
                </strong>
                <span className="mt-0.5 block truncate text-[12px] font-semibold text-soft">
                  {item.label}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
