"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";
import { CheckCircle, Phone } from "./icons";

const SERVICE_OPTIONS = [
  "Man and Van",
  "House Removals",
  "Office & Commercial Removals",
  "Student Moves",
  "Furniture & Large Items",
  "Small Move / Single Item",
  "Packing Services",
  "Storage",
];

type Status = "idle" | "loading" | "success" | "error";

export function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    from: "",
    to: "",
    date: "",
    service: SERVICE_OPTIONS[0],
    details: "",
    website: "",
  });

  function update(field: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function openMailto() {
    const subject = `Quote request — ${form.service}`;
    const body = [
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email || "—"}`,
      `From: ${form.from || "—"}`,
      `To: ${form.to || "—"}`,
      `Preferred date: ${form.date || "Flexible"}`,
      `Service: ${form.service}`,
      ``,
      `Details: ${form.details || "—"}`,
    ].join("\n");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Honeypot — bots fill hidden fields; pretend success without sending.
    if (form.website) {
      setStatus("success");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({ ok: false }));
      if (data && data.ok) {
        setStatus("success");
      } else {
        openMailto();
        setStatus("error");
      }
    } catch {
      openMailto();
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="form-success">
        <CheckCircle size={40} />
        <h3>Thank you!</h3>
        <p>
          Your quote request has been sent. We&apos;ll get back to you by email or
          phone shortly.
        </p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="form-success">
        <CheckCircle size={40} />
        <h3>Thank you!</h3>
        <p>
          We&apos;ve opened your email app with your details ready to send — or
          call us directly on{" "}
          <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a>.
        </p>
      </div>
    );
  }

  return (
    <form className={`quote-form ${compact ? "quote-form-compact" : ""}`} onSubmit={handleSubmit}>
      {/* Honeypot — hidden from humans, catches bots */}
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={(e) => update("website", e.target.value)}
        className="hp-field"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className="form-grid">
        <label className="field">
          <span>Your name *</span>
          <input
            type="text"
            required
            placeholder="Jane Smith"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
          />
        </label>
        <label className="field">
          <span>Phone *</span>
          <input
            type="tel"
            required
            placeholder="07…"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
        </label>
        <label className="field">
          <span>Email</span>
          <input
            type="email"
            placeholder="you@email.com"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
          />
        </label>
        <label className="field">
          <span>Service</span>
          <select value={form.service} onChange={(e) => update("service", e.target.value)}>
            {SERVICE_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Moving from (postcode)</span>
          <input
            type="text"
            placeholder="OX1…"
            value={form.from}
            onChange={(e) => update("from", e.target.value)}
          />
        </label>
        <label className="field">
          <span>Moving to (postcode)</span>
          <input
            type="text"
            placeholder="OX2…"
            value={form.to}
            onChange={(e) => update("to", e.target.value)}
          />
        </label>
        <label className="field">
          <span>Preferred date</span>
          <input
            type="date"
            value={form.date}
            onChange={(e) => update("date", e.target.value)}
          />
        </label>
        <label className="field field-full">
          <span>Details of your move</span>
          <textarea
            rows={compact ? 3 : 4}
            placeholder="Roughly what are you moving and how much? Any stairs or parking notes?"
            value={form.details}
            onChange={(e) => update("details", e.target.value)}
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={status === "loading"}>
          <Phone size={18} /> {status === "loading" ? "Sending…" : "Get my free quote"}
        </button>
        <span className="form-hint">No spam, no obligation — just a clear price.</span>
      </div>
    </form>
  );
}
