---
title: Velour Prints — Limited-Edition Photography for Your Walls
sourceUrl: https://sundayparis.com/
siteType: E-commerce
author: tole
tags: photography, art prints, gallery, e-commerce, editorial
---

# Velour Prints — Limited-Edition Photography for Your Walls

## Role

You are a senior front-end engineer building a faithful, self-contained recreation of a refined online photography gallery storefront. The fictional brand is **Velour Prints**: a curated shop selling limited-edition photographic prints by contemporary photographers, framed or unframed, ready to hang. Every brand name, photographer name, artwork title, price, and sentence of copy in your build must be the fictional material specified below — invent nothing that resembles a real gallery, a real artist, or a real artwork, and use no real logos, photographs, or external assets.

## Goal

Build one long, elegant, commerce-ready homepage that feels like walking into a quiet, warm-toned gallery: a slim announcement bar, a centred-logo header with a rich mega-menu, a split hero slideshow that auto-advances, a seasonal gift-guide promotion, a horizontally scrolling row of new arrivals with product cards, collection tiles, an artist spotlight with a portrait and biography, a second product carousel, a strip of photographer names, a four-pillar trust section, a newsletter block offering a first-order discount, and a full footer. Hidden layers — a cart drawer, a search overlay, a language/country selector, and a mobile menu drawer — must exist and open and close correctly. The page should sell calm confidence: generous whitespace, square corners everywhere, warm cream surfaces, deep oxblood-red accents, and photography presented large, in placeholder boxes labelled with the fictional artwork title and orientation.

## Rules

- Single self-contained page; no external fonts, images, libraries, or network calls. All imagery is labelled placeholder boxes (see §1) with subtle tonal gradients in the palette colours, never broken-image icons.
- Fictional content only. Contact links use the `.example` suffix (for example `hello@velourprints.example`); never use a real domain for links or email.
- Square corners are a defining trait: buttons, cards, inputs, tiles, and drawers all have a 0px border radius. The only circles allowed are small icon buttons (quick-view, carousel arrows, close buttons, pagination bullets).
- Never build a cookie or consent banner of any kind.
- Motion must follow §8A exactly: use the stated durations and easings, and where §8A says "not recorded", use a plain instant state change rather than inventing an animation.
- Respect `prefers-reduced-motion`: disable slideshow autoplay, hover zooms, and entrance fades, leaving content fully visible.
- All interactive elements are real buttons or links with visible focus states; drawers and overlays trap focus loosely, close on Escape, and return focus to their trigger.
- Prices are fictional and shown as "From €240" style strings; the cart starts empty at 0 items and adding from a card is out of scope — quick-view and card buttons may open the cart drawer in its empty state or a simple product dialog, but no checkout flow is built.
- Keep the announcement bar, header, and footer present at every viewport width; only their internal layout changes.

# Replica Specification

## §1 Palette and type

Measured palette — use only these seven colours (plus black/white tints derived by opacity of them):

| Role | Hex | Usage |
|---|---|---|
| Warm cream | `#f9f6f2` | Page background, header, cards |
| Soft sand | `#efe7db` | Alternating section bands, tile fills, placeholder gradients |
| Oxblood red | `#851212` | Primary buttons, announcement bar, prices on hover, active states |
| Burnt orange | `#d75b21` | Secondary accent: badges ("New", "Gift pick"), slideshow progress, link hover underline |
| Pale gold | `#d7bd7b` | Hairline rules, star/badge details, placeholder gradient highlight |
| Ink black | `#000000` | Body text at full strength is softened with opacity; headings near-black |
| White | `#ffffff` | Text on oxblood, card image area, drawer surfaces |

Text colour is near-black warm ink (black at roughly 90% opacity on cream); secondary text is the same ink at about 60% opacity. Borders are hairlines: black at 10–15% opacity, or pale gold on sand bands. There are no drop shadows except a soft, wide, low-opacity shadow under the mega-menu panel, drawers, and the search overlay.

Typography, described by character only:

- **Display/headings:** an elegant high-contrast serif with refined, editorial letterforms — think gallery wall text. Used for the logo wordmark, hero headlines, section titles, and artist names. Regular weight, tight-ish line height (1.1–1.2), sentence case, never all-caps except small eyebrows.
- **Body/UI:** a clean humanist sans-serif, regular and medium weights, 15px base size, 1.5 line height. Navigation labels are small (13–14px), letter-spaced slightly, uppercase for top-level items.
- **Eyebrows/labels:** 11–12px sans, uppercase, letter-spacing around 0.12em, oxblood or burnt orange.
- **Type scale:** hero headline fluid clamp roughly 32px → 40px; section titles clamp roughly 26px → 32px; card titles 16–18px serif; prices 14px sans medium; footer links 14px sans. Small print 12px.
- Buttons: 13–14px sans, uppercase, letter-spacing 0.08em, padding roughly 14px 28px, square corners, oxblood fill with white text for primary, transparent with a 1px ink border for secondary, and underlined text-links with an animated underline (see §8A) for tertiary actions.

Placeholder imagery: every photograph is a box filled with a soft two-stop gradient drawn from sand, pale gold, cream, and a hint of oxblood or burnt orange at low opacity, with a centred caption in 12px uppercase sans naming the fictional work and orientation, e.g. `[ Placeholder photograph — "Salt Meadow, Vertical" ]`. Portrait placeholders are 3:4, landscape 4:3 or 3:2, hero slides fill their half of the split layout. On hover, product-card placeholders cross-fade to a second, slightly deeper-toned placeholder (the "alternate view") — see §8A.

Layout constants: content max width about 1440px with 24–48px side padding on desktop, 16–20px on mobile. Section vertical padding roughly 64–96px desktop, 40–56px mobile. Grid gaps 16–24px. Breakpoints measured in the source styles cluster at 640px, 768px, 1024px, 1280px, and 1536px; the design pivots mainly at 768px (mobile ↔ desktop header and grids) and 1024px (carousel density).

## Announcement bar

A slim full-width bar, about 36px tall, oxblood background, cream 13px centred text: "Order by 14 December for delivery before the holidays." It is a rotating message area: if you implement rotation, cycle two or three fictional messages (holiday deadline; "Free framing consultation on orders over €400"; "Numbered editions of thirty, always") — the rotation timing is not recorded, so either keep one static message or cross-fade on a calm interval of your choosing clearly treated as your own choice, not a measured value. The bar scrolls away with the page; the header below it becomes sticky.

## Header and mega-menu

Desktop header, cream background, hairline bottom border, three zones: left navigation, centred serif logo "Velour Prints", right icon cluster (search, account "Sign in", cart with count "0", language "EN"). Left navigation items, uppercase small sans: **Catalogue**, **Collections**, **Photographers**, **About**, plus two accent links in oxblood: "Gift guide" and "Winter collection".

Hovering or focusing **Collections** opens a full-width mega-menu panel under the header on a white/cream surface with a soft shadow. Inside, three link columns and a featured image tile on the right:

- *By theme:* Bold colour · Black & white · Landscapes · Flowers · The animal kingdom · In the city · Far away · See everything
- *By format:* Small formats · Classic formats · Large formats · Square · Vertical · Horizontal
- *Our selections:* Favourites · New arrivals · Best-sellers · Gift guide · Winter collection

Hovering **Photographers** opens a similar panel listing fictional names in two columns — Mara Voss, Theo Lindqvist, Ines Duarte, Casper Holm, Lina Moreau, Jonas Feld, Aya Kurosawa, Ruben Smit, Elif Demir, Noah Brandt, Sofia Almeida, Hugo Perrin — ending with "All photographers", plus a featured portrait placeholder. **About** opens a smaller dropdown: Our manifesto · Who we are · Services · Authenticity · Printing technique · Formats & framing · For businesses. Menu items fade/slide in with the long, soft motion in §8A; the panel itself fades. Moving the pointer away or pressing Escape closes the panel and the dimming overlay behind it.

The language control ("EN") opens a small dropdown listing EN / FR-style fictional options — present it as EN and ES — and a country/region selector listing a handful of fictionalised entries with currencies (e.g. "France (EUR €)", "Germany (EUR €)", "United Kingdom (GBP £)", "Switzerland (CHF)"). Selecting one updates the label only.

