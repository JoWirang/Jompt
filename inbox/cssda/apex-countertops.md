---
title: Summit Stoneworks — Countertop Fabrication & Installation
sourceUrl: https://apexcountertopsnw.com/
siteType: Architecture & Interiors
author: tole
tags: countertops, interiors, gallery, fabrication, showroom
---

# Summit Stoneworks — Countertop Fabrication & Installation

## Role

You are a front-end developer building a one-page marketing site for a fictional countertop fabricator and installer. The page is a quiet, image-led showroom: a plain white header with a small square logo mark and a horizontal navigation, then a staggered editorial gallery of six kitchen and bathroom photographs, each tagged with a two-word style caption, a single statement sentence set into the gallery flow, a deep-teal band naming everything the workshop makes, a split showroom-and-process section, a short values statement, and a plain footer with contact details. There is no hero headline, no price list, no form, and no carousel — the photography and the whitespace do the persuading. Every photograph is a labelled placeholder box; you do not fetch real photography, logos, or fonts by name.

## Goal

Recreate the feeling of walking a calm stone showroom in a browser. The visitor should understand within one screen that this is a fabrication-and-installation workshop, browse six room photographs in an asymmetric two-column rhythm that never quite repeats itself, read one confident statement about quality and personality, absorb the full product range from a single centred sentence on a dark band, then meet the process in a split image-and-text block before a values line and a plain, practical footer. Success means the page feels spacious and unhurried, hover states give a small physical lift (a slight scale, a hard offset shadow), one section rises gently into place as it scrolls into view, and nothing flashes, autoplays, or blocks reading.

## Rules

- Fictional content only. The company is Summit Stoneworks, a fictional countertop fabricator and installer serving the fictional valley town of Alder Creek and its surroundings. Invent all copy, contact details, licence numbers, and dates in the same spirit. Do not use any real company name, real place name, real phone number, real address, or real licence identifier anywhere.
- All media are labelled placeholder boxes: `[IMAGE PLACEHOLDER — compact kitchen, pale stone top, blue-grey cabinetry]`, `[IMAGE PLACEHOLDER — bright bathroom, marble-look vanity top]`, `[LOGO PLACEHOLDER — square stone-peak mark]`. Never hotlink or embed real media, and never reproduce a real logo. Placeholder boxes carry a muted stone-toned fill, a thin border, the label centred in small type, and the aspect ratio specified for that slot.
- Any email or link shown in the interface must use a `.example` address, for example `hello@summitstoneworks.example` and `https://summitstoneworks.example/process`. Navigation and footer links point at `.example` paths. The fictional phone number is `(555) 014-2200` and the fictional address is `418 Quarry Lane, Alder Creek`.
- No cookie banner, consent dialog, newsletter modal, chat widget, pop-up, or tracking prompt of any kind.
- No proprietary font names. Describe type by character only (see §1) and use system or openly licensed equivalents.
- Colour is restricted to the measured palette in §1 — seven hex values maximum in the whole build. Do not invent additional hex values; use opacity variations of palette colours for intermediate tones, placeholder fills, and hairlines.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate — never present an estimate as measured.
- The page must remain fully readable with JavaScript disabled, with a keyboard, and on a narrow phone viewport. The scroll-triggered rise in §7 is an enhancement: content must never stay hidden if the script does not run.
- Smooth in-page scrolling is on, the horizontal scrollbar never appears, and the vertical scrollbar is restyled in palette colours (see §2).

# Replica Specification

## §1 Palette and type

Measured palette (seven colours; use opacity for everything else):

| Role | Hex | Usage |
|---|---|---|
| Deep teal ink | `#002a32` | Primary text, headings, the product-range band background, scrollbar thumb |
| Near-black | `#121313` | Secondary dark tone, reserved for the darkest text accents |
| Pale grey ground | `#e7e7e7` | Light grey ground tone, mobile menu panel background in the footer navigation variant |
| White | `#ffffff` | Page background, text on the teal band and on buttons, scrollbar track |
| Button slate | `#32373c` | Pill button background |
| Hover teal | `#005b6c` | Hard offset hover shadows on buttons and gallery images only |
| Black | `#000000` | Footer contact text |

