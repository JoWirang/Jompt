---
title: Canticle House — Daybreak Canticle
sourceUrl: https://spiritus.art
siteType: Music
author: agot
tags: sacred music, event landing, serif editorial, immersive premiere, anchor navigation
---

# Canticle House — Daybreak Canticle

## Role

You are a senior front-end engineer and editorial web designer building a
single-page event site for a large-scale sacred music premiere. You work from
measured values only: every colour, size, duration and easing in this
specification was captured from the reference page's served HTML and CSS, its
JavaScript bundles, and a rendered-animation capture (CDP) of the live page.
Where a behaviour could not be observed, this specification says so plainly
instead of inventing a value. Reproduce the layout, rhythm and motion
faithfully; all names, copy, dates, places and media are fictional
placeholders that you keep as written here.

## Goal

Build one long, quiet, reverent landing page that announces a world premiere:
a new immersive work for voices, organ, handbells, spatial sound, light and
monumental projection, performed inside a glass-walled chapel. The page must
feel like a printed programme crossed with a chapel interior at dusk — deep
blue, antique gold, warm cream, large Georgia serif type, generous vertical
space, thin gold rules, and almost no visible chrome. A visitor should be
able to read what the work is, who performs it, when and where it happens,
and how to get there, in one unhurried scroll, with three anchor links
(The Work, The Artists, Plan Your Visit) plus an About link in the header.
There is no ticketing flow, no form, no cart and no account system on this
page; admission is free and the only outbound actions are directions, a
campus map, and a small library link near the footer.

## Rules

- Single page, semantic HTML, one stylesheet, minimal vanilla JavaScript.
  No framework is required; if you use one, the rendered result must match
  this specification exactly.
- All copy is fictional and final. Do not reintroduce real organisation
  names, real people, real venues or real addresses.
- No photographs of people anywhere. Architecture, artwork detail, maps and
  abstract light imagery only, as labelled placeholders with descriptive alt
  text.
- Amounts, dates and counts that appear in prose are written in words
  (for example "more than thirty countries", "seven thirty in the evening"
  may be rendered as a time only in the event block). No currency symbols,
  no prices.
- Any email or link placeholder uses a `.example` address placed
  mid-sentence, never at the end of a sentence.
- Motion is restrained: nav underlines, one hover divider, smooth anchor
  scrolling, a mobile menu. No scroll-jacking, no parallax, no entrance
  choreography was measured on the reference, so do not add any.
- Respect `prefers-reduced-motion: reduce`: disable smooth scrolling and
  set every transition duration to zero.
- The page must work with JavaScript disabled except for the mobile menu
  toggle; all content is server-rendered text.

# Replica Specification

## §1 Palette and type

Palette (measured hex values, page-level custom properties resolved):

- Deep chapel blue, primary text and section ground: `#163f7a`
- Darker blue, header/footer ground: `#173554`
- Near-black blue, hero gradient stops: `#061429` at sixty, twenty-four,
  thirty and eighty-four percent opacity across the gradient
- Antique gold, labels, rules, italic accents: `#92702c`
- Antique gold, secondary variant: `#92733e`
- Pale gold, divider blocks and hairlines: `#e0bd79` and `#e0bd7b`
- Bright gold, nav underline and small highlights: `#e7c647`
- Hover gold for text buttons: `#ecc983`
- Warm cream, page ground: `#f7f3e9`
- Pale stone cream, directions ground: `#f0eee7`
- Stone hairline border: `#cac4af`
- White: `#ffffff`
- Ink for incidental text: `#2e2e2e`
- Slate grey for secondary text: `#54595f`
- Accent blue (links in utility areas): `#3f5fac`

Type:

- Display and body serif for the landing content: Georgia, serif.
  Headings `clamp(40px, 4.8vw, 55px)`, line-height one point two, colour
  `#163f7a`; italic emphasis inside headings is `#92702c`.
- Body copy: Georgia at twenty-one pixels, colour `#163f7a`.
- Section labels: twenty-two pixels, weight four hundred, letter-spacing
  zero point one em, uppercase, colour `#92702c`.
