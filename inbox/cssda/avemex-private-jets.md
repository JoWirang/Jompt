---
title: Alto Meridian Charter
sourceUrl: https://avemex.com.mx
siteType: Landing Page
author: tole
tags: aviation, charter, aircraft, services, luxury
---

# Alto Meridian Charter

## Role

You are a senior front-end designer and developer building a polished, single-screen marketing homepage for a fictional business-aviation company. The experience should feel calm, expensive, and editorial: full-bleed aircraft photography, a refined serif voice, restrained gold accents, and almost no visible chrome beyond navigation, a vertical slide indicator, and a slim contact footer.

## Goal

Recreate the structure, layout, visual hierarchy, interactions, and motion of the reference homepage as a fictionalised replica. The page is essentially one viewport-tall, looping story slider. Each slide promotes one service line — aircraft sales, maintenance, ground support, charter, the company itself, and an anniversary message — while the header offers the full service menu and two informational overlays cover passenger guidance and safety credentials. A visitor should understand within seconds that this is a premium aviation operator and be able to reach any service, a phone number, or social profiles without scrolling.

## Rules

- Use only fictional brand names, people, organisations, copy, phone numbers, and links. Email and web links must use the `.example` suffix, for example `hello@altomeridian.example` and `https://altomeridian.example/contact`.
- Never use real company, manufacturer, certification-body, place, or product names from the reference.
- Use labelled placeholder boxes for every photograph, logo, flag, badge, and icon image. Do not hotlink or reproduce real imagery. Placeholder labels should describe the intended image, such as `[Placeholder: light aircraft on a sunlit apron, three-quarter front view]`.
- Do not add a cookie or consent banner of any kind.
- Do not invent prices, fleet statistics, dates, or performance figures. The only number-led message is the fictional anniversary slide described below.
- Keep the homepage to one viewport height. There is no long scrolling article, pricing table, booking form, testimonial wall, or news grid on this page.
- All motion timings must follow §8A exactly. Where §8A says "not recorded", choose a subtle implementation but do not present an invented duration as measured fact in comments or documentation.
- Preserve keyboard and touch access to the slider and menu even though the visual design is minimal.

# Replica Specification

## §1 Palette and type

Measured colours, and the only hex values to use:

- `#FFFFFF` — primary text on photography, header links, slide headlines, and the page-transition wash.
- `#000000` — photographic shading, text shadow, and deep contrast areas.
- `#CAB193` — muted champagne gold for the menu button, rules beside overlay headings, and small accents.
- `#C2AF8F` — softer antique gold for navigation hover text and the large introductory wordmark shadow.
- `#F1D382` — pale gold bar preceding each "View more" link.
- `#332B20` — very dark warm brown for the opened navigation panel and active menu button.
- `#2A2A2A` — near-black warm grey for overlay body copy on light backgrounds.

Photography supplies most of the colour. Over each image lay a gentle vertical gradient that is transparent through the upper half and darkens toward the bottom, plus a soft dark text shadow behind headlines so white type remains legible. The header itself sits over a top-down dark-to-transparent gradient. Avoid saturated UI colour entirely; gold is an accent, never a large fill except for the compact menu button.

Typography is a two-voice system. Headlines, navigation links, and the introductory wordmark use an elegant, high-contrast serif with classical proportions, set in normal weight rather than bold. Slide headlines are large — around 48px on desktop with a tight 1.2 line height — while navigation is small, around 13px, also in the serif. Body copy, buttons, overlay text, and footer details use a clean geometric-humanist sans-serif. "View more" links are bold, uppercase, about 14px, with very wide letter spacing of roughly 6px. Supporting slide text, where shown, is about 18px sans with generous 1.67 line height. Overlay headings return to the serif at about 24px, with a short gold rule above them; overlay paragraphs are about 14px sans with a relaxed double line height. The overall impression is a luxury brochure, not a technology dashboard: sentence-case serif headlines, widely tracked uppercase micro-labels, and plenty of empty photographic space.

## Header and navigation

