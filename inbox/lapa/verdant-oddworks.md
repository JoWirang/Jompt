---
title: Verdant Oddworks — Unconventional Brand Studio
sourceUrl: https://www.otherlife.xyz/
siteType: Agency & Studio
author: tole
tags: agency, portfolio, case-studies, minimal, green
---

# Verdant Oddworks — Unconventional Brand Studio

## Role

You are a senior front-end engineer and interaction designer building a single-page marketing site for Verdant Oddworks, a fictional creative studio. The studio sells brand identity, digital product design, interactive campaigns, and motion-led websites to ambitious companies. The page must feel spare, confident, and slightly playful: a near-white canvas, very large black typography, one deep-green accent, square case-study tiles, numbered navigation, and a full-screen contact form that can be opened from the header. Everything named in this specification is invented. Do not copy any real studio name, client name, logo, photograph, slogan, or case-study result. Client marks are fictional wordmarks rendered as text inside labelled placeholder boxes, and every image area is a labelled placeholder box with its intended aspect ratio and subject written inside it.

## Goal

Build one polished, responsive homepage that does four jobs in order. First, state the studio position in one oversized line: unconventional routes to memorable digital brands. Second, prove the claim with a grid of eight square case tiles whose centred client wordmark cross-fades on hover to reveal a full-bleed project image placeholder. Third, explain the studio in a short statement block with two quiet text links, Overview and Services. Fourth, convert interest through a persistent Contact action that opens a full-screen enquiry form with five fields. A visitor should understand the offer within five seconds, be able to scan all eight cases without scrolling through long copy, and reach the form from anywhere on the page. The page is a portfolio front door, not a blog, shop, dashboard, or multi-page site; secondary pages are represented only as navigation labels and inert links.

## Rules

- Use only the seven measured colours listed in §1. Do not introduce gradients as decoration; the only permitted gradient is a dark scrim fading upward over a case image so white text stays legible.
- Typography is described by character only: a clean geometric-humanist sans for interface and headlines, with an elegant high-contrast serif reserved for occasional italic accent words. Do not name or load any proprietary typeface.
- No cookie banner, consent bar, newsletter pop-up, chat widget, or promotional modal of any kind.
- All imagery is a labelled placeholder box: a flat tinted rectangle with a centred caption such as "Placeholder — square campaign still, 1:1". Never hot-link stock photography or real client artwork.
- Contact details use `.example` addresses only, for example hello@verdantoddworks.example.
- Motion values come only from the measured table in §8A. Where a behaviour was not measured, write "not recorded" in your implementation notes and choose a restrained default; never present an invented duration as measured.
- Keep the layout black-on-white with green as the single accent. Green is for borders, hover fills, small labels, and focus states, not for large background fields, except inside the contact overlay where a deep-green panel is allowed.
- Every interactive element needs a visible keyboard focus state, an accessible name, and a touch target of at least 44 by 44 pixels on mobile.
- Honour reduced-motion preferences: disable parallax, cross-fades become instant swaps, and the menu roll effect becomes a plain colour change.
- The page must work with JavaScript disabled for reading: headline, statement, case names, and footer contact details remain visible; only the overlay form and hover swaps are enhancements.

## Replica Specification

The homepage is a vertical sequence of five blocks on a white ground: (1) a fixed header with wordmark, numbered navigation, and Contact button; (2) a hero with one oversized statement line and a small scroll cue; (3) an eight-tile square case grid; (4) a statement section with Overview and Services links and a "See all work" arrow link; (5) a compact footer. A full-screen contact overlay sits above everything when opened. The overall impression is editorial and gallery-like: generous white space, hairline black borders around tiles, huge type that nearly touches the viewport edges, and very little body copy. Nothing is centred except the wordmarks inside case tiles and the captions inside placeholder boxes; everything else aligns to a strict left grid with wide side gutters on desktop.

## §1 Palette and type

Measured colours, seven maximum, used exactly as written:

- Paper white `#ffffff` — page background and text on dark scrims.
- Ink black `#000000` — headlines, body text, tile borders, footer text.
- Studio green `#3e634f` — button borders and hover fills, small labels, focus rings, link underlines.
- Deep forest `#172806` — contact overlay background and the darkest hover state.
- Off-white `#f5f5f5` — alternating section wash and placeholder fill.
- Pale grey `#dfdfdf` — placeholder fill variant, hairlines, disabled states.
- Charcoal `#3c3c3c` — secondary body text and form field labels.

