import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Instrument_Sans,
  JetBrains_Mono,
  Newsreader,
  Noto_Sans_Georgian,
  Noto_Serif_Georgian,
} from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const notoSansGeorgian = Noto_Sans_Georgian({
  subsets: ["georgian"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-georgian",
  display: "swap",
});

const notoSerifGeorgian = Noto_Serif_Georgian({
  subsets: ["georgian"],
  weight: ["400", "500", "600"],
  variable: "--font-noto-serif-georgian",
  display: "swap",
});

export const metadata: Metadata = {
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
  const fontVars = [
    instrumentSans.variable,
    cormorant.variable,
    newsreader.variable,
    jetbrainsMono.variable,
    notoSansGeorgian.variable,
    notoSerifGeorgian.variable,
  ].join(" ");

  return (
    <html lang="ka" data-theme="dark" className={fontVars} suppressHydrationWarning>
      <body className="h-full overflow-hidden antialiased">{children}</body>
    </html>
  );
}
