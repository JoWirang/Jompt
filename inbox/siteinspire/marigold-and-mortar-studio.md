---
title: Marigold and Mortar Studio
sourceUrl: https://www.weblounge.be/
siteType: Agency & Studio
author: tole
tags: agency, portfolio, hospitality, carousel, editorial
---

# Marigold and Mortar Studio

## Role

You are a senior front-end designer and developer building a single-page marketing site for a fictional graphic and digital design studio. You care about warm editorial composition, generous whitespace, confident serif display type paired with a quiet humanist sans, and motion that feels deliberate rather than decorative. You build with semantic HTML, modern CSS, and a small amount of vanilla JavaScript. No frameworks are required; a lightweight grid you write yourself is enough, and every image on the page is a labelled placeholder box rather than a real photograph.

## Goal

Build the homepage for Marigold and Mortar, a fictional design studio in the invented harbour town of Pellwick that designs websites, logos, and printed matter, mostly for hotels, restaurants, wine bars, and small luxury venues. The page must, in order: open with a full-viewport photographic carousel behind a fixed header and a large serif headline; introduce the studio with a short manifesto section; show a portfolio grid of ten hospitality projects with hover-revealed overlays; present four studio principles in a centred row; play a testimonial carousel of four client quotes; close with an about-and-facts section and a strong quote-request call to action above a simple footer. The whole page should feel like a printed brochure that happens to move: cream and white surfaces, near-black ink, and one saturated saffron-yellow accent used sparingly for buttons, rules, and small highlights.

## Rules

- Everything is fictional: the studio name, town, people, clients, projects, quotes, phone number, and email address are invented. Never use a real brand, place, person, or publication name anywhere on the page.
- The only email address allowed is hello@marigoldandmortar.example and the only links are in-page anchors or that address. Never link to a real external site.
- Use only the seven measured colours listed in §1. Do not introduce additional hex values, gradients between unlisted colours, or coloured shadows.
- Describe type by character only. Do not name or load any proprietary typeface; use system serif and sans stacks that match the character notes in §1.
- Every photograph is a labelled placeholder box: a flat warm-stone or pale-grey rectangle with a small centred caption such as "Placeholder — hotel lobby at dusk". Never hotlink, generate, or embed real imagery.
- Do not build any cookie banner, consent dialog, privacy notice bar, newsletter pop-up, chat widget, or age gate. None of these exist in this design.
- Motion timings come only from the motion table in §8A. Where the table says "not recorded", do not invent a duration; either omit that animation or use an instant state change.
- Respect prefers-reduced-motion: disable the carousel autoplay, the scroll-cue loop, and all reveal transitions for users who request reduced motion.
- The page must work with JavaScript disabled: all copy, project titles, and quotes remain readable, carousels degrade to a stacked list, and no content is hidden behind a script-only reveal.
- Keep the layout honest at small widths: single column, tappable targets of at least 44px, and no horizontal scrolling at 390px.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as written:

- Saffron accent #efc337 — primary buttons, thin rules under headings, the scroll cue, small category labels on dark overlays, focus rings.
- Ink #1d1d1d — body text, headings on light surfaces, footer background.
- Charcoal #313335 — dark button fill, secondary headings, overlay scrims at reduced opacity.
- White #ffffff — page background, text on dark surfaces, card surfaces.
- Pale grey #f2f2f2 — alternating section background, form field fill, placeholder boxes in light sections.
- Mid grey #6c6c6c — captions, metadata, muted navigation text, placeholder captions.
- Warm stone #ada99d — placeholder boxes in photographic areas, hairline borders, testimonial quotation marks.

No other hex values may appear. Tints are achieved with opacity of these colours over white or ink, never with new colour values.

Type character: display headings use a high-contrast transitional serif with bracketed serifs and a slightly condensed feel, set large with tight leading (around 1.05) and normal letter-spacing; italic serif is used for one emphasised word inside the hero headline and for testimonial quotes. Body and interface text use a warm humanist sans with open apertures, light-to-regular weight for paragraphs (around 19px on desktop, 1.6 line-height), and medium weight for navigation. Eyebrow labels and category tags are the sans in uppercase, small (12–14px), with wide letter-spacing around 0.18em. Buttons are sans, medium weight, sentence case, never uppercase. Numbers in the facts section use the serif at display size.

