# Hosting on Cloudflare Workers

Jompt runs on Cloudflare Workers through the OpenNext adapter
(`@opennextjs/cloudflare`). Vercel was retired on 8 Dec 2026; this is the
only host.

- Live site: https://jompt.my.id (custom domain, see below). https://jompt.jompt.workers.dev still works.
- Deploys: Workers Builds is connected to `JoWirang/Jompt`, branch `main`, so
  every push to `main` builds and deploys automatically. A failed build keeps
  the previous version live.

## Commands

| What | Command |
| --- | --- |
| Build for Cloudflare | `npm run cf:build` |
| Run the Cloudflare build locally | `npm run cf:preview` |
| Deploy (needs `wrangler login` or `CLOUDFLARE_API_TOKEN`) | `npm run cf:deploy` |

`cf:build` runs `next build` through OpenNext, then
`scripts/cloudflare-assets.mjs`, which copies the data the server reads
(prompt records, the card index, a search index and the
`sites/<gallery>/<slug>/index.html` of every rebuilt template) into the Worker's static assets under
`/_files/`. To stay under the asset file limit, files no page shows are left out: previews of
templates that are not rebuilt, thumbnails of templates that have a screenshot of the real site, and the screenshots
themselves (served by a second Worker, below). Workers have no file system, so `lib/files.ts` reads those files
through the `ASSETS` binding on Cloudflare and from disk everywhere else.

The Worker's entry point is `worker.ts` (`main` in `wrangler.jsonc`): it re-exports the OpenNext worker from
`.open-next/worker.js` and adds a `scheduled` handler for the cron trigger (`0 3,15 * * *`), which announces new
templates on Discord. See `docs/discord-bot.md`.

## Screenshots (the image Worker)

The screenshots of real sites (`public/originals`, written by the capture workflow) stay in git, but visitors load
them from a second Worker, `jompt-img`, at https://img.jompt.my.id/originals/<slug>.webp. It has no code, only static
files (`wrangler.img.jsonc`). `data/screenshots.json` holds the address; an empty `host` serves them from the site's
own Worker again, which only fits while the site stays under 20,000 files.

- `scripts/deploy-images.mjs` runs inside `npm run cf:build` on Workers Builds of `main` and deploys that Worker with
  the build token (it needs `Workers Scripts: Edit` and, for the domain, `Workers Routes: Edit`, which Cloudflare's
  default build token has). Only new or changed files are sent. A failed deploy fails the build, so the previous
  version of the site stays live.
- A deploy from a laptop does not send the pictures by itself: run `IMAGES_DEPLOY=1 node scripts/deploy-images.mjs`
  first (after `npx wrangler login`).
- Pages ask for `...webp?v=<hash of the file>`, so a retaken screenshot shows at once. `/originals/...` on
  jompt.my.id redirects to the image Worker, so older links keep working.
- Cost: none. Requests for static files are free and do not count toward the 100,000 requests a day of the free
  plan, and there is no metered product to run up a bill. The limit to watch is 20,000 pictures.

## Limits and rules

