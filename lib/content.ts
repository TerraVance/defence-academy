import "server-only";
import { cache } from "react";
import { and, asc, desc, eq, sql } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import {
  academyProfile,
  courses,
  enquiries,
  faqs,
  faculty,
  testimonials,
  type ProofFact,
} from "@/drizzle/schema";

const emptyProfile = {
  id: "",
  heroTitle: "",
  heroSubtitle: "",
  about: "",
  phone: "",
  email: "",
  city: "",
  proofFacts: [] as ProofFact[],
};

export const getHomePage = cache(async function getHomePage() {
  const [profileRow] = await db.select().from(academyProfile).limit(1);
  const profile = profileRow
    ? {
        ...profileRow,
        proofFacts: profileRow.proofFacts.filter((fact) => fact.label.trim() && fact.value.trim()).slice(0, 3),
      }
    : emptyProfile;

  const [facultyRows, resultRows, faqRows, courseRows] = await Promise.all([
    db.select().from(faculty).orderBy(asc(faculty.sortOrder), asc(faculty.name)),
    db.select().from(testimonials).orderBy(asc(testimonials.sortOrder)).limit(3),
    db.select().from(faqs).orderBy(asc(faqs.sortOrder)),
    db
      .select()
      .from(courses)
      .where(eq(courses.published, true))
      .orderBy(asc(courses.sortOrder), asc(courses.name)),
  ]);

  return {
    profile,
    faculty: facultyRows,
    results: resultRows,
    questions: faqRows.filter((row) => row.answer.trim().length > 0).slice(0, 5),
    courses: courseRows,
  };
});

async function requireStaff() {
  const session = await getSession();
  if (!session) return null;
  return session;
}

export async function getAcademyEditor() {
  if (!(await requireStaff())) return null;
  const [profileRow] = await db.select().from(academyProfile).limit(1);
  const [facultyRows, resultRows, faqRows] = await Promise.all([
    db.select().from(faculty).orderBy(asc(faculty.sortOrder)),
    db.select().from(testimonials).orderBy(asc(testimonials.sortOrder)),
    db.select().from(faqs).orderBy(asc(faqs.sortOrder)),
  ]);
  return {
    profile: profileRow ?? null,
    faculty: facultyRows,
    testimonials: resultRows,
    faqs: faqRows,
  };
}

export async function listCourses() {
  if (!(await requireStaff())) return null;
  return db.select().from(courses).orderBy(asc(courses.sortOrder), asc(courses.name));
}

export async function getCourse(id: string) {
  if (!(await requireStaff())) return null;
  const [row] = await db.select().from(courses).where(eq(courses.id, id)).limit(1);
  return row ?? null;
}

export async function courseEnquiryCount(id: string) {
  const [row] = await db
    .select({ value: sql<number>`count(*)::int` })
    .from(enquiries)
    .where(eq(enquiries.courseId, id));
  return row?.value ?? 0;
}

export async function listEnquiries(status?: "new" | "contacted" | "closed") {
  if (!(await requireStaff())) return null;
  const where = status ? eq(enquiries.status, status) : undefined;
  return db
    .select()
    .from(enquiries)
    .where(where ? and(where) : undefined)
    .orderBy(desc(enquiries.createdAt));
}