- Poem/quote lines: twenty-three pixels, italic, colour `#92702c`.
- Hero subtitle: Georgia italic, centred, white.
- Text buttons: thirteen pixels, uppercase, letter-spacing zero point five
  pixels, colour `#163f7a`, one-pixel bottom border in `#92702c`, square
  corners, transparent background; hover and focus-visible colour `#ecc983`.
- Global fallback families declared by the theme (use only outside the
  landing content): a high-contrast display serif for primary headings, a
  book serif for text at eighteen pixels, and a neutral sans at weight five
  hundred for accents. The landing sections themselves are Georgia
  throughout.
- Content wrapper: maximum width one thousand one hundred and eighty
  pixels, centred, no side padding on desktop.

## Header and navigation

A slim header sits over the hero. Left: the organisation wordmark as a white
logo placeholder (image, roughly three hundred by one hundred and eighteen
pixels at natural size, displayed smaller). Right: a horizontal nav with
four items — The Work, The Artists, Plan Your Visit, About Canticle House.
The first three are in-page anchors (`#about`, `#artists`, `#directions`);
the fourth is a plain link. The same nav markup appears twice in the served
HTML (desktop bar and a second instance for the toggle layout); reproduce
one visible bar plus a mobile toggle that reveals the same four items.

Nav item treatment: text link with an animated underline pseudo-element in
bright gold `#e7c647`. The underline transitions transform and opacity over
three hundred milliseconds with easing `cubic-bezier(0.58, 0.3, 0.005, 1)`;
this was confirmed in the rendered capture, which recorded four transform
transitions and four opacity transitions at exactly three hundred
milliseconds with that easing on `::after` nodes. The link itself carries a
four-hundred-millisecond transition (property list not narrowed in the
measured CSS; apply it to colour). On mobile the menu toggle is a white
button centred in its container; opening the dropdown animates max-height
and transform over three hundred milliseconds, and a `hide-scroll` keyframe
animation runs three hundred milliseconds backwards on the opened container.
The exact keyframe stops of `hide-scroll` were not extracted; implement it
as a simple fade-and-settle and note the substitution in a code comment.

## Hero

Full viewport height (`height: 100vh`). Background: a labelled placeholder
photograph of a glass chapel exterior at dusk, covered by a vertical linear
gradient — `linear-gradient(180deg, rgba(6,20,41,0.60) 0%, rgba(33,63,107,0.24) 33%, rgba(6,20,41,0.30) 67%, rgba(6,20,41,0.84) 100%)`.
No video exists anywhere on the page: the served HTML contains zero video
elements and zero media file references, so the hero is a still image only.

Centred stack, top to bottom:

1. Two presenter marks side by side — the organisation logo placeholder and
   the chapel logo placeholder — joined by the small word "and", with the
   word "present" beneath.
2. The work's title as a large SVG wordmark placeholder reading
   "DAYBREAK CANTICLE" (the reference uses an SVG title image; keep an
   accessible text equivalent in the markup).
3. Subtitle in italic Georgia, white, centred: "Awakening to the Wonder of
   the First Morning".
4. Event line: "Wednesday, the eighteenth of November" and "seven thirty
   in the evening" — write the date in words in prose; a compact date may
   appear once in the premiere banner below.
5. Text button "Discover the Canticle" anchoring to `#about`, styled as the
   thirteen-pixel uppercase gold-underlined button, in white on the hero.
6. Venue line: "Fenwick Glass Chapel" and beneath it, in spaced capitals,
   "CEDAR HOLLOW, CALIFORNIA".

A thin divider element sits in the hero block: its `::after` is a
two-pixel-high rule, background white at fifty percent opacity, width zero
and opacity zero at rest. On hover of the hero background block (only at
viewport widths of seven hundred pixels and above) the rule grows to one
hundred pixels wide and full opacity, transitioning width over five
hundred milliseconds with `ease`. This is the single most expressive hover
on the page; keep it.

## The Work (`#about`)

