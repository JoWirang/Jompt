# Studio Vesper North — Artist Management & Photo Production Agency (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds minimal, photography-led agency sites exactly as observed, without redesigning or "improving" them.

## Goal
Build a 1:1 replica of the Studio Vesper North homepage, a fictional New York artist management and commercial photo production company. Page title: "Photographer Agency & Commercial Photo Production — Studio Vesper North". One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`).

## Rules
- Copy all text verbatim, including casing and punctuation. Keep the inconsistency "DELIA MORROW & AURELIO TOVAR X KEYLINE" (capital X) while the other news items use a lowercase "x".
- Colours: white background `#FFFFFF`, black type and wordmark `#000000`. Photos are full colour; there is no other flat brand colour.
- Type: one giant black sans-serif wordmark (round dotted "i", sharp-angled "V"); small plain sans-serif for nav, labels and body. Generic font stacks only.
- Replace every photo with a CSS gradient panel that matches the described composition.
- Do not add sections, buttons, forms, popups, cookie banners, newsletters, eyebrows, marquees or arrow icons. No loader. No hero CTA.
- Do not build filter, sidebar or swipe behaviour that was never verified.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Studio Vesper North", domain studiovespernorth.example. Light, clean, flat, minimal design. English only, no theme toggle. Multi-page site (Home, Artists, News, About, Production, individual artist pages); this build covers the homepage.

## §2 Top Bar
One row. Left: "+ Artists". Centre-right: "News / About / All". Right: "Production +". Dropdown behaviour not verified.

## §3 Hero
Giant centred wordmark "Studio Vesper North"; to its right the line "Artist management + production." A strip of artist names: "Jonah Merrow Quill Graves Delia Morrow Jasper Kell Edwin Tam". Below, a tall staggered masonry collage of photos (blonde woman in a black top; swimmer in a blue suit underwater; hand holding a white daisy in brown hair; white cream blob on lilac/peach; green plant on beige; egg carton; older woman; redhead; basketball hoop). Some tiles carry captions such as "Delia Morrow", "Edwin Tam". Images fade in behind solid rose, beige and peach placeholders. No button in the hero.

## §4 Intro Line
"Studio Vesper North is an artist management and production company."

## §5 News
Heading "News". Text-only list in this order: "AURELIO TOVAR x SALTLINE", "DELIA MORROW x HARBOR GOODS BTS", "JONAH MERROW x NORTHSTRIDE", "JASPER KELL x MAUVELLE II", "DELIA MORROW & AURELIO TOVAR X KEYLINE", "AURELIO TOVAR x FAIRWAY & CO". Link "All News".

## §6 Manifesto
"Studio Vesper North is artist management." / "Studio Vesper North is production." / "We make beautiful work." / "Come create with us." Split into word spans; a word-by-word reveal is plausible but not verified, so keep it subtle.

## §7 Artists
Heading "Artists". List in order: Aurelio Tovar, Bea Stillwell, Cora Haskell, Delia Morrow, Edwin Tam, Garrick Byrne, Jasper Kell, Jonah Merrow, Quill Graves.

## §8 Footer
"Explore" — Production, News, About, All. "Connect" — Contact, Linkline, Photogram, Legal, hello@studiovespernorth.example. "© 2026 Studio Vesper North, All Rights Reserved."

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Hero image load-in | load | Solid colour placeholders, then photos fade in | Verified |
| 2 | Collage shift | hover/scroll | Name strip gives way to a larger, taller collage filling the viewport | Verified (trigger not isolated) |
| 3 | Masonry scroll | scroll | Offset columns scroll past; no measured parallax | Verified |
| 4 | Statement reveal | scroll into view | Word-by-word reveal | Not verified |
| 5 | Swipe, filter, sidebar, artist nav, news hover | drag/click/hover | Unknown | Not verified — do not build |

## Responsive
Viewport behaviour was not recorded. Keep the desktop layout and let the collage drop to two columns under 800px.

## What Does Not Exist
No prices, address, forms, hero CTA, popups, cookie banner, newsletter, login, cart, pagination, video, audio, maps, 3D, social embeds, language switch or dark mode. No standalone Contact page.

## Build
Single `index.html` in section order: Top bar → Hero → Intro → News → Manifesto → Artists → Footer. Gradient tiles for photos, generic sans-serif stack, links to "#".

## Verify
Compare side by side, section by section. Report differences as No. | Section | Source | Replica | Fix | Priority, ordered: architecture and interaction model, missing or invented elements, paraphrased text, small details.
