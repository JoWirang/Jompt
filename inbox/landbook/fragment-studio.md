---
title: Offcut Studio
sourceUrl: https://fragment.im
siteType: Agency & Studio
author: agot
tags: independent designer, dark portfolio, identity systems, motion reveals, video work
---

# Offcut Studio

## Role

You are a senior front-end engineer and motion designer building a single-page portfolio site for Offcut Studio, the fictional practice of one independent multidisciplinary designer. You reproduce the layout, rhythm, colour, typography, and motion behaviour of the reference with measured precision, while every brand, person, client, project, place, and sentence of copy is invented for this build. Media is never a real photograph of a person and never a real client asset: every image and film is a labelled placeholder box with a short caption describing what belongs there, for example "Placeholder: dark identity board with pale typography, wide crop".

## Goal

Build one long, dark, quiet homepage for a solo designer. A visitor lands on a black hero where a three-line headline sits beside a slow three-dimensional scene placeholder, reads a one-sentence positioning statement, and sees two calls to action. Scrolling brings a short about statement with three animated counters, a three-tab services section where each tab lists its deliverables as small tagged rows, a grid of four recent-work cards with looping muted film placeholders, a large closing statement with a final call to action, and a compact footer. The page must feel like a printed specimen sheet rendered in pale grey on black: hairline dividers, mono-spaced labels, diamond markers, generous empty space, and motion that is slow, eased, and deliberate rather than bouncy. Nothing on the page sells a product, shows a price, or asks for payment; the only conversion is starting a project conversation.

## Rules

- Fictionalise everything. The studio is Offcut Studio, the designer is Marek Varga, and the home city is Brinemouth. Clients, projects, and places are invented names written for this page. No real company, person, city, or product name appears anywhere in the build.
- No prices, fees, budgets, or funding figures appear on the page at all. If a number is needed, write it as a plain count, never as money, and spell counts out in words inside sentences.
- Contact details are fictional. The only email address is hello@offcut-studio.example and it must never sit at the end of a sentence. There is no telephone number anywhere.
- Every photograph and film is a labelled placeholder box. Never use a portrait of a real person, never hot-link stock imagery, and never leave an empty grey rectangle without its caption.
- Honour the measured values in this specification exactly: durations, delays, staggers, and easing curves are given in milliseconds and cubic-bezier form. Do not substitute vague words such as smooth or snappy for a measured value.
- Respect prefers-reduced-motion in full, as detailed in the motion table. Only a single reduced-motion reference exists in the reference code and its exact behaviour was not recorded, so the fallback in this specification is a requirement you add, not a behaviour you copy.
- States that could not be observed are labelled "not recorded" in the motion table. Build them to the stated values and do not invent extra choreography for them.
- Keep the page self-contained: one HTML document, embedded styles, embedded scripts, no external fonts beyond a system fallback stack plus one mono-spaced face, and no build step.

# Replica Specification

## §1 Palette and type

Colour tokens, measured from the reference stylesheet, are the only colours allowed:

- Page black: #000000, the body background and the darkest surface on the page.
- Near-black panel: #121516, used for raised dark panels and the loading overlay surface.
- Pale mist: #c9d0d2, the primary text colour, headline colour, and hairline colour at full strength; it is by far the most used colour in the stylesheet.
- Mist at low opacity: #c9d0d252, the same pale mist at roughly one third opacity, used for dividers, tag borders, and inactive states.
- Cool grey: #8d9496, secondary text, captions, and inactive tab labels.
- Deep slate grey: #687679, tertiary text, footer small print, and resting link colour.
- White: #ffffff, reserved for the lightest button surface and the brightest text on filled elements.
- Selection blue: #0099ff, used only for text selection and focus indication, never as a flat decorative colour.
- Soft shadow tint: #14151529, a near-black at low opacity used only inside soft shadows.

Do not introduce any accent hue. The whole identity is black, pale mist, and two greys; contrast comes from opacity steps of #c9d0d2, not from new colours. Borders are one pixel hairlines in #c9d0d252. Corner radius is restrained: six pixels on small tags, eight pixels on cards and buttons, zero on full-bleed media placeholders. Shadows are soft and dark, built from #14151529, and never coloured.

