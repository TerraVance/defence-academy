import Image from "next/image";
import Link from "next/link";
import { EnquireButton } from "@/components/enquire-button";
import { examHrefForCourse, examIconForCourse } from "@/lib/exams";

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
  ["Official exam fee", "feeText"],
] as const;

export function CourseList({ courses }: { courses: CourseCard[] }) {
  return (
    <section id="courses" className="scroll-mt-24 border-t border-line bg-surface py-12">
      <div className="mx-auto w-[min(1140px,calc(100%-32px))] min-[720px]:w-[min(1140px,calc(100%-48px))]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-blue uppercase">Courses &amp; 2027 Intakes</p>
            <h2 className="font-display mt-1 text-[34px] leading-none font-bold text-navy uppercase min-[720px]:text-[42px]">
              Structured Entrance Preparation
            </h2>
          </div>
          <p className="max-w-[44ch] text-[15px] text-soft">
            Printed amounts are the official exam fees set by each authority, not the academy&apos;s tuition fee.
          </p>
        </div>

        <div className="mt-6 grid gap-5 min-[760px]:grid-cols-2">
          {courses.map((course) => (
            <article
              key={course.id}
              className="flex flex-col border border-line bg-page transition-colors hover:border-navy"
            >
              <div className="flex items-center justify-between gap-4 border-b-2 border-b-gold bg-navy px-5 py-4 text-white">
                <div className="flex items-center gap-3.5">
                  <Image
                    src={examIconForCourse(course.name)}
                    alt=""
                    width={48}
                    height={48}
                    className="h-11 w-11 shrink-0 object-contain"
                  />
                  <div>
                    <h3 className="font-display text-[30px] leading-none font-bold tracking-wide uppercase">
                      {course.name}
                    </h3>
                    {course.eligibility ? (
                      <p className="mt-1 text-xs font-bold tracking-[0.1em] text-gold uppercase">
                        {course.eligibility}
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-4 p-5">
                <dl className="grid grid-cols-2 gap-3">
                  {facts.map(([label, key]) =>
                    course[key] ? (
                      <div key={key} className="border border-line bg-surface p-3">
                        <dt className="text-[11px] font-bold tracking-[0.1em] text-blue uppercase">{label}</dt>
                        <dd className="mt-1 text-[15px] font-bold text-navy">{course[key]}</dd>
                      </div>
                    ) : null,
                  )}
                </dl>

                {course.outline ? <p className="text-[16px] text-soft">{course.outline}</p> : null}

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <Link className="btn-link text-[15px]" href={examHrefForCourse(course.name)}>
                    Full exam details
                  </Link>
                  <EnquireButton
                    courseId={course.id}
                    className="cursor-pointer border border-navy bg-navy px-4 py-2 text-[14px] font-bold text-white transition-colors hover:bg-blue"
                  >
                    Enquire about {course.name}
                  </EnquireButton>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