Cream ground `#f7f3e9`, wrapper one thousand one hundred and eighty pixels.
A pale-gold block (`#e0bd79`) with one hundred pixels of top margin opens
the section as a visual threshold, with a fifty-pixel-wide pale-gold tab
element. Label: "The work". Heading, two lines: "Awakening to the / Wonder
of the First Morning", with the second line's key word in italic gold.

Three paragraphs of Georgia body copy at twenty-one pixels, blue on cream,
in this order and spirit (fictionalised, keep close to this wording):

- "DAYBREAK CANTICLE is a new large-scale work for voices, organ,
  handbells, spatial sound, light, and monumental projection, created for
  the extraordinary architecture of Fenwick Glass Chapel."
- "A contemplative, immersive journey, DAYBREAK CANTICLE brings together
  ancient and newly composed sacred music with nature recordings,
  photographs, and films contributed from more than thirty countries.
  Birdsong gives rise to music and soundscape; images are reimagined
  through projection and light."
- "Inspired by the first morning of the world and the vigil before dawn,
  DAYBREAK CANTICLE reveals the unity of creation and invites audiences to
  encounter the world anew, radiant with wonder."

Then a centred sub-heading "Look again. / Listen more deeply." and a
paragraph: the work begins in darkness with the chapel organ's lowest note;
voices and handbells gradually reveal the hidden spectrum of sound within a
single vibration. Follow with four short poem lines in twenty-three-pixel
italic gold, one per line: "One vibration reveals many sounds." / "White
light reveals hidden colour." / "The distant becomes present." / "Apparent
simplicity reveals richness." A small caption line reads "Fenwick Glass
Chapel · Cedar Hollow, California".

Two further paragraphs develop the theme: the invitation to listen more
deeply as the heart of the work, everything existing in relationship; and
hundreds of individual acts of looking and listening gathered into one work
of art, a shared experience of beauty, wonder and contemplation. Emphasised
phrases inside these paragraphs are italic gold.

## Quotation and artwork band

A full-bleed band with a placeholder detail of an early Renaissance fresco
(a preaching-to-the-birds scene) as a cover background, one hundred and
twenty pixels of top padding and fifty pixels of bottom padding. Over it, a
centred italic quotation in the poem style, attributed in small type to an
ancient writer on prayer, with a caption naming the artwork, its century
and its chapel. Keep the quotation short, generic and fictionalised: a
sentence about every creature lifting its voice. A small dark caption chip
may sit on the image: maximum width three hundred pixels, Georgia at twelve
pixels, white text, ten pixels of padding, background near-black blue at
fifty-six percent opacity.

## The Artists (`#artists`)

Cream ground continues. Label: "The artists". Heading: "Many voices. /
One work." Then a list of performing ensembles, one per line, Georgia body
size, centred or left-aligned to match the wrapper rhythm:

- "Featuring the Choirs of Fenwick Glass Chapel"
- "Diocesan Adult and Children's Choirs of the Valley"
- "Students of the Alder Conservatory of Music"
- "Choir of Saint Brigid's School"
- "and the Choir of Saint Thomas Chapel at Northgate"

Sub-label "Artistic team", then four name-and-role pairs in two columns on
desktop, one column on mobile. Names are fictional; roles in italic
sixteen-pixel blue emphasis: Creator and Composer; Projection Artist;
Sound Designer; Theologian. Invent four plausible fictional names and keep
them consistent.

## Premiere banner

A deep-blue band, background `#163f7a`, one hundred pixels of padding top
and bottom, content centred in a column. A pale-gold hairline block
(`#e0bd77`, forty pixels top margin, twenty bottom) separates it from the
section above. Inside, in white and gold: label "WORLD PREMIERE" in spaced
capitals; heading "Fenwick Glass Chapel"; "Cedar Hollow, California"; the
date and time; "Free admission · Free parking"; and a gold-underlined text
button "Plan your visit ↓" anchoring to `#directions`. The arrow glyph is
part of the label.

## Plan Your Visit (`#directions`)