Typography uses three voices. Headings use a clean grotesque sans in the spirit of a headline grotesque, weight 500, tight letter-spacing. Body copy uses a text grotesque from the same family at weight 400 to 500. Eyebrow labels, counters, tag rows, and captions use a mono-spaced face, uppercase where noted, letter-spacing 0.08em. The root font size is 112.5 percent of the browser default, so one rem equals eighteen pixels; express the scale below in rem against that root and do not reset it to sixteen pixels.

Measured type scale, as multiples of the root size:

- Hero headline: 3.5rem, line-height 1.05, weight 500, letter-spacing -0.01em. On a 390px wide phone the rendered headline measures 36px, so the mobile step below must land there.
- Section headline: 3rem, line-height 1.1, weight 500.
- Sub-headline and tab titles: 2rem, line-height 1.15, weight 500.
- Lead paragraph: 1.55rem, line-height 1.35.
- Card titles: 1.1rem, line-height 1.3, weight 500.
- Body copy: 1rem, line-height 1.55.
- Small body and link text: 0.89rem, line-height 1.5.
- Labels and tag rows: 0.78rem and 0.75rem, mono-spaced, uppercase for eyebrows.
- Captions and footer small print: 0.72rem, 0.7rem, and 0.65rem, in #687679 or #8d9496.
- The smallest size on the page is 0.6rem, used only for legal microcopy.

Alignment is left throughout. Headlines never centre. Numbers in the counters use tabular figures so the width does not jitter while counting.

## §2 Loading overlay and page shell

On first load a full-screen loading overlay covers the page: a #121516 surface with a small centred mono-spaced label reading "Loading page" in #c9d0d2 at 0.78rem, uppercase, letter-spacing 0.08em. While the overlay is active the page is scroll-locked. The overlay is removed by script once the page is ready; as a safety net it also hides itself automatically after five seconds even if the script never runs, and the scroll lock releases at the same moment. Build both paths: the scripted removal for the normal case and the timed safety removal so the page can never stay locked. The exact fade used by the scripted removal was not recorded; use the reveal values from the motion table and do not invent a spinner, percentage, or progress bar, because none exists.

The page shell is a single centred column with a maximum content width of 1440px and side padding of 40px on desktop, 24px on tablet, and 16px on phone. Sections are separated by hairline dividers in #c9d0d252 and by tall empty spacers rather than by background colour changes; the background stays #000000 from hero to footer. A smooth-scroll wrapper hosts the whole page; its exact smoothing parameters were not recorded, so implement gentle wheel smoothing with a free alternative such as a small requestAnimationFrame lerp, and disable it entirely under reduced motion and on touch devices. Scrollbar gutter is stable so the layout does not shift when the scroll lock releases.

## §3 Navigation

The navigation is a fixed top bar, transparent over the hero, with three zones. Left: the wordmark "Offcut Studio" in the headline grotesque at 1.1rem, weight 500, colour #c9d0d2, beside a small geometric logo mark built from two stacked paths and a base bar, drawn as inline SVG in the same pale mist. Centre or right: four text links, Home, Work, About, and Contact, at 0.89rem in #8d9496, each link showing its label twice in a stacked pair so a hover can roll the label upward; the resting colour transitions to #c9d0d2 over 400ms. Far right: a two-option language toggle, EN and DE, in mono-spaced 0.75rem uppercase, the active option in #c9d0d2 with a small filled diamond marker, the inactive option in #687679. The diamond marker is a rotated square, eight pixels, filled for active and outlined for inactive, and it recurs across the page as the identity motif.

On phone widths the links collapse behind a menu button; the opened menu is a full-height overlay, height 100dvh, internally scrollable, with overscroll contained, listing the same four links at 2rem and the language toggle at the bottom. The menu open and close choreography was not recorded; build it with the reveal values from the motion table. The navigation enters on load with the measured entrance in the motion table, and a second very long linear animation runs on the same navigation element; its animated property was not recorded, so do not invent a visible effect for it beyond keeping the bar present.

## §4 Hero

The hero fills the first viewport. On desktop it is a two-zone composition: text on the left half, a three-dimensional scene placeholder on the right half, both vertically centred with generous space above and below. On phone the hero is exactly 100svh tall and the scene placeholder becomes a fixed full-screen layer behind the text at the top of the page.

The headline is three short lines, each its own line, in #c9d0d2 at 3.5rem:

"One pair of hands."
"One clear direction."
"Work delivered whole."

