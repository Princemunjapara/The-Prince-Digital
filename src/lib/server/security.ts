import { createHash, randomUUID } from "node:crypto";
import { getServerEnv } from "@/lib/server/env";

export function hashIp(ip: string | null | undefined) {
  if (!ip) return null;
  const salt = getServerEnv().RATE_LIMIT_SALT || "tpd-dev-salt";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

export function getRequestIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || null;
  }
  return request.headers.get("x-real-ip");
}

export function getUserAgent(request: Request) {
  return request.headers.get("user-agent");
}

/** Soft origin check for browser form posts. */
export function assertSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return;
  const { NEXT_PUBLIC_APP_URL, NEXT_PUBLIC_SITE_URL } = getServerEnv();
  const allowed = [NEXT_PUBLIC_APP_URL, NEXT_PUBLIC_SITE_URL, "http://localhost:3000"]
    .filter(Boolean)
    .map((value) => {
      try {
        return new URL(value!).origin;
      } catch {
        return null;
      }
    })
    .filter(Boolean);

  if (allowed.length === 0) return;
  if (!allowed.includes(origin)) {
    throw new Error("INVALID_ORIGIN");
  }
}

export function newIdempotencyKey() {
  return randomUUID();
}