- Search on Cloudflare matches title, slug, gallery, category, site type,
  style and tags, but not the full prompt text (parsing ~50 MB of prompts in
  one request is beyond a Worker's limits).
- Pages built at build time are served from static assets
  (`open-next.config.ts`); other pages render on each request.
- Template pages are all built at build time (`prerenderSlugs` in `lib/store.ts`):
  drawing one on request takes about four times the CPU, and crawlers that walk the
  catalog ran the Worker into its limit (error 1102). Each built page is one more
  asset file, so the number is capped to what the 20,000 files leave; any beyond that
  render on request. `scripts/slim-prerender-manifest.mjs` trims the list of built
  pages before it is bundled into the Worker.
- Next's `<Link>` loads every page whose link is on screen. Cards use `QuietLink`
  (`components/PromptCard.tsx`, loads on mouse-over) and links to pages drawn on
  request have `prefetch={false}`; do the same for new lists of links.
- Free plan limits that matter: 20,000 static asset files per deploy (the
  build script fails above that and prints the count), about 10 ms CPU per
  request (keep request-time work small), 3 MiB Worker size after gzip.
- Any server code that reads a repo file at request time must use
  `readDataFile` from `lib/files.ts`, and the file must be copied into the
  assets by `scripts/cloudflare-assets.mjs`. A plain `fs` read works locally
  but fails on Workers.

## Connect the repo (Workers Builds, already done)

1. Cloudflare dashboard > Workers & Pages > Create > Import a repository.
2. Pick `JoWirang/Jompt`, branch `main`. Project name: `jompt` (must match
   `name` in `wrangler.jsonc`).
3. Build command: `npm run cf:build`
4. Deploy command: `npx opennextjs-cloudflare deploy`
5. Build variables: `NODE_VERSION` = `22`.
6. Save and deploy. The site first appears at https://jompt.jompt.workers.dev.

Runtime settings (PRD feature, database, sign-in, Xendit; see
`.env.example` and `docs/custom-prd.md`) go in the Worker's Settings >
Variables and Secrets. `PRD_ENABLED` is also read at build time (prebuilt
pages), so set it as a build variable too, with the same value.
`NEXT_PUBLIC_SPEC_LIVE=1` (open the Spec generator; off = "Coming soon") is a
build variable only, see `docs/custom-prd.md`.
Google sign-in redirect URI: `https://<domain>/api/auth/callback/google`.
When the domain changes, update the Google OAuth redirect URI and the Xendit
callback URL to the new domain.

## Custom domain (jompt.my.id)

The DNS zone `jompt.my.id` lives in the same Cloudflare account (free plan); the
registrar's nameservers point to the two Cloudflare nameservers shown on the
zone. `jompt.my.id` is attached to the `jompt` Worker as a Custom Domain
(Workers & Pages > jompt > Settings > Domains & Routes), and `www.jompt.my.id`
redirects to `https://jompt.my.id`. Custom domains are managed in the
dashboard, not in `wrangler.jsonc`, so a deploy never removes them. The
`*.workers.dev` address keeps working as a fallback.

## Rate limiting

Two layers protect the routes that spend tokens or start payments. Neither
touches the payment webhooks (`/api/payments/midtrans`, `/api/payments/xendit`),
so a payment notification is never delayed or refused.

1. **WAF rate limiting rule** on the zone `jompt.my.id` (phase `http_ratelimit`,
   free plan: one rule, counted per IP and Cloudflare location over 10 seconds,
   block lasts 10 seconds). More than 20 requests in 10 seconds from one address
   to any of these gets `429` with `{"error": "..."}` as JSON:
   `POST /api/prd/generate`, `POST /api/payments/checkout`, `POST /login`,
   `/api/prd/*` (Spec download), `/api/auth/signin*`, `/api/auth/callback*`.
   `/api/auth/session` (read on every page view) and normal page loads are not
   counted. The rule lives in the dashboard (Security > WAF > Rate limiting
   rules), not in this repo; if it is lost, recreate it with the expression
   above, action Block, response 429 `application/json`.
2. **Workers Rate Limiting bindings** (`ratelimits` in `wrangler.jsonc`, code in
   `lib/rate-limit.ts`), 60 second windows: `RL_IP` 30 per address per route,
   `RL_SPEC` 5 Spec requests per signed-in user, `RL_PAY` 5 checkout requests per
   signed-in user. They run before a token is taken or a payment is created.
   Counts are per Cloudflare location and approximate, and a limiter that fails
   lets the request through. `npm run ratelimit:check` tests the helper offline.

Both answer `429` in the same `{ "error": ... }` shape the pages already show.

## Usage totals on the home page

The home page shows two public totals, "Specs generated" and "prompts copied"
(`components/SiteStats.tsx`, fed by `GET /api/stats`). Only totals are stored, nothing about who did it.

- **Specs** are counted from the saved documents (`select count(*) from prd_documents`), so the number
  is always the real one and needs no extra writes.
- **Prompt copies** are one row (`prompt_copies`) in the `site_counters` table, which is created with the
  other tables on first use (`lib/db.ts`). `POST /api/stats/copy` adds 1. The page calls it only after a
  copy really worked (template card, template page, and the Spec's "Copy build prompt" button), and counts a
  prompt once per browser tab session (`lib/track.ts`), so repeated clicks do not inflate the number.
  The request has no body, and the route is behind the `RL_IP` limit (key `copy:<ip>`) and the cross-site check.
- Both totals always show once loaded (a real 0 shows as 0). If the database is unreachable the card is hidden.
- The home card stays live: it asks `GET /api/stats` every 10 seconds while the tab is visible, at most 60
  times per visit (a tab left open does not keep the database awake all day; coming back to the tab asks at
  once). A new prompt copy or Spec, by anyone, plays its own animation (the whole card hops like jelly with a
  "+1" for a copy; a higher, wobblier jump with squinting eyes, sparkles and "+1" for a Spec); the visitor's own
  copy shows at once and is not animated twice.
- `GET /api/stats` keeps the answer in the Worker's memory for 8 seconds (`CACHE_MS` in `lib/stats.ts`), so polling
  does not become one database query per visitor (every query wakes the sleeping Neon database). Raise it to
  trade freshness for fewer wake-ups.
- Look: the numbers use Bagel Fat One cut down to the digits (`app/fonts/`, our own 1.6 KB file, OFL licence
  included). The card and the cat's head are ONE black outline (`lib/stats-blob.ts`): the head and ears
  (`lib/stats-head.ts`, generated from the logo by `python3 scripts/make-stats-head.py`, which smooth-unions the
  cat with the card's top edge) grow out of the card through concave fillets; the eyes and nose are holes in the
  same path and black eyelids blink over them. Uneven corners, a gentle hump on top, a slightly sagging belly,
  no overlay. Change the cat's size or the card line in the script and `HEAD_RISE` follows (the page keeps that
  space free above the card); long numbers get a smaller size so they always fit.
