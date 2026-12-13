import "server-only";
import { Resend } from "resend";
import { logFailure } from "@/lib/log";

export async function sendEnquiryEmail(input: {
  enquiryId: string;
  name: string;
  phone: string;
  email: string;
  courseLabel: string;
  message: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (!apiKey || !from || !to) {
    logFailure("sendEnquiryEmail", "email_not_configured", { enquiryId: input.enquiryId });
    return;
  }

  try {
    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from,
      to,
      subject: `New enquiry: ${input.courseLabel}`,
      text: [
        `Name: ${input.name}`,
        `Phone: ${input.phone}`,
        `Email: ${input.email}`,
        `Course: ${input.courseLabel}`,
        "",
        input.message || "(no note)",
      ].join("\n"),
    });
    if (result.error) {
      logFailure("sendEnquiryEmail", result.error.name ?? "provider", { enquiryId: input.enquiryId });
    }
  } catch {
    logFailure("sendEnquiryEmail", "unavailable", { enquiryId: input.enquiryId });
  }
}
