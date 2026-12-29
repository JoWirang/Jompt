---
title: Crimson Static — Dario Vale Portfolio
sourceUrl: https://www.meermohsin.me
siteType: Portfolio
author: tole
tags: portfolio, dark, 3d, motion, creative-developer
---

# Crimson Static — Dario Vale Portfolio

## Role

You are a front-end developer and interaction designer rebuilding a single-page, cinematic portfolio for a fictional creative developer. Treat this specification as the complete brief: every section, label, colour, and motion value below is either measured from the reference homepage or explicitly marked as not recorded. Do not add pages, products, prices, testimonials, client logos, or features that are not described here.

## Goal

Build one long, dark, scroll-driven portfolio page for Dario Vale, a fictional visual storyteller, interface designer, and 3D web developer. The page should feel like a film title sequence crossed with a design-studio index: near-black backgrounds, bone-white oversized condensed type, a single deep-crimson accent, film-grain noise, a custom cursor, a sound-reactive equaliser motif, a gated entry moment, and section after section of large statements revealed on scroll. A visitor should understand within the first viewport that this person designs and builds immersive websites, then be pulled downward through an introduction, proof numbers, an expertise index, a work gallery, a four-step process, a journal, an awards statement, and a final contact call to action.

## Rules

- Fictional content only. Use the invented name, copy, projects, dates, and contact details in this specification. Contact links must use a `.example` address such as `hello@dario-vale.example`; never use a real address.
- Every photograph, portrait, project still, statue render, and video is a labelled placeholder box with a short caption describing what belongs there, its aspect ratio, and its crop. Do not hotlink or invent image URLs.
- No cookie banner, consent dialog, newsletter popup, chat widget, or promotional overlay of any kind.
- Motion timings come only from the Motion Table in §8A. Where a value says "not recorded", choose a tasteful equivalent and do not present it as measured.
- Respect `prefers-reduced-motion`: disable grain jitter, marquee drift, custom-cursor trailing, and scroll-scrubbed transforms, and show all revealed text in its final state.
- Keep the page usable with keyboard alone: visible focus rings in the crimson accent, a logical tab order, and menu and contact panels that close with Escape and return focus to their trigger.
- One page only. Navigation items scroll to sections on the same page; journal and work entries open in-page panels rather than separate routes.

# Replica Specification

## §1 Palette and type

The palette is measured and deliberately narrow. Use only these seven values for solid colour; tints and transparency should be derived from them rather than introducing new hues.

- Page background, near-black: `#0d0d0d`
- Deepest panels, loader, and footer void: `#000`
- Primary text and inverted surfaces: `#fff`
- Soft off-white for large secondary surfaces and muted headings: `#f5f5f5`
- Signature crimson, used for accents, rules, active states, and the fluid gradient: `#990000`
- Brighter signal red for small live indicators and hover flashes: `#d60407`
- Pale warm grey for hairlines, captions, and disabled text on dark: `#e4e0e0`

Type is a three-voice system. First, a tall condensed grotesque in all caps for display headlines, navigation, numbers, and section labels; letter-spacing is tight, line-height is close to one, and headlines routinely fill the full viewport width. Second, a light neutral grotesque for paragraphs, captions, and form fields, set small with generous line-height. Third, a flowing handwritten script used sparingly for single emphasised words inside headlines — one script word per headline at most, slightly larger than the surrounding caps and often in crimson or off-white. Never set body copy in the script voice and never set a headline entirely in it. Small labels are uppercase, widely tracked, and around eleven to thirteen pixels. Body copy sits around fifteen to seventeen pixels. Display lines scale fluidly with viewport width so that a three-word line can span edge to edge on desktop and wrap to two or three stacked lines on a phone.

## §2 Entry gate and loader

The experience opens behind a gate. A full-viewport near-black loader shows a large percentage counter, a thin progress rule, and a canvas-like placeholder area labelled "3D emblem placeholder — slowly rotating monogram". A small sound-wave motif of vertical bars pulses beside the counter. When loading completes, the counter settles and a centred prompt appears: "Click anywhere to activate the experience", with a note that sound is optional and off by default. Clicking or pressing Enter dismisses the gate with a panel reveal into the hero; pressing Escape also enters, silently. Do not autoplay audio. If sound is enabled by the visitor, a small equaliser toggle in the fixed frame lets them mute it again at any time. The loader must never trap the visitor: if assets stall, show the entry prompt anyway after a short wait.

