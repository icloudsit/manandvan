import Link from "next/link";
import { SITE, hoursSummary, telHref } from "@/lib/site";
import { AREAS, SERVICES } from "@/lib/data";
import { Clock, Facebook, Instagram, Mail, MapPin, Phone, Truck, WhatsApp } from "./icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col footer-brand">
          <Link href="/" className="brand brand-light">
            <span className="brand-mark">
              <Truck size={22} />
            </span>
            <span className="brand-text">
              <span className="brand-name">Man &amp; Van</span>
              <span className="brand-sub">Oxfordshire</span>
            </span>
          </Link>
          <p className="footer-about">
            Friendly, fully-insured man and van, house removals, office moves and
            student moves across Oxford and the whole of Oxfordshire. Open 7 days a
            week.
          </p>
          <div className="footer-social">
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <WhatsApp size={18} />
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <Facebook size={18} />
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram size={18} />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Services</h3>
          <ul className="footer-links">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Areas We Cover</h3>
          <ul className="footer-links footer-links-two">
            {AREAS.slice(0, 12).map((a) => (
              <li key={a.slug}>
                <Link href={`/areas/${a.slug}`}>{a.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/areas">View all areas →</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Get in touch</h3>
          <ul className="footer-contact">
            <li>
              <MapPin size={18} />
              <span>{SITE.fullAddress}</span>
            </li>
            <li>
              <Phone size={18} />
              <a href={telHref()}>{SITE.phone}</a>
            </li>
            <li>
              <Mail size={18} />
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              <Clock size={18} />
              <span>{hoursSummary()}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <div className="footer-legal">
            <Link href="/about">About</Link>
            <Link href="/reviews">Reviews</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/faq">FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
