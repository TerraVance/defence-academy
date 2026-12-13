import type { Metadata } from "next";
import { academyVideos } from "@/lib/videos";

export const metadata: Metadata = {
  title: "Videos — Bwales Maritime & Defence Academy",
  description: "Films of the campus, a class, and physical training at BMDA.",
};

export default function VideosPage() {
  return (
    <main id="top" className="py-8">
      <p className="mb-2 text-[13px] font-semibold tracking-[0.12em] text-blue uppercase">Videos</p>
      <h1 className="text-[40px] leading-none font-bold">Films</h1>
      <p className="mt-4 max-w-[65ch]">A film of the campus, a class, or physical training plays here once the academy adds the file. Nothing plays on its own.</p>
      {academyVideos.length === 0 ? (
        <figure className="mt-6 max-w-[720px] border border-line bg-surface">
          <img src="/images/slide-classroom.jpg" alt="Students in a classroom during a lesson" className="block aspect-video w-full object-cover" />
          <figcaption className="p-4">No film has been added yet. The photographs are on the gallery page.</figcaption>
        </figure>
      ) : (
        <div className="mt-6 grid gap-6">
          {academyVideos.map((film) => (
            <figure key={film.src} className="m-0 max-w-[720px]">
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
    </main>
  );
}
