export function FacultyList({ people }: { people: { id: string; name: string; role: string; credential: string }[] }) {
  if (people.length === 0) return null;
  return (
    <section className="scroll-mt-24 bg-page py-12">
      <div className="mx-auto w-[min(1140px,calc(100%-32px))] min-[720px]:w-[min(1140px,calc(100%-48px))]">
        <p className="text-xs font-bold tracking-[0.14em] text-blue uppercase">Instructors &amp; Mentors</p>
        <h2 className="font-display mt-1 text-[34px] leading-none font-bold text-navy uppercase">
          Faculty
        </h2>
        <div className="mt-5 grid gap-4 min-[720px]:grid-cols-2">
          {people.map((person) => (
            <div key={person.id} className="border border-line border-l-4 border-l-navy bg-surface p-5">
              <p className="text-xs font-bold tracking-[0.1em] text-blue uppercase">{person.role}</p>
              <strong className="font-display mt-1 block text-[28px] leading-tight font-bold text-navy">
                {person.name}
              </strong>
              <p className="mt-1 text-[16px] text-soft">{person.credential}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
