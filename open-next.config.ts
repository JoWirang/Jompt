import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Pages built at build time are served from the Worker's static assets.
// Nothing in the app revalidates, so no R2/KV cache is needed (free plan).
export default {
  ...defineCloudflareConfig({
    incrementalCache: staticAssetsIncrementalCache,
    enableCacheInterception: true,
  }),
  // Thousands of template pages are prebuilt, and the list of them is bundled into the Worker: trim it first.
  buildCommand: "npm run build && node scripts/slim-prerender-manifest.mjs",
};
