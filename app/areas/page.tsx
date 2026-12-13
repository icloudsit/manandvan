import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { AREAS } from "@/lib/data";
import { CtaBanner } from "@/components/CtaBanner";
import { MapPin } from "@/components/icons";

export const metadata: Metadata = buildMetadata({
  title: "Areas We Cover — Man and Van across Oxfordshire",
  description:
    "Man and Van Oxfordshire covers the whole of Oxfordshire, from Oxford and Summertown to Abingdon, Banbury, Bicester, Witney, Didcot and beyond.",
  path: "/areas",
});

export default function AreasPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">Areas we cover</span>
          <h1>Man and van across Oxfordshire</h1>
          <p>
            Based in Summertown, Oxford, we provide man and van and removals services
            to every corner of Oxfordshire — and regularly move customers to London
            and further afield.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Local to you</span>
            <h2>Choose your area</h2>
            <p>
              Tap your town or village to see how we can help with your move.
            </p>
          </div>
          <div className="areas-grid">
            {AREAS.map((a) => (
              <Link href={`/areas/${a.slug}`} className="area-card" key={a.slug}>
                <MapPin size={15} /> {a.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
