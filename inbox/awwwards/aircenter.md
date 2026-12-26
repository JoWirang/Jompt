---
title: Velora Heights — Premium Workspace Towers
sourceUrl: https://aircenter.space/
siteType: Real Estate & Architecture
author: tole
tags: real-estate, architecture, scroll-story, monochrome, sticky-sections
---

# Velora Heights — Premium Workspace Towers

## Role

You are a front-end developer building a one-page, scroll-driven landing site for Velora Heights, a fictional premium workspace development of three twisting glass towers in the invented Northmere district. Every name, place, figure and sentence in this specification is invented for the build. The page is a sales story told as a sequence of full-height chapters: a giant wordmark that shrinks into the header as you scroll, a momentum chapter, a format chapter with a sticky counter, a dark harmony chapter, a location chapter with travel-time cards and a map panel, a people chapter with a square-image carousel, a status chapter with a sticky image slider, a choose-an-office closing block, and a dark footer. A full-screen menu, a request-a-call side panel and a saved-offices side panel sit over the page.

Build exactly the chapters described, in the order described, and nothing else. All photography and film are labelled placeholder panels; never fetch, hotlink or embed real media. Links that would leave the page point to `https://velora-heights.example/` paths and are inert in this build.

## Goal

One self-contained page that feels like polished stone, glass and printed type: a strict black-and-white palette with warm greys and one slate tone, one clean humanist sans-serif used at extreme sizes, uppercase body text, hairline rules, small 5-unit corner radii, frosted translucent cards over full-bleed imagery, and long sticky scroll chapters where backgrounds drift, clip and scale while text stays pinned. Motion is slow and weighted where measured: the preloader hand-off runs 2000 ms, text and image reveals run 1000 ms with a soft ease-out and 60 ms line stagger, fades run 800 ms, colour changes run 600 ms, some opacity changes run 300 ms, and scroll-linked parallax moves backgrounds by tens of viewport-height units across a chapter. The measured timings are collected in §8A; anything marked not recorded must rest settled rather than gain an invented animation.

## Rules

- Use only the fictional brand, district, tower names, figures and copy written in this prompt. Do not substitute any real development, developer, architect, city, address, phone number or price anywhere.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills and focus rings. Intermediate tones come from opacity of those seven colours only.
- Type is described by character only. Do not name or load any proprietary font; use a generic clean humanist sans-serif stack throughout.
- Every image and film is a labelled placeholder panel in palette greys, with its intended subject written inside it. No external media, no embedded video player, no map tiles.
- Any email or link shown uses a `.example` address, for example `hello@velora-heights.example` and `https://velora-heights.example/offices`.
- No cookie banner, consent dialog, newsletter modal, chat widget or tracking prompt of any kind.
- Motion follows §8A only. Scroll-linked movement is proportional to scroll position, never a timed loop, except where §8A records a loop. Where a duration is not recorded, do not invent one.
- The page must remain fully readable with JavaScript disabled: every chapter, card and footer block visible in order, no chapter hidden behind a reveal state.
- Respect reduced-motion preferences by settling all reveals and parallax to their final states.

# Replica Specification

## §1 Palette and type

Measured palette — seven hex values, no others:

- `#000000` — ink black: headings and primary buttons on light chapters, dark chapter and footer grounds, preloader progress bar.
- `#ffffff` — paper white: light chapter grounds, headings and primary buttons on dark chapters, text over imagery.
- `#333333` — softened black: hover state of black primary buttons.
- `#606060` — dark grey: secondary text on light grounds, map marker borders.
- `#8d8d8d` — mid grey: body text colour in both themes, frosted card tint at reduced opacity.
- `#f2f2f2` — superlight grey: quiet panel fills and placeholder grounds.
- `#555663` — slate: the deep end of the gradient that closes the people-intro imagery, and nowhere else as a flat fill.

Theme pairs invert cleanly. Light chapters: white ground, black headings, mid-grey body text, hairlines at black 20% opacity, alt panels at black 5–8% opacity. Dark chapters: black ground, white headings, mid-grey body text, hairlines at white 20% opacity, alt panels at white 10% opacity. Frosted cards use a 20px backdrop blur over a translucent grey or black/white alt fill. Shadows are a soft 0 0 80px black-at-10–20% glow, never hard.

