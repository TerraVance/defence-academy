import { desc } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export type ProofFact = { label: string; value: string };

export const enquiryStatus = pgEnum("enquiry_status", ["new", "contacted", "closed"]);

export const academyProfile = pgTable("academy_profile", {
  id: uuid("id").defaultRandom().primaryKey(),
  heroTitle: text("hero_title").notNull(),
  heroSubtitle: text("hero_subtitle").notNull(),
  about: text("about").notNull(),
  phone: text("phone").notNull().default(""),
  email: text("email").notNull().default(""),
  city: text("city").notNull().default(""),
  proofFacts: jsonb("proof_facts").$type<ProofFact[]>().notNull().default([]),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const faculty = pgTable("faculty", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  credential: text("credential").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const testimonials = pgTable("testimonials", {
  id: uuid("id").defaultRandom().primaryKey(),
  studentName: text("student_name").notNull(),
  exam: text("exam").notNull(),
  quote: text("quote").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const faqs = pgTable("faqs", {
  id: uuid("id").defaultRandom().primaryKey(),
  question: text("question").notNull(),
  answer: text("answer").notNull().default(""),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const courses = pgTable(
  "courses",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    duration: text("duration").notNull().default(""),
    eligibility: text("eligibility").notNull().default(""),
    feeText: text("fee_text").notNull().default(""),
    outline: text("outline").notNull().default(""),
    nextBatch: text("next_batch").notNull().default(""),
    sortOrder: integer("sort_order").notNull().default(0),
    published: boolean("published").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("courses_published_sort_idx").on(table.published, table.sortOrder)],
);

export const enquiries = pgTable(
  "enquiries",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    phone: text("phone").notNull(),
    email: text("email").notNull(),
    courseId: uuid("course_id").references(() => courses.id, { onDelete: "restrict" }),
    courseLabel: text("course_label").notNull(),
    message: text("message").notNull().default(""),
    consentAt: timestamp("consent_at", { withTimezone: true }).notNull(),
    status: enquiryStatus("status").notNull().default("new"),
    ipHash: text("ip_hash").notNull().default(""),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("enquiries_created_idx").on(desc(table.createdAt)),
    index("enquiries_status_created_idx").on(table.status, desc(table.createdAt)),
  ],
);

export const enquiryRateLimits = pgTable("enquiry_rate_limits", {
  bucketKey: text("bucket_key").primaryKey(),
  windowStart: timestamp("window_start", { withTimezone: true }).notNull(),
  count: integer("count").notNull().default(0),
});
