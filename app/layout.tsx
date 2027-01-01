import { Barlow, Barlow_Condensed } from "next/font/google";
// @ts-ignore: Allow side-effect global CSS import without type declarations
import "./site.css";
import { ReactNode } from "react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { FAQ } from "@/src/data/faq";
import nearby from "@/src/data/nearby.json";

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

const SITE_URL = "https://k2d2.vercel.app";
const MAPS_URL = "https://maps.google.com/?cid=17983127562110449131";
const TITLE = "Battery & Water Purifier Shop, Kolambakkam near Madurantakam | K2D2";
const DESCRIPTION =
  "Battery and RO water purifier shop in Kolambakkam, 3 km from Padalam and 13 km from Madurantakam. Car, bike, inverter and lithium batteries. Open daily 8 AM to 8 PM.";

/* ─────────────── 1. Search-engine layer: everything crawlers read first ─────────────── */
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "K2D2 Batteries",
  category: "shopping",
  keywords: [
    "battery shop near me",
    "battery shop in Chengalpattu",
    "battery shop Kolambakkam",
    "battery shop near Padalam",
    "battery shop near Madurantakam",
    "battery shop Palayanur",
    "water purifier near Madurantakam",
    "car battery Chengalpattu",
    "bike battery Chengalpattu",
    "inverter battery Chengalpattu",
    "lithium battery Chengalpattu",
    "water purifier near me",
    "water purifier Chengalpattu",
    "RO water purifier Chengalpattu",
    "solar system Chengalpattu",
    "motor pump Chengalpattu",
    "Exide battery",
    "Amaron battery",
    "K2D2 Batteries",
  ],
  alternates: { canonical: "/", languages: { "en-IN": "/" } },
  // Set GOOGLE_SITE_VERIFICATION in Vercel to the token Search Console gives you.
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "K2D2 Batteries",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/maps/storefront.jpg", width: 1000, height: 449, alt: "K2D2 Batteries shop front in Kolambakkam" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/maps/storefront.jpg"],
  },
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

/* One linked graph: website -> page -> business -> FAQ. Only true, visible facts. */
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "K2D2 Batteries",
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#business` },
      primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}/maps/storefront.jpg` },
      // Tells voice assistants which text answers "what is K2D2 / where / when".
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".hero__answer"] },
    },
    {
      "@type": "Store",
      "@id": `${SITE_URL}/#business`,
      url: `${SITE_URL}/`,
      name: "K2D2 Batteries and Motor Pumps",
      alternateName: "K2D2 Batteries",
      description:
        "Car, bike, auto and heavy-vehicle batteries, home inverters, lithium batteries, RO water purifiers, solar systems and water motor pumps in Kolambakkam, Chengalpattu.",
      image: [`${SITE_URL}/maps/storefront.jpg`, `${SITE_URL}/maps/interior-stock.jpg`],
      logo: `${SITE_URL}/logo-512.png`,
      telephone: "+917200025072",
      email: "k2d2.batteries@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Plot No. 13, Anand Nagar Phase II",
        addressLocality: "Kolambakkam",
        addressRegion: "Tamil Nadu",
        postalCode: "603308",
        addressCountry: "IN",
      },
      geo: { "@type": "GeoCoordinates", latitude: 12.6032579, longitude: 79.925187 },
      hasMap: MAPS_URL,
      sameAs: [MAPS_URL],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "08:00",
          closes: "20:00",
        },
      ],
      // Towns within about 35 km by road (measured, see src/data/nearby.json).
      areaServed: nearby.places.map((p) => ({ "@type": "City", name: p.name.replace(" town", "") })),
      knowsAbout: ["Car batteries", "Bike batteries", "Inverter batteries", "Lithium batteries", "RO water purifiers", "Solar systems", "Water motor pumps"],
      makesOffer: [
        "Car, Bike, Auto and Heavy Vehicle Batteries",
        "Home Inverter Batteries",
        "Lithium Batteries",
        "RO Water Purifiers",
        "Solar Systems",
        "Water Motor Pumps",
      ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Product", name } })),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      isPartOf: { "@id": `${SITE_URL}/#webpage` },
      mainEntity: FAQ.map((f: { q: string; a: string }) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      </head>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
