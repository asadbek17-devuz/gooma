import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact/schema";
import { sendContact } from "@/server/contact/sendContact";
import { checkRateLimit } from "@/server/contact/rateLimit";
import { siteUrl } from "@/server/env";

const MAX_BYTES = 10 * 1024;
const MIN_ELAPSED_MS = 2000;

function fail(code: string, status: number) {
  return NextResponse.json({ ok: false, code }, { status });
}

function allowedOrigins(request: Request): Set<string> {
  const origins = new Set<string>([
    new URL(siteUrl).origin,
    new URL(request.url).origin,
  ]);
  if (process.env.NODE_ENV !== "production") {
    origins.add("http://localhost:3000");
    origins.add("http://127.0.0.1:3000");
  }
  return origins;
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const first = forwarded?.split(",")[0]?.trim();
  if (first) return first;
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type")?.split(";")[0]?.trim();
  if (contentType !== "application/json") {
    return fail("unsupported-media-type", 415);
  }

  const origin = request.headers.get("origin");
  if (!origin || !allowedOrigins(request).has(origin)) {
    return fail("forbidden", 403);
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BYTES) {
    return fail("payload-too-large", 413);
  }

  let text: string;
  try {
    text = await request.text();
  } catch {
    return fail("invalid", 400);
  }

  if (new TextEncoder().encode(text).byteLength > MAX_BYTES) {
    return fail("payload-too-large", 413);
  }

  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return fail("invalid", 400);
  }

  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    return fail("invalid", 400);
  }

  const possibleHoneypot = (raw as { website?: unknown }).website;
  if (typeof possibleHoneypot === "string" && possibleHoneypot.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return fail("invalid", 400);
  }

  const elapsed = Date.now() - parsed.data.startedAt;
  if (elapsed < MIN_ELAPSED_MS) {
    return fail("invalid", 400);
  }

  const ip = clientIp(request);
  const allowed = await checkRateLimit(ip);
  if (!allowed) {
    const response = fail("rate-limited", 429);
    response.headers.set("Retry-After", "600");
    return response;
  }

  try {
    await sendContact({
      name: parsed.data.name,
      contact: parsed.data.contact,
      message: parsed.data.message,
    });
  } catch (error) {
    console.error("contact: sendContact failed", error);
    return fail("server", 500);
  }

  return NextResponse.json({ ok: true });
}
