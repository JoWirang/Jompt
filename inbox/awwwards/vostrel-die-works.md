---
title: Vostrel Die Works — Precision Casting Tools
sourceUrl: https://www.telkom-ot.si/en/home
siteType: Tech & SaaS
author: tole
tags: industrial, manufacturing, dark, orange, engineering
---

# Vostrel Die Works — Precision Casting Tools

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page industrial marketing site for a fictional precision toolmaker. The page sells one thing: heavy, exact, beautifully machined casting and moulding tools for European manufacturers. Everything about the build — the numbered chapter system, the monospace labels, the single hot-orange accent on near-black and pale grey, the scroll-linked rotating 3D tool model, the material galleries and the machine-park accordions — must feel like an engineering drawing that learned to move. Build it as one self-contained page with no backend.

## Goal

Recreate the structure, visual character, copy rhythm and measured motion of the reference homepage, using entirely fictional branding, people, machines and figures. A visitor should land on a dark hero with an oversized two-line headline and a rotating 3D model of a die-casting tool, scroll through four capability statements, browse tool and product galleries split by metal (aluminium, zinc, magnesium), open accordion rows listing the machine park by process, read an engineering chapter about CAD, CAM and casting simulation, and finish with count-up company numbers and a contact footer. The numbered labels (0.0 through 6.0) act as a persistent wayfinding system in the navigation, in section eyebrows and in the footer.

## Rules

- One page only. Navigation items scroll to anchored chapters on the same page, except About and Contact, which may be simple placeholder links.
- Fictional everything: the brand is Vostrel Die Works, founded (in this fiction) in 2009, based in the invented town of Brestan Vale. Never use real company, machine-manufacturer or software names.
- Use only the seven measured hex colours listed in §1. Do not introduce additional hex values; derive tints with opacity if needed.
- Type is described by character, never by proprietary font name: a tight geometric grotesque for display headlines and a monospace for labels, numbers and navigation.
- All photography, video and the 3D model are labelled placeholder boxes with descriptive captions and correct aspect ratios. No external image URLs.
- Contact details use `.example` addresses only, e.g. `hello@vostrel.example`.
- Never build a cookie or consent banner, a newsletter popup, or a marketing modal. They do not exist in this replica.
- Motion timings come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful default and do not claim it was measured.
- Respect `prefers-reduced-motion`: disable the loader count, reveals, count-ups and model rotation, showing final states immediately.

# Replica Specification

## §1 Palette and type

Measured palette (seven values, no others):

- Near-black ink `#1e1e1e` — primary dark background, body text on light sections, borders.
- Signal orange `#ff5948` — the single brand accent: eyebrows, active states, hover fills, progress bar, small markers.
- Soft orange `#ff6e5f` — secondary accent for gradients and hover lightening of orange elements.
- Pale grey `#d9d9d9` — light section background and text on dark sections.
- Mid light grey `#c1c1c1` — hairlines, disabled states, thumbnail borders.
- Dark grey `#373737` — raised panels on dark backgrounds, secondary dark text.
- Neutral grey `#828282` — muted captions, meta text, inactive tab labels.

The page alternates dark and pale-grey chapters. Orange is rationed: it appears in small doses (a number, a rule, a hover wash) so that when a whole panel floods orange on hover it feels like a machine warning light. Borders are 1px solid near-black or mid grey; corners are square or nearly square everywhere — this is machined metal, not consumer software.

Typography by character:

- Display: a compact geometric grotesque, uppercase, tight letter-spacing, very large (hero headline roughly 8–10vw on desktop, two lines), line-height close to 1.0. Section headlines use the same voice at roughly 4–5vw.
- Labels and navigation: a monospace, uppercase, small (11–13px), letter-spacing slightly open. Every chapter number, tab, button and footer link is set in this mono voice.
- Body: the same grotesque at regular weight, 16–18px, line-height about 1.5, sentence case, maximum measure around 60 characters.
- Big numbers: display grotesque at 6vw or larger, tabular feel, often paired with a mono caption beneath.

Layout system: a full-bleed page with generous side padding (about 4vw), hairline rules separating chapters, and a recurring two-column pattern — mono eyebrow with chapter number on the left, headline and paragraph on the right. Grids are strict; nothing floats decoratively. The overall page is long (the reference measures over 12,000px tall at desktop width), so rhythm and repetition matter more than density.

## §2 Header and navigation

