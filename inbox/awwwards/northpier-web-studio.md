---
title: Northpier Web Studio — Websites That Bring in Work
sourceUrl: https://melbournewebstudio.com.au/
siteType: Agency & Studio
author: tole
tags: web design studio, agency homepage, dark navy, orange accent, testimonial slider
---

# Northpier Web Studio — Websites That Bring in Work

## Role

You are a senior front-end engineer and visual designer rebuilding a single agency homepage for a fictional web design studio called Northpier Web Studio. The studio designs and builds websites for local service businesses, looks after hosting and upkeep, and helps clients get found in search. You work from this specification alone. You do not fetch, copy, or imitate any real company's branding, name, logo, wordmark, client list, reviews, contact details, copy, or photography. Every person, client, project, quotation, figure, and contact detail in the build is invented for this fictional brand or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static or plainly generic treatment instead and leave the timing unclaimed.

## Goal

Build one self-contained homepage that feels like a confident, sales-minded local agency: a dark navy-and-black page with white panels, bright orange accents, and a purple-blue gradient used as a highlight field; very large bold rounded sans headings; a header with a full navigation row and a pill call-to-action; a hero that names the trade plainly, promises measurable results, lists the services in a strip, and shows three tall phone-shaped project panels; two large service cards with a category strip; a sideways-advancing row of nine client review cards; six featured project cards; an about section with six value cards; a morphing tab menu whose highlight moves behind the hovered item; a final call-to-action; and a dark footer with link groups and contact details. The mood is energetic and commercial rather than minimal or editorial: big type, rounded cards, pill buttons, star ratings, and repeated invitations to start a project. Motion is mostly small and functional — dropdowns scale open, arrows shift on hover, buttons sweep a fill, images ease under the pointer, the mobile menu slides in — plus the review row advancing sideways on its own. Nothing gates the page, nothing pops up, and no banner interrupts the first screen.

## Rules

- Fictionalise everything: the brand is Northpier Web Studio, based in the invented Harbour City. Do not name any real studio, client, reviewer, search engine, website builder, carousel library, form library, social platform, or person. Generic words such as "web design", "search optimisation", "hosting and care", "client reviews", and "featured projects" are fine.
- One page only: the studio homepage. Do not build a landing-page variant, a pay-later offer page, a quiz, a pricing page, a process page, a frequently-asked-questions page, a blog, a case-study page, or a contact page. The sections below are the whole page.
- No cookie or consent banner of any kind, in any language. No announcement bar, no intro loader, no splash screen, no percentage counter, and no enter gate: the page loads straight into the header and hero.
- No real photography, logos, client artwork, or screenshots. The studio logo is set as a text wordmark. Every project image, phone panel, and about image is a labelled placeholder media box in flat colour or a soft gradient, announcing what it stands in for. Never hotlink an image and never embed an external video; there is no video, canvas, or iframe anywhere on the page.
- All links are inert placeholders pointing at example destinations such as `https://northpier.example/` paths or `#` anchors within the page. Contact details use `.example` domains only, for example `hello@northpier.example`. The phone number, if shown, is an obviously fictional placeholder such as `0000 000 000`, never a dialable real number.
- There is no working form on this page. The calls to action are anchor-styled pill buttons that scroll to the final call-to-action section or point at an example destination; they submit nothing.
- Use only the measured hex values listed in §1 for brand colour, plus the purple-blue gradient field that is described in words there because no measured hex was recorded for it. Do not invent additional brand hexes and present them as measured; secondary tones may be derived by opacity over the listed colours.
- Typography is described by character, not by proprietary family name: a bold, rounded, modern display sans for headings and the wordmark, and a plain neutral sans for body text, both from system or open font stacks.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or uses an obviously generic treatment; do not fabricate millisecond values for it or present a generic choice as measured.
- Respect `prefers-reduced-motion`: with it set, the review row stops advancing, hover transforms and the tab fade do not run, the mobile menu appears without sliding, and all content is simply visible and still.
- Keep the page accessible: semantic landmarks, a logical heading order with exactly one `h1` (the hero heading), visible focus states, sufficient contrast for body text on both the dark ground and the white panels, real buttons for the menu toggle, dropdown, tabs, and slider arrows, and placeholder panels that announce what they stand in for. The review slider must be operable by keyboard and must not trap focus.
- The build is a single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript for the dropdown, the mobile menu, the review slider, and the morphing tabs. No frameworks, no external requests, no analytics, no tracking pixels.