No other hex values may appear. Tints needed for placeholder variety come from off-white and pale grey only; case tiles differentiate themselves through their captions and wordmarks, not through new colours.

Type character: the sans is geometric-humanist, even stroke, open apertures, tight tracking at display sizes, normal tracking at text sizes. The serif is a refined transitional design with high stroke contrast, used in italic for one or two accent words inside headlines and for the small "est." line in the footer. Measured text sizes in the source stylesheet cluster at 12, 14, 16, 18, 20, 21, 22, 24, 26, 28, 30, 32, 40, 44, 48, 75, and 96 pixels. Map them as follows: hero statement 75–96px on desktop scaling down fluidly; section statement 40–48px; case wordmarks 24–32px; navigation 16–18px; body 18–21px with 1.45 line height; small labels and eyebrows 12–14px uppercase with wide letter spacing; footer 14–16px. Corner radii measured in the stylesheet include 5, 9, 10, 12, 20, and 23 pixels plus a full pill. Use 9px on mobile case tiles, 23px on desktop case tiles, 5px on form fields, and a pill radius on the Contact button.

## Header and numbered navigation

The header is fixed to the top, transparent over the hero, gaining a white background and a hairline bottom border once the visitor scrolls. Left: the wordmark "Verdant Oddworks" in the sans at 20–22px, semibold, with a small green square bullet before it. Centre or right: four navigation links, each prefixed by a two-digit index in green — 01 Home, 02 Work, 03 Company, 04 Careers. The index sits slightly above the baseline like a footnote marker. Right: a pill-outline Contact button, green 1px border, green text, transparent fill. On hover the button fills green over the measured button timing and its text and arrow turn white; a thin SVG outline stroke draws around the pill edge during the same hover. Each navigation link uses a roll effect: the label sits in a wrapper with 1000px perspective, and on hover the default label rotates up and out while a duplicate label rotates in from below, both on the measured 350ms timing. On mobile the four links collapse behind a Menu button; opening it shows a full-screen white panel with the same numbered links at 40px, stacked, plus the Contact button at the bottom. The mobile menu open and close animation duration was not recorded; use a simple fade and note it as unmeasured.

## Hero

The hero fills the first viewport below the header. An eyebrow line in 12–14px uppercase green reads "Creative studio — brand, digital, motion". Below it, the statement in three lines at display size: "Unconventional" / "routes to" / "memorable brands." The word "routes" is set in the italic serif for contrast. Type is black, line height near 0.95, letter spacing tight, left-aligned to the gutter. A short supporting sentence at 20–21px charcoal sits under the headline, maximum width about 34 characters per line times two: "We design identities, websites, and campaigns for companies that would rather be remembered than merely recognised." Bottom-left of the hero: a small "Scroll" label with a thin downward arrow. Bottom-right: "Est. 2019 — working worldwide" in 14px. No hero image; the type is the image. Entrance animation for the headline lines was observed only through rendered capture evidence summarised in §8A; if you implement a line-rise reveal, keep it within the measured JS duration family listed there and label any exact value you choose as unmeasured unless it appears in the table.

## Case grid

Directly after the hero, a section header row: left, "Selected work" at 32–40px; right, "2022 — 2026" in 14px charcoal. Then a grid of eight square tiles, four columns on desktop, two on tablet, one or two on mobile depending on width, with 12–20px gaps. Each tile has a 1px black border, 23px radius on desktop and 9px on mobile, overflow hidden, and position relative. In its resting state the tile shows a flat off-white or pale-grey ground with a fictional client wordmark centred, rendered as styled text at 24–32px, for example "Northwind Roasters", "Halcyon Bank", "Fernway Airlines", "Palefire Games", "Marmalade Health", "Copperline Rail", "Studio Bramble", and "Velvet Antler Hotels". On hover or keyboard focus, three things cross-fade together on the measured 150ms utility timing: the resting wordmark fades out, a full-bleed placeholder image fades in (labelled, for example, "Placeholder — square campaign still for Northwind Roasters, 1:1"), and a second copy of the wordmark in white fades in above a dark bottom scrim. A small "View case" pill appears at the tile's lower-left during hover. The whole tile is one link with an accessible name such as "View the Northwind Roasters case study". Tiles must not shift layout on hover; only opacity changes. A gentle parallax drift of the centred wordmark was present in class naming, but its distance and duration were not recorded, so implement it only as an optional reduced-motion-safe enhancement and mark it unmeasured, or omit it.

