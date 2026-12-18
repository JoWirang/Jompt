# Folio Essays Two — Daily Word Archive / Word Blog (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds minimal, typographic one-word-per-page sites where a single huge serif word fills the desktop viewport.

## Goal
Build a 1:1 replica of the Folio Essays Two homepage (folioessaystwo.example), a fictional free archive of news buzzwords: one word per entry with its part of speech, a definition, a quote showing its use (or misuse) in the media with a named source, and "More news" / "More tweets" links. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`) showing the word "Bourse.", with the "Info" About panel; the archive and the styled 404 word page are documented below and may be shown as extra views.

## Rules
- Copy is verbatim; do not fix typos. Show ONE word (Bourse); do not rotate words automatically.
- Colours (visual estimates): white `#FFFFFF` background, near-black `#111111` text (source token `#333`), dark grey `#555555` secondary text, thin dark rules `#333333`, About panel light grey `#EEEEEE`. Highlight yellow `#fffa80` exists in source CSS. No accent colour.
- Type: a heavy serif-like display for the word heading (120px desktop, letter-spacing -4px; 100px ≤1000px, 80px ≤768px, 60px ≤640px, 34px ≤480px), a neutral sans for body at 16px / 1.4. Generic stacks only. Square corners, no shadows.
- The "More news" and "More tweets" columns stay empty, as on the live site.
- No footer, pricing, forms, cookie banner, pop-up, loader, video, carousel, marquee, counter, scroll effects or images.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Site "Folio Essays Two". It behaves like a frozen archive: no dates on any word page, quotes refer to old news, and the homepage shows a different archived word on each load (titles seen: "Folio Essays Two: Inimitable", "Folio Essays Two: Impregnable", "Folio Essays Two: Bourse", "Folio Essays Two: Suffrage").

## §2 Header
Top left "Folio Essays Two" (link "Go to today’s word"); top right icons "Info" (About) and "List" (Archive).

## §3 Word Entry (homepage)
`<h1>` "Bourse." Subtext "n." + "A stock market in a non-English-speaking country." with a "more" ⊕ link ("Read full definition (via search)"). The definition sits in a band between two horizontal rules. A three-column row: quote "The bourses were among the first to open Monday following the historic news." — "The Market Ledger"; "More news▻" (empty); "More tweets▻" (empty). Bottom prev/next: "◅Turmoil" and "Opportunistic▻". Fits in the desktop viewport; no footer.
Another observed word: "Inimitable." — "adj." — "Impossible to imitate; matchless." — quote "As with every other aspect of this match, the answer is inimitable." — "Northfield Times".

## §4 Info Panel
A light grey panel slides over the top of the homepage with heading "About" and "close" × at top right. Text: everyday buzzwords common in news media but often misused; "Folio Essays Two is a growing collection of these words, updated every weekday. Along with each word is a definition, a quote with its use (or misuse) in the media, and a news and Twitter feed on the subject."; "Designed and curated by Rowan Hale + Birch Studio. Powered by Pagewell."; "Subscribe: RSS or Daily e-mail"; "Follow @folioessaystwo".

## §5 Archive (reference)
Alphabetical list from "Abdicating." to "Yuletide." with "◅Home" below. Observed entries only: Abdicating, Inimitable, Impregnable, Bourse, Suffrage, Turmoil, Opportunistic, Roiled, Thoroughfares, Yuletide. The full count was not verified.

## §6 Styled 404 Word Page (reference)
/pricing, /about, /blog, /contact and /careers rewrite to /words/<slug>/ and show: heading "404."; "An error message displayed by a browser indicating that an Internet address cannot be found."; quote "Don't be 404, know the tech slang." — "World News Desk". Nav reads "About" / "Archive" as text, with "Word of the day" below. Page title "Folio Essays Two: 404".

## §8A Motion Table
| # | Movement | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Info panel opens / closes | Click "Info" / "close" × | Light grey panel covers the top of the page | 0.5s ease-in-out exists only for a phone flip in source CSS; desktop has none | Not observed |
| 2 | Homepage word changes | Fresh load / prev-next | Different word shown | not recorded | Not observed |
| 3 | ⊕ "more" icon pending | First load | Briefly pending before render | not recorded | Not observed |
| 4 | Prev / next navigation | Click | Page changes to the adjacent word | not recorded | Not observed |
| 5–10 | Carousel, marquee, counter, loader, scroll effects, auto-advance | — | — | — | Do not exist |

## Responsive
Desktop only observed. Source CSS: breakpoints 1520/1000/768/640/480px; the three 33.3% columns become one column at ≤640px; container max 1400px.

## What Does Not Exist
No footer, pricing, form, cookie banner, pop-up, loader, video, carousel, auto-advance, marquee, counter, scroll effect, money amounts or images. Do not replicate a browser "not secure" interstitial.

## Build
One `index.html` (word "Bourse."); a small inline script only opens and closes the Info panel and switches to the archive or 404 views.

## Verify
- Huge "Bourse." heading, "n." definition between two rules, three-column row with two empty columns, prev/next links.
- "Info" opens the grey About panel; "close" × hides it.
- No external requests, no `<video>`.
