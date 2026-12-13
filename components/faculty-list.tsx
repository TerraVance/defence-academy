export function FacultyList({ people }: { people: { id: string; name: string; role: string; credential: string }[] }) {
  if (people.length === 0) return null;
  return (
    <section className="scroll-mt-24 border-t border-line py-7">
      <p className="mb-2 text-[13px] font-semibold tracking-[0.12em] text-blue uppercase">Faculty</p>
      {people.map((person) => (
        <div key={person.id} className="border-t border-line py-4">
          <strong className="text-[26px] font-bold">{person.name}</strong>
          <p className="text-soft">
            {person.role} · {person.credential}
          </p>
        </div>
      ))}
    </section>
  );
}
