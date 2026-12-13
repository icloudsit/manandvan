import type { Metadata } from "next";
import { SITE } from "./site";

type MetaInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
};

const titleTemplate = {
  default: `${SITE.name} | Man and Van, Removals & Courier in Oxford & Oxfordshire`,
  template: `%s | ${SITE.name}`,
};

export function buildMetadata({
  title,
  description,
  path = "/",
  image = "/images/1.webp",
}: MetaInput): Metadata {
  const url = `${SITE.url}${path === "/" ? "" : path}`;
  const imgUrl = `${SITE.url}${image}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      locale: "en_GB",
      type: "website",
      images: [{ url: imgUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imgUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export { titleTemplate };
