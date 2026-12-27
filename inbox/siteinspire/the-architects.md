---
title: Stonebridge Atelier — Houses Shaped by People and Place
sourceUrl: https://thearchitects.co.uk/
siteType: Real Estate & Architecture
author: agot
tags: architecture practice, full-height cover, services index, overlay menu, quiet editorial
---
# Stonebridge Atelier — Houses Shaped by People and Place

## Role

You are a senior front-end engineer building a single-page homepage for a fictional chartered architecture practice. Work from this specification only. Every colour, size, duration, and easing below was measured from a reference implementation by raw HTML, CSS, and JS inspection, terminal CSS dissection, JS literal grep, and a headless-Chrome CDP Animation-domain capture. The capture variant that produced genuine rendered events was media-block plus mobile viewport plus a scripted menu click, because the desktop page streamed slowly under shared CPU and the overlay-menu animation only exists in the responsive navigation. Other attempts (load, domcontentloaded, commit, long-wait, desktop hover) produced zero genuine events and are disclosed in §8A rather than hidden. Where a state could not be triggered, its row is labelled CSS-measured or absent-selector instead of being presented as observed. Do not invent extra pages, project case-study routes, fees, awards, or endorsements.

## Goal

Recreate the feel and structure of a quiet, editorial architecture homepage: a slim white header with a wordmark placeholder and five navigation links, a full-viewport cover photograph, a short practice introduction under a "What we do" heading, five service blocks pairing a heading and a paragraph with a photograph, and a spare footer carrying an email address, a telephone number, a region line, and a small accreditation badge placeholder. The page should feel calm, spacious, and print-like. Motion is deliberately minimal: the one rendered animation is a 100ms overlay-menu fade on mobile, and the remaining measured declarations are small opacity transitions. All copy, names, places, and contact details in your build are the fictional ones given here. All photography is labelled placeholder media; never hotlink or reproduce real photography, logos, or badges.

## Rules

- One page only. No routing, no project detail pages, no enquiry form backend, no account system. Navigation links are visual affordances pointing to in-page anchors or `#`, except the mobile menu button, which opens and closes the overlay menu described in §2.
- Use the exact palette hex values in §1. Do not substitute near colours, and do not add an accent colour; the restraint is the design.
- Typography is a serif display face for headings over a neutral grotesque for text and navigation. Use the free alternatives named in §1; do not load proprietary font files.
- Motion must match §8A exactly: trigger, property, from-to, duration, delay, easing, and scroll behaviour. Source order of trust is CDP rendered first, then CSS measured, then JS literal. Rows marked untriggered or absent-selector are measured declarations the capture did not fire; implement the ones marked implement, omit the ones marked omit, and do not claim any of them were observed.
- Respect `prefers-reduced-motion: reduce` globally as specified in §8A: the overlay fade becomes instant, opacity transitions are removed, and all content is visible without any fade.
- No currency symbols and no numeric prices or fees anywhere. If cost guidance must be mentioned, keep it in words, for example "costs are discussed at the first meeting", never as a figure.
- The only email address allowed is the fictional one in §7, written mid-sentence so it is never sentence-final.
- Accessibility: a skip-to-content link that appears on focus, visible focus outlines, alt text on every placeholder image describing the intended photograph, aria labels and expanded state on the menu buttons, and Escape to close the overlay menu with focus returned to the open button.
- No consent banner, no analytics, no third-party embeds, no chat widget, no flipbook viewer, no lightbox plugin. Artefacts of that kind in the reference are excluded from this build and from the motion counts.
- There is no video anywhere in this build. The reference markup was checked directly and contains zero video elements and no video file references, so every media slot is a still-image placeholder.

# Replica Specification

## §1 Palette and type

Palette, measured from the reference theme custom properties:

- Ink: `#11181F`. Primary and foreground colour; body text, headings, navigation labels, footer text.
- Paper white: `#FFFFFF`. Page background, header background, overlay-menu background field behind the secondary tint.
- Warm stone: `#C8C5BE`. Secondary colour; the overlay menu background, hairline rules, and quiet panel fills.
- Pale mist: `#F7F9FD`. Tertiary colour; alternate section wash behind the services introduction if a wash is needed, used sparingly.
- Pure black: `#000000`. Reserved for the accreditation badge placeholder artwork only, never for body text.
- Mid greys from the plugin stylesheet (`#444444`, `#666666`, `#777777`, `#EEEEEE`) belong to excluded flipbook and lightbox artefacts; do not use them in the page design.

