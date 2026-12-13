import Link from "next/link";
import { redirect } from "next/navigation";
import { listCourses } from "@/lib/content";

export default async function CoursesPage() {
  const rows = await listCourses();
  if (!rows) redirect("/admin/login");

  return (
    <main>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-[28px] font-bold">Courses</h1>
        <Link href="/admin/courses/new" className="btn-gold no-underline">
          New course
        </Link>
      </div>
      <div className="mt-6">
        {rows.length === 0 ? <p className="text-soft">No courses yet.</p> : null}
        {rows.map((course) => (
          <Link key={course.id} href={`/admin/courses/${course.id}`} className="block border-t border-line py-4 text-navy no-underline">
            <strong>{course.name}</strong>
            <span className="ml-3 text-soft">{course.published ? "Published" : "Hidden"}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
