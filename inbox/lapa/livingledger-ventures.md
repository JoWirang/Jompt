---
title: Living Ledger Ventures
sourceUrl: https://www.superorganism.com/
siteType: Finance
author: tole
tags: venture capital, biodiversity, portfolio, nature tech, editorial
---
# Living Ledger Ventures

## Role
You are a front-end developer recreating a single long scrolling homepage for a fictional early-stage venture firm that funds companies restoring living systems. Build the page exactly as specified below, with invented copy, invented people, invented portfolio companies, and labelled placeholder boxes wherever photography, video, logos, or portraits would sit.

## Goal
A visitor should understand within one screen that this firm backs founders whose businesses make ecosystems healthier, then scroll through its three investment theses, a large portfolio grid, the team, a mentor network, a profit pledge, and three closing calls to action. The mood is calm, monumental, and nature-led: full-bleed moving landscapes, very large light-weight headlines, soft pastel section bands, huge rounded corners, and quiet pill-shaped controls. Nothing should feel like a dense financial dashboard; there are no charts, tables, tickers, or fund-performance figures anywhere on the page.

## Rules
- One page only. Every control either scrolls within the page, opens a mail link, or points to a fictional `.example` address.
- Use only the seven measured colours listed in §1. Do not introduce additional hex values; shadows and overlays are described in words and may use translucent black or white derived from those colours.
- Media are labelled placeholder boxes with a short caption of what the image or video shows, for example `[Placeholder video: mist rolling over a wetland at dawn]`. Never hot-link real photography.
- No cookie or consent banner, no pop-up, no chat widget, no newsletter modal.
- Motion timings come only from §8A. Where §8A says "not recorded", keep the effect static or use a plain instant state change rather than inventing a duration.
- Keep the wide letter-spaced uppercase micro-labels, the oversized light headlines, and the stacked pastel sections with sticky bottom headers; those three devices carry the identity.

# Replica Specification

## §1 Palette and type
Measured colours, and the only hex values allowed in the build:

- Near-black warm ink `#181610` — portfolio section background, portrait backing, primary text on light bands.
- Deep bark brown `#342b19` — mentor tiles, footer text, secondary-button hover fill, hairline borders.
- Pale grey-green `#e9eaec` — hero headline text over video, text on bark-brown hover states.
- Warm cream `#fff7ef` — mentor section background.
- Palest leaf green `#f2fbed` — pledge section background.
- Soft mint `#def2ef` — investment-approach section background.
- White `#fff` — header band, footer background, text on the near-black portfolio band.

Type is described by character, not by name. Display headlines use a light-weight humanist sans with tight letter-spacing (about −0.03em) and a line-height near 1.0, set very large: the hero line is viewport-scaled at roughly 8vw, and section mega-headlines sit near 7.5rem on desktop, stepping down to 5rem and then 3rem. Eyebrow labels, tags, names, and roles use a wide, geometric, all-caps sans with generous letter-spacing at 0.75–0.875rem. Body copy is a neutral sans at 1rem–1.25rem with relaxed leading; card descriptions reach 1.25rem on desktop. Buttons are uppercase, small, and pill-shaped with a fully rounded radius. Corner radii are consistently generous: 2.5rem on large cards and images, 2rem–1.5rem as the viewport narrows, and full pills on tags and buttons. The root font size scales fluidly with viewport width on large screens and settles at 1rem at tablet widths and below.

## §2 Header and hero
The page opens on a white band. A slim absolute header sits over the top with 5% side padding: an empty left cell, a centred wordmark placeholder about 20vw wide on desktop (15rem, then 12rem, then 10rem at narrower widths), and a right-aligned outlined pill button reading "We're hiring" that links to `https://jobs.livingledger.example`. There is no conventional navigation menu, no hamburger, and no list of section links; the hiring pill is the only header control.

