import Image from "next/image";
import Link from "next/link";
import { EnquireButton } from "@/components/enquire-button";

const links = [
  ["/exams", "Exams"],
  ["/facilities", "Facilities"],
  ["/gallery", "Gallery"],
  ["/videos", "Videos"],
  ["/#academy", "About"],
  ["/#courses", "Courses"],
] as const;

function PageLinks({ className }: { className: string }) {
  return (
    <nav className={className} aria-label="Primary navigation">
      {links.map(([href, label]) => (
        <Link
          key={href}
          className="text-[15px] font-semibold text-navy/90 no-underline transition-colors hover:text-blue"
          href={href}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}

export function SiteHeader({ phone }: { phone: string }) {
  const tel = phone.replace(/[^\d+]/g, "");
  return (
    <>
      <header className="sticky top-0 z-30 border-t-[3px] border-t-navy border-b border-b-line bg-surface/98 backdrop-blur-sm">
        <div className="mx-auto flex min-h-[76px] w-[min(1140px,calc(100%-32px))] items-center gap-4 min-[720px]:w-[min(1140px,calc(100%-48px))]">
          <Link
            className="flex min-w-0 items-center gap-3 text-navy no-underline"
            href="/"
            aria-label="Bwales Maritime and Defence Academy"
          >
            <Image
              src="/images/bmda-logo-badge.png"
              alt=""
              width={56}
              height={56}
              priority
              className="h-12 w-12 shrink-0 min-[800px]:h-14 min-[800px]:w-14"
            />
            <span className="min-w-0">
              <span className="font-display block text-lg leading-none font-bold tracking-wide uppercase min-[800px]:hidden">
                BMDA
              </span>
              <span className="hidden min-[800px]:block">
                <span className="font-display block text-[20px] leading-none font-bold tracking-[0.02em] text-navy uppercase">
                  Bwales Maritime &amp; Defence Academy
                </span>
                <span className="mt-0.5 block text-[12px] font-semibold tracking-[0.08em] text-blue uppercase">
                  Chhatrapati Sambhajinagar · Maharashtra
                </span>
              </span>
            </span>
          </Link>

          <PageLinks className="ml-4 hidden items-center gap-5 min-[960px]:flex" />

          <div className="ml-auto flex items-center gap-3 min-[800px]:gap-4">
            {tel ? (
              <a
                className="hidden items-center gap-1.5 border border-line bg-page px-3 py-2 text-[14px] font-bold text-navy whitespace-nowrap no-underline transition-colors hover:border-navy min-[640px]:inline-flex"
                href={`tel:${tel}`}
              >
                <span aria-hidden className="inline-block h-2 w-2 bg-gold" />
                {phone}
              </a>
            ) : null}
            <EnquireButton />
          </div>
        </div>
      </header>
      <div className="border-b border-line bg-surface min-[960px]:hidden">
        <PageLinks className="mx-auto flex w-[min(1140px,calc(100%-32px))] flex-wrap items-center gap-x-4 gap-y-2 py-2.5" />
      </div>
    </>
  );
}
