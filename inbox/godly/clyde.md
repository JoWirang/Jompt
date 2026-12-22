---
title: Aegisloop — Protection for the Whole Customer Journey
sourceUrl: https://joinclyde.com/
siteType: Tech & SaaS
author: agot
tags: protection platform, gradient marquee, stepped accordion cards, asset mosaic, expo easing
---

# Aegisloop — Protection for the Whole Customer Journey

## Role

You are a senior front-end engineer and motion designer building the homepage of a fictional product-protection platform. The reference is a bold, editorial software marketing page: an announcement bar, a header with two dropdown panels, an enormous serif hero headline over a dark ground with a glowing orb and a rotating asset mosaic, a gradient marquee of benefit sentences, stepped accordion cards explaining the platform, a statistics and study section, a second marquee, customer case-study cards with a quote slider, a demo request section, a partnerships band with a repeating call-to-action marquee, and a dense footer. Almost every movement on the page shares one expo easing curve and a 600ms duration, so the whole page feels like one instrument. You care about exact measured timing, the light and dark theme token pairs, and honest labelling of evidence.

## Goal

Build one self-contained homepage that recreates the reference structure and behaviour: announcement bar, header with product and resources dropdown panels, hero with staggered entrance and cycling mosaic, benefit marquee, three stepped cards that open as accordions with synchronised imagery, a study section with percentage figures, a claims marquee, three case-study cards with a quote slider and counter, a demo form section, a partnerships band, and a footer with five link columns. Every company, person, client, marketplace, figure, and sentence is invented for the fictional company in the title above. All photography, logos, and product imagery are labelled placeholder panels or inline drawings that keep the sizing and motion specified below; nothing is copied or hotlinked.

## Rules

- Invent every word of visible copy. Do not reuse any real company, person, client, marketplace, platform, review service, slogan, or sentence from the reference. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use labelled placeholder panels for every photograph, logo, and product image, for example a protected headphones photograph placeholder, keeping the aspect handling specified below. Client logos in the hero cycle are invented wordmarks set in type, not images.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence, for example by following it with a short clause. Write money-like figures as plain numerals with a unit word such as credits, with no currency symbol and no currency code anywhere on the page.
- Motion values in section 8A are measured, not decorative guesses. Implement them as written, including durations in milliseconds, delays, stagger steps, and easing curves. Each row is labelled by evidence source: CDP-rendered rows were recorded from real browser sessions that loaded the page, hovered the header, clicked controls, and scrolled; CSS-measured rows were read from the served stylesheets and the inline style block; JS-measured rows were read from served script behaviour such as cycling timers. The served script bundles contained no duration, ease-array, or stagger literals, so no row is labelled JS for timing values.
- Honest evidence note for the builder: a standard capture pass recorded 125 animation events and an interact pass that clicked header and step controls recorded 256 events, all genuine product motion with no consent, loader, spinner, or skeleton artefacts to exclude. The page never reached the load event inside the capture timeout because of slow third-party requests, so capture proceeded after the timeout with the page fully rendered; entrance rows were still recorded. The mobile viewport pass timed out on both attempts, so mobile sizes below are CSS-measured from the single 800px breakpoint rather than rendered, and are labelled that way.
- Reduced motion: the reference ships no prefers-reduced-motion branch in its served stylesheets, which is recorded honestly here; your build must add the global fallback in the Responsive section so marquees, cycling, and entrances stop for readers who ask for reduced motion.
- Keep the page self-contained: one HTML document, inline or bundled styles and scripts, no external asset files, no tracking, no analytics, and no network calls at runtime. Fonts may be loaded from a public font service or substituted with the free alternatives named in section 1. There is no video and no audio anywhere in this design; the served code contains no video element and no media files.

# Replica Specification

## §1 Palette and type

The page alternates dark and light themes through paired tokens. Measured values from the served custom properties and rendered computed styles:

- Light theme: primary ground #F6F6F4, secondary ink #000000, card #FFFFFF, hover wash #F0F0F0, tertiary ink black at 60 percent opacity.
- Dark theme: primary ground #000000, secondary ink #F6F6F4, card #262626, hover #262626, tertiary ink white at 50 percent opacity.
- Deep neutrals: #151515 section ground, #1A1A1A panel, #262626 card, #828282 muted text, #050505 near-black edge.
- Gradient trio: yellow #FEED7A, orange #FF8400 at 48.96 percent, purple #DF91F7, used as a horizontal gradient for marquee text and a vertical gradient for the hero orb and button sheens. A second purple #DF91FF appears in small accents.
- Card shadow token: 0 11px 12px black at 10 percent plus an inset 0 1px 5px white at 25 percent highlight, giving cards a lifted glass edge.
- Transparent variants of every theme colour exist for fades; use them instead of fading to a guessed colour.

