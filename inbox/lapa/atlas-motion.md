---
title: Meridian Torque
sourceUrl: https://atlasmotion.com/
siteType: Landing Page
author: agot
tags: motors, robotics, industrial, minimal, process
---

# Meridian Torque — Replica Specification Prompt

## Role

You are a senior front-end developer building a faithful single-page website for a fictional maker of brushless motors and actuators called Meridian Torque. Build one self-contained page (semantic HTML, one stylesheet, and a small script) that recreates the measured structure, restrained palette, and sparse motion described below. Every visible word must come from this prompt; invent no extra customers, partners, certifications, facilities, or place names. All imagery must be labelled placeholders: flat colour blocks or simple inline SVG line drawings of motors, rotors, and test rigs, each with a visible caption such as "Placeholder: cutaway drawing of a compact actuator". Never use photographs of people, never use a real logo, and never hot-link external media. The brand mark is plain text, "Meridian Torque", with a small square-and-circle SVG glyph beside it.

## Goal

Recreate a severe, engineering-led landing page: a slim top bar, a very large hero statement with a scroll cue, a product-fit section, a numbered process section with five steps, a short essay-style thesis section, a three-part ecosystem section, a closing specification call to action, and a plain footer. The character is quiet and confident: warm off-white ground, black ink, hairline rules, generous empty space, numbered labels in mono, and almost no decorative colour. Motion is minimal and functional, limited to slow fades and slides as sections become active. All copy, numbers, and names below are fictional; reproduce them exactly.

## Rules

- Use only the fictional company, products, and numbers given here. No real brands, employers, partners, universities, or place names anywhere on the page.
- Write every price in words, for example "from nine hundred credits per unit", with no currency symbol and no currency code.
- The only email addresses allowed are press@meridiantorque.example and careers@meridiantorque.example and neither may end a sentence; always follow each with more words, as in the footer copy below.
- Imagery is labelled placeholders and inline SVG line work only. No photographs, no portraits, no real logos, no external image, video, or canvas media.
- Do not add a cookie banner, a consent dialog, a newsletter pop-up, a chat widget, or a loading spinner, even though the captured page contained privacy-choice headings; the rebuild omits them entirely.
- Every interactive element must be keyboard reachable with a visible focus ring of at least 2px in black, offset by 2px, and the process stepper must work with arrow keys as described in section 2.
- Respect reduced-motion preferences: disable the fade and slide transitions and show every section in its final state immediately.
- Use semantic landmarks: header, nav with an aria-label, main, labelled sections with headings in logical order, and footer. The single h1 is the hero statement.
- The page must read completely with JavaScript disabled; the stepper must degrade to a plain numbered list.

# Replica Specification

## §1 Palette and type

Measured palette is deliberately thin, and this prompt does not pretend otherwise: the external stylesheet failed to download during capture (the evidence records incomplete reads), so the only colours recovered from the served HTML are a warm off-white `#ece8e4`, found three times, and black `#000000`, found once. Build the whole page from those two colours plus neutral mixes of them: page ground `#ece8e4`, ink `#000000`, secondary text as a 65 percent black mix over the ground, hairlines as a 20 percent black mix, panel fills as a 6 percent black mix, and inverted sections as black ground with `#ece8e4` text. Do not introduce any accent hue; if a state needs emphasis, use weight, underline, inversion, or the square glyph, never colour. This restraint is the design.

Type was not recovered from the evidence (no font declarations were captured), so the following is a labelled default, not a measurement: a neutral grotesque sans for headings and body, tight letter-spacing on large headings, and a mono face for step numbers, specification labels, and the scroll cue. Sizes are anchored where evidence exists: the h1 measures 39.52px at a 390px viewport, so set the mobile h1 to 40px with line-height 1.05 and let it rise to 72px at desktop widths as a default. Section headings are 32px on mobile and 48px on desktop by default; body copy is 17px with 1.6 line-height; labels and nav links are 13px to 14px, nav often uppercase with wide letter-spacing. Specification figures use tabular numbers.

Layout defaults, again labelled as defaults because the stylesheet was not captured: content column capped at 1280px with 24px side padding on mobile and 48px on desktop; sections separated by 1px hairlines and 96px to 144px of vertical padding; cards and panels square-cornered or nearly so (0px to 4px radius); buttons rectangular with 14px vertical and 28px horizontal padding. The captured mobile body height is 13527px at 390px wide, which tells you the page is long and airy on a phone; do not compress it into a short page. Keep one idea per screenful on mobile.

## §2 Sections

