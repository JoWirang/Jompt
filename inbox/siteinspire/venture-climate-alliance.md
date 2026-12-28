---
title: Climatemere Capital Alliance Climate Network
sourceUrl: https://ventureclimatealliance.org/
siteType: Business & Services
author: agot
tags: climate venture network, interactive hero shapes, custom cursor, membership alliance, editorial sections
---

# Climatemere Capital Alliance Climate Network

## Role

You are a senior front-end engineer and motion designer building the public homepage of a fictional alliance of venture firms working on climate. You work from measured values only: palette, type sizes, section heights and timings below were captured from a real reference page by terminal dissection of its served HTML and inline CSS, inspection of its embedded hero script, and live CDP Animation-domain capture at 1920 by 1000 with a 390 by 844 mobile pass. Where the reference builder drives motion from JavaScript rather than CSS, that is stated plainly and the exact constants are given so the feel can be reproduced without guessing.

## Goal

Build one self-contained homepage, fictional organisation Climatemere Capital Alliance, that persuades venture investors that climate risk is investment risk and that membership gives them practitioner-built frameworks, guidance and a network. The page opens with a lavender hero band containing three huge brown geometric shapes that reshape themselves as the pointer moves, with an orange custom cursor dot. Below it, a calm white editorial column runs through focus areas, events, why-join argument, a dark statistic band, members, resources and a closing membership call. The tone is confident and institutional, never playful, except for that one interactive hero moment.

## Rules

- Fictional organisation, fictional member names, fictional events and fictional copy throughout. The only real-world reference allowed is the sourceUrl in the header; never name the reference organisation, its members, its events or its email address.
- Placeholder media only: labelled placeholder blocks or locally generated panels where logos, member marks and resource covers belong. Never hotlink reference imagery and never reproduce a photograph of a person.
- No currency symbols or currency codes anywhere. No phone numbers, no real email addresses; any contact-style link uses a reserved example domain inside a sentence, never as the final token of a sentence.
- Exact values over vibes: use the hex colours, pixel sizes, millisecond timings, easing curves and lerp constants given.
- The hero shapes and cursor are pointer enhancements only. Content must be complete and usable with keyboard, touch and reduced motion, where the shapes rest in their default pose.
- Honesty caveat: this specification is a measured approximation of a living page captured on one day. The reference is built with a visual site builder whose scroll-reveal animations are JavaScript-driven and did not surface as CDP Animation-domain events during capture; the only CDP events were the hero cursor transitions. Reveal behaviour is therefore specified from the served initial states and observed rendering, with timings labelled as builder-typical rather than CDP-rendered, and must not be presented as measured frame data.

# Replica Specification

## §1 Palette and type

Palette, measured from design tokens in the served CSS and rendered computed styles:

- Ink brown: #361d11, primary text, headings, borders and button outlines, rendered as rgb(54, 29, 17). Alpha variants ship as tokens: #361d11b3 at 70 percent, #361d1180 at 50 percent, #361d1166 at 40 percent, #361d1133 at 20 percent, #361d111a at 10 percent.
- Deep brown: #351a10, hero shape fill and dark band background, one step darker than ink brown.
- Lavender: #e2d7f8, hero band background, rendered as rgb(226, 215, 248); a close sibling #e3d5f7 appears in gradients, and alpha variants #e2d7f866, #e2d7f833 and #e2d7f81a ship as tokens.
- Signal orange: #ff6427, custom cursor dot fill; the token form is #ff6325 with a 50 percent variant #ff632580. Use #ff6427 for the cursor as rendered in the hero CSS and #ff6325 for token-driven accents.
- White: #ffffff page ground below the hero, card surfaces, text on dark bands.
- Black: #000000 appears in builder defaults and shadows at low alpha, for example #0000001a; body text is ink brown, not black.
- Muted grey: #ababab and #666666 tokens for secondary text and dividers. A soft lilac-grey #c4b8d4 appears in borders and placeholder fills.
- Link blue rgb(0, 153, 255) is a builder default inside rich text; override it to ink brown with an orange underline on hover so no stray blue survives.

Type: headings use a heavy grotesque in the Messina Sans Web Black style, weight 900; body uses Messina Sans Web Book for regular text and Messina Sans Web SemiBold for emphasis, with Inter and Inter Display as the builder fallback stack and Fragment Mono for any mono labels. In this build, load a heavy grotesque with true 900 weight, for example Archivo Black or Inter Tight at 900, plus Inter for body, and keep the family names in CSS variables so a licensed font can drop in later. Never fake the 900 with a synthetic bold on a 700.

