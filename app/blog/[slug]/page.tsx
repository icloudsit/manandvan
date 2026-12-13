import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { BLOG_POSTS } from "@/lib/data";
import { blogPostingJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { ArrowRight } from "@/components/icons";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    image: post.image,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const others = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <JsonLd data={blogPostingJsonLd(post)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <Breadcrumbs items={[{ name: "Blog", href: "/blog" }, { name: post.category }]} />
          <h1>{post.title}</h1>
          <p>{post.metaDescription}</p>
          <div className="blog-meta" style={{ marginTop: 18, color: "rgba(255,255,255,0.7)" }}>
            <span className="blog-cat">{post.category}</span>
            <span>{post.readTime}</span>
            <span>{new Date(post.date).toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" })}</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container article-layout">
          <article className="prose">
            <div className="gallery-item" style={{ marginBottom: 28, maxWidth: 760 }}>
              <Image src={post.image} alt={post.title} fill sizes="760px" />
            </div>
            {post.content.map((block, i) => {
              switch (block.type) {
                case "h2":
                  return <h2 key={i}>{block.text}</h2>;
                case "h3":
                  return <h3 key={i}>{block.text}</h3>;
                case "ul":
                  return (
                    <ul key={i}>
                      {block.items!.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  );
                case "quote":
                  return <blockquote key={i}>{block.text}</blockquote>;
                default:
                  return <p key={i}>{block.text}</p>;
              }
            })}
          </article>

          <aside className="article-aside">
            <div
              style={{
                background: "var(--bg-alt)",
                border: "1px solid var(--line)",
                borderRadius: 16,
                padding: 24,
              }}
            >
              <h3 style={{ fontSize: "1.05rem", marginBottom: 14 }}>More articles</h3>
              <div style={{ display: "grid", gap: 12 }}>
                {others.map((o) => (
                  <Link
                    key={o.slug}
                    href={`/blog/${o.slug}`}
                    style={{ display: "flex", gap: 10, alignItems: "center", fontWeight: 600, fontSize: "0.92rem", color: "var(--ink)" }}
                  >
                    <ArrowRight size={16} style={{ color: "var(--accent)", flexShrink: 0 }} />
                    {o.title}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
