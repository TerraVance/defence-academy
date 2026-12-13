import { examHrefForCourse } from "@/lib/exams";

type CourseCard = {
  id: string;
  name: string;
  eligibility: string;
  duration: string;
  nextBatch: string;
  feeText: string;
  outline: string;
};

const facts = [
  ["Who can join", "eligibility"],
  ["Written exam", "duration"],
  ["Apply by", "nextBatch"],
  ["Exam fee", "feeText"],
] as const;

export function CourseList({ courses }: { courses: CourseCard[] }) {
  return (
    <section id="courses" className="scroll-mt-24 border-t border-line py-7">
      <p className="mb-2 text-[13px] font-semibold tracking-[0.12em] text-blue uppercase">Courses</p>
      <p className="max-w-[65ch]">The amount on each card is the exam’s own fee, not the academy’s fee.</p>
      <div className="mt-4 grid gap-4 min-[720px]:grid-cols-2">
        {courses.map((course) => (
          <article key={course.id} className="flex flex-col gap-4 border border-line border-t-[3px] border-t-navy bg-surface p-5">
            <h3 className="text-[32px] leading-none font-bold">{course.name}</h3>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
              {facts.map(([label, key]) =>
                course[key] ? (
                  <div key={key}>
                    <dt className="text-xs font-semibold tracking-[0.08em] text-blue uppercase">{label}</dt>
                    <dd className="mt-0.5">{course[key]}</dd>
                  </div>
                ) : null,
              )}
            </dl>
            {course.outline ? <p className="text-soft">{course.outline}</p> : null}
            <a className="btn-link mt-auto self-start" href={examHrefForCourse(course.name)}>
              Full exam details
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
