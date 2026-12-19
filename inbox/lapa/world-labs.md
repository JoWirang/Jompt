---
title: Orbital Spatial
sourceUrl: https://worldlabs.ai/
siteType: Tech & SaaS
author: agot
tags: spatial-ai, 3d, research, accordion, canvas
---

# Orbital Spatial

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page marketing site for a fictional spatial-intelligence company. Work from this specification alone. Every duration, easing curve, colour, breakpoint, and count below was measured from served code, rendered animation capture, or direct live observation, and each motion row names its source. Where a value could not be measured, this specification says so plainly instead of inventing a number. Treat those honest gaps as part of the design: build the static equivalent, keep the timing token empty, and do not substitute a plausible guess.

## Goal

Build one long, quiet, mostly white homepage that explains a family of three-dimensional scene models to researchers, creators, and prospective hires. The page opens with a slim announcement bar and a restrained header, states the company name and discipline in a two-line headline, shows a large interactive three-dimensional canvas region, then walks through a flagship model with a three-item accordion, a company statement, a community showcase, a research index, a hiring call, and a three-column footer. The mood is academic and minimal: near-black text on white, one deep blue accent panel, hairline borders, generous vertical rhythm, and motion that is short, functional, and mostly limited to fades, an accordion, and a few rendered entrance transitions.

## Rules

- Fictionalise everything: the company is Orbital Spatial, its flagship model is Meridian, its beta product is Cobalt, its community programme is Scene Builders, and every person, paper, project, and link in the build is invented. No real brand, product, person, or place name may appear anywhere in the finished page.
- Use placeholder media only. The hero canvas region, showcase cards, and research cards carry labelled three-dimensional scene placeholders, never photographs of people and never copied artwork.
- Write to hello@orbitalspatial.example for access questions and expect a reply within two working days; that address pattern, with the placeholder domain kept mid-sentence, is the only contact pattern allowed.
- No prices appear anywhere on this page. There is no pricing section, no billing toggle, and no currency symbol or code in any copy.
- Keep exactly one `h1`. Section headings are `h2`, card titles are `h3`, and accordion headers are buttons inside headings.
- Honour `prefers-reduced-motion: reduce` everywhere: entrance fades, the accordion height animation, the input flash, and the showcase card entrance must all collapse to instant state changes, matching the motion-safe gating measured in the source stylesheets.
- Do not add a carousel, a pricing toggle, a contact form, a chat widget, or a cookie banner. None of those exists on the reference homepage.
- Motion values come only from the table in section 8A. If a row says a duration was not recorded, ship that state change without a timed transition rather than choosing a number.

# Replica Specification

## §1 Palette and type

Measured colour tokens from the served stylesheets, most frequent first. The page is essentially monochrome with alpha blacks and whites doing the structural work, plus one saturated blue used for a full-bleed panel and small accents.

- Page background: `#ffffff`, written in the source as `#fff` with eight occurrences.
- Primary text and foreground: `#000000`, written as `#000` with nineteen occurrences; a softer near-black `#111111` appears twice for secondary headings.
- Hairline borders and dividers: `#0000001a`, black at ten percent alpha, fourteen occurrences; stronger divider `#00000026` and overlay scrim `#00000080` appear a few times each.
- Raised surface on dark areas: `#ffffff1a` and `#ffffff14`, white at roughly ten and eight percent alpha; translucent white text `#ffffff59` and near-solid white `#ffffffe6` for text over imagery.
- Accent blue panel: `#2a679c`, four occurrences, confirmed again in rendered capture as the background of the large rounded panel. This is the only saturated colour on the page; use it for that one panel, focus rings, and small link accents, nowhere else.
- Pale neutral fills: `#e6e6ea` for inactive chips and `#e9ece8` for a faint green-grey section wash, two occurrences each.
- Deep green-grey `#364536` appears twice and is reserved for one muted badge treatment; do not promote it to a theme colour.
- Transparent black `#0000` is the single most frequent token at forty-seven occurrences, used as the resting state of gradients and shadows. Reproduce gradients as transparent-to-alpha-black rather than grey stops.

