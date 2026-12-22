---
title: Hushfelt — Designer Acoustics
sourceUrl: https://www.autexacoustics.com/
siteType: Real Estate & Architecture
author: tole
tags: acoustic panels, interiors, sustainability, materials, architecture
---

# Hushfelt — Designer Acoustics

## Role

You are a front-end developer building the homepage for Hushfelt, a fictional maker of designer acoustic panels, ceiling systems, workstation screens, and accessories for healthy built environments. The page is calm, architectural, and material-led: warm off-white and sand grounds, deep charcoal text, large light-weight grotesque headlines, full-bleed interior photography placeholders, and one signature shape repeated everywhere — a rectangle whose bottom-right corner alone is rounded into a generous quarter arc. A slim utility bar and sticky header sit over a photographic hero; below it an introductory statement fades in, a showroom story and three featured collections follow, then a four-tile product range, a sustainability chapter built from flip tiles, an industries row of hover cards, material stories, a services list, a contact block, and a dense footer. Every brand, product, partner, place, person, and claim is invented. Every photograph, logo, icon, and artwork is a labelled placeholder box; you do not fetch, hotlink, or embed real media of any kind.

## Goal

Recreate the feeling of a quiet room rendered as a website. Nothing shouts: type is light and large, colour is mostly warm neutrals with rare moss and terracotta accents, spacing is generous, and motion is a soft fade, a slow flip, or a corner radius easing open — never a bounce or a spin. The commercial job is specification: help an architect or designer move from a feeling (focus, comfort, healthier rooms) to a product family (wall, ceiling, screen, accessory), then to samples, documents, and a conversation. Success means the visitor understands within one screen that this is acoustic material as interior design, can name the four product families after one scroll, and feels the sustainability story as material fact rather than decoration.

## Rules

- Fictional content only. The company is "Hushfelt"; its collections are invented names such as "Driftline", "Emboss", and "Canopy Fin". Invent every partner, project, statistic, certification claim, and testimonial. Do not use any real company, product, designer, event, publication, or place name anywhere in the interface, code comments, or placeholder labels.
- All media are labelled placeholder boxes, for example `[PHOTO PLACEHOLDER — sunlit office with sand-coloured acoustic wall panels]`, `[LOGO PLACEHOLDER — Hushfelt wordmark]`, `[ICON PLACEHOLDER — arrow glyph]`. Placeholder boxes may carry flat palette colours so layout can be judged, but they must remain clearly labelled placeholders.
- Any email or link shown must be fictional and use a `.example` address, for example `hello@hushfelt.example` and `https://hushfelt.example/products`. Never show a real-looking phone number; if a contact line needs one, write `+00 000 000 0000`.
- No cookie banner, consent dialog, privacy notice, chat widget, or tracking prompt of any kind, even as a visual imitation.
- No proprietary font names. Describe and implement type by character only (see §1) using an openly licensed neo-grotesque sans or a system equivalent.
- Colour is restricted to the seven measured values in §1. Do not invent tints, greys, or accent colours; translucent variants are the same colours at reduced opacity, and the two saturated accents appear sparingly, as flat fills and small details.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate; never present an estimate as measured.
- The page scrolls vertically in the normal way; the header sticks. Every hover effect needs a tap and focus equivalent, flip tiles must be operable by keyboard, and no content may depend on animation to become visible.

# Replica Specification

## §1 Palette and type

Measured palette — seven colours, used flat:

| Role | Hex | Usage |
|---|---|---|
| Charcoal ink | `#333132` | Primary text, header text, dark section ground, footer ground |
| Warm off-white | `#F4F3F0` | Page ground, light section ground, text on dark |
| Pale sand | `#EBE7E1` | Alternate section ground, tile faces, mega-menu ground |
| Sandstone | `#D7CFC4` | Card grounds, dividers on light, image placeholder fills |
| Slate | `#414447` | Secondary text, icon strokes, hover states on light |
| Moss | `#414C2C` | Sustainability chapter ground and accents |
| Terracotta | `#A66138` | Rare warm accent: small labels, active markers, one tile face |

The overall impression is warm-neutral: off-white and sand carry almost everything, charcoal does the talking, and moss and terracotta appear as single flat blocks, never as gradients. Photography placeholders should suggest felt texture and soft daylight rather than saturated colour.

