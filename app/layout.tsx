import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { SITE } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyCall } from "@/components/StickyCall";
import { Analytics } from "@/components/Analytics";
import { GoogleTagManager } from "@/components/GoogleTagManager";
import { JsonLd } from "@/components/JsonLd";
import { localBusinessJsonLd } from "@/lib/jsonld";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a1d35",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  alternates: { canonical: "/" },
  title: {
    default: `${SITE.name} | Man and Van, Removals & Courier in Oxford & Oxfordshire`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "man and van oxford",
    "man and van oxfordshire",
    "man with a van oxford",
    "removals oxford",
    "house removals oxfordshire",
    "office removals oxford",
    "student removals oxford",
    "furniture removals oxford",
  ],
  openGraph: {
    title: SITE.name,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_GB",
    type: "website",
    images: [{ url: `${SITE.url}/images/1.webp`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description: SITE.description,
    images: [`${SITE.url}/images/1.webp`],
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
  icons: { icon: "/icon.svg" },
  verification: {
    google: "oGDgIbiihzqF8PTEVWiNkKzoHG6yTUtkMt6H3D8iIv0",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB">
      <body className={`${inter.variable} ${manrope.variable}`}>
        <GoogleTagManager />
        <Header />
        <main>{children}</main>
        <Footer />
        <StickyCall />
        <Analytics />
        <JsonLd data={localBusinessJsonLd()} />
      </body>
    </html>
  );
}