Type character, one voice throughout: a humanist geometric sans — open apertures, even stroke, slightly rounded terminals, friendly rather than corporate — set in regular weight for body copy and the same family, larger and tighter, for headings. No serif, no display face, no uppercase tracking tricks; sentence case everywhere except the two-word gallery captions, which are title case separated by a slash. Measured sizes form a fluid scale: body text clamps between roughly `14px` and `20px` with line-height `1.5`; the small caption size clamps between roughly `14px` and `17px`; the statement heading in the gallery (§4) clamps between roughly `29px` and `41px` at line-height about `1.27`; the product-range sentence (§6) uses the same large step, centred; the process heading (§7) clamps between roughly `41px` and `60px` at line-height about `1.13`; the values statement (§8) clamps between roughly `24px` and `35px`. The footer wordmark heading clamps between roughly `50px` and `72px`. Buttons inherit the body size. Navigation labels are body size. Footer contact lines are set at a fixed `17px` and `32px` for the "call us" line, in black.

Layout constants measured from the reference: wide content column max-width `1450px`; standard content column `860px`; page side gap `min(56px, 5vw)`; spacing steps of `0.44rem`, `0.67rem`, `1rem`, `1.5rem`, `2.25rem`, `3.38rem`, and `5.06rem`; gallery and section vertical padding `3.5vw` top and bottom; image corner radius `8px`; button corner radius fully pill-shaped; logo mark `86px` square in both header and footer. Breakpoints that matter for this page: columns stack below `782px`, the navigation collapses to a hamburger below roughly `600px`–`782px` depending on available width, and small-screen adjustments apply at `768px` and below. Exact breakpoint behaviour for every block was not recorded; §Responsive gives the required outcomes.

## §2 Page frame, header, and scrollbar

The page background is white, text is deep teal ink, and the whole document scrolls smoothly for in-page anchors. Horizontal overflow is clipped. The vertical scrollbar is restyled: about `14px` wide, white track, deep-teal thumb with `10px` radius and a `3px` white border, so the thumb appears as a floating teal pill. On systems that ignore scrollbar styling, the native scrollbar is acceptable.

The header is a plain white band, not fixed and not sticky — it scrolls away with the page. Vertical padding is `2rem` top and bottom; content sits in the wide `1450px` column with the standard side gap, laid out as a space-between flex row, vertically centred. On the left, a group holds the `86px` square logo placeholder and, beside it, the wordmark "Summit Stoneworks" as the page's top-level heading in the sans voice. On the right, the primary navigation (§3) and, at the far right, two pill buttons stacked or side by side as space allows: "Measuring Guide" and "Request Information", both white text on button slate, fully pill-shaped, padding roughly `0.667em + 2px` vertical and `1.333em + 2px` horizontal. The header must never overlap the gallery; there is no hero section beneath it — the gallery begins directly.

## §3 Primary navigation

Five top-level items in a horizontal row, body-size sans, deep teal ink, no underline at rest: "About", "Process", "Remnants", "Stock Quartz", "More", followed by the two header buttons from §2. "More" is a submenu parent containing, in order: "Gallery", "Materials", "Edge Profiles", "Sinks", "Care", "FAQ". The submenu panel is deep teal with white text; it opens on hover and on keyboard focus, and its items are plain text links with generous row padding. The submenu fades in over `100ms` linear (see §8A); closing reverses the same fade. Each nav label scales to `1.05` on hover over `300ms` (see §8A); the submenu parent itself does not scale, so the panel stays still while its label grows. Links point at `.example` paths such as `https://summitstoneworks.example/about`.

Below the collapse breakpoint the row is replaced by a hamburger button. Opening it shows a full-height overlay panel in deep teal with white text, large nav labels (the large fluid step, roughly `24px`–`35px`), the submenu items listed inline beneath "More", and a close button. The panel covers the viewport; the page behind it does not scroll while it is open. Focus moves into the panel on open and returns to the hamburger on close; Escape closes it. The overlay's entry timing was not recorded.

## §4 Editorial gallery — first movement

The gallery occupies the full width with `3.5vw` vertical padding, content in the wide column. It is built from two-column rows whose proportions deliberately vary, with `8px`-radius image placeholders and small right-aligned captions. Captions use the small fluid size, title case, two style words separated by a slash, sitting directly beneath their image with a small gap. Caption copy, in order: "Modern / Compact", "Natural / Minimalism", "Unique / Functional", "Spacious / Bright", "Updated / Simple", "Dark / Cozy". Keep these six fictional style pairings; do not add prices, locations, or client names to captions.

Row one: a narrow left column at about `33%` holding a square (`1:1`) placeholder, `[IMAGE PLACEHOLDER — compact kitchen, pale stone top, blue-grey cabinetry, bronze sink]`, captioned "Modern / Compact"; a wide right column at about `60%` holding a landscape placeholder (roughly `1024×728`, about `1.41:1`), `[IMAGE PLACEHOLDER — large bathroom, floor-to-ceiling windows, white marble-look tops]`, captioned "Natural / Minimalism". The two captions sit on one shared baseline row beneath the images, right-aligned within their columns. A `31px` spacer follows, then a `2.5vw` spacer.

