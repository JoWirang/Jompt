---
title: Harbourline Engineering
sourceUrl: https://www.testdrivensolutions.co.uk
siteType: Agency & Studio
author: tole
tags: engineering, consultancy, navy, carousel, accordion
---

# Harbourline Engineering

## Role

You are a senior front-end engineer building a single-page marketing homepage for a fictional software engineering consultancy. You care about faithful layout rhythm, measured motion, accessible interactive controls, and clean component structure. You reproduce the structure, proportions, colour relationships, and interaction behaviour described below, using entirely fictional branding, copy, people, places, and imagery.

## Goal

Build a polished consultancy homepage that moves a visitor from a confident opening statement, through a short positioning section and four expandable service tiles, into proof in the form of case-study accordions and journal cards, then to a five-office map, a quality statement, and a comprehensive footer. The page should feel calm, precise, and engineering-led: deep navy fields, warm clay surfaces, one bright cyan accent, pill-shaped calls to action, small uppercase mono labels, and generous white space. Every interactive element must work with mouse, touch, and keyboard, and the page must remain fully readable with animation disabled.

## Rules

- Use only the fictional brand, copy, people, organisations, cities, and contact details given in this specification. Invent nothing that resembles a real company, client, certification body, or address.
- Use only the seven measured hex colours listed in §1. Do not introduce additional hex values anywhere, including shadows, borders, and hover states; derive tints with opacity on those colours instead.
- Describe type by character only: a neutral humanist sans for text and headings, and a monospace companion for small uppercase labels. Do not load or name any proprietary typeface.
- All imagery is a labelled placeholder box stating what the photograph or illustration would show. Do not hotlink, generate, or embed real photography.
- Email addresses and links use the `.example` suffix only, for example `hello@harbourline.example`. Never use a real domain.
- Do not build any cookie, consent, privacy-banner, or tracking-preference interface of any kind.
- Motion values come only from the §8A Motion Table. Where the table says "not recorded", choose a sensible implementation but do not present an invented number as measured; keep such motion subtle.
- Respect `prefers-reduced-motion`: disable the floating loop, carousel autoplay, scroll reveals, and smooth scrolling, and show all content in its final state immediately.
- Interactive tiles, accordions, map pins, menus, and the contact panel must expose correct expanded/selected state to assistive technology and be operable by keyboard alone, with a visible focus ring in the cyan accent.
- No prices, fees, or commercial figures appear anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum:

- Deep navy `#151630` — primary dark field, headings, footer, dark bands.
- Raised navy `#23244e` — layered panels and cards sitting on the deep navy.
- Signal cyan `#24d3fa` — the single bright accent: full stop after the hero headline, active dots, focus rings, small markers, selected map pin label.
- Warm clay light `#faf9f7` — page background and quiet section fields.
- Warm clay `#efeae6` — expanded tile field, chips, secondary surfaces, hairline-adjacent fills.
- Royal blue `#003bdc` — text links, small uppercase folios on light fields, and one carousel card theme.
- Violet `#8b49e0` — one carousel card theme and its matching folio colour only.

White is used as a surface and text colour on navy; treat it as the absence of tint rather than an additional brand colour, and do not add further hues. Two further card themes (a green and an orange) exist in the reference as colour words only; render those two cards in royal blue and violet respectively so the seven-colour ceiling holds, keeping the four-card rhythm intact.

Type character: headings and body in a neutral humanist sans with slightly tight letter-spacing on large sizes (about -0.02em) and regular-to-bold weights only. Small labels ("folios") in a monospace face, uppercase, letterspaced about 0.05em, roughly 12–14px. Body text is 16–18px with a generous line-height near 1.6. Section headings scale fluidly, roughly clamp(28px, 5vw, 38px) for major headings and clamp(22px, 2.5vw, 30px) for sub-headings; the hero headline is the largest text on the page, bold, tight leading, wrapping to about three lines on desktop. Card titles sit near 18px bold with 26px leading. Buttons use the mono folio style, uppercase, inside fully rounded pills with about 13px vertical and 15px horizontal padding.

