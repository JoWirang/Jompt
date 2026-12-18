# Bramble Labs 546 — Global Creative Studio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds restrained studio sites: white pages, dark text, a black hero, a book-weight serif for headings and a plain sans for body.

## Goal
Build a 1:1 replica of the Bramble Labs 546 homepage, a fictional global creative studio, plus its observed sub-pages as hash views in one `index.html`: `#/contact` (studios list) and `#/pricing`, `#/about`, `#/blog`, `#/careers` (all 404 "Page not found."). Page title "Creative craft, designed to scale. — Bramble Labs 546". English copy verbatim.

## Rules
- Copy text verbatim. The brand text in the header is not an H1.
- The hero and almost every featured-work and news image area stayed solid black rectangles (images never decoded); build them as black rectangles with the label "[Black rectangle — image never decoded.]". Only the first H1 was visible; the other two H1s ("World-class campaigns", "Storytelling beyond the screen") exist in the structure but stay visually hidden.
- "Showreel 2026": no video element and nothing played — no `<video>`.
- Cookie banner: NOT shown on first load; shown after a reload of the homepage and on `#/contact`; never on 404 views; not dismissed in the observation (buttons may close it).
- No prices exist anywhere; no testimonials.
- Measured: H1 1.875rem/2.25rem with opacity transition .3s cubic-bezier(.4,0,.2,1); keyframes heroFadeIn .55s ease-out (blur 15px→0, opacity 0→1, scale 1.1→1), fade-in-up .5s ease-out; radius .25rem–1rem and pill 9999px; breakpoints 640/768/1024/1280. Fonts: book serif for H1/H2, plain sans for body — generic stacks.

---

# Replica Specification

## §1 Identity
Bramble Labs 546 — global creative studio with more than 36 years of experience across advertising, film, games and other media.

## §2 Header
Brand text "Bramble Labs 546" + nav "Services", "Work", "News", "About Us", "Contact".

## §3 Hero (black)
H1 "Creative craft, designed to scale." (visible). Hidden H1s "World-class campaigns", "Storytelling beyond the screen". Black image area.

## §4 Intro
H2 "Bramble Labs 546 is a global creative studio with more than 36 years of experience designed for a world where craft must scale." Text "Bramble Labs 546 presents itself as a global creative studio with more than 36 years of experience, working across advertising, film, games and other media."

## §5 Featured Work
H2 "Featured Work"; 8 black tiles: "Maison Verre", "The Tidal Princess", "Grand Circuit", "Lumea Paris", "Sandsea: Part Two", "Sandsea: Awakening", "Starfold+", "Night Fangs".

## §6 What we do
H2 "What we do"; list "Creative", "Production", "VFX & Computer Graphics", "AI & Emerging Technologies", "Colour", "Finishing", "Experiences & Realtime", "Design & Motion", "Sound".

## §7 Recent work
"Recent work" / "Showreel 2026" (static black panel, nothing plays).

## §8 News
H2 "The latest from Bramble Labs 546"; items "Bramble Labs 546's 2026 showreel", "Riviera Lions Silver win", "Awards at the Eastport Commercial Awards and the Frame Awards", "Opening of a Northbay studio", ""The Craft" — "The Pride King at the Canyon Bowl"". Black image areas.

## §9 Footer
H2 "Your next project starts here." + "Get in touch"; links "Work", "News", "About", "Contact", "Legal", "Careers", "Tax Rebate", "Cookie settings", "About Polyglot Group", "Open Vision x Meshgrid"; "Facebook · Instagram · LinkedIn · X · YouTube"; "Copyright © 2026 Polyglot Group".

## §10 Cookie banner
H2 "We value your privacy" / "We use cookies to enhance your browsing experience, serve personalised ads or content, and analyse our traffic. By clicking "Accept All", you consent to our use of cookies." / buttons "Customise", "Reject All", "Accept All" / "Powered by ConsentKit".

## §11 Contact view
No H1. H2 "Our studios around the world." Top area starts blank white, then a studio interior image appears after a short delay (gradient). Links "Contact" · "Get in touch". Studios: "Kingsport" — "1st Floor, 33 Gatewell Street, Kingsport KP1 1AA" — "Owen Hartley, Vice President, Kingsport Studio"; "Valcourt" — "10bis Rue des Lanternes, 00012 Valcourt" — "Julien Marchand, Managing Director, Valcourt Studio" — "Clara Devos, Head of Film & Series"; "Merville" — "Rue du Moulin 36, 0020 Merville, Belmark" — "Clara Devos, Head of Film & Series"; "Northbay" — "5th Floor, Explorer Building, Tech Park, Eastfield, Northbay - 00000" — "Arjun Mehta, Head of Studio, Northbay". No emails or phones.

## §12 404 views
pricing / about / blog / careers: H2 "Page not found." + "Go to Home" + footer; no H1; no cookie banner.

## §8A Motion Table
| No. | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | hero/work/news black areas | persistent | not recorded | verified |
| 2 | contact top blank then image | short delay | not recorded | verified |
| 3 | H1 opacity | .3s | cubic-bezier(.4,0,.2,1) | measured |
| 4 | heroFadeIn | .55s | ease-out forwards | measured |
| 5 | fade-in-up | .5s | ease-out both | measured |
| 6 | inline flex transition | 700ms | cubic-bezier(0.65,0,0.35,1) | measured |
| 7 | inline opacity + delay | 200ms, delay 250ms | ease-in-out | measured |
No motion was seen in still screenshots.

## Responsive
Grid 1 → 2 (sm) → 3 columns (lg); nav wraps under 768px.

## What Does Not Exist
No video, no prices, no testimonials, no visible second/third H1, no emails/phones for studios, no cookie banner on first load or 404 views.

## Build
Single `index.html` with hash views, inline CSS/JS, generic fonts, no external resources, `prefers-reduced-motion` disables the fades.

## Verify
Black rectangles labelled; cookie banner only after reload and on contact; 404 views correct; no external URLs.