The header is absolutely positioned over the slider, full width, about 120px tall on desktop with roughly 30px vertical and 50px horizontal padding. On the left sits the fictional wordmark as a labelled placeholder box, no wider than about 120px. The primary navigation is centred and wraps if needed. Its fictional labels are: Home; Aircraft Management; Aircraft Sales; Maintenance and Parts; Ground Support; Charter Flights; About Us; Safety; Passenger Information; Contact. Links are white serif text with generous vertical padding, separated by a hairline underline treatment, and carry a soft shadow over photography. On hover, link text shifts to antique gold while a tall, faint panel fades in behind the link.

At the far right are two compact controls: a small language/flag placeholder and a square champagne-gold hamburger button fixed to the top-right corner. The hamburger uses a classic three-line icon that morphs into a close state. Activating it opens the navigation as a fixed panel in dark warm brown. On wide screens the panel occupies roughly the right-hand third of the viewport and runs the full height, with links stacked large, left-aligned, and generously padded. On smaller screens the panel widens, ultimately covering the full screen. The active hamburger button darkens to the same warm brown so it reads as part of the panel. Menu links remain the same fictional service labels; Safety and Passenger Information open the informational overlays described below instead of navigating.

## Full-screen story slider

The entire homepage below the header is one horizontal slider, exactly one viewport tall and full width, with no visible page scroll. It loops endlessly, advances automatically, responds to mouse-wheel input, and can be driven by clicking the pagination bullets. The bullets sit in a vertical column near the right edge, vertically centred, small and unobtrusive, with the active bullet distinguished by opacity or fill. A slim scrollbar element may exist in the markup but should not compete visually with the bullets.

There are six slides. Every slide is a full-bleed photographic placeholder with `cover` cropping and centred focal point. Inactive slide artwork is scaled up to about 1.5 times; as a slide becomes active its artwork settles back to natural scale, producing a slow, cinematic push-in/pull-back feeling rather than a hard cut. A content block sits left-aligned within the slide, vertically centred, padded by about 50px on desktop, and constrained to roughly 760px wide. Each slide contains a large serif headline, an optional short sans paragraph, and — except for the closing anniversary slide — a "View more" link preceded by a 50px-wide, 5px-tall pale-gold bar. On hover that bar turns white. Supporting paragraphs are part of the composition but visually subordinate; on some slides they may be hidden so the headline and link carry the slide alone. Keep the left third of each photograph comparatively calm so type remains readable.

The six fictional slides are:

1. **Authorised sales partner.** Headline along the lines of "Alto Meridian, authorised sales partner for a new generation of light aircraft." Supporting copy explains that a dedicated sales and client-care team supports owners from first enquiry through delivery and beyond. Placeholder: a sleek light aircraft in bright hangar light. "View more" link to a fictional aircraft-sales page.
2. **Service centre.** Headline celebrating a maintenance centre with extensive avionics-upgrade experience. Supporting copy is a single confident line about upgrades, inspections, and return-to-service care. Placeholder: technicians working beneath an opened engine cowling. "View more" link to fictional maintenance services.
3. **Ground support.** Headline simply "Ground support." Supporting copy describes an alliance with a fictional handling partner providing ramp, passenger, and crew support for corporate and business flights across the region. Placeholder: a ground crew member marshalling an aircraft at dusk. "View more" link to fictional ground-support services.
4. **Charter flights.** Headline "Charter flights." Supporting copy invites visitors to book a personalised flight by package or by event from a modern, well-kept fleet. Placeholder: a calm cabin interior with cream leather seats. "View more" link to fictional charter services.
5. **About the company.** Headline "About us." Supporting copy is deliberately minimal — a single short line about people, craft, and care. Placeholder: a group portrait of fictional crew and engineers in front of a hangar. "View more" link to a fictional about page.
6. **Anniversary.** Headline is a hashtag-style anniversary mark for the fictional brand, such as "#40AltoMeridian". Supporting copy states that the company marks forty years as a reference point in business aviation. This closing slide has no "View more" link. Placeholder: an aircraft silhouette against a warm evening sky.

