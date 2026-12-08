import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { BRAND_NAME } from "@/lib/brand";
import "./globals.css";
import "./globals-mobile-polish.css";
import "./globals-dashboard-enterprise.css";
import "./globals-dutch-text-wrap.css";
import "./globals-hero-enterprise.css";

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-manrope"
});

export const metadata: Metadata = {
  title: BRAND_NAME,
  description: "Physical recognition. Digital culture insight.",
  // Tab and home-screen icons come from app/icon.png and app/apple-icon.png.
  other: {
    google: "notranslate"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl" translate="no" className={`notranslate ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
