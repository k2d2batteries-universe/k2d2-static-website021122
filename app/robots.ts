import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://k2d2.vercel.app/sitemap.xml",
    host: "https://k2d2.vercel.app",
  };
}