Type scale, measured at 1920 by 1000:

- H1: 64px, weight 900, line-height 76.8px (1.2), ink brown, left aligned, two lines with a hard break after the first clause. At 390 by 844 it rendered at 41px.
- H2 section titles: 42px, weight 900, line-height 50.4px (1.2), ink brown.
- Dark band statement: 32px, weight 400, line-height 32px (1.0), white, book weight rather than black, so the band feels like a spoken aside.
- Eyebrow section labels: small uppercase, letter-spaced, semibold, ink brown at reduced opacity, for example FOCUS AREAS, EVENTS, WHY JOIN.
- Body: 16px to 18px, line-height about 1.5, ink brown; card body copy slightly smaller with the same leading.
- Buttons: semibold label with a small arrow icon in a 4px-radius wrapper; primary button is transparent fill, 1px solid ink brown border, 12px radius, ink brown text.

## §2 Page structure at a glance

Rendered section heights at 1920 by 1000, in order: hero 500px on lavender; focus areas 710px white; events 857px white; why-alliance argument 889px white; resources 781px white; why-join and membership close 1065px white; then a slim footer. The members block and the dark statistic band sit inside the argument and resources flow as full-width bands within those heights. Total rendered body height was 7321px at desktop and 11194px at 390 by 844, with no horizontal overflow on mobile, scrollWidth exactly 390. A fixed or sticky top navigation carries the wordmark and four links: Focus Areas, Members, Resources, Events, plus a menu button on small screens that swaps its label between Menu and Close.

There is no video element and no canvas element. The hero shapes are inline SVG inside an embedded frame in the reference; build them as inline SVG in the main document instead, which is simpler and accessible. Several other iframes in the served HTML are builder embeds; do not replicate tracking or embed frames.

## §3 Navigation

Top bar: white or transparent over the lavender hero, wordmark placeholder at left, the four links at right in semibold ink brown, generous gaps, hover state an orange underline or colour shift to signal orange. On mobile the links collapse behind a Menu button; opening swaps the label to Close and drops a full-width panel with the same four links stacked large. The reference ships three navigation variants in its markup for desktop, tablet and mobile breakpoints; build one responsive nav with the same visible behaviour. Keep the bar sticky so the membership call in the final section is never the only way back to the top.

## §4 Interactive hero

The hero band is 500px tall at desktop, background lavender #e2d7f8, position relative, overflow hidden, cursor none over the shape layer. Two layers share the band: the shape layer behind, and the text container in front with the H1, a subline and a paragraph, then the primary button.

Shape layer, measured from the embedded hero code: a flex row, absolute inset 0, overflow hidden, justify-content space-between, background lavender. Three SVG shapes, all filled deep brown #351a10, height 100 percent, flex-basis 33.333 percent each. Left shape: a right triangle, viewBox 0 0 893 547, path from top-right to bottom-left to top-left, preserveAspectRatio none, transform-origin left. Centre shape: a half-disc, viewBox 0 0 275 547, a semicircle bulging right, position absolute, top 0, bottom 0, width 20 percent, transform-origin top centre. Right shape: a right triangle mirrored, viewBox 0 0 275 547, preserveAspectRatio none, transform-origin right.

Pointer choreography, exact constants from the embedded script: a normalised heroX starts and rests at 0.66666. On mousemove over the hero, targetX is the pointer x divided by hero width, clamped by the geometry itself. Each animation frame, heroX lerps toward targetX with factor 0.08. Transforms applied every frame: left triangle scaleX equals 2.5 times heroX; centre half-disc translateX equals heroX times 70vw; right triangle scaleX equals 2 times (1 minus heroX). On mouseleave, a return loop lerps heroX back to 0.66666 with factor 0.05 per frame until within 0.001, applying the same transforms. On mouseenter the frame loop starts; it stops when the pointer leaves and the return completes. Initial transforms are applied once on load so the resting pose matches heroX 0.66666: left scaleX about 1.667, centre translateX about 46.7vw, right scaleX about 0.667.

Custom cursor: a 2rem by 2rem absolutely positioned element, pointer-events none, opacity 0, transition opacity 300ms ease-out. Inside it, a dot at 100 percent width and height, border-radius 9999px, background #ff6427, transform scale(0), transform-origin centre, transition transform 500ms cubic-bezier(0.175, 0.885, 0.32, 1.275), a gentle overshoot. When the hero is hovered, cursor opacity goes to 1 and the dot scales to 1. The cursor element itself is positioned by the same frame loop, translate to pointer x minus 16px, pointer y minus 16px, so the 32px dot centres on the pointer. CDP captured exactly these two transitions, opacity 300ms ease-out and transform 500ms with the overshoot curve, each twice across enter and leave. Hide the native cursor only over the shape layer, never over text or the button, and restore it entirely on touch devices.