Type, measured from font-face declarations and custom properties. The reference loads a grotesque in weights 400, 500, 600, and 700 with `font-display: fallback`, and references a serif display family through a custom property whose definition was not present in the fetched CSS, so the rendered capture fell back to a default serif. Build it deliberately instead: headings in a free serif such as Libre Baskerville or Source Serif 4, weight 400, tight leading; body, navigation, and footer in Inter or a similar free grotesque, weights 400 to 600. Measured sizes: the first heading rendered at 25.5043px in the 390px mobile capture; set service headings at 26px on mobile rising to 34px on desktop, body text at 17px with 1.65 line-height, navigation labels at 15px, and footer lines at 15px. The spacing scale measured from the theme is 0.44rem, 0.25rem, 1rem, 1.75rem, then fluid steps `clamp(1.75rem, 3.5211268vw, 3.5rem)`, `clamp(3.5rem, 7.3943662vw, 5.25rem)`, and `clamp(5.25rem, 12.3239437vw, 8.75rem)`; use the fluid steps for section padding so the page breathes on wide screens.

## §2 Header and overlay menu

A white header bar, full width, with the wordmark placeholder on the left at 276px wide and auto height on desktop, shrinking to about 180px on mobile. The wordmark is a labelled placeholder image, never a reproduced logo. On desktop the navigation sits on the right as five text links in ink: Projects, About us, Commercial, Contact, and Instagram. There is no measured hover transition on these links; keep hover to an instant underline offset by 4px, with no colour change and no animation, because inventing a fade would misrepresent the reference. Below the responsive breakpoint the links are replaced by an "Open menu" button with an aria label. Activating it opens a full-screen overlay menu on the warm stone `#C8C5BE` field, carrying the same five links stacked at large serif size, a "Close menu" button, and the fade specified in §8A row 1. The overlay traps focus while open, closes on Escape, and returns focus to the open button. The header itself is static, not sticky: no sticky or fixed positioning was measured, and the page scrolls away from it.

## §3 Cover

Immediately below the header, a full-viewport cover block with `min-height: 100vh`, holding one cover photograph placeholder that fills the block with `object-fit: cover`, centred, with no overlay text, no headline, no scroll cue, and no parallax. The intended photograph is a calm residential exterior in soft daylight: brick or render walls, a garden edge, and one large glazed opening. Alt text must describe that intended image. The cover has no entrance animation in any capture; it is simply present. Do not add a Ken Burns drift, a fade-in, or a caption. On mobile the cover keeps the full viewport height and the photograph crops from the centre, which is why the measured mobile page height of 5234px exceeds the desktop height of 4425px once the service blocks stack.

## §4 What we do introduction

Below the cover, a constrained text column with generous fluid padding (the measured inline padding pattern is the 3.5rem fluid step vertically and zero horizontally inside a centred container). The heading is "What we do" in the serif display face. The paragraph reads, in fictional copy: "We are a chartered architecture practice working on one-off houses, extensions, and careful renovations. Creating a unique and meaningful project begins with the connections made with people and places, and every commission starts by listening." Keep the column narrow, around 680px maximum, left-aligned, ink on white, with no rule, no eyebrow label, and no button. This restraint matters: the introduction is a single quiet statement before the services index begins.

## §5 Services index

Five service blocks follow, each pairing a serif heading, one paragraph, and one photograph placeholder. Alternate the image side on desktop for rhythm, stack image above text on mobile, and keep a full fluid spacing step between blocks. The measured reference carries ten images in total including the wordmark, cover, and badge, so five service photographs is the correct count. Use this fictional copy:

