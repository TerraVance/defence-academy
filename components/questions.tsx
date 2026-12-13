export function Questions({ items }: { items: { id: string; question: string; answer: string }[] }) {
  if (items.length === 0) return null;
  return (
    <section id="questions" className="scroll-mt-24 border-t border-line py-7">
      <p className="mb-2 text-[13px] font-semibold tracking-[0.12em] text-blue uppercase">Questions</p>
      {items.map((item, index) => (
        <details key={item.id} className="border-t border-line py-3" open={index === 0}>
          <summary className="cursor-pointer font-semibold">{item.question}</summary>
          <p className="mt-2 max-w-[65ch]">{item.answer}</p>
        </details>
      ))}
    </section>
  );
}