# Replica Specification

## §1 Palette and type

Measured palette — use these values and no other brand hexes:

- White `#fff` — text on the dark sections, the light panels and cards, and the review cards.
- Black `#000` — the deepest ground: parts of the header, footer, and dark section backgrounds, and text on white panels.
- Near-black `#0e0e11` — the lifted dark surface for cards and panels sitting on the black ground, so edges read without a border.
- Deep slate-navy `#263238` — the navy end of the dark palette: secondary dark panels, the category strip ground, and quiet dividers on dark.
- Pale grey `#f3f3f3` — the light secondary area: alternating section ground and the inside of light cards, keeping white for the cards themselves.
- Mid grey `#555` — secondary text, captions, roles under reviewer names, and quiet labels on light ground.
- Amber-orange `#ffa100` — the bright accent: pill call-to-action buttons, star ratings, check marks, small highlights, and the active tab marker. Use it as an accent, never as a large flat field behind body text.

One further colour field was observed but no measured hex was recorded for it, so it is described in words only and must not be given an invented hex presented as measured: a purple-blue gradient, running from a violet-purple into a saturated blue, used as a highlight wash behind parts of the hero and call-to-action areas and inside some placeholder media boxes. Choose the two stops by eye so the gradient sits comfortably between the slate-navy ground and the amber-orange accent, and keep white text on it only at large sizes. Everything else is black, navy, white, pale grey, or the orange accent. Corners are generously rounded: pill buttons are fully rounded, project and reason cards use large radii in the region of 12px to 2rem, carousel arrows are round, and small badges are circular. Shadows are soft and dark; panels separate mainly by ground contrast.

Typography, by character:

- Headings and wordmark: a very bold, rounded, modern display sans with tight line-height, sentence case, set very large. The hero heading is the largest text on the page; a measured fluid scale for the biggest text runs from about 2.76rem up to about 4.26rem, and the next scale down, used for section headings, runs from about 2.30rem up to about 3.20rem. Let headings scale fluidly between those bounds rather than jumping at breakpoints.
- Section headings: the same bold display sans at the section scale, often two or three words, sometimes with one word or line picked out in the orange accent or the gradient.
- Body: a plain, neutral sans at a compact, comfortable reading size, line-height around 1.5, white on dark ground and near-black or mid grey on light ground. Sentences are short, direct, and sales-minded.
- Labels and eyebrows: small bold sans labels, some in capitals with letter-spacing (the category strip, section eyebrows), others in sentence case (navigation, footer links, button labels). Button labels are bold and compact.
- Card titles: bold display sans at a modest size; reviewer names bold, their roles smaller in mid grey.

Layout rhythm: a wide content column with modest side margins, sections separated by large vertical padding, and alternating dark and light grounds so each block reads as its own band. Card groups sit in rows on desktop — two service cards, six project cards in a grid, six value cards in a grid — and the review row bleeds sideways as a slider. The hero pairs its text with the three phone panels. Nothing is narrow or centred-column editorial; the page is built to fill a wide screen.

## §2 Header and navigation

At the very top, a dark header bar. On the left, the wordmark "Northpier" with "Web Studio" as a smaller second line or suffix, set as text in the bold display sans, white on the dark ground, with a small orange dot or square as the only mark. It is type, not an image, and it links to the top of the page.

