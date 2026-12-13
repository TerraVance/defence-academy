import { notFound } from "next/navigation";
import { CourseForm } from "@/components/course-form";
import { courseEnquiryCount, getCourse } from "@/lib/content";

export default async function CourseEditorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id === "new") {
    return (
      <main>
        <h1 className="mb-4 text-[28px] font-bold">New course</h1>
        <CourseForm canDelete={false} />
      </main>
    );
  }

  const course = await getCourse(id);
  if (!course) notFound();
  const linked = await courseEnquiryCount(id);

  return (
    <main>
      <h1 className="mb-4 text-[28px] font-bold">{course.name}</h1>
      <CourseForm course={course} canDelete={linked === 0} />
    </main>
  );
}