Slide changes are horizontal. The outgoing and incoming photographs move together as one track while the newly active artwork performs its slow scale settle, so the page feels like a filmstrip of brochure covers rather than a web carousel with cards or arrows. There are no arrow buttons, thumbnails, progress bars, or slide counters.

## Passenger-information overlay

Choosing Passenger Information opens a light modal overlay above the slider. It has a small close control marked "×" in a corner, a serif heading "Passenger information", and a gold rule accent. The body is a formal, lettered list of fictional guidance covering, in order: crew duty and rest rules that prevent pilot fatigue; baggage limitations; prohibited sharp or dangerous articles; hazardous materials such as solvents, lithium batteries, dry ice, and infectious substances; limits on airport and heliport selection; general technical information about the aircraft; weather considerations; onboard service; health and sanitation conditions; and carriage of minors under company policy and applicable regulation. A short privacy notice follows, naming a fictional company and fictional address, explaining who is responsible for personal data, and linking to a fictional privacy document at an `.example` address. Body text is small, justified in places, and set in the near-black warm grey. The overlay scrolls internally if its content exceeds the viewport; the slider behind it does not move.

## Safety overlay

Choosing Safety opens a similar light modal with a close control and the serif heading "Safety". Its content presents fictional safety credentials in stacked blocks, each pairing a labelled badge placeholder with a short paragraph. Include four credential blocks: an international safety-audit standard described as among the most respected in business aviation; a second-stage operational safety standard presented as best practice for commercial aircraft operations; a global operator-rating programme whose rated operators are continuously monitored; and a safety-management-system certification from a fictional civil-aviation authority. Badge placeholders should be contained within roughly 100px-tall boxes, aligned beside their text with a thin gold vertical rule separating badge from copy. Keep the tone factual and restrained; do not use real certification names, logos, or authority names.

## Success message

A small centred confirmation dialog exists for form submissions elsewhere in the journey: a heading "Success", one line confirming that a form has been sent successfully, and a single acknowledgement button. It is not visible on first load and should not be triggered by anything on the homepage itself; include it only as a reusable hidden component if the build needs parity.

## Footer contact strip

A minimal footer overlays or sits immediately beneath the slider's lower edge. On the left, a telephone link pairs a phone icon placeholder with a fictional number such as +1 (555) 010-2400, set with wide letter spacing; the number text may hide on medium and smaller screens, leaving the icon. On the right, a short row of icon links covers a photo-sharing profile, a professional-network profile, and email at `hello@altomeridian.example`. Icons are simple line glyphs in white or gold, evenly spaced, with no labels, boxes, or background bar. The footer must never cover the slide headline or the "View more" link.

## §8A Motion Table

Evidence priority used here: rendered motion first, then measured style values, then script literals. Anything not observed is marked "not recorded" and no duration has been invented for it.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Automatic advance, pagination click, or mouse wheel | Slider track | Horizontal slide change to the next or selected story; the slider loops | 1200ms | ease | Rendered |
| Slide becomes active | Slide artwork | Scale settles from about 1.5 to 1 while the slide is shown | 1000ms | ease-in-out | Rendered |
| Idle on a slide | Slider | Autoplay waits before advancing | 5000ms delay | not recorded | Script literal |
| Hover | "View more" gold bar | Bar background changes from pale gold to white | 250ms | not recorded | Measured style |
| Hover | Header navigation link | Faint backing panel fades in behind the link; link text turns antique gold | 450ms | ease | Measured style |
| Click | Hamburger button | Three-line icon morphs toward its close state | 150ms | cubic-bezier(0.645, 0.045, 0.355, 1) | Rendered, measured style |
| Click | Hamburger button | Navigation panel fades in or out | not recorded | not recorded | Script behaviour only |
| Open | Passenger-information or safety overlay | Overlay fades in | 800ms | not recorded | Measured style |
| Overlay content enters view | Overlay badge and content images | Images fade from transparent while holding a slight 0.9 scale, staggered one after another | 2000ms each, 300ms stagger | Back ease-out | Script literal |
| Page load | Large introductory wordmark | Wordmark remains, then fades out after a pause | 5000ms delay; fade duration not recorded | not recorded | Script literal |
| Click | Any internal link | A full-screen white wash sweeps upward as a page-exit transition, then navigation occurs | 2400ms wash; navigation after 600ms | ease | Rendered, measured style, script literal |
| Page load | Loading canvas layer | Background colour cycles continuously while the page prepares | 2400ms, repeating | ease | Rendered |
| Resize or orientation change | Slider and header | Layout adapts to the new viewport | not recorded | not recorded | Not observed as an animation |