Typography pairs a soft serif display with a grotesque sans and a compact grotesque for labels. Free alternatives: Newsreader or Fraunces for the serif display, Inter or Archivo for the grotesque, Archivo Narrow for the compact labels. Measured behaviour:

- Hero H1: serif, weight 400, 166.7px at a 1920px viewport, letter-spacing -5px, colour #F6F6F4 on the dark hero, line height tight near 0.95, set over two lines in the pattern of protect the whole customer journey, invented for your company. Type scales fluidly with viewport width in vw units throughout the reference; keep fluid scaling with sensible minimums.
- Section H2: serif, roughly 64px to 88px desktop, tight leading. Stepped-card titles and case-study headlines: serif 32px to 44px.
- Eyebrow labels: compact grotesque, uppercase, 13px to 15px, letter-spaced, in the pattern of seamless integration.
- Body copy: grotesque, 17px to 20px, line height 1.45. Navigation and buttons: grotesque 16px to 18px, weight 500.
- Marquee sentences: serif, large display size, gradient-clipped text on the upper line and solid ink on the lower line.
- Footer column headings: compact grotesque uppercase; footer links grotesque 16px.

Corners are large and soft: buttons are pills with radius near 0.83vw on desktop and 3.2vw on mobile, secondary buttons fully rounded at 26.67vw radius on mobile, cards radius near 24px. Separation is theme-ground changes and card edges, not hairlines, except in the footer and stepped cards where translucent rules divide rows.

## §2 Announcement bar and header

A slim announcement bar sits above the header with one centred sentence in the pattern of the fictional company is now part of a larger group, read the announcement, invented, with an arrow glyph. The header below it carries the invented wordmark left; centre navigation with two dropdown triggers in the pattern of product and resources, each a button whose underline and colour animate over 1000ms with the expo curve and whose active state is marked; right, a login link and a pill demo button. The product panel lists three invented offerings in the pattern of extended warranty, registration, and resolution, each with a one-line description. The resources panel lists four invented links in the pattern of blog, customer stories, partnerships, and documentation, plus two login links with outward arrows. Panels open with the 600ms transform and opacity transition of section 8A, over a dimming overlay that fades in at the same duration. On mobile the navigation collapses behind a menu button into a full-height panel listing the same entries. The demo button has a rotating sheen pseudo-element described in row 9.

## §3 Hero: orb, mosaic, and staggered entrance

The hero is a dark section, minimum height near one viewport. Left or centre, the enormous serif H1, one paragraph in the pattern of protection offered at checkout and after purchase across thousands of invented stores, with auto-renewing plans, shipping cover with tracking, and return protection from one platform, invented, and a pill demo button. Behind and beside the copy, a glowing orb filled with the vertical gradient, blurred at the edges, and an asset mosaic: a grid of product photograph placeholders and invented client wordmarks that cycle which cells are lit. Lit cells fade opacity over 600ms expo with per-cell delays in 150ms steps from 0ms to 900ms, so a wave of light crosses the mosaic each cycle; the cycle repeats on a timer of a few seconds and the step buttons below the stepped cards share the same rhythm. Client wordmarks cross-fade opacity over 600ms expo. On load, the whole page fades in through an is-loaded class on the root element, opacity over 1000ms expo, and hero blocks enter staggered: headline block at 200ms delay, case or mosaic block at 400ms, orb at 600ms, each transform and opacity over 600ms expo. There is no hero video, no search field, and no pricing in the hero.

## §4 Benefit marquee

Directly under the hero, a marquee band carries five short benefit sentences in the pattern of protection for the things they love, covered from origin to destination, hassle-free claims with instant payouts, end-to-end servicing, and top-ranked by reviewers, invented. The track duplicates its content and translates from negative offset to negative 100 percent minus offset over 44000ms linear, infinite, so motion is constant and seamless. Sentences are large serif; one line uses gradient-clipped text whose background position animates from 0 to 100 percent over the same cycle, the paired line is solid. The marquee pauses on hover in your build for readability, which is an accessibility addition recorded here, and stops entirely under reduced motion.

