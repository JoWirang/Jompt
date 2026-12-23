---
title: Verdant Decision Systems
sourceUrl: https://lisplogics.com/en
siteType: Tech & SaaS
author: tole
tags: dark, ai, operations, marquee, one-page
---

# Verdant Decision Systems

## Role

You are a senior front-end engineer building a faithful one-page marketing site for a fictional enterprise software company. Work from this specification only. Recreate the layout, rhythm, typography character, colour behaviour, and motion described below with entirely fictional brand, people, clients, places, roles, and copy. Do not fetch, copy, or hotlink anything from the reference site; every visual asset is a labelled placeholder box or a shape you draw with CSS or inline SVG.

## Goal

Build a single dark, near-black scrolling page for "Verdant Decision Systems", a fictional company that sells artificial-intelligence decision systems for large operations teams: dispatching, task assignment, planning, control, and optimisation. The page must feel quiet, technical, and confident rather than salesy. It opens with a full-viewport hero whose headline carries an animated green-to-teal gradient phrase, followed by a two-paragraph mission statement in large left-aligned type, a "Trusted By" client-logo marquee with faded edges, a careers block listing three open roles with circular apply buttons, a contact block, and a restrained footer. A faint particle field drifts behind the lower page, a soft rotating glow sits behind the hero, and every major block rises gently into view as it is scrolled to. The whole page is one column, centred at roughly eighty-five percent of the viewport width, on a pure near-black ground with white and grey text and a single green accent family.

## Rules

- One page only. No routing, no extra screens, no modal dialogs, no forms beyond mailto links, no search, no cart, no login.
- All copy, names, clients, salaries, addresses, and emails are fictional, exactly as written in this specification. Email addresses use the `.example` suffix only, for example `hello@verdant.example`.
- Media are labelled placeholder boxes: a rectangle with a thin grey border, a muted fill, and a centred label naming what belongs there, such as `[Client logo]` or `[Company mark]`. Never use stock photography or external image URLs.
- Do not build any cookie banner, consent bar, privacy pop-up, chat widget, newsletter box, or loading spinner. None of those belong in the build.
- Colour values are limited to the measured palette in §1. Every other colour is described in words and derived from that palette or from neutral greys.
- Type is described by character, not by font name. Choose freely licensed faces that match the described character.
- Motion timings in §8A are measured values. Implement them as written; where a row says "not recorded", do not invent a duration — either omit the effect or keep it instantaneous.
- Respect `prefers-reduced-motion`: when it is set, disable the marquee travel, the gradient wave, the rotating glow, and the particle drift, and show all reveal blocks in their final state.
- The page must work with JavaScript disabled for content: all text, roles, and contact details remain readable, and reveal blocks must not stay invisible without script.
- Keep the header sticky, the layout single-column, and horizontal overflow hidden at every width.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as listed:

- Page ground: `#000001`, effectively pure black with the faintest blue cast. Every section sits on this ground; there are no alternating light bands anywhere on the page.
- Headline gradient start, a fresh leaf green: `#5dc77e`.
- Headline gradient middle, a pale mint: `#b8ffde`.
- Headline gradient end and glow accent, a teal-green: `#44d6bf`.
- Navigation and secondary label grey: `#ccc`.
- Resting navigation link grey, darker than the label grey: `#888`.
- Hairline divider and particle grey: `#333`.

Everything else is neutral: body text is white or near-white, supporting text is a mid grey, section rules are a dark grey hairline, hover states brighten grey text toward white, and the one filled hover state on the circular apply buttons is white with a dark glyph. The hero glow is a radial wash of the teal-green and pale mint over a dark grey core, heavily blurred. The marquee edge fades run from the page ground colour to transparent.

Type character: the primary face is a clean, neutral grotesque sans with a tall x-height, even stroke weight, and tight, slightly negative letter-spacing on headings and navigation. Headlines are bold (weight about 700) with letter-spacing near −1.2px and line-height 1.0. Navigation and the wordmark are medium weight (about 500) with letter-spacing near −0.8px. The hero subtitle and mission paragraphs are light-to-regular weight with letter-spacing near −0.4px to −0.8px. A monospace face of even, technical character is loaded for small technical labels if needed, but the visible page is set almost entirely in the grotesque. Sizes are viewport-relative in the hero: the headline is about 5vh on desktop and 4vh on small screens, the subtitle about 1.8vh, the call-to-action about 2.4vh. Section headings are about 1.5rem, mission paragraphs about 1.5rem despite their large feel, role titles about 1.125rem, and supporting text 0.875rem. The wordmark is about 1.2rem. Body copy defaults to 1rem with comfortable line-height.