## Statement, overview, and services

Below the grid, a statement section on white with very large text at 40–48px: "Verdant Oddworks is a creative studio elevating digital experiences using curiosity and technology." The words "curiosity" and "technology" may take the italic serif. Under the statement, two quiet text links side by side, "Overview" and "Services", each with a small green index and an underline that draws in on hover. A second statement line follows at the same size: "We design unconventional solutions." Then a "See all work" link with a long thin rightward arrow, 49 by 8 pixels in proportion, that slides a few pixels right on hover; the arrow slide duration was not recorded. Keep this section mostly empty: the white space is the design. If services must be enumerated for completeness, add a restrained four-row list under the Services link — Brand identity, Digital product, Interactive campaigns, Motion and film — each row a hairline-separated line at 24px with a green index, no icons, no cards.

## Contact overlay and form

Activating Contact anywhere opens a full-screen overlay in deep forest green with white text. Top row: "Let's work together." at 48–75px and a Close button at top-right with a visible focus ring. The form has five fields in one column on mobile and two columns on desktop where sensible: Full name; Email; Company name or website; "What's your idea? How can we help?" as a textarea; "How did you hear about us?" as a single-line field or select with fictional options such as "A colleague", "A conference", "Search", "Social media", "Other". Fields are transparent with a white hairline bottom border, 5px radius where boxed, white text, and pale-grey labels above each field at 14px. Under the fields, a privacy sentence at 14px: "By submitting, you acknowledge that your information will be processed in accordance with our privacy policy." The submit button is a white pill with deep-green text labelled "Send". Validation: name and a well-formed email are required; errors appear inline in white with an underline, never in a new colour, and focus moves to the first error. On successful submit, replace the form with a thank-you line, "Thank you — we reply within two working days," and the address hello@verdantoddworks.example. The overlay traps focus while open, closes on Escape, and returns focus to the Contact button that opened it. Overlay entrance timing was not recorded as a discrete measured value; use a fade within the measured duration family and mark it unmeasured.

## Footer

The footer is compact and white with a hairline top border. Left: the wordmark again with the line "Unconventional routes to memorable brands." Centre: the four numbered links repeated at 16px. Right: hello@verdantoddworks.example, a fictional phone number +44 20 7946 0958, and "14 Bramble Yard, London" as an invented address. Bottom row: "© 2026 Verdant Oddworks" left, "Privacy policy" and "Cookies" as inert text links right — note that a footer link labelled Cookies is only a link; no consent banner is built. Social links, if shown, are text labels only: Instagram, LinkedIn, Behance, each pointing to a `.example` address. No newsletter field, no map, no badge row.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals, then impression. Rows below are measured values only. Anything not listed was not recorded and must not be quoted with an invented millisecond figure.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Two unattributed div elements, rendered desktop pass | Web Animation, single iteration, fill both; element purpose not recorded | 300ms | cubic-bezier(0.25, 0.1, 0.35, 1) | Rendered capture |
| Navigation link wrapper, hover | Perspective roll container transition | 350ms | ease-in-out | Measured stylesheet |
| Navigation link default and hover labels, hover | Label swap transition | 350ms | ease-in | Measured stylesheet |
| Contact button, hover in and out | Border, colour, and fill transition | 500ms | ease-in-out | Measured stylesheet |
| Contact button outline stroke, hover | Stroke draw around pill edge | 750ms | ease-in-out | Measured stylesheet |
| Contact button hover fill settle | Background becomes studio green | 1000ms | ease-in-out | Measured stylesheet |
| Case tile wordmark and image, hover | Opacity cross-fade, utility transition-all | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet |
| Case tile delayed elements | Transition delay where applied | 150ms delay | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet |
| Generic duration utility | Transition duration where the 300 class is applied | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet |
| Carousel pagination bullet, state change | Size and colour transition | 300ms | ease-in-out | Measured stylesheet |
| Ease-out utility | Timing function where applied | not recorded | cubic-bezier(0, 0, 0.2, 1) | Measured stylesheet |

