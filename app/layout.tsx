import { Barlow, Barlow_Condensed, Noto_Sans_Tamil } from "next/font/google";
// @ts-ignore: Allow side-effect global CSS import without type declarations
import "./site.css";
import { ReactNode } from "react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL, buildMetadata } from "@/src/lib/seo";

const barlow = Barlow({
  subsets: ["latin"],
  variable: "--font-barlow",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  variable: "--font-barlowc",
  weight: ["600", "700"],
  display: "swap",
});
// Barlow has no Tamil letters. This font only downloads when a page actually shows Tamil text.
const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  variable: "--font-tamil",
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

const DEFAULT_TOKEN = "V28Aab-5uxHsXxtay416cSTKufvnqBZTy4-ivHsZYkM";
const ENV_TOKEN = process.env.GOOGLE_SITE_VERIFICATION?.trim();
const VERIFICATION_TOKEN = ENV_TOKEN && !ENV_TOKEN.endsWith(".html") ? ENV_TOKEN : DEFAULT_TOKEN;

/* ─────────────── Search-engine layer shared by every page ─────────────── */
// Each page (/ and /ta) adds its own title, description, canonical and hreflang in
// src/lib/seo.js. Everything below applies to both languages.
export const metadata = {
  ...buildMetadata("en"),
  metadataBase: new URL(SITE_URL),
  applicationName: "K2D2 Batteries",
  category: "shopping",
  // Search Console HTML-tag token (public by design). GOOGLE_SITE_VERIFICATION can override it,
  // but only with a real token: the file name Google offers for the other method is ignored.
  verification: { google: VERIFICATION_TOKEN },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  // Local-search hints (old but harmless, some directories still read them).
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Kolambakkam, Chengalpattu",
    "geo.position": "12.6032579;79.925187",
    ICBM: "12.6032579, 79.925187",
  },
};

export const viewport = { themeColor: "#1f7a33", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${barlow.variable} ${barlowCondensed.variable} ${notoTamil.variable}`}>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