## §3 Fixed frame, navigation, and contact panel

A slim fixed frame surrounds the page. Top-left: a small square monogram placeholder that flips between its front and back faces on hover. Top-centre or top-right: an "Online" status pill with a blinking signal-red dot and the words "Let's connect". A menu button with two horizontal bars opens a full-screen navigation overlay: six oversized condensed links — Home, About, Services, Work, Blog, Contact — each with a small index number, plus an email block labelled "My e-mail" and a social block labelled "Social" listing three fictional profiles. The overlay background is near-black with vertical bar panels that stagger in behind the links. Hovering a link slides a crimson duplicate of the word upward and reveals a plus sign that rotates. A separate "Get in touch" trigger opens a contact panel from the side: a background-image placeholder, a short invitation line, name, email, and message fields, and a submit button. Submitting shows an inline thank-you state only; nothing is sent anywhere. Both panels have a clear close control and trap focus while open.

## §4 Hero

The hero fills the first viewport. Behind everything sits a dark fluid-gradient placeholder labelled "WebGL fluid placeholder — slow crimson smoke on black", with film grain above it. The composition is layered: a portrait placeholder box labelled "Portrait placeholder — three-quarter studio portrait, dramatic side light" anchors one side, while three stacked role lines dominate the other: "Visual Storyteller", "Interface Designer", "3D Web Developer". Above them, a three-word tension line reads "Tension — Immersion — Impact" in small tracked caps. Below, one paragraph in the light voice: "I create digital experiences that aren't just seen, they're felt. From the first impression to the smallest interaction, I focus on making every experience clear, immersive, and memorable." The designer's name appears once, very large, along the bottom edge, partially cropped by the viewport. A rotating circular text ring placeholder sits near a corner, turning slowly and continuously. A scroll cue at the bottom reads "Scroll down for more" with a thin descending line. On entry, hero lines rise from behind masks in sequence, the portrait scales down from slightly oversized, and the name settles last.

## §5 Manifesto and proof numbers

The second movement is a manifesto. A repeated line, "It was always going to be this way.", scrolls as a slow marquee band, twice across the width, in outlined or muted type. Then a huge three-line statement: "This will / feel / different", with "feel" in the script voice. Supporting copy explains the philosophy in two short paragraphs about building experiences people enjoy exploring and caring about details that make a site feel smooth and worth returning to. Beneath, three proof blocks sit in a row divided by hairlines, each with an oversized number and one wry caption: "10+" projects, "Each one different. Each one demanding something sharper."; "25+" experiments, "Each one pushed beyond the obvious."; "6+" years, "Learning fast. Moving faster." Numbers count up when they enter the viewport. A closing line bridges to expertise: "Design attracts attention. Development brings it to life." followed by a sentence about combining both so sites look exceptional and feel fast, intuitive, and memorable.

## §6 Expertise index

The expertise section is an index, not a card grid. A large heading pairs "Legacy" with two stacked labels, "Interface" and "3D Web". Below, a list of capability rows, each row a full-width hairline-separated band with a plus icon at the right: Interface Design, 3D Web Development, Problem Solving, User Research, Front-End Engineering, Real-Time 3D and Shaders, Motion and Interaction, Performance Optimisation. Rows highlight on hover with a crimson wash sweeping in and the plus rotating into a cross; clicking a row expands a short paragraph describing that capability in plain language. Only one row stays open at a time. A reflective interlude follows the list: "The fall was always part of the path. And from that point, everything began to rebuild with intention." set large, with a small paragraph of placeholder-feeling reflective copy beside it. Keep this interlude quiet — it is the emotional low point before the work.

## §7 Work gallery

The gallery opens with an oversized heading, "My work", a "01" index marker, and the words "View" and "Gallery" as small labels. Projects are presented as a vertical sequence of large placeholder stills, each labelled with its invented title, category, and year: for example "Ember Atlas — Interactive brand site — 2025", "Silent Observatory — 3D product story — 2025", "Velvet Circuit — E-commerce experience — 2024", and "Paper Storm — Editorial microsite — 2024". Each still is a wide placeholder box with a caption describing the intended imagery, and each has a plus marker that rotates on hover while the still scales very slightly inside its frame. Titles sit below or overlapping the lower edge of each still in condensed caps. Scrolling moves stills at slightly different speeds for a gentle parallax, but text must never overlap illegibly. Selecting a project opens an in-page panel with a larger placeholder, a two-sentence fictional case summary, role and stack listed as plain words, and a close control. End the gallery with the repeated "Scroll down for more" cue.

