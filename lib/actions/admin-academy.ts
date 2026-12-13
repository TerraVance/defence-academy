"use server";

import { eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { type ActionResult } from "@/lib/action-result";
import { getSession } from "@/lib/auth";
import { db, withTransaction } from "@/lib/db";
import { academyProfile, faqs, faculty, testimonials } from "@/drizzle/schema";
import { academySchema } from "@/lib/validations/academy";
import { firstIssue } from "@/lib/validations/enquiry";

function readList(formData: FormData, prefix: string, fields: string[]) {
  const count = Number(formData.get(`${prefix}Count`) ?? 0);
  const rows: Record<string, string>[] = [];
  for (let index = 0; index < count; index += 1) {
    const row: Record<string, string> = {};
    for (const field of fields) row[field] = String(formData.get(`${prefix}${index}${field}`) ?? "");
    rows.push(row);
  }
  return rows;
}

export async function saveAcademy(
  _prev: ActionResult<{ saved: true }> | null,
  formData: FormData,
): Promise<ActionResult<{ saved: true }>> {
  if (!(await getSession())) {
    return { ok: false, error: "unauthorised", message: "Sign in again." };
  }

  const parsed = academySchema.safeParse({
    heroTitle: formData.get("heroTitle"),
    heroSubtitle: formData.get("heroSubtitle"),
    about: formData.get("about"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    city: formData.get("city"),
    proofFacts: [0, 1, 2].map((index) => ({
      label: formData.get(`proof${index}label`) ?? "",
      value: formData.get(`proof${index}value`) ?? "",
    })),
    faculty: readList(formData, "faculty", ["name", "role", "credential"]).filter((row) => row.name.trim()),
    testimonials: readList(formData, "result", ["studentName", "exam", "quote"]).filter((row) => row.quote.trim()),
    faqs: readList(formData, "faq", ["question", "answer"]),
  });

  if (!parsed.success) {
    const issue = firstIssue(parsed.error);
    return { ok: false, error: "invalid", message: issue.message };
  }

  const data = parsed.data;
  const proofFacts = data.proofFacts.filter((fact) => fact.label || fact.value);

  try {
    await withTransaction(async (tx) => {
      const [existing] = await tx.select({ id: academyProfile.id }).from(academyProfile).limit(1);
      const profile = {
        heroTitle: data.heroTitle,
        heroSubtitle: data.heroSubtitle,
        about: data.about,
        phone: data.phone,
        email: data.email,
        city: data.city,
        proofFacts,
        updatedAt: new Date(),
      };
      if (existing) {
        await tx.update(academyProfile).set(profile).where(eq(academyProfile.id, existing.id));
      } else {
        await tx.insert(academyProfile).values(profile);
      }

      await tx.delete(faculty).where(sql`true`);
      if (data.faculty.length > 0) {
        await tx.insert(faculty).values(
          data.faculty.map((row, index) => ({ ...row, sortOrder: index })),
        );
      }

      await tx.delete(testimonials).where(sql`true`);
      if (data.testimonials.length > 0) {
        await tx.insert(testimonials).values(
          data.testimonials.map((row, index) => ({ ...row, sortOrder: index })),
        );
      }

      await tx.delete(faqs).where(sql`true`);
      await tx.insert(faqs).values(
        data.faqs.map((row, index) => ({ ...row, sortOrder: index })),
      );
    });
  } catch {
    return { ok: false, error: "unavailable", message: "The page could not be saved." };
  }

  revalidatePath("/");
  revalidatePath("/admin/academy");
  return { ok: true, data: { saved: true } };
}
