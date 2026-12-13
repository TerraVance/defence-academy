import { z } from "zod";
import { emailSchema } from "./enquiry";

const line = (max: number) => z.string().trim().max(max);

const proofFactSchema = z.object({
  label: line(40),
  value: line(40),
});

const facultySchema = z.object({
  name: z.string().trim().min(2).max(80),
  role: z.string().trim().min(2).max(80),
  credential: z.string().trim().min(2).max(160),
});

const testimonialSchema = z.object({
  studentName: z.string().trim().min(2).max(80),
  exam: z.string().trim().min(2).max(80),
  quote: z.string().trim().min(2).max(240),
});

const faqSchema = z.object({
  question: z.string().trim().min(2).max(160),
  answer: line(600),
});

export const academySchema = z.object({
  heroTitle: z.string().trim().min(2, { error: "Enter the hero line." }).max(160),
  heroSubtitle: z.string().trim().min(2).max(300),
  about: z.string().trim().min(2).max(2000),
  phone: line(40),
  email: z
    .string()
    .trim()
    .max(200)
    .refine((value) => value === "" || emailSchema.safeParse(value).success, {
      error: "Enter a contact email, or leave it blank.",
    }),
  city: line(80),
  proofFacts: z.array(proofFactSchema).max(3),
  faculty: z.array(facultySchema).max(12),
  testimonials: z.array(testimonialSchema).max(3),
  faqs: z.array(faqSchema).length(5),
});

export type AcademyInput = z.infer<typeof academySchema>;
