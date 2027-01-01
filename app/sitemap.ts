import type { MetadataRoute } from "next";

const SITE_URL = "https://k2d2.vercel.app";
const languages = { "en-IN": `${SITE_URL}/`, "ta-IN": `${SITE_URL}/ta` };

// Both language versions, each pointing at the other (hreflang) so Google shows the
// Tamil page to Tamil searchers and the English page to everyone else.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1, alternates: { languages } },
    { url: `${SITE_URL}/ta`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9, alternates: { languages } },
  ];
}