## §2 Fixed header and navigation

A fixed header sits over the hero, transparent at the top of the page. On the left, a compact wordmark: "Marigold" in serif with a small saffron square dot, and "& Mortar" in sans beneath or beside it, kept to two lines maximum. On the right, a horizontal navigation with four text links — Websites, Logos, About, Contact — followed by a saffron pill button labelled "Request a quote". A small language label "EN" sits at the far right in muted grey; it is decorative and does not open a menu. Navigation links carry an animated underline that grows from the left on hover (see §8A). Once the visitor scrolls past the hero, the header gains a white background and a hairline warm-stone bottom border; the transition of that background is part of the motion table. On mobile the navigation collapses behind a simple two-line menu toggle at the top right; opening it reveals a full-height ink-coloured panel with the same four links stacked large in serif, the quote button, and the studio email at the bottom. The toggle is a real button with an aria-expanded state, and the panel closes on Escape.

## §3 Hero carousel

The hero fills the viewport height (100svh, minimum 560px). Behind everything, a crossfading carousel of four full-bleed placeholder slides, each a warm-stone box labelled with the scene it stands for: "Placeholder — boutique hotel terrace at golden hour", "Placeholder — restaurant dining room, candlelight", "Placeholder — wine bar counter and shelves", "Placeholder — seaside guesthouse facade". A charcoal scrim at roughly 45% opacity darkens the slides so white text stays legible. Centred-left content, inset from the left edge by about 8vw on desktop: a small uppercase eyebrow "Design studio — Pellwick", then the headline in large serif across two or three lines: "Websites and logos are our *passion*", with the final word in italic serif and a saffron full stop. Beneath it, one short paragraph in white sans, maximum 46 characters per line: "Ready for a website and logo that truly fit your business? We design it and build it, end to end." Two buttons follow: a saffron pill "Request a quote" and a transparent pill with a white border "See our work", which scrolls to the portfolio. At the bottom centre, a small mouse-shaped scroll cue: a thin white rounded outline with a dot that drifts downward in a slow loop, captioned "Scroll" in tiny uppercase. Carousel controls are minimal: previous and next arrows as thin circular outline buttons at the left and right edges, vertically centred, plus a row of four small dash indicators above the scroll cue. Autoplay advances every five seconds, pauses on hover or focus within the hero, and stops entirely under reduced motion. Slide changes crossfade the incoming placeholder while the outgoing one fades out; on mobile the same change reads as a horizontal slide instead (see §8A for both timings).

## §4 Manifesto introduction

Directly under the hero, a white section with generous vertical padding (around 120px desktop, 72px mobile). A centred column, maximum width about 760px: an uppercase eyebrow "Since 2004", then a two-line serif heading "A site does matter" with "matter" in italic. Two short paragraphs follow in light sans, centred: the first explains that the studio makes stylish, easy-to-use websites for hospitality businesses that want to shine online; the second notes that logo design and printed matter sit alongside the digital work, so a client can refresh everything at once or start with a single piece. A centred saffron text link with a small arrow, "Request a free quote", closes the section. The heading, paragraphs, and link reveal on scroll as one group, rising gently while fading in (timing in §8A). No image belongs in this section; the whitespace is the point.

## §5 Portfolio grid

A pale-grey section headed by a left-aligned eyebrow "Selected work" and serif heading "Recent projects", with a right-aligned muted link "View the full portfolio". Below, a grid of ten project cards: two columns on desktop with a wide gutter, one column on mobile. Each card is a 4:3 placeholder box in warm stone or pale grey, labelled with its scene, and carries a permanent caption block beneath or overlaid at the bottom: the project name in serif, a one-line description in muted sans, and an uppercase category tag such as "Hotel — Website & branding". The ten fictional projects are: The Saltmarsh Hotel (seaside hotel, website and booking flow), Brasserie Fenwick (restaurant of the year, identity and menus), Casa Loma Verde (hillside villas, logo and site), The Ostler's Arms (inn and wine bar, branding), Maison Brume (boutique hotel, photography direction), Taverna Solenne (Mediterranean restaurant, one-page site), The Glasshouse Rooms (guesthouse, identity), Bar Meridian (cocktail bar, menus and site), Ferme Aubeline (farmhouse venue, wedding pages), and Hotel Strandloper (beach hotel, full rebrand). On hover or keyboard focus, each card's placeholder scales very slightly inside its frame while a charcoal overlay fades in carrying two text links, "View project" and "View portfolio", in white with saffron underlines. The overlay content rises a few pixels as it appears. Cards reveal in a gentle stagger as they enter the viewport. The overlay must also be reachable by touch: first tap shows the overlay, second tap follows the link, and the caption text is never hidden from assistive technology.