Below the header, the hero fills the viewport height and sticks to the top while the next section scrolls over it. Inside, an inset video panel with 1vw side margins and 4rem top corners (3rem, then 2rem, at smaller widths) plays a looping placeholder landscape film under a translucent black wash. Centred over it, in pale grey-green, is the headline "We can do more than co-exist." with the final words wrapped as an inline block so they can move as one unit, followed by the supporting line "For those with wild ambition." and a short paragraph: "Living Ledger is the first venture firm dedicated to biodiversity. We work with founders bold enough to imagine an abundant future for humans and nature alike." The hero text block is capped near 71vw. A second placeholder video layer of drifting cloud, blended in screen mode and pulled up over the hero's lower edge with a large negative top margin, softens the transition into the white band below, where a wide bottom wordmark placeholder sits with generous top margin. Scrolling is smoothed with a gentle inertial glide (see §8A); anchor jumps should still land correctly.

## §3 Investment approach
This section sits on the soft mint band. A sticky header strip pinned to the bottom of the viewport carries the mega-headline "Approach" and the line "Nature runs through our entire economy. Our investment strategy does too." As the reader scrolls, the content sheet slides over the sticky strip, so the headline appears to be covered by the section itself; repeat this sticky-bottom-header device for the portfolio, mentor, pledge, and footer sections, each tinted to match its band.

Three thesis blocks follow, each a wide row with a large rounded image panel (about 60% of the row width, aspect ratio near 1.85:1, 2.5rem radius, deep soft shadow) beside a narrower text column of about 20.625rem; the middle block reverses direction. Each image is a placeholder nature photograph with a cut-out animal or plant subject layered over it, captioned accordingly. The three fictional theses are:

1. "Pressure Points" — "The industries most responsible for habitat loss are the ones that most need reinvention. We look for startups with new ideas to slow and reverse the drivers of decline." Interest-area tags: Agriculture, Circular Economy, Cities, Invasive Species, Pollution.
2. "Climate × Biodiversity" — "Biodiversity and climate are intrinsically linked, and we invest in technology-driven solutions that are win-wins for both." Tags: Adaptation, Forests, Measurement, Oceans, Soil, Wildfire.
3. "Enabling Tech" — "Remote sensing, genomics, drones: conservationists have always put technical innovation to work. We invest in the next generation of breakthroughs." Tags: AI, Biomanufacturing, Genomics, Remote Sensing, Robotics, Fintech.

Tags are small pills with a barely-there bark-brown tint, 0.5rem by 1rem padding, wrapping with 2px column and 4px row gaps under an "INTEREST AREAS" micro-label. Rows are separated by about 8rem of vertical space on desktop.

## §4 Portfolio
The portfolio section inverts to the near-black band with white text. Its sticky header carries the mega-headline "Portfolio" and the line "From fungi to fintech, we back pre-seed and seed startups that are literally changing the world." Below, a three-column grid (2.5rem column gap, 4rem row gap) holds twenty-four fictional company cards plus a closing call-to-action cell. Each card is a 3D flip card: the resting face is a rounded placeholder image (2.5rem radius) with a logo placeholder and the company name in wide uppercase type; on hover or focus the card flips to a deep olive-brown back face (describe the colour in words; do not add a hex) carrying the logo, a one-line description at 1.25rem, and its thesis label. The whole card is a link to a fictional `https://company-name.example` address, with a small arrow glyph that slides sideways on hover (see §8A). Invent twenty-four plausible nature-tech companies across the three theses — for example a land-data platform, a satellite-imaging service, an enzyme maker that breaks down pollutants, a modern timber marketplace, a forest-drone operator, a seaweed-materials studio, a bird-detection audio network, and an autonomous ocean-robotics team — each with a one-sentence description. Three cards may be labelled "Stealth" with only a thesis and a vague line, mirroring the restraint of a real early-stage portfolio. The final grid cell reads "STARTING SOMETHING NEW?" with a "Contact us" pill linking to `mailto:hello@livingledger.example`.

