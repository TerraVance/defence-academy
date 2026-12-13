import "server-only";
import { Pool as NeonPool, neon } from "@neondatabase/serverless";
import { drizzle as drizzleHttp } from "drizzle-orm/neon-http";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-serverless";
import { drizzle as drizzlePg, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "@/drizzle/schema";

export type Database = NodePgDatabase<typeof schema>;

function createDatabase(): Database {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");

  if (url.includes(".neon.tech")) {
    return drizzleHttp(neon(url), { schema }) as unknown as Database;
  }

  const pool = new Pool({ connectionString: url, max: 5 });
  return drizzlePg(pool, { schema });
}

const globalForDb = globalThis as unknown as { db?: Database };

export const db = globalForDb.db ?? createDatabase();

if (process.env.NODE_ENV !== "production") globalForDb.db = db;

export async function withTransaction<T>(fn: (tx: Database) => Promise<T>): Promise<T> {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");

  if (url.includes(".neon.tech")) {
    const pool = new NeonPool({ connectionString: url });
    const neonDb = drizzleNeon(pool, { schema });
    try {
      return await neonDb.transaction(async (tx) => fn(tx as unknown as Database));
    } finally {
      await pool.end();
    }
  }

  return db.transaction(async (tx) => fn(tx as Database));
}
