import assert from "node:assert/strict";
import test from "node:test";
import {
  buildWhatsAppEnquiryUrl,
  enquiryDetailsSchema,
  enquirySchema,
  enquiryScreen1Schema,
  normalisePhone,
} from "./enquiry";

test("normalisePhone strips spaces, a leading 0, and +91", () => {
  assert.equal(normalisePhone("98765 43210"), "9876543210");
  assert.equal(normalisePhone("09876543210"), "9876543210");
  assert.equal(normalisePhone("+91 98765 43210"), "9876543210");
  assert.equal(normalisePhone("98765-43210"), "9876543210");
});

test("screen 1 accepts a mobile and rejects a landline shape", () => {
  const good = enquiryScreen1Schema.safeParse({
    name: " Asha ",
    phone: "+91 98765 43210",
    courseId: "unsure",
  });
  assert.equal(good.success, true);
  if (good.success) assert.equal(good.data.phone, "9876543210");

  const bad = enquiryScreen1Schema.safeParse({
    name: "Asha",
    phone: "1234567890",
    courseId: "unsure",
  });
  assert.equal(bad.success, false);
});

test("email is trimmed and lowercased", () => {
  const parsed = enquirySchema.safeParse({
    name: "Asha",
    phone: "9876543210",
    courseId: "unsure",
    email: " Parent@Example.COM ",
    message: "",
    consent: true,
    turnstileToken: "token",
  });
  assert.equal(parsed.success, true);
  if (parsed.success) assert.equal(parsed.data.email, "parent@example.com");
});

test("consent must be true", () => {
  const parsed = enquirySchema.safeParse({
    name: "Asha",
    phone: "9876543210",
    courseId: "unsure",
    email: "parent@example.com",
    message: "",
    consent: false,
    turnstileToken: "token",
  });
  assert.equal(parsed.success, false);
});

test("buildWhatsAppEnquiryUrl targets +91 87666 43012 with candidate details", () => {
  const parsed = enquiryDetailsSchema.parse({
    name: "Aarav Patil",
    phone: "+91 98765 43210",
    courseId: "unsure",
    email: "Aarav@Example.com",
    message: "Interested in 2027 NDA batch",
  });
  const url = buildWhatsAppEnquiryUrl({
    name: parsed.name,
    phone: parsed.phone,
    courseLabel: "NDA / Naval Academy",
    email: parsed.email,
    message: parsed.message,
  });

  const parsedUrl = new URL(url);
  assert.equal(parsedUrl.origin, "https://wa.me");
  assert.equal(parsedUrl.pathname, "/918766643012");
  const text = parsedUrl.searchParams.get("text") ?? "";
  assert.match(text, /Name: Aarav Patil/);
  assert.match(text, /Mobile: \+91 9876543210/);
  assert.match(text, /Course: NDA \/ Naval Academy/);
  assert.match(text, /Email: aarav@example\.com/);
  assert.match(text, /Note: Interested in 2027 NDA batch/);
});

test("buildWhatsAppEnquiryUrl omits Note line when message is empty", () => {
  const url = buildWhatsAppEnquiryUrl({
    name: "Aarav Patil",
    phone: "9876543210",
    courseLabel: "Not sure yet",
    email: "aarav@example.com",
    message: "",
  });
  const text = new URL(url).searchParams.get("text") ?? "";
  assert.doesNotMatch(text, /Note:/);
});
