---
title: Amberline Studio
sourceUrl: https://wearedirect.co/
siteType: Agency & Studio
author: tole
tags: agency, branding, yellow, portfolio, accordion
---

# Amberline Studio

## Role

You are a front-end developer building a single-page marketing site for a fictional full-service creative agency. Work only from this specification. Every name, person, project, statistic, and sentence below is invented for this build; do not substitute real companies, real client work, real logos, or real photography. Wherever media is mentioned, render a labelled placeholder box with the exact label given, sized and positioned as described, so the layout reads correctly before any real asset exists.

## Goal

Recreate the feel of a confident, sunny, editorial agency homepage: a warm yellow field, near-black ink, oversized tight headlines, small mono-spaced labels with slash prefixes and numbered section markers, pill-shaped navigation, rounded cards, and a long white middle act sandwiched between a yellow opening and a yellow closing. The page should feel engineered rather than decorative — hairline rules, numbered rows, measured spacing in half-rem steps, and motion that is quick, eased, and purposeful. A visitor should understand within one screen that this studio sells branding, design, software, and marketing as one joined-up offer, then scroll through selected work, capabilities, proof numbers, working principles, a client quote, and a big contact invitation.

## Rules

- One page, no routing. Anchor links scroll within the page; placeholder links point to `https://amberline.example/` paths or `#` anchors only.
- The only email address anywhere is `hello@amberline.example`.
- No cookie banner, no consent dialog, no chat widget, no newsletter modal, no pop-up of any kind.
- No real brand names, product names, font names, or asset file names. Type is specified by character only.
- All imagery and video are labelled placeholder boxes; never hotlink stock or generate pseudo-photographs.
- Motion timings come only from the motion table in §8A. Anything marked "not recorded" must be implemented with a sensible default and must not be presented as measured.
- Keep the palette to the measured colours in §1. Do not introduce extra hues for decoration; the five accent colours appear only as small categorical dots, tags, and illustration fills.
- Respect reduced-motion preferences: with `prefers-reduced-motion`, disable smooth scrolling, reveals, and looping placeholder motion, and show all content in its final state.

# Replica Specification

## §1 Palette and type

Measured palette, seven hex values maximum, used exactly as written:

- Signal yellow `#fed76a` — the signature field colour: hero background wash, contact and footer ground, primary button fills, selected states.
- Ink black `#000` — headlines, body text on light grounds, the floating navigation pill, dark cards.
- Accent blue `#4c88ff`, accent green `#2ccc5a`, accent pink `#ff89f0`, accent orange `#ff6200`, accent red `#ff4d4d` — a categorical set used sparingly: one accent per capability row, principle illustration, or project tag, never as large backgrounds.

White is the second ground colour, described in words only: the long middle of the page sits on white, with black text, hairline rules in black at roughly five percent opacity, and secondary text in black at fifty percent opacity. On dark or yellow grounds, secondary text is white or black at fifty percent opacity respectively. The hero and contact sections use a vertical gradient that starts at signal yellow and dissolves into white at the bottom edge, so the yellow act melts into the white act without a hard seam.

Type is specified by character, not by name:

- Display and body: a neutral grotesque sans with tight apertures and even stroke, medium weight for body copy at a 14px base with 20px line height, and the same family scaled up for headlines with tight letter-spacing and line height near 1.0. Headlines are sentence case, never all-caps, and set large enough to wrap into two or three stacked lines with a controlled measure (the hero headline holds roughly twelve characters per line).
- Labels and captions: a light-to-medium mono-spaced face for eyebrow labels, section numbers, stat labels, and footer microcopy, usually uppercase or slash-prefixed, small (around 12px), with generous letter-spacing.
- Buttons and links: the grotesque sans at small sizes, medium weight, sentence case, often paired with a small circular or rounded-square icon chip containing an arrow glyph.

Geometry: spacing follows a half-rem rhythm (0.5rem, 0.75rem, 1rem, 1.25rem, 1.5rem, 2rem, 3rem, 4rem, 6rem). Corner radii measured in the source system are 0.5rem for buttons and chips, 0.75rem for the navigation pill and small cards, and 1rem for media cards and illustration panels. Sections in the white act carry very deep bottom padding (the spacing scale runs up to a 24rem step) so each act breathes; do not compress this into a dense page. Hairline rules separate numbered rows. Icon chips are small rounded squares, white or yellow filled, holding a simple arrow or plus glyph drawn as inline SVG.

