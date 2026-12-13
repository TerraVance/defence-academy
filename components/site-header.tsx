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
    <nav className={className}>
      {links.map(([href, label]) => (
        <a key={href} className="no-underline" href={href}>
          {label}
        </a>
      ))}
    </nav>
  );
}

export function SiteHeader({ phone }: { phone: string }) {
  const tel = phone.replace(/[^\d+]/g, "");
  return (
    <>
      <header className="sticky top-0 z-20 border-b-2 border-navy bg-surface">
        <div className="mx-auto flex min-h-20 w-[min(1120px,calc(100%-40px))] items-center gap-5">
          <a className="flex min-w-0 items-center gap-2.5 text-navy no-underline" href="/" aria-label="Bwales Maritime and Defence Academy">
            <img src="/images/bmda-logo.png" alt="" width={64} height={64} className="h-12 w-12 shrink-0 min-[800px]:h-16 min-[800px]:w-16" />
            <span className="text-base leading-tight font-bold">
              <span className="hidden min-[800px]:inline">
                Bwales Maritime
                <br />& Defence Academy
              </span>
              <span className="text-lg min-[800px]:hidden">BMDA</span>
            </span>
          </a>
          <PageLinks className="ml-3 hidden gap-4 min-[960px]:flex" />
          <div className="ml-auto flex items-center gap-4">
            {tel ? (
              <a className="font-semibold whitespace-nowrap no-underline" href={`tel:${tel}`}>
                {phone}
              </a>
            ) : null}
            <EnquireButton />
          </div>
        </div>
      </header>
      <PageLinks className="flex flex-wrap gap-x-4 gap-y-2 border-b border-line bg-surface px-5 py-3 min-[960px]:hidden" />
    </>
  );
}