A fixed top bar, transparent over the hero and gaining a solid background after scrolling (exact threshold not recorded). Left: the wordmark "VOSTREL©" in display type. Centre/right: five mono navigation links, each prefixed with its chapter number — "1.0 Tools", "2.0 Products", "3.0 Machine Park", "4.0 Engineering", "5.0 About Us" — plus a language indicator "EN" and a "Contact" link at the far right. Each link is a padded block; on hover its background and text colours transition (measured: colour and border colours 200ms ease, background 300ms ease — see §8A). The current chapter's link carries an active marker. On mobile the links collapse behind a menu button opening a full-screen dark overlay listing the same numbered items at large size, with the language options and contact link at the bottom; the overlay's open/close timing was not recorded, so use a simple fade/slide and label it unmeasured in code comments.

## §3 Hero (0.0)

The hero fills the first viewport on near-black. Top-left, a mono eyebrow reads "0.0 — Home". The headline, in two stacked display lines, reads "HIGHEST QUALITY TOOLS" / "FOR EUROPEAN CUSTOMERS", with a smaller variant line above or below: "High quality tools Vostrel©". Beneath, one sentence of body copy: "With our professional expertise, we help you achieve outstanding products and results." Three mono value words sit in a row separated by hairlines or dots: "Efficiency", "Sustainability", "Development".

The visual centrepiece is a 3D model viewer placeholder: a large labelled box (roughly square, centred or right-of-centre) captioned "Placeholder — interactive 3D model of a die-casting tool, rotates with scroll". In the reference the model's camera azimuth is driven directly by page scroll position (rotation in degrees equals scrollY × 0.1, polar angle fixed at 75 degrees, distance 2.5m — measured in script). Reproduce that scroll-linked rotation with a CSS 3D placeholder card or a simple canvas wireframe if a real model is unavailable; the key behaviour is that scrolling the page visibly rotates the object, with no easing or lag beyond the scroll itself. A thin orange scroll indicator or progress hairline may sit at the hero's bottom edge.

Before the hero, the reference runs a loading sequence: a percentage counter (0–100) and a progress bar filling over a measured 9,000ms with a custom ease curve, ending by triggering the hero entrance. Reproduce a shortened-feeling but faithful version only if desired; if included, keep the 9,000ms duration and custom ease from §8A, show "LOADING" in mono with the counting percentage, and make it skippable on click. Do not block content behind it for assistive technology.

## §4 Capability statements

Directly after the hero, four capability blocks in a two-by-two grid (stacking on mobile), each with a display sub-headline and one paragraph. Fictional copy in the reference's voice:

1. "Complex structures" — "Tool manufacturing often requires complex structures that must meet the specific demands of various industrial sectors. Vostrel has an experienced team of engineers and designers capable of tackling these challenges and developing customised solutions."
2. "Precision manufacturing" — "High-quality tools require precise manufacturing methods and the latest technology. We rely on modern equipment, such as state-of-the-art simultaneous machining centres, to ensure high-precision manufacturing and complex geometries with utmost accuracy."
3. "Material selection and processing" — "Depending on the application field, tools need to be crafted and processed from various materials. We collaborate with diverse material suppliers and possess the expertise to select suitable materials and ensure appropriate processing techniques."
4. "Quality control" — "Adhering to high quality standards is crucial in tool manufacturing, especially in safety-critical industries such as automotive or electronics. With a certified quality-management system, we ensure our processes and products meet the highest quality requirements."

Each block reveals on scroll (measured reveal in §8A). Below the grid, a wide statement paragraph: "Meeting the challenges of tool manufacturing requires a high level of expertise for successful management. Vostrel positions itself as a reliable partner in producing high-quality tools, especially for complex shapes in die casting, injection moulding and compression moulding." A full-width video placeholder follows or precedes this statement: a 16:9 labelled box, "Placeholder — workshop film: machining centre cutting a tool cavity", with a mono play affordance; autoplay behaviour was not recorded, so default to muted, looping, plays-inline with a visible pause control.

## §5 Powerful tools (1.0)

Chapter eyebrow "1.0" with headline "Powerful tools". Intro copy: "We prioritise smart solutions to create high usability and uncompromising precision. Our integrity and attention to detail ensure enhanced safety, performance and success. With our modern technology, we manage entire processes — from engineering to tool manufacturing." A mono button reads "VIEW TOOLS GALLERY".

