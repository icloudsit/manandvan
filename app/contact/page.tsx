import type { Metadata } from "next";
import { SITE, hoursSummary, telHref } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { Clock, Mail, MapPin, Phone, WhatsApp } from "@/components/icons";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us | Get a Free Quote — Man and Van Oxfordshire",
  description:
    "Contact Man and Van Oxfordshire for a free quote. Call 07733 154444, email info@manandvanoxfordshire.co.uk or visit us in Summertown, Oxford. Open 7 days a week.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">Contact us</span>
          <h1>Get a free, no-obligation quote</h1>
          <p>
            Call, email or send us the details of your move below — we&apos;ll get
            back to you quickly with a clear, fixed price.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-cards">
            <div className="contact-card">
              <span className="contact-icon">
                <Phone size={22} />
              </span>
              <div>
                <h3>Call us</h3>
                <p>
                  <a href={telHref()}>{SITE.phone}</a>
                </p>
                <p>Open 7 days a week</p>
              </div>
            </div>
            <div className="contact-card">
              <span className="contact-icon">
                <Mail size={22} />
              </span>
              <div>
                <h3>Email us</h3>
                <p>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </p>
              </div>
            </div>
            <div className="contact-card">
              <span className="contact-icon">
                <WhatsApp size={22} />
              </span>
              <div>
                <h3>WhatsApp</h3>
                <p>
                  <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
                    Message us on WhatsApp
                  </a>
                </p>
              </div>
            </div>
            <div className="contact-card">
              <span className="contact-icon">
                <MapPin size={22} />
              </span>
              <div>
                <h3>Find us</h3>
                <p>{SITE.fullAddress}</p>
              </div>
            </div>
            <div className="contact-card">
              <span className="contact-icon">
                <Clock size={22} />
              </span>
              <div>
                <h3>Opening hours</h3>
                <p>Mon–Sat: 8am–9:30pm</p>
                <p>Sunday: 9am–5pm</p>
              </div>
            </div>
          </div>

          <div className="map-frame">
            <iframe
              src={SITE.mapEmbed}
              title="Man and Van Oxfordshire location map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="section-head center">
            <span className="eyebrow">Request a quote</span>
            <h2>Tell us about your move</h2>
            <p>
              Fill in the form and we&apos;ll get back to you with a clear price — no
              spam, no obligation.
            </p>
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
