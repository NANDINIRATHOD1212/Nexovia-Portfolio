import { NextResponse } from "next/server";
import { sendEmail } from "@/lib/email";
import { isRateLimited } from "@/lib/rate-limit";
import { enquirySubject, formatEnquiry, isEnquiryKind, validateEnquiry } from "@/lib/validation";

const MAX_BODY = 12_000;
const MIN_FILL_TIME_MS = 1500;

const fail = (error: string, status: number, extra: object = {}) =>
  NextResponse.json({ ok: false, error, ...extra }, { status });

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === (request.headers.get("x-forwarded-host") ?? request.headers.get("host"));
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return fail("forbidden", 403);

  const raw = await request.text();
  if (raw.length > MAX_BODY) return fail("too_large", 413);

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return fail("invalid", 400);
    body = parsed as Record<string, unknown>;
  } catch {
    return fail("invalid", 400);
  }

  const { kind, website, elapsed } = body;
  if (!isEnquiryKind(kind)) return fail("invalid", 400);

  // Spam checks: a field people never see, and a minimum time to fill in the form
  if (website || typeof elapsed !== "number" || elapsed < MIN_FILL_TIME_MS) return fail("rejected", 400);

  const { values, errors, valid } = validateEnquiry(kind, body);
  if (!valid) return fail("validation", 422, { errors });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (isRateLimited(ip)) return fail("rate_limited", 429);

  const result = await sendEmail({
    subject: enquirySubject(kind, values),
    text: formatEnquiry(kind, values),
    replyTo: values.email,
  });
  if (result === "sent") return NextResponse.json({ ok: true });
  return fail(result, result === "not_configured" ? 503 : 502);
}