Type character: a neutral neo-grotesque sans in the Helvetica/Arial lineage — even stroke, closed apertures, no decorative terminals — set predominantly in a light weight (300) with regular (400) reserved for labels, buttons, and emphasis. Headlines are sentence case, tightly leaded, and large; body copy is light and airy; small labels are regular weight, sometimes uppercase with modest tracking. Measured size steps to reproduce: display headline around 63–78px on wide screens stepping down through roughly 51px and 40px; section headlines around 43–58px; sub-headlines 25–34px; lead paragraphs 20–21px; body 15–17px; labels and captions 12–13px; the smallest utility text 10px. Line-height sits near 1.2 for headlines and 1.3 for body. Letter-spacing is effectively zero except on small uppercase labels.

Shape and spacing: the signature radius is a single rounded bottom-right corner — measured at 50px on large cards and 25px on smaller ones, with the other three corners square. Pills and circular buttons use a fully round radius; small controls use 3–6px. Content sits in a wide container (about 1400px maximum) with generous section padding; grid gaps step through roughly 20, 30, 40, and 60px. Hairline dividers in sandstone or translucent charcoal separate list rows. Shadows are essentially absent; separation comes from ground colour and the rounded corner.

## §2 Utility bar and header

A slim utility bar in charcoal or pale sand carries, on the right, a region selector (a small globe or flag placeholder plus the current region name, opening a short list of invented regions), and quiet text links: About, Partner, Contact, and a more prominent "Order samples" action. Below it, the main header holds the wordmark placeholder on the left, primary navigation in the centre or right — Products, Projects, Resources, Sustainability, Colour — and a search icon plus a sample-order button at the far right. The header is sticky; once the page scrolls it gains a solid off-white ground (its background colour transitions, see §8A) and a hairline bottom border. Navigation items have a submenu indicator; hovering or focusing an item fades its text colour toward slate and opens a full-width mega menu on pale sand: columns of product-family links on the left, a featured product card with image placeholder on the right. A search action opens a full-width search panel with a large input, "Products" and "Documents" result groupings, and an empty state line. On narrow screens the header collapses to wordmark, region selector, and a menu button opening a full-screen off-canvas panel with the same links stacked large.

## §3 Hero

The hero is a full-viewport-width photographic placeholder — a calm commercial interior with acoustic wall and ceiling treatment — with the headline set over or directly beneath it in large light type across two lines: a short promise about designer acoustics for healthier rooms. A small label above the headline names the category. One primary button ("Explore products") and one quiet text link ("Order samples") sit under the headline. Buttons are pill-shaped or square with the signature rounded bottom-right corner; the primary button is charcoal with off-white text, and on hover its trailing arrow icon widens into view while the button's right padding grows (see §8A). No carousel auto-play is required in the hero; if multiple hero images are shown, they crossfade only on user action, with previous/next round buttons whose opacity transitions as recorded.

## §4 Introductory statement

Directly under the hero, a two-column statement block on off-white: a large light paragraph on the left explaining that the materials combine long expertise, relentless innovation, and care for planet and people, with sustainability ingrained from fibre to finish; a smaller column on the right describing regional partnership, local fabrication, and specification support, each with a short heading. This block fades in as a whole when it enters the viewport — the one long, slow fade on the page (see §8A). Keep the text measure narrow and the whitespace large; this section sets the page's unhurried pace.

## §5 Showroom story and featured collections

A wide editorial card tells a showroom story: image placeholder on one side, label, headline, two sentences, and a "Read about the project" arrow link on the other, the card carrying the signature 50px bottom-right radius. Beneath it, three featured collection cards in a row — for example a workstation screen in patterned finishes, a laser-etched textured wall panel, and a ceiling fin system. Each card is an image placeholder with the rounded corner, a collection name in large light type, a one-line descriptor, two sentences of copy, and an "Explore" arrow link. On hover the image area's bottom-right radius eases and the arrow line extends (see §8A); on touch the whole card is the link.

## §6 Product range

