"use server";

import { eq, sql } from "drizzle-orm";
import { headers } from "next/headers";
import { enquiries } from "@/drizzle/schema";
import { TRY_AGAIN, type ActionResult } from "@/lib/action-result";
import { db } from "@/lib/db";
import { sendEnquiryEmail } from "@/lib/email";
import { logFailure } from "@/lib/log";
import { ipBucket, ipHash, phoneBucket } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";
import { enquirySchema, firstIssue } from "@/lib/validations/enquiry";

type EnquiryRow = { outcome: string; enquiry_id: string | null };

function readRow(result: unknown): EnquiryRow | undefined {
  const rows = Array.isArray(result)
    ? result
    : result && typeof result === "object" && "rows" in result
      ? (result as { rows: unknown[] }).rows
      : [];
  const row = rows[0] as EnquiryRow | undefined;
  if (!row?.outcome) return undefined;
  return row;
}

function clientIp(header: string | null): string | null {
  const hop = header?.split(",")[0]?.trim();
  return hop || null;
}

export async function submitEnquiry(input: unknown): Promise<ActionResult<{ status: "received" }>> {
  const parsed = enquirySchema.safeParse(input);
  if (!parsed.success) {
    const issue = firstIssue(parsed.error);
    return { ok: false, error: "invalid", field: issue.field, message: issue.message };
  }

  const headerList = await headers();
  const ip = clientIp(headerList.get("x-forwarded-for"));

  const human = await verifyTurnstile(parsed.data.turnstileToken, ip);
  if (!human) {
    logFailure("submitEnquiry", "unavailable");
    return { ok: false, error: "unavailable", message: TRY_AGAIN };
  }

  if (!process.env.RATE_LIMIT_PEPPER) {
    logFailure("submitEnquiry", "missing_pepper");
    return { ok: false, error: "unavailable", message: TRY_AGAIN };
  }

  const courseId = parsed.data.courseId === "unsure" ? null : parsed.data.courseId;

  try {
    const result = await db.execute(sql`
      SELECT outcome, enquiry_id
      FROM submit_enquiry(
        ${parsed.data.name},
        ${parsed.data.phone},
        ${parsed.data.email},
        ${courseId}::uuid,
        ${parsed.data.message},
        ${ip ? ipHash(ip) : ""},
        ${phoneBucket(parsed.data.phone)},
        ${ip ? ipBucket(ip) : null}
      )
    `);
    const row = readRow(result);
    if (!row) {
      logFailure("submitEnquiry", "unavailable");
      return { ok: false, error: "unavailable", message: TRY_AGAIN };
    }
    if (row.outcome === "rate_limited") {
      logFailure("submitEnquiry", "rate_limited");
      return { ok: false, error: "rate_limited", message: TRY_AGAIN };
    }
    if (row.outcome === "invalid_course") {
      return { ok: false, error: "invalid", field: "courseId", message: "Choose a course." };
    }
    if (row.outcome !== "ok" || !row.enquiry_id) {
      logFailure("submitEnquiry", "unavailable");
      return { ok: false, error: "unavailable", message: TRY_AGAIN };
    }

    const [saved] = await db
      .select({ courseLabel: enquiries.courseLabel })
      .from(enquiries)
      .where(eq(enquiries.id, row.enquiry_id))
      .limit(1);

    await sendEnquiryEmail({
      enquiryId: row.enquiry_id,
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email,
      courseLabel: saved?.courseLabel ?? "Not sure yet",
      message: parsed.data.message,
    });

    return { ok: true, data: { status: "received" } };
  } catch {
    logFailure("submitEnquiry", "unavailable");
    return { ok: false, error: "unavailable", message: TRY_AGAIN };
  }
}
