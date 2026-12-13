export function Questions({ items }: { items: { id: string; question: string; answer: string }[] }) {
  if (items.length === 0) return null;
  return (
    <section id="questions" className="scroll-mt-24 border-t border-line bg-surface py-12">
      <div className="mx-auto w-[min(1140px,calc(100%-32px))] min-[720px]:w-[min(1140px,calc(100%-48px))]">
        <p className="text-xs font-bold tracking-[0.14em] text-blue uppercase">Parent &amp; Student Brief</p>
        <h2 className="font-display mt-1 text-[34px] leading-none font-bold text-navy uppercase">
          Common Questions
        </h2>
        <div className="mt-5 grid gap-3">
          {items.map((item, index) => (
            <details
              key={item.id}
              className="group border border-line bg-page px-5 py-4 open:border-navy open:bg-surface"
              open={index === 0}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-navy">
                <span>{item.question}</span>
                <span aria-hidden className="font-display text-xl leading-none text-blue group-open:hidden">
                  +
                </span>
                <span aria-hidden className="font-display hidden text-xl leading-none text-navy group-open:inline">
                  −
                </span>
              </summary>
              <p className="mt-3 max-w-[65ch] text-[16px] text-soft">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