Layout constants: content column width about 85% of the viewport, centred. Sections are separated by generous vertical space, including viewport-relative gaps of roughly 10vh and 20vh before the trusted-by and careers blocks. Corner radii are small: about 0.5rem on cards and the mobile menu panel, fully round (9999px) on the circular apply buttons and logo disc. Shadows are minimal; depth comes from the glow, the particle field, and hairline rules rather than elevation.

## Header and navigation

A sticky header sits at the top of the viewport, full width, above all content, with a fully transparent background so the black page and hero glow show through; it carries a subtle shadow only in the sense of separation, not a visible bar. Inside, a centred container with horizontal padding of about 1.5rem and very small vertical padding (about 0.25rem) holds a single flex row.

On the left: a small circular logo placeholder disc at about 70% opacity, labelled `[Company mark]`, followed by the wordmark "Verdant" in the label grey `#ccc` at about 1.2rem, medium weight, letter-spacing −0.8px, with a small left margin. The whole logo group is one link back to the top of the page and brightens slightly on hover.

After the wordmark, on medium screens and wider, a vertical hairline divider 1px wide and 1rem tall in `#333`, with generous right margin, separates the brand from the navigation. The navigation is a horizontal row of text buttons spaced about 1.75rem apart, set at about 1.6vh in the label grey. The items, in order, are: "Home", "FleetOS", "RouteOS", "Case Studies", "Careers", "Contact". Resting colour is the darker nav grey `#888` for the plain items; on hover each item brightens to white over 150ms. "Case Studies" and "Careers" are buttons that smooth-scroll to their sections on the same page rather than navigating away; the others may be inert anchors to page sections. At the right end of the row sits a language toggle button labelled "FR" in the label grey, brightening to white on hover; it is decorative in this build and does not need to translate the page.

On small screens the inline navigation and divider disappear and a hamburger button appears at the right: a 1.5rem line icon (three horizontal strokes) in the label grey, brightening to white on hover, with about 0.5rem padding. Activating it opens a small dropdown panel directly beneath it: black ground, 1px dark-grey border, about 200px wide, 0.5rem padding, 0.5rem corner radius, containing the same navigation items stacked vertically with about 0.5rem gaps, left-aligned, in the label grey, brightening to white on hover. The panel enters and leaves with the 150ms popover motion in §8A. Activating an item closes the panel and smooth-scrolls to the section. The header never gains a solid background on scroll; it stays transparent over the black page.

## Hero

The hero occupies at least the full viewport height. The page column is centred, text is centre-aligned, and the hero block is pulled upward with a large negative top margin (about −35vh on desktop, about −55vh on small screens) so the headline sits optically above centre, with about 14vh of space below the hero text block before the next section. Behind the headline, offset toward the left third and translated back, sits the rotating glow described below, and a large soft abstract shape composition occupies the upper area: two overlapping organic blob-like silhouettes, drawn as inline SVG paths with a translucent black fill and a thin gradient stroke in the green family, plus a radial-gradient core that shifts hue between the teal-green `#44d6bf` and pale mint stops. The shape group reacts subtly to pointer movement with the 500ms transform transition in §8A; the exact pointer mapping is not recorded, so keep the movement small (a few pixels of translation) or omit it. A blurred glow filter (Gaussian blur, standard deviation about 4) softens the shape edges.

The headline is two stacked lines, each its own heading element, bold, line-height 1.0, letter-spacing −1.2px, near-white with the faintest green tint, sized about 5vh on desktop and 4vh on small screens:

Line one: "Enterprise Decision Systems" — with the words "Decision Systems" rendered in the animated gradient: a left-to-right linear gradient from `#5dc77e` through `#b8ffde` to `#44d6bf`, clipped to the text, sized at 200% by 200%, starting at background position 0% 50%, and animated by the gradient-wave motion in §8A so the colour band sweeps back and forth continuously. The word "Enterprise" stays near-white.

Line two: "for your Operations" — entirely near-white.

Below the headline, with about 1.5rem top margin, the subtitle in light weight, mid grey, about 1.8vh (rendered around 1.25rem), letter-spacing −0.4px, centre-aligned, as two centred lines:

"We build enterprise-grade advanced artificial intelligence (AI) decision-making systems,"
"from automating to optimising business operations management and planning."

Below the subtitle, with about 1.75rem top margin, the single call to action: an underlined text link, underline offset about 4px, in mid grey brightening to a lighter grey on hover over 150ms, semibold, letter-spacing −0.8px, sized about 2.4vh, reading "Get in Touch" followed immediately by a small diagonal arrow glyph (up-right) about 1.25rem square with a tiny left margin. It is a mailto link to `hello@verdant.example`. There is no filled button, no secondary action, and no scroll indicator in the hero.

