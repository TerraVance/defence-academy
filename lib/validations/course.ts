import { z } from "zod";

const short = (max: number) => z.string().trim().max(max);

export const courseSchema = z.object({
  id: z.uuid().optional(),
  name: z.string().trim().min(2, { error: "Enter a course name." }).max(80),
  eligibility: short(80),
  duration: short(80),
  nextBatch: short(80),
  feeText: short(80),
  outline: short(600),
  sortOrder: z.coerce.number().int(),
  published: z.enum(["true", "false"]).transform((value) => value === "true"),
});

export type CourseInput = z.infer<typeof courseSchema>;
