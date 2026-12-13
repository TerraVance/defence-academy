import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { academyVideos } from "@/lib/videos";

export const metadata: Metadata = {
  title: "Videos — Bwales Maritime & Defence Academy",
  description: "Films of the campus, parade drill, and physical training at BMDA.",
};

export default function VideosPage() {
  return (
    <main id="top">
      <section className="border-b-[3px] border-b-gold bg-navy-deep py-10 text-white">
        <div className="mx-auto w-[min(1140px,calc(100%-32px))] min-[720px]:w-[min(1140px,calc(100%-48px))]">
          <p className="text-xs font-bold tracking-[0.14em] text-gold uppercase">Media Briefings</p>
          <h1 className="font-display mt-2 text-[44px] leading-[0.95] font-extrabold uppercase min-[720px]:text-[56px]">
            Campus &amp; Parade Films
          </h1>
          <p className="mt-4 max-w-[65ch] text-[#D7E4F8]">
            Films of ground training, ceremonial parade, and classroom preparation appear here when uploaded.
          </p>
        </div>
      </section>

      <div className="mx-auto w-[min(1140px,calc(100%-32px))] py-10 min-[720px]:w-[min(1140px,calc(100%-48px))]">
        {academyVideos.length === 0 ? (
          <figure className="m-0 max-w-[760px] border border-line border-t-[3px] border-t-navy bg-surface">
            <Image
              src="/images/archive/cadets-parade.jpg"
              alt="BMDA cadets during the Independence Day parade"
              width={1500}
              height={696}
              sizes="(min-width: 760px) 760px, 100vw"
              className="block aspect-video w-full object-cover"
            />
            <figcaption className="flex flex-wrap items-center justify-between gap-4 p-4">
              <span>No video file has been uploaded yet. View cadet and campus photographs in the gallery.</span>
              <Link className="btn-link" href="/gallery">
                Open Gallery
              </Link>
            </figcaption>
          </figure>
        ) : (
          <div className="grid gap-6">
            {academyVideos.map((film) => (
              <figure key={film.src} className="m-0 max-w-[760px]">
                <video className="aspect-video w-full bg-navy" controls playsInline preload="none" poster={film.poster}>
                  <source src={film.src} />
                </video>
                <figcaption className="mt-2">
                  <strong className="block">{film.title}</strong>
                  {film.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