Pale stone ground `#f0eee7`, one-pixel top border `#cac4af`, one hundred
pixels of padding top and bottom, column layout, centred. Heading: "Find
Fenwick Glass Chapel". Address block: the chapel name, then "Forty-eight
Chapel Lane, Cedar Hollow, California" written in words. Two text buttons:
"Get directions ↗" and "Open in Maps ↗", both pointing to a placeholder
maps address at `maps.example` placed mid-sentence in any surrounding copy,
or as bare button hrefs. Then a sub-block: label "On campus", heading
"Campus and parking", bold line "Free parking", and a paragraph explaining
that the campus map shows the chapel, entrances on two named fictional
avenues, and parking lots lettered and numbered in words. A campus map
image placeholder follows (roughly square, the reference serves several
sizes up to about fifteen hundred pixels wide), captioned "Map courtesy of
Fenwick Glass Chapel. Click the map to enlarge." and wrapped in a link
labelled "Open full campus map ↗". A portrait interior photograph
placeholder of the chapel (tall crop) may appear beside the address on
desktop. Close the section with a quiet line naming the organisation and
the chapel together, and a "Back to the beginning ↑" anchor to `#top`.

## About and footer

Dark blue ground `#173554` with antique-gold accents `#92733e`. Heading:
"About Canticle House". Two paragraphs: the organisation is a new
international initiative dedicated to renewing a great artistic and
spiritual tradition, bringing musicians, artists and scholars together to
create works of beauty and spiritual depth through performances, recordings
and publications; and a hope that these works offer moments of stillness
and wonder. Then a library card: label "Responsorial Canticles", text
button "Explore the Canticle Library" linking to a placeholder path. The
footer carries the organisation logo placeholder (dark version) and no
social row, no newsletter form and no legal wall was present in the served
HTML; keep the footer to the logo and a single quiet line. Contact, if
needed, is written as a sentence containing `hello@canticlehouse.example`
mid-sentence.

## §8A Motion Table

| # | Trigger | Element/property | From → to | ms | Easing | Source |
|---|---------|------------------|-----------|----|--------|--------|
| 1 | Hover/focus on nav item | Nav underline `::after` transform | offset/hidden → settled | 300 | cubic-bezier(0.58, 0.3, 0.005, 1) | CDP rendered (four events) + CSS |
| 2 | Hover/focus on nav item | Nav underline `::after` opacity | 0 → 1 | 300 | cubic-bezier(0.58, 0.3, 0.005, 1) | CDP rendered (four events) + CSS |
| 3 | Hover on nav link | Nav link colour | white/blue → gold | 400 | not stated in declaration | CSS measured |
| 4 | Hover on hero block (min-width 700px) | Hero divider `::after` width | 0 → 100px | 500 | ease | CSS measured (inline custom CSS) |
| 5 | Hover on hero block (min-width 700px) | Hero divider `::after` opacity | 0 → 1 | not separately timed; rides the width transition | ease | CSS measured |
| 6 | Tap mobile menu toggle | Dropdown container max-height and transform | collapsed → open | 300 | not stated | CSS measured |
| 7 | Mobile menu opens | Opened container `hide-scroll` keyframes | unrecorded stops → settled, backwards fill | 300 | not stated | CSS measured |
| 8 | Click in-page anchor | Document scroll position | current → target section | browser-native smooth scroll, duration not stated | browser default | CSS measured (`scroll-behavior: smooth`) |
| 9 | Hover/focus-visible on text button | Button colour | `#163f7a` → `#ecc983` | no transition declared on the page rule; treat as instant | none | CSS measured (absence recorded honestly) |
| 10 | Page load | Hero and section entrance | no entrance animation measured | — | — | Unobserved: no entrance classes in HTML, CDP recorded only the nav underline transitions |
| 11 | Scroll through sections | Reveal/parallax | none measured | — | — | Unobserved: no reveal classes, no scroll library in the page bundles |