## §5 Stepped platform cards

A section headed by an eyebrow in the pattern of why the fictional company and a serif H2 in the pattern of merchants and customers love it, invented. Three stepped cards follow, each a row with a step button, a title, and an accordion body: global reach for effortless expansion, automated pricing and product recommendations, and fits any commerce setup, each with an invented paragraph and a demo link. Exactly one card is open at a time; opening animates the accordion content height from 0 to its natural height over 600ms expo, closing reverses it, using the measured open and close keyframes. Step buttons transition background-colour over 600ms expo between resting and current states. Beside the cards, a large image panel cross-fades between three photograph placeholders with opacity over 600ms expo, synchronised to the open card, and the mosaic wave of section 3 replays on each change with its 150ms stagger. A counter in the pattern of 00 of 03 tracks the open step. The cards auto-advance on a timer until the reader interacts, then stay under reader control. On mobile the image panel moves above the cards and each card stacks full width.

## §6 Study section and claims marquee

A light section with a serif H2 in the pattern of warranties increase sales and average order value, one paragraph describing an invented study with three percentage figures in the pattern of 78 percent, 82 percent, and 66 percent of shoppers, all invented, and a demo link with an outward arrow. Percentage numerals are large serif and count or fade in with the standard 600ms expo entrance when scrolled into view. Below, a second marquee repeats nine short claim sentences in the pattern of global cover from one platform, hassle-free claims, optimised protection at checkout, top promoter score, easy installation, automated pricing lifts conversion, top-rated reviews, reclaim third-party customers, and fewer support tickets, invented, using the same 44000ms linear track as section 4. The claims list appears three times in the track for seamless looping at wide viewports.

## §7 Case studies, demo, partnerships, footer

Case studies: three cards, each with a photograph placeholder, an invented client name in a headline in the pattern of with the fictional company, an invented sleep brand guarantees great rest, and a view-case-study link. Below, a quote slider shows one of three invented customer quotes at a time with a counter in the pattern of 01 of 03 and previous and next round buttons; quotes cross-fade and translate over 600ms expo, and the slider buttons carry the same rotating sheen as the demo button, 4000ms linear infinite on hover, with the previous button mirrored by scaleX -1. A small progress or index indicator tracks position.

Demo section: a serif H2 in the pattern of want to find out more, one sentence inviting the reader to schedule a demo, and a compact form with invented fields for name, work email, company, and store platform, plus a submit button. The form is presentational: submitting shows an invented confirmation message in place, with no network call. Field focus states transition border and background over 300ms ease-in-out, the one place that easing appears.

Partnerships band: a serif H2 in the pattern of let us grow together, one sentence about pre-built integrations and agency partnerships, two links in the pattern of see partnerships and become a partner, and a marquee repeating the demo call to action many times across the band at the standard marquee speed.

Footer: five link columns headed platform, resources, company, product, and social, each with three to five invented links, some with outward arrows; a data and privacy link; and a copyright line with an invented year and company name in uppercase. The footer sits on the dark theme with translucent column rules.

## §8A Motion Table

Evidence labels: CDP means rendered capture, CSS means served stylesheet or inline style block. The dominant easing is cubic-bezier(0.19, 1, 0.22, 1), the expo-out curve, stored as a custom property and resolved here. Implement every row; do not add extra states.