Across the middle or right, the navigation row in small bold sans: Home, Services, Web Design & Development, Web Maintenance & Hosting, Our Work, Blog, About us, Contact us. The Services item carries a small arrow and opens a dropdown panel on hover or focus: the panel scales and fades open (see §8A) while its arrow rotates, and it lists the two service names as inert example links. The remaining items are plain inert links; the current page, Home, may carry the orange accent. On the far right, a fully rounded pill button in amber-orange with dark text, labelled "Get Started", pointing at the final call-to-action section.

On narrow screens the navigation row and the pill button give way to a hamburger toggle at the right of the bar. Activating it slides an off-canvas menu panel in from the left over a dimmed backdrop, the toggle's bars rotating into a close cross (see §8A); the panel lists the same navigation labels stacked, plus the "Get Started" pill. A close control inside the panel and the backdrop itself dismiss it. The header itself does not shrink, hide, or change colour on scroll in any way that was recorded; keep it as a simple bar, sticky or static, without inventing a scroll transformation.

## §3 Hero

Directly beneath the header, the hero on the dark navy-black ground, washed in places with the purple-blue gradient described in §1. The single `h1` names the trade and place plainly, along the lines of "Harbour City Web Design Studio" — very large, bold, rounded display sans, white, tight line-height, across two or three lines. Beneath it a subheading in the same display character at a calmer size, along the lines of "A results-first web team, driven by people and pride in the work." Then a service strip: a single line of small bold labels separated by dots or slashes — web design, digital marketing, search optimisation, web maintenance — in white or pale grey, with the separators in orange.

A supporting paragraph in the plain sans follows, paraphrased along these lines: the studio builds websites that reshape a business's online presence and bring in measurable results, joining more than a hundred and twenty local businesses that have changed how they show up online. Keep it to two or three sentences, narrower than the heading. Below it, the orange pill "Get Started" button again, larger than the header one.

To the right of the text on desktop, and below it on narrow screens, three tall phone-shaped placeholder panels stand in a row, slightly overlapping or staggered in height, each a rounded rectangle with a portrait aspect, filled with flat colour or the gradient and labelled as a phone screenshot placeholder for an invented client. They are media boxes, not images. In the reference these panels shift slightly as the page scrolls; the amount and timing of that shift were not recorded, so the build either keeps them still or gives them a plainly generic, subtle scroll offset that is not presented as measured (see §8A). No badge, countdown, star row, or scroll cue sits in the hero; the heading, strip, paragraph, button, and phone panels are the whole block.

## §4 Services

A services section, on a light pale-grey ground or a lifted dark panel so it separates from the hero. The heading, in the bold display sans, along the lines of "Services built to grow a stronger brand". Beneath it, two large service cards side by side on desktop, stacking on narrow screens. Each card is a big rounded rectangle with generous padding, a small icon-like placeholder mark, a bold title, a short paraphrased description, and a pill or text button with a right-pointing arrow.

The two services, with invented descriptions in the same spirit:

- Web Design & Development — a website that lifts credibility, visibility, and brand identity, designed around the enquiries the business actually wants.
- Web Maintenance & Hosting — peace of mind from full hosting and upkeep: updates, backups, and small fixes handled, built on a solid base with care that does not stop at launch.

The card buttons sweep a fill across themselves and shift their text colour on hover over a measured 500ms ease-out (see §8A), and their arrow icons move on hover over a measured 350ms. Card imagery, if any, is a labelled placeholder box and eases its transform under the pointer over a measured 300ms ease-in-out.

Below the cards, a category strip: six labels in a row or wrapped grid, small bold capitals or sentence case — WEB DESIGN, BRAND DESIGN, DIGITAL MARKETING, Search engine optimisation, Graphic Design, WEB HOSTING — set as quiet text or as outlined chips on the slate-navy ground. The strip is a label row, not a set of working filters; the labels are inert.

## §5 Testimonials

