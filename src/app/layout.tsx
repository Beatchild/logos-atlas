import type { Metadata } from "next";
import { PwaRegistrar } from "@/components/layout/PwaRegistrar";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://logos-atlas.tbilisimap.workers.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Logos Atlas — 3,500-Year Interactive Atlas of Scripture, Fathers & Philosophy",
  description:
    "Global bilingual (KA + EN) interactive visual atlas connecting the Old Testament, Greek Antiquity, New Testament, Church Fathers, Georgian Gelati Academy, and Modern Philosophy.",
  alternates: {
    canonical: "/",
    languages: {
      ka: "/?lang=ka",
      en: "/?lang=en",
    },
  },
  openGraph: {
    title: "Logos Atlas — 3,500 Years on One Living Map",
    description:
      "Explore 94 thinkers and texts, 338,733 real scriptural cross-references, 47 museum artworks, sacred acoustics, and Georgian cultural heritage.",
    type: "website",
    images: [
      {
        url: "/plates/school-of-athens.jpg",
        width: 1200,
        height: 800,
        alt: "Logos Atlas — 3,500-Year Interactive Cultural Atlas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Logos Atlas — 3,500 Years on One Living Map",
    description:
      "Scripture, Greek Antiquity, Church Fathers, Georgian monastic academies, and Modern Philosophy.",
    images: ["/plates/school-of-athens.jpg"],
  },
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Logos Atlas",
      url: SITE_URL,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      inLanguage: ["ka", "en"],
      description:
        "Bilingual (Georgian & English) interactive 3,500-year visual atlas of Scripture, Greek Antiquity, Church Fathers, Georgian monastic academies, and Modern Philosophy.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
    {
      "@type": "Dataset",
      name: "Logos Atlas Curated Knowledge Graph & 338,733 Biblical Cross-References",
      description:
        "66-book Georgian Bible (100% 1,185/1,185 chapter commentaries), 30,478-verse concordance, 338,733 OpenBible cross-references, 1,000+ thinkers, 100 sacred masterpieces, 100-question quiz, 100-quote arena, Concept DNA graph, 60 patristic sources, 50 Georgian classics, 50 sacred sites, 24 Georgian polyphonic chants, and Offline-First PWA.",
      license: "https://creativecommons.org/licenses/by-sa/4.0/",
      distribution: [
        {
          "@type": "DataDownload",
          encodingFormat: "application/json",
          contentUrl: `${SITE_URL}/api/archive`,
        },
      ],
    },
    {
      "@type": "Organization",
      name: "Logos Atlas",
      url: SITE_URL,
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ka" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+Georgian:wght@400;500;600;700&family=Noto+Serif+Georgian:ital,wght@0,400;0,500;0,600;1,400&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://cdn.jsdelivr.net/npm/@fontsource/firago@5.2.5/index.css"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </head>
      <body className="h-full overflow-hidden antialiased">
        <PwaRegistrar />
        {children}
      </body>
    </html>
  );
}