## §5 About and team
A white section introduces the firm: mega-headline "About Us" and the paragraph "Our mission is to find and supercharge founders taking on the planet's most important work. Together, we bring networks and over two decades of experience across conservation, venture, and startups." Five team portraits follow in a row on desktop, the first two slides wider than the rest. Each portrait is a 5:4 rounded placeholder (20px radius) on the near-black backing, with the person's name in wide uppercase type, their role beneath, and a short biography that rests translated down and transparent, rising into view over a dark gradient overlay when the portrait is hovered; hovering one portrait also dims the others to quarter opacity (see §8A). Invent five fictional people with roles such as Managing Director, Managing Director, Senior Associate, Head of Ecosystem, and Senior Associate, each with a two-sentence biography spanning conservation, venture, and operating experience, plus small social-icon placeholder links that fade on hover. At tablet width and below the row becomes a swipeable carousel with previous/next arrow buttons and click-to-slide behaviour.

## §6 Mentors
The mentor section sits on the warm cream band with a sticky header reading "Mentors" and the line "Spanning conservation and entrepreneurship, our mentor network provides on-demand connections and advice for portfolio founders." Below, two endless marquee rows of square bark-brown tiles (12.5rem on desktop, 2.5rem radius) drift horizontally in opposite-feeling loops; each tile shows a mentor's organisation logo placeholder, and on hover the tile widens to about 25.5rem while the logo fades out to reveal the mentor's name and title in white. Hovering a row pauses its drift, and it resumes shortly after the pointer leaves (see §8A). Invent roughly twenty-eight fictional mentors with names, titles, and organisations across conservation science, marketplaces, finance, and media; the list is duplicated in the markup so the loop is seamless, and the duplication must be hidden from assistive technology. The marquee must respect reduced-motion preferences by stopping entirely.

## §7 Pledge and footer
The pledge section, on the palest leaf-green band, is a centred full-height panel: a giant "10%" figure, the headline "A pledge to nature", and the line "We've pledged 10% of our profits to future conservation efforts." with a "Learn more" link to `https://livingledger.example/pledge`. Its sticky header occupies a 16:9 area on desktop and a full viewport height on smaller screens.

The footer returns to white. Three outlined cards (1px bark-brown border, 2.5rem radius, centred text) sit in a row: "Nature-curious?" with a newsletter line and a "Sign up" pill linking to `https://newsletter.livingledger.example`; "Starting something new?" with a founder line and a "Get in touch" pill to `mailto:hello@livingledger.example`; and "Ready to make a change?" with a hiring line and an "Explore jobs" pill. Above the cards, a centred email line shows `hello@livingledger.example` in large type, and a newsletter email input with a 2rem centred placeholder that clears on focus and returns on blur, paired with a pill submit button. A very wide placeholder landscape image (about 105vw, capped near 1600px) overlaps the footer with large negative margins so it bleeds into the sections above and below. The bottom bar carries "Proudly based in Alder Bay & Northfield" on the left, small legal links in the centre, social-icon placeholders on the right, and three credit lines — brand, website, photography — each linking to a fictional `.example` studio address. Legal and social links fade to half opacity on hover.

