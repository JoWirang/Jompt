---
title: Ossian Jonquil
sourceUrl: https://www.maciejmach.pl/
siteType: Portfolio
author: agot
tags: portfolio, minimal, black and white, web design, grid
---

# Ossian Jonquil

## Role

You are a senior front-end engineer building a quiet, exact, single-page portfolio for a fictional web designer. This site's character is restraint: black on white, one grotesque typeface, a staggered two-column grid of large project images, and a small set of precisely measured transitions. Your job is fidelity to that restraint. Where this specification gives a millisecond value or an easing curve, implement it exactly; where it says a behaviour was not verified, build the plain version and do not decorate it.

## Goal

Build one self-contained page for Ossian Jonquil, a fictional web designer, academic teacher, and partner at a small fictional studio. The page consists of a slim black navigation bar that reshapes itself as the visitor scrolls, a four-line typographic introduction that is the page's only top-level heading, eight numbered selected projects in a staggered two-column grid, two large statement lines between the projects, an archive link with older entries, and a contact footer with a very large email link. A companion about page is described so its structure can be built as a second simple page or a section. All names, projects, and contact details are the fictional ones given here. Project visuals are labelled placeholder panels, never screenshots of real products and never photographs of a person.

## Rules

- Exactly one `h1` on the home page: the four-line introduction. Project titles are `h2`, project counters are `h3`.
- No prices, fees, rates, or currency symbols or codes anywhere. This is a portfolio, not a shop.
- The contact address is hello@ossianjonquil.example and must appear mid-sentence or inside a link label, never as the final token of a sentence. Do not include a telephone number.
- Every project visual and portrait is a labelled placeholder panel stating what it stands for. Do not hotlink imagery and do not generate a face.
- Motion is minimal and exact. The site's signature easing curve is cubic-bezier(.445,.05,.55,.95), a gentle symmetric ease used for links, thumbnails, and menu columns. The navigation bar's reshaping uses plain ease at 300ms, with its background colour delayed by 150ms. Do not add entrance animations, parallax, or scroll reveals that are not in the motion table; the reference hero is completely static.
- Respect prefers-reduced-motion even though the reference ships no reduced-motion rules: under that setting, all transitions become instant and the navigation bar changes state without animation.
- Keyboard focus must be visible on every link, and the back-to-top control must be reachable and labelled.
- The two-letter social labels in the navigation are ambiguous by design on the reference; in your build, give each an accessible name spelling out its destination while keeping the short visible label.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet by frequency. This is a near-monochrome system:

- Black #000000: primary text, the navigation bar background in its resting state, hairlines, and the footer ground accents. The most frequent colour in the stylesheet.
- White #ffffff: page ground and text on black.
- Light grey #f4f4f4 and #f5f5f5: panel and placeholder grounds, alternating subtly between project frames.
- Mid greys #dddddd and #cccccc: borders, dividers, and inactive states.
- Dark greys #222222 and #333333: secondary text and hover states, softer than pure black.
- Transparent variants of black and white (#00000000, #ffffff00, black at about ten percent alpha #0000001a) appear as gradient and overlay stops; reproduce overlays with alpha black rather than solid grey.
- No accent colour exists. If a state needs emphasis, use weight, underline, or inversion to black on white. Introducing a brand colour would break the design.

Type system: one neo-grotesque sans carries everything, with a system sans fallback stack. Weights are regular and medium only; hierarchy comes from size and spacing, not boldness.

- The introduction heading is set at a modest size for a hero, roughly 20px to 28px depending on viewport, in four stacked lines with tight leading, left-aligned. On a 390px-wide phone the rendered heading measures 20px. This smallness is deliberate: the project images, not the name, are the visual event.
- Project titles are large, roughly 40px to 64px on desktop, regular weight, tight leading.
- Statement lines between projects are set at a similar large size, uppercase, spanning most of the column width.
- Meta text (dates in parentheses, service lines, counters such as 1/8) is small, about 13px to 15px, in dark grey.
- The footer email link is the largest text on the page, uppercase, viewport-scaled so it nearly fills the width.
- Navigation text is small, about 14px to 16px, white on black.

Layout constants: wide side margins on desktop, a two-column grid for projects with the right column offset downward so entries stagger rather than align, large vertical gaps between entries, and images in landscape frames with no rounded corners and no shadows. Corners everywhere are square. There are no cards, no borders around entries, and no background panels behind text.

## §2 Navigation bar

A slim black bar is fixed to the top of the viewport. Left: the designer's name as a home link. Centre: About me and Contact links. Right: three short social labels, in, f, and be, linking respectively to a photo-sharing profile, a social profile, and a portfolio-network profile; keep those visible labels and give each an accessible name. Note that the label in does not lead to a professional-network profile on the reference; in your build, point each label at a placeholder destination matching its accessible name, and do not reproduce the mismatch silently.

The bar has two states. At the top of the page it is a full-width black strip. Once the visitor scrolls, a script adds an active state: the bar's width, margins, and padding animate over 300ms with plain ease so it pulls in from the edges into a floating pill-like strip, and its background colour transitions over 300ms ease with a 150ms delay, so the shape settles first and the colour follows. The resting state declares the same properties: width, margin, and padding at 300ms, background colour at a near-instant 10ms. This reshaping was captured rendered in a browser: padding on all four sides transitioned at 300ms ease with no delay, and background colour at 300ms ease delayed 150ms, exactly as the stylesheet declares. Implement the state change on scroll with a small threshold, and make it reversible when the visitor returns to the top.

Navigation links transition colour over 200ms on cubic-bezier(.445,.05,.55,.95); rendered capture confirms colour transitions at 200ms on that curve across the nav links, the social labels, and the current-page link. Each nav link also carries an underline pseudo-element whose width transitions over 300ms, growing on hover. Hovering the About me link produced no dramatic visible change in live observation beyond these small transitions, so keep hover feedback to colour and underline only. A back-to-top control appears after scrolling; its transform transitions over 200ms on cubic-bezier(.445,.05,.55,.95), captured rendered, sliding it into place.

## §3 Introduction

Below the bar, the introduction heading in four lines: Ossian Jonquil / Web designer / Academic teacher / Partner at Form and Folio. The name line links home; the partner line links to the fictional studio. The heading sits in the left column area with generous white space around it, and the first project image begins close below, so the page reads as type first, work immediately after. The hero is static: frame comparison over about three seconds showed zero changed pixels, there is no film, no canvas, and no entrance animation. Do not add one. The only motion near the top of the page is the navigation bar reshaping once scrolling begins.

## §4 Selected work

Eight numbered projects in the staggered two-column grid. Each entry is a linked tile: a large landscape placeholder panel, the project title as `h2`, a date in parentheses, a service line, and a counter as `h3` in the form 1/8. Fictional entries, in order, keeping the reference's rhythm of dates and services:

1. GALLOP LABEL — July 2020 — Web Design and Development. Placeholder: bold logo presentation for a footwear label. Counter 1/8.
2. HARVEST YARD — March 2020 — Web Design and Development. Placeholder: agricultural marketplace homepage on a laptop. Counter 2/8.
3. NORTHERN REVIEW — July 2020 — Web Design. Placeholder: academic journal site with a coastal photograph and a mobile menu. Counter 3/8.
4. HELLO, I AM GABRIEL — March 2018 — Web Design and Development. Placeholder: illustrator portfolio over dark artwork. Counter 4/8.
5. UNIT EIGHT — April 2018 — Web Design. Placeholder: architecture studio homepage. Counter 5/8.
6. PAPER GRAPHIC — October 2019 — Web Design and Development. Placeholder: print-shop identity and storefront. Counter 6/8.
7. FABRICADO — November 2019 — Web Design. Placeholder: textile maker lookbook. Counter 7/8.
8. BOHEMIAN STUDIO — March 2018 — Web Design and Development. Placeholder: interior studio gallery. Counter 8/8.

Thumbnail behaviour: the image wrapper transitions all properties over 200ms on cubic-bezier(.445,.05,.55,.95). In live observation, hovering the first tile produced no discernible overlay, underline, or colour change, so the honest implementation is a very subtle image scale or opacity shift within that 200ms, or none at all; do not add a caption overlay, badge, or cursor change. A separate thumbnail class in the stylesheet declares a transform transition of 400ms on cubic-bezier(.645,.045,.355,1), but that class does not appear in the served page and its movement was not observed, so it is recorded in the motion table as not verified and should not be built. Likewise a thumbnail-hover wrapper declaring an opacity transition of 50ms on the signature curve exists in code with a hover-state class that never appears in the static page; record it, do not rely on it. All links on the page, including project tiles, transition all properties over 200ms on cubic-bezier(.445,.05,.55,.95) as a base rule.

## §5 Statement lines

Between the project entries, two large uppercase statement headings interrupt the grid. The first reads: I ADVISE, CONSULT AND DELIVER CAREFULLY CRAFTED DESIGNS FOR BOTH COMPANIES AND INDIVIDUALS. The second, later, reads: I AM ALSO A PARTNER AT FORM AND FOLIO, WHERE WE COMBINE BRANDING, MOTION AND WEB DESIGN, and the whole line is a link to the fictional studio placeholder. Set both at project-title size or larger, left-aligned, with the same generous spacing as project entries, so they read as entries in the list rather than banners. No animation is attached to either line; they arrive by scrolling only.

## §6 Archive

After the eight selected projects, a large ARCHIVE heading link leads to an archive page. Six older entries belong with it, seen while scrolling the reference: THE ONE-TO-ONE PLAN, March 2019, Web Design; PULSE SCOPE, November 2018, Web Design and Development; SWIFT MARKET, May 2018, Web Design and Development; BIKELANE, November 2017, Web Design and Development; MEDICAL APP, February 2018, Web Design; NAILS AND CO, October 2017, Web Design and Development. These entries were visible during scroll passes but absent from the final extracted page structure, so their exact presentation, whether a lazy-loaded list, a collapsed block, or part of the archive page, is not verified. The safe build: list the six entries as simple text rows under the ARCHIVE heading on the home page, title, date, and service in one line each, with the same 200ms link transition, and let the heading link point at a placeholder archive page containing the same rows. Do not give archive rows images; none were verified.

## §7 Contact footer

The footer is the contact section, anchored so the navigation Contact link scrolls to it. Copy: "I always look for passionate people to work with." and "Let's get in touch." Then the email address as the largest element on the page, uppercase, as a mail link whose label is the address itself in the form HELLO@OSSIANJONQUIL.EXAMPLE within the link, with surrounding sentence text so the address is never sentence-final. Below, social links labelled BEHANCE, DRIBBBLE, FACEBOOK, and INSTAGRAM as placeholder destinations, and a copyright line with the year. Footer bottom links transition all properties over 100ms on cubic-bezier(.445,.05,.55,.95), the quickest transition on the site, so they feel crisp against the slower navigation. The menu columns in the footer area transition all properties over 300ms on the same curve. No form, no postal address, and no telephone number: contact is the email link and the social links only.

## §8 About page

The About me link leads to a companion page titled About me. It carries four top-level headings there, which is that page's own structure and does not change the home page's single heading: the name; I AM A UI AND UX DESIGNER WITH OVER FIFTEEN YEARS OF EXPERIENCE; CONSULTING, WORKSHOPS, CREATIVE DIRECTION; and UI AND UX DESIGN. Body copy in this spirit: designing websites for over fifteen years across projects of many scales; the key to a successful project is to listen, and listen carefully. A portrait placeholder sits beside the opening paragraph, labelled as the designer's portrait. A section headed HOW CAN I HELP YOU argues that design is not decoration but a process balancing business goals, usability, and aesthetics, and that it should stir emotion in its audience. Four services follow, each with two or three lines: UI and UX design, designing and delivering considered, useful, aesthetic web and mobile applications; consulting, advising on product strategy, digital processes, and design systems; workshops, teaching the full design process from research through interface design to a design system; creative direction, co-creating projects at the partner studio with a digital perspective. The about page footer repeats the contact block from section seven. Motion on the about page is the same navigation and link system; no separate animation was verified there.

Script-side behaviour, measured from the page's code: a custom navigation script uses intersection observation to drive the bar's active state and the back-to-top control, which matches the rendered capture. The remaining scripts are a standard site-builder runtime and a library; their internal duration values are framework defaults, not design decisions, and no script-side easing array, stagger, spring, or scroll-animation library was found. No source maps are available. Build the scroll state with a scroll listener or intersection observer, and nothing more.

## §8A Motion Table

Source labels: CDP rendered means the transition was captured running in a browser; CSS measured means read from the served stylesheet; Live observed means seen operating; Not verified means present in code but not confirmed operating, so build it plainly or not at all.

| # | Trigger | Element/property | From → to | Duration/delay/stagger ms | Easing | Source label |
|---|---|---|---|---|---|---|
| 1 | Scroll past threshold | Navigation bar padding, all four sides | full strip → floating strip | 300, delay 0 | ease | CDP rendered, CSS measured |
| 2 | Scroll past threshold | Navigation bar width | full width → pulled in | 300, delay 0 | ease | CSS measured |
| 3 | Scroll past threshold | Navigation bar margin | flush → inset | 300, delay 0 | ease | CSS measured |
| 4 | Scroll past threshold | Navigation bar background colour | black → active tone | 300, delay 150 | ease | CDP rendered, CSS measured |
| 5 | Return to top | Navigation bar background colour, resting rule | active tone → black | 10 | not stated | CSS measured |
| 6 | Hover | Navigation link colour | white → grey | 200 | cubic-bezier(.445,.05,.55,.95) | CDP rendered, CSS measured |
| 7 | Hover | Social label link colour | white → grey | 200 | cubic-bezier(.445,.05,.55,.95) | CDP rendered |
| 8 | Page state | Current-page link colour | resting → current | 200 | cubic-bezier(.445,.05,.55,.95) | CDP rendered |
| 9 | Hover | Navigation link underline, width | 0 → full | 300 | not stated | CSS measured |
| 10 | Scroll | Back-to-top control, transform | hidden → shown | 200 | cubic-bezier(.445,.05,.55,.95) | CDP rendered |
| 11 | Hover | Any link, all properties, base rule | resting → hover | 200 | cubic-bezier(.445,.05,.55,.95) | CSS measured |
| 12 | Hover | Project thumbnail wrapper, all properties | resting → subtle shift | 200 | cubic-bezier(.445,.05,.55,.95) | CSS measured, Live observed as no visible overlay |
| 13 | Hover | Footer bottom link, all properties | resting → hover | 100 | cubic-bezier(.445,.05,.55,.95) | CSS measured |
| 14 | Layout change | Footer menu column, all properties | resting → shifted | 300 | cubic-bezier(.445,.05,.55,.95) | CSS measured |
| 15 | Hover | Project thumbnail, transform, unused class | resting → scaled | 400 | cubic-bezier(.645,.045,.355,1) | Not verified, class absent from page |
| 16 | Hover | Thumbnail hover wrapper, opacity | hidden → shown | 50 | cubic-bezier(.445,.05,.55,.95) | Not verified, state class absent from page |
| 17 | Hover | Inline underline link, width, unused class | 0 → full | 300 | not stated | Not verified, class absent from page |
| 18 | Loading | Lightbox spinner, rotate | 0deg → 360deg, infinite | 800 loop | linear | Not verified, framework chrome absent from page |
| 19 | Hover | Slider dot background and colour | inactive → active | 100 | not stated | Not verified, no slider on page |
| 20 | Hover | Lightbox control, all properties | resting → hover | 300 | not stated | Not verified, no lightbox on page |

The complete rendered capture for this page contained twelve transition events, all accounted for above: colour transitions at 200ms on cubic-bezier(.445,.05,.55,.95) across the navigation links, social labels, current-page link, and back-to-top transform, plus the navigation bar's padding and delayed background colour at 300ms ease. On a 390px-wide emulated phone the page showed no horizontal overflow and the introduction heading rendered at 20px.

## Responsive

Breakpoints measured in the stylesheet: at and below 991px, 767px, and 479px, with additional rules at 1023px, 768px, and a 480px to 767px band. Implement in that spirit:

- Above 991px: staggered two-column project grid, right column offset downward, wide side margins, statement lines spanning most of the width.
- At and below 991px: margins narrow, project titles step down, the stagger offset reduces.
- At and below 767px: the grid becomes one column, entries stack with consistent gaps, the introduction heading sits above the first project with less white space, and the navigation keeps name, About me, Contact, and the social labels on one line by shrinking type rather than hiding links; there is no hamburger menu at desktop width and none was verified on mobile, so do not invent one unless the labels genuinely cannot fit, in which case keep About me and Contact visible and drop the social labels first.
- At and below 479px: the introduction heading renders at 20px, the footer email scales to the viewport width without wrapping mid-address if possible, counters and meta stay on one line, and there is no horizontal scrolling at 390px.
- Placeholder panels keep their landscape ratio at every width; images never crop text because there is no text inside them beyond the placeholder label.

## What does not exist

- No prices, rates, shop, cart, checkout, or currency of any kind.
- No contact form and no postal address; contact is the email link and social links.
- No hero film, canvas, entrance animation, parallax, marquee, carousel, slider, lightbox, modal, dropdown, or theme toggle on the home page. Framework styles for sliders and lightboxes exist in the stylesheet but no such component appears on the page.
- No testimonials, client logos, awards, team section, or blog.
- No accent colour, rounded corners, shadows, or card chrome.
- No verified archive presentation beyond the heading link and the six entries seen while scrolling; their exact container is not verified.
- No verified mobile menu; the navigation simply shrinks.
- The 400ms thumbnail transform, 50ms hover wrapper, and inline underline class in the motion table have no matching elements on the page; do not build components to use them.

## Build

Build one self-contained page with embedded styles and a small script, no external assets, system grotesque type, and placeholder panels in the grey palette carrying their labels. Structure: fixed navigation bar, introduction heading, eight project entries in the staggered grid with the two statement lines interleaved, archive heading with six text rows, contact footer, back-to-top control. The script has exactly two jobs: toggling the navigation bar's active state and the back-to-top control's visibility on scroll, using an intersection observer or a throttled scroll listener. Everything else is CSS transitions at the measured values. No animation library is needed; if one is used for convenience, it must not introduce motion beyond the table. The about page can be a second static page sharing the navigation, footer, and styles. The page must be fully readable with script disabled, with the navigation bar simply staying in its resting state.

## Verify

Check, in order: exactly one h1 with the four introduction lines; eight projects with counters 1/8 to 8/8, dates, and service lines; the two statement lines in place, the second as a link; archive heading plus six older entries as text rows; navigation bar reshapes on scroll with padding, width, and margin at 300ms ease and background colour at 300ms ease delayed 150ms, and reverses at the top; nav link colour and back-to-top transform at 200ms on cubic-bezier(.445,.05,.55,.95); nav underline width at 300ms; footer bottom links at 100ms on the signature curve; project hover shows no overlay or badge; hero is completely static with no entrance animation; palette hexes match section one with no accent colour; no price or currency text exists; the email address appears only inside its link label with surrounding text; no telephone number appears; all visuals are labelled placeholders with no person's photograph; social labels have accessible names; keyboard focus is visible; reduced motion makes every transition instant; and at 390px wide there is no horizontal scrolling and the introduction heading measures about 20px.
