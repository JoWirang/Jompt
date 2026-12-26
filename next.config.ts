import type { NextConfig } from "next";
import screenshots from "./data/screenshots.json";
import merged from "./data/merged.json";

// Keys are matched against route names with picomatch (`contains` mode), so
// literal "[param]" segments would be read as character classes and never
// match. Use "**" globs instead.
const nextConfig: NextConfig = {
  outputFileTracingExcludes: {
    // Prompt-data routes never read the generated sites.
    "/api/prompts/**": ["./sites/**/*"],
    "/api/prompts": ["./sites/**/*"],
    // Detail pages learn whether a site exists from the card index, so they
    // need no files from sites/ either.
    "/templates/**": ["./sites/**/*"],
    // The PRD feature reads prompt records only.
    "/api/prd/**": ["./sites/**/*", "./public/**/*"],
    "/prd/**": ["./sites/**/*", "./public/**/*"],
    "/account": ["./sites/**/*", "./public/**/*"],
    "/api/payments/**": ["./sites/**/*", "./public/**/*", "./data/**/*"],
    "/api/auth/**": ["./sites/**/*", "./public/**/*", "./data/**/*"],
    // Nothing reads the prompt write-ups or bookkeeping files in sites/.
    "/**": ["./sites/**/*.md", "./sites/*.json", "./sites/*.md", "./public/thumbs/**/*.webp"],
  },
  // Screenshots of real sites are served by a second Worker (data/screenshots.json). Addresses from
  // before the move (saved Specs, shared links) are sent there. `next dev` keeps the local files.
  // Two templates of one real site were merged (data/merged.json): the old page sends visitors
  // and search engines to the one that stayed. An entry without `keep` was simply removed.
  async redirects() {
    return [
      ...merged.filter((m) => m.keep).map((m) => ({ source: `/templates/${m.removed}`, destination: `/templates/${m.keep}`, permanent: true })),
      ...(screenshots.host && process.env.NODE_ENV === "production"
        ? [{ source: "/originals/:file", destination: `${screenshots.host}/originals/:file`, permanent: false }]
        : []),
    ];
  },
  // Card screenshots are requested as /thumbs/...webp?v=<hash of the site's
  // HTML>, so a URL never changes content and can be cached for good.
  async headers() {
    return [
      {
        // Basic hardening for every page and API route. Previews are framed by
        // our own pages only, so SAMEORIGIN keeps them working.
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
        ],
      },
      {
        // API answers are never search results. The previews are whole copies of
        // websites, so their links are not followed either.
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/thumbs/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  outputFileTracingIncludes: {
    // The only route that serves generated sites (live previews + thumbnails).
    "/api/site-preview/**": ["./sites/*/*/index.html"],
  },
};

export default nextConfig;
