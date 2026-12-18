# Vespera 24 — Fractional Copy Chief Sales Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds loud, collage-style one-page sales sites: a pale lavender canvas, a purple oval logo, torn-paper photo collages, huge plain display lines (no semantic headings), chunky pricing tiers and a repeating services strip.

## Goal
Build a 1:1 replica of the Vespera 24 site — "Vespera 24: Fractional Chief of Copy for DTC & eCommerce brands", a fictional copywriting service. One `index.html` with the homepage and a minimal "not found" view used for `#/pricing`, `#/about`, `#/blog`, `#/contact` and `#/careers`. English copy verbatim.

## Rules
- Copy text verbatim, including the unfinished line "I have a theory that great copy", "THE LIL' ONE", "THE 'WUT' ONE" and "persuasion fuego". Do not complete or fix anything.
- Keep prices exactly: "$3,000 per month", "$5,000 per month", "$9,000 per month"; "24 hours"; "Reason #1", "Reason #2"; "3 ways". Never write a standalone three-letter currency code.
- The homepage has NO semantic headings: every display line is plain text (`<p>`/`<div>`), H1 count 0. The tab title carries the full name.
- The services strip ("SALES PAGES" / "LANDING PAGES" / "EMAILS" / "FUNNELS" / "ADS" / "WEBSITES" / "PRODUCT PAGES") is a static repeating text strip, NOT a marquee — no motion was confirmed.
- Testimonials show only the name "Rowan" on repeated cards with a panel labelled "quote text not verified"; do not invent quotes.
- There is no conventional nav menu, footer, address or phone; the only contact is hello@vespera24.example. The cursor follower seen in screenshots is decorative and not built.
- Photos (89 images in the source) become labelled CSS/SVG panels: a man holding torn paper, big red and black "X" marks, overlapping torn paper scraps, cut-out shapes.
- Colours: page lavender `#f6f0fa`, ink `#080808` / `#212121`, logo purple `#7b5cff`, accents mint `#12e2b0` and yellow `#fec84e`. Fonts: a rounded variable display sans for display lines, a neutral sans for body — generic stacks only.

---

# Replica Specification

## §1 Identity
- Name: Vespera 24. Type: one-page sales page for a fractional chief of copy for DTC and eCommerce brands.
- Tab title: "Vespera 24: Fractional Chief of Copy for DTC & eCommerce brands"; sub-paths: "Page Not Found".
- Summary (not quoted copy): weak copy, not the product, caps conversion; the founder, Theo, has 13 years of copywriting experience; owners lack time and are too close to their business; the service provides strategy, copy and a copy team.

## §2 Top bar
Top left: purple oval logo "Vespera 24". Top right: small blue link "YOUR COPY NEEDS A GROWN-UP". No other navigation.

## §3 Hero
- Collage of torn-paper photos: a man holding torn paper, large red and black "X" marks, overlapping paper scraps, cut-outs.
- Display lines: "Tear it" / "down".
- Line: "If your copy isn't converting, it's not your product."

## §4 Problem
- "You think your copy could be better, but you're not sure how."
- "Your copy needs a grown-up."
- "I have a theory that great copy" (incomplete as seen).

## §5 Two reasons
- "The 2 reasons your business has a revenue ceiling:"
- "Reason #1" — "You only have 24 hours in a day."
- "Reason #2" — "You're too close to your own business to see it clearly."

## §6 What you get (tiers)
"What you get", three tier cards (each with a short list of copy, strategy and team-support items — item text not quoted):
- "THE LIL' ONE" — "$3,000 per month"
- "THE BIG ONE" — "$5,000 per month"
- "THE 'WUT' ONE" — "$9,000 per month"

## §7 Services strip
Repeated plain-text strip: "SALES PAGES", "LANDING PAGES", "EMAILS", "FUNNELS", "ADS", "WEBSITES", "PRODUCT PAGES". Static.

## §8 Proof
- "Copy that converts (without the cringe)"
- "This stuff works."
- Repeated testimonial cards: name "Rowan" only + panel "quote text not verified".

## §9 Closing
- "Here are 3 ways we can work together:" (three ways to work together: strategy, copy, copy team — summary only).
- "You think we might be a good match?"
- Last line/link: "Upgrade your site's persuasion fuego".
- Email: hello@vespera24.example.
- Tall, near-empty lavender gaps appear between pricing and testimonials and before the closing section (intentional spacing or slow loading — unknown); keep generous spacing.

## §10 Not-found view
Large pale grey uppercase words "PAGE" / "NOT" / "FOUND" (not headings) and a small link "made on pagecraft". Nothing else.

## §8A Motion Table
Platform animation classes exist in the CSS; none was observed moving on this page.
| # | Animation (CSS) | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | medallion | 10s infinite | linear | In CSS, not observed on page |
| 2 | spin | 15s infinite | linear | In CSS |
| 3 | tada | 2.5s infinite | linear | In CSS |
| 4 | bounce / flash / bungee | 2s infinite | linear | In CSS |
| 5 | wobble-alt / shake / pulse | 2s infinite | linear | In CSS |
| 6 | block wobble on hover | .5s | ease-in-out | In CSS — use on tier cards |
| 7 | Most common transition | .1s | ease-in-out | In CSS — use on links |
| 8 | Services strip marquee | — | — | Not present (static) |
| 9 | Video | — | — | None (0 video, 0 iframe) |

## Responsive
Breakpoints at 600px, 640px and 800px: tiers and reasons stack to one column; collage simplifies; display lines scale with viewport.

## What Does Not Exist
Semantic headings, nav menu, footer, address, phone, marquee motion, testimonial quote text, cookie banner, forms, video, live sub-pages.

## Build
One `index.html` with inline CSS and JS only; hash routing for the not-found view; CSS/SVG collage panels; hover wobble on tier cards; `prefers-reduced-motion` removes the wobble. No external requests.

## Verify
- No `<h1>`–`<h6>` on the homepage; all lines are plain text.
- Three tiers with exact prices; static strip; "Rowan" cards with "quote text not verified".
- `#/about` shows "PAGE / NOT / FOUND" and "made on pagecraft"; no `<video>`, no external requests.
