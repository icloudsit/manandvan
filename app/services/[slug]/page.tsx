import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { AREAS, SERVICES } from "@/lib/data";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { QuoteForm } from "@/components/QuoteForm";
import { CtaBanner } from "@/components/CtaBanner";
import { ArrowRight, Check, ServiceIcon } from "@/components/icons";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = SERVICES.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ])}
      />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <Breadcrumbs
            items={[{ name: "Services", href: "/services" }, { name: service.name }]}
          />
          <h1>{service.name} in Oxford &amp; Oxfordshire</h1>
          <p>{service.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="split-media">
            <Image
              src={service.image}
              alt={`${service.name} in Oxford and Oxfordshire`}
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
          <div className="split-content">
            <span className="eyebrow">
              <ServiceIcon name={service.icon} size={16} /> Our service
            </span>
            <h2>Why choose our {service.name.toLowerCase()}?</h2>
            <ul className="check-list">
              {service.features.map((f) => (
                <li key={f}>
                  <Check size={20} /> {f}
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn btn-primary">
              Get a free quote <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="contact-grid">
            <div>
              <div className="section-head">
                <span className="eyebrow">What&apos;s included</span>
                <h2>Everything you get</h2>
                <p>No hidden extras — just a professional, fully-equipped move.</p>
              </div>
              <ul className="check-list">
                {service.includes.map((i) => (
                  <li key={i}>
                    <Check size={20} /> {i}
                  </li>
                ))}
              </ul>
            </div>
            <QuoteForm compact />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Other services</span>
            <h2>You might also need</h2>
          </div>
          <div className="services-grid">
            {others.map((s) => (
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
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <p style={{ color: "var(--muted)", marginBottom: 8 }}>
              We cover all of Oxfordshire — including {AREAS.slice(0, 6).map((a) => a.name).join(", ")} and beyond.
            </p>
            <Link href="/areas" className="btn btn-outline">
              View all areas <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner
        title={`Ready for your ${service.name.toLowerCase()}?`}
        subtitle="Call us now for a free, no-obligation quote — we're open 7 days a week."
      />
    </>
  );
}
