import { NextResponse, type NextRequest } from "next/server";
import { escapeHtml, normalize, validate } from "@/lib/contact";

/**
 * Contact endpoint.
 *
 * Delivery uses the Resend HTTP API when these server-only env vars are set:
 *   RESEND_API_KEY      – API key (never exposed to the browser)
 *   CONTACT_TO_EMAIL    – where enquiries are delivered, e.g. hello@sylphcorps.com
 *   CONTACT_FROM_EMAIL  – verified sender, e.g. "SylphCorps Website <web@sylphcorps.com>"
 *
 * Without them the endpoint answers 503 and the form tells the visitor to
 * email directly — it never pretends a message was sent.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 3000;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function json(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: NextRequest) {
  // Same-origin check: reject cross-site form posts.
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return json(403, { ok: false, error: "forbidden" });
  }

  if (!req.headers.get("content-type")?.includes("application/json")) {
    return json(415, { ok: false, error: "unsupported_media_type" });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return json(429, { ok: false, error: "rate_limited" });

  let raw: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > 20_000) return json(413, { ok: false, error: "too_large" });
    raw = JSON.parse(text);
  } catch {
    return json(400, { ok: false, error: "invalid_json" });
  }

  // Spam traps: hidden honeypot field and a minimum time-to-fill.
  const startedAt = Number(raw.startedAt);
  const honeypot = typeof raw.website === "string" && raw.website.trim() !== "";
  const tooFast = !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS;
  if (honeypot || tooFast) {
    // Respond like a rejection without revealing which trap fired.
    return json(400, { ok: false, error: "rejected" });
  }

  const input = normalize(raw);
  const errors = validate(input);
  if (Object.keys(errors).length) return json(422, { ok: false, error: "invalid", fields: errors });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return json(503, { ok: false, error: "not_configured" });
  }

  const rows: [string, string][] = [
    ["Name", input.name],
    ["Email", input.email],
    ["Company", input.company || "—"],
    ["Project type", input.projectType],
    ["Budget", input.budget || "—"],
  ];
  const html = `
    <h2 style="font-family:sans-serif">New project enquiry</h2>
    <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td>${escapeHtml(v)}</td></tr>`).join("")}
    </table>
    <p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(input.description)}</p>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${input.description}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: input.email,
        subject: `New enquiry: ${input.projectType} — ${input.name}`,
        html,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[contact] delivery failed", res.status, await res.text().catch(() => ""));
      return json(502, { ok: false, error: "delivery_failed" });
    }
  } catch (err) {
    console.error("[contact] delivery error", err);
    return json(502, { ok: false, error: "delivery_failed" });
  }

  return json(200, { ok: true });
}
