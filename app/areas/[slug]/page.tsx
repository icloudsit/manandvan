import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { AREAS, IMAGES, SERVICES } from "@/lib/data";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { ArrowRight, Check, MapPin, ServiceIcon } from "@/components/icons";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return AREAS.map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = AREAS.find((a) => a.slug === slug);
  if (!area) return {};
  return buildMetadata({
    title: `Man and Van ${area.name} | Removals ${area.name}, Oxfordshire`,
    description: `Affordable, fully-insured man and van and removals in ${area.name}, Oxfordshire. House moves, furniture removals, student moves and more. Call 07733 154444.`,
    path: `/areas/${area.slug}`,
    image: IMAGES.hero,
  });
}

export default async function AreaPage({ params }: Props) {
  const { slug } = await params;
  const area = AREAS.find((a) => a.slug === slug);
  if (!area) notFound();

  const others = AREAS.filter((a) => a.slug !== slug).slice(0, 12);

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          slug: area.slug,
          name: `Man and Van ${area.name}`,
          short: area.blurb,
          metaTitle: `Man and Van ${area.name}`,
          metaDescription: `Affordable man and van and removals in ${area.name}, Oxfordshire.`,
          intro: area.blurb,
          features: [],
          includes: [],
          image: IMAGES.hero,
          icon: "truck",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Areas", path: "/areas" },
          { name: area.name, path: `/areas/${area.slug}` },
        ])}
      />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <Breadcrumbs items={[{ name: "Areas", href: "/areas" }, { name: area.name }]} />
          <h1>Man and Van {area.name}</h1>
          <p>
            Friendly, affordable man and van and removals in {area.name} and the
            surrounding area — fully insured and open 7 days a week.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="split-media">
            <Image
              src={IMAGES.hero}
              alt={`Man and van removals in ${area.name}, Oxfordshire`}
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
          <div className="split-content">
            <span className="eyebrow">
              <MapPin size={16} /> {area.name}, Oxfordshire
            </span>
            <h2>Local removals you can rely on</h2>
            <p>{area.blurb}</p>
            <p>
              From a single item to a full house move, our two-person team and
              clean, fully-equipped vans are available across {area.name} — with
              fixed pricing and no hidden fees.
            </p>
            <ul className="check-list">
              <li>
                <Check size={20} /> Two movers as standard, careful and insured
              </li>
              <li>
                <Check size={20} /> Same-day and short-notice moves available
              </li>
              <li>
                <Check size={20} /> Open 7 days a week, including evenings
              </li>
            </ul>
            <Link href="/contact" className="btn btn-primary">
              Get a free quote <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Our services in {area.name}</span>
            <h2>What we can help with</h2>
          </div>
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

      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Nearby areas</span>
            <h2>Also serving</h2>
          </div>
          <div className="areas-grid">
            {others.map((a) => (
              <Link href={`/areas/${a.slug}`} className="area-card" key={a.slug}>
                {a.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title={`Need a man and van in ${area.name}?`}
        subtitle="Call us now for a free, no-obligation quote — we're open 7 days a week."
      />
    </>
  );
}