Hero copy, fictional: H1 Manage risk, then a line break, seize opportunity. Subline: Enabling climate-aligned value creation from inception to scale. Paragraph: The alliance equips venture firms with practitioner-built frameworks, resources, intelligence and opportunities to navigate the climate transition. Button: See Our Work, linking to the focus areas section, with the arrow icon wrapper from §1.

## §5 Focus areas

White section, container centred with wide side padding. Header row: eyebrow FOCUS AREAS, H2 What we are focused on, and a See All Focus Areas link aligned opposite. Below, three focus cards in a row at desktop, each with a year label, a title and a paragraph. Fictional cards mirroring the measured structure: 2026, Climate Tech Scaling, market intelligence, guidance and key connections for scaling climate infrastructure, including sector pathways, capital-stack guides and ecosystem programming. 2025, Policy Engagement, policy support for climate-aligned portfolio companies, including curated resources, webinars and connection opportunities. 2024, Climate Strategy and Disclosure, practitioner-built frameworks for assessing, tracking and communicating portfolio climate positioning, designed for lean investment teams. Cards are flat white with hairline ink-brown borders at low alpha, small radius, generous padding; the year sits as a mono or eyebrow label above the title. Hover lifts the border to full ink or tints the card lavender at 10 percent; keep it subtle and instant-feeling, 150ms ease-out on border-color and box-shadow, matching the builder transition tokens found in the served CSS.

## §6 Events

White section. Eyebrow EVENTS, H2 What is on our calendar, See All Events link opposite. Two event rows at desktop, each a bordered row or card with a date block, a title and a short description. Fictional entries in the measured shape: a January date with a sustainability-week gathering title and a line saying members attending can write to the alliance for reception details, using a reserved example domain inside the sentence; and an April date with a climate-week title and a line saying details will be announced here. Dates use a semibold label, titles use the heavy grotesque at card size, descriptions in body text. Rows stack on mobile with the date above the title.

## §7 Why the alliance, statistic band and members

Argument section: eyebrow WHY THE ALLIANCE, H2 By venture capital, for the teams we invest in, a supporting line Practical tools for a transition that is already underway, then a paragraph arguing that whether a fund is generalist or climate-only, managing climate risk and opportunity is now core to good investing, and that the alliance equips member firms and their portfolio companies with voluntary, practitioner-built resources from day one. A See All Resources link closes the block.

Statistic band: full-width deep brown #351a10, white text, the 32px book-weight statement Climate risk is investment risk, followed by a supporting paragraph in the measured shape: most limited partners now expect a climate strategy from their managers, the question is not whether to act but how to do it well, with or without a dedicated sustainability team. Keep the statistic as a fictionalised proportion in words or a round figure clearly presented as illustrative; do not copy the reference figure as a real claim. The band is the visual anchor of the page; give it the tallest vertical padding of any band.

Members block: eyebrow MEMBERS, H2 Leaders from across the venture industry, a paragraph describing membership across energy, industrialisation, transport, built environment, food and agriculture, carbon removals, applied intelligence and enterprise software, then a grid of member logo placeholders, labelled grey-lilac blocks with fictional firm names, and a See All Members link. Logo placeholders are uniform height, muted, and brighten on hover over 150ms.

## §8 Resources and membership close

Resources section: eyebrow RESOURCES, H2 Explore our work, See All Resources link opposite. Three resource cards with a category label, title and description, fictionalised in the measured shape: an innovation scaling initiative with a regional climate technology ecosystem guide; a two-year initiative helping climate technologies cross the missing middle from concept to commercial scale; and a climate solutions framework with value-creation practices segmented by commercialisation stage. Card treatment matches §5.

Why-join close: eyebrow WHY JOIN, H2 Access frameworks, guidance and a network that compounds. A Ready To Join prompt, then three benefit columns: Tools and Frameworks, practitioner-developed resources built by and for venture investors; Expert Guidance, plan, track and share progress with integrated dashboards; Member Network, a trusted network sharing knowledge and practices. Closing block: Join us, a line saying membership is open to venture investors anywhere in the world and inviting the reader to complete the membership form, and a primary button. The form itself is out of scope; the button links to a placeholder anchor.