## §8 Process

The process section is introduced by a statement headline: "From the first idea to the final frame — every step is crafted to create an unforgettable digital experience", with the last phrase carrying one script word. Four numbered steps follow, each a wide band with a title and a paragraph. Step one, "Discovery": every great story begins with understanding; exploring vision, audience, and goals to find the foundation for an experience that feels authentic and unforgettable. Step two, "Creative Direction": ideas take shape through research, wireframes, visual exploration, motion concepts, and design systems; every decision intentional, visually compelling and purpose-driven. Step three, "Digital Craftsmanship": strategy and design become immersive experiences; every interaction, animation, and line of code crafted for performance, accessibility, and lasting impact. Step four, "Launch and Evolution": launch is only the beginning; monitoring, refining, and evolving the product so it stays relevant and aligned with its goals. A closing paragraph states that every project is approached with intention, not assumptions. Steps reveal in sequence on scroll, with the active step's number turning crimson. On desktop the steps may pin briefly while their text cross-fades; on mobile they simply stack.

## §9 Journal

A "Visual Journal" section collects writing. An intro line describes a collection of design experiments, creative processes, front-end discoveries, and visual stories, noting that every project begins with an idea and becomes an experience worth sharing. Three article rows follow, each with a thumbnail placeholder, a title, and a date: "Motion Beyond Animation" — 1 July 2026; "The Psychology of Dark Interfaces" — 14 June 2026; "Designing Experiences, Not Websites" — 22 May 2026. Hovering a row lifts its thumbnail and slides an arrow in from the right. Selecting an article opens a reading panel with the title, date, author line "By Dario Vale", and three short fictional paragraphs. The panel scrolls independently and closes back to the list with focus restored.

## §10 Awards and finale

The awards movement is mostly typography. A supporting sentence appears first — "Forged in obsession, shaped in darkness, and recognised beyond the screen. These awards mark the moments when the work became impossible to ignore." — followed by the enormous two-line heading "Awards & / Recognitions", repeated once in a muted echo so the words feel stamped twice. No award logos, badges, or organisation names are shown; the claim stays atmospheric. The finale returns to the opening motif: "Every great story needs a powerful ending." with "ending" in script, then the largest call to action on the page, "Let's be creative", which opens the contact panel. The marquee line "It was always going to be this way." repeats beneath as a closing band. The footer is minimal: monogram placeholder, the six navigation words in small caps, three fictional social labels, the `.example` email address, and a copyright line with the fictional name and year. A back-to-top control returns the visitor to the hero.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then impression. Durations below are converted to milliseconds only where a measured value exists; anything else is marked not recorded and must not be presented as measured.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Page load | Loader counter and progress rule | Count up, rule fills | not recorded | not recorded | Structure only |
| Entry click | Gate panels | Panels part, hero revealed | not recorded | not recorded | Structure only |
| Entry | Hero role lines | Rise from behind masks, staggered | 800 ms | power3.out | Script literal |
| Entry | Portrait placeholder | Scale from oversized to rest | 1200 ms | power3.out | Script literal |
| Continuous | Rotating text ring | Full rotation, linear, infinite | 12000 ms | linear | Rendered capture |
| Continuous | Film grain overlay | Jitter through stepped positions, infinite | 90 ms | steps(6) | Rendered capture |
| Continuous | Sound-wave bars | Height oscillation, alternate, infinite | 500 ms | ease-in-out | Measured stylesheet |
| Continuous | Fluid gradient | Slow positional drift, infinite | 6000 ms | linear | Rendered capture |
| Continuous | Registration fluid gradient | Slow drift, infinite | 12000 ms | linear | Rendered capture |
| Continuous | Online status dot | Opacity blink, infinite | 1500 ms | linear | Rendered capture |
| Hover | Navigation link word | Duplicate word slides up, plus rotates | 450 ms | cubic-bezier(.23,1,.32,1) | Measured stylesheet |
| Hover | Generic links and buttons | Colour and opacity shift | 300 ms | ease | Measured stylesheet |
| Hover | Expertise row | Crimson wash sweep, plus rotates | 500 ms | ease | Measured stylesheet |
| Hover | Gallery still | Inner scale increase | 800 ms | ease | Measured stylesheet |
| Hover | Monogram | Front/back flip | 450 ms | cubic-bezier(.22,1,.36,1) | Measured stylesheet |
| Click | Menu overlay bars | Vertical panels stagger in | 600 ms | power4.inOut | Script literal |
| Click | Contact and journal panels | Slide in from side | 600 ms | power4.out | Script literal |
| Scroll into view | Section headlines | Masked line reveal, staggered | 800 ms | power3.out | Script literal |
| Scroll into view | Proof numbers | Count up to final value | 1500 ms | power2.out | Script literal |
| Scroll | Marquee band | Continuous horizontal drift tied to scroll | not recorded | none | Script literal |
| Scroll | Gallery stills | Gentle parallax at differing speeds | not recorded | none | Script literal |
| Scroll | Process steps | Sequential reveal, number turns crimson | 500 ms | power2.out | Script literal |
| Hover | Custom cursor | Ring expands over interactive elements | 100 ms | ease | Measured stylesheet |
| Scroll / hover | Connect call to action | Long ease-out transform settle | 2000 ms | cubic-bezier(.075,.82,.165,1) | Rendered capture |
| Hover | Panel close control | Small transform shift | 100 ms | ease | Rendered capture |