Type is a humanist sans for interface and body copy with a high-contrast serif reserved for occasional display words. The measured stacks name a proprietary sans first, so substitute a free metric-compatible alternative: use Inter or Public Sans for the sans, and Playfair Display or Fraunces for the serif display face, with a generic monospace for small technical captions. Body copy sits at sixteen to eighteen pixels with a line height near one point five; the hero headline is large, tight, and set on two lines, the first line in full foreground black and the second line in a mid grey, which is the single most recognisable typographic gesture on the page. Rendered mobile capture measured the `h1` at thirty-six pixels inside a three-hundred-ninety-pixel viewport with no horizontal overflow, so scale the headline down to that size at small widths instead of letting it wrap awkwardly. Eyebrow text is twelve pixels, uppercase, letter-spaced, and grey. Buttons are fourteen to fifteen pixels, medium weight, pill-shaped.

Spacing follows a four-pixel base grid. Section padding is ninety-six to one-hundred-forty-four pixels vertically on desktop. Content is capped near eighty rem with twenty-four-pixel gutters on mobile and thirty-two to forty-eight pixels on desktop. Cards use sixteen-pixel corner radius, the large blue panel uses twenty-four-pixel radius, and pills are fully rounded.

## §2 Announcement bar

A slim full-width bar sits above the header on a pale neutral background with centred twelve-to-thirteen-pixel text: a beta announcement for the fictional product Cobalt, a short clause about new capabilities, and an underlined Learn more link. The bar is static, dismissible controls do not exist, and it scrolls away with the page rather than sticking. Keep it one line on desktop and allow two lines on mobile. No marquee, no countdown, no close icon.

## §3 Header

The header is a horizontal bar with the Orbital Spatial wordmark on the left and navigation on the right: Meridian, Research, Resources, About, Join Us, then a quiet Sign in text link and a solid black pill button reading Get started. Hovering most items produces no visible change beyond the cursor; that restraint was observed directly, so do not add underlines or background washes to plain nav links. The Resources item is the exception: hovering or focusing it opens a dropdown panel listing Community Showcase, Case Studies, and Learn, each with a small thumbnail placeholder and a one-line description. The dropdown opening duration was not recorded as a discrete measured value, so ship it as an instant opacity and visibility swap under reduced motion and a short fade otherwise only if you reuse the measured five-hundred-millisecond chip fade from section 8A; do not invent a separate timing. On mobile the navigation collapses behind a menu button; the exact mobile menu choreography was not captured, so use a simple disclosure panel with the same links stacked vertically and state that limitation in a code comment.

## §4 Hero

The hero states the company in two lines: Orbital Spatial in black, then Spatial Intelligence in grey, as a single `h1` with a line break. Beneath it, a paragraph of roughly forty words explains that the company builds systems that generate, perceive, reason about, and interact with three-dimensional environments, followed by a short imperative line about creating, exploring, and building in three dimensions with its scene models. Two buttons follow: a solid black Get started pill and an outlined Explore our models pill.

Below the copy sits a very large visual region, roughly one viewport tall, holding an interactive three-dimensional canvas. Served markup contains exactly one canvas element, nine images, and zero video elements, so the hero visual is a canvas scene, not a video and not a static photograph. In one live session that region painted as blank white for a full viewport of scroll, which is recorded here as a rendering gap in that session, not as evidence the scene is absent. For the replica, render a lightweight WebGL or canvas placeholder scene: a slowly orbitable point-cloud or wireframe terrain in the accent blue and greys on white, with drag-to-orbit and scroll passing through normally. If WebGL is unavailable, fall back to a static labelled placeholder panel with the same dimensions and a caption. Do not autoplay audio, do not trap scroll, and pause rendering when the region leaves the viewport. The hero headline and copy themselves are static after load; a two-second pixel comparison of the hero in live observation showed zero percent of sampled pixels changing, so add no headline entrance animation, no typing effect, and no parallax to the hero text.

## §5 Flagship model section

