import Image from "next/image";
import Link from "next/link";
import { campus } from "@/lib/facilities";

export function SiteFooter({ phone, email, city }: { phone: string; email: string; city: string }) {
  const displayPhone = phone.trim() || campus.phone;
  const tel = displayPhone.replace(/[^\d+]/g, "");
  const displayCity = city.trim() || "Chhatrapati Sambhajinagar, Maharashtra";

  return (
    <footer className="border-t-[3px] border-t-gold bg-navy-deep text-white">
      <div className="mx-auto w-[min(1140px,calc(100%-32px))] py-12 min-[720px]:w-[min(1140px,calc(100%-48px))]">
        <div className="grid gap-8 min-[800px]:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/images/bmda-logo-badge.png"
                alt="BMDA Crest"
                width={56}
                height={56}
                className="h-14 w-14 shrink-0"
              />
              <div>
                <p className="font-display text-2xl leading-none font-bold tracking-wide uppercase">
                  Bwales Maritime &amp; Defence Academy
                </p>
                <p className="mt-1 text-sm font-semibold tracking-wider text-gold uppercase">
                  A Gateway of NDA, NA &amp; Merchant Navy
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-[44ch] text-sm text-[#BFD0EC]">
              Dedicated entrance counselling, academic preparation, and SSB-fitness readiness for students aiming at
              SPI, GSPI, NDA, Naval Academy, and Merchant Navy.
            </p>
          </div>

          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-gold uppercase">Campus &amp; Admissions</p>
            <address className="mt-3 text-sm not-italic leading-relaxed text-[#D8E4F8]">
              {campus.lines[0]}
              <br />
              {campus.lines[1]}
              <br />
              {displayCity}
            </address>
            <div className="mt-3 flex flex-col gap-1 text-sm">
              {tel ? (
                <a className="font-bold text-white no-underline hover:text-gold" href={`tel:${tel}`}>
                  {displayPhone}
                </a>
              ) : null}
              {email ? <span className="text-[#BFD0EC]">{email}</span> : null}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-gold uppercase">Explore</p>
            <nav className="mt-3 grid grid-cols-2 gap-y-2 text-sm" aria-label="Footer navigation">
              <Link className="text-[#D8E4F8] no-underline hover:text-gold" href="/exams">
                2027 Exams
              </Link>
              <Link className="text-[#D8E4F8] no-underline hover:text-gold" href="/facilities">
                Facilities
              </Link>
              <Link className="text-[#D8E4F8] no-underline hover:text-gold" href="/gallery">
                Photo Gallery
              </Link>
              <Link className="text-[#D8E4F8] no-underline hover:text-gold" href="/videos">
                Campus Videos
              </Link>
              <Link className="text-[#D8E4F8] no-underline hover:text-gold" href="/#academy">
                The Academy
              </Link>
              <Link className="text-[#D8E4F8] no-underline hover:text-gold" href="/#courses">
                Courses
              </Link>
            </nav>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs text-[#9BB2D6]">
          <p>
            BMDA is a private training and counselling academy, not an official government or UPSC/SPI exam authority.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              className="text-sm font-semibold text-[#D8E4F8] underline underline-offset-4 hover:text-gold"
              href="/privacy-policy"
            >
              Privacy Policy
            </Link>
            <span>Chhatrapati Sambhajinagar · Maharashtra</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
