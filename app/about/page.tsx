import type { Metadata } from "next";
import Image from "next/image";
import { buildMetadata } from "@/lib/seo";
import { IMAGES } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/JsonLd";
import { CtaBanner } from "@/components/CtaBanner";
import { Check, Clock, MapPin, ShieldCheck, Star } from "@/components/icons";

export const metadata: Metadata = buildMetadata({
  title: "About Us | Man and Van Oxfordshire — Local Oxford Removals Team",
  description:
    "Meet Man and Van Oxfordshire — a local, independent removal team based in Summertown, Oxford. Fully insured, friendly and trusted across Oxfordshire.",
  path: "/about",
});

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Care you can trust",
    text: "We're fully insured and handle every item as if it were our own — blankets, straps and covers on every job.",
  },
  {
    icon: Star,
    title: "Rated 5 stars",
    text: "Our customers keep coming back and recommending us. Most of our work comes from word of mouth.",
  },
  {
    icon: Clock,
    title: "Always on time",
    text: "We arrive when we say we will, and we work efficiently to keep your move on schedule and on budget.",
  },
  {
    icon: MapPin,
    title: "Proudly local",
    text: "Based in Summertown, we're part of the Oxford community and know the area inside out.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">About us</span>
          <h1>A local Oxfordshire team that cares</h1>
          <p>
            We&apos;re a friendly, independent man and van and removals business
            based in Summertown, Oxford — built on reliability, fair pricing and
            treating every move like our own.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="split-media">
            <Image
              src={IMAGES.about}
              alt="The Man and Van Oxfordshire team"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
          <div className="split-content">
            <span className="eyebrow">Our story</span>
            <h2>Man and van, done properly</h2>
            <p>
              Man and Van Oxfordshire was founded on a simple idea: moving should be
              affordable, transparent and stress-free. Too many people have been let
              down by no-shows, hidden fees and careless handling — so we built a
              service that does the opposite.
            </p>
            <p>
              Today we help hundreds of customers every year across Oxford and the
              whole of Oxfordshire, from students moving between halls to families
              relocating to a new home and businesses moving office.
            </p>
            <ul className="check-list">
              <li>
                <Check size={20} /> Fully insured with Goods in Transit cover
              </li>
              <li>
                <Check size={20} /> Fixed, transparent pricing — no surprises
              </li>
              <li>
                <Check size={20} /> Uniformed, experienced and friendly movers
              </li>
              <li>
                <Check size={20} /> Open 7 days a week, including evenings
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">What we stand for</span>
            <h2>Our values</h2>
          </div>
          <div className="features-grid">
            {VALUES.map((v) => (
              <div className="feature-card" key={v.title}>
                <span className="feature-icon">
                  <v.icon size={22} />
                </span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Let's get you moving"
        subtitle="Call us or request a quote — we'll get back to you quickly with a clear price."
      />
    </>
  );
}
