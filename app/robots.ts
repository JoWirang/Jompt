import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/account", "/login", "/prd/"] },
    sitemap: "https://jompt.my.id/sitemap.xml",
    host: "https://jompt.my.id",
  };
}