Script literals found in the page bundles, unattributed to a specific element, form a consistent family: 100ms, 250ms, 300ms, 450ms, 500ms (the most frequent, twelve occurrences), 800ms, 1000ms, 1300ms, 1500ms, 1750ms, 2300ms, and 2500ms, with easing arrays cubic-bezier(0.4, 0, 0.1, 1) and cubic-bezier(0.25, 0.1, 0.35, 1), plus spring settings including stiffness 100 with damping 10, and stiffness 500 and 550. Treat these as a budget for entrance reveals: short interface moves near 250–500ms, headline and section reveals near 800–1500ms, and nothing beyond 2500ms. Do not assign any one of these literals to a named element in your notes unless rendered capture evidence supports it; the honest label is "script literal, element not recorded". A 1000ms linear infinite spin keyframe exists in the stylesheet for a loading indicator; it is a loader artifact, excluded from genuine page motion, and should not be reproduced except as a form-submit spinner if one is needed. No live browser observation was available during specification; behaviours were reconciled from rendered capture output and measured stylesheet and script values, and anything beyond that is marked not recorded.

## Responsive

Measured breakpoints in the stylesheet include 391, 640, 750, 768, 991, 1024, 1280, and 1536 pixels, with max-width rules at 750 and 1024. Implement: below 640px, single-column statement text, case grid two columns with 9px tile radius, navigation behind a Menu button, hero type fluid down to about 44px, contact form one column. From 640 to 1023px, case grid two or three columns, hero near 64px, header links visible if they fit without crowding, otherwise the menu button remains. From 1024px up, four-column case grid with 23px radius, full numbered navigation, hero 75–96px, two-column form fields. From 1536px up, cap the content width and let gutters grow so line lengths stay editorial. Touch devices have no hover: the first tap on a tile should navigate, so the resting wordmark state must already communicate the client name and that the tile is a case link; do not hide essential information behind hover. Desktop rendering was verified at 1440 by 900; the mobile capture pass failed before producing evidence, so mobile behaviour is not verified live and the 390 by 844 layout above is specified from measured breakpoints only. Test at 390 by 844 and 1440 by 900 at minimum, and state honestly in your handover which widths you actually verified.

## What does not exist

There is no pricing table, no blog or news list, no testimonial carousel with names and headshots, no client logo marquee, no statistics counter band, no team grid, no awards shelf, no FAQ accordion, no search, no account or login, no shopping cart, and no cookie or consent banner. Secondary pages — Work index, Company, Careers, individual case studies — are not specified here beyond their navigation labels; do not invent their layouts. If a stakeholder asks for any of these, treat it as new scope, not as part of this replica.

## Build

Build as a single static page with semantic landmarks: header, main, section elements with aria-labelledby, and footer. Use CSS custom properties for the seven colours and the measured durations so the motion table is auditable in code: --dur-roll 350ms, --dur-btn 500ms, --dur-stroke 750ms, --dur-fill 1000ms, --dur-fade 150ms, --dur-ui 300ms. Implement the tile cross-fade with opacity only, the menu roll with transform rotateX inside a 1000px perspective wrapper, and the button stroke with an SVG rect stroke-dashoffset transition. Placeholder boxes are divs with role img and an aria-label repeating the caption. Keep total JavaScript small: menu toggle, overlay open and close with focus trap, form validation, and optional reveal-on-scroll using IntersectionObserver with durations chosen from the script-literal family and documented as unmeasured choices. Respect prefers-reduced-motion in both CSS and script.

## Verify

Check the following before handover. One: only the seven listed hex values appear in the stylesheet. Two: no proprietary font name appears anywhere; type is described and loaded by character class only. Three: every image area is a labelled placeholder box and every email or external link uses a `.example` address. Four: no cookie or consent banner exists in the DOM. Five: hover a navigation link and confirm the 350ms roll; hover Contact and confirm the 500ms colour transition, 750ms stroke draw, and green fill; hover a case tile and confirm the 150ms cross-fade with no layout shift. Six: open the contact overlay by keyboard, confirm focus is trapped, Escape closes it, and focus returns to the Contact button; submit empty and confirm inline errors; submit valid fictional data and confirm the thank-you state. Seven: resize through 390, 640, 768, 1024, 1280, and 1536 pixel widths and confirm the grid, radius, and navigation changes described above, recording which widths were actually checked. Eight: enable reduced motion and confirm parallax and roll effects are disabled. Nine: disable JavaScript and confirm the headline, case names, statement, and footer remain readable.