Below, a material tab system with three tabs — "Aluminium", "Zinc", "Magnesium" — set in mono, the active tab marked in orange. Each tab panel contains a gallery: one large slide area showing a labelled placeholder image of a finished tool (aspect roughly 4:3), a thumbnail strip beneath it (small square placeholders, 12px gaps, horizontally scrollable, grab cursor), and previous/next arrow buttons. The gallery loops; clicking a thumbnail or arrow moves the main slide and highlights the matching thumbnail. Slide transition duration was not recorded in the captured evidence, so use a smooth default and do not claim a measurement. Invent six to eight tool captions per material, e.g. "Four-cavity gearbox housing tool", "Thin-wall enclosure tool, vacuum assisted", "Structural node tool with conformal cooling". The same tab-plus-gallery pattern repeats in §6, so build it as one reusable component.

## §6 Products made with our tools (2.0)

Chapter eyebrow "2.0", headline "Products made with our tools". Copy: "We are committed to developing and designing top-notch tools that enable you to realise your vision and create high-quality products." Mono button: "VIEW PRODUCT GALLERY". The material tabs (Aluminium / Zinc / Magnesium) and thumbnail galleries repeat exactly as in §5, but the placeholders show finished cast parts instead of tools: captions such as "Cast aluminium pump housing, 1.9 kg", "Zinc latch mechanism, chrome-free finish", "Magnesium seat frame, 40% lighter than steel". Keep the visual difference subtle — same component, different captions and placeholder tint — because the reference's power comes from repetition with variation.

## §7 Machine park (3.0)

Chapter eyebrow "3.0", headline "Machine park". This chapter is an accordion list grouped by process. Each group is a row: a mono process label on the left, an expand/collapse icon (a plus that rotates 45 degrees to become a cross when open) on the right, and a body that expands to list individual machines, one per line, in mono or small grotesque. Only one row is open at a time; opening a row closes the others, and one row (the first) starts open by default. Measured behaviour: the body animates its max-height over 200ms ease, and row background/border/text colours transition at 200–300ms ease on hover and state change (see §8A). After any accordion toggle, scroll-trigger positions are recalculated after a measured 300ms delay — reproduce the effect (refresh reveal triggers) even if your implementation differs.

Fictional machine list (invented model names, grouped as in the reference):

- Turning: "Vostrel Turn CL-550", "LatheWorks 2000/330", "TurnCentre S30"
- CNC milling: "MillCentre OPS-5X", "HSC Gantry 1600", "Vertical Centre VM-2", "Vertical Centre VM-3" (listed several times, as a real park would), "Vertical Centre VM-6"
- Automation: "WorkPartner Robot WPT-1+" (twice)
- Erosion (EDM): "Gantry EDM 500", "Gantry EDM 800", "Gantry EDM 1200"
- Wire erosion: "WireCut FP-60", "WireCut V650", "WireCut V850"
- Drilling and deep drilling: "DeepDrill WH-1500"
- Grinding: "Surface Grinder HFS-4080", "Surface Grinder PBS-2550"
- Assembly: "Testing Press TP-1250", "Testing Press ABK-200"
- Measurement: "Coordinate Measuring Machine LH-65", "3D Shape Scanner Handy-700", "Surface Scanning Station Metro-3D"

Rows are separated by hairlines; hovering a closed row washes it toward orange or dark grey with the measured colour transitions. Machine names in the open row may be laid out in two columns on desktop.

## §8 Engineering (4.0)

Chapter eyebrow "4.0", headline "ENGINEERING" in full display uppercase, with the sub-line "The basis for successful engineering". Three sub-blocks, each with a mono label and paragraph:

- "CAD" — "We work with state-of-the-art computer technology and the latest CAD/CAM systems." Followed by a small list: "3D CAD software — parametric 3D modeller", "Scheduling — time-efficient and intelligent planning tools".
- "CAM" — "Processing with modern NC CAM software, from roughing to five-axis finishing."
- "Simulation" — "Calculation of filling and solidification for optimal designs: simulation of the entire injection-moulding process, from cooling through filling and pressure phases to behaviour during shrinkage and warpage." A checklist of inspected parameters: "Optimal positions of the runner system", "Temperatures", "Velocities", "Pressures", "Deformations".

