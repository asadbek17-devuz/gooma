import "server-only";
import { env } from "@/server/env";
import type { ContactPayload } from "@/lib/contact/schema";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export type ContactMessage = Pick<ContactPayload, "name" | "contact" | "message">;

export async function sendContact(contact: ContactMessage): Promise<void> {
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) {
    throw new Error("Telegram is not configured");
  }

  const lines = [
    "<b>Yangi xabar — Gooma</b>",
    "",
    `<b>Ism:</b> ${escapeHtml(contact.name)}`,
    `<b>Aloqa:</b> ${escapeHtml(contact.contact)}`,
    "",
    `<b>Xabar:</b>`,
    escapeHtml(contact.message),
  ];

  const response = await fetch(
    `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: env.TELEGRAM_CHAT_ID,
        text: lines.join("\n"),
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(8000),
    },
  );

  if (!response.ok) {
    console.error("sendContact: telegram request failed", response.status);
    throw new Error("Telegram request failed");
  }
}