Type character: one clean humanist sans-serif with open apertures, even stroke, and tabular-friendly numerals, in three weights — regular 400 for all display headings and menu links, medium 500 for body text, buttons and labels, semibold 600 only where a label needs emphasis. No serif, no mono except none at all; numbers use the same sans.

Type scale, expressed against a 10px root so the proportions survive any implementation:

- Display (the giant wordmark and chapter titles at their largest): about 11.3rem at the widest step, stepping down through 9.9rem and 7.1rem to 5.6rem on desktop and 4.2rem on small screens; uppercase, letter-spacing −0.04em on larger screens and −0.02em on small, line-height roughly 0.91–1.07.
- Chapter heading: 4.2rem at the widest step, then 3.7rem, 2.8rem and about 2.1rem; regular weight, letter-spacing −0.02em to −0.01em, line-height about 1.07–1.14. The uppercase lead style shares this size.
- Body and buttons: 1.4rem on larger screens, 1.3rem on small; medium weight, uppercase, letter-spacing 0, line-height about 1.23–1.29. Long paragraphs are set in this same uppercase style — that is the house voice, keep it.
- Small text and button labels: 1.1rem larger, 1.0rem small; medium weight, line-height about 1.27–1.30, letter-spacing 0 to 0.01em.
- Menu links, large list: chapter-heading size (4.2rem down to 2.8rem), regular weight. Menu links, small list: small-text size.

Layout constants: a 12-column grid with 20-unit gutters on larger screens and 10-unit gutters on small; page side padding of 20 scaled units; a spacing unit that steps 50 / 40 / 30 / 20 across the widest breakpoints; header height equal to a 30-unit logo row plus twice the 20-unit layout padding. Corner radius is a consistent 5 scaled units on cards, images, counters and panels, 2–3 units on small controls, and fully round only on circular icon buttons. Buttons are 30 units tall in the small size used in the header and cards. Icons are 16 or 20 units square, drawn as simple line glyphs in current colour.

Working breakpoints: small up to 567px, mid 668–979px, desktop from 980px, scale-up at 1200px, 1440px, 1920px and 2400px. Plain width breakpoints are enough; exact aspect-ratio queries are not required.

## §2 Preloader

On first load a fixed full-viewport white layer covers the page, above everything. A 2px black progress bar runs along its top edge, growing with load progress. Centred at about half the viewport height sits the VELORA wordmark as a wide placeholder logotype panel, matching the position the giant intro wordmark will occupy, so the hand-off is seamless. The preloader holds for a minimum of 1500 ms even if loading finishes sooner, then hands off over 2000 ms with cubic-bezier(0.7, 0, 0.3, 1): the progress bar and logo layer transform and fade out while the header slides in from the top and the intro text transforms into place, all on the same 2000 ms timing in both viewports. It never reappears during the visit, never blocks scrolling after it lifts, and is absent entirely when JavaScript is disabled or reduced motion is preferred. No percentage counter, no spinner text, no slogan under the logo.

## §3 Fixed header

A fixed header sits above the chapters, transparent at rest, its theme flipping between light and dark text as chapters pass beneath it. Its content row is padded 20 units top and bottom, inside the 20-unit page side padding.

Left group, desktop: a square secondary button with a menu glyph, and beside it a square secondary button with a heart glyph and a tiny saved-count label that reads “0” at rest. On small screens only the menu button shows at the left. Centre-left, offset by two grid columns and two gutters on desktop and flush left on small screens: the wordmark link, a 71×30-unit placeholder logotype, coloured to the current theme. Right: a primary pill button labelled “Choose an office”. Primary buttons are black with white text on light chapters and white with black text on dark chapters; secondary buttons are translucent alt fills (black 8% on light, white 10% on dark) with heading-coloured glyphs.

Hover on a primary button shifts its fill to softened black `#333333` (or the white equivalent at reduced opacity on dark chapters) over 600 ms: colour eases with cubic-bezier(0.25, 0.74, 0.22, 0.99), while the button's background layer and icon transform ease with cubic-bezier(0.29, 0.73, 0.45, 1). The header itself enters with the preloader hand-off, transforming in over 2000 ms with cubic-bezier(0.7, 0, 0.3, 1). The header background, shadow and opacity transition together when the theme flips; the exact duration of that flip is not recorded, so keep it tied to the 600 ms colour timing and do not add a separate slide. The header never hides on scroll down and never shrinks.

## §4 Intro — the giant wordmark