A section headline ("Product range") with a lead paragraph about a complete collection supporting focus, comfort, and creative expression, followed by four large tiles: Wall, Ceiling, Screen, and Accessories. Each tile is a tall image placeholder with the family name set large at its base and a circular arrow button. Hovering (or focusing, or tapping) reveals a back face or overlay with a short description and a link into the family; the back face's opacity transition is recorded in §8A. Tiles sit in a four-column row on wide screens, two columns on medium, one on narrow, with 20–30px gaps. The tile corners follow the signature radius at the larger 50px step.

## §7 Sustainability chapter

A moss-ground chapter opens with a headline about sustainability in action, a lead paragraph on circularity and closing the loop, and a "Our journey" arrow link in off-white. Below, four flip tiles present initiatives: increased recycled content, cradle-to-cradle innovation, carbon-neutral products, and a future-materials lab. Each tile's front face shows a title and a small icon placeholder; activating it flips the tile in three dimensions to a back face with two or three sentences and a statistic. The flip is a genuine 3D rotation of an inner wrapper (perspective on the tile, preserved 3D, back face pre-rotated), triggered by hover on desktop and by tap or keyboard on touch; the recorded timing is in §8A. Tiles alternate pale sand, sandstone, off-white, and terracotta faces against the moss ground so the chapter reads as material samples laid on a dark table.

## §8 Industries, material stories, and services

An industries section pairs a headline and lead paragraph with five hover cards — work spaces, educational spaces, hospitality, sports halls, and health care. Each card is an image placeholder with a two-line label ("Acoustics in / Work spaces"); on hover the card scales slightly, its content overlay fades in, the image's bottom-right radius eases, and an extending arrow line grows (see §8A). Next, a material-stories section on pale sand: a headline, a short manifesto paragraph, and three article cards (a mounting-clip design story, a soundscape essay, and a construction-waste collaboration piece), each with image placeholder, title, excerpt, and "Read more" link, plus an "Explore all materials" link. A services section follows as a simple ruled list — specification writing, reverberation calculation, professional presentations, product presentations, in-house design services — each row a large light label with a hairline divider and an arrow that extends on hover. Row hover behaviour beyond the arrow is not recorded; keep it to colour and the arrow.

## §9 Contact and footer

A contact block on off-white or sandstone: "Get in touch" headline, a paragraph offering support from concept to completion, a fictional email and placeholder phone line, and a compact form (name, email, company, message, a consent-free submit button labelled "Contact us"). Form focus states are a soft box-shadow ring; do not imitate any third-party form branding. The footer is charcoal with off-white text in columns: wordmark and a short partner note; Explore (Products, Projects, Technical documents, Sustainability, About); Quick links (Colour, BIM assets, Installer guides, Order samples); social icon placeholders in a row; and a legal line with privacy link and copyright. A "Stay up to date" newsletter input sits in the footer or directly above it. A circular back-to-top button appears at the lower right after scrolling, fading in and out with the recorded opacity timing, its icon strokes transitioning colour on hover.

## §8A Motion Table

Evidence order: live CDP capture first, then the homepage's own CSS, then script literals. Durations below are measured unless marked "not recorded". The page's motion vocabulary is small and consistent: 300ms ease for most interface transitions, 400ms ease for navigation and tile backs, one 1250ms fade, and one 700ms expressive underline.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Scroll into view | Introductory statement block | Opacity fade-in of the whole block | 1250ms | linear | CDP, both viewports |
| Hover / focus | Primary navigation items | Text colour shift toward slate | 400ms | ease | CDP desktop |
| Hover / focus | Product-range tile back face | Opacity reveal of description face | 400ms | ease | CDP desktop |
| Activate (hover/tap/key) | Sustainability flip tile inner wrapper | 3D flip, rotateX or rotateY 180deg, perspective 1000px | 600ms | ease | CSS |
| Hover | Primary button | Right padding grows; arrow icon max-width and opacity reveal | 300ms | ease | CDP desktop |
| Click | Region selector list | Background, padding, margin, top, and opacity settle open | 300ms | ease | CDP, both viewports |
| Scroll | Sticky header | Background colour to solid off-white | 300ms | ease | CDP desktop |
| Scroll | Back-to-top button | Opacity fade in/out | 300ms | ease | CDP, both viewports |
| Hover | Industry hover card | Scale to 1.10 with content overlay opacity reveal | 300ms | ease-in-out | CSS, corroborated by CDP |
| Hover | Industry card image | Opacity shift; image wrapper bottom-right radius eases | 300ms | ease-in-out | CDP mobile |
| Hover | Extending arrow line (cards and links) | Width grows | 300ms | ease | CDP mobile |
| Hover | Link underline (::before) | Max-width sweep | 700ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP, both viewports |
| Hover / state | Carousel previous/next buttons | Opacity and colour shift | 250ms | ease | CDP, both viewports |
| Hover | Social / icon links | Colour and border-colour shift | 300ms | ease | CDP mobile |
| Hover | Wordmark and icon artwork paths | Fill colour shift | 300ms | ease | CDP desktop |
| Open / close | Mega menu and search panel | Panel reveal | not recorded | not recorded | — |
| Open / close | Mobile off-canvas menu | Panel slide | not recorded | not recorded | — |
| Scroll | Section headlines and cards beyond the intro block | Entrance reveal | not recorded | not recorded | — |
| Submit / focus | Contact form fields | Focus ring shadow | not recorded | not recorded | — |

