# Custom PRD (paid tokens)

A visitor picks a template, describes their own website in their own words (with as many or as few
choices of their own as they like), and gets a PRD for it plus a ready-to-paste build prompt, which they
can then have revised for free. It is on by default;
`PRD_ENABLED=0` hides it (see `.env.example`). Changing a variable in the Cloudflare dashboard needs a redeploy.

## Coming soon / open to everyone (one switch)

Until payments are approved the Spec generator is shown as a preview only ("Coming soon").
`NEXT_PUBLIC_SPEC_LIVE` decides which one visitors get; it is **off unless it is `1`**:

| | Coming soon (default) | `NEXT_PUBLIC_SPEC_LIVE=1` |
|---|---|---|
| "Make a Spec" buttons, home link, pricing, cat | stay, marked "Coming soon" / "Soon", open `/prd/new` | open the form |
| `/prd/new` | the explainer and a shortened sample Spec (`lib/prd/sample-spec.ts`), no sign-in, no database | the Spec form |
| `POST /api/prd/generate` | 403 "coming soon", before sign-in and before any token is touched | works |
| `POST /api/payments/checkout`, buy buttons on `/account` | 403 / "Spec generator coming soon" | works |
| Header | "Browse templates" for visitors; the account button only for people already signed in | Sign in / Sign up |
| Kept as they are | `/account`, `/prd/<id>` (saved Specs, downloads, token balance), `/login`, payment webhooks | same |

To open the generator: add the **build variable** `NEXT_PUBLIC_SPEC_LIVE=1` (Workers Builds > Settings >
Build variables, or `.env.local` for local work) and redeploy. It is a build variable on purpose: Next bakes
it into the prebuilt pages (header, template pages, home) and the API routes in one go, so the two can never
disagree. Nothing else needs to change, apart from the payment keys that were already needed
(`MIDTRANS_SERVER_KEY`, `MIDTRANS_PRODUCTION=1` once the live key exists).

## Free for now, or token packs (second switch)
While the generator is open (`NEXT_PUBLIC_SPEC_LIVE=1`), a second **build variable** decides whether tokens are sold:

| | Free for now (default) | `NEXT_PUBLIC_SPEC_BUY=1` |
|---|---|---|
| `/account` | "Spec is free for now" panel, plus the Discord bonus card when Discord is set up | buy buttons (as before) |
| `POST /api/payments/checkout` | 403 "Spec is free for now" | works (needs the payment keys) |
| `/pricing`, cat helper, "get more tokens" links | free wording, Discord bonus mentioned when the invite link is set | pack price and payment methods |
| Payment webhooks, saved tokens | untouched: an order paid earlier is still credited | same |

All the payment code stays; flipping the variable and redeploying brings buying back. Every account gets
`PRD_FREE_TOKENS` (3) and the free and bonus tokens use the same writer as paid ones.

## Discord bonus (join our server, get extra free tokens)
`/account` has a "Connect Discord" button (free mode only). It signs the visitor in with Discord (OAuth2, scopes
`identify` and `guilds`, no bot needed), checks that our server is in their server list, and adds `PRD_DISCORD_BONUS`
(3) free tokens **once per Jompt account and once per Discord account** (`prd_discord`: primary key on the account,
unique Discord id, written in the same SQL statement as the tokens, so parallel clicks cannot pay twice). Only the
Discord id and display name are kept; the access token is used for three requests, then revoked. Code:
`lib/discord.ts`, `app/api/discord/connect` and `callback`, `claimDiscordBonus` in `lib/prd/accounts.ts`.
`npm run discord:check` tests the Discord side with a fake Discord.

Setup (once):
1. Discord Developer Portal > New Application > OAuth2: copy the **Client ID** and **Client Secret**, and add the
   Redirect `https://jompt.my.id/api/discord/callback` (exactly; no trailing slash).
2. Discord (server owner): Settings > Advanced > Developer Mode on, right-click the server icon > Copy Server ID.
3. Worker secrets (Cloudflare > Workers > jompt > Settings > Variables and Secrets): `DISCORD_CLIENT_ID`,
   `DISCORD_CLIENT_SECRET`, `DISCORD_GUILD_ID`. Secrets take effect at once, no redeploy.
4. Build variable `NEXT_PUBLIC_DISCORD_INVITE=https://discord.gg/<code>` (public link, a permanent one that never expires)
   so the pricing page, the cat and the Join button can show it; redeploy.
Without the three secrets the Connect button simply does not appear; without the invite link only static pages and
the cat leave the Discord bonus out. Outcomes come back as `/account?discord=ok|notmember|account-used|discord-used|denied|busy|error`.