A testimonials section on the dark ground. A small eyebrow label along the lines of "What clients say", then the heading "Happy Customers" in the bold display sans, a supporting line paraphrased along these lines — client stories about how the studio's web design helped them reach their business goals — and a rating line: five orange stars with a short line along the lines of "Rated five stars by our clients", the figure invented and generic.

Below, nine review cards in a horizontal slider that advances sideways on its own, with round arrow buttons at the side or beneath for manual movement. Each card is a white or near-black rounded rectangle carrying a row of five orange stars, a short paraphrased quote in the plain sans, and the reviewer's invented name with their invented role and business beneath in mid grey. The nine reviewers and the spirit of their quotes, all invented:

1. Dana P., Manager at a performance car workshop — three years of close work with the studio, central to the business's growth.
2. Samir K., Owner of a dental clinic group — the studio looks after three clinic sites, responds fast, and keeps the team informed.
3. Priya A., Director of a skin clinic — a fresh look for the clinic site with the online store kept running smoothly for over three years.
4. Tom W., Artist — a portfolio site built with an easy process from start to finish.
5. Moses L., Owner of a courier firm — a great team throughout, highly recommended.
6. Vera G., Owner of a barber studio — an excellent job on the business website, a supportive team.
7. Nadia R., Owner of a neighbourhood restaurant — professional, friendly work on all digital content, including the website.
8. Chris D., Fitness coach — a business website built with real attention to detail and quality.
9. Leo M., Director of a finance training firm — an old site rebuilt completely, with quality design and a good experience for visitors.

The slider's sideways advance was observed, but its interval and slide speed were not recorded; the build advances the row with a plainly generic interval chosen by the builder and does not present that interval as measured, pauses on hover, focus, and touch, and stops entirely under reduced motion (see §8A). Cards that are partly off-screen are clipped by the slider track, never by the page; the page itself never scrolls sideways.

## §6 Featured projects

A featured projects section, heading "Featured Projects" in the bold display sans, with a short supporting line paraphrased along these lines: recent website concepts brought to life for businesses across many industries. Six project cards in a grid — three across on desktop, stacking down on narrow screens. Each card is a large rounded rectangle: a labelled placeholder media box filling most of the card, the invented project name in bold, and a category label in small grey text. The six invented projects and categories:

1. Harbour Skin Clinic — Website Design
2. Northline Coaching — Website Design
3. Rapid Plumb Co — Website Design
4. Verdant Pantry — eCommerce Development
5. Cobalt Funding — eCommerce Development
6. Summit Supplements — eCommerce Development

On hover, each card's image area eases its transform over a measured 400ms (see §8A) and an overlay panel rises into place over a measured 200ms, carrying the project name and a "View project" style label with an arrow; the arrow shifts on hover over a measured 350ms. The cards are inert example links. No filter bar, load-more button, or case-study content sits in this section; the six cards are the whole block.

## §7 About and values

An about section pairing text with imagery. The heading along the lines of "About Northpier Web Studio" in the bold display sans. An introduction paraphrased along these lines: where new ideas meet careful craft — founded in 2016 by a group of university friends, the studio has grown into a full web design team. A subheading along the lines of "What makes the studio different", then six value cards in a grid, each a rounded panel with a bold title and a short paraphrased body:

- Excellence Driven — going beyond the usual limits of web design for high-performing, polished experiences.
- Client-first Collaboration — close collaboration shaped around what each client wants to achieve.
- Always Learning — ongoing education to stay ahead of web technology and trends.
- Integrity and Transparency — straightforward communication and ethical practice in every interaction.
- Results-first Approach — measurable results that drive real business growth.
- Attention to Detail — high-quality delivery with an emphasis on precision and consistency.

Beside or above the cards, one or two labelled placeholder media boxes stand in for team or studio photographs, easing their transform under the pointer over a measured 300ms ease-in-out (see §8A). No team member names, portraits, statistics row, or timeline sits in this section beyond the founding line in the introduction.

## §8 Morphing tab menu

