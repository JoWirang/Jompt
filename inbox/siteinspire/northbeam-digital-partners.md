---
title: Northbeam Digital Partners
sourceUrl: https://familiar.studio/
siteType: Agency & Studio
author: tole
tags: digital-partner, hero-slideshow, typewriter, logo-marquee, case-studies
---

# Northbeam Digital Partners

## Role

You are a front-end developer building a one-page homepage for Northbeam Digital Partners, a fictional digital product partner that designs and builds websites, mobile apps, rider tools, commerce experiences and brand platforms for public-sector, transport, legal, retail and advocacy organisations. Build the page as a polished marketing homepage with a quiet editorial confidence: mostly white and near-black, very large plain-spoken headlines, square-edged buttons with thick borders, full-bleed photographic panels, an endlessly drifting client-logo strip, and five colour-coded case-study blocks that alternate direction down the page. Everything is fictional — the company, clients, projects, people, places and contact details in this specification are invented placeholders and must be used as written.

## Goal

Recreate the structure, rhythm and motion character of the reference homepage without copying its identity. A visitor should land on a full-viewport hero with a slowly rotating photographic backdrop and a staggered headline entrance, read a rotating typewriter line naming the sectors served, scroll through a featured-industries row, a client logo marquee, a featured-news block, five alternating featured-work panels, and finish at a dark footer with a large invitation to talk. The page must feel calm and institutional rather than flashy: motion is slow, long and mostly linear or gently eased, hover feedback is a simple 300 ms colour or slide change, and nothing bounces, springs or overshoots.

## Rules

- Use only the fictional names, copy and contact details given here. Do not invent additional client names, awards, statistics or testimonials.
- Media are labelled placeholder boxes: a flat panel with a short centred label such as "Hero photograph — city platform at dawn" and a subtle diagonal hatch or tonal gradient so layout proportions are visible without real imagery.
- Emails and links use the `.example` domain only, for example `hello@northbeam.example`. Never use a real-looking address.
- No cookie banner, consent bar, pop-up, chat widget, newsletter modal or loading spinner may be added.
- Buttons are square-cornered with a 3 px border, uppercase micro-labels and generous letter spacing. Pills and fully rounded shapes appear only where this specification says so.
- Keep the palette to the measured colours in §1. Project accent colours are applied through one CSS custom property per case-study block so each block recolours its button and rule together.
- Respect `prefers-reduced-motion`: stop the rotating backdrop, the marquee and the typewriter, and show hero text immediately at full opacity.
- The hero slideshow must have a working pause/play control, keyboard reachable, with an accessible label that updates between "Pause" and "Play".

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum: paper white `#fff` for page background and reversed text; near-black ink `#1f1f1f` for body text, dark panels and the default button fill; deep harbour navy `#003661` as one project accent; slate blue-grey `#5f7b8e` as a second project accent; mid neutral grey `#6b6b6b` as a third project accent; pale mist `#f8fafc` for quiet section washes; and hairline blue-grey `#dae1e7` for borders, dividers and placeholder-box outlines. One further case-study block uses pure black described in words only, and the fifth reuses the near-black ink, so no additional hex values are introduced. Text on white is ink; text on ink, navy and black panels is white; secondary captions sit at roughly sixty percent ink.

Type is a single humanist sans-serif family throughout, described by character only: open apertures, a slightly condensed feel at display sizes, tabular-feeling numerals, and three weights — book for large supporting lines, medium for headlines and buttons, and regular for body copy. No serif and no monospace appear anywhere except possibly inside placeholder labels, which stay in the same sans. The scale is stepped rather than fluid: micro-labels and buttons at about 0.82 rem uppercase with 0.03 em tracking; small body at 0.875–1 rem; card titles around 1.37 rem; section headings between 1.875 rem and 2.45 rem; the hero headline stepping from roughly 1.875 rem on small screens to about 3.6 rem on desktop; and the footer invitation reaching roughly 2.9 rem. Line height is tight on headlines (about 1.05–1.15) and relaxed on paragraphs (about 1.6). Short horizontal rules 3.5 rem wide and 0.25 rem tall in the current text colour sit above section headings as a recurring motif.

