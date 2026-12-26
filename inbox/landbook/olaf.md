---
title: Northbound Friends — Clothing for Shared Days
sourceUrl: https://www.olafhussein.com/
siteType: Fashion & Beauty
author: agot
tags: clothing-store, editorial-commerce, product-slider, split-banner, minimal-fashion
---

# Northbound Friends — Clothing for Shared Days

## Role

You are a front-end engineer building a single-page clothing storefront for a fictional label built around friendship and everyday uniform dressing. The page is editorial first and transactional second: a split banner, oversized statement text, visual category links, a product-looks slider, a full-width text band, a product highlight, a full-height image section, a friends overview, a newsletter band, and a large footer wordmark. Every product, person, and line of copy is invented for this build. All photography is represented by labelled placeholder panels; do not hotlink, trace, or imitate any real campaign image, garment photo, logo, or portrait.

## Goal

Deliver one self-contained storefront page that reads like a lookbook and behaves like a shop front door. A fixed header carries the wordmark, category navigation with disclosure panels, and account, search, and basket affordances. The hero splits into two tall placeholder panels with a centred statement. Category links are visual tiles. Fourteen look items move through a horizontal slider. Statement text bands punctuate the scroll at very large sizes. A friends section presents a row of fictional wearers. The newsletter band and footer close the page. Motion is restrained: measured transitions around 175ms to 300ms, a few longer editorial reveals, and nothing that bounces, spins, or parallax-chases the visitor.

## Rules

- Use only fictional copy. Invent the label name, collection names, product names, friend names, and all marketing lines.
- No prices, no currency symbols, and no currency codes anywhere on the page. Products are named and described; any buying action is a plain text link such as "View piece" with no amount attached.
- Contact address, if shown, is studio@northboundfriends.example and it must never end a sentence; keep words after it or place it inside a labelled link.
- Every image area is a labelled placeholder panel with a caption such as "Placeholder campaign image, portrait crop". No external media files are required for the build to look complete.
- Header disclosure panels, the basket drawer, and the mobile menu must be keyboard operable with visible focus, Escape to close, and focus returned to the trigger.
- Motion values below are measured. Implement them as written and provide a reduced-motion fallback for every reveal and slide, even where the reference stylesheet was silent; the fallback is part of this specification.
- The page must remain readable and navigable with JavaScript disabled: sections stacked, slider items listed, footer links present.

# Replica Specification

## §1 Palette and type

Palette, measured from the reference stylesheets and used exactly:

- Ground: #ffffff. The page body is white and most sections sit directly on it.
- Ink: #000000 for text, wordmark, borders that carry structure, and the footer wordmark.
- Secondary text: #606060 for descriptions, metadata, footer menu items, and inactive navigation. A near neighbour, #666666, appears in small controls; treat #606060 as the canonical secondary.
- Pale surface: #f7f7f7 for hover fills, disclosure panel rows on hover, and quiet section bands. Slightly deeper #f2f2f2 and #efefef appear behind slider and zoom surfaces.
- Hairlines: #cccccc for dividers and input borders; #e2e2e2 for the lightest separators.
- Scrim: black at 30 percent opacity behind open header panels and the basket drawer on wide screens.
- Placeholder artwork may use muted photographic tones inside panels only, for example warm grey #dedbd9 or soft blue-grey, never in chrome or text.
- Focus ring: 2px solid #000000 offset by 2px on white; on black bands, 2px solid #ffffff.

Type: one grotesque sans family throughout, semibold for labels and headings, regular for body, with uppercase used heavily for navigation, eyebrows, and buttons. Use a system sans stack with a grotesque character. Measured sizes:

- Micro label and footer menu: 12px, line-height 1.4, often uppercase with letter-spacing 0.04em.
- Navigation and body: 14px, line-height 1.0 for nav rows, 1.5 for paragraphs. Small print 13px and 10px for legal lines.
- Section heading: 24px semibold, line-height 1.1.
- Statement text: 48px on small screens scaling through 64px to 96px on wide screens, semibold, line-height 0.95 to 1.0, tight tracking, uppercase for the largest bands.
- Product name: 14px semibold; product descriptor 12px in #606060.
- Footer wordmark: viewport-wide, roughly 18vw, semibold, line-height 0.85, cropped slightly by the footer edge.