Footer: slim, white, top hairline, a Privacy Policy link and a copyright line with the fictional organisation name and year. No newsletter form, no social icon row and no address block were rendered; do not add them.

## §8A Motion Table

Capture summary: CDP Animation-domain capture at 1920 by 1000, domcontentloaded variant with hover sweep over navigation and hero, stepwise scroll to the footer and a 390 by 844 mobile pass, produced 4 genuine events, all from the hero custom cursor. No consent, loader, spinner, player, skeleton, challenge, shimmer or autofill artefacts appeared, and none are specified. The builder scroll-reveal system ships elements at opacity 0 with will-change hints (387 opacity-0 inline styles and 53 will-change declarations in the served HTML) and animates them from JavaScript; those animations did not surface as CDP events, so their rows are labelled builder-typical and their durations are guidance, not measurements. Rows are labelled CDP-rendered, CSS-measured, JS-literal or builder-typical.

| # | Trigger | Element and property | From to | Duration and delay | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Evidence |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Pointer enters hero | Custom cursor container opacity | 0 to 1 | 300ms | ease-out | None, hero only | CSS transition; free alternative identical, no library | Cursor disabled, native cursor restored | CDP-rendered, opacity 300ms ease-out, twice across enter and leave |
| 2 | Pointer enters hero | Cursor dot transform scale | scale 0 to scale 1, origin centre | 500ms | cubic-bezier(0.175, 0.885, 0.32, 1.275) overshoot | None | CSS transition | As row 1 | CDP-rendered, transform 500ms with the overshoot curve, twice |
| 3 | Pointer moves in hero | Three SVG shapes transform | Left scaleX 2.5 times heroX, centre translateX heroX times 70vw, right scaleX 2 times (1 minus heroX); heroX rests at 0.66666 | Continuous, lerp factor 0.08 per frame toward pointer ratio | Exponential lerp, no fixed easing | None; shapes ignore scroll | Vanilla requestAnimationFrame in the reference embed; free alternative is the same loop, or a motion library spring with equivalent settle | Shapes rest at heroX 0.66666, no pointer response | JS-literal constants from the embedded hero script; observed live on hover sweep |
| 4 | Pointer leaves hero | Three SVG shapes transform | heroX returns to 0.66666 | Lerp factor 0.05 per frame until within 0.001 | Exponential lerp | None | Same frame loop | Already at rest | JS-literal |
| 5 | Pointer moves in hero | Cursor element translate | Pointer position minus 16px on both axes, 32px dot centred | Every frame, no lag beyond the frame | Linear follow | None | Same frame loop | Disabled with row 1 | JS-literal |
| 6 | Scroll into view | Section headers, cards and bands opacity and translateY | Opacity 0, small downward offset, to opacity 1, offset 0 | Guidance 600ms, stagger about 80ms between siblings | Guidance ease-out | Once per element, threshold near viewport entry | Builder reveal system in the reference; free alternative IntersectionObserver adding a class with CSS transitions | Elements visible immediately, no offset | Builder-typical; initial opacity-0 states CSS-measured in served HTML, timings not CDP-rendered |
| 7 | Hover | Cards border-color and box-shadow | Hairline alpha to full ink, soft shadow in | 150ms | ease-out | None | CSS transition from builder tokens | Instant state change | CSS-measured, border-color and box-shadow 150ms ease-out in served CSS |
| 8 | Hover | Buttons and links background and opacity | Transparent to lavender tint or ink fill; arrow nudges right | 150ms | ease-out | None | CSS transition from builder tokens | Instant state change | CSS-measured, background-color and opacity 150ms ease-out |
| 9 | Mobile menu toggle | Navigation panel opacity and height | Closed to open, label swaps Menu to Close | Guidance 300ms | ease-out | Panel overlays content, body scroll optional lock | Builder variant swap in the reference; free alternative CSS class toggle | Instant swap | Builder-typical; Menu and Close labels measured in served HTML |
| 10 | Carousel or gallery controls, if added | Progress bar width and arrow opacity | Width transition on the active segment; arrows opacity on hover | 300ms width, 200ms opacity | ease | None | Inline styles in the reference embed; free alternative identical CSS | Instant width change | CSS-measured from inline styles; only build if a gallery is added, none rendered on the homepage capture |