Layout: headline full width, then the three blocks in columns or stacked rows with hairlines, each revealing on scroll with the standard reveal. A large placeholder image of a simulation result (colour-mapped casting) may anchor the section, captioned "Placeholder — filling simulation, temperature distribution".

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. "Not recorded" means the behaviour exists but no trustworthy timing was captured — never invent a number for it.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Page load | Loader percentage counter and progress bar | Counts 0→100, bar fills to full width, then hero entrance is triggered | 9000ms | Custom cubic-bezier-style curve (script-defined) | Script literal |
| 2 | Scroll into view (element top at 90%→70% of viewport) | Headlines, paragraphs, cards marked for reveal | Fade from opacity 0 and rise from 10% vertical offset to rest; plays once, resets when scrolled back past | 1000ms | power1.out equivalent (gentle ease-out) | Script literal |
| 3 | Scroll into view (element top at 90% of viewport) | Company numbers (§9) | Count up from 0 to final value, integer steps | 2000ms | Default (not specified in script) | Script literal (data attribute) |
| 4 | Page scroll | 3D model viewer in hero | Camera azimuth rotates continuously: degrees = scrollY × 0.1, polar angle fixed 75°, distance 2.5m | Scroll-linked, no fixed duration | None (direct mapping) | Script literal |
| 5 | Hover / state change | Navigation link blocks | Text colour and border colours transition | 200ms | ease | Rendered capture (74 colour + 288 border-colour transitions) |
| 6 | Hover / state change | Navigation and accordion rows | Background colour transition | 300ms | ease | Rendered capture (80 events) |
| 7 | Hover | Accordion rows (machine park) | Background, text and border colour wash | 200–300ms | ease | Rendered capture (hundreds of events across rows) |
| 8 | Click | Accordion body | Max-height expands/collapses to content height | 200ms | ease | Rendered capture (1 event) + stylesheet |
| 9 | Click | Accordion plus icon | Rotates 0°→45° (plus becomes cross) | Not recorded separately; stylesheet "all" transition is 200ms | ease | Script literal + stylesheet |
| 10 | Click | Accordion (any) | Scroll-reveal trigger positions recalculated after toggle | 300ms delay before refresh | n/a | Script literal |
| 11 | Click / drag / swipe | Tool and product galleries | Main slide changes, thumbnail strip syncs, loop wraps; 12px slide gaps, grab cursor, touch move enabled | Not recorded | Not recorded | Script configuration |
| 12 | Hover | Animated containers / cards | Opacity transition | 300ms | ease | Rendered capture (6 events) |
| 13 | Hover | Buttons and links (general) | Background colour transition | 300ms (some elements 100–200ms) | ease / default | Stylesheet |
| 14 | Scroll | Chapter background colour themes | Background/text theme variables shift between chapters | Not recorded | Not recorded | Script presence only |
| 15 | Load / scroll | Hero headline entrance after loader | Entrance choreography | Not recorded | Not recorded | Not captured (loader gate) |
| 16 | Click | Mobile menu open/close | Overlay appears/disappears | Not recorded | Not recorded | Mobile capture unavailable (see Responsive) |

Excluded from genuine motion counts: the loading spinner rotation (800ms linear infinite in the stylesheet) and any consent-interface animation. Do not replicate either.

## §9 About and numbers (5.0)

Chapter eyebrow "5.0", headline "Highest quality tools for European customers" (repeated as a display statement, as in the reference). Copy: "With over a decade of experience in tool design and manufacturing, coupled with our advanced software and machinery, we are capable of producing highly sophisticated tools at competitive prices and within short lead times." Mono full-width button: "LEARN MORE".

Below, a numbers grid mixing large count-up figures, captions and placeholder images:

- "32" — "Experienced team of professionals" (counts up over 2000ms when scrolled into view)
- A placeholder image block captioned "Placeholder — team reviewing a finished tool"
- "Focused on development since" with the year figure "2009" counting up over 2000ms (fictional founding year; the reference counts to its own founding year)
- "State-of-the-art technological equipment and trained professional staff" as a text cell
- "Innovation, sustainable development, and balanced investment policy" as a text cell

Arrange as an asymmetric grid with hairline dividers, alternating number cells, text cells and image cells. A decorative background layer (oversized outlined numerals or a faint engineering-grid SVG) sits behind this chapter; keep it subtle and non-interactive.

## §10 Footer and contact (6.0)

Dark footer. Top area: "Contact" label, the fictional company block — "VOSTREL DIE WORKS d.o.o.", "Foundry Lane 20a", "2211 Brestan Vale", phone "+386 00 000 000" style placeholder numbers are not allowed to look real, so use "+000 000 000 000" or omit digits as "+386 XX XXX XXX"; email `hello@vostrel.example`. A "Back to the top" mono link. A second address block for the production unit: "Business unit — Anvil Works 32b, 2211 Brestan Vale" (invented). Middle area: repeat chapter links for Tools and Products with their material sub-links (Aluminium / Zinc / Magnesium). Bottom bar: "© Vostrel Die Works", plus mono links "Website", "Cookies", "Privacy Policy" as inert placeholders, and a small credit line "Designed by Studio Example". Footer links use the same 200–300ms colour transitions as the header.

