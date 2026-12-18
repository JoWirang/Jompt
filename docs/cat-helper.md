# The cat helper

A small Jompt cat sits in the bottom corner of every page. Tap it and a chat panel opens. It does two jobs:

1. **Find a template.** The visitor types what they want ("dark restaurant site", "toko kopi minimalis",
   "fintech app") and the cat answers with ranked template cards, quick replies and a link to the full search.
2. **Track a Spec.** For a signed-in visitor it shows which Specs are being written, which are done (with a link),
   and which failed (and whether the token was refunded).

**No AI API is used for either job.** The search is plain code: it cannot cost money, cannot be rate limited by a
provider, and answers in a few milliseconds. English and Indonesian both work, and the panel follows the header
language toggle.

## How the search understands a sentence

`lib/helper/` (pure text code, shared by the server and the browser):

| File | Job |
| --- | --- |
| `text.ts` | normalise (case, accents), tokenise, light stemming (plurals, Indonesian `-nya/-lah/-kah`), edit distance for typos |
| `aliases.ts` | short forms and slang read first: `porto` is portfolio, `resto` restaurant, `ecom`/`olshop` e-commerce, `lp` landing page, `compro` company profile, `hp`/`apk` mobile app, `nikah` wedding... |
| `facets.ts` | word tables for site types, styles, categories, galleries, "live preview"; `parseQuery()` turns a sentence into facets plus leftover words |
| `intent.ts` | `classify()`: greeting, thanks, help, "status of my Spec", tokens, "make a Spec", "surprise me", "show more", FAQ, or a search |
| `faq.ts` | short answers (what is Jompt, price, tokens, licence, how to copy a prompt...) matched by weighted words |
| `find.ts` | server only: ranks the catalog for a parsed query (`GET /api/helper/search`) |

Short forms, in this order (`parseQuery`):

1. **Aliases** (`aliases.ts`): an explicit table of what people really type, in English and Indonesian. The longest form wins
   ("web app" before "app"). To add one, put the form in the row of the words it stands for (the target must be words the
   tables already know).
2. **Completion** (`complete()` in `facets.ts`): a word the tables do not know is read as the start of a known word
   ("portf" -> portfolio, "restau" -> restaurant), or, when it has no vowels at all, as that word without them
   ("prtfl", "dshbrd", "rstrn"). It only happens when every word it could mean belongs to the same row, so "mobi"
   (mobile or mobil?) is left alone, and short real words ("city", "park", "host") are never completed.
3. **Typos** (edit distance), as before.

A word the catalog itself uses (a brand name or a real word such as "stack" or "sound") and a word that belongs to the
helper (intents, FAQ topics such as "account") are never completed or corrected: `parseQuery(text, { isWord })`. A longer
phrase also claims its own words, so "company profile" is business (not a portfolio) and "coffee shop" is food (not
retail). Whatever was changed is shown to the visitor as "I read “porto” as “portfolio”."

Ranking: site type is a hard filter (up to two types), style/category/words/hints are soft boosts, templates that meet
every wish come first, live previews get a small bonus, ties are deterministic. Typos are corrected only when the
word is not already a known word (so "dark" is never "corrected" to "park"). If nothing matches, the cat says so and
offers popular types instead of guessing.

To add a synonym, edit the tables in `facets.ts` (types come from `TYPE_WORDS` in `lib/spec-guess.ts`); to add an
answer, add an entry to `FAQ` in `faq.ts` plus its `bot.f.*` text in `lib/i18n.ts`. Run `npm run helper:check` (about
about 200 checks covering intents, facets, typos, about 70 short forms and slang, ranking, Indonesian).

## How the Spec tracking works

- `GET /api/prd/status` (per user, never cached) returns `{ signedIn, tokens, generating[], recent[], failed[] }`.
  It is one SQL statement over `prd_charges` and `prd_documents` (`specStatus()` in `lib/prd/accounts.ts`). Attempts
  older than 6 minutes count as stale and are not shown as "writing".