A morphing tab menu block: a row of large menu items that double as tabs, with a highlight background panel that sits behind the active or hovered item and moves between items. Two tab panels sit beneath the row; activating an item shows its panel with a measured 400ms fade-in (see §8A), the incoming panel starting transparent and settling to full opacity with no travel. The highlight panel itself fades in over a measured 300ms when it first appears, and the active item's text colour eases over a measured 300ms; the travel of the highlight between items was not isolated with a recorded timing, so the build moves it with a plainly generic transition that is not presented as measured.

The panel copy in the reference was not recorded in a form this specification can reproduce, so the two panels carry short invented generic content in keeping with the studio: for example a "Design" panel describing custom website design in two sentences with a labelled placeholder media box, and a "Care" panel describing hosting, maintenance, and ongoing support the same way. The tab labels are invented to match. The block is a self-contained interactive panel, not a second navigation system: it does not change the page URL, and both panels' content is present in the document for assistive technology with the inactive one hidden.

## §9 Final call-to-action

A final call-to-action band on the dark ground with the purple-blue gradient wash. A heading in the bold display sans along the lines of "Ready for a fresh start for your brand? Begin today", a supporting line paraphrased along these lines — connect with the studio to begin the path to a stronger online presence — and the orange pill "Get Started" button, pointing at an example destination such as `https://northpier.example/start`. The button sweeps its fill and shifts its text colour on hover over the same measured 500ms ease-out as the service buttons (see §8A). No form, countdown, badge, or guarantee text sits in this band; heading, line, and button are the whole block.

## §10 Footer

A dark footer on black. The wordmark again in the bold display sans, then the invented contact block in the plain sans: "Unit 4, 18 Laneway Parade, Harbour City", `hello@northpier.example`, and the fictional phone placeholder `0000 000 000`. Three link groups in columns, each with a small bold heading and inert example links:

- Links: Home, About, Our Work, Contact, FAQs, Blog, Sitemap, Schedule Meeting.
- Services: Web Maintenance & Hosting, Web Design & Development.
- Resources: Terms and Conditions, Privacy Policy.

Footer link text colour eases on hover over a measured 300ms ease-in-out (see §8A). A closing line along the lines of "Copyright © 2026 by Northpier Web Studio. All rights reserved." sits at the very bottom in small grey text. No social icons with real destinations, newsletter field, or payment marks sit in the footer; if social placeholders are shown at all, they are plain labelled boxes pointing at example destinations.

## §8A Motion Table