Layout uses a centred container capped at 60 rem with 1 rem side padding on small screens, widening its effective measure as the viewport grows; the container's max-width itself transitions over 300 ms ease-in-out when breakpoints change. Corner radius is essentially zero across cards, buttons and panels; the only rounded elements are small toggle-like details at a full pill radius and occasional 0.5 rem rounding on minor chips, neither of which should spread to the main blocks.

## §2 News strip and header

At the very top sits a slim announcement strip on ink: a small uppercase "News" label, one line of fictional headline copy — "Northbeam and Harborline Transit launch next-generation mobile app and digital rider tools" — and a "Read more" link with an arrow. On narrow screens the headline truncates to one line; the strip is dismissible only if a plain text close control is provided, and it must never overlap the header. Below it, the header is transparent over the hero and becomes a solid white bar with a hairline bottom border once the visitor scrolls; the header slides away on scroll down and returns on scroll up, transforming over 600 ms ease-in-out while its background colour cross-fades over 600 ms linear. The left side carries a simple wordmark "NORTHBEAM" in medium weight with a small square mark. The right side carries a single "Menu" button: the word Menu beside a two-line hamburger icon. There is no visible horizontal navigation on desktop — the menu button is the only header control besides the wordmark, which links back to the top of the page.

Activating Menu opens a full-screen ink overlay. Inside, oversized navigation links stack vertically at about 2.25 rem medium weight — Capabilities, Work, About, Careers, Contact — each with a short supporting line in muted white, followed by the fictional email `hello@northbeam.example` and phone `+1 555 014 2200`. Links underline on hover over 300 ms linear. The hamburger icon morphs into a close cross: its two bars move to the centre over 75 ms ease with a 120 ms delay on one axis, fade the middle stroke over 75 ms ease, and rotate into the cross over 75 ms with a cubic-bezier(0.215, 0.61, 0.355, 1) curve after a 120 ms delay; closing reverses with cubic-bezier(0.55, 0.055, 0.675, 0.19). The overlay itself fades and settles over 300 ms ease-in-out. Focus is trapped inside the open overlay, Escape closes it, and focus returns to the Menu button.

## §3 Hero

The hero fills the viewport height. Behind everything, a stack of full-bleed photographic placeholder panels cross-fades as a slideshow: each incoming panel fades from opacity 0 to 1 over 1400 ms ease while the outgoing panel holds, giving a slow dissolve rather than a cut. Superimposed on the slideshow, one very large circular-cropped photographic placeholder is centred and rotates extremely slowly — a full turn over 750000 ms linear, effectively imperceptible moment to moment, starting from a 42 degree offset. Treat this as ambient drift, not a spinner: it must never look like a loading indicator, and it pauses when the slideshow is paused. A dark scrim at roughly forty percent ink sits between imagery and text so white copy stays legible over any panel.

Hero copy is left-aligned inside the container, vertically centred with generous top padding. First, the headline at display size, medium weight: "Northbeam is your digital partner for an agentic world." Second, a book-weight supporting line at roughly 2.125 rem on desktop: "We deliver next-generation experiences for" followed by a typewriter word that cycles through sector names — "transportation", "government", "professional services", "advocacy and non-profit" — typing and deleting character by character with a 2 px block cursor in the current colour blinking on a 1200 ms ease-in-out infinite cycle (fully visible at the ends of the cycle, invisible at its midpoint). The typewriter word is a link to the industries section and underlines on hover. Third, near the bottom of the hero, a square outlined button in white, "See our capabilities", whose background and border cross-fade over 300 ms linear on hover while its label shifts from white to ink.

