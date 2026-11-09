import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { SITE_CONFIG } from "./config";

const GATEWAY_URL = "https://connector-gateway.lovable.dev/resend";

const contactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  topic: z.string().trim().min(1).max(120),
  language: z.string().trim().max(40),
  message: z.string().trim().min(1).max(5000),
});

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const lovableKey = process.env["LOVABLE_API_KEY"];
    const resendKey = process.env["RESEND_API_KEY"];
    if (!lovableKey || !resendKey) throw new Error("Email sending is not configured");

    const rows: [string, string][] = [
      ["Name", data.name],
      ["Email", data.email],
      ["Topic", data.topic],
      ["Language", data.language],
    ];
    const html = `
      <div style="font-family:Arial,sans-serif;font-size:15px;color:#0e0c0d">
        <h2 style="margin:0 0 16px">New message from the AmorLumen website</h2>
        <table cellpadding="6" style="border-collapse:collapse">
          ${rows.map(([k, v]) => `<tr><td style="font-weight:bold;vertical-align:top">${k}</td><td>${escapeHtml(v)}</td></tr>`).join("")}
        </table>
        <p style="font-weight:bold;margin:20px 0 6px">Message</p>
        <p style="white-space:pre-wrap;margin:0">${escapeHtml(data.message)}</p>
      </div>`;
    const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\nMessage:\n${data.message}`;

    const res = await fetch(`${GATEWAY_URL}/emails`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${lovableKey}`,
        "X-Connection-Api-Key": resendKey,
      },
      body: JSON.stringify({
        from: SITE_CONFIG.emailFrom,
        to: [SITE_CONFIG.contactEmail],
        reply_to: data.email,
        subject: `New message from the AmorLumen website: ${data.topic}`,
        html,
        text,
      }),
    });
    if (!res.ok) {
      const body = await res.text();
      console.error(`Resend request failed [${res.status}]: ${body}`);
      throw new Error(`Email could not be sent [${res.status}]`);
    }
    return { ok: true as const };
  });
