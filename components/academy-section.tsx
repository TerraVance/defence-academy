export function AcademySection({ about }: { about: string }) {
  const paragraphs = about
    .split(/\n\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  if (paragraphs.length === 0) return null;
  return (
    <section id="academy" className="scroll-mt-24 border-t border-line py-7">
      <p className="mb-2 text-[13px] font-semibold tracking-[0.12em] text-blue uppercase">The academy</p>
      <div className="max-w-[65ch]">
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="mt-4 first:mt-0">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