Under the headline, a lead paragraph at 1.55rem in #8d9496, maximum width 560px: "Consistent creative direction for brands across visual identity, websites, and digital products, from first sketch to final delivery." Under that, two actions side by side: a filled pale button labelled "Start a project" with #000000 text on #c9d0d2, radius eight pixels, padding 14px by 28px; and a quiet text link labelled "About me" in #c9d0d2 with a small arrow glyph, no fill, no border. The filled button also appears in a mobile variant with the same colours; keep both variants identical in style.

The scene placeholder is a labelled box captioned "Placeholder: slow three-dimensional abstract form, pale mist on black, square crop". It fades and settles in over three seconds on load, the slowest entrance on the page, and then remains still; no looping rotation was recorded, so do not add one. Behind the hero there is no gradient, no image, and no pattern: flat #000000 only.

## §5 About statement and counters

Below the hero, a hairline divider, then an about block. A mono-spaced eyebrow reads "About me" in #687679 at 0.75rem uppercase with a small outlined diamond before it. The statement paragraph is large, 2rem, line-height 1.3, colour #c9d0d2, maximum width 980px: "I am a freelance multidisciplinary designer with fourteen years of experience helping new companies and established brands turn business goals into distinctive visual systems, leading projects from direction to delivery. In a landscape increasingly shaped by shortcuts and sameness, I create work rooted in what makes each business distinct and designed to deliver lasting value." A quiet link under it reads "Learn more" with an arrow glyph.

Under the statement, three counters sit in a row separated by hairlines, each with a large number at 3rem in #c9d0d2 and a mono-spaced caption under it in #687679: fourteen with the caption "Years in design", nine with "Features and recognitions", and ninety-six with "Brands designed for, and counting". The numbers count up from zero when the block scrolls into view. The counter script parameters were only partly recorded; the motion table gives the values to build. Counters must end on the exact final values, must not restart on a second scroll pass, and under reduced motion must show the final values immediately with no counting.

## §6 Services tabs

A services section headed by a mono-spaced eyebrow "What I do" and three large tab titles in a row: "Brand identity", "Websites", and "Product design", each at 2rem. The active tab title is #c9d0d2; inactive titles are #687679. Selecting a tab swaps the panel below without a page reload. Each panel contains a paragraph at 1.1rem in #8d9496, maximum width 760px, and a list of deliverable rows. Each row is a small diamond marker, a label at 0.89rem in #c9d0d2, and a hairline under the row; rows are laid out in two columns on desktop and one column on phone. A "Learn more" link with an arrow sits at the end of each panel.

Panel one, Brand identity. Paragraph: "The strategic anchor for your entire presence. I bring clarity to complex business concepts by building a sharp, unified visual system designed to scale with consistency across every digital and physical brand touchpoint." Rows: Creative direction; Visual language; Brand systems; Logo design; Rebranding; Motion; Implementation.

Panel two, Websites. Paragraph: "Where positioning meets digital execution. I design websites that reflect the true weight of your operations. No generic templates. Just a focused visual narrative built to establish trust and prompt serious inquiries." Rows: Web design; UX design; Information architecture; Copywriting; Site-builder implementation; Interaction; Motion; Audits.

Panel three, Product design. Paragraph: "Turning raw concepts into a complete digital product. I handle the complete design process, defining how your product works, looks, and feels in action. From intuitive UX and sharp UI to interactive motion and a design system built to scale." Rows: UI design; UX design; Information architecture; Wireframing; Prototyping; Interaction; Motion; Design systems; Development handoff.

Tab switching choreography was not recorded. Build it so the outgoing panel fades to opacity 0.001 while rising six pixels, the incoming panel starts at opacity 0.001 translated down sixteen pixels at scale 0.98 and settles to opacity one, translate zero, scale one, using the reveal duration and easing from the motion table, with the deliverable rows staggering in fifty-millisecond steps. Tabs must be real buttons with aria-selected state, keyboard reachable, and operable with arrow keys.

## §7 Recent work

A work section headed by a mono-spaced eyebrow "Recent work". Four project cards in a two-column grid on desktop, one column on phone, gap 40px. Each card is a media placeholder with radius eight pixels, aspect ratio four to three, captioned as a looping muted film, then a category label in mono-spaced 0.75rem uppercase #687679, a title at 1.55rem in #c9d0d2, a one-line description at 0.89rem in #8d9496, and a "See project" link with an arrow. The four fictional projects are:

