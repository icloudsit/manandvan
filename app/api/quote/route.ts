import { NextResponse } from "next/server";

// Serverless API route that sends the quote request to the business inbox.
// Uses the Resend REST API (https://resend.com). Set RESEND_API_KEY (and
// optionally TO_EMAIL / FROM_EMAIL) in .env.local. If the key is missing,
// the route responds with `ok: false` and the form falls back to mailto:.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type QuoteBody = {
  name?: string;
  phone?: string;
  email?: string;
  from?: string;
  to?: string;
  date?: string;
  service?: string;
  details?: string;
  website?: string; // honeypot
};

export async function POST(request: Request) {
  let body: QuoteBody = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields — pretend to succeed without sending.
  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  const name = (body.name ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const email = (body.email ?? "").trim();

  if (!name || !phone) {
    return NextResponse.json(
      { ok: false, error: "Name and phone number are required." },
      { status: 400 },
    );
  }

  const toEmail = process.env.TO_EMAIL || "info@manandvanoxfordshire.co.uk";
  const fromEmail = process.env.FROM_EMAIL || "info@manandvanoxfordshire.co.uk";
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { ok: false, error: "Email sending is not configured yet." },
      { status: 503 },
    );
  }

  const subject = `New quote request — ${body.service || "General enquiry"}`;
  const text = [
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email || "—"}`,
    `Moving from: ${body.from || "—"}`,
    `Moving to: ${body.to || "—"}`,
    `Preferred date: ${body.date || "Flexible"}`,
    `Service: ${body.service || "—"}`,
    ``,
    `Details:`,
    body.details?.trim() || "—",
  ].join("\n");

  const payload: Record<string, unknown> = {
    from: `Man and Van Oxfordshire <${fromEmail}>`,
    to: [toEmail],
    subject,
    text,
  };
  if (email) payload.reply_to = email;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, error: "Email service error." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Email service error." },
      { status: 502 },
    );
  }
}
