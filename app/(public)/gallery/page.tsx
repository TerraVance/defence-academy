import type { Metadata } from "next";
import Image from "next/image";
import { gallery } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Gallery — Bwales Maritime & Defence Academy",
  description: "Real archive photographs of BMDA cadets, parade drill, campus life, and athletics.",
};

export default function GalleryPage() {
  return (
    <main id="top">
      <section className="border-b-[3px] border-b-gold bg-navy-deep py-10 text-white">
        <div className="mx-auto w-[min(1140px,calc(100%-32px))] min-[720px]:w-[min(1140px,calc(100%-48px))]">
          <p className="text-xs font-bold tracking-[0.14em] text-gold uppercase">Academy Archive</p>
          <h1 className="font-display mt-2 text-[44px] leading-[0.95] font-extrabold uppercase min-[720px]:text-[56px]">
            Cadets, Parade &amp; Campus Life
          </h1>
          <p className="mt-4 max-w-[65ch] text-[#D7E4F8]">
            Photographs from BMDA&apos;s Independence Day programmes, ground sports, and Satara Parisar campus.
          </p>
        </div>
      </section>

      <div className="mx-auto w-[min(1140px,calc(100%-32px))] py-10 min-[720px]:w-[min(1140px,calc(100%-48px))]">
        <div className="grid gap-5 min-[720px]:grid-cols-2">
          {gallery.map((photo) => (
            <figure key={photo.src} className="m-0 border border-line border-t-[3px] border-t-navy bg-surface">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 720px) 48vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="p-4">
                <span className="block text-xs font-bold tracking-[0.1em] text-blue uppercase">{photo.kicker}</span>
                <span className="mt-1 block font-semibold text-navy">{photo.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </main>
  );
}