- Category "Asset management", title "Northfield Capital", description "Bold brand and web design for science-driven asset management", placeholder caption "Placeholder: looping film, dark financial identity boards, four-to-three crop".
- Category "Digital agency", title "Studio Brinemouth", description "Rebranding a digital agency from scattered visuals to a coherent three-dimensional identity", placeholder caption "Placeholder: looping film, pale three-dimensional letterforms on black, four-to-three crop".
- Category "Real estate", title "Harbourline Estates", description "Greater brand authority for an expanding real estate developer", placeholder caption "Placeholder: looping film, architectural identity signage at dusk, four-to-three crop".
- Category "Sport events", title "Velocity Games", description "Sports identity balancing event energy with organisational credibility", placeholder caption "Placeholder: looping film, stadium identity graphics in motion, four-to-three crop".

The media placeholders stand in for looping muted inline films: muted, looping, playsinline, preload none, object-fit cover, no controls, no sound ever. In the reference, nine film elements share three unique film files across the responsive variants; in this build use one placeholder per card and start its subtle motion only when the card is in view. Card hover behaviour was not recorded; build a restrained hover where the placeholder scales to 1.02 inside its clipped frame and the "See project" arrow translates four pixels right, both over 400ms with the link easing, and label that row honestly in the motion table.

## §8 Closing statement and footer

The closing block is a large statement at 3rem, line-height 1.15, colour #c9d0d2, maximum width 1080px: "Your business is better than it looks." A second line at 2rem in #8d9496 follows: "You bring the challenge, I take care of defining and delivering the right solution." A paragraph at 1.1rem adds: "Ready for a change? I am open to focused projects, ongoing collaborations, and full-time or part-time roles." Under it, the same filled pale button labelled "Start a project". Write to hello@offcut-studio.example for new projects, and expect a reply within two working days.

The footer is compact, separated by a hairline. Left zone: the wordmark "Offcut Studio", the name "Marek Varga", and the line "Brinemouth" stacked at 0.89rem in #8d9496. Middle zone: a mono-spaced label "Get in touch:" and the email address as a link in #c9d0d2, placed mid-sentence in its line so it never ends a sentence. Right zone: a copyright line with the current year and "Offcut Studio, all rights reserved" at 0.72rem in #687679, and a "Privacy policy" link. No social icons, no newsletter form, and no back-to-top button exist in the footer; do not add them.

## §8A Motion Table

Every row names its trigger, element, from-to values, duration, delay or stagger, easing, source label, and reduced-motion fallback. Source labels are CDP rendered, CSS measured, JS literal, or not recorded. Where sources conflict, CDP rendered wins over CSS measured, which wins over JS literal.

