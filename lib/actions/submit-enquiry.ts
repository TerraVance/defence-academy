"use server";

import { headers } from "next/headers";
import { TRY_AGAIN, type ActionResult } from "@/lib/action-result";
import { guideCourses } from "@/lib/guide-copy";
import { logFailure } from "@/lib/log";
import { verifyTurnstile } from "@/lib/turnstile";
import {
  buildWhatsAppEnquiryUrl,
  enquiryDetailsSchema,
  firstIssue,
} from "@/lib/validations/enquiry";

function clientIp(header: string | null): string | null {
  const hop = header?.split(",")[0]?.trim();
  return hop || null;
}

export async function submitEnquiry(
  input: unknown,
): Promise<ActionResult<{ status: "received"; whatsappUrl: string }>> {
  const parsed = enquiryDetailsSchema.safeParse(input);
  if (!parsed.success) {
    const issue = firstIssue(parsed.error);
    return { ok: false, error: "invalid", field: issue.field, message: issue.message };
  }

  const turnstileToken =
    input && typeof input === "object" && "turnstileToken" in input && typeof input.turnstileToken === "string"
      ? input.turnstileToken
      : "";

  if (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && process.env.TURNSTILE_SECRET_KEY && turnstileToken) {
    const headerList = await headers();
    const ip = clientIp(headerList.get("x-forwarded-for"));
    const human = await verifyTurnstile(turnstileToken, ip);
    if (!human) {
      logFailure("submitEnquiry", "unavailable");
      return { ok: false, error: "unavailable", message: TRY_AGAIN };
    }
  }

  const courseLabel =
    parsed.data.courseId === "unsure"
      ? "Not sure yet"
      : (guideCourses.find((course) => course.id === parsed.data.courseId)?.name ?? "Selected course");

  const whatsappUrl = buildWhatsAppEnquiryUrl({
    name: parsed.data.name,
    phone: parsed.data.phone,
    courseLabel,
    email: parsed.data.email,
    message: parsed.data.message,
  });

  return { ok: true, data: { status: "received", whatsappUrl } };
}