- New buildings. "From a single house to a small mews development, we help with feasibility studies and concept design, through planning and construction to handover. We make extensive use of three-dimensional models to offer clarity and coordination ahead of construction, to minimise changes on site and ensure high-quality building work." Photograph: a new house exterior with a planted front garden.
- Conservation and consultancy. "Whether a property is listed, sits within a conservation area, or simply holds heritage features worth keeping, we have experience in adapting older buildings sensitively, repairing what matters and adding only what earns its place." Photograph: a stone or brick facade detail with repaired joinery.
- Extensions and renovations. "Over the past fifteen years we have helped people create extra space and transform their homes. We want to make spaces that look and feel great, responding better to the way you live, cook, work, and gather." Photograph: a bright kitchen extension opening to a garden.
- Detailed design and interiors. "We produce accurate construction drawings and coordinate technical details from other consultants. Most projects need a keen eye for the right finish, and we can navigate the many options to find the right solution for each room." Photograph: an interior detail of stairs, shelving, and daylight.
- Coordinating costs and construction. "Whether it is finding the right contractor, progressing accurate cost estimates, or administering a building contract, we can tailor services to suit each project, covering every work stage from first sketch to final account." Photograph: a site visit with drawings on a table, faces turned away or omitted.

Each block is plain: no card border, no shadow, no number, no arrow link, and no hover lift. Images carry descriptive alt text and a small caption line only if the caption names the fictional project type, for example "Garden extension, concept model". Never use real project names or real addresses.

## §6 Image treatment

All photographs are placeholders with a consistent treatment: full-bleed within their column, no border radius, no filter, no duotone, and no hover zoom. The reference stylesheet contains a measured image reveal declaration, `.wp-block-image img.show` with a 400ms animation named show-content-image, but the show class was never added during any capture, so the reveal is untriggered; §8A row 3 records it and the build may implement it as a gentle opacity reveal only if it also honours reduced motion by showing images immediately. Safer and closer to the observed page is to show every image at full opacity on load. Do not add lazy-load blur-up placeholders that change layout; reserve aspect-ratio boxes so text never jumps.

## §7 Footer

A spare white footer with three stacked lines in ink and a small badge placeholder. Line one invites contact mid-sentence: "Write to studio@stonebridge-atelier.example for new commissions and we will reply within two working days." Line two is a fictional telephone number, 020 7946 0132, as plain text. Line three is the region line: "Northfield and the South Coast". Below or beside the lines, place a square accreditation badge placeholder at about 80px wide, labelled as a placeholder, in black and white only. There is no newsletter form, no social icon row beyond the Instagram navigation link, no copyright line measured in the reference footer, and no back-to-top button. Keep the footer padding at the fluid spacing step so the page ends as quietly as it began.

## §8A Motion Table

Capture disclosure. Attempts in order: desktop load (navigation timed out at 60 seconds, zero events), domcontentloaded (timed out, zero events), commit (zero events, body not yet parsed), media-block desktop (page loaded fully, zero events), desktop hover (zero events), mobile viewport without media blocking (zero events, body unparsed), long-wait commit at 22 seconds (zero events, body still unparsed), and finally media-block plus mobile viewport plus scripted menu click, which produced exactly 1 genuine rendered event. That single event is the basis for staging this prompt under the CDP-only rule. Consent, loader, spinner, player, skeleton, and challenge artefacts: none were present, so nothing was excluded from the count. Trust order is CDP rendered, then CSS measured, then JS literal. JS literal grep found no duration, easing, stagger, GSAP, scroll-trigger, smooth-scroll, or IntersectionObserver code in the fetched scripts, so there are no JS-measured rows.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Tap or click Open menu below the responsive breakpoint | Responsive navigation overlay container, opacity and visibility, class state is-menu-open | Hidden to visible, opacity 0 to 1 | 100ms, delay 0ms, no stagger | Rendered as linear in CDP; stylesheet declares ease-out, implement ease-out and note the discrepancy | None; overlay is fixed over the page, body scroll locked while open | Plain CSS animation; free alternative is the same CSS with no library | No fade; overlay appears instantly | CDP rendered, media-block mobile menu-click variant, 1 genuine event |
| 2 | Hover or focus a navigation item that has a submenu | Submenu container, opacity | Opacity 0 to 1 | 100ms, delay 0ms | Linear | None | Plain CSS transition; no library needed | Instant | CSS measured, untriggered because no submenu item exists on the homepage; implement only if a submenu is added |
| 3 | Image receives the show class | Content image, opacity via show-content-image keyframes | Opacity 0 to 1 | 400ms, delay 0ms | Not stated in the declaration; use ease if implemented | None measured; do not tie to scroll | Plain CSS animation; free alternative is an IntersectionObserver adding the class | Images visible immediately at opacity 1 | CSS measured, untriggered in every capture |
| 4 | Hover over a grouped overlay block | Custom group block, opacity, base opacity 0 | Opacity 0 to 1 | 300ms, delay 0ms | Ease-in-out | None | Plain CSS transition | Content visible without hover | CSS measured, absent selector on the homepage; omit unless the block is built |
| 5 | Open an image lightbox | Lightbox overlay and image, visibility and opacity, turn-on-visibility keyframes | Hidden to visible | Overlay 250ms, image 350ms, delay 0ms | Not stated; use ease if implemented | None | Plain CSS animation; free alternative is a native dialog element | Instant | CSS measured, absent selector; omit, no lightbox in this build |
| 6 | Close an image lightbox | Lightbox overlay and image, turn-off-visibility keyframes | Visible to hidden | Overlay 350ms, image 250ms, delay 0ms | Not stated | None | Plain CSS animation | Instant | CSS measured, absent selector; omit |
| 7 | Zoom within a lightbox | Lightbox image container, scale via lightbox-zoom-in and lightbox-zoom-out | Scale up on open, down on close | 400ms each way, delay 0ms | Not stated | None | Plain CSS animation | No scale change | CSS measured, absent selector; omit |
| 8 | Any scroll | Whole page | No transform, no reveal, no parallax | Not applicable | Not applicable | Native scrolling only; no smooth-scroll library measured | Native browser scrolling | Native scrolling | CDP and JS grep: no scroll-linked motion exists |

