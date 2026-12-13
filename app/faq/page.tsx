import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { FAQS } from "@/lib/data";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/JsonLd";
import { FaqSection } from "@/components/FaqSection";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = buildMetadata({
  title: "FAQ — Man and Van & Removals Questions Answered",
  description:
    "Answers to the most common questions about our man and van and removals services in Oxford and Oxfordshire — pricing, insurance, packing, areas and more.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(FAQS)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">FAQ</span>
          <h1>Frequently asked questions</h1>
          <p>
            Everything you need to know about our man and van and removals services.
            Can&apos;t find an answer? Give us a call.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FaqSection faqs={FAQS} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
