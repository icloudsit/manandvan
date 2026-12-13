import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { SERVICES } from "@/lib/data";
import { CtaBanner } from "@/components/CtaBanner";
import { ArrowRight, ServiceIcon } from "@/components/icons";

export const metadata: Metadata = buildMetadata({
  title: "Removal & Man and Van Services in Oxford & Oxfordshire",
  description:
    "Explore our removal and man and van services in Oxford and Oxfordshire — house removals, office moves, student moves, furniture removals, small moves, packing and storage.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">Our services</span>
          <h1>Removal &amp; man and van services</h1>
          <p>
            From a single sofa to a full house move, we offer a complete range of
            affordable, fully-insured services across Oxford and Oxfordshire.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-grid">
            {SERVICES.map((s) => (
              <Link href={`/services/${s.slug}`} className="service-card" key={s.slug}>
                <span className="service-icon">
                  <ServiceIcon name={s.icon} size={26} />
                </span>
                <h3>{s.name}</h3>
                <p>{s.short}</p>
                <span className="card-link">
                  Learn more <ArrowRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