The whole hero text block, and each headline line within it, enters with the reveal motion in §8A: starting at opacity 0, translated 20px down, scaled to 0.98, settling to full opacity, no translation, scale 1 over 500ms. The subtitle and call to action use the delayed variant of the same reveal (300ms delay).

## Mission statement

Directly after the hero, a mission section with about 3rem vertical padding and a top margin of about 2.5rem. It contains two left-aligned paragraphs, each about 1.5rem, regular weight, letter-spacing −0.8px, white, the first with about 1.25rem bottom margin. The text is fictional and reads:

Paragraph one: "Our mission is to increase global business productivity through operations research and intelligent decision systems, while offering end-to-end transformations."

Paragraph two: "Regardless of your objectives, be it optimising costs, profitability, or service, our team is dedicated to addressing real-world operational challenges such as dispatching, task assignment, control, vision, planning and more. If you are looking to improve your operations management, get in touch."

The section reveals as one block with the delayed 500ms reveal when scrolled into view. There is no heading, image, statistic, or pull-quote in this section; the two paragraphs carry it alone, and the restraint is part of the design.

## Trusted-by marquee

After a gap of roughly 10vh, the trusted-by section: about 2.5rem top padding and 3rem bottom padding. Its heading is left-aligned, about 1.5rem, regular weight, white, reading "Trusted By", with about 1rem bottom padding and a dark-grey hairline rule beneath it spanning the column width.

Below the heading, a horizontal logo marquee. The marquee track is a flex row, overflow hidden, with about 0.5rem padding, a 1rem gap between items, and four identical copies of the logo set laid side by side so the loop is seamless. Each copy is a flex row that does not shrink, items distributed with space around, animated by the marquee motion in §8A: a linear translation from 0 to −100% minus the gap over 20,000ms, repeating infinitely. The set contains five fictional client logos, each a labelled placeholder box about 10rem wide and 4rem tall with a thin grey border and centred label: `[NorthLoop Bikes logo]`, `[CityShare Cars logo]`, `[Velora Transit logo]`, `[MetroRail Authority logo]`, `[ParcelNorth logo]`. Logos sit at reduced opacity against the black ground. Two fade overlays, each about 5rem wide and full marquee height, sit above the track at the left and right edges, pointer-events none, gradient from the page ground `#000001` to transparent, so logos dissolve at both edges rather than clipping hard. The marquee does not pause on hover in the observed build; do not add pause behaviour. The whole section reveals with the delayed 500ms reveal.

## Careers

After a larger gap of roughly 20vh, the careers section. Its header row is a flex row, space between, items centred, with about 1rem bottom padding, about 1.5rem bottom margin, and a dark-grey hairline rule beneath. On the left, the heading "Careers", left-aligned, about 1.5rem, regular weight, white. On the right, a small text link "View open roles" at 0.875rem in mid grey, brightening to white on hover over 150ms, pointing to `careers@verdant.example` as a mailto.

Below, a short statement block with generous vertical padding (about 4.5rem) and a top margin of about 2.5rem: one left-aligned paragraph at about 1.5rem, white, reading "Solve the planet's toughest applied decision problems. Join us."

Then the role list: a vertical stack with about 0.75rem gaps. Each role is a full-width row with about 0.5rem corner radius and a soft shadow, inner padding about 0.5rem, containing a left-aligned text column with right padding of about 4rem to clear the apply button. The role title is about 1.125rem, medium weight, white, left-aligned. Beneath it, a supporting line at 0.875rem in mid grey with about 0.375rem top margin, giving location and salary. The three fictional roles, in order:

1. "Software Engineer" — "Port Alder · $100,000 – $200,000"
2. "Software Engineer — Algorithms" — "Port Alder · $150,000 – $250,000"
3. "Applied Scientist Intern — AI and Vision" — "Port Alder · $40–60/hour"

At the right edge of each row, vertically centred, an absolute-positioned circular apply button about 2rem in diameter: transparent ground, 1px mid-grey border, fully round, containing a diagonal up-right arrow glyph in near-white. On hover, over 200ms, the ground fills white, the border turns white, and the glyph turns dark. The button is a mailto link to `careers@verdant.example` with an accessible label naming the role. The careers header, statement, and list reveal with the delayed 500ms reveal; repeated scrolling in and out may re-trigger the reveal, which is acceptable and matches the observed behaviour.

## Contact