## §2 Floating navigation

A fixed navigation bar floats over the page with a 1rem vertical margin and 2rem horizontal margins on desktop. It is a black, 0.75rem-radius pill containing, left to right: the wordmark "Amberline" in white with a small yellow square dot, a centred row of white text links (Home, Projects, Services, Agency, The Yard, Contact Us) separated by wide 3rem gaps, and a right-side call-to-action chip. Link hover is an opacity dip. On scroll the pill condenses and can hide while scrolling down and return on scroll up; the exact hide/show thresholds were not recorded, so implement a simple direction-aware hide with the 200ms ease transition from §8A. On mobile the centred links collapse behind a menu button whose open/close icons cross-fade (200ms, ease); the opened menu is a black panel with large white links stacked vertically. The menu button icon swap and the link opacity changes are the measured behaviours; the panel's own entrance timing is not recorded.

## §3 Hero

The hero fills the first viewport height (100vh) on the yellow-to-white gradient. Layout, top to bottom inside a wide container with 2rem side margins:

- An eyebrow label in mono: "/ FULL-SERVICE CREATIVE STUDIO".
- The headline "We build brands that lead the way" set huge in ink black, wrapping to about three lines, left aligned.
- A supporting paragraph, maximum roughly 37 characters per line on desktop: "We bring branding, marketing and software together so ambitious teams can launch stronger brands, calmer digital products and smarter operations."
- Two calls to action side by side: a black pill button "Start a project" with a yellow icon chip, and a quieter text link "Explore our work" with an arrow chip.
- A "Scroll Down" caption with a small downward arrow near the bottom edge.
- A portrait-format illustration panel on the right side (or below the copy on narrower screens) with 1rem radius and the yellow gradient fill, labelled placeholder: "Placeholder — hero illustration, abstract rising sun over stacked blocks". Five small illustration variants exist in the source rhythm; rotate or stack them as a quiet collage rather than a carousel with controls.

Hero copy enters with a staggered rise-and-fade: lines or words translate up and fade in over 1000ms with a strong ease-out, staggered by about 40ms per unit (see §8A). A "Watch launch video" control sits over the showreel area described next; activating it is out of scope — it is a labelled button with no modal.

## §4 Showreel band

Immediately after the hero copy, a full-width showreel band holds a muted, looping, autoplaying video area, represented here by a placeholder box labelled "Placeholder — showreel video, muted loop, object-fit cover". The band is hidden entirely at tablet width and below (the source removes it at 991px and under), so on smaller screens the page moves straight from hero to projects. Do not replace it with a static image on mobile; omit the band.

## §5 Featured projects

White ground. A section header row pairs a mono eyebrow "Featured Projects" with a numbered marker "03 / selected work" and a hairline rule. Below, a grid of project cards. Each card: a media placeholder (labelled per project, 1rem radius, cover-cropped), a project name in the grotesque sans, a one-line outcome statement, and a category tag with one accent dot. Invent four projects, for example:

- "Northloop Bank — A calmer first account for new savers." Tag: Branding, blue dot. Placeholder: "Placeholder — project cover, banking app on yellow".
- "Fernway Hotels — Booking that feels like checking in early." Tag: Software, green dot. Placeholder: "Placeholder — project cover, hotel key card".
- "Pico Pantry — A grocery brand with a loud shelf voice." Tag: Packaging, orange dot. Placeholder: "Placeholder — project cover, pantry boxes".
- "Orbit Legal — Plain-English contracts, finally." Tag: Marketing, pink dot. Placeholder: "Placeholder — project cover, document stack".

One featured card is larger than the rest and carries a short paragraph: "Amberline is the studio that gives your brand the green light it has been waiting for. We guide ideas from first spark to launch, so you arrive where you meant to be, by the clearest route." A "View More" pill button with an arrow chip closes the section. Card hover: the media placeholder scales very slightly and the arrow chip fills yellow; the scale amount and its exact duration beyond the standard 200ms ease were not recorded.

## §6 What we do

White ground, numbered marker "02 / what we do". A large statement paragraph in headline type: "Through strategic thinking, exceptional design and careful engineering, we build brands people remember, digital experiences that convert, and positioning that makes the competition irrelevant." An "About Us" pill button follows. Keep this section mostly typographic — no cards, no imagery — with the hairline rule above and deep bottom padding below. The statement reveals word by word or line by line on scroll using the 1000ms ease-out rise from §8A; if word splitting is impractical, a single block rise is acceptable.