## §8A Motion Table
Timings below are measured; anything unobserved is marked "not recorded" and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Always running | Mentor marquee row one | Horizontal drift, translateX 0 to −50%, infinite | 90000ms | linear |
| Always running | Mentor marquee row two | Horizontal drift, translateX 0 to −50%, infinite | 60000ms | linear |
| Hover on marquee row | Marquee row | Drift pauses; resumes 200ms after pointer leaves | not recorded (state change) | not recorded |
| Hover on mentor tile | Tile | Width expands 12.5rem to 25.5rem | 400ms | ease |
| Hover on mentor tile | Tile logo | Opacity fades to 0, revealing name and title | 400ms | ease |
| Hover on team portrait | Portrait image | Opacity change; siblings dim to 0.25 | 500ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Hover on team portrait | Gradient overlay | Opacity fades in | 500ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Hover on team portrait | Biography block | Rises from translateY(10%) and fades in | 500ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Hover on secondary pill button | Button | Background, text colour, and outline transition to bark brown / pale grey-green | 200ms | ease |
| Hover on social or legal link | Link | Opacity fades toward 0.5 | 200ms | ease |
| Hover on portfolio card | Arrow glyph | Slides translateX to 100% | 300ms | ease-out |
| Hover on footer submit pill | Button | Colour and background invert | 300ms | ease (default) |
| Swipe / arrow, tablet and below | Team carousel | Slide transition, click-to-slide enabled | 500ms | not recorded |
| Scroll | Whole page | Inertial smooth scrolling, lerp factor 0.08 | not recorded | not recorded |
| Hover / focus on portfolio card | Flip card | 3D flip to description face | not recorded | not recorded |
| Scroll into view | Section headlines and images | Reveal behaviour | not recorded | not recorded |
| Always running | Hero and cloud placeholder videos | Looping playback with screen blend on cloud layer | not recorded | not recorded |

No spinner, preloader, or consent animation is part of the design; none should be added.

## Responsive
Breakpoints are measured at 991px, 767px, and 479px. At 991px and below: the hero headline steps to 5rem, the team row becomes a carousel, the portfolio grid drops to two columns, thesis rows tighten, and mentor tiles shrink toward 8rem squares that expand to about 20rem on hover. At 767px and below: the hero headline is 3rem, thesis rows stack vertically with full-width images, the footer cards stack in one column, the footer bottom bar stacks in reverse order, and the newsletter input type drops to 1.5rem. At 479px and below: the hero headline is 2.2rem within a 21rem measure, the portfolio grid becomes a single column, card radii shrink to about 1.5rem, the wordmark is 10rem wide, and the newsletter input is 1.25rem. The hero uses small-viewport height units on mobile so browser chrome does not crop it. Tablet behaviour between 768px and 991px is inferred from the measured breakpoints and the carousel switch at 991px; it was not separately rendered at an intermediate width, so keep that range a straightforward interpolation of the rules above. Touch devices get no hover states: portfolio descriptions must be reachable by tap or focus, mentor names must be readable without widening a tile, and team biographies must be visible or tappable.

## What does not exist
There is no navigation menu, search, login, fund-performance data, chart, pricing, blog index, article page, contact form beyond the newsletter input, map, chat widget, cookie banner, or modal anywhere in this design. There are no real company logos, real portraits, or real photography; every visual is a labelled placeholder. Do not add a second page, a team detail page, or a portfolio filter.

## Build
Build one semantic page: header, main with hero, approach, portfolio, about/team, mentors, and pledge sections, then footer. Use CSS custom properties for the seven colours, fluid type with clamp-style scaling that lands on the measured sizes, sticky positioning for the hero and each section's bottom header strip, a duplicated-list marquee driven by the two measured loop durations, hover/focus flip cards with preserved 3D transforms, and a small script for the team carousel below 992px, the sibling-dimming portrait hover, the marquee pause-and-resume, and the newsletter placeholder behaviour. Smooth scrolling may use a lightweight inertial scroller with the measured lerp, but must disable itself for reduced-motion users and never trap keyboard scrolling. All interactive elements need visible focus states; a 0.125rem solid outline with offset is the measured focus treatment, coloured from the palette.

## Verify
Check that: the hero fills the first viewport with the headline centred over the inset video panel; each pastel section's sticky header is covered by its own content sheet while scrolling; the three thesis rows alternate direction on desktop and stack on mobile; twenty-four portfolio cards flip on hover and focus and every link uses a `.example` address or the fictional mail link; hovering one team portrait dims the others and raises its biography over 500ms; both mentor rows drift at their measured durations, pause on hover, and resume after the pointer leaves; the pledge panel and three footer cards render with the measured radii; only the seven listed hex values appear in the stylesheet; no real brand, person, company, or place name appears anywhere; and at 390px wide nothing overflows horizontally and the team carousel arrows work.