The first chapter is a full-height white section with a sticky layer. Across the full content width, starting at the left layout padding and vertically centred at 50svh on desktop (about 42svh on small screens), sits the wordmark VELORA set at display size — individual letterforms as one wide logotype placeholder panel, black on white. The chapter's scroll track is 200svh tall. As the visitor scrolls through it, the wordmark travels up and left while shrinking toward the header logo position, ending at roughly a third of its starting scale (the measured end scale is 50/140 of the start), aligned where the header wordmark sits; the header wordmark takes over from there. This is scroll-linked parallax, proportional to scroll, with an ease-out character — no timed duration.

Below the wordmark, still in the first viewport, a subtitle block: “The architecture” / “of quiet ambition” in chapter-heading size, then a right-aligned small block reading “Grade A” / “premium workspace” / “towers”. A visually hidden top heading names the project for assistive technology: “Velora Heights — a premium Grade A workspace development in Northmere”. At the bottom-right corner of the viewport a small next-chapter affordance sits above the layout padding. On small screens a full-bleed placeholder image of the towers fills the background behind the wordmark instead of the plain white ground. The intro text block fades and drifts with scroll as the wordmark shrinks; its exact travel distance is not recorded.

## §5 Momentum chapter

A white chapter. First, a full-width placeholder image of the towers from below, its inner image drifting vertically by about ±16.7% across the chapter as it scrolls through (scroll-linked parallax). Under it, a centred chapter heading on two lines: “The momentum” / “to rise higher”. Then a sticky card chapter: two tall placeholder images of tower facades stacked in a sticky frame on one side, each drifting about −8.3% to −16.7% vertically at different rates, and a text column on the other side (half the grid on desktop, full width stacked on small screens) carrying three short uppercase paragraphs and a link:

“Velora Heights is a new generation of workspace that brings a calmer level of premium quality and style to Grade A business real estate.”

“Efficient layouts and generous infrastructure, panoramic glazing and long views, quiet lobbies, and forward-looking facades set a new benchmark for the working environment.”

“At this level, Velora Heights has no neighbours.”

Link: “About the project”, pointing to `https://velora-heights.example/about`. The text reveals line by line on entry (see §8A). No statistics row, no logos, no testimonial in this chapter.

## §6 Format chapter

A white chapter opening with a wide rounded-corner placeholder image (5-unit radius, full content width on desktop, inset by the layout padding on small screens) whose wrapper scales up from an eight-column width to the full content width as it enters, transform-origin at the top centre, then settles; the image inside carries a negative bottom margin on desktop so the next layer overlaps it.

Then a sticky sequence two items long: the chapter track is at least three viewport heights (two items plus one), with a full-bleed background placeholder image pinned behind, drifting down as the next chapter approaches. Two text items crossfade in the pinned frame, each anchored to the bottom of the viewport:

Item one — heading on three lines: “A new” / “premium” / “format”. Body: “Velora Heights is not only a new generation of workspace but also a strong architectural statement by Studio Maren. Three towers ranging from 12 to 32 floors reflect the dynamic character of office life through their expressive forms.”

Item two — body only, continuing the thought: “The smooth rotation of the facades around a central axis adds movement and energy to the overall silhouette. The rotational effect creates a distinctive architectural rhythm.”

A counter reads “1 / 2” then “2 / 2” as the items change, shown as a square frosted counter panel with a thin progress bar inset 10px from its edges; on hover-capable devices the counter follows the cursor over the chapter as a circular-ish cursor badge, and on touch devices it sits pinned in the chapter's nav layer. A soft tint gradient darkens one side of the background so the white text stays legible. The item change is scroll-driven; the crossfade duration is not recorded, so tie it to scroll position rather than a timer.

## §7 Harmony chapter