## §7 Capabilities accordion

White ground, numbered marker "04 / we specialise in". Four expandable rows — Strategy, Design, Software, Marketing — each a full-width row separated by hairlines. A closed row shows: a mono index number, the capability name in large headline type, and a yellow rounded-square chip with a plus icon on the right. Opening a row expands a description area and an illustration panel using a grid-template-rows transition of 200ms with ease (measured; see §8A), while the plus icon rotates or swaps to a close icon with a 200ms opacity cross-fade. Only one row needs to be open at a time; the first row starts open on mobile widths in the observed capture, so default the first row open below tablet width and all rows closed, or first open, on desktop — state your choice in code comments, since the desktop default was not conclusively recorded.

Row copy (invented, keep this length):

- Strategy — "Research, positioning and roadmaps that help you navigate with confidence." Illustration placeholder: "Placeholder — strategy illustration, compass and route line", blue accent.
- Design — "Visual systems that make your brand unmistakable and show where you are headed." Placeholder: "Placeholder — design illustration, stacked letterforms", pink accent.
- Software — "Websites, apps and connected systems that carry your ideas — fast, stable and scalable." Placeholder: "Placeholder — software illustration, window frames", green accent.
- Marketing — "Execution that brings your story to the right people, at the right time." Placeholder: "Placeholder — marketing illustration, signal waves", orange accent.

A "View Services" pill button closes the section.

## §8 Impact numbers

White ground, numbered marker "05 / our impact". An intro line: "We partner with startups and scale-ups who value clarity, momentum and a clear sense of where they are going." Below, four statistics in a row (stacking two-by-two, then one column, as width shrinks). Each stat is a large numeral with a mono uppercase label above or below it, zero-padded to three digits in the source rhythm:

- "005 — ACTIVE COLLABORATIONS"
- "005 — CORE CAPABILITIES"
- "025 — YEARS OF COMBINED EXPERIENCE"
- "007 — DIGITAL INITIATIVES"

Numerals may count up on scroll; a count-up duration was not recorded, so either show them statically or count over roughly 1200ms ease-out and treat it as an implementation choice, not a measured value. Hairlines separate the stats from the intro and from each other on wide screens.

## §8A Motion Table

Evidence basis, stated honestly: motion was reconciled from rendered animation capture at desktop 1440×900 and mobile 390×844, from the homepage's own linked stylesheets, and from inline script literals. No live manual observation was available, so anything not captured is "not recorded". Rendered capture recorded 214 raw events on desktop and 337 on mobile; after excluding third-party widget overlay transitions (four per viewport) and sub-1ms no-op transforms (four on mobile), genuine started animations were 148 on desktop and 242 on mobile. The overwhelming majority are 200ms `ease` transitions. Fractional durations around 14ms, 44ms, 82ms, 115ms, 141ms, 161ms and 175ms in the capture are interrupted 200ms transitions sampled mid-flight, not separate design timings, and must not be implemented as distinct durations. Script-driven scroll reveals (the 1000ms class below) run through a requestAnimationFrame library and therefore do not appear as CSS transition events; their values come from script literals.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load | Hero headline, copy, CTAs | Rise (translateY to 0) and fade in, staggered per line/word | 1000ms, stagger ~40ms | Strong ease-out (power2.out class) | Script literal |
| Scroll into view | Section statements, headings, cards | Rise and fade in | 1000ms | Strong ease-out | Script literal |
| Scroll into view | Secondary fades, captions | Fade in | 400–600ms | Strong ease-out | Script literal ladder |
| Hover / state change | Nav links, footer links | Opacity dip | 200ms | ease | Rendered capture (dominant) |
| Hover / state change | Button icon chips | Transform nudge, background and colour swap | 200ms | ease | Rendered capture |
| Click | Accordion row (capabilities) | Description and illustration expand via grid-template-rows; gaps animate | 200ms | ease | Rendered capture |
| Click | Accordion plus/close icons, menu open/close icons | Opacity cross-fade | 200ms | ease | Rendered capture |
| Scroll | Floating navigation pill | Transform hide/show, opacity | 200ms (interrupted samples seen) | ease | Rendered capture |
| Page transition | Whole page | Quick fade out/in between pages | 80–150ms fade, 10–50ms hold | not recorded | Script literal |
| Ambient | Circular badge / rotating mark | Continuous rotate | 2000ms, 250ms delay, linear | linear | Rendered capture |
| Ambient | Dashed ring / stroke draw | Stroke dash animation | 1500ms, 250ms delay, linear | linear | Rendered capture |
| Hover | Project card media | Slight scale | not recorded (use 200ms ease) | ease | Not captured |
| Scroll | Stat numerals | Count-up | not recorded | not recorded | Not captured |
| Continuous | Page scrolling itself | Smoothed, eased scroll | not recorded | not recorded | Script presence only |