## §6 Studio principles row

A white section with a centred eyebrow "Why us" and no large heading. Four equal columns on desktop, two-by-two on tablet, stacked on mobile. Each column is centred: a thin circular outline in warm stone containing a simple line icon drawn with inline SVG (a calendar page, a pencil, a layered stack, a speech bubble), a serif subheading, and two lines of muted sans. The four principles are: "Websites & logos since 2004" — two decades of hospitality clients who keep coming back; "Creative appetite" — a small team that still gets excited about a blank page; "Full-service studio" — strategy, design, build, print, and aftercare under one roof; "Having a site made?" — honest advice first, a quote second, no obligation either way. One of the four circles is filled saffron with an ink icon to break the rhythm; the others stay outlined. Columns reveal on scroll with the same rise-and-fade as the manifesto, slightly staggered left to right. The circular icons draw their stroke when the section first appears, the ring completing over about a second after a short delay (see §8A).

## §7 Testimonial carousel

An ink-coloured section with white text. Centred eyebrow in saffron, "Why our clients love us", and a serif heading across two lines: "And why they keep coming back", with "coming back" in italic. Below, a single-quote carousel showing one testimonial at a time, maximum width about 820px, centred. Each slide: a large warm-stone quotation mark in serif, the quote in italic serif at around 24–28px, then the client's name in medium sans, their business beneath in muted grey, and their town in smaller uppercase. The four fictional quotes praise, in turn: a hotelier who stopped searching after finding a designer who translates ideas creatively with an eye for detail; a restaurateur whose guests compliment the webshop and newsletter every month; a guesthouse owner whose site lets visitors daydream before they arrive; and a brasserie couple who felt understood from the first phone call and praise the clear pricing. Previous and next circular outline arrows sit at the sides on desktop and below the quote on mobile; dash indicators show position. The carousel autoplays on the same five-second rhythm as the hero, pauses on hover and focus, and crossfades between quotes. Quote text must never be truncated; allow the section height to grow for the longest quote so the page does not jump.

## §8 About, facts, and call to action

A white section split into two columns on desktop: left, a tall placeholder box labelled "Placeholder — studio interior, drawing table and samples"; right, an eyebrow "The studio", a serif heading "Where the magic happens", and three short paragraphs covering the studio's speciality in stylish, easy-to-update websites that score well in search, its personal approach and long-term partnerships, and its range across websites, webshops, graphic design, logos, development, printed matter, newsletters, and social campaigns. Under the paragraphs, a row of three facts in large serif numerals with muted labels: "20+ years", "340 projects", "96% returning clients". A final centred call-to-action block on pale grey follows: serif heading "Let's build your success together", one line inviting a no-obligation conversation, a large saffron pill button "Request a quote", and beneath it the plain-text contact line "hello@marigoldandmortar.example · +00 000 000 000". The footer is ink with white text: wordmark left, the four navigation links centre, three social text links right (Instagram, Facebook, Pinterest as words, not icon fonts), and a bottom hairline row with a fictional copyright line and "Pellwick" as the town. Social links are inert anchors to the top of the page with aria-labels naming the network.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing / delay |
|---|---|---|---|---|
| Page load | Scroll-cue dot in hero | Dot drifts down about 6px and returns, looping indefinitely | 1200ms per cycle | Per-keyframe cubic-bezier(0.15, 0.41, 0.69, 0.94) |
| Autoplay / arrows | Hero carousel slides, desktop | Crossfade: incoming slide opacity 0→1, outgoing 1→0 | 600ms | ease |
| Autoplay / arrows | Hero and testimonial carousel slides, mobile | Horizontal slide: incoming translateX(100%)→0, outgoing 0→-100% | 1200ms | ease |
| Autoplay timer | Both carousels | Advance to next slide, pause on hover/focus | 5000ms interval | — |
| Scroll into view | Manifesto, principles, about blocks | Rise about 100px while fading opacity 0→1 | 1200ms | ease |
| Scroll into view | Principle icon rings and arrows | Stroke draws via stroke-dashoffset | 1000ms | ease, 1000ms delay |
| Hover / focus | Portfolio card overlay | Overlay opacity 0→1 | 350ms | ease |
| Hover / focus | Portfolio card caption block | Rises into place, opacity and transform together | 350ms | ease |
| Hover / focus | Portfolio card placeholder | Background layer fades/scales subtly | 350ms | ease |
| Hover | Navigation link underline | Underline grows; link colour shifts | 300ms | ease-in-out |
| Hover | Buttons | Fill sweeps upward, label colour inverts, visibility flips | 300ms | ease-in-out |
| Hover | Social text links | Colour, weight, and line-height settle | 500ms | ease-in-out |
| Scroll past hero | Fixed header | Background fades to white, transform settles | 500ms | linear |
| Hover | Logo wordmark | Colour transition | 300ms | ease-in-out |
| Menu toggle | Mobile menu panel | Open/close animation | not recorded | not recorded |
| Page load | Whole-page fade-in | Body opacity rises from 0 | not recorded | not recorded |

