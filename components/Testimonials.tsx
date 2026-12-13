import Link from "next/link";
import { TESTIMONIALS } from "@/lib/data";
import { ArrowRight, Quote, Star } from "./icons";

export function Testimonials() {
  return (
    <section className="section section-muted">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Reviews</span>
          <h2>What our customers say</h2>
          <p>
            Real reviews from recent moves across Oxford and Oxfordshire.
          </p>
        </div>
        <div className="testimonials-grid">
          {TESTIMONIALS.map((t) => (
            <figure className="testimonial-card" key={t.name + t.location}>
              <Quote size={28} className="testimonial-quote" />
              <div className="stars" role="img" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} className="star-filled" />
                ))}
              </div>
              <blockquote>{t.text}</blockquote>
              <figcaption>
                <strong>{t.name}</strong>
                <span>{t.location}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 32 }}>
          <Link href="/reviews" className="btn btn-outline">
            Read all reviews <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
