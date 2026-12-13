import Link from "next/link";
import { SITE, telHref } from "@/lib/site";
import { Phone } from "./icons";

export function CtaBanner({
  title = "Ready to book your move?",
  subtitle = "Get a free, no-obligation quote today. Call us or request a quote and we'll get back to you quickly.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="cta-banner">
      <div className="container cta-inner">
        <div className="cta-text">
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <div className="cta-actions">
          <a href={telHref()} className="btn btn-light">
            <Phone size={18} /> Call {SITE.phone}
          </a>
          <Link href="/contact" className="btn btn-outline-light">
            Request a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