| # | Element and trigger | From to | Duration and delay | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Evidence |
|---|---|---|---|---|---|---|---|---|
| 1 | Root page fade, on load when is-loaded class applies | opacity 0 to 1 on the html element | 1000ms, delay 0ms | cubic-bezier(0.19, 1, 0.22, 1) | none, once | CSS transition; alternative none needed | instant, content visible | CDP 2 events, CSS |
| 2 | Hero headline block entrance, on load | opacity 0 and translateY 32px to final | 600ms, delay 200ms | cubic-bezier(0.19, 1, 0.22, 1) | none, once | CSS transition; alternative GSAP or Motion | final state shown | CDP, CSS |
| 3 | Hero mosaic and case block entrance, on load | opacity 0 and translateY 32px to final | 600ms, delay 400ms | cubic-bezier(0.19, 1, 0.22, 1) | none, once | CSS transition; alternative GSAP | final state shown | CDP, CSS |
| 4 | Hero orb entrance, on load | opacity 0 and scale 0.92 to final | 600ms, delay 600ms | cubic-bezier(0.19, 1, 0.22, 1) | none, once | CSS transition; alternative Motion | final state shown, orb static | CDP, CSS |
| 5 | Asset mosaic cells, each cycle and each step change | opacity between dim and lit, per-cell stagger | 600ms, delays 0, 150, 300, 450, 600, 750, 900ms by cell index | cubic-bezier(0.19, 1, 0.22, 1) | cycles on timer while hero or stepped section is in view | CSS transitions with inline index custom property; alternative GSAP stagger | all cells lit, no cycling | CDP over 200 events across passes, CSS |
| 6 | Client wordmarks, cycle change | opacity cross-fade between current and next | 600ms, delay 0ms | cubic-bezier(0.19, 1, 0.22, 1) | timer driven | CSS transition; alternative Motion AnimatePresence | first wordmark shown static | CDP, CSS |
| 7 | Header dropdown panels and overlay, trigger hover or click | panel opacity 0 and translateY -12px to final; overlay opacity 0 to 1 | 600ms | cubic-bezier(0.19, 1, 0.22, 1) | none | CSS transition; alternative Radix NavigationMenu | instant open and close | CDP interact pass, CSS |
| 8 | Header nav link underline and colour, hover and active | underline scaleX 0 to 1 on pseudo-element, colour cross-fade | 1000ms | cubic-bezier(0.19, 1, 0.22, 1) | none | CSS transition | instant | CDP, CSS |
| 9 | Demo and slider button sheen, hover | pseudo-element translateY 40 percent, rotate 0 to -10 to 10 to 0 degrees, opacity to 0.8 | 4000ms, infinite while hovered | linear | none | CSS keyframes; alternative none needed | no sheen animation | CDP, CSS keyframes |
| 10 | Benefit and claims marquee tracks, continuous | translate3d from negative offset to negative 100 percent minus offset, duplicated content | 44000ms, infinite | linear | none, runs regardless of scroll; pause on hover in build | CSS keyframes; alternative GSAP ticker | track static, first set readable | CDP 12 events, CSS keyframes |
| 11 | Gradient marquee text, continuous | background-position 0 0 to 100 percent 0, background-size 150 percent 100 percent, clipped to text | matched to marquee cycle, infinite | linear | none | CSS keyframes | static gradient | CSS keyframes |
| 12 | Stepped accordion content, step click or auto-advance | height 0 to natural height on open, reverse on close | 600ms | cubic-bezier(0.19, 1, 0.22, 1) | none | CSS keyframes with measured content height; alternative Radix Accordion | instant open and close | CSS keyframes, CDP step state changes |
| 13 | Step buttons, becoming current | background-colour between resting and current | 600ms | cubic-bezier(0.19, 1, 0.22, 1) | none | CSS transition | instant | CDP, CSS |
| 14 | Stepped section image panel, step change | opacity cross-fade between placeholders | 600ms | cubic-bezier(0.19, 1, 0.22, 1) | none | CSS transition; alternative Motion | instant swap | CDP, CSS |
| 15 | Quote slider, previous and next buttons | quote opacity and translateX cross-fade, counter updates | 600ms | cubic-bezier(0.19, 1, 0.22, 1) | none | CSS transition; alternative Embla | instant swap | CSS, CDP controls present |
| 16 | Secondary buttons, hover | background-colour and colour cross-fade | 600ms | cubic-bezier(0.19, 1, 0.22, 1) | none | CSS transition | instant | CSS |
| 17 | Form fields, focus | border-colour and background change | 300ms | ease-in-out | none | CSS transition | instant | CSS |
| 18 | Small links and icon buttons, hover | colour and opacity change | 150ms to 200ms | ease as written, no curve token | none | CSS transition | instant | CSS |
| 19 | Character-split headline letters, where used in section headings | per-letter opacity and translate with delays stepping 80ms from 81ms upward | 600ms base with letter delays 81ms, 161ms, 241ms and onward in 80ms steps | cubic-bezier(0.19, 1, 0.22, 1) | IntersectionObserver once | CSS transitions with index custom properties; alternative GSAP SplitText style stagger | final state shown | CSS |

Filled rows: 19 of 19 carry a measured duration. Rows 1 to 10 and 13 to 14 were rendered in capture; rows 11, 12, 15 to 19 are measured from served styles for states capture reached only partly, and are labelled as such. A 1200ms expo transition exists in the served styles for a large panel state not reached on the homepage; do not invent a use for it.

