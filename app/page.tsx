import Image from "next/image";
import Link from "next/link";
import { SITE, telHref } from "@/lib/site";
import { AREAS, FAQS, IMAGES, SERVICES } from "@/lib/data";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqSection } from "@/components/FaqSection";
import { Testimonials } from "@/components/Testimonials";
import {
  ArrowRight,
  Check,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  ServiceIcon,
  Star,
} from "@/components/icons";

const TRUST = [
  { icon: ShieldCheck, label: "Fully insured" },
  { icon: Clock, label: "Open 7 days a week" },
  { icon: MapPin, label: "Local Oxford team" },
  { icon: Star, label: "5-star rated" },
];

const WHY = [
  {
    icon: ShieldCheck,
    title: "Fully insured",
    text: "Every move is covered by Goods in Transit insurance, and we use blankets, straps and covers to protect your belongings.",
  },
  {
    icon: Check,
    title: "Clear, fixed pricing",
    text: "What we quote is what you pay. No hidden fees, no call-out charges and no surprises on moving day.",
  },
  {
    icon: MapPin,
    title: "Local & reliable",
    text: "Based in Summertown, we know Oxford's roads, parking and narrow streets — which saves you time and money.",
  },
  {
    icon: Clock,
    title: "Open 7 days, evenings too",
    text: "We work around you — Monday to Saturday until 9:30pm and Sundays until 5pm, including same-day moves.",
  },
  {
    icon: Star,
    title: "Rated 5 stars",
    text: "Hundreds of five-star moves across Oxfordshire, from single furniture collections to full house removals.",
  },
  {
    icon: Phone,
    title: "Free quotes",
    text: "Call us any time for a free, no-obligation quote. Friendly advice and a clear price — usually within minutes.",
  },
];

const STEPS = [
  {
    title: "Get your free quote",
    text: "Call us or send the details of your move and we'll give you a clear, fixed price with no obligation.",
  },
  {
    title: "We schedule your van & team",
    text: "We confirm the right-size van and the right number of movers for your job, at a time that suits you.",
  },
  {
    title: "We move you, stress-free",
    text: "Our team arrives on time, loads and unloads carefully, and gets you settled without the stress.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <Image
          src={IMAGES.hero}
          alt="Man and Van Oxfordshire removals team loading a van"
          fill
          priority
          sizes="100vw"
          className="hero-bg"
        />
        <div className="hero-overlay" />
        <div className="container hero-inner">
          <div className="hero-content">
            <span className="hero-badge">
              <span className="dot" /> Oxfordshire&apos;s friendly removal team
            </span>
            <h1 className="hero-title">
              Man and van &amp; removals in <span className="accent">Oxfordshire</span>
            </h1>
            <p className="hero-sub">
              Affordable, fully-insured man and van, house removals, office moves and
              student moves across Oxford and the surrounding villages. Open 7 days a
              week — call for a free quote.
            </p>
            <div className="hero-actions">
              <a href={telHref()} className="btn btn-primary">
                <Phone size={18} /> Call {SITE.phone}
              </a>
              <Link href="/contact" className="btn btn-outline-light">
                Get a free quote
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-value">1000+</div>
                <div className="stat-label">Moves completed</div>
              </div>
              <div className="stat">
                <div className="stat-value">7 days</div>
                <div className="stat-label">Open a week</div>
              </div>
              <div className="stat">
                <div className="stat-value">5★</div>
                <div className="stat-label">Customer rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <div className="trust-bar">
        <div className="container trust-grid">
          {TRUST.map((t) => (
            <span className="trust-item" key={t.label}>
              <t.icon size={20} /> {t.label}
            </span>
          ))}
        </div>
      </div>

      {/* Intro / split */}
      <section className="section">
        <div className="container split">
          <div className="split-media">
            <Image
              src={IMAGES.intro}
              alt="Man and van team carefully moving furniture in Oxford"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
          <div className="split-content">
            <span className="eyebrow">Welcome to Man &amp; Van Oxfordshire</span>
            <h2>Oxford&apos;s reliable man and van &amp; removal service</h2>
            <p>
              Whether you&apos;re moving a single sofa or a whole family home, our
              friendly, experienced team makes it easy. We&apos;re a local,
              independent business based in Summertown, covering the whole of
              Oxfordshire.
            </p>
            <ul className="check-list">
              <li>
                <Check size={20} /> Two-person teams with clean, fully-equipped vans
              </li>
              <li>
                <Check size={20} /> Fixed pricing with no hidden extras
              </li>
              <li>
                <Check size={20} /> Goods in Transit insurance on every move
              </li>
              <li>
                <Check size={20} /> Same-day and short-notice moves available
              </li>
            </ul>
            <Link href="/about" className="btn btn-outline">
              More about us <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Our services</span>
            <h2>Everything you need to move</h2>
            <p>
              From a single item to a full house move, we&apos;ve got a service for
              every job — all fully insured and open 7 days a week.
            </p>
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

      {/* Why choose us */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Why choose us</span>
            <h2>The local team Oxfordshire trusts</h2>
            <p>
              We&apos;re not a faceless call centre — we&apos;re your neighbours, and
              we treat every move like our own.
            </p>
          </div>
          <div className="features-grid">
            {WHY.map((f) => (
              <div className="feature-card" key={f.title}>
                <span className="feature-icon">
                  <f.icon size={22} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">How it works</span>
            <h2>Three simple steps to a stress-free move</h2>
          </div>
          <div className="steps-grid">
            {STEPS.map((s, i) => (
              <div className="step" key={s.title}>
                <div className="step-num">0{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Areas we cover</span>
            <h2>Man and van across Oxfordshire</h2>
            <p>
              Based in Summertown and covering every corner of Oxfordshire — and
              further afield.
            </p>
          </div>
          <div className="areas-grid">
            {AREAS.map((a) => (
              <Link href={`/areas/${a.slug}`} className="area-card" key={a.slug}>
                {a.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Our work</span>
            <h2>Careful moves, every time</h2>
          </div>
          <div className="gallery-grid">
            {IMAGES.gallery.map((src, i) => (
              <div className="gallery-item" key={src}>
                <Image
                  src={src}
                  alt={`Man and van Oxfordshire — removals and moving ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">FAQ</span>
            <h2>Frequently asked questions</h2>
            <p>
              Quick answers to the questions we hear most. Can&apos;t find what
              you&apos;re looking for? Just call us.
            </p>
          </div>
          <FaqSection faqs={FAQS.slice(0, 6)} />
          <div style={{ textAlign: "center", marginTop: 28 }}>
            <Link href="/faq" className="btn btn-outline">
              View all FAQs <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