Entrance choreography is staggered and slow: headline, supporting line and call to action each run the same fade-and-rise — from opacity 0 and a 2 rem downward offset, reaching final position by sixty percent of the run and full opacity at the end — over 2600 ms ease, with delays of 750 ms, 1000 ms and 1250 ms respectively, fill mode both so nothing flashes before its turn. A small pause/play control sits at the bottom right of the hero on a translucent ink chip (about forty percent ink, white uppercase micro-label, roughly 0.36 rem by 0.73 rem padding); its opacity transitions over 200 ms ease on hover and focus, and activating it freezes both the slideshow cross-fade timer and the rotating backdrop, swapping its label between "Pause" and "Play".

## §4 Featured industries

Below the hero, on white, a section headed by the short rule motif and the heading "Featured industries". Four sector entries sit in a row on desktop and stack on mobile: Transportation, Government, Professional services, and Advocacy & non-profit. Each entry is a large text link at about 1.37 rem medium weight with a one-sentence fictional descriptor beneath — for example, Transportation: "Rider tools, fare platforms and service information for regional networks." Hovering an entry underlines its title over 300 ms linear and slides a small arrow 0.25 rem to the right over 300 ms ease-in-out. Beneath the row, a quiet text link "See more" with an arrow points onward. The section has generous vertical padding, roughly 4 rem above and below, and no cards, borders or background wash — typography alone carries it.

## §5 Client logo marquee

A section titled "Our clients" with the short rule motif introduces a full-width marquee of fictional client wordmarks. The track is a single flex row, width max-content, containing the sequence of about twenty-one invented wordmarks twice in a row so the loop is seamless: Harborline Transit, Metrofare, Civicworks, Alder & Voss, Brightpath Health, Union Rail, Portside Authority, The Linen House, Kestrel Legal, Northgate University, Fairhaven Council, Orbital Media, Stonebridge Bank, Larkspur Foundation, Civic Data Trust, Meridian Ferries, Halloway Hotels, Brightline Energy, The Reading Room, Cascade Insurance, and Juniper Retail Group. Each wordmark is rendered as plain styled text in a placeholder cell capped at 3 rem height, greyscale and slightly muted; on hover a wordmark returns to full ink over a 300 ms ease filter transition. The whole track translates from 0 to −50 percent of its width over 75000 ms linear, infinite, so movement is a slow constant drift with no easing, pause or bounce. The marquee is decorative for assistive technology: provide the client list once as visually hidden text and mark the duplicated half aria-hidden. Under reduced motion the track is static and horizontally scrollable instead.

## §6 Featured news

On a pale mist wash, a "Featured news" section presents one lead story as a wide two-part block: a photographic placeholder panel labelled "News photograph — riders checking a departure board" occupying roughly three fifths of the width, and beside it an eyebrow "News", the headline "Northbeam and Harborline Transit launch next-generation mobile app and digital rider tools" at about 1.875 rem, a two-line summary — "New real-time tracking, trip planning, and integrated rider tools for the region's busiest network." — and a square ink button "Read more". The whole block is one link; hovering slides the button's arrow and cross-fades the button colours over 300 ms linear, and the image panel scales very slightly, transform over 300 ms ease-in-out, clipped by its frame. Under the block, a "See all our news" text link with arrow. Only this single story is shown; do not build a news grid, dates, categories or pagination.

## §7 Featured work

The longest section, headed "Featured work" with the short rule, contains five case-study blocks stacked with large vertical gaps. Each block pairs a full-height photographic placeholder panel with a text column, alternating sides: image right then image left, and on desktop the text column overlaps the panel edge slightly with a negative margin so the composition feels editorial rather than gridded. Each block sets its own accent through a custom property — mid grey `#6b6b6b`, pure black described in words, slate `#5f7b8e`, near-black `#1f1f1f`, and harbour navy `#003661` in that order — and the accent colours the block's button fill and border and its short rule. Each block contains an eyebrow naming the sector, a project title at about 2.45 rem, a one- or two-sentence fictional summary, and a square button "Learn more" filled with the accent and white label; hovering cross-fades background, border and label colour over 300 ms linear, and the arrow inside nudges right over 300 ms ease-in-out.