Heading: From pixels to places. A paragraph introduces Meridian, the flagship scene model, as a system that turns a single image into an explorable, editable three-dimensional environment, letting creators generate new viewpoints, design camera paths, and carry scenes into existing creative tools. The layout pairs a three-item accordion on one side with a large visual panel on the other; the visual panel carries a labelled scene placeholder and, in the observed session, painted blank white, so treat its exact artwork as unrecorded and keep the placeholder honest.

The accordion items are Viewfinder, Chisel, and Paths. Viewfinder is open by default and describes generating consistent new views of a scene. Chisel describes shaping an environment through controllable scene building and greyboxing. Paths describes designing camera movement through a generated space. Each open item ends with a Get started link. Only one item is open at a time: opening Chisel closes Viewfinder, which was operated live and confirmed. The height animation is measured in the stylesheet at two hundred milliseconds with an ease-out curve for both opening and closing, driven by a data-state attribute; reproduce exactly that, animating height from zero to the measured content height and fading content in step. Chevron or plus icons rotate if present, but no separate icon timing was measured, so tie any icon rotation to the same two-hundred-millisecond ease-out.

Inside this section sits the large accent panel in `#2a679c` with twenty-four-pixel radius, tall minimum height, and white text. Rendered capture recorded a six-hundred-millisecond ease-out Web Animation on this panel and on its centred content column during scroll-triggered entrance, plus a seven-hundred-millisecond ease-in-out animation on an inner rounded media frame. Reproduce those as scroll-into-view entrances: opacity from zero to one with a small upward translation, six hundred milliseconds ease-out for panel and column, seven hundred milliseconds ease-in-out for the inner frame, no delay, no stagger beyond that pairing. The starting translation distance was not captured, so keep it subtle at sixteen pixels and note the assumption in a comment rather than presenting it as measured.

## §6 Company statement

Heading: The company building Spatial Intelligence. One paragraph positions Orbital Spatial as a leading spatial-intelligence company building frontier models that perceive, generate, reason about, and interact with virtual and physical environments, and states that its models understand three-dimensional space the way people do. A single outlined Learn more button follows. The section is text-only on white with no imagery, no statistics row, and no logo wall. Resist adding numbers: no funding figure, headcount, or benchmark score appears on the reference homepage.

## §7 Community showcase and research

The community section heading is Scene Builders. Its paragraph describes community projects, ways teams use the tools, and tutorials and guides. Three cards follow, each with a media placeholder, a title, a one-line description, and a count of videos written as a numeral plus the word videos: a card about creating with artificial intelligence carrying three videos, a card about new ways to build environments carrying five videos, and a card about models that make environments carrying thirteen videos. A View all button closes the section. Card images were pending or blank in the observed session although nine image elements exist in served markup, so use labelled placeholders with descriptive alt text such as Community Showcase rather than pretending to know the artwork. A showcase card entrance is defined in the stylesheet at three hundred fifty milliseconds with cubic-bezier(0.215, 0.61, 0.355, 1) and fill mode both, but it was not observed live and its trigger element was not confirmed present, so apply it only as a scroll-triggered card fade and mark it unconfirmed in a comment.

The research section heading is From the research desk. Its paragraph covers papers, models, and how the company builds spatial intelligence. Three cards follow: a paper card for the Cobalt scene model with a Read the paper link, a blog card about learning through play with a Read the blog link, and a technical report card for the Meridian model family. A View all button closes the section. Card hover behaviour was not measured as a discrete value; the stylesheet carries generic transition utilities at one hundred fifty milliseconds with cubic-bezier(0.4, 0, 0.2, 1), so a gentle border or shadow change on hover at that duration is the only sanctioned hover motion.

## §8 Hiring call and footer

The hiring section heading is Join us in building Spatial Intelligence, with a paragraph about seeking brilliant, creative, ambitious people and a solid Find open roles button. No role list, department filter, or location appears on the homepage itself.