Between the rows, set into the flow at full wide-column width, is the statement heading (§5). Row two follows it: two landscape placeholders of similar visual weight — left about `66%` basis with a near-square landscape image (roughly `1800×1600` source, displayed cropped to a wide rectangle), `[IMAGE PLACEHOLDER — pale quartz island kitchen, waterfall edge]`, captioned "Unique / Functional"; right a landscape image (roughly `903×583`), `[IMAGE PLACEHOLDER — bright open-plan kitchen, white stone tops, garden windows]`, captioned "Spacious / Bright". Their captions again share a right-aligned baseline row. Column gaps are the standard block gap (about `1.5rem`–`2.25rem`); exact gap was not recorded.

Every gallery image is a hover target: on hover it scales to `1.01` and gains a hard offset shadow, `4px 4px` in hover teal with no blur, over `700ms` ease-in-out (§8A). The scale is deliberately barely-there — the shadow does the talking. Images are not links and do not open a lightbox in this replica; the hover lift is the whole interaction. Keyboard focus on an image is not required since images are not interactive, but alt text for each placeholder must describe the scene as labelled.

## §5 Statement heading

A single heading in the large fluid step (roughly `29px`–`41px`, line-height about `1.27`), deep teal ink, left-aligned, with `0.67rem` padding on all sides and no margins, sitting between gallery row one and row two at wide-column width. Fictional copy in the same spirit: "Summit Stoneworks is here to provide peak quality and design work that fits your personality and aspirations". It is static text — no typewriter effect, no reveal animation, no underline. It should read as a quiet manifesto interrupting the photographs, not as a hero headline: no background panel, no rule lines, no button beneath it.

## §6 Editorial gallery — second movement, and the product-range band

Row three repeats the asymmetric rhythm with new proportions: left column about `36%` with a square placeholder, `[IMAGE PLACEHOLDER — simple kitchen, open windows, light stone top]`, captioned "Updated / Simple" (right-aligned); right column about `64%` with a landscape placeholder (roughly `1440×1024`), `[IMAGE PLACEHOLDER — dark marble-look countertop and matching backsplash, plants behind]`, captioned "Dark / Cozy" — this one caption is left-aligned, a small irregularity worth keeping. The same `700ms` ease-in-out hover lift and `4px 4px` hover-teal shadow apply. A `2.5vw` spacer closes the gallery, and the section's bottom padding is a generous `7vw` before the band.

The product-range band is a full-bleed deep-teal strip, square corners, with `2.25rem` vertical padding. Centred inside, in white, at the large fluid step (roughly `29px`–`41px`), is one long sentence naming the whole range. Fictional copy in the same spirit: "Transform your space with our comprehensive range of products for Countertops, Backsplashes, Outdoor Kitchens, Fireplaces, Shower Walls, Tub Decks and more". The sentence wraps naturally over two or three lines on desktop, centred, with comfortable side padding from the standard gap. No button, no icons, no list formatting — the catalogue is a sentence. The band is static; it does not animate in.

## §7 Showroom and process split

After a tall `111px` spacer, a wide-column split block: image left at `58%` of the row, text right in the remaining space, vertically centred against each other, square corners on the block itself. The image is a landscape placeholder (roughly `1800×1200`, `3:2`), `[IMAGE PLACEHOLDER — stone showroom interior, slab racks and sample islands]`, filling its column height. The text column holds: the heading "How does this work?" at the process-heading size (roughly `41px`–`60px`, line-height about `1.13`), deep teal; a body paragraph, fictional copy in the same spirit: "Every countertop is unique, just like every person is unique. We put the effort into designing a space you will love, using careful measuring tools and a team of experienced people to figure out the details."; then a pill button "See Our Process", white on button slate, left-aligned, linking to `https://summitstoneworks.example/process`.

This whole split block is the page's one scroll-triggered entrance: it starts invisible and translated down by its own height, and when its top edge reaches `95%` of the viewport height during scrolling it rises and fades in over `1000ms` with the default ease, ending fully opaque at its natural position, once only (§8A). If JavaScript is unavailable or the visitor prefers reduced motion, the block is simply visible with no transform. The button inside it keeps the standard button hover: background shifting to near-black plus a hard `8px 8px` hover-teal offset shadow, over `300ms`, with no scale.

## §8 Values statement and ideas link