Stagger between sibling reveals, parallax on hero imagery, and any marquee or ticker motion were not observed; do not add them. The 1200ms scroll reveal is slow by design — keep it, but ensure content is visible if scripting fails.

## Responsive

Breakpoints follow a conventional ladder measured in the stylesheet: 576px, 768px, 992px, and 1200px. Above 992px the portfolio is two columns, principles are four across, and the about section splits into two columns. Between 768px and 992px principles become two-by-two and the about columns stack with the placeholder first. Below 768px everything is a single column, the header shows only wordmark and menu toggle, hero text aligns left with smaller serif (around 40px), carousel arrows move below the content, and the testimonial quote drops to about 20px. Both a 1440×900 desktop viewport and a 390×844 mobile viewport were verified in capture; intermediate widths follow the breakpoint rules above but were not individually rendered, so treat tablet behaviour as specified rather than observed. The hero must use small-viewport-height units so mobile browser chrome does not crop the scroll cue, and no section may cause horizontal overflow at any width.

## What does not exist

There is no pricing table, no services price list, no blog or news section, no team-member grid with portraits, no client logo wall, no search box, no booking engine, no webshop or cart, no map embed, no video background, no chat widget, no newsletter signup form, and no cookie or consent banner of any kind. The quote request is a button and an email address, not a multi-step form. The language label does not switch languages. Do not add any of these, even as decoration.

## Build

Build one self-contained page: semantic header, main with one section per numbered part above, and footer. Use CSS custom properties for the seven colours and a spacing scale; use grid for the portfolio and principles, flexbox for header and button rows. Carousels are small vanilla-JavaScript components sharing one implementation: track index, toggle active classes, manage the five-second timer with pause on hover, focus, and document hidden, and expose previous/next buttons plus dash indicators with aria-labels. Scroll reveals use IntersectionObserver adding a visible class once per element; elements start visible in the no-script case and are only given their pre-reveal state by script, so content never depends on animation to exist. Placeholder boxes are divs with role="img" and an aria-label matching their caption. Icons are inline SVG strokes. Focus states use a 2px saffron outline offset by 2px on every interactive element. Keep total JavaScript small and dependency-free.

## Verify

Check the finished page against this list before calling it done: header transparent over the hero and white after scrolling; hero carousel crossfades on desktop and slides on a 390px viewport, advancing roughly every five seconds and pausing on hover; headline italic word and saffron full stop present; manifesto, principles, and about blocks rise and fade once when scrolled into view, over about 1200ms; ten portfolio cards with hover and focus overlays showing both links; principle rings draw their stroke after a short delay; testimonial carousel cycles four quotes without layout jump; scroll-cue dot loops at about 1200ms per cycle; only the seven listed hex values appear anywhere in the code; no real brand, place, person, or external link appears; the only email is the .example address; no consent banner, pop-up, or chat widget exists; with JavaScript disabled all copy and quotes are readable; with reduced motion enabled nothing autoplays or loops; and at 390px there is no horizontal scrolling and every tap target is at least 44px tall.