| # | Trigger | Element and property | From to | Duration | Delay / stagger | Easing | Source | Reduced-motion fallback |
|---|---|---|---|---|---|---|---|---|
| 1 | Page load, safety net | Loading overlay visibility and pointer events | visible to hidden, pointer events auto to none | 1ms | delay 5000ms | step-end in CSS, reported linear by CDP; build step-end | CSS measured and CDP rendered | Hide immediately, no lock |
| 2 | Page load | Scroll lock on root and body overflow | overflow hidden held, then released | 5000ms | delay 0ms | step-end | CSS measured | No lock at all |
| 3 | Page load | Navigation bar opacity and transform | opacity 0.001, translateY(6px) scale(0.95) to opacity 1, translateY(0) scale(1) | 1000ms | delay 100ms | cubic-bezier(0.25, 0, 0, 1) | CDP rendered, initial values from inline CSS | Appear instantly at final state |
| 4 | Page load | Navigation long linear layer, property not recorded | not recorded | 10000ms | delay 0ms | linear | CDP rendered, property not recorded | Omit entirely |
| 5 | Page load | Hero three-dimensional scene placeholder opacity and transform | opacity 0.001, translateY(16px) scale(0.98) to opacity 1, translateY(0) scale(1) | 3000ms | delay 300ms | cubic-bezier(0.5, 0, 0.88, 0.77) | CDP rendered, initial values from inline CSS | Appear instantly at final state |
| 6 | Page load and scroll into view | Reveal groups: headline lines, paragraphs, buttons, rows, cards; opacity and transform | opacity 0.001, translateY(6px) scale(0.95) or translateY(16px) scale(0.98) to opacity 1, translateY(0) scale(1) | 1000ms | stagger 50ms steps, delays 0ms to 400ms, most groups capped at 350ms | cubic-bezier(0.25, 0, 0, 1) | CDP rendered, one hundred events measured | Final state immediately, no stagger |
| 7 | Hover and focus | Text links colour | #8d9496 to #c9d0d2 | 400ms | delay 0ms | cubic-bezier(0.25, 0, 0, 1) | CSS measured | Colour change instant |
| 8 | Scroll into view, once | Counters, numeric value | zero to fourteen, nine, and ninety-six respectively | 800ms | stagger 50ms between counters | spring, stiffness 100, damping 10 | JS literal, element mapping partly recorded | Final values immediately |
| 9 | Interaction, element not recorded | Spring-driven element, property not recorded | not recorded | 1000ms | delay 0ms | spring, stiffness 400, damping 30, with ease cubic-bezier(0.5, 0, 0, 1) also present in the same script | JS literal, unmapped | Omit; use instant state change |
| 10 | Scroll into view | Work card film placeholders | paused poster frame to looping muted playback | looping, duration not recorded | delay 0ms | linear playback | CSS and HTML measured for attributes, autoplay trigger not recorded | Static poster placeholder, no playback |
| 11 | Click tab title | Services panel swap, opacity and transform | opacity 0.001, translateY(16px) scale(0.98) to opacity 1, translateY(0) scale(1), rows staggering | 1000ms | row stagger 50ms | cubic-bezier(0.25, 0, 0, 1) | not recorded; build to row 6 values | Instant swap, no stagger |
| 12 | Click menu button, phone only | Full-height menu overlay | opacity 0.001, translateY(16px) to opacity 1, translateY(0) | 1000ms | link stagger 50ms | cubic-bezier(0.25, 0, 0, 1) | not recorded; build to row 6 values | Instant open and close |
| 13 | Hover work card | Placeholder scale and arrow translate | scale 1 to 1.02, arrow translateX(0) to translateX(4px) | 400ms | delay 0ms | cubic-bezier(0.25, 0, 0, 1) | not recorded; build to row 7 values | No scale, no arrow movement |
| 14 | Click language toggle | Active diamond marker and label colour | outlined diamond to filled diamond, #687679 to #c9d0d2 | 400ms | delay 0ms | cubic-bezier(0.25, 0, 0, 1) | not recorded; build to row 7 values | Instant state change |
| 15 | Wheel scroll, desktop | Smooth-scroll wrapper | native scroll position eased toward target | not recorded | not recorded | not recorded | not recorded | Native scrolling only |

Implementation notes for the table. Reveal initial states are set inline before first paint so nothing flashes: opacity 0.001 rather than zero, will-change transform on revealing elements, and transform none at rest. Use IntersectionObserver with a threshold near 0.15 to trigger scroll reveals once; the exact threshold was not recorded. A free alternative to a motion library is the Web Animations API: element.animate with the same duration, delay, and cubic-bezier values reproduces rows 3, 5, 6, 11, and 12 exactly. For the spring rows, a small spring integrator or a library spring with the stated stiffness and damping both satisfy the specification; do not replace a spring with a cubic-bezier approximation. Reveal groups observed in capture run in eight-to-nine-element sequences with delays stepping 0, 50, 100, 150, 200, 250, 300, 350, and occasionally 400 milliseconds; mirror that pattern per section instead of staggering the whole page as one list.

## Responsive

Four width bands govern the layout, measured from the stylesheet media queries: 1600px and wider; 1200px to 1599px; 810px to 1199px; and 809px and narrower. Variant visibility switches at those exact boundaries, including the fractional forms 1599.98px, 1199.98px, and 809.98px, so implement the bands with those values and not with rounded substitutes.

At 1600px and wider, content sits in the 1440px column with 40px side padding and the hero headline at 3.5rem. From 1200px to 1599px the same column and padding hold, with the small-desktop variant of the navigation. From 810px to 1199px, the tablet band, side padding drops to 24px, the hero stacks text above the scene placeholder, services rows stay in two columns, and work cards stay in two columns with a 32px gap. At 809px and narrower, the phone band, side padding is 16px, the hero is exactly 100svh with the scene placeholder fixed behind the text, the rendered headline measures 36px at 390px wide, the navigation collapses to the menu button with its 100dvh overlay, services rows and work cards go to one column, counters stack with hairlines between them, and the footer stacks its three zones vertically. No horizontal overflow is allowed at 390px; the measured page height at that width is roughly 6944px, so expect a long single column and do not compress section spacing to shorten it. Touch targets are at least 44px tall in the phone band, and hover-only effects from the motion table must have tap equivalents or simply not apply.

