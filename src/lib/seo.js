// Page metadata + structured data for each language version of the home page.
import nearby from "../data/nearby.json";
import { getCopy } from "../data/copy";

export const SITE_URL = "https://k2d2.vercel.app";
export const MAPS_URL = "https://maps.google.com/?cid=17983127562110449131";

const KEYWORDS = {
  en: [
    "battery shop near me", "battery shop in Chengalpattu", "battery shop Kolambakkam", "battery shop near Padalam",
    "battery shop near Madurantakam", "battery shop Palayanur", "water purifier near Madurantakam", "car battery Chengalpattu",
    "bike battery Chengalpattu", "inverter battery Chengalpattu", "lithium battery Chengalpattu", "water purifier near me",
    "water purifier Chengalpattu", "RO water purifier Chengalpattu", "solar system Chengalpattu", "motor pump Chengalpattu",
    "Exide battery", "Amaron battery", "K2D2 Batteries",
  ],
  ta: [
    "செங்கல்பட்டு பேட்டரி கடை", "கொளம்பாக்கம் பேட்டரி கடை", "படாளம் பேட்டரி கடை", "மதுராந்தகம் பேட்டரி கடை",
    "அருகில் உள்ள பேட்டரி கடை", "கார் பேட்டரி செங்கல்பட்டு", "பைக் பேட்டரி செங்கல்பட்டு", "இன்வெர்ட்டர் பேட்டரி செங்கல்பட்டு",
    "லித்தியம் பேட்டரி", "வாட்டர் பியூரிபையர் செங்கல்பட்டு", "RO வாட்டர் பியூரிபையர் அருகில்", "வாட்டர் பியூரிபையர் கடை மதுராந்தகம்",
    "சோலார் சிஸ்டம் செங்கல்பட்டு", "மோட்டார் பம்ப் செங்கல்பட்டு", "Exide பேட்டரி", "Amaron பேட்டரி", "K2D2 Batteries",
  ],
};

const LANGUAGES = { "en-IN": "/", "ta-IN": "/ta", "x-default": "/" };

export function buildMetadata(lang) {
  const t = getCopy(lang);
  const url = `${SITE_URL}${t.path === "/" ? "" : t.path}`;
  const locale = lang === "ta" ? "ta_IN" : "en_IN";
  return {
    title: t.schema.pageName,
    description: t.schema.pageDesc,
    keywords: KEYWORDS[lang],
    alternates: { canonical: t.path, languages: LANGUAGES },
    openGraph: {
      title: t.schema.pageName,
      description: t.schema.pageDesc,
      url,
      siteName: "K2D2 Batteries",
      type: "website",
      locale,
      alternateLocale: lang === "ta" ? ["en_IN"] : ["ta_IN"],
      images: [{ url: "/maps/storefront.jpg", width: 1000, height: 449, alt: t.hero.photoAlt }],
    },
    twitter: { card: "summary_large_image", title: t.schema.pageName, description: t.schema.pageDesc, images: ["/maps/storefront.jpg"] },
  };
}

/* One linked graph: website -> page -> business -> FAQ. Only true, visible facts. */
export function buildGraph(lang) {
  const t = getCopy(lang);
  const pageUrl = `${SITE_URL}${t.path === "/" ? "/" : t.path}`;
  const pageId = `${pageUrl}#webpage`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "K2D2 Batteries",
        inLanguage: ["en-IN", "ta-IN"],
        publisher: { "@id": `${SITE_URL}/#business` },
      },
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: t.schema.pageName,
        description: t.schema.pageDesc,
        inLanguage: t.htmlLang,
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
        description: t.schema.storeDesc,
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
        areaServed: nearby.places.map((p) => ({
          "@type": "City",
          name: lang === "ta" ? p.ta : p.name.replace(" town", ""),
        })),
        knowsAbout: t.schema.knowsAbout,
        makesOffer: t.schema.offers.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Product", name } })),
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage: t.htmlLang,
        isPartOf: { "@id": pageId },
        mainEntity: t.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
