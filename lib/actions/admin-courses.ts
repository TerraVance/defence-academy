"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { type ActionResult } from "@/lib/action-result";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { courses, enquiries } from "@/drizzle/schema";
import { firstIssue } from "@/lib/validations/enquiry";
import { courseSchema } from "@/lib/validations/course";

function deny(): ActionResult<never> {
  return { ok: false, error: "unauthorised", message: "Sign in again." };
}

export async function saveCourse(
  _prev: ActionResult<{ id: string }> | null,
  formData: FormData,
): Promise<ActionResult<{ id: string }>> {
  if (!(await getSession())) return deny();

  const parsed = courseSchema.safeParse({
    id: formData.get("id") || undefined,
    name: formData.get("name"),
    eligibility: formData.get("eligibility"),
    duration: formData.get("duration"),
    nextBatch: formData.get("nextBatch"),
    feeText: formData.get("feeText"),
    outline: formData.get("outline"),
    sortOrder: formData.get("sortOrder"),
    published: formData.get("published"),
  });
  if (!parsed.success) {
    const issue = firstIssue(parsed.error);
    return { ok: false, error: "invalid", field: issue.field, message: issue.message };
  }

  const values = {
    name: parsed.data.name,
    eligibility: parsed.data.eligibility,
    duration: parsed.data.duration,
    nextBatch: parsed.data.nextBatch,
    feeText: parsed.data.feeText,
    outline: parsed.data.outline,
    sortOrder: parsed.data.sortOrder,
    published: parsed.data.published,
    updatedAt: new Date(),
  };

  try {
    const id = parsed.data.id
      ? (
          await db.update(courses).set(values).where(eq(courses.id, parsed.data.id)).returning({ id: courses.id })
        )[0]?.id
      : (await db.insert(courses).values(values).returning({ id: courses.id }))[0]?.id;

    if (!id) return { ok: false, error: "invalid", message: "That course could not be saved." };

    revalidatePath("/");
    revalidatePath("/admin/courses");
    revalidatePath(`/admin/courses/${id}`);
    return { ok: true, data: { id } };
  } catch {
    return { ok: false, error: "unavailable", message: "That course could not be saved." };
  }
}

export async function deleteCourse(formData: FormData): Promise<void> {
  if (!(await getSession())) return;
  const id = z.uuid().safeParse(formData.get("id"));
  if (!id.success) return;

  const linked = await db
    .select({ id: enquiries.id })
    .from(enquiries)
    .where(eq(enquiries.courseId, id.data))
    .limit(1);
  if (linked.length > 0) return;

  try {
    await db.delete(courses).where(eq(courses.id, id.data));
  } catch {
    return;
  }
  revalidatePath("/");
  revalidatePath("/admin/courses");
}