Layout constants: the key breakpoint is 1100px, where navigation becomes a horizontal bar, disclosure panels drop below the header, and multi-column sections open up. Supporting breakpoints at 640px, 768px, 900px, 1024px, and 1280px adjust grids and type. Page padding is 12px on small screens and grows to about 24px on wide screens. Grids use 12px column gaps on desktop and 36px row gaps in the friends and looks sections, tightening to 8px and 24px on mobile.

## §2 Header and disclosure navigation

The header is fixed, white, with a bottom hairline. Left: the fictional wordmark in semibold uppercase. Centre or left-of-centre on wide screens: category navigation items, each a button that opens a disclosure panel listing subcategories in rows with 10px vertical padding, hover fill #f7f7f7, and colour transition 200ms. Rows are full-width links with semibold group labels and regular #606060 children. Right: search, account, and basket text-or-icon buttons at 14px. Opening a panel fades and slides it with opacity and visibility over 175ms ease-in-out, and a scrim at 30 percent black appears behind it on screens at or above 1100px. Only one panel is open at a time; Escape and outside click close it. Below 1100px the navigation collapses behind a menu button opening a full-height drawer from the left; drawer transform transitions 300ms ease-out, and its close control mirrors the basket drawer pattern. The header height is about 56px on mobile and 64px on desktop; page content offsets accordingly so the split banner is never hidden beneath it.

## §3 Split banner hero

The first section splits the viewport into two tall placeholder panels side by side on desktop, stacked on mobile, each at least 80svh tall on wide screens. A centred statement in uppercase semibold sits across the seam, white text where it crosses imagery, with a single underlined text link beneath it. Panels carry placeholder captions in a corner at 10px uppercase. There is no carousel, no autoplay, and no video in this hero; stillness is the point. On scroll entry the statement lines rise with a masked reveal: translateY(110 percent) to 0 inside overflow-hidden line wrappers, 735ms, cubic-bezier(0.625, 0.05, 0, 1), staggered 90ms per line. This long editorial easing is the signature reveal of the page and recurs in statement bands. Under reduced motion the statement is present immediately with no mask travel.

## §4 Large text and visual links

A large-text section follows: two or three lines at 48px to 96px semibold uppercase, left aligned, with one line indented, revealing line by line with the same 735ms masked rise. Beneath it, visual category links form a row of three or four tiles on desktop, two columns on mobile. Each tile is a portrait placeholder panel with a category label and arrow beneath or overlaid at the bottom. Tile image panels scale from 1 to 1.04 on hover over 500ms cubic-bezier(0.4, 0, 0.2, 1) while the label background shifts over 350ms cubic-bezier(0.23, 1, 0.32, 1). Tiles are single links with clear accessible names. No badges, no sale flags, no countdown language anywhere in this section.

## §5 Product looks slider

A horizontal slider presents fourteen fictional look items. Each item is a portrait placeholder panel with a product name at 14px semibold and a descriptor at 12px #606060 beneath. The track scrolls natively with scroll-snap on touch and supports drag on desktop; arrow buttons at the section header move the track by one item width. Track movement animates transform or scroll position over 300ms ease-out, matching the dominant measured transition of the page. Items entering the viewport fade opacity 0 to 1 over 300ms ease with a small translateY(12px) settle, staggered by position up to four items. The slider must not trap vertical page scroll, must expose items to keyboard focus in order, and must show a thin progress hairline in #cccccc with a #000000 filled portion. Under reduced motion, arrow navigation jumps without animated travel and items appear without fade. There are no prices on items and no quick-add buttons; each item links to a placeholder product destination described as such.

## §6 Full-width text, product highlight, full-height image

A full-width text band repeats the statement treatment at the largest size, centred, uppercase, with generous vertical padding around 96px on desktop. The product highlight section pairs one large placeholder panel with a column containing an eyebrow label, a 32px heading, two short paragraphs, a size or fit note in 12px, and a solid black button with white uppercase 12px text. Button hover inverts to white background with black text and a 1px black border, background transition 150ms ease. The full-height image section is a single placeholder panel at 100svh with a caption and a small centred label; it is a breathing space, not a banner with a call to action. Reveals in these sections use the scripted pattern measured in the page scripts: fade and rise over 500ms to 900ms with power-style ease-out curves, triggered on scroll entry once. A faithful implementation may use an animation library with ScrollTrigger-style triggers or IntersectionObserver with CSS; the measured durations and curves govern either way. Free alternative: IntersectionObserver plus CSS transitions, no library required.

