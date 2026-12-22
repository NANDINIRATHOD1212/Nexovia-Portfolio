import "server-only";
import { site } from "@/content/site";

type Email = { subject: string; text: string; replyTo: string };
export type EmailResult = "sent" | "not_configured" | "failed";

/** Sends one plain-text email through Resend's HTTP API. */
export async function sendEmail({ subject, text, replyTo }: Email): Promise<EmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[enquiry] RESEND_API_KEY is not set, so this enquiry was not emailed.");
    return "not_configured";
  }
  try {
    const response = await fetch(`${process.env.RESEND_API_URL || "https://api.resend.com"}/emails`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM || "Nexovia Website <onboarding@resend.dev>",
        to: [process.env.ENQUIRY_TO || site.email],
        reply_to: replyTo,
        subject,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return "sent";
    console.error(
      "[enquiry] Resend rejected the email:",
      response.status,
      (await response.text()).slice(0, 300),
    );
  } catch (error) {
    console.error("[enquiry] Could not reach Resend:", error instanceof Error ? error.message : error);
  }
  return "failed";
}
