import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { resolve } from "node:path";
import { neon } from "@neondatabase/serverless";
import { hashPassword } from "better-auth/crypto";
import { eq } from "drizzle-orm";
import { drizzle as drizzleHttp } from "drizzle-orm/neon-http";
import { drizzle as drizzlePg } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

function loadEnv(file: string) {
  try {
    const text = readFileSync(resolve(file), "utf8");
    for (const line of text.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const splitAt = trimmed.indexOf("=");
      if (splitAt === -1) continue;
      const key = trimmed.slice(0, splitAt);
      let value = trimmed.slice(splitAt + 1);
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (process.env[key] === undefined) process.env[key] = value;
    }
  } catch {
    // The host environment can supply these instead of a file.
  }
}

loadEnv(".env.local");

async function main() {
const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD;
if (!email || !password) {
  console.error("Set ADMIN_EMAIL and ADMIN_PASSWORD, then run the seed again.");
  process.exit(1);
}

const { account, user } = await import("../drizzle/auth-schema");
const { academyProfile, courses, faqs } = await import("../drizzle/schema");
const { guideCourses, guideFaqs, guideProfile } = await import("./guide-copy");

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error("Set DATABASE_URL, then run the seed again.");
  process.exit(1);
}

const schema = { account, user, academyProfile, courses, faqs };
const pool = databaseUrl.includes(".neon.tech") ? undefined : new Pool({ connectionString: databaseUrl });
const db = pool
  ? drizzlePg(pool, { schema })
  : drizzleHttp(neon(databaseUrl), { schema });

const [existingUser] = await db.select({ id: user.id }).from(user).where(eq(user.email, email)).limit(1);
if (!existingUser) {
  const id = randomUUID();
  await db.insert(user).values({
    id,
    name: "Admin",
    email,
    emailVerified: true,
  });
  await db.insert(account).values({
    id: randomUUID(),
    accountId: id,
    providerId: "credential",
    userId: id,
    password: await hashPassword(password),
  });
  console.log("Admin user created.");
} else {
  console.log("Admin user already exists. Password left unchanged.");
}

const [profile] = await db.select({ id: academyProfile.id }).from(academyProfile).limit(1);
if (!profile) {
  await db.insert(academyProfile).values(guideProfile);
  console.log("Academy profile inserted.");
}

const [course] = await db.select({ id: courses.id }).from(courses).limit(1);
if (!course) {
  await db.insert(courses).values(guideCourses.map((row) => ({ ...row, published: true })));
  console.log("Courses inserted.");
}

const [faq] = await db.select({ id: faqs.id }).from(faqs).limit(1);
if (!faq) {
  await db.insert(faqs).values(guideFaqs.map((row, index) => ({ ...row, sortOrder: index })));
  console.log("Questions inserted.");
}

await pool?.end();
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "Seed failed.");
  process.exit(1);
});
