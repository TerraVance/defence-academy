import Image from "next/image";
import Link from "next/link";
import { gallery } from "@/lib/gallery";

const groundPhotos = [gallery[2], gallery[4], gallery[6]];

export function GroundSpirit() {
  return (
    <section aria-label="Ground discipline and cadet life" className="border-y-[3px] border-y-gold bg-navy text-white">
      <div className="mx-auto w-[min(1140px,calc(100%-32px))] py-12 min-[720px]:w-[min(1140px,calc(100%-48px))]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-gold uppercase">Campus &amp; Parade Ground</p>
            <h2 className="font-display mt-1 text-[34px] leading-none font-bold text-white uppercase min-[720px]:text-[40px]">
              Built Through Discipline, Drill &amp; Teamwork
            </h2>
          </div>
          <Link
            href="/gallery"
            className="border border-white/30 bg-white/10 px-4 py-2 text-[15px] font-bold text-white no-underline transition-colors hover:border-gold hover:text-gold"
          >
            Open Full Gallery
          </Link>
        </div>

        <div className="mt-6 grid gap-4 min-[720px]:grid-cols-3">
          {groundPhotos.map((photo) => (
            <figure key={photo.src} className="m-0 border border-white/15 bg-navy-deep">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 720px) 33vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="p-4">
                <span className="block text-[11px] font-bold tracking-[0.12em] text-gold uppercase">
                  {photo.kicker}
                </span>
                <span className="mt-1 block text-[15px] text-[#DCE7FA]">{photo.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
