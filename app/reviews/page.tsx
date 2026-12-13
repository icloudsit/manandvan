import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { REVIEWS } from "@/lib/data";
import { breadcrumbJsonLd, reviewsJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/JsonLd";
import { CtaBanner } from "@/components/CtaBanner";
import { Star } from "@/components/icons";

export const metadata: Metadata = buildMetadata({
  title: "Customer Reviews — Rated 5 Stars by Oxfordshire Movers",
  description:
    "Read verified customer reviews for Man and Van Oxfordshire. See why customers across Oxford and Oxfordshire rate us 5 stars for removals, man and van and more.",
  path: "/reviews",
});

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function ReviewsPage() {
  const total = REVIEWS.length;
  const average = (REVIEWS.reduce((s, r) => s + r.rating, 0) / total).toFixed(1);
  const breakdown = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: REVIEWS.filter((r) => r.rating === star).length,
  }));

  return (
    <>
      <JsonLd data={reviewsJsonLd(REVIEWS)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Reviews", path: "/reviews" },
        ])}
      />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">Reviews</span>
          <h1>Rated 5 stars by Oxfordshire</h1>
          <p>
            Real feedback from real customers across Oxford and the surrounding
            towns. Here&apos;s what people say about moving with us.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="reviews-summary">
            <div className="rating-overall">
              <div className="rating-score">{average}</div>
              <div className="stars" role="img" aria-label={`${average} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={20} className="star-filled" />
                ))}
              </div>
              <p>Based on {total} customer reviews</p>
            </div>
            <div className="rating-bars">
              {breakdown.map((b) => (
                <div className="rating-bar" key={b.star}>
                  <span className="rating-bar-label">{b.star}★</span>
                  <div className="bar">
                    <div
                      className="bar-fill"
                      style={{ width: `${(b.count / total) * 100}%` }}
                    />
                  </div>
                  <span className="count">{b.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">What customers say</span>
            <h2>Recent reviews</h2>
          </div>
          <div className="testimonials-grid">
            {REVIEWS.map((r) => (
              <figure className="testimonial-card" key={r.id}>
                <div className="stars" role="img" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} size={16} className="star-filled" />
                  ))}
                </div>
                <blockquote>{r.text}</blockquote>
                <figcaption>
                  <strong>{r.name}</strong>
                  <span>{r.location}</span>
                  <span className="review-meta">
                    {r.service} · {formatDate(r.date)}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Join our happy customers"
        subtitle="Get a free, no-obligation quote today — we're open 7 days a week."
      />
    </>
  );
}
