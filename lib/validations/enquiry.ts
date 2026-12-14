import { z } from "zod";

export function normalisePhone(input: string): string {
  let value = input.replace(/[\s-]/g, "");
  if (value.startsWith("+91")) value = value.slice(3);
  else if (value.startsWith("0")) value = value.slice(1);
  return value;
}

const nameMessage = "Enter your name.";
const phoneMessage = "Enter a 10-digit mobile number.";
const emailMessage = "Enter an email address.";
const courseMessage = "Choose a course.";

export const nameSchema = z
  .string()
  .trim()
  .min(2, { error: nameMessage })
  .max(80, { error: nameMessage });

export const phoneSchema = z
  .string()
  .trim()
  .transform(normalisePhone)
  .refine((value) => /^[6-9]\d{9}$/.test(value), { error: phoneMessage });

export const courseIdSchema = z.string().refine(
  (value) => value === "unsure" || z.uuid().safeParse(value).success,
  { error: courseMessage },
);

export const emailSchema = z
  .string()
  .trim()
  .max(200, { error: emailMessage })
  .transform((value) => value.toLowerCase())
  .refine((value) => {
    const parts = value.split("@");
    if (parts.length !== 2) return false;
    const [local, domain] = parts;
    return local.length > 0 && domain.includes(".") && !domain.startsWith(".") && !domain.endsWith(".");
  }, { error: emailMessage });

export const messageSchema = z
  .string()
  .trim()
  .max(1000, { error: "Keep the note under 1000 characters." });

export const enquiryScreen1Schema = z.object({
  name: nameSchema,
  phone: phoneSchema,
  courseId: courseIdSchema,
});

export const WHATSAPP_ENQUIRY_NUMBER = "918766643012";

export const enquiryDetailsSchema = enquiryScreen1Schema.extend({
  email: emailSchema,
  message: messageSchema,
});

export const enquirySchema = enquiryDetailsSchema.extend({
  consent: z.literal(true, { error: "Send is how you agree to the reply." }),
  turnstileToken: z.string().min(1, { error: "Please try again in a little while." }),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export function buildWhatsAppEnquiryUrl(input: {
  name: string;
  phone: string;
  courseLabel: string;
  email: string;
  message: string;
}): string {
  const lines = [
    "New Academy Enquiry (BMDA)",
    "",
    `Name: ${input.name}`,
    `Mobile: +91 ${input.phone}`,
    `Course: ${input.courseLabel}`,
    `Email: ${input.email}`,
  ];
  if (input.message) {
    lines.push(`Note: ${input.message}`);
  }
  return `https://wa.me/${WHATSAPP_ENQUIRY_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function firstIssue(error: z.ZodError): { field?: string; message: string } {
  const issue = error.issues[0];
  const field = issue?.path[0];
  return {
    field: typeof field === "string" ? field : undefined,
    message: issue?.message ?? "Check the form and try again.",
  };
}