The script duration ladder measured in literals is 200, 400, 500, 600, 1000, 1200, 1500 and 2000ms, with easing families power2.out, power2.in, power2.inOut, expo.out, sine.in and sine.out; use the table's assignments rather than inventing new pairings. Stylesheet transitions are minimal: a generic 300ms all-property transition in a few places, 100ms background/colour transitions on form-like controls, and an 800ms linear infinite spin keyframe reserved for a loading spinner that must not be replicated as visible UI. Build the visible motion from the table only.

## §9 Principles

White ground, numbered marker "06 / AI-second policy". Headline: "Our principles in the age of AI". Intro: "We respect craft. Technology can accelerate the journey, but it does not replace human judgement. These are the principles that guide us in an AI-driven world." Then five principle cards or rows, each with a mono index (01–05), a two-line title, and a small illustration placeholder using one accent colour each:

- 01 "We Don't Skip the Map" — placeholder: "Placeholder — principle illustration 1, folded map", blue.
- 02 "Fast Is Useless Without a Compass" — placeholder: "Placeholder — principle illustration 2, compass rose", green.
- 03 "Not Everything Needs AI" — placeholder: "Placeholder — principle illustration 3, hand and switch", orange.
- 04 "We Push Beyond the Prompt" — placeholder: "Placeholder — principle illustration 4, speech bubble stack", pink.
- 05 "Human Insight Leads" — placeholder: "Placeholder — principle illustration 5, lighthouse beam", red.

Cards sit in a horizontal row that wraps or scrolls on smaller widths; the exact small-screen behaviour was not recorded, so wrapping to a single column is acceptable. Keep titles in headline type at a modest size, two lines maximum.

## §10 Client story

White ground, numbered marker "07 / client stories". Headline: "What our clients say". One large testimonial, set in headline type at a reading size: "Amberline made our launch feel structured and calm. They asked the right questions, moved quickly, and delivered work far beyond what we had experienced with previous studios." Attribution in mono and small sans: "Mara Ellison — Founder, Larkspur Health". A small portrait placeholder labelled "Placeholder — client portrait, duotone" may accompany the quote. If multiple quotes exist in your build, only one is visible at a time and any rotation timing is not recorded; a single static quote fully satisfies this specification.

## §11 Contact invitation

The yellow act returns. This section sits on the yellow gradient ground and, in the source, is revealed with a tall scroll offset so it appears to slide over the white act; implement either a sticky reveal or a plain section — the visual result matters, not the mechanism, and the exact offset behaviour beyond "tall" is not recorded. Content:

- Mono eyebrow: "/ contact us".
- Headline in ink black, two stacked lines: "Let's take the" / "clearer route".
- Paragraph: "Looking for a rebrand that propels you forward? Need a precision tune-up after years of good work? We make it happen — right here."
- A black pill "Contact Us" button with a yellow icon chip.
- A secondary block labelled "/ Copy mail" with the text "Prefer mail?" and the address `hello@amberline.example` presented as a copyable link; clicking copies or opens mail — either is acceptable, and any "copied" feedback timing is not recorded (use 200ms ease).
- A dark illustration placeholder panel labelled "Placeholder — contact illustration, black ground with yellow route line".

## §12 Footer

Yellow gradient ground continuing from the contact section, separated by a spacer. A large footer wordmark "Amberline" in ink black spans much of the width. Below, a grid of link columns with mono headings:

- "/ Navigation" — "Go to next page", then links: More Work, Projects, Services, Agency, The Yard, Guides, Contact.
- "Socials" — Messaging, Professional network, Portfolio network, Photo feed (text links to `https://amberline.example/` paths; no real profiles).
- "connect" — `hello@amberline.example` and the fictional phone number "+1 (555) 014-2200".
- "Legal" — Terms & Conditions, Privacy Policy.