After a `48px` spacer, a left-aligned statement at the values size (roughly `24px`–`35px`), deep teal, wide-column width, fictional copy in the same spirit: "We are driven to change lives for the better, and we do that by creating places and spaces that positively impact the people who use them and the environment that surrounds them." It is plain text — no quotation marks, no attribution, no background.

Below it, after a tall `166px` spacer, a two-column row (about `33%` / `67%`) whose right column holds a single text link, "View more ideas →", body size, deep teal, linking to `https://summitstoneworks.example/gallery`. The arrow is part of the label. The link has no underline at rest; on hover it follows the global link behaviour — no underline, and the nav-style scale does not apply to it. Its exact hover treatment beyond that was not recorded. The section carries a large bottom margin of about `5.06rem` before the footer.

## §9 Footer

A plain white footer with `2rem` top padding and no bottom padding of its own, content in the wide column. The top row mirrors the header: the `86px` square logo placeholder and the wordmark "Summit Stoneworks" as a large heading (roughly `50px`–`72px`) on the left; on the right, a footer navigation listing "About Us", "Process", "Remnants", "Stock Quartz", "Gallery", "Care", "Materials", "Edge Profiles", "FAQ" — a flat list, no submenu, deep teal labels with the same `1.05` hover scale over `300ms`. On narrow screens the footer navigation collapses behind the same hamburger pattern, with a pale-grey panel and deep-teal text instead of the header's teal panel.

Beneath, the contact block in black: a "Call us" line at `32px`, the fictional phone number `(555) 014-2200` as a `tel:` link, the fictional address `418 Quarry Lane, Alder Creek` at `17px`, and the email `hello@summitstoneworks.example` as a mail link. The final line is small print: "© 2026 Summit Stoneworks" followed by a fictional licence line such as "Licence No. 000000" — invented digits only, never a real registration number. No social icons, no newsletter field, no back-to-top button. The logo placeholder in the footer scales to `1.1` on hover over `300ms`, as does the header logo (§8A).

## §8A Motion Table

All durations below are measured values unless the row says "not recorded". Easing named "default ease" means the browser's standard ease curve, which is what an unspecified transition or animation timing function produces; do not substitute a custom curve for those rows.

| Trigger | Element | Effect | Duration | Easing | Notes |
|---|---|---|---|---|---|
| Page load / scroll into view | Showroom-and-process split block (§7) | Fades from opacity `0` and rises from `translateY(100%)` of its own height to opacity `1` at natural position | `1000ms` | default ease | Fires once, when the block's top reaches `95%` of viewport height; fill mode both; no delay. Content must be visible if scripting is off. |
| Hover | Primary and footer navigation labels (§3, §9) | Scale to `1.05` | `300ms` | default ease | The submenu parent item itself does not scale. |
| Hover | Header and footer logo mark (§2, §9) | Scale to `1.1` | `300ms` | default ease | Transform origin centre. |
| Hover | Pill buttons — "Measuring Guide", "Request Information", "See Our Process" | Background shifts from button slate to near-black and a hard offset shadow `8px 8px` in hover teal appears; no scale | `300ms` | default ease | Shadow has zero blur and zero spread. |
| Hover | Gallery images (§4, §6) | Scale to `1.01` plus hard offset shadow `4px 4px` in hover teal | `700ms` | ease-in-out | The slowest, softest motion on the page. |
| Hover / focus | "More" submenu panel (§3) | Panel fades in from opacity `0`; closing reverses it | `100ms` | linear | Suppressed under reduced-motion preferences, where the panel toggles instantly. |
| Tap / click | Mobile navigation overlay (§3, §9) | Full-height panel opens and closes | not recorded | not recorded | Keep it simple; no slide distance was measured. |
| Anchor click | In-page links | Smooth scrolling to target | not recorded | not recorded | Browser-native smooth behaviour; duration is browser-chosen. |
| Scroll | Gallery, statement, band, values sections (§4–§6, §8) | No entrance animation | — | — | These sections are simply present; do not add reveals. |
| Idle / loop | Whole page | No looping, pulsing, or ambient animation anywhere | — | — | Nothing moves without hover, tap, or the one scroll trigger. |


## Responsive

Desktop (above `782px`): the layout exactly as specified — wide `1450px` column, `min(56px, 5vw)` side gap, two-column gallery rows at their stated proportions, split block at `58%` / remainder, header as a single space-between row.