Mobile header: hamburger button left, centred logo, search and cart icons right. The hamburger opens a full-height drawer from the left with accordion groups mirroring the desktop menus (Collections → By theme / By format / Our selections; Photographers; About), each expanding with a plus/minus icon, followed by "Sign in", language, country, and a social link at the bottom.

## Hero slideshow

Immediately under the header, a split-layout slideshow, medium height (roughly 70–80vh on desktop, stacked on mobile). Each slide is split: one half is a large photograph placeholder, the other half is a solid colour panel (oxblood, sand, or deep ink-tinted cream) carrying an eyebrow, a large serif headline, one line of supporting text, and an underlined or solid call-to-action link. Three fictional slides:

1. Eyebrow "The gift guide"; headline "A limited-edition print, to hang in a home you love."; text "Order by 14 December for delivery before the holidays."; CTA "See the guide". Badge chip: "New".
2. Eyebrow "New photographer"; headline "Mara Voss"; text "The poetry of waves and simple things."; CTA "Discover".
3. Eyebrow "At home"; headline "Give your walls some style"; text "The finest photographers of today. Gallery-quality prints. Ready to hang."; CTA "Discover".

Slides auto-advance on a 3000ms delay (measured) with a cross-fade; pagination bullets sit bottom-centre or bottom-left of the slide area, the active bullet stretching into a progress bar that fills over 4000ms (measured width animation) before the next slide. Prev/next arrow buttons (circular, hairline border) appear at the sides on hover on desktop and remain visible on touch. Pausing: hover or focus within the slideshow pauses autoplay; reduced-motion disables it entirely. Slide text enters with a gentle fade/rise — exact entrance timing for the text is not recorded beyond the cross-fade, so keep it subtle and tied to the slide change.

## Craft statement band

Below the hero, a centred editorial band on cream: eyebrow "Our standards", serif headline "Every detail counts", paragraph "We choose the format, the paper, and the framing of every photograph with care. Our promise: a work in which every detail is right, so there is no wrong choice." and an underlined link "Learn more". Under it, a larger statement in serif, roughly 28–32px, centred, max width about 900px: "Velour Prints seeks out the most gifted photographers of their generation and offers their prints in limited editions, ready to hang." This band is quiet — no cards, no images, just type and whitespace, with a pale-gold hairline above and below.

## New arrivals carousel

Section header row: serif title "New arrivals" left, underlined link "Discover" right. Below, a horizontally scrolling carousel of product cards (about four visible on desktop, two on tablet, one-and-a-peek on mobile) with circular prev/next arrows at the section's top-right or sides, and drag/swipe support. Eight fictional products:

| Title | Photographer | Price |
|---|---|---|
| Breakwater IV, Brittany Coast, 2023 | Mara Voss | From €290 |
| Breakwater III, Brittany Coast, 2023 | Mara Voss | From €290 |
| Breakwater II, Brittany Coast, 2023 | Mara Voss | From €290 |
| Breakwater I, Brittany Coast, 2023 | Mara Voss | From €290 |
| Nasturtium, Garden Study, 2024 | Mara Voss | From €190 |
| Chilli Pepper, Still Life, 2024 | Mara Voss | From €190 |
| Porcelain, Studio, 2023 | Mara Voss | From €190 |
| Stadium Lights, Himalaya, 2009 | Theo Lindqvist | From €800 |

Card structure: square-cornered image placeholder (portrait or landscape per work) on white; on hover the placeholder cross-fades to an alternate-view placeholder and a circular white quick-view button (eye/expand icon) fades in at the top-right of the image; below, the title in serif 16–18px, the photographer name in small muted sans, and the price in medium sans. A small badge chip ("New" in burnt orange, or "Favourite") may sit at the image's top-left. The whole card is a link; the quick-view button opens a simple dialog with a larger placeholder, title, photographer, price, format selector (Small / Classic / Large), framing toggle (Framed / Unframed), and an "Add to cart" button that closes the dialog and opens the cart drawer. Carousel sliding uses the 600ms speed in §8A.

## Collection tiles and editorial split