Reduced motion: the served CSS contains no prefers-reduced-motion block, which is a gap in the reference, not a behaviour to copy. In this build, under prefers-reduced-motion reduce, disable the custom cursor and restore the native cursor, rest the hero shapes at heroX 0.66666 with no pointer response, show all reveal elements immediately, and make every hover and menu transition instant. The single keyframe animation in the served CSS is a 600ms linear infinite spin, a builder loading indicator; it is an excluded loader artefact and must not be replicated as page decoration.

Rendered versus declared notes: the two cursor transitions rendered exactly as declared, 300ms ease-out and 500ms cubic-bezier(0.175, 0.885, 0.32, 1.275). Hero shape motion is JavaScript lerp, so it produces no CDP Animation events by design; its constants above are the measurement. Reveal rows carry guidance timings because the builder animates from JavaScript outside the Animation domain; presenting them as measured would be dishonest.

## §9 Responsive

Builder breakpoints measured in the served CSS: mobile up to 809.98px, tablet 810px to 1279.98px, desktop from 1280px, with a secondary 810px to 1199px range in some components. Behaviour per range:

- Desktop from 1280px: hero 500px, H1 64px, H2 42px, three-column cards, section heights as §2.
- Tablet 810px to 1279px: hero text container narrows, cards go two-up or stack with the third full width, navigation links remain visible until space forces the menu.
- Mobile up to 809px: H1 41px at 390 wide, navigation behind the Menu button, cards and event rows single column, benefit columns stack, hero band shorter with shapes still resting at heroX 0.66666 and no custom cursor. Body height 11194px at 390 by 844, scrollWidth 390, no horizontal overflow.

Touch: no cursor none, no shape chasing; tapping the hero does nothing, and all links keep 44px minimum targets. The centre half-disc at 20 percent width and 70vw travel must never cover the hero button at any width; keep text and button in a layer above the shapes with pointer events intact.

## §10 What does not exist

Do not invent any of the following; capture found none of them on the homepage: no video, no canvas, no WebGL, no newsletter form, no cookie banner in the rendered page, no social icon row, no testimonials, no pricing, no member login, no search, no blog feed, no map, no chat widget. The reference organisation name, its real members, its real events and its real contact address must not appear; every name on the page is fictional. A gallery progress bar and arrow controls exist only as inline styles inside an embed; no gallery rendered during capture, so row 10 is conditional.

## §11 Build

Build as a single page with semantic landmarks: header navigation, main with hero and five sections, footer. Plain HTML, CSS and TypeScript is enough; a component framework is acceptable but no animation library is required, since the hero is a small frame loop and reveals are an IntersectionObserver plus CSS transitions. Put fictional members, events, resources and focus areas in one data object so copy can change without touching markup. Inline the three hero SVGs with aria-hidden true and focusable false; the hero text carries the meaning. Fonts: heavy grotesque at 900 plus Inter, display swap, variables for family names. No external requests beyond fonts; no analytics, no builder embeds, no tracking frames.

Accessibility: skip link, visible focus outlines in signal orange or ink brown, menu button with aria-expanded, hero shapes decorative, cursor enhancement never the only indicator of interactivity, contrast of ink brown on lavender and white on deep brown checked at every size, and the reduced-motion behaviour from §8A implemented even though the reference omits it.

## §12 Verify

Check each item in a browser before calling the build done:

1. Load at 1920 by 1000: lavender hero 500px, H1 64px weight 900 in ink brown #361d11, shapes resting at left scaleX about 1.667, centre translateX about 46.7vw, right scaleX about 0.667.
2. Move the pointer across the hero: shapes reshape smoothly with the 0.08 lerp, orange dot fades in over 300ms and scales up over 500ms with the overshoot curve, native cursor hidden only over the shape layer.
3. Leave the hero: dot shrinks and fades, shapes ease back to the resting pose with the 0.05 return lerp and stop.
4. Scroll the page: sections reveal once with a gentle rise, no element stays at opacity 0, statistic band reads white on #351a10 at 32px book weight.
5. Hover cards, buttons and links: 150ms ease-out border, shadow, background and opacity changes, no layout shift.
6. Section order and heights approximate §2 at desktop; footer shows only privacy link and copyright.
7. At 390 by 844: H1 41px, menu button swaps Menu and Close, single-column cards, no horizontal scroll, no custom cursor, shapes at rest.
8. With reduced motion emulated: native cursor everywhere, shapes static, all content visible without scrolling choreography, transitions instant.
9. Keyboard only: skip link, nav, hero button, every card link and footer reachable with visible focus, menu operable with Escape.
10. Search the built files for currency symbols, currency codes, phone patterns and the reference organisation name; all must return zero results.