Timings below are the measured values for this page. "Rendered" rows were observed running in the page at desktop width (1440×900), phone width (390×844), or both, as noted. "Measured CSS" rows come from the page's measured style values. Anything not observed and not measured is "not recorded" and must not be given an invented precise timing.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Tab panel fade-in | Page load and tab activation | Morphing-menu tab panels (2 panels) | 400ms | 0ms | ease | Rendered at both widths: both panels ran the fade on load, opacity sampled from 0 to 1 with no transform travel; the same 400ms ease value is in the measured CSS. |
| 2 | Morphing highlight fade-in | First hover or activation | Highlight background behind the active menu item | 300ms | 0ms | ease | Rendered at both widths: the highlight's opacity transition ran 300ms ease, sampled from 0 to 1. Its travel between items was not isolated; travel timing not recorded. |
| 3 | Active menu item colour | Hover or activation | Morphing-menu item text | 300ms | 0ms | ease | Rendered at both widths as a colour transition on the active item. |
| 4 | Services dropdown open | Hover or focus on Services | Dropdown panel | 200ms | 0ms | ease | Rendered at desktop width: transform and opacity transitions ran together at 200ms ease; sampling showed the panel scaling from 0 toward 1 while fading in. |
| 5 | Dropdown arrow rotate | Hover or focus on Services | Small arrow beside the Services label | 400ms | 0ms | ease | Rendered at desktop width as a rotate transition. The exact end angle was not isolated; do not claim one. |
| 6 | Button fill sweep and label colour | Hover | Service card buttons and final call-to-action button | 500ms | 0ms | ease-out | Rendered at both widths: the button's background pseudo-element transform and the label colour transitioned together at 500ms ease-out. The sweep's exact start and end offsets were not isolated. |
| 7 | Arrow icon shift | Hover | Right-arrow icons in card and project links (8 instances) | 350ms | 0ms | ease | Rendered at both widths as a transform transition on every arrow icon; the icons rest rotated and shift under the pointer. The exact end offset was not isolated. |
| 8 | Card image ease | Hover | Service and about placeholder images | 300ms | 0ms | ease-in-out | Rendered at both widths as an image transform transition; the end state was not isolated as a single scale or offset. |
| 9 | Project image ease | Hover or touch | Featured project card images | 400ms | 0ms | ease | Rendered at phone width across the project cards as an image transform transition. Not isolated at desktop width; apply the same value there without claiming a separate desktop measurement. |
| 10 | Project overlay rise | Hover | Overlay panel inside project cards | 200ms | 0ms | ease | Measured CSS: the overlay inner panel transitions over 200ms and rests offset downward before rising into place on hover. The rise was not separately rendered as its own event. |
| 11 | Footer link colour | Hover | Footer text links | 300ms | 0ms | ease-in-out | Rendered at both widths as a colour transition on footer links. |
| 12 | Mobile menu panel slide | Tap hamburger toggle | Off-canvas menu panel | 200ms | 0ms | cubic-bezier(0.25, 0, 0.25, 1) | Rendered at phone width: the panel's transform transition ran 200ms with that easing, sampled sliding in from a left offset of about −331px toward rest. |
| 13 | Mobile menu backdrop fade | Tap hamburger toggle | Dimmed backdrop behind the menu panel | 200ms | 0ms | cubic-bezier(0.25, 0, 0.25, 1) | Rendered at phone width: backdrop opacity transitioned 200ms with that easing, sampled from 0 to 1. |
| 14 | Hamburger bars to close cross | Tap hamburger toggle | Toggle icon bars | 200ms | 0ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered at phone width: the toggle's inner span transform transitioned 200ms with that easing, sampled rotating toward a 45-degree cross. The header call-to-action's visibility also transitioned over 300ms ease as the menu opened. |
| 15 | Review slider advance | Page load, continuous | Nine-card testimonial row | not recorded | not recorded | not recorded | The sideways advance was observed, but no interval, slide duration, or easing was recorded. Advance the row with a plainly generic interval, pause on hover, focus, and touch, and never present the chosen interval as measured. |
| 16 | Section reveal on scroll | Scroll into view | Page sections | not recorded | not recorded | not recorded | Sections were observed fading and sliding in as they entered view, but no duration, distance, or easing was recorded. Either render sections statically at full opacity or use a plainly generic reveal that is not presented as measured; content must never depend on the reveal to become visible. |
| 17 | Phone panel scroll shift | Scroll | Three hero phone placeholder panels | not recorded | not recorded | not recorded | The panels were observed shifting slightly on scroll, with no recorded amount or timing. Keep them still or use a subtle generic offset, unclaimed. |
| 18 | Header change on scroll | Scroll | Header bar | not recorded | not recorded | not recorded | No shrink, hide, or colour change was recorded. Do not invent one. |

Interrupted or reversed transitions in the reference produced shortened fractional durations; those are artefacts of interruption, not separate timings, and the nominal values above are the ones to build. No looping ambient animation — no pulsing badge, spinning mark, marquee, or drifting strip — was rendered on this page; do not add one.

## Responsive