- `prd_charges.template_slug` (added by `ensureSchema`, nullable) lets the cat say which template a Spec is based on.
- The Spec form and the cat talk through the browser event `jompt:spec` (`lib/spec-events.ts`: `start`, `done`,
  `failed`), so the cat reacts at once without a request. The form only sends the visitor to the finished Spec if they
  are still on the form; if they went browsing, the cat tells them it is ready instead.
- While the panel is open **and** a Spec is generating, the cat polls every 5 s. A closed panel never polls, and
  opening the panel is the only thing that wakes the database. The home page and the catalog still need no DB.

## Animation

The cat uses the same moves as the cat on the home usage card (CSS in `app/globals.css`, component
`components/AnimatedCat.tsx`, a white cat for the black circle). Layers: pop (appears) > mood > idle (breathes, tilts its
head) > eyelids that blink. Moves stay inside the circle (`lift` = how far it may jump).

| Where | Moods |
| --- | --- |
| Corner button | pops in on load, leans on hover, waves with the greeting bubble, bobs ("work") while a Spec is written, hops when a Spec starts, cheers with sparkles when one is ready, shakes its head when one fails, wiggles every few seconds while a message is unread |
| Chat header | waves when opened, sways its head ("think") while a search runs, happy (squint + hop) when results come, shakes its head when nothing is found, cheers for a ready Spec |
| Typing row | small thinking cat |

**Opening and closing (the liquid).** `components/LiquidMorph.tsx` draws one black blob in a fixed full-screen SVG layer
(z 54, under the button at z 55 and the panel at z 60). It starts as exactly the cat button's circle and stretches up and
out into the panel's rectangle: each of the four edges moves from the button's box to the panel's box with its own
delay and a small overshoot (the top shoots up first, the bottom lifts off the button last), the corners are rounder than
either end while it moves, and a slow wobble runs along the outline. It turns from black to white as it fills; the
panel's content fades in when it is about 60% there, then the panel's own white background, border and shadow fade in under
it. Closing is the same blob falling back into the button (far edges first, no overshoot) while the content fades out.
No blur or SVG filter is used (slow on phones): one path is rewritten per animation frame. Open takes 760 ms, close 520 ms.
Opening or closing again halfway continues from where the blob is. On phones the panel is full screen, so the blob grows
to the whole screen while the button shrinks and fades into it. "Reduce motion": no blob, the panel just appears and
disappears. The panel state machine (`closed > opening > open > closing`) is in `CatPanel.tsx`; its CSS
(`.cat-panel[data-liquid]`, `data-reveal`) is in `globals.css`. To change the feel, edit `OPEN_MS`, `CLOSE_MS`, `DELAY`,
`DELAY_CLOSE` and `BACK` at the top of `LiquidMorph.tsx`.

`moodFor()` in `CatPanel.tsx` picks the mood from the answer, so a new answer type needs no animation code. Result cards
and chips pop in one after another, and everything except the liquid is transform/opacity only. "Reduce
motion" collapses every animation to one instant frame (the global rule in `globals.css`).

## Limits and cost

- The panel code is loaded on first hover/focus/touch of the cat (`next/dynamic`, no SSR), so it adds no weight to the
  first paint.
- `/api/helper/search` is cacheable (60 s browser, 5 min edge) and uses the `RL_IP` limiter with key `helper:<ip>`;
  `/api/prd/status` uses `status:<ip>`. The Cloudflare WAF rule already covers `/api/prd/*`.
- The first search on a fresh Worker isolate builds a word index from `search.generated.json` (about 15 ms of CPU, once
  per isolate). This needs the paid Workers plan (the free plan caps CPU at 10 ms); the Jompt Worker already runs on it.
- The cat sits above the Spec form's sticky bar on phones (`bottom-[6.25rem] md:bottom-4`), under the sign-in popup
  (z 55 vs 100), and honours reduced motion.

## Not covered by automated tests

The signed-in status flow against the real database, the real Spec event flow, and real phones. They were checked
with a fake API in Playwright and with pglite for the SQL.