No parallax, scroll-jacking beyond the slider's wheel handling, cursor follower, marquee, or text-splitting animation should be added; none was observed. Reduced-motion preferences should disable autoplay and the artwork scale settle while keeping pagination and menu fully usable.

## Responsive

The layout was verified at a desktop viewport of 1440×900 and a mobile viewport of 390×844; intermediate widths were not separately recorded, so treat the breakpoints below as design guidance rather than measured fact. On desktop the header is about 120px tall, navigation sits centred in the header, slide content is padded by about 50px and capped near 760px, and headlines are around 48px. As width narrows, header padding and height shrink (about 60px tall with 20px padding on small screens), the wordmark stays left, and navigation moves entirely into the hamburger panel. That panel grows from roughly a third of the screen on wide displays to full-screen on phones, with larger stacked links. Slide content padding drops to about 20px, headlines reduce to roughly 1.3rem, supporting text to about 0.9rem, and the vertical pagination column remains near the right edge within thumb reach. The footer phone number hides on smaller screens, leaving its icon, while social and email icons remain. Overlay content stacks, badge boxes stay contained, and long passenger-information text scrolls inside the overlay. The slider remains exactly one viewport tall at every size, with photographic placeholders centre-cropped.

## What does not exist

- No cookie or consent banner, popup offer, newsletter capture, or chat widget.
- No booking engine, flight-search form, date picker, or price display.
- No fleet catalogue, aircraft specification tables, or downloadable brochures on the homepage.
- No testimonials, client logos, statistics counters, awards strip, or news and blog section.
- No long-form scrolling content below the slider; the homepage is a single screen.
- No slider arrows, thumbnails, progress bar, or slide counter.
- No dark-mode toggle, search box, account login, or language dropdown beyond the small flag placeholder.
- No video background, animated headline text, marquee, or cursor effects.

## Build

Build a single-page front end with semantic landmarks: a header containing the wordmark placeholder, primary navigation, flag placeholder, and hamburger button; a main region containing the six-slide slider; two modal overlays for passenger information and safety; a hidden success dialog; and a footer contact strip. Implement the slider with a looping horizontal track, autoplay with a 5000ms delay, clickable vertical pagination, mouse-wheel advancement with sensible throttling so one gesture moves one slide, and touch swipe support. Apply the active-slide artwork scale settle in CSS so it stays smooth and can be disabled for reduced motion. The hamburger toggles the navigation panel and its own active state, traps focus while the panel or an overlay is open, closes on Escape, and returns focus to the control that opened it. Internal links trigger the white page-exit wash before navigating. Use labelled placeholder boxes with descriptive text and appropriate aspect ratios for all imagery, and ensure text contrast over placeholders matches the intended photographic treatment. Keep the visual system to the seven measured colours and the two type voices described in §1; do not introduce additional brand colours, gradients beyond the photographic shading, or decorative shapes.

## Verify

Check the finished page at 1440×900 and 390×844. Confirm the homepage fills exactly one viewport with no page scroll, all six slides loop in order, autoplay advances after the recorded delay, pagination bullets and mouse wheel change slides, and the active artwork performs its slow scale settle. Confirm the hamburger opens and closes the dark navigation panel at both sizes, Safety and Passenger Information open their overlays with working close controls and internal scrolling, and the footer phone and icon links remain reachable without covering slide content. Hover every navigation link and "View more" link to confirm the gold treatments, click an internal link to confirm the white exit wash, and test keyboard-only operation of the menu, slider, and overlays. Finally, search the build for any real brand, manufacturer, place, or certification names, any non-`.example` email or web link, any invented price or statistic, and any hex colour outside the seven measured values; all such searches must come back clean.