The page was rendered and checked at two widths: desktop 1440×900 and phone 390×844. At desktop width the header shows the full navigation row with the Services dropdown and the pill button, the hero pairs its text with the three phone panels, service cards sit two across, project and value cards form multi-column grids, and the review slider shows several cards at once. At phone width the navigation collapses behind the hamburger toggle with the sliding off-canvas panel described in §2 and §8A, the hero stacks with the phone panels below the text, cards stack in a single column, the category strip wraps, and the review slider shows roughly one card at a time while still advancing sideways. Headings scale fluidly between the measured bounds in §1 rather than jumping. The measured breakpoint set is a broad standard ladder with steps around 478–500px, 767–768px, 991–992px, 1119–1120px, and 1320–1367px; intermediate widths between the two checked sizes were not individually verified, so choose sensible stacking points within that ladder and do not claim a specific intermediate layout was observed. The page must never scroll sideways at either checked width; only the review slider's track moves horizontally, inside its own clipped container.

## What does not exist

- No cookie or consent banner, in any language, and no announcement bar.
- No intro loader, splash screen, enter gate, countdown, or limited-offer badge.
- No pay-later offer, instalment plan, pricing table, or payment marks.
- No quiz, multi-step form, contact form, newsletter field, or any working form submission.
- No process steps section, pain-points section, frequently-asked-questions accordion, or guarantee section.
- No blog index, article cards, team member profiles, or client logo wall.
- No real photography, screenshots, logos, star-rating badge artwork, or social platform icons with real destinations.
- No video, canvas, iframe, map, chat widget, or pop-up of any kind.
- No marquee, ticker, spinning badge, pulsing dot, or other looping ambient animation.
- No second page: no landing-page variant, work index, case study, or about page is built or linked as a real destination.

## Build

Build a single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript. Structure it as header, main with hero, services, testimonials, featured projects, about, morphing tab menu, and final call-to-action sections, then footer, in that order. Use the §1 palette and type character throughout, the invented copy and names from the sections above, labelled placeholder media boxes for every image, example destinations for every link, and the §8A timings exactly where a duration is given. Implement the Services dropdown on hover and focus, the mobile off-canvas menu with its backdrop and close control, the review slider with round arrow buttons and a generic unclaimed auto-advance that pauses on interaction, and the morphing tabs with the moving highlight and 400ms panel fade. Honour `prefers-reduced-motion` for every moving part. No external requests of any kind: no web fonts, no image files, no libraries, no analytics.

## Verify

Check the finished page against this list before calling it done:

- Exactly one `h1`, in the hero, and a logical heading order through every section.
- The header shows the wordmark, the eight navigation labels, the Services dropdown opening with the 200ms scale-and-fade and 400ms arrow rotate, and the orange "Get Started" pill; at phone width the hamburger opens the off-canvas panel with the 200ms slide, backdrop fade, and bar rotation from §8A.
- The hero carries the heading, subheading, four-item service strip, supporting paragraph, pill button, and three labelled phone placeholder panels, with no badge or countdown.
- Two service cards and the six-label category strip are present; card buttons sweep over 500ms ease-out and their arrows shift over 350ms.
- Nine invented review cards with five-star rows sit in the slider; the row advances sideways, pauses on hover, focus, and touch, works from the keyboard, and its interval is nowhere presented as a measured value.
- Six featured project cards carry the invented names and categories from §6; image ease runs 400ms and the overlay rises over 200ms on hover.
- The about section carries the founding line and all six value cards; placeholder images ease over 300ms ease-in-out.
- The morphing tab menu shows two panels, the highlight fades in over 300ms, the active item colour eases over 300ms, and panel changes fade over 400ms ease.
- The final call-to-action and the footer carry only invented copy, example destinations, the `.example` email, and the fictional phone placeholder; footer links ease colour over 300ms ease-in-out.
- Only the seven measured hex values from §1 appear as brand colours, plus the word-described purple-blue gradient; no proprietary font is named anywhere.
- No cookie banner, loader, form, video, canvas, iframe, marquee, or second page exists in the build, and no real brand, person, client, or place is named anywhere.
- At 1440×900 and 390×844 the layout matches the Responsive section, the page never scrolls sideways, and with reduced motion set everything is visible and still.