A row of editorial tiles mixing promotion cards and collection cards: a wide tile "Favourites" with a landscape placeholder; a tile "Gift guide for the holidays — Favourite of the moment"; then a text-led split block: serif quote-style headline "You would think them painted: Ines Duarte's photographs give reality the strange beauty of a canvas." with underlined link "See all her photographs" beside a large placeholder. Below, two collection cards side by side: "Large formats — 145 works" and "Classic formats — 265 works", each a full-bleed placeholder with the title and count overlaid bottom-left in white serif, and a "New" badge on the second. Tiles zoom their placeholder very slightly on hover (scale about 1.03–1.05) with the media timing in §8A; overlay text stays fixed.

## Artist spotlight

A two-column editorial section on a sand band: left, a tall portrait placeholder labelled with the photographer's name; right, eyebrow "New", serif headline "Mara Voss", and biography paragraph: "Self-taught, Mara Voss made her first images in the waves of a rugged Atlantic coastline. She captures the grace of surfers in black and white with an assertive grain — an elegance that carries into her seascapes and still lifes, full of softness and poetry." No button; the name itself is a link. On mobile the portrait stacks above the text.

## Discover also carousel

Same construction as New arrivals: title "Discover also", link "All photographs", arrows, and eight more fictional cards — "Untitled, Welsh Coast, 2024" by Lina Moreau, From €500; "Morning, Lisbon, 2025" by Ines Duarte, From €290; "Fifteen, Antwerp, 2024" by Sofia Almeida, From €500; "Hands, Studio, 2023" by Sofia Almeida, From €190; "Hill Town, Umbria, 2020" by Casper Holm, From €290; "Pia, Morning Light, 2019" by Lina Moreau, From €290; "City Flow, Tokyo, 2019" by Aya Kurosawa, From €500; "The Black Lighthouse, Normandy Coast, 2022" by Jonas Feld, From €290. Identical card behaviour, hover cross-fade, and quick-view.

## Photographers strip

A quiet section: small eyebrow "Our photographers", then a wrapped row of large serif name links separated by generous spacing — Aya Kurosawa, Casper Holm, Ines Duarte, Elif Demir, Lina Moreau, Noah Brandt, Mara Voss, Ruben Smit — ending with an underlined "See them all". Names are ink-coloured, turning oxblood on hover with the 300ms colour transition in §8A. Above or behind the names, a row of small portrait placeholders may peek as a filmstrip; keep it subtle.

## Why choose us — four pillars

Section title "Why choose Velour Prints?" with an introductory paragraph: "Our exclusive catalogue brings together hundreds of original, authenticated images by photographers from around the world, each chosen for its decorative value. With the framing option, they arrive ready to hang. Give your living room some style!" and an underlined link "Our vision". Then four equal columns (stacking 2×2 on tablet, 1 column on mobile), each with a small line icon in oxblood, a serif sub-title, and two lines of text:

- **Limited editions** — "Each print is numbered, in an edition of thirty at most, and accompanied by its certificate of authenticity."
- **Premium quality** — "We work with a fine-art photographic laboratory founded in 1950."
- **Expert curation** — "From the art world to social feeds, we select the sharpest photographers — known or unknown."
- **Ready to hang** — "Your print already framed, or ready to be: the choice is yours."

## Newsletter block

A full-width band, oxblood or deep ink background with cream text: serif headline "−10% on your first order", text "Sign up to the newsletter: new arrivals, artists, and decorating ideas, plus your welcome code by email." An inline form: email input (square corners, cream background) and a solid cream/white button with oxblood text "Sign up". Below, small print: "I agree to be contacted by Velour Prints. Privacy policy." Submitting a valid email swaps the form for a confirmation line "You are already subscribed!" style message — use "Thank you — your welcome code is on its way." No real submission occurs.

## Footer

Cream or sand background, hairline top border. Four zones: brand column (serif logo, one-line description, social icon link labelled "Instagram"), "The brand" links (Prints · Collections · Photographers · About), "Information" links (Contact us · For businesses · Gift card · FAQ · Delivery · Terms · Privacy policy · Legal notice), and a selectors column repeating language (EN) and country/region controls. Bottom row: "© 2026 Velour Prints." small print left; payment-method placeholder chips right (labelled boxes, no real logos). Contact email shown as `hello@velourprints.example`.

## Cart drawer and search overlay

