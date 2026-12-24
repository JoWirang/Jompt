import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      // Google renders pages, and two API routes are part of what it sees: the
      // catalog list (/templates draws its cards from it) and the live previews
      // framed on template pages. Both answer with "X-Robots-Tag: noindex"
      // (next.config.ts), which Google can only read if it may fetch them.
      allow: ["/", "/api/prompts", "/api/site-preview/"],
      disallow: ["/api/", "/account", "/login", "/prd/"],
    },
    sitemap: "https://jompt.my.id/sitemap.xml",
    host: "https://jompt.my.id",
  };
}