## §7 Friends overview and newsletter

The friends section shows a grid of fictional wearers: portrait placeholder, first name, and a one-line note, nine entries on desktop in three columns, tightening to two columns then one. Grid gaps are 12px columns and 36px rows on desktop, 8px and 24px on mobile. Entries reveal with opacity and translateY over 400ms ease-out, staggered 60ms across each row. The newsletter band sits on #f7f7f7 or white with a top hairline: a 24px heading, one sentence of invitation, an email input with #cccccc border, and a black submit button. The form is a front-end placeholder; submitting shows an inline thank-you message without network calls, and the input is properly labelled. Privacy microcopy sits beneath at 10px in #606060. No discount promise, no incentive amount, no pop-up version of this form anywhere.

## §8 Footer

The footer opens with the wordmark at viewport width, semibold uppercase, black on white, slightly cropped at the baseline. Below it, menu columns: shop categories, help topics, company links, and social links as text, each item 12px with #606060 resting colour darkening to #000000 on hover over 200ms. A bottom row carries copyright with the fictional label name, legal links at 10px, and a region selector presented as a plain button. Footer padding is 12px sides on mobile and about 24px on desktop, with the wordmark block separated by a #cccccc hairline. The basket drawer, available from the header on every section, slides from the right with transform 300ms ease-out and a 30 percent black scrim fading over 175ms ease-in-out; it lists placeholder items by name only, with quantity steppers and a checkout button that is explicitly a placeholder action. No amounts appear in the drawer.

## §8A Motion Table

| # | Trigger | Element | From to | Duration and delay | Easing | Source | Reduced-motion fallback |
|---|---------|---------|---------|--------------------|--------|--------|-------------------------|
| 1 | Nav button activation | Disclosure panel | opacity 0, visibility hidden to visible | 175ms, delay 0ms | ease-in-out | CSS measured | Instant show and hide |
| 2 | Panel or drawer open | Scrim | opacity 0 to 30 percent black | 175ms | ease-in-out | CSS measured | Scrim appears instantly |
| 3 | Menu or basket activation | Drawer | translateX off-canvas to 0 | 300ms | ease-out | CSS measured, CDP rendered | Drawer appears without travel |
| 4 | Scroll into view, once | Statement lines, hero and bands | translateY(110 percent) masked to 0 | 735ms, stagger 90ms per line | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured | Lines present immediately |
| 5 | Hover, fine pointer | Visual link tile panel | scale 1 to 1.04 | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | CSS measured | No scale; label state only |
| 6 | Hover, fine pointer | Visual link label | background shift | 350ms | cubic-bezier(0.23, 1, 0.32, 1) | CSS measured | Instant background change |
| 7 | Slider arrows or drag | Looks track | position shift by item width | 300ms | ease-out | CSS measured, CDP rendered | Instant jump to position |
| 8 | Item enters viewport | Look items | opacity 0, translateY(12px) to rest | 300ms, stagger up to 4 items | ease | CSS measured | Items present at rest |
| 9 | Scroll into view, once | Highlight and image sections | opacity 0, translateY(24px) to rest | 500ms to 900ms by section | power2.out to power3.out style ease-out | JS measured | Sections present at rest |
| 10 | Scroll into view, once | Friends grid entries | opacity 0, translateY(16px) to rest | 400ms, stagger 60ms per row | ease-out | JS and CSS measured | Entries present at rest |
| 11 | Hover | Nav rows, footer links | colour #606060 to #000000, fill #f7f7f7 | 200ms | ease | CSS measured | Instant colour change |
| 12 | Hover and press | Black buttons | background invert black to white | 150ms | ease | CSS measured | Instant inversion |
| 13 | Focus and hover | Small icon controls | opacity and transform settle | 120ms | ease | CSS measured | Instant state change |
| 14 | Page load | Header | opacity 0 to 1 | 200ms | ease | CSS measured | Header present immediately |