Tablet and below (`782px` and under): gallery columns stack to full width in reading order — image, then its caption, then the next image — keeping the `8px` radius and caption alignment; the statement heading stays full width; the split block stacks with the showroom image above the heading, paragraph, and button, and its scroll-triggered rise still applies; the values row stacks so "View more ideas →" sits left-aligned under the statement. Fluid type continues to clamp down to its minimum sizes; the product-range sentence wraps to more lines but stays centred on the teal band.

Phone (around `600px` and under, and whenever the header row no longer fits): navigation collapses to the hamburger with the full-height teal overlay from §3; the two header pill buttons move below the wordmark row or into the overlay, full-width within the side gap, never overflowing; the footer stacks logo, wordmark, navigation, then contact block; the `86px` logo may shrink but stays square. No horizontal scrolling at `390px` width; captions never collide with the following image; tap targets are at least `44px` tall. Exact per-block breakpoint values beyond `782px` / `768px` / `600px` were not recorded — the outcomes above are the requirement, not the precise widths.

Reduced motion: with `prefers-reduced-motion`, the §7 rise is removed (block visible immediately), hover scales and shadows may remain as instant state changes or be removed, and smooth scrolling becomes instant.

## What does not exist

- No hero headline, hero image, or full-viewport opening section — the gallery is the opening.
- No prices, price calculator, quote form, contact form, booking flow, or shopping cart anywhere on the page, despite the catalogue-style navigation.
- No carousel, slider, lightbox, video, audio, or animated background.
- No testimonials, reviews, star ratings, client logos, awards strip, statistics counters, or team portraits.
- No blog cards, news section, newsletter signup, social-media icons, or chat widget.
- No cookie banner, consent dialog, age gate, or pop-up of any kind.
- No sticky or fixed header, no back-to-top button, no scroll progress indicator.
- No entrance animations on the gallery, statement, band, or values sections, and no looping or ambient motion anywhere.
- No dark mode toggle; the teal band and teal menu panels are the only dark surfaces.

## Build

Build a single static page (one HTML file with embedded or linked CSS and a small script) that implements §§1–9 exactly. Use semantic landmarks: `header`, `nav` with an accessible label, `main`, and `footer`; one `h1` for the wordmark, `h2` for "How does this work?" and the product-range sentence, and the statement as a heading one level below the wordmark. Gallery images are figure elements with figcaption captions and descriptive alt text matching their placeholder labels. The submenu is a button with `aria-expanded` controlling a list; the mobile overlay is a dialog-like panel with focus management and Escape to close. The only JavaScript required is the navigation submenu/overlay behaviour and the §7 scroll trigger, which must add the visible state when the block's top reaches `95%` of viewport height, run once, and leave the block visible if the script fails or reduced motion is preferred — implement it so the hidden starting state is applied by script, never by default CSS alone. Colours come only from the §1 palette; type is a humanist geometric sans from system or openly licensed sources, described by character, never named. Placeholder boxes are styled divs or inline SVG rectangles with the specified aspect ratios, muted palette-derived fills, and centred labels. All links use `.example` addresses; the phone link uses the fictional number. No external requests of any kind: no webfonts by name, no image hosts, no analytics, no embeds.

## Verify

- At `1440×900`: header is one white row, logo `86px` square, nav labels and two pill buttons on one line; gallery row one is roughly `33%` / `60%` with a square left image; captions read Modern / Compact, Natural / Minimalism, Unique / Functional, Spacious / Bright, Updated / Simple, Dark / Cozy in that order; the statement heading sits between rows one and two; the teal band sentence is centred and white; the split block is `58%` image with heading, paragraph, and "See Our Process" button beside it; footer shows wordmark, nine footer links, contact block, and small print.
- Hover checks: nav label scales to `1.05` over `300ms`; logo scales to `1.1` over `300ms`; each pill button shifts to a near-black background and gains an `8px 8px` hover-teal hard shadow over `300ms` with no scale; the "More" submenu fades in over `100ms` linear; each gallery image scales to `1.01` with a `4px 4px` hover-teal shadow over `700ms` ease-in-out.
- Scroll check: reloading and scrolling slowly, the split block starts invisible, then rises and fades in once over `1000ms` as its top reaches `95%` of viewport height, and never replays; with JavaScript disabled the block is visible immediately; no other section animates on scroll.
- At `390×844`: no horizontal scrollbar; gallery stacks image-then-caption; hamburger opens a full-height teal overlay with large labels and inline submenu items, Escape closes it; split block stacks image above text; footer stacks cleanly; all tap targets at least `44px`.
- Palette audit: search the built files for hex values — only the seven §1 values appear. Content audit: no real company, place, person, phone, address, or licence identifier appears; every link is a `.example` address; no cookie banner or pop-up exists; no external network requests are made.