## What does not exist

The following do not exist on this page and must not be added: a pricing section or any price; a testimonial or client logo wall; a blog or article list; a newsletter signup form; a contact form with fields; social media icons; a cookie banner in the visible layout; a chat widget; a back-to-top button; a light theme or theme toggle; search; breadcrumbs; pagination; a carousel or slider; modal dialogs other than the phone menu overlay; tooltips; a video hero with sound or controls; stock photography; portraits of people; and any second language version of the copy beyond the EN and DE toggle labels, whose switching behaviour beyond the marker state was not recorded. The only routes implied by the navigation are Home, Work, About, and Contact, and this build is the homepage only; the other labels are links with placeholder destinations, not built pages.

## Build

Build one self-contained HTML document with embedded CSS in a style element and embedded JavaScript in a script element at the end of the body. Use semantic landmarks: header for navigation, main for the sections in the order hero, about and counters, services, recent work, closing statement, and footer last. Set the root font size to 112.5 percent. Define the palette as custom properties with the exact hex values from section one and reference them everywhere; do not hard-code a second copy of a colour. Draw the logo mark and diamond markers as inline SVG. Media placeholders are figure elements with a caption, a hairline border in #c9d0d252, radius eight pixels, and a centred mono-spaced caption in #687679 on #121516.

JavaScript responsibilities, in order: remove the loading overlay and release the scroll lock when the page is ready, with the five-second safety removal as a pure CSS fallback that works even if the script fails; run the navigation and hero entrances; observe reveal groups and animate each once with the measured stagger; count the three counters once when visible; switch services tabs with full keyboard support; open and close the phone menu with focus trapped inside while open and returned to the menu button on close; toggle the language marker state; start and pause card film placeholder motion as cards enter and leave the viewport; and apply gentle wheel smoothing on desktop only. Every animation must check the reduced-motion media query first and jump to its final state when it matches. No external requests of any kind: no fonts, no images, no analytics, no libraries from a network. If a motion library is used, inline it; the Web Animations API alternative needs nothing extra and is preferred.

Accessibility requirements: visible focus rings in #0099ff offset by two pixels; tab titles as buttons with aria-selected and aria-controls; the menu button with aria-expanded; alt-equivalent captions on every placeholder; colour contrast of #c9d0d2 on #000000 for all primary text; and no information carried by the diamond marker alone, since the active language and active tab are also conveyed by text colour and aria state.

## Verify

Verify the finished page against this checklist and fix every failure before delivering:

- The loading overlay disappears on load, the page scrolls afterwards, and with JavaScript disabled the overlay still hides itself after five seconds and the scroll lock releases.
- Navigation, hero headline lines, and hero scene placeholder enter with the durations, delays, and easing curves in rows 3, 5, and 6 of the motion table, measured in the browser animation inspector rather than eyeballed.
- Scrolling reveals each section group once, with fifty-millisecond stagger steps and no group delay beyond 400ms, and nothing replays on a second pass.
- Counters land exactly on fourteen, nine, and ninety-six, count only once, and show final values instantly under reduced motion.
- All three services tabs switch panels with mouse and keyboard, rows stagger in, and aria-selected follows the active tab.
- Work cards show four labelled looping-film placeholders, muted and without controls, and pause off-screen.
- At 390px wide there is no horizontal overflow, the headline renders at 36px, the hero fills 100svh, the menu overlay fills 100dvh and scrolls internally, and the page remains a single long column.
- At the 809px, 810px, 1199px, 1200px, 1599px, and 1600px boundaries the correct layout band applies with no overlap or gap.
- With prefers-reduced-motion enabled, every reveal, counter, tab swap, menu, hover effect, film placeholder, and smooth-scroll behaviour is instant or static, and all content is visible without scrolling triggers.
- A text search of the built file finds no real brand, person, city, or project name, no price, no currency symbol, no telephone number, and exactly one email address, placed mid-sentence.
- Every placeholder box carries a caption, no photograph of a person appears, and the page makes zero external network requests.
