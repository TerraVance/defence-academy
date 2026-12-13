export function Results({
  items,
}: {
  items: { id: string; studentName: string; exam: string; quote: string }[];
}) {
  if (items.length === 0) return null;
  return (
    <section className="scroll-mt-24 border-t border-line bg-surface py-12">
      <div className="mx-auto w-[min(1140px,calc(100%-32px))] min-[720px]:w-[min(1140px,calc(100%-48px))]">
        <p className="text-xs font-bold tracking-[0.14em] text-blue uppercase">Student Voices</p>
        <h2 className="font-display mt-1 text-[34px] leading-none font-bold text-navy uppercase">
          Results &amp; Selections
        </h2>
        <div className="mt-5 grid gap-4 min-[720px]:grid-cols-3">
          {items.map((item) => (
            <blockquote
              key={item.id}
              className="m-0 flex flex-col justify-between border border-line border-t-[3px] border-t-gold bg-page p-5"
            >
              <p className="font-display text-[24px] leading-snug font-bold text-navy">“{item.quote}”</p>
              <footer className="mt-4 border-t border-line pt-3 text-[15px]">
                <strong className="block text-navy">{item.studentName}</strong>
                <span className="text-xs font-bold tracking-[0.08em] text-blue uppercase">{item.exam}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