Geometry: cards and tiles use 10px, 12px, 15px, and 20px corner radii in that order of size; pills and circular buttons are fully rounded. Content sits in a centred column with comfortable side gutters that widen at larger breakpoints. Breakpoints measured at 40rem, 48rem, 64rem, 80rem, and 96rem; the layout's main structural change (navigation, tile direction, map behaviour) happens at 64rem (1024px).

## §2 Header and navigation

A slim header bar on the clay-light background. On the left, a compact square logo placeholder box (about 55px wide) labelled "Harbourline mark". Beside it on desktop, a white rounded navigation pill containing six text links: About, Services, Outcomes, Careers, Journal, Contact. Two of the links (Services and Outcomes) have dropdown sub-menus that open on hover and on keyboard focus on desktop, and expand in place on tap on mobile; each sub-menu lists three fictional service names with the small cyan dot marker described below. On the right, a navy pill button labelled "Get in Touch" in mono uppercase; activating it opens the contact panel described in §9. On screens below 1024px the navigation pill collapses behind a circular menu toggle button at the top right; opening it reveals a full-width menu panel under the header with the same links stacked, plus an underlay dimming the page. The toggle carries an expanded state and closes on Escape. Nav links show a 7px cyan dot to their left on hover or focus, fading and sliding in over 300ms with ease (see §8A). A skip-to-content link is the first focusable element.

## §3 Hero

The hero opens on clay-light with a very large navy headline, fictional copy in the spirit of: "Careful engineering, built to last" followed by a cyan full stop as its own coloured character. Beneath it, a short paragraph (two to three lines) explaining that the consultancy builds long-term partnerships by combining deep technical capability with a transparent, collaborative way of working. A pill button labelled "Learn More" in cyan field with navy text sits below the paragraph; on hover its field deepens to royal blue and its text turns white over 300ms ease.

To the right of (on desktop) or below (on mobile) the headline block sits a stacked-card carousel of three article cards. One card is front and fully legible; the next and previous cards peek out behind it, translated and rotated in three dimensions (measured offsets in §8A), with their text faded out. Each card has a coloured theme field, a mono uppercase folio (for example "Culture", "Case Studies", "Expertise"), a bold title of about three lines, and a "Read Article" pill. The carousel loops, starts on the middle card, auto-advances every 4000ms, and stops autoplaying permanently once the visitor interacts with it. Card change transition speed is 300ms. Cards are reachable by keyboard and the carousel announces the current card; autoplay pauses on hover and focus as an accessibility requirement even though the measured behaviour only records stop-on-interaction.

## §4 Positioning intro with floating shapes

A section headed by a mono folio "Expertise that fits" and a large navy statement heading: "We bring the experience that helps organisations deliver meaningful, lasting change." A paragraph and a "Learn More" text link in royal blue with underline on hover follow. Around and between the text columns, eight small image placeholder tiles (clamp(70px, 9vw, 140px) square) are scattered in two loose columns, alternating alignment, each labelled with a short description such as "Placeholder: engineers pairing at a whiteboard". The tiles take four shapes in rotation: square with 5px radius, rounded square with 12px radius, full circle, and arch (fully rounded top corners, square bottom corners). On scroll into view, the folio, title, paragraph, and link rise and fade in sequence, and the eight tiles fade in while rising from 200px below their resting position, staggered across the same window (values in §8A). After entering, the tiles drift gently in a slow infinite loop, moving through four offset positions (±10px) and returning to rest, each leg 2000ms with a sine in-out ease and 500ms stagger between tiles. With reduced motion, tiles are simply present, static, at full opacity.

## §5 Service tiles