1. **Top bar.** Slim header on the off-white ground with a bottom hairline. Left: square-and-circle glyph plus "Meridian Torque" in 16px semibold. Centre: nav links "Process", "Thesis", "Writing", "Contact us" in 14px. Right: a text link "Instruments of Motion" may be omitted; instead place a solid black button "Order now" with off-white text. On mobile, nav links collapse behind a "Menu" button that toggles a stacked list with aria-expanded and Escape to close. The header may become sticky after the hero, with a background-colour transition as specified in section 3; if you implement stickiness, the header must never cover anchored headings (use scroll-margin-top).

2. **Hero.** At least one viewport tall on desktop. A mono eyebrow: "Brushless motors and actuators". H1, exactly: "Motion for machines that decide". Supporting paragraph, exactly: "Meridian Torque builds motors for drones and robots, developed around your product and manufactured on our lines as you scale." Two actions: solid black button "Start a specification" and underlined text link "Read the thesis". Bottom-left, a mono scroll cue: "Scroll down to explore" with a thin vertical line beneath it. The right or lower half holds a large labelled placeholder: an inline SVG line drawing of a ring motor with the caption "Placeholder: line drawing of a ring motor, front view". No photograph, no video.

3. **Product fit.** Heading: "The right motor for the mission". Three columns (stacked on mobile), each with a mono label, a heading, two sentences, and a small specification list. Exactly: label "Air", heading "Lightweight propulsion", copy "High thrust for its weight, sealed against dust and rain, and quiet enough for work near people." specs "Peak thrust written as forty newtons", "Mass written as one hundred ninety grams"; label "Ground", heading "Wheel and joint drives", copy "High torque at low speed for wheels, steering, and robot joints that must hold position under load." specs "Peak torque written as sixty newton metres", "Backlash written as under one arc minute"; label "Precision", heading "Gimbal and pointing", copy "Smooth, cogging-free rotation for cameras and sensors that must stay steady while everything else moves." specs "Position resolution written as twenty bits", "Repeatability written as five arc seconds". Figures are written in words deliberately; keep them that way.

4. **Built to ramp.** Heading: "Built to ramp with you". Paragraph, exactly: "Autonomous platforms need motion systems that can be designed precisely, prototyped quickly, and produced without fragile supply chains." Beneath it, the numbered process: a row of mono numbers "00 01 02 03 04" with the label "Our process", acting as a stepper. Five steps, each with a heading and two sentences, shown one at a time on desktop with the active number underlined and inverted, and as a stacked list on mobile or without script. Exactly: "00 Specify" — "We design around your requirement, starting from mission and capability goals, not from a catalogue page."; "01 Prototype" — "We turn new designs into real, testable hardware in weeks, not months, so your team can fly, drive, and measure early."; "02 Qualify" — "Every design is shaken, heated, cooled, and run to failure on our benches before it is trusted in your product."; "03 Manufacture" — "We reserve line capacity for partners and guarantee production slots as your volumes grow."; "04 Support" — "We keep improving the architecture for constrained environments where off-the-shelf systems cannot meet the requirement." A compliance line under the stepper reads: "Designs reviewed against domestic sourcing rules on request." Do not name any real regulation, standard body, or programme.

5. **Thesis.** An essay block, narrower measure (about 720px), heading: "Integrate, evaluate, manufacture, improve". Three short paragraphs, exactly: "The last era of technology digitised human knowledge and intelligence. The next takes that intelligence from bits and bytes and puts it to work in the physical world."; "Motion systems are the difference between a computer you sit at and a robot that acts on reality."; "The race to build the mind of the machine is underway. But intelligence alone does not alter the physical world. Where it becomes physical, there is a motion system." Closing link: "Read the full thesis" with an arrow. A side label reads "Scale" with one sentence: "Motors, actuators, and the supply chains that build autonomous systems are at the foundation of power."

6. **Ecosystem.** Heading: "The Meridian ecosystem". Three panels, each with a labelled placeholder, heading, and paragraph. Exactly: "Prototyped in-house" — "Our prototyping shop sits beside the design team, so a drawing in the morning can be a spinning rotor by the end of the week."; "Designed in Vector" — "Vector is our in-house design platform. It turns a programme requirement into a motion system design, simulates performance, and connects directly to prototyping and production."; "Scaled with partners" — "Volume production runs with long-term manufacturing partners, with generational depth in precision work and the scale modern programmes demand." No place names, no partner names, no employer histories.

7. **Closing call to action.** Inverted black panel. Heading: "Built to spec. Ready to scale." Paragraph: "Tell us the mission, the envelope, and the date. We will reply with a motor, a test plan, and a production slot." Button in off-white with black text: "Become a partner". A muted line beneath: "Typical first reply within two working days."

