import type { Metadata } from "next";
import { gallery } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Gallery — Bwales Maritime & Defence Academy",
  description: "Photographs of the academy, a class, and the owner.",
};

export default function GalleryPage() {
  return (
    <main id="top" className="py-8">
      <p className="mb-2 text-[13px] font-semibold tracking-[0.12em] text-blue uppercase">Gallery</p>
      <h1 className="text-[40px] leading-none font-bold">Photographs</h1>
      <p className="mt-4 max-w-[65ch]">The academy, a class, and the owner. A sample picture is labelled as a sample.</p>
      <div className="mt-6 grid gap-4 min-[720px]:grid-cols-2">
        {gallery.map((photo) => (
          <figure key={photo.src} className="m-0 border border-line bg-surface">
            <img src={photo.src} alt={photo.alt} className="block aspect-[3/2] w-full object-cover" />
            <figcaption className="p-4">
              <span className="block text-xs font-semibold tracking-[0.08em] text-blue uppercase">{photo.kicker}</span>
              <span className="mt-1 block">{photo.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </main>
  );
}