Do not add parallax, marquees, counters, or scroll-jacking; none were observed. Respect `prefers-reduced-motion` by replacing flips and fades with instant state changes.

## Responsive

Breakpoints measured in the homepage CSS cluster around 1600px, 1300px, 1024px, 850px, 767px, and 640px, with the 850px and 1300px steps doing most of the work. Above roughly 1300px the container is at its widest (about 1400px), display type reaches its largest step, product tiles sit four across, and industry cards five across or in a single row. Between about 850px and 1300px, type steps down, tiles go two across, and the featured collections may wrap to two plus one. At and below about 850px the header collapses to the off-canvas pattern, the utility bar simplifies to region selector plus samples, and multi-column blocks stack. At phone widths (390px class) everything is one column: hero headline at its smallest display step, tiles and cards full width with the 25px signature radius, flip tiles activated by tap, hover-card overlays shown by default or on tap, and the footer columns stacked with the newsletter input full width. The capture confirmed the page renders at both 1440×900 and 390×844 with the intro fade, region selector, back-to-top, and card transitions active at both sizes; exact intermediate layouts between those widths are inferred from the CSS breakpoints, not separately verified.

## What does not exist

- No cookie banner, consent dialog, privacy notice, chat widget, or tracking prompt.
- No prices, cart, checkout, or e-commerce of any kind; samples are requested, not bought.
- No login, account area, or gated content on the homepage.
- No video hero, autoplay media, marquee, ticker, or animated counters.
- No dark-mode toggle; the charcoal footer and moss chapter are fixed grounds.
- No testimonials carousel, client logo wall, or awards strip on this homepage.
- No real photography, logos, icons, fonts, or copy; everything is fictional or a labelled placeholder.

## Build

Build a single self-contained homepage (semantic HTML, one stylesheet, small vanilla script for the region selector, mega menu, search panel, off-canvas menu, flip tiles, and back-to-top visibility). Use CSS custom properties for the seven palette colours and the signature radius steps. Implement the flip tiles with real 3D transforms and keyboard-operable buttons, the hover cards with focus-within equivalents, and the intro fade with an intersection observer that adds a class once — with content visible by default if scripting fails. Keep all links fictional `.example` addresses, all media labelled placeholders, and all timings from §8A. The page must work at 1440×900 and 390×844 without horizontal scrolling.

## Verify

- Header sticks, gains its solid ground on scroll, and the region selector, mega menu, search panel, and mobile menu all open and close by mouse, touch, and keyboard.
- Intro statement fades in once over about 1250ms; navigation colour, tile backs, buttons, arrows, underlines, and card radii move at the §8A timings and no others.
- Flip tiles rotate in 3D at 600ms and are fully readable without animation; reduced-motion users get instant state changes.
- Only the seven §1 hex values appear; the single rounded bottom-right corner is consistent at 50px large and 25px small.
- No real brand, product, person, place, email, or phone number appears anywhere; every link is a `.example` address and every image a labelled placeholder.
- At 390×844 nothing overlaps, the off-canvas menu covers the viewport, and the footer stacks cleanly; at 1440×900 the container caps near 1400px and grids match §6 and §8.