Cart drawer slides in from the right over a dimmed overlay: title "Your cart (0)", empty-state text "Your cart is currently empty.", underlined link "Continue shopping", a collapsible "Add a discount code" row with an input and "Apply" button, "Estimated total €0.00 EUR — taxes included", small print "Delivery and discounts calculated at checkout. The numbered certificate of authenticity is sent separately by post.", and two buttons: secondary "View cart", primary "Check out" (disabled-looking in the empty state). Close button top-right; Escape and overlay click close it.

Search overlay: clicking the search icon opens a full-width panel under the header (or a centred overlay) with a large input "Search", a "Clear" reset button that appears once text is typed, and, as the user types, a simple list of matching fictional product titles from the carousels above. The panel fades/rises in with the 500ms timing in §8A. No results state: "No matches — try a theme, a format, or a photographer."

## §8A Motion Table

Evidence hierarchy applied: rendered capture timings first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" — do not invent timings for those rows.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Hero slideshow autoplay | Advance to next slide after delay | 3000ms delay | — | Script/attribute literal |
| Hero pagination bullet (active) | Width fills as progress bar | 4000ms | ease | Rendered capture |
| Hero slide change | Cross-fade between slides | 500ms | cubic-bezier(0.3, 1, 0.3, 1) | Rendered capture (opacity transitions) |
| Product/collection image load & hover alternate view | Opacity cross-fade of placeholder layers | 500ms | cubic-bezier(0.3, 1, 0.3, 1) | Rendered capture + measured stylesheet |
| Mega-menu items on open (desktop hover) | Opacity fade-in, staggered by position | 900ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered capture |
| Mega-menu items on open (desktop hover) | Transform settle (slight rise into place) | 1500ms | cubic-bezier(0.075, 0.82, 0.165, 1) | Rendered capture |
| Mega-menu container | Fade/slide of panel | 500ms | cubic-bezier(0.39, 0.575, 0.565, 1) | Rendered capture |
| Header dropdown open (script-driven) | Opacity + translateY into place | 600ms | cubic-bezier(0.7, 0, 0.2, 1) | Script literal |
| Header dropdown close (script-driven) | Opacity fade out | 300ms | cubic-bezier(0.7, 0, 0.2, 1) | Script literal |
| Dimming overlay behind menus/drawers | Opacity + visibility | 800ms | cubic-bezier(0.7, 0, 0.2, 1) | Rendered capture + measured stylesheet |
| Nav links, photographer names, footer links (hover) | Colour change to oxblood | 300ms | ease | Rendered capture |
| Buttons (hover) | Background-colour change | 300ms | ease | Rendered capture |
| Quick-view circular button (card hover) | Opacity fade-in | 300ms | ease | Rendered capture |
| Carousel track (product rows, collections slider) | Slide translation | 600ms | not recorded | Script literal (slider speed) |
| Carousel pagination bullets | Width change between active/inactive | 300ms | ease | Rendered capture |
| Underlined text-link (hover) | Underline sweep (scaleX) | 600ms | not recorded | Measured stylesheet |
| Search overlay open | Opacity + transform reveal | 500ms | cubic-bezier(0.3, 1, 0.3, 1) | Measured stylesheet |
| Search clear/reset button | Opacity | 200ms | not recorded | Measured stylesheet |
| Media tile hover zoom | Transform scale of placeholder | 500ms | cubic-bezier(0.3, 1, 0.3, 1) | Measured stylesheet |
| Default UI transitions (swatches, icons, social links) | All/transform | 200ms default; 500ms cubic-bezier(0.3, 1, 0.3, 1) for the shared animation token | as stated | Measured stylesheet variables |
| Accordion expand in mobile drawer | Height/opacity of sub-list | not recorded | not recorded | Not observed with a timing |
| Cart drawer slide-in | Transform from right | not recorded | not recorded | Not observed with a timing |
| Announcement message rotation | Cross-fade between messages | not recorded | not recorded | Not observed |
| Scroll-triggered section reveals | Fade/rise on entering viewport | not recorded | not recorded | Not confirmed; keep content visible without JS |
| Page-load entrance | Whole-page fade | 1000ms | not recorded | Script literal (page transition) |

General motion character: slow, soft, gallery-like. Menu choreography is deliberately unhurried (900–1500ms), hovers are a uniform 300ms ease, and image cross-fades sit at 500ms with a gentle ease-out curve. Nothing bounces, spins, or parallaxes noticeably; do not add parallax, marquees, or scroll-jacking.

