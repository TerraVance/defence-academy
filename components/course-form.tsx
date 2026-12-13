"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { deleteCourse, saveCourse } from "@/lib/actions/admin-courses";

type CourseValues = {
  id?: string;
  name: string;
  eligibility: string;
  duration: string;
  nextBatch: string;
  feeText: string;
  outline: string;
  sortOrder: number;
  published: boolean;
};

const inputClass = "mt-1 w-full border-0 border-b border-line bg-transparent py-2";

export function CourseForm({ course, canDelete }: { course?: CourseValues; canDelete: boolean }) {
  const router = useRouter();
  const [state, action, pending] = useActionState(saveCourse, null);

  useEffect(() => {
    if (state?.ok && !course?.id) router.push(`/admin/courses/${state.data.id}`);
  }, [state, course?.id, router]);

  return (
    <form action={action} className="max-w-xl">
      {course?.id ? <input type="hidden" name="id" value={course.id} /> : null}
      {state && !state.ok ? <p className="mb-4 text-danger">{state.message}</p> : null}
      {state?.ok ? <p className="mb-4 text-soft">Saved.</p> : null}
      <label className="mt-4 block font-semibold">
        Name
        <input name="name" required defaultValue={course?.name ?? ""} className={inputClass} />
      </label>
      <label className="mt-4 block font-semibold">
        Who can join
        <input name="eligibility" defaultValue={course?.eligibility ?? ""} className={inputClass} />
      </label>
      <label className="mt-4 block font-semibold">
        Written exam
        <input name="duration" defaultValue={course?.duration ?? ""} className={inputClass} />
      </label>
      <label className="mt-4 block font-semibold">
        Apply by
        <input name="nextBatch" defaultValue={course?.nextBatch ?? ""} className={inputClass} />
      </label>
      <label className="mt-4 block font-semibold">
        Exam fee
        <input name="feeText" defaultValue={course?.feeText ?? ""} className={inputClass} />
      </label>
      <label className="mt-4 block font-semibold">
        Outline
        <textarea name="outline" defaultValue={course?.outline ?? ""} className={`${inputClass} min-h-24`} />
      </label>
      <label className="mt-4 block font-semibold">
        Sort order
        <input name="sortOrder" type="number" defaultValue={course?.sortOrder ?? 0} className={inputClass} />
      </label>
      <label className="mt-4 block font-semibold">
        On the public page
        <select name="published" defaultValue={course?.published ? "true" : "false"} className={inputClass}>
          <option value="true">Published</option>
          <option value="false">Hidden</option>
        </select>
      </label>
      <button type="submit" className="btn-gold mt-6" disabled={pending}>
        {pending ? "Saving" : "Save"}
      </button>
      {course?.id && canDelete ? (
        <button type="submit" formAction={deleteCourse} className="btn-link ml-4">
          Delete
        </button>
      ) : null}
      {course?.id && !canDelete ? (
        <p className="mt-4 text-soft">Hide this course. An enquiry still points at it.</p>
      ) : null}
    </form>
  );
}