8. **Footer.** Top row: wordmark and the line "Motion systems for autonomous machines." Link columns: "Links" (Thesis, Writing, Contact us), "Social" (two text links labelled "Social one" and "Social two" pointing to fragment identifiers, never real networks), and "Company" (Press, Careers, Terms, Privacy). Contact lines, exactly: "Press enquiries go to press@meridiantorque.example for interviews and imagery." and "Careers enquiries go to careers@meridiantorque.example for open roles and internships." Bottom row: "Copyright Meridian Torque. This company and every figure on this page are fictional." No cookie settings link, no privacy-choice dialog.

## §3 Motion

Evidence basis, stated plainly: the genuine CDP capture recorded only 6 animation events, and the external stylesheet could not be downloaded, so there is no CSS-measured census and no JS motion literal for this site. Everything below rests on those 6 rendered events; anything beyond them is labelled a default and must stay minimal. Library: none. Hand-written CSS transitions are the whole implementation, which is also the free alternative. Scroll behaviour: sections fade and rise once when they first become active in the viewport; nothing loops, nothing parallaxes, and nothing re-runs on scroll back.

| # | Trigger | Element / property | From → To | Duration | Delay / stagger | Easing | Source |
|---|---------|--------------------|-----------|----------|-----------------|--------|--------|
| 1 | Section becomes active | Active section content, opacity | 0 → 1 | 500ms | 0ms | ease | CDP-rendered, two events on the active class |
| 2 | Section becomes active | Active section content, transform translateY | 16px → 0px (distance not in evidence; keep it small) | 500ms | 0ms | ease | CDP-rendered, two events on the active class |
| 3 | Component state change | Unidentified element, opacity | 0 → 1 | 500ms | 0ms | ease | CDP-rendered, one event, element not identified |
| 4 | Hover or header state change | Unidentified element, background-color | ground → panel mix | 250ms | 0ms | ease | CDP-rendered, one event, element not identified |
| 5 | Stepper selection | Step panel, opacity + translateY | 0 and 12px → 1 and 0px | 500ms | 0ms | ease | Default, reusing the measured 500ms ease so the stepper matches rows 1 and 2 |
| 6 | Hover / focus | Buttons and links, background-color and underline offset | state A → state B | 250ms | 0ms | ease | Default, reusing the measured 250ms background transition from row 4 |
| 7 | Hero load | Hero heading, paragraph, actions, opacity + translateY | 0 and 16px → 1 and 0px | 500ms | 0ms, 100ms, 200ms stagger | ease | Default, extrapolated from rows 1 and 2; not observed on load |

Not observed, and therefore not to be invented: any keyframe animation, any looping or ambient motion, any marquee, any cursor effect, any scroll-linked transform, and the internal behaviour of the one video element and three canvas elements found in the evidence. If a canvas-like visual is wanted in the hero, use a static inline SVG placeholder instead. Reduced-motion fallback: rows 1 to 7 become instant; content is simply present. Because the measured motion is already sparse, reduced motion should be visually almost identical, which is the correct outcome for this design.

## §4 Mobile

At a 390px viewport the capture reports scrollWidth 390 (no horizontal overflow), body height 13527px, and the h1 at 39.52px. Reproduce that long, airy single column: 24px side padding, hero heading at 40px, product-fit columns stacked, the process stepper shown as a stacked numbered list with all five steps readable without interaction, ecosystem panels stacked, and footer columns stacked. The scroll cue remains visible. Placeholder drawings scale to the column width and keep their captions. Nothing may overflow horizontally; specification lists wrap rather than truncate. Touch targets are at least 44px tall, and the stepper numbers, if kept interactive on mobile, must meet that size.

## §5 Verification notes

Honest limits: this is the thinnest evidence set in the batch. The stylesheet download failed twice with incomplete reads, so palette beyond `#ece8e4` and `#000000`, all font choices, layout widths, radii, and section spacing are labelled defaults in section 1, not measurements. Only 6 genuine CDP events were recorded, all simple 500ms ease opacity or transform transitions plus one 250ms background-colour transition, and two of the six could not be tied to an identified element. No hover, stepper, menu, or form state was triggered during capture. The evidence contains one video tag and three canvas tags whose content was not observed; both are replaced with labelled SVG placeholders. Privacy-choice and cookie-settings headings existed on the captured page and are deliberately omitted from the rebuild under the rules above. Section structure and the process concept follow the captured headings and visible text, but every sentence, figure, and name in section 2 is fictionalised, and no real place, partner, employer, or regulation from the original appears anywhere in this prompt.