The five fictional projects, in order: "Harborline Mobile App and Rider Tools" — next-generation digital rider tools for a regional transport authority, placeholder labelled "Case photograph — phone showing a live departure list". "Metrofare Website" — the design and build of the website for a city's new payment system, placeholder labelled "Case photograph — contactless card reader on a gate". "The Linen House" — custom commerce made simple for a home-textiles retailer, placeholder labelled "Case photograph — folded linen in natural light". "Alder & Voss" — celebrating 125 years with a new look and digital home for a law partnership, placeholder labelled "Case photograph — stone facade with tall windows". "Kestrel & Hart" — a bold new strategy, brand, and website for a leading law firm, placeholder labelled "Case photograph — partners in a glass meeting room". After the fifth block, a centred square outline button "See all our work". On mobile every block stacks image above text with no overlap, and buttons stretch to a comfortable touch height while keeping square corners.

## §8 Footer

The footer is a solid ink panel with white text. Its upper half is a large invitation at roughly 2.9 rem book weight: "Looking for new opportunities, partnerships, or just want to say hi?" followed by a line "Let's talk" as an underlined link, the fictional email `hello@northbeam.example`, phone `+1 555 014 2200`, and the fictional address "418 Meridian Avenue, Suite 704, New York, NY 10001" — treat the address as invented copy, not a real location. A row of four small social icons drawn as simple inline glyphs links to `https://social.example/northbeam` and similar `.example` destinations, each icon cross-fading colour over 300 ms linear on hover. The bottom row carries "© 1999–2026 Northbeam Digital Partners. All rights reserved." on the left and a "Terms & conditions" link on the right, separated from the invitation by a hairline in muted white. Footer links underline on hover over 300 ms linear; nothing in the footer animates on scroll.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Timings below are measured; anything not observed is marked not recorded rather than estimated.

| Trigger | Element | Effect | Duration | Easing | Delay / repeat |
|---|---|---|---|---|---|
| Page load | Hero headline | Fade in and rise 2 rem to rest, position settled by 60% | 2600 ms | ease | 750 ms delay, once, fill both |
| Page load | Hero supporting line with typewriter | Same fade-and-rise | 2600 ms | ease | 1000 ms delay, once, fill both |
| Page load | Hero call to action | Same fade-and-rise | 2600 ms | ease | 1250 ms delay, once, fill both |
| Ambient | Rotating hero backdrop image | Continuous rotation from a 42 degree offset, centred | 750000 ms | linear | Infinite |
| Timer | Hero slideshow panels | Opacity cross-fade between photographic panels | 1400 ms | ease | Repeats per slide; interval not recorded |
| Ambient | Typewriter cursor | Blink, visible at cycle ends, hidden at midpoint | 1200 ms | ease-in-out | Infinite |
| Ambient | Client logo marquee track | Translate 0 to −50% of track width, seamless loop | 75000 ms | linear | Infinite |
| Hover / focus | Buttons (fill, border, label) | Colour cross-fade | 300 ms | linear | — |
| Hover | Text links and nav links | Underline / colour change | 300 ms | linear | — |
| Hover | Arrows in links and case blocks | Slide right a short distance | 300 ms | ease-in-out | — |
| Hover | Client wordmarks | Greyscale filter lifts to full ink | 300 ms | ease | — |
| Hover | News image panel | Slight scale inside clipped frame | 300 ms | ease-in-out | — |
| Scroll | Header show/hide | Vertical transform | 600 ms | ease-in-out | — |
| Scroll | Header background | Transparent to solid white | 600 ms | linear | — |
| Click | Hamburger bars to close cross | Bars move, fade and rotate into a cross | 75 ms | ease and cubic-bezier(0.215, 0.61, 0.355, 1) | 120 ms delay on rotate/fade axes |
| Click | Hamburger cross back to bars | Reverse morph | 75 ms | ease and cubic-bezier(0.55, 0.055, 0.675, 0.19) | 120 ms delay on move axes |
| Click | Full-screen menu overlay | Fade and settle | 300 ms | ease-in-out | — |
| Hover / focus | Hero pause/play chip | Opacity change | 200 ms | ease | — |
| Breakpoint change | Centred container | Max-width adjustment | 300 ms | ease-in-out | — |
| Scroll into view | Section headings, industry entries, case blocks | Entrance animation | not recorded | not recorded | No scroll-triggered entrance was observed; content is simply present |
| Typewriter | Sector word typing/deleting speed | Character-by-character swap | not recorded | not recorded | Cursor blink is measured; typing cadence is not |
| Weather-style slide swap | Small sliding text element observed in stylesheet only | Transform and opacity swap | 700 ms | ease | Present in measured styles; exact on-page role not recorded |