## Responsive

Breakpoints measured in the stylesheet: 991px, 767px and 479px (max-width), plus a min-width 768px rule. Behaviour to implement:

- Below 991px: two-by-two capability grid and multi-column engineering/numbers grids collapse toward single column; hero headline scales with viewport width; navigation switches to the menu-button overlay pattern.
- Below 767px: galleries keep the main slide full width with the thumbnail strip scrollable beneath; accordion machine lists become single column; footer blocks stack.
- Below 479px: display type remains uppercase and tight but wraps to more lines; mono labels stay 11px minimum; side padding reduces to about 5vw.
- The 3D model placeholder has a dedicated mobile instance in the reference; keep one responsive placeholder that preserves the scroll-linked rotation on touch devices without hijacking scroll.

Honest limitation: the mobile rendered capture timed out during evidence collection, so mobile-specific motion (menu overlay timing, mobile hero entrance, touch gallery feel) is described from the stylesheet breakpoints and script configuration only, not from rendered mobile evidence. Desktop motion evidence is complete for the rows marked "Rendered capture" in §8A. Verify mobile behaviour manually against the breakpoints above.

## What does not exist

- No cookie or consent banner, preferences panel, or consent buttons of any kind.
- No newsletter signup, marketing popup, exit-intent modal or chat widget.
- No e-commerce: no prices, cart, checkout or product purchase flow. Galleries are showcase only.
- No blog, news list, careers page or search function on this page.
- No testimonials, client logos or award badges.
- No dark/light mode toggle; chapter colour changes are fixed by design.
- No loading spinner graphic (the percentage loader in §3 is the only loading treatment, and it is optional).
- No real brand names, machine manufacturers, software products, people, addresses or phone numbers — everything is fictionalised.

## Build

Build a single self-contained HTML file (or a small component project that compiles to one page) with:

1. Semantic structure: header/nav, main with one section per chapter (hero 0.0, tools 1.0, products 2.0, machine park 3.0, engineering 4.0, about 5.0), footer 6.0. Anchor ids match the numbered navigation.
2. CSS custom properties for the seven §1 colours only; no other hex values anywhere in the file.
3. A reusable gallery component (tabs + main slide + thumbnail strip + arrows + loop + keyboard arrows + touch swipe) instantiated for tools and products.
4. An accordion component for the machine park: one open at a time, first open by default, plus-icon rotation, 200ms ease max-height animation, aria-expanded states, and reveal-trigger refresh 300ms after toggling.
5. Scroll-reveal system matching §8A row 2 (1000ms, gentle ease-out, fade + 10% rise, trigger between 90% and 70% viewport height, reset on scroll back).
6. Count-up numbers matching §8A row 3 (2000ms, trigger at 90% viewport height, integer display).
7. Scroll-linked model rotation matching §8A row 4 (azimuth = scrollY × 0.1 degrees) applied to the hero placeholder.
8. Optional loader matching §8A row 1 (9000ms, custom ease, percentage + bar, click to skip).
9. Hover transitions exactly as measured: colour/border 200ms ease, background 300ms ease on nav and accordion rows.
10. Labelled placeholder boxes for every image, video and the 3D model, with aspect ratios preserved and captions in mono.
11. `prefers-reduced-motion` support and full keyboard operability for tabs, galleries, accordions and the mobile menu.

## Verify

- Page contains chapters 0.0–6.0 in order, each reachable from the numbered navigation.
- Exactly seven distinct hex colours in the stylesheet, matching §1; search the file to confirm no others slipped in.
- No real brand, machine or software names; no real addresses or phone numbers; all emails end in `.example`.
- No cookie banner, popup, cart, prices or search anywhere.
- Reveal animation measures 1000ms with the fade-and-rise effect; count-ups run 2000ms; accordion max-height animates at 200ms ease; nav colour transitions at 200ms and background at 300ms.
- Scrolling rotates the hero model placeholder continuously and proportionally.
- Galleries loop, thumbnails sync, arrows and keyboard controls work, and both gallery instances behave identically.
- Accordion keeps exactly one row open, first row open on load, icon rotates 45 degrees.
- Layout holds at 1440px, 991px, 767px, 479px and 390px widths with no horizontal scroll.
- With reduced motion enabled, all content is visible immediately with no loader, reveals, count-ups or rotation.
