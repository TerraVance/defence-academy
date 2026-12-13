export function Results({
  items,
}: {
  items: { id: string; studentName: string; exam: string; quote: string }[];
}) {
  if (items.length === 0) return null;
  return (
    <section className="scroll-mt-24 border-t border-line py-7">
      <p className="mb-2 text-[13px] font-semibold tracking-[0.12em] text-blue uppercase">Results</p>
      {items.map((item) => (
        <div key={item.id} className="max-w-[65ch] py-3">
          <p className="text-[28px] leading-snug font-bold">“{item.quote}”</p>
          <p className="text-soft">
            {item.studentName} · {item.exam}
          </p>
        </div>
      ))}
    </section>
  );
}
