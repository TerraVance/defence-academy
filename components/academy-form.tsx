"use client";

import { useActionState, useState } from "react";
import { saveAcademy } from "@/lib/actions/admin-academy";

type FacultyRow = { name: string; role: string; credential: string };
type ResultRow = { studentName: string; exam: string; quote: string };
type FaqRow = { question: string; answer: string };

const inputClass = "mt-1 w-full border-0 border-b border-line bg-transparent py-2";

const emptyFaqs = (): FaqRow[] =>
  Array.from({ length: 5 }, () => ({ question: "", answer: "" }));

export function AcademyForm({
  profile,
  faculty,
  testimonials,
  faqs,
}: {
  profile: {
    heroTitle: string;
    heroSubtitle: string;
    about: string;
    phone: string;
    email: string;
    city: string;
    proofFacts: { label: string; value: string }[];
  } | null;
  faculty: FacultyRow[];
  testimonials: ResultRow[];
  faqs: FaqRow[];
}) {
  const [state, action, pending] = useActionState(saveAcademy, null);
  const [people, setPeople] = useState<FacultyRow[]>(faculty);
  const [results, setResults] = useState<ResultRow[]>(testimonials);
  const facts = [0, 1, 2].map((index) => profile?.proofFacts[index] ?? { label: "", value: "" });
  const questions = [...faqs, ...emptyFaqs()].slice(0, 5);

  return (
    <form action={action} className="max-w-2xl">
      {state && !state.ok ? <p className="mb-4 text-danger">{state.message}</p> : null}
      {state?.ok ? <p className="mb-4 text-soft">Saved.</p> : null}

      <label className="mt-4 block font-semibold">
        Hero line
        <input name="heroTitle" required defaultValue={profile?.heroTitle ?? ""} className={inputClass} />
      </label>
      <label className="mt-4 block font-semibold">
        Support line
        <input name="heroSubtitle" required defaultValue={profile?.heroSubtitle ?? ""} className={inputClass} />
      </label>
      <label className="mt-4 block font-semibold">
        About
        <textarea name="about" required defaultValue={profile?.about ?? ""} className={`${inputClass} min-h-32`} />
      </label>
      <label className="mt-4 block font-semibold">
        Phone
        <input name="phone" defaultValue={profile?.phone ?? ""} className={inputClass} />
      </label>
      <label className="mt-4 block font-semibold">
        Public email
        <input name="email" defaultValue={profile?.email ?? ""} className={inputClass} />
      </label>
      <label className="mt-4 block font-semibold">
        City
        <input name="city" defaultValue={profile?.city ?? ""} className={inputClass} />
      </label>

      <h2 className="mt-8 text-xl font-bold">Proof facts</h2>
      {facts.map((fact, index) => (
        <div key={index} className="mt-4 grid gap-3 min-[720px]:grid-cols-2">
          <label className="font-semibold">
            Value
            <input name={`proof${index}value`} defaultValue={fact.value} className={inputClass} />
          </label>
          <label className="font-semibold">
            Label
            <input name={`proof${index}label`} defaultValue={fact.label} className={inputClass} />
          </label>
        </div>
      ))}

      <h2 className="mt-8 text-xl font-bold">Faculty</h2>
      <input type="hidden" name="facultyCount" value={people.length} />
      {people.map((person, index) => (
        <div key={index} className="mt-4 grid gap-3">
          <input name={`faculty${index}name`} defaultValue={person.name} aria-label="Name" className={inputClass} />
          <input name={`faculty${index}role`} defaultValue={person.role} aria-label="Role" className={inputClass} />
          <input name={`faculty${index}credential`} defaultValue={person.credential} aria-label="Credential" className={inputClass} />
        </div>
      ))}
      <button
        type="button"
        className="btn-link mt-3"
        onClick={() => setPeople((rows) => [...rows, { name: "", role: "", credential: "" }])}
      >
        Add a person
      </button>

      <h2 className="mt-8 text-xl font-bold">Results</h2>
      <input type="hidden" name="resultCount" value={results.length} />
      {results.map((item, index) => (
        <div key={index} className="mt-4 grid gap-3">
          <input name={`result${index}studentName`} defaultValue={item.studentName} aria-label="Student name" className={inputClass} />
          <input name={`result${index}exam`} defaultValue={item.exam} aria-label="Exam" className={inputClass} />
          <input name={`result${index}quote`} defaultValue={item.quote} aria-label="Sentence" className={inputClass} />
        </div>
      ))}
      {results.length < 3 ? (
        <button
          type="button"
          className="btn-link mt-3"
          onClick={() => setResults((rows) => [...rows, { studentName: "", exam: "", quote: "" }])}
        >
          Add a result
        </button>
      ) : null}

      <h2 className="mt-8 text-xl font-bold">Questions</h2>
      <input type="hidden" name="faqCount" value={5} />
      {questions.map((item, index) => (
        <div key={index} className="mt-4 grid gap-3">
          <label className="font-semibold">
            Question
            <input name={`faq${index}question`} defaultValue={item.question} className={inputClass} />
          </label>
          <label className="font-semibold">
            Answer
            <textarea name={`faq${index}answer`} defaultValue={item.answer} className={`${inputClass} min-h-16`} />
          </label>
        </div>
      ))}

      <button type="submit" className="btn-gold mt-8" disabled={pending}>
        {pending ? "Saving" : "Save"}
      </button>
    </form>
  );
}