After the careers list, a contact section with about 3rem vertical padding and a top margin of about 2.5rem, set at about 2vh. Its heading, "Contact Us", is left-aligned, about 1.5rem, regular weight, white, with a top margin of roughly 5vh, about 1rem bottom padding, about 2.5rem bottom margin, and a dark-grey hairline rule beneath.

Below the heading, three stacked rows, each a flex row with about 0.5rem gap and about 0.75rem bottom margin. Each row pairs a mid-grey label with an underlined value link (underline offset about 4px, mid grey brightening to lighter grey on hover over 150ms):

- Label "Email:" — value `hello@verdant.example`, mailto link.
- Label "Careers:" — value `careers@verdant.example`, mailto link.
- Label "Address:" — value "212–372 Verdant Street West, Port Alder", plain text styled like the links but not a link.

Behind this section and the lower page, a particle field canvas covers the full page area behind the content, pointer-events none: roughly three hundred tiny dots in the particle grey `#333`, each only a pixel or two across, drifting slowly with slight random velocity, fading in and out near the edges, and gently attracted toward the pointer with a magnetic easing. The exact drift timing is continuous and not recorded as a discrete duration; implement it as a slow ambient canvas animation, keep it subtle, and disable it under reduced motion. The contact section reveals with the delayed 500ms reveal.

## Footer

The footer is a full-width black band with about 2rem vertical padding, a dark-grey hairline top border, and white text. Inside, a centred container with about 1.5rem horizontal padding, arranged as a centred column. The top row is a flex row, space between, items centred, with about 1rem bottom margin: on the left, the circular logo placeholder disc and "Verdant" wordmark as one link to the top, brightening slightly on hover; on the right, a small bordered language button labelled "FR" with about 0.75rem horizontal and 0.25rem vertical padding and a small corner radius, decorative only.

Beneath, a centred line at about 80% opacity: a short fictional tagline, "Decision systems for complex operations." Then a wrapping flex row, space between, small text at 0.875rem: on the left, "© 2026 Verdant Decision Systems. All rights reserved."; on the right, a "Privacy Policy" link, medium weight, underlined with about 4px offset, which may point to a placeholder anchor on the same page. On small screens both sides centre and stack with about 1rem bottom margin on the first. There are no social icons, newsletter fields, sitemap columns, or badges in the footer.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations are milliseconds. "Not recorded" means the effect was not observed with a measurable duration; do not invent one.

| Trigger | Element | Effect | Duration | Easing | Delay / repeat |
| --- | --- | --- | --- | --- | --- |
| Page load / scroll into view | Hero text block and each headline line | Opacity 0→1, translateY 20px→0, scale 0.98→1 | 500ms | ease-out | 0ms delay, once per entry |
| Scroll into view | Hero subtitle, call to action, mission, trusted-by, careers, contact sections | Opacity 0→1, translateY 20px→0, scale 0.98→1 | 500ms | ease-out | 300ms delay, may re-trigger on re-entry |
| Scroll into view (secondary pass) | Same reveal blocks | Shorter settle of the same properties | 300ms | cubic-bezier(0.25, 0.1, 0.35, 1) | 0ms delay |
| Continuous | Gradient phrase in headline line one | Background position 0% 50% → 100% 50% → 0% 50%, gradient sized 200% × 200% | 3000ms | ease (per-keyframe) | Infinite |
| Continuous | Client logo marquee track (four copies) | TranslateX 0 → −100% − 1rem gap | 20000ms | linear | Infinite |
| Continuous | Hero glow disc behind headline | Rotate 0deg → 360deg | 40000ms | linear | Infinite, alternate direction |
| Pointer move | Hero abstract shape group | Small translation following the pointer | 500ms | ease-out | Exact mapping not recorded |
| Hover | Navigation items, language toggle, hamburger | Text colour grey → white | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | — |
| Hover | "Get in Touch", contact value links, "View open roles" | Text colour mid grey → lighter grey / white | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | — |
| Hover | Circular apply buttons | Background and border → white, glyph → dark | 200ms | cubic-bezier(0.4, 0, 0.2, 1) | — |
| Tap / click | Mobile menu dropdown panel | Popover enter (fade with slight scale/translate) | 150ms | linear per keyframe | — |
| Tap / click | Mobile menu dropdown panel closing | Popover exit | 150ms | linear per keyframe | — |
| Click | "Case Studies" / "Careers" nav buttons | Smooth scroll to section | not recorded | browser smooth-scroll | — |
| Continuous | Particle field canvas | Slow drift, edge fade, pointer magnetism | not recorded | continuous | Infinite while visible |
| Hover | Logo group in header and footer | Opacity brighten | not recorded | — | — |
| Load | Page before content is ready | Plain black screen, no spinner | not recorded | — | Do not add a loader |

