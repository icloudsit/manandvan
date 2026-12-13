import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { BLOG_POSTS } from "@/lib/data";
import { CtaBanner } from "@/components/CtaBanner";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = buildMetadata({
  title: "Moving Tips & Guides — Man and Van Oxfordshire Blog",
  description:
    "Practical moving tips, cost guides and checklists for anyone moving in Oxford and Oxfordshire. Written by your local removal team.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">Blog</span>
          <h1>Moving tips &amp; guides</h1>
          <p>
            Practical advice from your local Oxfordshire movers — cost guides,
            checklists and tips to make your move easier.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="blog-grid">
            {BLOG_POSTS.map((post) => (
              <Link href={`/blog/${post.slug}`} className="blog-card" key={post.slug}>
                <div className="blog-thumb">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                </div>
                <div className="blog-body">
                  <div className="blog-meta">
                    <span className="blog-cat">{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <span className="card-link">
                    Read more <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
