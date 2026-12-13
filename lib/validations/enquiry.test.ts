import assert from "node:assert/strict";
import test from "node:test";
import { enquirySchema, enquiryScreen1Schema, normalisePhone } from "./enquiry";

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