The footer opens with the wordmark, then three link columns. The first column, headed with the company name, lists About, Research, Meridian, Cobalt, Scene Builders, and API. The second column, Company, lists About, Careers, Join Us, Blog, and Contact. The third column, Resources, lists Documentation, Community, Case Studies, Learn, Privacy Policy, Terms of Service, and Security. A row of four social icons follows, pointing at placeholder addresses on the example domain pattern kept mid-sentence in any surrounding copy, and the legal line reads as a copyright notice for the fictional company with all rights reserved. No postal address, telephone number, or email address appears in the footer of the reference page, so add none. Footer link destinations beyond the social row were not individually verified; point every footer link at a fragment or placeholder route.

## §8A Motion Table

Trust order applied throughout: rendered capture first, then measured stylesheet values, then script literals, then live impression. Script literals found in the bundles include durations of one hundred, two hundred, three hundred, four hundred fifty, five hundred, six hundred, seven hundred, and eight hundred milliseconds and easing arrays cubic-bezier(0.25, 0.1, 0.35, 1) and cubic-bezier(0.4, 0, 0.1, 1), but they could not be mapped to specific elements, so they are recorded here as unmapped and must not be assigned to invented interactions. IntersectionObserver, scroll-trigger, and WebGL code are present in the bundles, which supports the scroll-triggered entrances and canvas hero described above.

| Trigger | Element / property | From to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| Click accordion header | Accordion content height and opacity | Height zero to content height, opacity zero to one | 200ms, delay 0ms, no stagger | ease-out | CSS measured, operated live |
| Click open accordion header | Accordion content height and opacity | Content height to zero, opacity one to zero | 200ms, delay 0ms, no stagger | ease-out | CSS measured, operated live |
| Scroll panel into view | Accent blue panel opacity and translation | Opacity zero to one, small upward shift to rest | 600ms, delay 0ms, no stagger | ease-out | CDP rendered |
| Scroll panel into view | Centred content column opacity and translation | Opacity zero to one, small upward shift to rest | 600ms, delay 0ms, no stagger | ease-out | CDP rendered |
| Scroll media frame into view | Inner rounded media frame | Entrance state to rest, exact property unrecorded | 700ms, delay 0ms, no stagger | ease-in-out | CDP rendered |
| Load or scroll | Announcement chip opacity, background, colour | Opacity zero to one | 500ms, delay 0ms, no stagger | cubic-bezier(0, 0, 0.2, 1) | CDP rendered |
| Scroll overlay block into view | Absolute overlay block transform, filter, opacity | Offset and filtered to rest | 500ms, delay 0ms, no stagger | ease | CDP rendered |
| Hover or focus card and buttons | Border, shadow, background, colour | Resting alpha black to stronger alpha black | 150ms, delay 0ms, no stagger | cubic-bezier(0.4, 0, 0.2, 1) | CSS measured utility |
| Duration utility variants | Elements carrying explicit duration classes | State change as defined per element | 75ms, 150ms, 200ms, 300ms, 400ms, 450ms, 500ms, 600ms, 700ms, 1000ms variants present | inherits utility easing | CSS measured, presence confirmed for ten variants |
| Showcase card entrance | Card opacity and translation | Hidden to visible, fill both | 350ms, delay 0ms, no stagger | cubic-bezier(0.215, 0.61, 0.355, 1) | CSS measured, not observed live, unconfirmed trigger |
| Model input interaction | Input flash highlight | Flash colour to resting colour | 280ms, delay 0ms, no stagger | cubic-bezier(0.25, 0.46, 0.45, 0.94) | CSS measured, motion-safe only, not observed live |
| Loading state | Spinner rotation | Zero to three hundred sixty degrees, infinite | 1000ms per turn, delay 0ms | linear | CSS measured, loader, excluded from filled count |
| Generating widget loading pane | Spinner rotation inside widget | Zero to three hundred sixty degrees, infinite | 2000ms per turn, delay 0ms | linear | CSS measured, widget absent from homepage shell |
| Widget pane changes | Pane shadow, image and canvas opacity, instruction opacity | Cross-fade between panes | 300ms shadow, 1000ms media opacity, 1500ms instructions, 500ms column instructions | not stated in source | CSS measured, widget absent from homepage shell |
| Resources hover or focus | Dropdown panel visibility | Hidden to visible with three links | not recorded | not recorded | Live observed, no measured timing |
| Hero at rest | Headline, copy, canvas region | No change across two seconds of sampling | 0 percent of sampled pixels changed | none | Live pixel program |