No spinner, loader or consent-related motion exists in this specification, and none should be added. The very slow backdrop rotation and marquee are ambient drift; keep them linear and constant, never eased at the loop point.

## Responsive

Measured breakpoints cluster at 36 em, 48 em, 64 em and 80 em, with max-width companions just below 48 em and 64 em. Below 48 em the hero headline drops to its smallest step, the supporting line wraps under the typewriter word without shrinking the cursor, industries and case blocks stack in a single column with image above text, the news block stacks panel above copy, the marquee keeps drifting at the same 75000 ms period, and the footer invitation steps down while contact lines stack. Between 48 em and 64 em, case blocks remain stacked but with wider text measure, and industries form two columns. At 64 em and above, case blocks alternate with the slight text-over-image overlap, industries form one row of four, and the news block sits side by side. The header never gains horizontal navigation at any width — Menu remains the sole control — and the announcement strip truncates rather than wraps. Touch targets for Menu, pause/play and all buttons stay at least 44 px tall on small screens. Exact intermediate behaviour between the measured breakpoints was not separately verified; interpolate conservatively and keep the single-column order identical to reading order.

## What does not exist

There is no pricing, no services price list, no team grid or staff photographs, no testimonial carousel, no statistics counters, no blog index, no search, no language switcher, no dark-mode toggle, no map, no contact form, no newsletter signup, no cookie or consent banner, no chat widget, no video player, no audio, no parallax scrolling beyond the ambient hero drift, and no scroll-triggered reveal animations. The menu overlay, hero, industries, marquee, single news story, five case blocks and footer are the entire page. Do not add sections to fill space.

## Build

Build a single static page with semantic landmarks: announcement strip, header with nav overlay, main containing hero, industries, clients, news and work sections in that order, then footer. Use one stylesheet with custom properties for the seven palette colours and a per-block accent property, and a small script for four behaviours only: the slideshow cross-fade timer with pause/play, the typewriter word cycle, the menu overlay with focus trap and Escape handling, and the header hide-on-scroll-down / show-on-scroll-up with its solid-background state. The marquee, backdrop rotation, cursor blink and hero entrance are pure CSS animations using the durations and easings in §8A. Placeholder media are divs with role img and an aria-label matching their visible label. All interactive elements are real links or buttons, visible focus outlines are kept, and colour contrast of white on ink and ink on white is preserved at every size. No external fonts, icon libraries, frameworks or trackers are required; a system humanist sans stack is an acceptable rendering of the type character described in §1.

## Verify

Check that the hero entrance runs once with 750 ms, 1000 ms and 1250 ms delays over 2600 ms and leaves text fully opaque; that the slideshow dissolves over 1400 ms and truly stops, backdrop included, when paused; that the typewriter cycles all four sector words with a blinking cursor and stops under reduced motion; that the marquee loops seamlessly with no jump at the −50 percent point; that Menu opens the overlay, morphs the icon, traps focus, and closes on Escape returning focus; that the header hides and returns over 600 ms and turns solid after scrolling; that each case block recolours only its own button and rule; that hover states complete in 300 ms with no bounce; that at 390 px wide nothing overlaps, truncates awkwardly or scrolls horizontally; and that no banner, pop-up, form or extra section has crept in.