A dark chapter: black ground, white text. A full-bleed placeholder image of curved glass fills at least one viewport height, pinned in a grid stack while the chapter scrolls over it, its background drifting from −40svh to +40svh across the chapter (scroll-linked). At the bottom of the stack sits a frosted card — mid-grey at 70% opacity with a 20px backdrop blur, 5-unit radius, layout padding inside — containing a wide placeholder image of the facade detail (bleeding past the card's side padding on small screens), the heading “An intelligent harmony of curved glass and radiant metal”, and a link “About the project” to `https://velora-heights.example/about`. On small screens the chapter overlaps the following chapter by one viewport height with the layers sticky, so the card appears to hand over to the next section. No other copy in this chapter; the image and the one sentence carry it.

## §8 Location chapter

A white chapter. The heading is a typographic stack: “At the center” in display-adjacent chapter size, with “At the heart of business” set smaller beside it on desktop (hidden on small screens), then “of life” continuing the large line, and a repeated small line “At the heart of business” under it. Two uppercase paragraphs follow in a column offset to the right half of the grid:

“The premium Velora Heights development is designed to become a symbol of Northmere — a large-scale quarter spanning one of the district's primary business areas.”

“Through renewal — the transformation of underused urban land into a vibrant district of the future that concentrates the district's business energy, with Velora Heights at its centre.”

A “Location” link points to `https://velora-heights.example/location`. Then a row of four frosted travel-time cards, each with an aspect ratio near 0.81, 20px backdrop blur, alt-fill background, 5-unit radius and layout padding; the figure sits at the top in display size and the destination is right-aligned at the bottom in chapter-heading size:

- “1 min walk” — “Market Hall”
- “3 min walk” — “Northmere Station”
- “7 min drive” — “Old Town”
- “11 min drive” — “Ring Road”

On small screens the cards become a horizontally scrollable row, each card about nine grid columns wide. Under the cards, a paragraph: “The prime location ensures a healthy work–life balance for employees and top management working at Velora Heights. The development of the quarter allows them to enjoy the best Northmere has to offer without leaving their preferred district.” Then a sticky map chapter: a tall placeholder map panel (labelled “[MAP PLACEHOLDER — Northmere quarter, towers marked]”, greys only, three tower markers) that pins while scrolling, with a button “Interactive map” linking to `https://velora-heights.example/location#map`. The map panel itself is inert — no tiles, no zoom controls, no pins beyond the three drawn markers.

## §9 People chapter

Opens with a full-bleed placeholder image of people crossing the courtyard, at least one viewport height on desktop, closing with a gradient from transparent slate to solid `#555663` at its foot, and a small eyebrow repeated twice, “Workspace towers” / “Workspace towers”, above the heading. The heading stacks “Designed with” / “people in mind” in display-adjacent size, white over the image. Body copy in the white section that follows:

“Velora Heights celebrates freedom and self-sufficiency. The architects chose not to connect the towers with a shared podium level, creating sheltered open courtyards instead.”

“Employees can hold informal meetings on cafe terraces or relax outdoors during lunch breaks, while employers gain an additional tool to improve team productivity.”

Then a carousel of five square placeholder images (1:1, labelled as courtyard, terrace, lobby, cafe and garden scenes) on a white ground, the track about 32.9vw tall on desktop, with a wide decorative placeholder shape drifting behind it at about 59vw wide, vertically centred. On desktop the carousel is a drag/scroll strip; on touch devices, previous/next touch targets sit at the vertical centre, spaced to the edges. The carousel's advance timing and easing are not recorded — it moves only under the visitor's hand, with no autoplay. The five images reveal with the measured image reveal on entry.

## §10 Status chapter

A white chapter. Centred heading, max-width about 24em: “A tangible sense” / “of status” on desktop, one line “A tangible sense of status” on small screens. Two paragraphs:

“The facades of Velora Heights resemble frozen waves. Studio Maren continues this elemental metaphor in the lobby design.”

Then a sticky image slider, two items, counter “1 / 2” to “2 / 2” in the same frosted counter style as §6: a large placeholder image of the lobby occupies about eight grid columns, and a frosted card (alt-dark fill, 20px blur, layout padding, height matching the slider frame on desktop and about 240 units on small screens) carries the text, with a two-segment progress bar at its top:

Slide one: “Glass wave forms on the ceilings make the interior a continuation of the architecture. Ceilings up to eight metres high, supported by inclined columns, give the lobby a sense of lightness and monumentality.”

Slide two: “Wood wall panels, quiet media screens, natural stone floors, and premium upholstery communicate the status of Velora Heights' resident companies even before visitors reach the office spaces.”

Each slide ends with a “Learn more” link to `https://velora-heights.example/about`. Behind the slider, a full-width background placeholder image drifts vertically as the chapter scrolls. The slider advances with scroll through its sticky track; images drift about −16.7% to 0 across their turn. No autoplay, no arrows on desktop.

## §11 Choose-an-office closing block and footer

Directly under the status slider, a closing block on the same ground: the words “Choose” / “an office” in display size, split around two link cards — “By parameters” linking to `https://velora-heights.example/offices`, and “On the master plan” linking to `https://velora-heights.example/visual-search` — with the phrase completing as “an office” after the cards, then a primary button “Choose an office”. The exact card geometry is a simple two-card row; keep it typographic, no imagery.

Footer: dark chapter, black ground, white text. A breadcrumb row at the top inside the layout padding, separated by a hairline at white 20% opacity. A large placeholder wordmark, then a row with “© 2026 Velora Heights” at the left and “Site by Studio Maren” at the right, linking to `https://velora-heights.example/credits`. A legal paragraph in small uppercase grey text: “Any information provided on this website is for informational purposes only and under no circumstances constitutes a public offer. The finished properties may differ from the visualisations presented. All materials presented are for guidance only and are subject to change.” Footer navigation is a vertical list with 10-unit gaps: About the project, Location, Project management, Investment, Construction progress, News and offers, About the developer — all pointing to matching `https://velora-heights.example/` paths. Generous top spacing: the wordmark sits about eleven spacing units below the breadcrumb row on desktop, nine on small screens.

## §12 Menu and side panels

Menu: a full-screen overlay under the header, light theme, with a full-bleed placeholder background image. Two link lists: a large list at chapter-heading size — About the project, Location, Project management, Investment, Construction progress, News and offers, About the developer — and, beside or below it, two action cards: “Choose an office” and “Choose a parking spot”, each a frosted card with a square secondary button bearing a plus glyph that rotates on hover. The menu button in the header toggles to a close glyph while the menu is open. Opening and closing transitions are not recorded; use the measured 800 ms fade family and no slide, or settle instantly under reduced motion. Links point to `https://velora-heights.example/` paths and are inert.

Request-a-call panel: a side sheet, light theme, over a placeholder background image, titled “Request a call”, with two floating-label fields — “Your name” and “Phone number” — a consent line “By clicking the “Call me back” button, you agree to the processing of your personal data” with the words “agree” and “personal data” as inert `.example` links, and a primary button “Call me back”. Submitting shows, in place, “Thank you! We've received your request and will contact you shortly” and sends nothing anywhere. Field focus rings use the mid-grey at 2px. Validation messages appear in small text under the fields; the exact error colour is outside the seven-colour palette, so use black text with a mid-grey underline instead of a red.

Saved-offices panel: a side sheet titled “Saved offices”, with buttons “Send by email” and “Save favourites”, an empty state reading “Your selected offices will appear here”, and a primary button “Choose an office”. The email sub-panel has one floating-label field “Your email”, the same consent line with a “Send” button, and a success state “Thank you! The layouts have been sent by email.” Nothing is stored or sent; the header count stays at “0”.


## §8A Motion Table

Timings below come from rendered capture in both viewports first, then measured stylesheet values, then measured script literals. Scroll-linked rows have no duration; they are proportional to scroll position. Anything not listed is not recorded and must rest settled.

| # | Element / trigger | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| 1 | Preloader minimum hold | Logo layer holds, then lifts | 1500 ms minimum | not recorded | script literal |
| 2 | Preloader exit, both viewports | Progress bar transforms out; logo layer fades out | 2000 ms | cubic-bezier(0.7, 0, 0.3, 1) | rendered capture, desktop and mobile |
| 2b | Header entrance + intro text, with preloader exit | Header transforms in from top; intro text transforms into place | 2000 ms | cubic-bezier(0.7, 0, 0.3, 1) | rendered capture, desktop and mobile |
| 3 | Intro wordmark, scroll 0–200svh | Travels up-left, shrinks to 50/140 scale into header position | scroll-linked | ease-out character | script parallax pattern |
| 4 | Intro subtitle/text, scroll | Fades and drifts as wordmark shrinks | scroll-linked | not recorded | script parallax pattern |
| 5 | Chapter text reveal, on entry | Lines rise from blur(10px) and opacity 0 to sharp and opaque, 60 ms stagger per line | 1000 ms | cubic-bezier(0.25, 0.74, 0.22, 0.99) | script literal |
| 6 | Image reveal, on entry | Opacity 0 to 1 with blur(20px) to blur(0) | 1000 ms | cubic-bezier(0.25, 0.74, 0.22, 0.99) | script literal |
| 7 | Fullscreen image reveal | Same blur-and-fade family as row 6 | 1000 ms | cubic-bezier(0.25, 0.74, 0.22, 0.99) | script literal |
| 8 | Generic fade in | Opacity 0 to 1 | 800 ms | cubic-bezier(0.25, 0.74, 0.22, 0.99) | script literal |
| 9 | Generic fade out | Opacity 1 to 0 | 800 ms | cubic-bezier(0.47, 0.04, 0.5, -0.06) | script literal |
| 10 | Text reveal out (chapter exit) | Lines blur to 10px and fade, 60 ms stagger | 1000 ms | cubic-bezier(0.25, 0.74, 0.22, 0.99) | script literal |
| 11 | Clip reveal | Polygon clip opens from a horizontal slit to full frame | 1000 ms | cubic-bezier(0.25, 0.74, 0.22, 0.99) | script literal |
| 12 | Button/link hover | Colour change; background layer and icon transform | 600 ms | colour cubic-bezier(0.25, 0.74, 0.22, 0.99); transform/background cubic-bezier(0.29, 0.73, 0.45, 1) | rendered capture (desktop hover) + stylesheet |
| 13 | Image filter/opacity settle | Filter and opacity ease to rest | 1000 ms | cubic-bezier(0.25, 0.74, 0.22, 0.99) | stylesheet |
| 14 | Counter / nav opacity | Opacity change | 300 ms | cubic-bezier(0.7, 0, 0.3, 1) | stylesheet |
| 15 | Transform settle (cards, badges) | Transform to rest position | 2000 ms | cubic-bezier(0.7, 0, 0.3, 1) | stylesheet |
| 16 | Momentum intro image, scroll | Inner image translateY −16.7% to +16.7% | scroll-linked | linear to scroll | script parallax pattern |
| 17 | Momentum card images, scroll | translateY −8.3% to 0 to −16.7% across sticky turn | scroll-linked | section easing | script parallax pattern |
| 18 | Format image wrapper, scroll | Scale from eight-column width to full width, origin top centre | scroll-linked | ease-in-out character | script parallax pattern |
| 19 | Format background, scroll | Drifts down under next chapter, up to −30svh offset family | scroll-linked | section easing | script parallax pattern |
| 20 | Harmony background, scroll | translateY −40svh to +40svh | scroll-linked | linear to scroll | script parallax pattern |
| 21 | Status slider images, scroll | translateY −16.7% to 0 across each slide's turn | scroll-linked | section easing | script parallax pattern |
| 22 | Status background, scroll | translateY −14svh to −7svh to 0svh | scroll-linked | section easing | script parallax pattern |
| 23 | Section-to-sticky hand-off | Chapter layer translateY −50svh to 0 entering its sticky frame | scroll-linked | section easing | script parallax pattern |
| 24 | Menu open/close | Overlay appears/disappears | not recorded | not recorded | live, unobserved timing |
| 25 | Side panel open/close | Sheet appears/disappears | not recorded | not recorded | live, unobserved timing |
| 26 | People carousel advance | Strip moves under hand only, no autoplay | not recorded | not recorded | live, unobserved timing |
| 27 | Header theme flip | Background, shadow, opacity transition together | not recorded | not recorded | stylesheet properties only |
| 28 | Loading spinner | Rotation, translate(-50%,-50%) rotate 0 to 1 turn, infinite | 1500 ms | linear | rendered capture (desktop) + stylesheet keyframes |

Rendered capture recorded 42 animation events on desktop (1440×900) and 14 on mobile (390×844), with no errors in either viewport. The capture confirms the 2000 ms preloader/header/intro hand-off in both viewports, the 600 ms button hover family on desktop, and the 1500 ms linear spinner on desktop. It did not traverse the full scroll chapters, so the scroll-linked rows and the 1000 ms reveal rows rest on the measured stylesheet and script values cited in the table, not on rendered observation; treat their timing as measured from code and their scroll behaviour as specified, and do not upgrade them to observed. Third-party embedded-player placeholder fades seen in capture are excluded and must not be built.

Fast/normal duration steps of 200 ms and 400 ms and a block step of 1400 ms exist in the measured duration scale alongside the 800 ms and 1000 ms values used above; where a small control needs a settle time and no row covers it, use the 400 ms normal step with cubic-bezier(0.55, 0, 0.1, 1) and treat it as the scale's own value, not an invention. Do not add hover lifts, magnetic buttons, marquees, counters that count up, or scroll-jacking: the page scrolls natively, chapters pin with sticky positioning, and that is the whole motion system.

## Responsive

Desktop (980px and up): 12-column grid, 20-unit gutters, chapters as described — momentum text beside its sticky images, location copy in the right half, status image at eight columns with its frosted card beside it, people carousel a wide strip, header with both square buttons at the left and the wordmark offset two columns. Display type at 5.6rem and up, chapter headings at 2.8rem and up, body 1.4rem.

Mid band (roughly 668–979px): keep the desktop compositions but let the type steps fall to their smaller values; the location cards may wrap two by two; the status card narrows before it stacks. Nothing changes order.

Small screens (up to about 567px, and portrait phones generally): single column, 10-unit gutters, layout padding still 20 units. Header shows menu button left, wordmark flush left, primary button right; the saved-count button is hidden. The intro wordmark sits at about 42svh over a full-bleed tower placeholder. Momentum images stack above their text. The format image is inset by the layout padding. The harmony chapter overlaps the next chapter by one viewport height. Location cards become a horizontal scroll row of near-full-width cards. The people carousel shows one square image at a time with edge touch targets. The status slider stacks image above its 240-unit frosted card, heading on one line. The choose-an-office block stacks its two cards. Footer wordmark spacing tightens. Body text 1.3rem, display type 4.2rem, chapter headings about 2.1rem. Every chapter remains reachable by ordinary vertical scrolling; no horizontal page scroll anywhere except inside the location-card row and the people carousel.

Very wide screens (1440px, 1920px, 2400px steps): the spacing unit and type scale step up (spacing 30, then 40, then 50 units; display type 7.1rem, 9.9rem, 11.3rem) while the 20-unit layout padding and 5-unit radius hold, so the page grows airier rather than denser. Content never exceeds the viewport width; full-bleed imagery stays full-bleed.

## What does not exist

No cookie or consent banner. No newsletter signup, chat widget, or pop-up offer. No prices, floor plans with areas, availability table, or mortgage calculator on this page — choosing an office is a link, not a built catalogue. No real map, no embedded video player, no social feed, no testimonials, no press logos, no awards row, no statistics counters, no team portraits, no blog or news list on the page itself. No language switcher in the header. No dark-mode toggle; chapter themes are fixed by the design. No search field. No breadcrumbs except the footer's quiet row. No back-to-top button. Nothing autoplays with sound; placeholder film panels are silent stills with labels.

## Build

Build one self-contained page: semantic landmarks (header, main with one section per chapter in the order §4–§11, footer), the menu and two side panels as dialog elements or equivalent labelled overlays, and the preloader as a removable overlay. Use sticky positioning for the pinned chapter layers and scroll-linked transforms driven by scroll position for the parallax rows in §8A; use intersection observation for the entry reveals. Keep all copy exactly as written in this prompt, uppercase body styling applied by CSS rather than typed capitals. Placeholder panels are divs in palette greys with centred labels naming the intended subject and aspect ratio, for example “[IMAGE PLACEHOLDER — tower facades from below, 3:2]”. Buttons and links are real buttons and anchors; panels trap focus while open and close on Escape; the menu button exposes its expanded state. No external requests of any kind: no webfonts, no images, no scripts, no analytics. The page works from a single file with scripting disabled, showing every chapter settled.

## Verify

Check, in order: the preloader holds at least 1500 ms, hands off over 2000 ms with the header and intro text, and never returns; scrolling the first 200svh shrinks the wordmark into the header position without a jump; the header theme flips legibly over every dark chapter and the primary button stays readable; each chapter appears in the §4–§11 order with its exact heading and copy; format and status counters read “1 / 2” then “2 / 2” at the right scroll positions; location cards show 1, 3, 7 and 11 minutes with their destinations; text reveals run 1000 ms with 60 ms line stagger and image reveals blur from 20px over 1000 ms; hover colour changes take 600 ms; the menu, request-a-call and saved-offices panels open, trap focus, close on Escape, and their forms show the success states without sending anything; at a 390px-wide viewport nothing scrolls horizontally except the card row and carousel; with scripting disabled every chapter is visible settled; with reduced motion, reveals and parallax rest at final states; and a search of the built file finds only the seven §1 hex values, only `.example` addresses, and no real brand, place or person names.
