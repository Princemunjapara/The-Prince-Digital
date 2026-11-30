import { createHash } from "node:crypto";
import { getServerEnv, hasUpstashRateLimit } from "@/lib/server/env";

type RateLimitResult = {
  success: boolean;
  remaining: number;
  resetAt: number;
};

type Bucket = {
  count: number;
  resetAt: number;
};

/**
 * In-memory rate limiter for local development only.
 * For distributed/production deployments, configure UPSTASH_REDIS_REST_URL
 * and UPSTASH_REDIS_REST_TOKEN. Without Upstash, limits are per-process and
 * reset on deploy/restart.
 */
const memoryBuckets = new Map<string, Bucket>();

async function upstashLimit(
  key: string,
  limit: number,
  windowMs: number,
): Promise<RateLimitResult> {
  const env = getServerEnv();
  const url = env.UPSTASH_REDIS_REST_URL!;
  const token = env.UPSTASH_REDIS_REST_TOKEN!;
  const bucketKey = `rl:${key}`;
  const now = Date.now();
  const windowSec = Math.ceil(windowMs / 1000);

  const incrRes = await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify([
      ["INCR", bucketKey],
      ["EXPIRE", bucketKey, windowSec, "NX"],
      ["PTTL", bucketKey],
    ]),
  });

  if (!incrRes.ok) {
    throw new Error("UPSTASH_RATE_LIMIT_FAILED");
  }

  const payload = (await incrRes.json()) as Array<{ result: number }>;
  const count = Number(payload[0]?.result ?? 0);
  const pttl = Number(payload[2]?.result ?? windowMs);
  const resetAt = now + (pttl > 0 ? pttl : windowMs);

  return {
    success: count <= limit,
    remaining: Math.max(0, limit - count),
    resetAt,
  };
}

function memoryLimit(
  key: string,
  limit: number,
  windowMs: number,
): RateLimitResult {
  const now = Date.now();
  const existing = memoryBuckets.get(key);
  if (!existing || existing.resetAt <= now) {
    const resetAt = now + windowMs;
    memoryBuckets.set(key, { count: 1, resetAt });
    return { success: true, remaining: limit - 1, resetAt };
  }

  existing.count += 1;
  memoryBuckets.set(key, existing);
  return {
    success: existing.count <= limit,
    remaining: Math.max(0, limit - existing.count),
    resetAt: existing.resetAt,
  };
}

export async function enforceRateLimit(input: {
  key: string;
  limit: number;
  windowMs: number;
}) {
  const hashedKey = createHash("sha256").update(input.key).digest("hex");
  const result = hasUpstashRateLimit()
    ? await upstashLimit(hashedKey, input.limit, input.windowMs)
    : memoryLimit(hashedKey, input.limit, input.windowMs);

  if (!result.success) {
    throw new Error("RATE_LIMITED");
  }

  return result;
}