Headed by a mono folio "What we do" and the statement "We combine deep technical capability with a transparent, collaborative way of working." Below, four service tiles are stacked vertically with 40px gaps. In their closed state each tile is a white rounded (15px) bar, maximum width about 440px, centred, containing only a mono uppercase service name on the left and a circular clay button with a plus sign on the right. The four fictional services are: "Outcome Delivery", "Embedded Teams", "Strategy and Technical Review", and "Assisted Delivery". Clicking a tile expands it into a wide clay-field panel (maximum width 1200px) containing a white inner card (12px radius, 30px padding on desktop, 15px on mobile) with the service name, a bold statement heading, a paragraph, and a "View Service" royal-blue link, alongside a decorative pattern placeholder panel that grows from 75px to 422px maximum width. The plus button rotates 45 degrees to become a close cross, moves slightly outside the card corner on wider screens, and inverts to navy with clay strokes on hover. Only one tile is open at a time in spirit; opening a second closes the first by reversing its timeline. Expansion and collapse run 500ms with a power1 in-out ease; the title fades in over 300ms and the body copy fades and rises 10px, starting 70ms before the title finishes (see §8A). On mobile the expanded tile stacks vertically with 10px padding. The whole tile is a button-like control with an expanded state; the cursor is a pointer when closed and default when open.

## §6 Contact call-to-action band

A navy band with a large white heading "Let's talk about what your team needs", a supporting sentence inviting the visitor to discuss goals, challenges, and skills, and a cyan pill button "Get in touch" that opens the same contact panel as the header button. The band is simple and centred or left-aligned with generous vertical padding; no imagery, no form fields inline.

## §7 Case-study accordion

Headed "Case Studies" with a "View all case studies" link at the right. Four accordion rows follow, each a bordered row containing a mono folio pairing (service name and sector, for example "Outcome Delivery · Education"), a bold project title, and a circular open/close button labelled for assistive technology. Expanding a row reveals a paragraph of fictional project description and a "Read More" link; expanding one row collapses the others. The four fictional projects: launching a digital early-years assessment product for a fictional education publisher; sustaining a national revenue service platform for a fictional public body; stabilising a business-critical legacy system for a fictional energy group; and embedded teams across a fictional trading platform. Row expansion animation duration is not recorded; implement a smooth height transition and keep it subtle. Where a row contains a statistic, its number counts up over 2000ms with an ease-out curve when it first becomes visible (threshold about 30% visible); include one such fictional statistic per row at most, for example "42 specialists embedded" — the count-up behaviour is measured, the figures are fictional.

## §8 Journal cards

Headed "Journal and News", three article cards in a row on desktop, stacking on mobile. Each card: an image placeholder box labelled with its subject, a mono folio (Culture or Expertise), a bold title, and the whole card acts as a link with a hover state lifting or tinting over 300ms ease. Fictional articles: advice for a first technology role from a fictional graduate consultant; a profile of a fictional quality engineering lead; and an insight into a fictional graduate scheme. Author names, where shown, are invented.

## §8A Motion Table

