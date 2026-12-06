import "server-only";
import { env } from "@/server/env";

const LIMIT = 5;
const WINDOW_SECONDS = 600;

type Bucket = { count: number; reset: number };

const globalStore = globalThis as typeof globalThis & {
  __goomaRateLimit?: Map<string, Bucket>;
};

const store = globalStore.__goomaRateLimit ?? new Map<string, Bucket>();
globalStore.__goomaRateLimit = store;

function memoryLimit(ip: string): boolean {
  const now = Date.now();

  if (store.size > 5000) {
    for (const [key, value] of store) {
      if (value.reset <= now) store.delete(key);
    }
  }

  const bucket = store.get(ip);

  if (!bucket || bucket.reset <= now) {
    store.set(ip, { count: 1, reset: now + WINDOW_SECONDS * 1000 });
    return true;
  }

  if (bucket.count >= LIMIT) return false;
  bucket.count += 1;
  return true;
}

async function upstashLimit(ip: string): Promise<boolean | null> {
  const { UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: token } = env;
  if (!url || !token) return null;

  try {
    const response = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", `gooma:contact:${ip}`],
        ["EXPIRE", `gooma:contact:${ip}`, WINDOW_SECONDS, "NX"],
      ]),
      signal: AbortSignal.timeout(3000),
    });

    if (!response.ok) {
      console.error("rateLimit: upstash request failed", response.status);
      return null;
    }

    const data = (await response.json()) as Array<{ result?: number }>;
    const count = data[0]?.result;
    if (typeof count !== "number") return null;
    return count <= LIMIT;
  } catch {
    console.error("rateLimit: upstash unavailable, using memory fallback");
    return null;
  }
}

export async function checkRateLimit(ip: string): Promise<boolean> {
  const remote = await upstashLimit(ip);
  if (remote !== null) return remote;
  return memoryLimit(ip);
}