## Tokens
- Every account starts with `PRD_FREE_TOKENS` (3).
- Free tokens (starter and bonus) get at most `PRD_AI_FREE_DAILY_CAP` (30) AI Specs per day, all accounts together, counted
  in `site_counters` per Jakarta date. After that they get the instant writer, so nobody is turned away. Paid tokens are
  not limited. To change the number, add `PRD_AI_FREE_DAILY_CAP` as a **Secret** on the Worker (Settings > Variables and
  Secrets); a plain-text variable set in the dashboard is removed by the next deploy.
- A pack (default 5 tokens, Rp 10.000 or $1) adds paid tokens (only when `NEXT_PUBLIC_SPEC_BUY=1`). Paid tokens are spent first.
- `PRD_GENERATOR=ai` makes every token (free, bonus and paid) use the AI writer; `template` turns AI off.
  The AI writer needs `PRD_AI_API_KEY` and `PRD_AI_MODEL`; without them it falls back to the instant writer.
- `PRD_AI_PROVIDER=openai` works with any OpenAI-compatible API (set `PRD_AI_BASE_URL`);
  `anthropic` uses the Claude API.
- `PRD_AI_MODEL` can be a comma list (`model-a,model-b,model-c`): later models are fallbacks if the earlier one fails.
- If generation fails the token is returned.
- Revisions cost no token (see "Free revisions").
- 9router: `PRD_AI_PROVIDER=openai`, `PRD_AI_BASE_URL=https://<9router host>/v1`, `PRD_AI_MODEL=<model or combo>`,
  `PRD_AI_API_KEY=<key from the 9router dashboard>`. 9router must be on a public URL (VPS, Docker,
  Cloudflare Tunnel); `localhost` on a laptop cannot be reached from the server. Set `REQUIRE_API_KEY=true` on it.

## How a Spec is written
Both writers start from the same analysis (`lib/prd/brief.ts`), so the instant and the AI Spec agree.
- **Kind of site.** `lib/prd/suggest.ts` reads the business name, description and goal (not the audience) and picks one of
  17 kinds (creator, food, shop, portfolio, professional services, local service, health, app, education, travel,
  construction, community, nonprofit, events, real estate, game, general). The template's site type is only a fallback.
  A description that clearly offers two things ("a bakery that also teaches baking classes") also gets a second kind
  (`detectSecondary`): it needs an explicit cue such as "also", "plus", "sekaligus", and the main kind must not be a
  cause-type one (nonprofit, community, events, creator, game, general), where another subject is only a topic. A mixed
  site keeps the pages and features both sides need, asks the second kind's best questions ("Because you also mentioned
  ..."), and the Spec says so in the overview and section 8.