All durations in milliseconds. "Not recorded" means the behaviour exists but no measured value was captured; never present an invented number as measured.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover / focus | Nav link cyan dot | Fade and slide in from left | 300 | ease |
| Hover / focus | Pill buttons | Background and text colour swap | 300 | ease |
| Hover / focus | Text links, journal cards, map pin labels | Colour / opacity / 20px label slide | 300 | ease |
| Autoplay / interaction | Hero card carousel | Creative 3D stack change; desktop prev card translate [80, -50, -200] rotate [10, 0, 10], next [40, -25, -100] rotate [5, 0, 5]; mobile offsets halve horizontally | 300 speed, 4000 autoplay delay | not recorded |
| Scroll into view | Intro folio, title, copy, link | Rise and fade, sequenced from a 250 offset with 500 between starts | not recorded | Power2 in-out |
| Scroll into view | Eight intro shape tiles | Fade in, rise from 200px below, staggered across the text sequence | 500 | power3 in-out |
| Continuous | Intro shape tiles | Drift through (±10px, ±10px) positions and back, infinite repeat, 500 stagger | 2000 per leg | sine in-out |
| Click | Service tile expand / collapse | Width to 1200 max, clay field, inner card padding and 12px radius, pattern 75px to 422px, plus-button offset | 500 | power1 in-out |
| Click | Service tile title | Fade in, margin grows to 25px | 300 | power1 in-out |
| Click | Service tile body copy | Fade in, rise 10px, starts 70 before title ends | not recorded | power1 in-out |
| Hover / open | Tile plus button | Rotate 45 degrees when open; colour invert on hover | 300 | ease |
| Click | Case-study accordion row | Height expand / collapse, others close | not recorded | not recorded |
| Scroll into view | Statistic number | Count up from start value, about 30% visibility threshold | 2000 | ease-out (progress × (2 − progress)) |
| Click | Contact panel open / close | Panel grows from button size to form size, width then height, then content fades | 400 per stage | power3 in-out |
| Click | In-page anchor link | Smooth scroll to target, zero offset | 1200 | not recorded |
| Click | Map pin | Address card appears beside pin; map scrolls smoothly to centre pin on desktop | not recorded | not recorded |
| Click | Mobile menu toggle | Menu panel and underlay toggle | 300 | ease |

Rendered-evidence note: in the captured desktop session, 434 animation-started events were recorded, of which 271 were 300ms ease transitions (visibility, background colour, colour, opacity, border radius, rotate, scale) and 4 were zero-duration no-ops excluded from the genuine count; the remaining events were short interrupted/reversed transitions of the same 300ms family. In the captured mobile session, 400 started events were recorded, 260 of them 300ms ease transitions, 3 at 400ms (the contact panel), and 2 zero-duration no-ops excluded. No consent, loader, spinner, skeleton, or progress animation is included in these counts, and none should be built. Scripted motion (carousel, tile timelines, floating loop, count-up) is specified from measured script values above rather than from rendered transition events.

## §9 Contact panel

Activating either "Get in Touch" button opens a panel that grows from the button's own size to a form-sized card (400ms per stage, power3 in-out; on mobile it grows to viewport width minus 16px margins). The panel contains a short heading, fields for name, work email, organisation, and a message textarea, and a submit pill button. Submitting shows a fictional confirmation message in place; nothing is sent anywhere, and the form action points to a `.example` address. A close button reverses the growth animation and returns focus to the invoking button. Escape closes the panel. The panel is a labelled dialog with focus trapped while open.

## §10 Offices map

Headed by a mono folio "Where we work" and the statement "Five cities, one team." A wide map placeholder panel (labelled "Placeholder: stylised map with five office pins") carries five pins at scattered positions. Each pin is a small navy dot; on hover or focus a mono uppercase city label in cyan slides 20px into view over 300ms ease. Clicking a pin marks it active and shows an address card beside it (flipping to the other side near panel edges) with a fictional office name, street address, and city: for example "Harbourline (Northgate), 14 Lantern Quay, Northgate". The five fictional cities are Northgate, Eastvale, Brightholm, Westmere, and Port Ansel. On desktop the map scrolls smoothly to centre the chosen pin. Below 1024px the pins become inert decoration and the address cards become a swipeable slider with previous/next buttons and dot indicators synced to the active card.

## §11 Quality statement

A quiet clay-light section: heading "We're committed to quality.", one sentence stating the fictional consultancy holds recognised information-security and cyber-essentials style certifications (described generically, naming no real scheme or body), and a "Learn More" pill button. Two small badge placeholder boxes sit beside the text, labelled "Placeholder: certification badge".

## §12 Footer

A deep navy footer. Top area repeats the hero statement in white with the cyan full stop. Below, four link columns: Company (About, Services, Careers, Journal, Contact), Legal (Privacy Policy, Cookie Policy, Carbon Reduction Plan, Modern Slavery Statement, Social Value Statement — link labels only, pointing to `.example` addresses, with no banner or preference interface built), Socials (Instagram, LinkedIn as text links to `.example`), and a short contact column with `hello@harbourline.example`. Bottom row: a fictional copyright line with the current year, and a fictional company registration line using an obviously invented number. Footer links brighten to cyan on hover over 300ms ease.

