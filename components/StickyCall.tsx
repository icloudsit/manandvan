import Link from "next/link";
import { SITE, telHref } from "@/lib/site";
import { Phone, WhatsApp } from "./icons";

export function StickyCall() {
  return (
    <div className="sticky-call">
      <a href={telHref()} className="sticky-btn sticky-btn-call">
        <Phone size={20} /> Call now
      </a>
      <a
        href={SITE.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="sticky-btn sticky-btn-whatsapp"
      >
        <WhatsApp size={20} /> WhatsApp
      </a>
      <Link href="/contact" className="sticky-btn sticky-btn-quote">
        Get a quote
      </Link>
    </div>
  );
}
