"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { enquiries } from "@/drizzle/schema";

const statusSchema = z.object({
  id: z.uuid(),
  status: z.enum(["new", "contacted", "closed"]),
});

export async function setEnquiryStatus(formData: FormData) {
  if (!(await getSession())) redirect("/admin/login");

  const parsed = statusSchema.safeParse({
    id: formData.get("id"),
    status: formData.get("status"),
  });
  if (!parsed.success) return;

  await db.update(enquiries).set({ status: parsed.data.status }).where(eq(enquiries.id, parsed.data.id));
  revalidatePath("/admin/enquiries");
}