## Responsive

- One breakpoint governs the layout: 800px, appearing throughout the served styles. At or above 800px, desktop layout with fluid vw type, side-by-side stepped cards, and full header navigation. Below 800px, single-column stacking, mobile menu panel, image panel above stepped cards, case cards full width, footer columns wrap two per row, and button radii switch to the larger mobile vw values in section 1.
- Fluid type: hero and section headings scale with viewport width; set minimum sizes so the hero headline stays legible and never overflows at 320px. Mobile sizes are CSS-measured because the rendered mobile pass timed out; verify visually at 390px and record any deviation.
- Marquee tracks keep constant speed across widths by duplicating content enough times to cover the widest viewport; text never wraps inside a sentence.
- Touch targets: step buttons, slider buttons, and menu triggers at least 44px tall on mobile; dropdown panels become tap-to-open sheets.
- Global reduced-motion fallback, added by your build because the reference has none: under prefers-reduced-motion reduce, stop marquees and gradient animation, stop mosaic and wordmark cycling with all cells lit, show entrance final states, make accordion and slider changes instant, and disable the button sheen. Keep focus outlines visible in both themes.
- Placeholder panels keep aspect ratios with object-fit cover; the hero reserves its height before imagery loads so the entrance stagger does not shift layout.

## What does not exist

- No video, audio, or media player anywhere; no autoplay media of any kind.
- No pricing table, plan comparison, or per-order rates on the homepage.
- No live chat, cookie banner, or newsletter signup in the built page.
- No search field and no language selector.
- No dark-mode toggle; light and dark sections are fixed by design through the theme tokens.
- No star-rating widget; review claims are plain sentences in the marquee.
- No map, no embedded third-party widgets, and no social feed embeds; social entries are footer text links only.
- No infinite scroll or pagination; the homepage is one finite document ending at the footer.

## Build

Build one self-contained HTML document with inline styles and scripts, or a small bundled equivalent with no runtime network calls. Structure in order: announcement bar, header with dropdown panels and overlay, hero, benefit marquee, stepped cards, study section, claims marquee, case studies with quote slider, demo form, partnerships band with call-to-action marquee, footer. Define the theme tokens and the expo easing as custom properties exactly as measured, and drive mosaic stagger from an index custom property per cell so delays compute as index times 150ms. Use semantic landmarks, one H1, H2 per section, buttons with aria-expanded for dropdowns and stepped cards, aria-selected or aria-current for the active step, and a labelled form with an in-place confirmation. Timers for mosaic cycling and stepped auto-advance pause when their section leaves the viewport, when the tab is hidden, on reader interaction for the stepped cards, and under reduced motion. Placeholder panels are divs with role img and an aria-label, a gradient or hatch in the section palette, and a short centred label naming the missing photograph or logo. All links point to the reserved example domain with a following clause in copy where an address is written out, and all figures are invented numerals with unit words where money-like.

## Verify

- Load at 1920px: root fades in over 1000ms expo, hero blocks enter at 200, 400, and 600ms delays over 600ms, headline near 166px with -5px letter-spacing, mosaic wave crosses cells in 150ms steps.
- Hover and click both header dropdowns: panels and overlay animate over 600ms expo, nav underlines run 1000ms, demo button sheen rotates on hover at 4000ms linear.
- Watch both marquees for a full minute: constant linear speed, seamless loop at 44000ms, gradient text shifting, pause on hover, static under reduced motion.
- Click each stepped card and wait for auto-advance: height animates 600ms expo both ways, step button colours cross-fade, image panel and mosaic stay synchronised, counter updates, interaction stops auto-advance.
- Use the quote slider both directions: 600ms cross-fade, counter in the pattern of 01 of 03 updates, previous button mirrored.
- Submit the demo form empty and filled: validation messages appear, confirmation replaces the form, no network request is made.
- Resize through 800px to 390px: layout stacks at the breakpoint, mobile menu opens, no horizontal overflow, marquee sentences never wrap.
- Enable reduced motion: marquees static, mosaic fully lit, entrances final, accordion and slider instant, sheen gone.
- Search the built page text: no real company, client, marketplace, platform, or review-service names; no currency symbols or codes; no reference address outside this specification header; every placeholder is labelled.