Footer links are white or black text with the 200ms ease opacity hover from §8A, each optionally preceded by a small arrow chip that nudges on hover. A bottom row carries "In partnership with Fieldnotes" on one side and "©2026 Amberline Studio, ALL RIGHTS RESERVED" on the other, in mono microcopy. A dark footer illustration placeholder labelled "Placeholder — footer illustration, black ground" may sit behind or beside the wordmark.

## Responsive

Measured breakpoints in the homepage stylesheets are 479px, 767px, 991px, 1280px, 1440px and 1920px. Rendered capture exists at 1440×900 (desktop, page height about 10,049px) and 390×844 (mobile, page height about 10,266px); tablet behaviour is breakpoint-inferred only and was not directly captured, so treat the 991px and 767px rules below as informed inference, not observation.

- Above 1280px: full layout as specified; navigation links centred with 3rem gaps; project grid multi-column; stats in one row of four; principles in one row.
- At and below 991px: the showreel band is removed entirely; navigation links collapse toward the menu button; hero illustration moves below the copy; project grid reduces to fewer columns; section bottom padding steps down from the deepest values.
- At and below 767px: single-column stacking for cards, stats two-by-two, accordion illustration below its description; headline sizes step down while keeping tight leading; side margins shrink from 2rem toward 1rem.
- At and below 479px: stats may stack one per row; footer columns stack; the contact headline wraps to three lines; buttons go full width or near it. The first accordion row defaults open at mobile widths, as observed in capture.
- At 1440px and 1920px the container widens in steps rather than stretching fluidly without limit; cap line lengths for paragraphs regardless of viewport.

## What does not exist

- No cookie or consent banner, and no button that dismisses one.
- No chat or voice widget, no floating help bubble.
- No pricing table, no checkout, no login, no account area.
- No blog index, article pages, or search.
- No carousel controls, pagination dots, or auto-advancing sliders with visible chrome.
- No map, no office address block, no embedded third-party media.
- No dark-mode toggle; the yellow/white/black scheme is fixed.
- No loading spinner as visible UI, and no preloader gate that blocks content.
- No real client logos, real testimonials, or real project imagery — placeholders and invented copy only.

## Build

Build a single static page (semantic HTML, one stylesheet, one small script) with no build step required to view it. Structure the document as: fixed navigation, hero, showreel band, projects, what-we-do, capabilities accordion, impact, principles, client story, contact, footer. Use CSS custom properties for the seven palette colours, the spacing rhythm, and the three radii. Implement reveals with an intersection observer adding a class that transitions opacity and translateY over 1000ms with a strong ease-out curve, staggered by 40ms via transition-delay where units are split. Implement the accordion with the grid-template-rows 0fr-to-1fr technique at 200ms ease, toggling aria-expanded and swapping the plus/close icon opacity at 200ms. Implement smooth scrolling with native CSS scroll-behavior plus anchor offsets for the fixed pill; do not add a scroll-jacking library. All placeholder boxes are divs with a dashed or solid hairline border, a pale fill derived from the palette at low opacity, centred mono label text, and the aspect ratio implied by their section. Icons are inline SVG arrows and plus signs. Ensure keyboard focus is visible on every interactive element, the accordion is fully keyboard operable, and heading order is logical with a single h1 in the hero.

## Verify

- Header block matches the required format exactly, with five tags and the correct sourceUrl, and the fictional brand name appears in the title.
- Search the finished page for any real company, person, or product name: there must be none; the only email is `hello@amberline.example` and every external-looking link uses the `.example` domain or an in-page anchor.
- Count distinct hex colours in the stylesheet: seven or fewer, matching §1.
- At 1440×900 the hero fills the viewport, the showreel band is present, and the navigation pill floats with 2rem side margins; at 390×844 the showreel is absent, the menu button appears, and the first accordion row is open.
- Accordion rows expand and collapse in 200ms with icon cross-fade; nav and footer links dip opacity on hover in 200ms; hero copy rises and fades over 1000ms with stagger.
- With reduced motion enabled, all content is visible immediately with no animation and no smooth scrolling.
- No banner, widget, modal, or spinner appears at any viewport, and no placeholder box is missing its label.