## Responsive

Desktop capture at 1440×900 and mobile capture at 390×844 both rendered the full page (about 3643px and 3572px tall respectively), so both layouts are verified rather than inferred. At and above 1024px: horizontal navigation pill, hero text and card stack side by side, service tiles expand into a row with the pattern panel beside the inner card, journal cards in three columns, map pins interactive with popover cards. Below 1024px: hamburger menu with underlay, hero stacks with the carousel below the headline, expanded tiles stack vertically with reduced padding, journal cards stack, map pins inert with an address-card slider and prev/next controls, contact panel grows to near-full viewport width. Intermediate breakpoints at 40rem, 48rem, 80rem, and 96rem adjust gutters, tile shape visibility (the last intro shape appears only at the widest sizes), and type scale. Carousel 3D offsets halve on small screens as listed in §8A. Nothing may overflow horizontally at 390px; long folio labels wrap or truncate gracefully.

## What does not exist

- No cookie, consent, or privacy banner, modal, or preference centre, in any language.
- No pricing, plans, checkout, cart, or payment interface.
- No login, account area, search box, or language switcher.
- No real photography, logos, client names, certification marks, or map tiles — placeholders only.
- No blog article pages, case-study detail pages, or careers listings; cards and rows link to `.example` addresses.
- No chat widget, newsletter popup, exit-intent overlay, or autoplaying video or audio.
- No dark-mode toggle; the navy and clay fields are fixed sections, not a theme switch.

## Build

Build as a single self-contained page with semantic landmarks: header, nav, main with one section per numbered block above, and footer. Use CSS custom properties for the seven palette colours and the radius scale. Implement the carousel as a looped stack with transform-based prev/next offsets from §8A, autoplay at 4000ms that stops on first interaction and pauses on hover/focus. Implement scroll reveals with an intersection observer (or a scroll-trigger library) honouring the measured sequence offsets, and the floating tile loop as a repeating transform animation that is removed entirely under reduced motion. Service tiles use a reversible timeline or equivalent height/width transitions at 500ms power1 in-out, with the title and copy timings from §8A. Accordions use buttons with expanded state and animated height. The contact panel animates width then height from the invoking button's box at 400ms power3 in-out and traps focus. Anchor links smooth-scroll over 1200ms, disabled under reduced motion. All placeholder boxes are neutral clay or navy-tinted rectangles with a centred mono label describing the missing media. Keep JavaScript modular per section so each behaviour can be disabled independently.

## Verify

- Header metadata, title, and fictional branding are consistent; no real brand, person, place, client, or domain appears anywhere except the single source reference in the header block.
- Exactly seven hex colours appear in the built page, matching §1; no other hex value exists in styles or inline attributes.
- Every email and link uses the `.example` suffix; no real domain is referenced.
- No cookie or consent interface exists in the DOM at any viewport.
- Hero carousel loops, starts on the middle card, auto-advances at 4000ms, changes in 300ms, and stops autoplaying after interaction; keyboard operation works and the current card is announced.
- Intro shapes enter with the measured stagger, drift on the 2000ms sine loop, and are static and fully visible under reduced motion.
- Each service tile expands and collapses in 500ms, rotates its plus button 45 degrees, closes siblings, and is fully keyboard operable with correct expanded state.
- Accordions open one at a time; any statistic counts up over 2000ms once visible.
- Contact panel grows from the button in 400ms stages, traps focus, closes on Escape, and returns focus.
- Map pins show the correct fictional address card, flip near edges, and become a slider with working prev/next below 1024px.
- Layout holds at 1440×900 and 390×844 with no horizontal overflow, and all hover transitions measure 300ms ease.
