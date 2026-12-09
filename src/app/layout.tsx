import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Logos Atlas — 3,500-Year Interactive Atlas of Scripture, Fathers & Philosophy",
  description:
    "Global bilingual (KA + EN) interactive visual atlas connecting the Old Testament, Greek Antiquity, New Testament, Church Fathers, Georgian Gelati Academy, and Modern Philosophy.",
  openGraph: {
    title: "Logos Atlas — 3,500 Years on One Living Map",
    description:
      "Explore 340,000+ scriptural cross-references, Church Fathers, philosophers, debates, sacred acoustics, and Georgian cultural heritage.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ka" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Newsreader:ital,wght@0,400;0,500;1,400;1,500&family=Noto+Sans+Georgian:wght@400;500;600;700&family=Noto+Serif+Georgian:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="h-full overflow-hidden antialiased">{children}</body>
    </html>
  );
}