Notes on sources: the rendered capture recorded eight animation events in
total — the nav underline transform and opacity transitions listed above —
and a mobile pass at three hundred and ninety pixels wide with no
horizontal overflow and a body height of about seven thousand six hundred
and fifty-eight pixels. The JavaScript bundles are a general-purpose CMS
and page-builder stack (jQuery, a slider library, commerce and analytics
scripts); no custom motion parameters, no duration or easing literals and
no stagger values were found in them, so no JS-sourced motion rows exist.
Plugin CSS for commerce, popups and widgets ships with the page but its
components are absent from this landing page's markup, so their transitions
are deliberately excluded from the table. One reduced-motion block exists
in the shipped CSS; the specification's reduced-motion rule above is the
required behaviour regardless.

## Responsive

- Breakpoints measured in the shipped CSS: seven hundred and sixty-seven /
  seven hundred and sixty-eight pixels (mobile), one thousand and
  twenty-four pixels (tablet), plus the custom seven-hundred-pixel gate on
  the hero divider hover.
- At mobile widths the wrapper gains ten pixels of padding, headings drop
  to twenty-eight pixels and centre, body copy drops to eighteen pixels
  and centres, labels and the hero subtitle centre, poem lines drop to
  eighteen pixels, and multi-column rows stack into a single column.
- The nav collapses behind the white toggle button; the dropdown animates
  as described in the motion table.
- The hero remains one hundred viewport-height units; the title wordmark
  scales with the viewport and never overflows — the rendered mobile pass
  at three hundred and ninety pixels showed no horizontal overflow.
- Images use responsive sizes; the campus map and interior photograph must
  not exceed the wrapper width on small screens.

## What does not exist

- No video, no audio player, no embedded media of any kind.
- No ticketing, pricing, cart, checkout or donation flow on this page.
- No form of any kind: no newsletter, no contact form, no search.
- No carousel or slider is used on the page, despite a slider library
  shipping in the bundles.
- No scroll-triggered reveals, parallax, sticky elements, counters,
  marquees or cursor effects were measured.
- No cookie banner markup was present in the served HTML.
- No social links row and no multi-column footer.
- No second page is specified; About and the library are placeholders.

## Build

Build a single `index.html` with embedded or linked CSS and a small script
for the mobile menu toggle only. Use CSS custom properties for the palette
(`--blue: #163f7a; --gold: #92702c; --cream: #f7f3e9; --wrapper: 1180px`)
so the measured values live in one place. Structure: header/nav, hero,
work, quotation band, artists, premiere banner, directions, about/footer.
Use semantic landmarks (`header`, `main`, `section` with `aria-labelledby`,
`footer`), real heading order (one `h1` for the work title, `h2` per
section), and visible focus styles matching the hover gold. Placeholders:
hero chapel exterior, title wordmark SVG, fresco detail, campus map,
chapel interior, two logo marks — each an inline SVG or labelled block with
the measured aspect ratios, never a photograph of a person. Anchor
scrolling uses CSS `scroll-behavior: smooth` with the reduced-motion
override. The mobile menu toggles a class that drives the three-hundred-
millisecond max-height/transform transition and updates `aria-expanded`.
No external fonts are required: Georgia is a system serif; if you load a
display serif for fallback areas, subset it and use `font-display: swap`.

## Verify

- Header fences present; title, sourceUrl, siteType, author and a single
  tags line of at most five tags.
- Palette hex values from §1 appear verbatim in the CSS custom properties.
- Nav underline transitions measure three hundred milliseconds with
  `cubic-bezier(0.58, 0.3, 0.005, 1)` in the browser's animation inspector.
- Hero divider grows from zero to one hundred pixels over five hundred
  milliseconds on hover at widths of seven hundred pixels and above, and
  does not animate below that width.
- Mobile menu opens and closes with the three-hundred-millisecond
  transition; `aria-expanded` flips; focus returns to the toggle on close.
- At three hundred and ninety pixels wide there is no horizontal overflow
  and headings render at twenty-eight pixels centred.
- With `prefers-reduced-motion: reduce`, anchor jumps are instant and all
  transitions are zero-duration.
- No video element exists in the document; no image depicts a person.
- All amounts and dates in prose are written in words; no currency symbol
  or code appears anywhere; placeholder addresses use `.example`
  mid-sentence.
- Keyboard-only pass: every link and button is reachable, focus is visible
  in gold, and the reading order matches the visual order.