Two keyframe definitions, a careers marquee and a slide pattern, exist in the stylesheet with zero references, so they do not run and must not be built. There is no video element, no scroll-driven animation timeline, and no timer-driven interface element in served markup. Reduced-motion declarations exist and motion-safe variants gate the flash and spinner, so under reduced motion every row above becomes instant and the canvas scene renders a single static frame.

## Responsive

Measured breakpoints cluster at forty, forty-eight, sixty-four, and eighty rem, with hover-capable and fine-pointer media queries separating touch from mouse behaviour. Below forty rem, stack the accordion above its visual panel, stack community and research cards in one column, collapse footer columns into a single list, and set the headline near thirty-six pixels as captured at three hundred ninety pixels wide with no horizontal overflow and a total page height near seven thousand one hundred thirty-five pixels. Between forty-eight and sixty-four rem, use two-column card grids. At sixty-four rem and above, restore the side-by-side accordion layout, three-column cards, and full header navigation. The accent panel keeps its twenty-four-pixel radius at every width and its minimum height steps up at the forty-eight-rem breakpoint. Touch targets stay at least forty-four pixels tall. The canvas region keeps a sixteen-to-ten aspect on desktop and a four-to-three aspect on mobile so the page rhythm survives the blank-paint failure mode observed live.

## What does not exist

No pricing, no currency, no billing toggle, no checkout. No video element and no audio. No contact form, newsletter field, chat widget, or cookie banner. No carousel, testimonial slider, statistics band, logo wall, or team grid on the homepage. No postal address, telephone number, or email address in header or footer. No headline entrance animation, typing effect, marquee in use, or parallax on hero text. The careers marquee and slide-pattern keyframes are defined but unreferenced and must stay unbuilt. Sign-in and get-started flows exist as links only and are out of scope for the replica.

## Build

Build a single static page with semantic landmarks: header, nav, main, section elements with aria-labelledby, and footer. Implement the accordion with buttons, aria-expanded, and region panels, animating height with the measured two-hundred-millisecond ease-out and respecting reduced motion. Implement scroll entrances with IntersectionObserver at a modest threshold, applying the six-hundred and seven-hundred-millisecond rendered timings exactly once per element. Render the hero scene on a canvas with a tiny custom orbit control or a free three-dimensional library; keep it monochrome blue and grey, pause off-screen, and provide the static fallback. Use CSS custom properties for every token in section one so the palette stays auditable. Keep JavaScript dependency-light: no animation library is required, because every sanctioned motion is a CSS transition, a keyframe, or a Web Animation. Alt text must describe placeholder scenes, and decorative images get empty alt attributes, matching the two empty alt attributes measured on hero imagery.

## Verify

Check exactly one `h1` with the two-line treatment and grey second line. Operate all three accordion items and confirm only one stays open, with two-hundred-millisecond ease-out height motion and instant switching under reduced motion. Scroll the accent panel into view and confirm the six-hundred-millisecond ease-out entrance and seven-hundred-millisecond ease-in-out inner frame. Confirm the announcement chip fades over five hundred milliseconds. Confirm zero video elements, one canvas region, no pricing copy, no currency symbol, and no real brand or person name anywhere. Resize to three hundred ninety pixels wide and confirm the headline near thirty-six pixels, no horizontal overflow, single-column cards, and stacked footer. Tab through header, dropdown, accordion, and footer with a visible focus ring in the accent blue. Finally, grep the build for invented timings: any duration outside seventy-five, one hundred fifty, two hundred, two hundred eighty, three hundred, three hundred fifty, four hundred, four hundred fifty, five hundred, six hundred, seven hundred, and one thousand milliseconds must be removed or justified against the table.