## Responsive

- **≥1280px:** full layout as specified; carousels show about four cards; mega-menu spans the content width with featured tile; hero split 50/50.
- **1024–1279px:** carousels show about three cards; hero split remains; pillar grid stays four columns with tighter gaps; header nav labels shrink slightly.
- **768–1023px:** carousels show about two cards; pillars go 2×2; collection tiles stack two-up; artist spotlight keeps two columns with a narrower portrait; desktop header remains but accent links may drop.
- **<768px:** mobile header with hamburger drawer; hero slides stack (image above colour panel, headline smaller); carousels show one card plus a peek of the next; pillars single column; footer columns stack with accordions or simple stacked lists; newsletter form stacks input above button; cart drawer takes the full width.
- Touch: carousel swipe works; hover-only affordances (quick-view, alternate view, arrows) must also be reachable by tap/focus — quick-view button visible on focus and on touch devices.
- Both a 1440×900 desktop and a 390×844 mobile rendering were observed for this specification, so the stacked mobile order above (announcement, header, hero, statement, carousels, tiles, spotlight, strip, pillars, newsletter, footer) is the required reading order.

## What does not exist

- No cookie/consent banner, no age gate, no entry splash, no preloader beyond a simple page fade.
- No real checkout, payment, account, or login functionality — "Sign in" and "Check out" are presentational.
- No product detail page, collection page, or photographer page is built; links to them are inert placeholders (`#` or `.example` URLs).
- No blog, journal, or magazine section on the homepage.
- No live chat widget, no pop-up discount modal on load, no sticky add-to-cart bar.
- No dark mode toggle; the cream/oxblood scheme is fixed.
- No video backgrounds; the hero is still imagery only.
- No prices in any currency other than euros, and no sale/strikethrough pricing on cards.

## Build

Build a single HTML file with embedded CSS and vanilla JavaScript. Structure: announcement bar; sticky header with mega-menu panels and dropdowns; main with hero slideshow, craft statement, new arrivals carousel, collection tiles/editorial split, artist spotlight, discover-also carousel, photographers strip, four pillars, newsletter; footer; cart drawer, mobile menu drawer, search overlay, quick-view dialog, and one shared dimming overlay. Implement the slideshow with autoplay (3000ms), progress bullets (4000ms fill), arrows, pause on hover/focus, and reduced-motion support. Implement carousels as scroll-snap tracks with arrow buttons scrolling by one card width and the 600ms-feel smooth behaviour. Mega-menus open on hover and focus-within on desktop, close on Escape/pointer-leave, and animate per §8A. Drawers and overlays toggle `aria-expanded`/`aria-hidden`, close on Escape and overlay click, and lock body scroll while open. All copy, names, titles, and prices exactly as specified above; placeholder boxes labelled as specified; colours only from §1; square corners everywhere except circular icon buttons. The page must work with JavaScript disabled as a readable, fully-visible document (menus and drawers simply stay closed, carousel becomes a scrollable row, first hero slide visible).

## Verify

- Header, announcement, hero, both carousels, tiles, spotlight, strip, pillars, newsletter, and footer all render in order at 1440×900 and 390×844 with no horizontal scroll.
- Hero auto-advances about every 3 seconds, progress bullet fills over about 4 seconds, arrows and bullets work, hover/focus pauses, reduced-motion stops autoplay.
- Mega-menus open on hover/focus with the slow fade/rise, close on Escape and pointer-leave; mobile drawer accordions expand and collapse.
- Product cards cross-fade to alternate placeholder and reveal quick-view on hover/focus; quick-view dialog opens with format/framing controls; "Add to cart" opens the empty cart drawer.
- Search overlay opens, filters the fictional titles as you type, clear button resets, Escape closes.
- Cart drawer, language/country selectors, and newsletter confirmation all function presentationally; focus returns to triggers on close.
- Only the seven §1 colours appear; corners are square except circular icon buttons; no real brand, artist, artwork, domain, or email appears anywhere; no consent banner exists.
- Motion matches §8A durations/easings where stated, and "not recorded" rows have no invented animation beyond instant or plainly functional state changes.