Notes: the reveal blocks were observed re-firing when scrolled out and back in, so a non-once intersection trigger matches the reference. The marquee, gradient wave, and rotating glow were all running at load in both desktop and mobile captures. No parallax scroll-jacking, pinned sections, horizontal scroll panels, cursor followers, page-transition overlays, or text-splitting character animations were observed.

## Responsive

Breakpoints follow the common scale measured in the stylesheet: 640px, 768px, 1024px, 1280px, and 1536px, with the meaningful layout change at 768px. Evidence was captured at two viewports: desktop 1440×900 (page height about 2693px) and mobile 390×844 (page height about 3058px); behaviour between and beyond those widths is interpolated from the measured breakpoints, not separately verified.

At desktop widths: inline navigation with divider and language toggle, hero headline about 5vh, hero block pulled up about −35vh, content column 85% wide, footer meta row split left/right.

At 768px and below: navigation collapses to the hamburger and dropdown panel, the divider disappears, the hero headline drops to about 4vh, and the hero block pulls up further, about −55vh, so the headline clears the tall abstract shape. The mission paragraphs, marquee, role rows, and contact rows remain single-column and full column width; role rows keep the circular apply button at the right edge with the text column's right padding preventing overlap. Footer meta centres and stacks. The marquee keeps travelling at the same 20,000ms period with the same edge fades; logo placeholder boxes may shrink but the five-logo set and four-copy loop stay. Horizontal overflow is hidden at all widths, and the sticky transparent header remains over the black ground throughout.

## What does not exist

- No cookie or consent banner, privacy pop-up, or preference centre in the build.
- No light mode or theme toggle; the page is always near-black.
- No pricing table, product screenshots, feature grid, testimonial cards, statistics band, or client case-study articles on this page, despite the "Case Studies" navigation label.
- No filled primary button anywhere; the only call to action is an underlined text link with an arrow.
- No form of any kind: no contact form, application form, newsletter input, or search field.
- No social-media icon row, video, audio, map, calendar embed, or chat widget.
- No secondary pages in this build: product names in the navigation are labels that scroll or sit inert, and the privacy link is a placeholder anchor.
- No loader, splash screen, intro gate, or "enter" button; content appears directly with the reveal motion.
- No custom cursor, magnetic buttons, tilt cards, or scroll-progress indicator.

## Build

Build a single static page with semantic landmarks: header with navigation, main containing hero, mission, trusted-by, careers, and contact sections in that order, and a footer. Use one stylesheet; a small script handles the mobile menu toggle, smooth-scroll navigation buttons, intersection-based reveals, the pointer-reactive hero shape, and the particle canvas. The gradient wave, marquee, and rotating glow are pure CSS keyframe animations using the durations and easings in §8A. Reveal blocks start from the hidden state only when script is present (add a class from script before observing), so no-script visitors see full content. Placeholder boxes are plain elements with border, muted fill, and centred label text; the logo disc and abstract hero shapes are inline SVG. All links are mailto or same-page anchors using `.example` addresses. Keep the palette to the seven measured values in §1 plus neutrals derived from them, set type by the character described there, and gate every continuous animation behind a reduced-motion media query.

## Verify

- Header is sticky and transparent; wordmark, divider, six nav items, and "FR" toggle appear on desktop; hamburger and 200px dropdown panel appear at 768px and below, entering and leaving in 150ms.
- Hero headline reads "Enterprise Decision Systems" over "for your Operations", with only "Decision Systems" in the animated green gradient sweeping on a 3000ms loop; subtitle and underlined "Get in Touch" link with arrow sit beneath.
- Reveal blocks rise 20px, fade in, and settle from scale 0.98 over 500ms ease-out, with the 300ms delay on subtitle, call to action, and all lower sections.
- Mission section shows exactly the two specified paragraphs, left-aligned, with no heading or imagery.
- Marquee shows five labelled logo placeholders in four copies, travelling linearly over 20000ms with black edge fades and no hover pause.
- Careers shows the heading, "View open roles" link, statement paragraph, and three roles with location and salary lines and circular apply buttons that fill white over 200ms on hover.
- Contact shows heading, hairline, and the three label/value rows with `.example` emails; particle field drifts faintly behind the lower page.
- Footer shows logo row, tagline, copyright line, and underlined privacy link, stacking centred on small screens.
- No cookie banner, form, filled button, social icons, loader, or external asset appears anywhere; horizontal overflow never occurs at 1440×900 or 390×844.
- With reduced motion enabled, marquee, gradient wave, glow rotation, and particles are still, and all content is fully visible.
