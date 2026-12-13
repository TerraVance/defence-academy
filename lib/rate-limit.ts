import "server-only";
import { createHash } from "node:crypto";

function digest(value: string): string {
  const pepper = process.env.RATE_LIMIT_PEPPER;
  if (!pepper) throw new Error("RATE_LIMIT_PEPPER is not set");
  return createHash("sha256").update(pepper + value).digest("hex");
}

export function phoneBucket(phone: string): string {
  return `phone:${digest(phone)}`;
}

export function ipBucket(ip: string): string {
  return `ip:${digest(ip)}`;
}

export function ipHash(ip: string): string {
  return digest(ip);
}