Trust order applied: CDP rendered values win over CSS-measured values, which win over JS literals. Rendered capture confirmed the dominant 300ms ease-out transform transition many times over during load and scroll, matching the drawer and slider values in rows 3 and 7; node identities for those events were not resolved by the capture, so attribution to drawer and track rests on the matching stylesheet declarations. Script evidence showed an animation library with scroll triggers, durations between 250ms and 2000ms, and ease names in the power and expo families; the table specifies the subset that governs visible homepage sections and caps editorial reveals at 900ms. A skeleton pulse keyframe exists in the stylesheets and is a loading artefact, excluded from genuine motion. The reference stylesheets contained no reduced-motion block; the fallbacks above are therefore specified as required behaviour for this build rather than reported as observed.

## Responsive

Below 640px: single-column stacking, statement text at 48px, visual links in two columns, looks slider items at 72vw, friends grid at two columns then one under 420px. From 768px: visual links open to three or four across, friends grid to three columns. At 900px to 1024px: header navigation still collapsed, hero split becomes side by side, highlight section becomes two columns. At 1100px and above: full horizontal navigation with disclosure panels, scrim behaviour, footer columns in a row, statement text at 96px. Mobile rendered capture at 390px wide showed no horizontal overflow and a long page of roughly 10034px scroll height against about 10786px on desktop; a faithful build is similarly long and never wider than the viewport. Tap targets stay at least 44px, the slider scrolls internally, and the footer wordmark scales with viewport width without causing overflow.

## What does not exist

No prices anywhere, no sale banners, no discount codes, no countdown timers, no loyalty programme pitch, no size-guide modal on the homepage, no product quick-view, no reviews or star ratings, no influencer feed embed, no video hero, no autoplaying carousel, no cookie banner designed into the page, no chat widget, no pop-up newsletter, no currency selector with amounts, and no real product, person, or campaign imagery. Search is a header affordance opening a simple input panel, not a results page. Checkout does not exist in this build; the basket drawer is a placeholder state only.

## Build

Build as one HTML document with embedded CSS and a small script, or a static equivalent outputting the same page. Structure: fixed header with disclosure navigation and drawers, main containing split banner, large text, visual links, looks slider, full-width text, product highlight, full-height image, friends overview, newsletter band, then footer with wordmark and menu columns. Define palette, breakpoints, and the shared easings as custom properties. Use utility-style classes or component classes consistently; either is acceptable if the measured values hold. Reveals run through IntersectionObserver firing once, or an animation library with scroll triggers if preferred, with the free observer approach as the default. The slider uses native scroll with snap plus arrow buttons. Drawers and panels share one open-close helper managing focus, Escape, scrim, and scroll lock. Placeholder panels are divs with muted tones, captions, and role img labels. The newsletter form validates email shape locally and shows an inline message. Everything reads correctly with scripts disabled.

## Verify

Load the page and confirm the header, split banner, and statement reveal timings. Open each disclosure panel by mouse and keyboard; check the 175ms fade, scrim, Escape close, and focus return. Open the menu drawer below 1100px and the basket drawer at any width; confirm 300ms ease-out travel. Scroll the full page and confirm statement lines use the 735ms masked rise, look items fade at 300ms, and friends entries stagger by row. Drive the slider with arrows, drag, touch, and keyboard. Toggle reduced motion and confirm no travel, no masked reveals, and instant drawers. Resize through 390px, 768px, 1100px, and 1440px and confirm no horizontal overflow and the navigation switch at 1100px. Search the finished file for currency symbols, currency codes, prices, and any real-world brand or person names; all searches must return nothing. Confirm the contact address appears only mid-sentence and every image area is a labelled placeholder.

Caveats, stated honestly: palette, type sizes, breakpoints, and transitions were measured from the served stylesheets and scripts, and rendered capture confirmed genuine 300ms ease-out transform motion during load and scroll, but capture node attribution failed and two later capture attempts timed out at navigation before a media-blocked variant succeeded, so drawer-versus-slider attribution is stylesheet-based. Script-driven reveal durations are reported as a measured range with named ease families rather than per-element rendered values. The reference had no reduced-motion handling in its stylesheets; fallbacks here are specified, not observed. Copy, names, products, and imagery in this specification are fictional replacements.