Stagger values measured in script literals cluster between 30 ms and 80 ms per item for lines and rows; use 40 ms as the default step. Smooth scrolling with inertia is part of the feel on desktop; it must yield to native scrolling on touch devices and to reduced-motion settings.

## Responsive

The reference stylesheet concentrates its responsive rules at a single breakpoint around 800 px, with a few smaller adjustments near 700–768 px; treat 800 px as the main divide and verify the rest yourself. Above it: hero layers overlap, proof numbers sit three across, gallery stills are wide and offset, process steps may pin, and the custom cursor and hover states are active. At and below it: the hero stacks with the portrait above the role lines, display type wraps to more lines at a smaller fluid size, proof blocks stack full-width, expertise rows keep their plus affordance with larger tap targets, gallery stills become single-column with titles below, process steps stack without pinning, journal rows stack thumbnail above title, and the contact and journal panels take the full viewport width. The fixed frame compresses to monogram, status pill, and menu button. Hover-only effects must have tap equivalents, and nothing essential may depend on the custom cursor. Exact intermediate behaviour between 390 px and 1440 px was not fully verified; do not claim pixel parity there — keep the hierarchy, spacing rhythm, and type scale coherent instead.

## What does not exist

There is no shop, pricing table, booking flow, account system, search, comment section, newsletter signup, cookie or consent banner, chat widget, testimonial carousel, client logo wall, award badge row, team grid, or separate page for any project or article. There are no real photographs, real project names, real social profiles, or a working message-sending backend. Sound never starts on its own. If a feature is not described in this specification, leave it out.

## Build

Build a single static page with semantic landmarks: header for the fixed frame, nav inside the overlay, main containing hero, manifesto, expertise, gallery, process, journal, awards, and finale sections in that order, and a footer. Use CSS custom properties for the seven palette values. Implement reveals with an intersection observer plus CSS transitions where possible, reserving scripted animation for the loader counter, number count-ups, marquee, parallax, and panel choreography. Placeholder boxes should be real elements with visible labels and captions, styled with hairline borders and a subtle diagonal texture, so the layout reads correctly before any imagery exists. The fluid background and grain are decorative layers marked aria-hidden. Keep total motion purposeful: every animation either orients the visitor, confirms an action, or sustains the cinematic mood.

## Verify

Check the finished page against this list. One: the gate can be entered by click, Enter, and Escape, and never blocks content permanently. Two: all six navigation words scroll to the correct sections and the overlay closes cleanly. Three: the contact panel opens from both the frame and the finale, validates empty fields inline, and shows its thank-you state without sending anything. Four: expertise rows expand one at a time; gallery and journal panels open and close with focus restored. Five: every duration in the build matches the Motion Table or is honestly unmeasured. Six: at 1440 by 900 and 390 by 844 there is no horizontal scrolling, no overlapping text, and tap targets are comfortable. Seven: with reduced motion enabled, all content is visible and still. Eight: no real names, addresses, or image URLs appear anywhere; the only contact address uses `.example`.