Excluded from the table and the build: flipbook viewer transitions measured in plugin CSS (300ms ease panels, 500ms sheet transform, 1500ms thumbnail opacity and transform, 200ms background) because no flipbook element exists on the homepage; lightbox button opacity at 200ms ease for the same reason. Counting those would inflate the motion census with absent components.

## Responsive

Desktop at 1920 by 1000 rendered a page height of 4425px with no horizontal overflow. Mobile at 390 by 844 rendered 5234px, scroll width equal to inner width at 390px, and the first heading at 25.5043px. Below roughly 782px the navigation collapses to the Open menu button and the overlay menu of §2; service blocks stack with the photograph above the text; the wordmark shrinks; the cover remains 100vh. Tap targets for menu buttons must be at least 44px. Text columns keep a minimum 20px side padding on mobile so paragraphs never touch the viewport edge. The footer lines stack left-aligned at every width.

## What does not exist

No hero headline over the cover, no scroll indicator, no sticky header, no project grid or case-study cards on the homepage, no testimonials, no team portraits, no fee table, no enquiry form, no newsletter signup, no video, no carousel despite a slider plugin class on the body, no lightbox, no flipbook, no consent banner in the build, no dark mode, and no scroll-triggered reveals. If a component is not named in §2 to §7, it does not exist in this build.

## Build

Build a single static page with semantic landmarks: header, nav, main, and footer. Use plain CSS custom properties for the §1 palette and spacing steps, a serif display stack with the named free alternatives, and Inter or equivalent for text. The only JavaScript required is the overlay menu toggle with focus trap, Escape handling, and aria-expanded state. No animation library, no smooth-scroll library, and no framework are needed; adding one would contradict the measured reference. Placeholder images should be locally generated labelled blocks or inline SVG scenes with the intended photograph described in alt text and a visible placeholder caption, never external stock URLs. Reserve aspect-ratio boxes for every image. Keep the document title as the fictional practice name plus the tagline from the title line of this specification.

## Verify

Check the finished page against this list. Header shows the wordmark placeholder and exactly five links on desktop, collapsing to an Open menu button on mobile. The overlay menu fades in over 100ms with ease-out, locks scroll, traps focus, and closes on Escape. The cover fills the viewport height with one placeholder photograph and no text. The introduction heading and paragraph match §4. Five service blocks appear in the §5 order with the fictional copy and five distinct placeholder photographs. The footer carries the mid-sentence fictional email, the fictional telephone number, the region line, and the badge placeholder. No currency symbol, no price, no real brand name, no real domain, and no real logo appear anywhere. No video element exists. With reduced motion enabled, the menu appears instantly and all content is visible without fades. At 390px wide there is no horizontal overflow and the first heading is near 25.5px. Keyboard focus is visible on every link and button, and a screen reader announces the menu state correctly.