- **The site looks like the template.** By default ("Like the template") the Spec takes the template's colours and
  typefaces: the planner reads them from the template's prompt (`palette`, `fonts` in the plan, checked by `parseLook` in
  `lib/prd/reference.ts`), and the record's preview palette stands in when there is no plan. The Build prompt has a
  REFERENCE LOOK block (the design digest, plus the address of the real site's screenshot when there is one), a PICTURES
  rule (no placeholder boxes) and a DO NOT list of machine-made decorations (`NO_AI_TELLS`; `dropAiTells` also removes
  orders for them from what the models write).
- **Colours.** `lib/prd/palette.ts`: a picked topic palette or the owner's own colours win; "Match my topic" asks for a
  palette that fits the subject; otherwise the template's. Every kind of site has 3-4 palettes (`MORE_MOODS` in `suggest.ts`, each with tone tags and subject words).
  `rankMoods` scores them by the chosen tone, then words in the description, then the kind's default, and uses the
  business name only to break ties; a dark or niche palette leads only when the tone or subject asks for it. The Spec
  lists two alternatives, and the form shows the top three as cards (tapping one writes "Palette: <name>" in the colours
  box). Contrast is computed and fixed (text 7:1, button label 4.5:1) for every palette, and `npm run spec:check` tests
  all of them. To add a palette, add an `m(...)` entry for that kind in `MORE_MOODS`.
- **Subject logic** (`lib/prd/subject.ts`, pure functions, also run in the browser). Template drives only the visual style;
  what the site needs comes from its kind:
  - `NEEDS` lists the real facts each kind cannot do without (a game: the play link, 3-5 rules, heroes, platform, community
    link; a cafe: menu with prices, hours, address, how to order; plus a contact method and the pictures they have). The
    owner's answers live in `PrdInput.facts` (keys of those needs, max 12, 400 characters each). A link, a contact and
    hours/address typed in the description or "anything else" are recognised without asking twice.
  - `readiness()` scores the brief 0-100 (description 20, audience 8, goal 8, facts 64 split by weight): under 45 is
    "needs more detail", 75 and up is "strong". The form shows it as a meter with the single most valuable next fact; it
    never blocks generating.
  - `reconcile()` drops pages and features that do not belong to the kind (no food Menu, Products or Booking for a game)
    unless the owner's own words call for them (`CUES`), swaps each dropped page for the kind's core page, adds a Contact
    page when a contact form was chosen, and records every change. The Spec says what it changed (section 4) and asks
    about it (section 11). To change what fits a kind, edit `UNFIT` (with a reason) and `CUES` in `subject.ts`.
  - `lib/prd/depth.ts` holds what is specific to each kind: where each fact goes when it has no page of its own (`PLACE`),
    the five questions visitors really ask (`FAQS`), one goal row only that kind has (`KIND_GOAL`), what to prepare
    (`ALSO_NEED`) and technical care (`TECH`, for example structured data and how donations are handled). The AI brief
    carries the same lines.
  - To add a kind: add it to `ARCHETYPES` in `suggest.ts`, then `NOUNS` and `HOME` in `copy.ts`, `IDEAS` in `brief.ts`,
    `NEEDS` and `UNFIT` in `subject.ts` and `FAQS` in `depth.ts`; TypeScript flags what is missing. A page with its own
    layout also needs a builder in `template-writer.ts` (otherwise it gets a plain outline marked as the owner's to define).
- **Thin answers.** The Spec never tells the owner to "hide until you supply it". For each missing fact it writes a concrete
  sample marked *(Example — replace)* (the owner's real answer is used word for word when given), so every page works today
  and the owner knows what to swap. Only reviews, numbers, prices, addresses and claims stay as labelled placeholders.
  Section 8 lists what was given, what is missing and the sample used meanwhile; section 11 asks the best questions with what
  was assumed. The AI prompt carries the same facts, samples and rules.
- **Language.** The Spec text is English; the website copy inside it follows the chosen site language (English or Indonesian
  in the instant writer, any language in the AI writer).
- **Instant writer** (`lib/prd/template-writer.ts`, copy in `lib/prd/copy.ts`): 11 sections plus a self-contained build prompt,
  goals with a stated reason, no repeated headlines. Runs in a few milliseconds, so it fits the free-plan CPU limit.
- **AI writer** (`lib/prd/ai-writer.ts`): the same outline with quality rules in the prompt. By default the Spec is written in
  parts at the same moment (`lib/prd/ai-parts.ts`, see "Writing the Spec in parts" below); `PRD_AI_PARALLEL=0` asks for the
  whole Spec in one request instead. In one-call mode the answer is checked (`finishSpec`): a Spec that is cut off or has no
  build prompt moves on to the next model in `PRD_AI_MODEL`, and a missing section 11 is added from the analysis.
- **Form** (`components/prd/PrdForm.tsx`): one page. Only a name and a free description (up to 4,000 characters) are
  required. Everything else is optional and folded: website format (AI decides, one page, several pages), pages and
  features ("AI decides", or the visitor's own picks, including names they type: 10 pages, 8 own features), goal and
  audience, tone and colours, the facts this kind of site needs (with the brief-strength meter), site language, content,
  notes, and which AI builder the build prompt is for. What is left alone is sent empty, so the planner decides it; what
  the visitor chose is kept exactly (`ownPages`, `ownFeatures`).
- **Viewer** (`components/prd/SpecDocument.tsx`): renders the Markdown as a page with contents and colour swatches, with a
  switch back to raw Markdown. Copy and download still use the raw Markdown.
- `npm run spec:check` builds Specs for sample briefs (English and Indonesian) with the instant writer and fails on missing
  sections, unfilled placeholders, repeated headlines or low contrast. It also checks the subject logic with the MC Gogo
  game (no Menu, Products or Booking; How to play and Characters present; owner facts used word for word; readiness
  rises with facts; the AI brief carries the fitted pages and the no-empty-sections rule). It needs no network or AI key.
- `npm run spec:matrix` builds a thin and a rich brief for every kind (plus a mixed site, an unknown subject and an
  Indonesian one) and fails when a kind is misread, a page does not fit, a page has no section, a fact the owner gave is not
  in the Spec, a thin brief has no marked example, a headline repeats, or a rich brief does not reach "strong" (75).
  `-- --write` writes the Specs to `/tmp/matrix`.
- `lib/prd/redact.ts` scrubs the API key, the AI address, bearer tokens and URLs from any error text before it is logged
  or thrown; `npm run ai:check` proves a provider that echoes them leaves nothing in the logs.

## Planning before writing
With the AI writer, a first request (`lib/prd/architect.ts`) plans the site before anything is written: pages, the
sections on each page, how each section is composed (its "look"), features, format, the template's colours and fonts,
what kind of business this is and who visits, and the facts, colours, tone and language found in the description. It reads a digest of the template's prompt (`designDigest` in `lib/prd/blueprint.ts`:
the look of each section, without the reference's copy and brand). The answer is cleaned by `parseBlueprint` (only facts
the owner really wrote are kept, names are sanitised), turned into the same page plans the instant writer uses
(`lib/prd/shape.ts`), and every part is then written from that plan. The design part also writes an "Art direction" text,
and the Build prompt (still assembled in code) carries the tokens, that art direction and a headline, text, button and
layout line for every section. A long one can be sent page by page (`lib/prd/steps.ts`, "Build it page by page").
- The planner gets at most 60 s (30 % of the budget). If it fails, a new Spec is written from the standard plan.
- `PRD_AI_ARCHITECT=0` turns planning off.

## Free revisions
`POST /api/prd/<id>/revise` with `{ instruction }` (5-600 characters) writes a new version of a saved Spec from the
version on screen. No token; `PRD_MAX_REVISIONS` (2) per Spec, counted on the first version in the same statement that
takes the slot (`startRevisionCharge`), and given back when the revision is not delivered.
- A revision uses the same AI pipeline and must be as good as the Spec it starts from: it never falls back to the
  instant writer, every part has to succeed, and text the request did not ask to shorten is kept if the new one is
  clearly thinner. Specs made by the instant writer before this existed have no structured data and cannot be revised.
- Free revisions have their own daily cap, `PRD_AI_REVISION_DAILY_CAP` (60, counter `ai_rev:<date>`), so they never use
  up what new free Specs need. Specs paid with a token are not capped.
- Each version is its own row in `prd_documents` (`root_id`, `revision`, `data`); the account list shows one entry per
  Spec and opens the newest version.

## Cloudflare
- Everything here runs on Workers: Neon's HTTP driver, Auth.js, plain `fetch` to the AI provider and Xendit.
- `PRD_ENABLED=0` must be set at build time (header and template pages are prebuilt) as well as at runtime to hide the feature.

## Setup
1. Database: create a Neon Postgres database (free plan) at neon.tech and put its connection string
   in the Worker's `DATABASE_URL` secret. Tables are created automatically on first use.
2. Google sign-in: Google Cloud Console > APIs & Services > Credentials > OAuth client (Web).
   Authorized redirect URI: `https://jompt.my.id/api/auth/callback/google`.
   Set `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`, and `AUTH_SECRET` (`npx auth secret`).
3. Payments (`PAYMENT_PROVIDER`, default `midtrans`):
   - Midtrans accepts individuals: a KTP is enough for QRIS, GoPay and bank transfer; cards also need an NPWP.
     Set the secret `MIDTRANS_SERVER_KEY` (sandbox key first, then the production key with
     `MIDTRANS_PRODUCTION=1`) and set the Notification URL in the Midtrans dashboard to
     `https://jompt.my.id/api/payments/midtrans`. Only low-fee methods are offered by default
     (`MIDTRANS_METHODS`). Rupiah only; foreign cards are converted by the card issuer.
   - Xendit (`PAYMENT_PROVIDER=xendit`) needs a registered business (PT, CV, PT Perorangan). Set
     `XENDIT_SECRET_KEY`, `XENDIT_WEBHOOK_TOKEN` and the callback URL
     `https://jompt.my.id/api/payments/xendit`.
   Until the keys are set, the buy box says packs are coming soon.

## Code
- `lib/prd/` config, form validation, the two writers, the shared analysis (`brief`, `suggest`, `palette`, `copy`), balances
- `lib/db.ts` Neon connection and table setup; `auth.ts` + `lib/session.ts` sign-in
- `lib/payments/` checkout, Midtrans and Xendit
- `app/prd/new`, `app/prd/[id]`, `app/account`, `app/login`
- `app/api/prd/*`, `app/api/payments/*`, `app/api/auth/*`

## Writing the Spec in parts

A model writes about 55 tokens a second, so a whole Spec (8-9k tokens) took 160-170 s in one request. The default writer cuts
it into parts that are written at the same time, which brings it to roughly the time of the longest part (about a minute):

- **Parts.** `front` (sections 1-4), `pages` (section 5, in one to three groups of pages), `design` (6-8: features, design,
  content checklist) and `back` (9-11). With three page groups, `front` and `back` share one request (`frame`), so a Spec
  never has more than five requests: a Worker keeps about six connections open. Only `design` receives the template's
  design reference prompt.
- **A shared plan, computed in code before any request.** Every part gets the same block: the pages and their sections
  (from the instant writer's page plans), the palette tokens and fonts, the button wording, the SEO titles, and for each
  fact the owner gave the one page and section where it is quoted word for word. This is what keeps the parts consistent
  (no repeated lists, one palette, the same page and section names). It costs no extra request.
- **The Build prompt is not written by the model.** It is assembled in code from the page copy the model wrote (the same
  builder as the instant writer), so it always matches section 5 and holds nothing but text a visitor could read. The
  "Template layout" lines of section 5 also come from code.
- **Reading the answers.** Each part must use an exact format (`parsePart`). A part that cannot be read moves on to the next
  model in `PRD_AI_MODEL`. Inside a part that was read, a section or a page that looks wrong is replaced by the instant
  writer's text for it (logged). Repairs made after reading: a headline repeated on another page gets the instant headline,
  an "Example — replace: Add ..." instruction is replaced, and a section that lost a fact the owner gave goes back to the
  instant text, which quotes it.
- **When a part fails** on every model, its sections come from the instant writer. The Spec is delivered when at least
  three parts (and at least 60 %) were written by the AI; otherwise it fails like any AI failure (token refunded).
- **Settings.** `PRD_AI_PARALLEL=0` (one request for the whole Spec), `PRD_AI_PARALLEL_MAX` (requests at once, default 5),
  `PRD_AI_PART_MAX_TOKENS` (answer limit of one part or of the plan, thinking included, default 16000). A part waits at most 40 s for its first word.
- **Logs.** `AI part: <id> written by <model> in <s>s` (with what fell back), `AI part failed: <id> <model> after <s>s: ...`,
  then `AI Spec written in <n>/<m> parts in <s>s`. The timing and usage lines carry the part id.
- **Tests.** `npm run ai:check` (fake server: parts really run at the same time, a failed or unreadable part falls back,
  facts survive, no secret in logs, the planner's plan is used, a revision applies the change without getting thinner and
  delivers nothing when a part fails) and `npm run spec:matrix` (every kind: parts cover each page once, and the instant text
  survives a round trip through the answer format byte for byte).

## Slow or failing AI: time limits and refunds

- **Streaming.** The AI answer is streamed (`lib/prd/ai-writer.ts`). A long Spec takes over a minute, and a tunnel or proxy
  in front of the model drops a request that stays silent that long (this is what made every model fail after about two
  minutes in the first incident, three models in a row = six minutes). Data now keeps flowing.
- **One time budget.** All models share `PRD_AI_TIMEOUT_SEC` (default 200 s). A model that sends nothing for
  `PRD_AI_FIRST_BYTE_SEC` (90 s) or stalls for `PRD_AI_IDLE_SEC` (45 s) is dropped and the next one is tried; when the
  budget is spent the visitor gets a clear "too slow" message instead of waiting. The form also stops waiting after 230 s.
- **A token is never kept for a Spec that was not delivered.** `startCharge` takes the token and records the attempt
  (`prd_charges`) in one statement. The route then either settles it (Spec saved) or refunds it. If the request dies
  in between (the Worker is killed, the tab is closed), the attempt is still `pending`; any attempt older than 6 minutes is
  refunded the next time the balance is read or a new Spec starts.
- **Status for the cat helper.** `prd_charges.template_slug` records which template a Spec was started from, and `GET /api/prd/status`
  lists the visitor's running, finished and failed Specs. See `docs/cat-helper.md`.
- **Logs.** Each model failure is one line (`AI model failed: <model> after <s>s: <reason>`), and each answer logs
  `AI usage: <model> in=<tokens> out=<tokens>` when the provider reports it (otherwise an estimate marked with `~`).
- **Reading a slow Spec.** Each answer logs `AI timing:` with the seconds to the first data, to the first answer text, the
  total, how many network reads the answer came in, and how many characters of "thinking" a model sent first. A long
  answer that arrives in 1-3 reads means something between the Worker and the model buffers the stream (a quick tunnel
  can do this): set `PRD_AI_STREAM=0`. Long "thinking" before the first word: set `PRD_AI_REASONING=low` (DeepSeek models already get "low"
  when it is unset). An answer cut off at the limit is asked for once more with thinking off.
- **Checks.** `npm run ai:check` runs the writer against a fake server that streams, hangs, stalls, errors and cuts off.
