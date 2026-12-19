---
title: Perihelion Studio
sourceUrl: https://gravity-design.de/
siteType: Agency & Studio
author: agot
tags: portfolio, orbit, dark, ai-studio, scroll-driven
---

# Perihelion Studio

## Role

You are a senior front-end engineer building a single-page personal studio site for one fictional visual strategist. You write semantic HTML, one stylesheet, and vanilla JavaScript with two small libraries. You care about exact timing values: every duration, delay, stagger, and easing curve in this specification is a measured value, not a suggestion, and you reproduce each one as written.

## Goal

Build the complete one-page site for Perihelion Studio, the practice of fictional visual strategist Elias Brandt, who presents the studio as a hybrid design practice where 35 years of human experience work alongside local artificial-intelligence agents. The page contains, in order: a fixed header, a full-viewport hero with a black-and-white portrait placeholder and animated orbiting discs and rings, a manifesto block, a bold-ideas block, a hybrid-practice block, a scroll-driven project orbit with 12 fictional projects, a biography block, a client list, an awards list, a quotation, a closing call to action, and a footer bar. A second simple page carries the legal notice and privacy text. There is no shop, no price, no cart, no checkout, no booking form, and no contact form anywhere; contact happens through one mailto link.

## Rules

- Fictional content only. Every brand, person, client, award body, place, and line of copy in this specification is invented. Do not substitute real names.
- Media are labelled placeholder boxes. The portrait is a grey box labelled "Portrait placeholder, black and white, 1200 by 1500 pixels". Project thumbnails are labelled boxes, never image files fetched from a network address.
- The only email address is hello@perihelion-studio.example and it must never sit at the end of a sentence. Social links point to https://social.example/perihelion-studio and https://photos.example/perihelion-studio in the footer.
- No telephone number, no postal street address, and no currency figure appears anywhere on either page.
- Exactly one h1 exists on the home page. Its text is the strategist name with letter spacing applied by CSS, and it is not the dominant visible headline; the dominant headline is the three-word claim described in the hero section.
- Honour prefers-reduced-motion with the dedicated branch described at the end of the motion table. Reduced motion is a first-class state, not an afterthought.
- Keep the page self-contained: one HTML file for the home page, one for the legal page, one shared stylesheet, and one script. No build step is required to view the result.

# Replica Specification

## §1 Palette and type

Colour tokens, declared once as custom properties on the root element:

- Background ink: #101010. This near-black fills the hero and the dark sections.
- Foreground paper: #EDEBE6 for primary text on dark ground, with #F2F0EC as the lighter paper used on light sections and inside overlay panels.
- Accent violet: #B481F8. This single accent colours the orbiting disc, the contact sphere hover ring, active diagram dots, and link underlines. It is the only saturated colour in the system.
- Secondary diagram tints, used only inside the small hero diagram: sky #96B7D8, ochre #BB9B1B, and signal blue #1F6AFF, each at most once per diagram.
- Hairline grey: #2B2B2B for rules on dark ground; light hairline #EFEFEF on paper ground.
- Overlay steps derived from the ink: rgba(16,16,16,0.72), rgba(16,16,16,0.38), and rgba(16,16,16,0.12), used for the frosted panel behind boxed sections. Paper overlays use rgba(242,240,236,0.18), rgba(242,240,236,0.45), and rgba(242,240,236,0.65).
- Pure black scrims behind imagery use rgba(0,0,0,0.35), rgba(0,0,0,0.42), rgba(0,0,0,0.45), rgba(0,0,0,0.62), and rgba(0,0,0,0.82) in that order from lightest caption scrim to deepest modal scrim.

Type: one grotesque sans family throughout, declared as a local display face with Helvetica and Arial fallbacks, weights 400 and 700 only. The hero claim sets at clamp(56px, 9vw, 148px) with line-height 0.95 and letter-spacing -0.02em. Section claims set at clamp(40px, 6vw, 96px), line-height 1.0. Manifesto lines set at clamp(32px, 4.5vw, 72px), uppercase, line-height 1.05. Body copy sets at 18px with line-height 1.55, maximum measure 62 characters. Small labels, coordinate readouts, and footer text set at 13px, uppercase where noted, letter-spacing 0.08em. The spaced-letter h1 sets at 20px with letter-spacing 0.55em, lowercase.

Layout tokens: content maximum width 1920px; page side margin 56px on desktop; section grid two columns in the ratio 1.15fr to 1fr with a column gap of clamp(40px, 6vw, 120px); boxed-section grid ratio 1.6fr to 1fr with inner padding clamp(26px, 3vw, 52px); header top offset 46px; brand top offset 36px; orbit centre at 50 percent of its stage; orbit tempo factor 0.75; centre hub maximum width 13.4vw; ring diameter 80vmin.

## §2 Header and hero

The header is fixed, full width, transparent, with the wordmark "perihelion" in lowercase at the left, 22px, weight 700, and one navigation link labelled "Contact" at the right, 16px. A vertical honours badge reading "W. Honors" sits on the left edge, rotated 90 degrees, 12px uppercase, linking to https://awards.example/perihelion-studio. The badge fades through opacity and visibility over 350ms with ease timing when the hero leaves the viewport.

The hero fills 100vh. Behind everything sits the portrait placeholder box, desaturated, anchored right, covered by the ink background at 45 percent opacity so text stays legible. In front of the portrait, an SVG diagram layer draws: one large white ring of diameter 80vmin, one violet disc of diameter 18vmin, one small white dot of diameter 10px, thin orbit paths at 1px stroke in paper at 35 percent opacity, and two coordinate readouts in 13px tabular figures, for example "857, 627 a 3.5", updating as the disc moves. On reload the readouts restart at "0, 0 a 0.0" and the disc and rings restart from their initial positions; there is no splash screen and no preloader.

Hero text, bottom-left aligned inside the 56px margin: the h1 "elias brandt" rendered with wide letter spacing, below it the role line "visual strategist and creative visualizer" at 16px, and the dominant claim "strategy · concept · design" at the hero claim size, paper colour, occupying the lower third. A footer bar is already visible at the bottom of the hero viewport, showing the copyright line and legal link, so the page reads as one continuous sheet rather than stacked cards.

Entrance choreography on load: the navigation and the wordmark fade from opacity 0 and translateY(12px) to opacity 1 and translateY(0) over 1000ms ease with a 150ms delay. The claim and the lockup group follow the same 1000ms ease fade-and-rise with a 300ms delay. The hero background depth layer and its overlay fade in over 1200ms with cubic-bezier(0.22, 1, 0.36, 1). The title dot beside the claim toggles opacity over 100ms linear. Diagram fills and strokes cross-fade over 300ms ease for small elements and 400ms ease for rings when the scroll position changes the active diagram state. One additional scripted sweep crosses the hero once on load: a Web Animations API animation of 1800ms with cubic-bezier(0.45, 0, 0.15, 1) and no delay, moving the violet disc along its first arc. Scrolling away collapses the hero diagram; scrolling back restores it. The portrait and the claim text themselves never move: in a two-frame pixel comparison 2 seconds apart, only about 2.51 percent of sampled pixels change, all of them ring, dot, and disc pixels.

## §3 Manifesto

The manifesto section opens with the label "MANIFESTO" at 13px uppercase, then three stacked lines at manifesto size: "AGENCY WITHOUT AN AGENCY." then "35 YEARS OF EXPERIENCE." then "NO OVERHEAD." Each line rises from translateY(48px) to translateY(0) over 1050ms with cubic-bezier(0.22, 1, 0.36, 1), staggered per line. Measured stagger delays across the manifesto line group are 0ms, 60ms, 75ms, 120ms, 150ms, 180ms, 225ms, 240ms, 300ms, 375ms, and 450ms, so implement a 60ms base stagger with the first three lines at 0ms, 150ms, and 300ms and finer 15ms offsets on sub-lines. A strike line draws across one word: its ::after bar scales from scaleX(0) to scaleX(1), transform-origin left, over 1000ms with cubic-bezier(0.65, 0, 0.35, 1). Supporting rule lines and the closing sub-line fade from opacity 0 to 1 over 800ms ease with a 450ms delay. The final phrase of the last line changes colour to the violet accent over 300ms ease when it enters.

Three short paragraphs follow, each two to four sentences, invented copy in this voice: good ideas start fragile, too many alignment rounds and compromises can flatten them; strategy gives an idea hold, experience shows what works, intuition sometimes says exactly this; the ambition has not changed, the means have, because work that once needed a large team now fits one experienced person plus agents. Paragraphs use the generic reveal: opacity 0 and translateY(24px) to opacity 1 and translateY(0) over 900ms with cubic-bezier(0.22, 1, 0.36, 1), triggered when 20 percent of the element is visible, once only.

A circular text ring sits beside the manifesto: a ring of repeated label text rotating on a 26000ms linear infinite animation, one full revolution per 26 seconds, pausing under reduced motion. The ring diameter is 320px on desktop.

## §4 Bold ideas and the hybrid practice

The bold block centres the line "JUST BOLD IDEAS." at section-claim size, with the sub-line "for brands, reports and digital worlds" at 24px beneath it. The accent word carries an underline sweep: an ::after bar 0.12em tall scales from scaleX(0) to scaleX(1) over 1000ms with cubic-bezier(0.65, 0, 0.35, 1) when the block enters; a second underline variant elsewhere on the page uses 1100ms with the same curve. The block background cross-fades over 300ms ease and the accent colour over 300ms ease as scroll moves the section between dark and paper ground. Section background and section text colour each transition over 400ms ease, and section copy and claim pairs fade-and-rise together over 300ms ease for in-section state changes, distinct from the slower 900ms first reveal.

The hybrid block carries three statements at 32px, each revealed in turn: "The new agency is hybrid. Human and machine, each with distinct strengths." then "Agents join the practice. New colleagues. They think along, they push back." then "The models run locally. Your figures, your strategies, and your unpublished material never leave the studio." It closes with the line "Human experience. Artificial intelligence." at section-claim size. A small diagram of dots accompanies the block: dots change background over 300ms ease and resize width and height over 300ms with cubic-bezier(0.22, 1, 0.36, 1); the diagram clock label fades over 400ms ease; diagram bars fade over 800ms ease; the dot group fades over 350ms ease. A constellation layer behind the block fades opacity over 450ms ease and pauses when off-screen.

Boxed sections in this part of the page build in with a framed panel: the panel ::before runs a build-in keyframe animation of 1050ms, fill both, drawing the frame before the text arrives. Inside a built box, the claim fades-and-rises over 900ms with cubic-bezier(0.22, 1, 0.36, 1) after a 1400ms delay, and the copy follows over the same 900ms curve after a 1250ms delay, so copy lands 150ms before the claim finishes settling. The box backdrop transitions opacity over 250ms ease, background over 300ms ease, and backdrop-filter over 350ms ease. The box text colour transitions over 300ms ease.

## §5 Project orbit

The projects section heading reads "agentive by design." at section-claim size. Below it, a stage of height 100vh holds the orbit: 12 fictional project thumbnails placed on concentric elliptical tracks around a centre hub. The centre hub is a violet disc, maximum width 13.4vw, containing the link text "Your project" in ink at 18px; the hub background transitions over 300ms ease and its width over 450ms with cubic-bezier(0.22, 1, 0.36, 1) as scroll expands and collapses the orbit. The hub label fades and rises over 280ms ease with a 60ms delay; the hub wrapper fades over 450ms ease. Hovering the centre link produces no colour change, no underline, and no tooltip; that stillness is intentional and must be preserved. The same stillness applies to the header Contact link on hover.

The 12 fictional projects, in orbit order: Zenithline Telecom, Alder Motors, Tarnmoor Appliances, Bramble Housing, Granite Construction, Helios Tools, Ferric Steel, Linden Insurance, Cipher Systems, Pigment Chemicals, Spectrum Instruments, and Orbit Retail. Each thumbnail is a labelled placeholder box, 240px by 160px on desktop, with the project name beneath at 14px. Thumbnails are not links; there are no individual project pages.

Orbit motion is scroll-driven plus continuous rotation. The whole cases plane rotates on a 52500ms linear infinite animation, which is a 70 second base period multiplied by the 0.75 tempo factor. Individual tracks rotate at their own periods, all linear infinite: measured rendered periods are 9000ms, 10125ms, 10800ms, 13500ms, 16200ms, 18000ms, 20250ms, 27000ms, 32400ms, 40500ms, and 54000ms, with icon counter-rotation at matching periods in reverse so icons stay upright; coloured icon discs cross-fade fill over 300ms ease and the accent orb fill over 300ms ease. Scrolling through the section collapses the orbit toward the hub and then expands it again, and the violet disc changes colour and position with scroll progress; implement the collapse with a scroll-linked scale from 1 to 0.35 and back, scrubbed, with no easing of its own. Dragging the orbit does nothing: no rotation, no reordering. There are no previous or next controls; this is not a carousel.

A gallery state exists behind the orbit: when a project is focused, its frame transitions border-radius, box-shadow, and filter over 550ms with cubic-bezier(0.22, 1, 0.36, 1); frame overlays fade opacity over 800ms ease and grow width over 550ms with the same curve; the image inside scales over 550ms with the same curve; the shade layer fades over 550ms with the same curve; gallery arrows transition background and opacity over 300ms ease and transform over 550ms with the same curve; the gallery switcher transitions border-color over 300ms ease and opacity over 450ms ease; card overlays fade over 400ms ease. A list-view toggle button labelled "Switch to row view" exists in the markup; in the reference it sits covered and cannot be reached by pointer, so build the button, keep it keyboard-focusable, and wire it to a simple row layout, but do not make it a primary control. Film-style buttons, if shown in the focused state, transition background-color over 300ms ease with their container fading over 350ms ease; stripe arrows fade over 450ms ease, move top over 350ms with cubic-bezier(0.22, 1, 0.36, 1), and transition background over 300ms ease. An orbit film layer fades over 800ms ease, with its full-bleed state fading over 400ms ease.

## §6 Biography, clients, awards, quotation

The biography block is headed "Bio / My Story". Copy, invented and consistent: born in 1972 as, in his words, something with creative; then media designer, diploma graphic designer, freelancer, creative director; after 35 years, a restart with Perihelion Studio as visual strategist and creative visualizer. Biography key terms change colour to violet over 800ms with cubic-bezier(0.33, 1, 0.68, 1) as each term passes the viewport centre; a shortened 403ms variant of the same colour transition occurs when scrolling quickly, which falls out naturally if the transition is interrupted and restarted.

The client block states that, as creative director at the fictional agency Studio Fernweg, he shared responsibility for projects for these fictional clients: Alder Motors, Tarnmoor Appliances, Zenithline Telecom, Granite Construction, Bramble Housing, Helios Tools, Ferric Steel, Linden Insurance, Cipher Systems, Pigment Chemicals, and Spectrum Instruments, set as one flowing line separated by middle dots at 28px.

The awards block states that Studio Fernweg won the following fictional honours during that tenure: Brand Craft Award 2023 and 2025, National Design Prize Gold 2023 and 2024, Interface Honour 2023, Print Craft Award 2023, and Red Circle Award 2023 and 2024, including Best of the Best and, in 2025, the Red Circle Grand Prix. Award names are text only; no badge images.

The quotation block centres, at 40px: "Almost everything is possible now. It gets interesting at the moment of selection." attributed to Elias Brandt. A rotating dot beside the quotation runs a 2800ms infinite animation with cubic-bezier(0.62, 0.03, 0.36, 1), travelling a small circular path. A reference arrow near the block fades opacity over 300ms ease and moves transform over 300ms with cubic-bezier(0.22, 1, 0.36, 1).

## §7 Closing call to action, footer, legal page

The closing block asks "Fancy a project together?" at section-claim size, followed by the link text "Let us meet up!" which is a mailto link to hello@perihelion-studio.example with the subject "Chemistry meeting" prefilled, placed mid-sentence in the markup so the address never ends a sentence. The contact element is a sphere: a violet disc 180px in diameter whose background and colour transition over 300ms ease and whose scale transitions over 350ms with cubic-bezier(0.22, 1, 0.36, 1) on hover and focus-visible. Its label fades over 500ms ease. On hover and focus-visible, two rings orbit the sphere: an outer ring on a 5000ms linear infinite animation and an inner ring on a 7000ms linear infinite animation, counter-rotating. Note honestly in code comments that in the reference the hover ring produced no visible change during pointer testing, so the rings are a measured-but-unconfirmed state; keep them subtle. The closing block itself rises with opacity over 500ms ease.

The footer bar repeats the line "© Perihelion Studio 2026 — created with passion, experience and AI." at 13px, a link "Legal notice and privacy" to the legal page, and two icon links to https://social.example/perihelion-studio and https://photos.example/perihelion-studio. The footer fades in over 600ms ease; footer links change colour over 300ms ease; a footer tick mark fades over 400ms ease and its inner bar runs a 2600ms infinite animation with cubic-bezier(0.55, 0.06, 0.45, 0.94). A back-to-top control labelled "Back to top" jumps to the page top; in the reference one click travelled 4444px upward, so implement an instant jump or a fast scroll that lands exactly at scroll position 0.

The legal page is plain: one h1 "Legal notice", the operator line "Elias Brandt — Perihelion Studio", a fictional town name only with no street address and no postcode, the same mailto address placed mid-sentence, then a privacy heading with ten numbered sections stating, in invented copy, that the site sets no cookies, uses no analytics or tracking tools, has no contact form, is hosted by a fictional host, deletes server log files after 8 weeks, and that the notice applies from August 2026. No cookie dialog appears on either page at any point, matching the privacy statement. Page-to-page navigation uses a view transition: the incoming root blends in over 850ms with cubic-bezier(0.22, 1, 0.36, 1), fill both, while the outgoing root has no animation; the transition group duration is 850ms. Where view transitions are unsupported, navigation is instant with no fallback animation.

## §8A Motion Table

Source labels: CDP rendered means the value was captured from the running page; CSS measured means the value was read from the stylesheet; JS literal means the value was read from script code; live means the behaviour was observed by operating the page. Trust order where sources disagree: CDP rendered, then CSS measured, then JS literal, then live impression.

| # | Movement | Trigger | Element and property, from to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Header entrance | Page load | Navigation and wordmark, opacity 0 to 1, translateY(12px) to 0 | 1000ms, delay 150ms | ease | CDP rendered |
| 2 | Claim entrance | Page load | Claim and lockup, opacity 0 to 1, translateY(12px) to 0 | 1000ms, delay 300ms | ease | CDP rendered |
| 3 | Hero depth fade | Page load | Background depth layer and overlay, opacity 0 to 1 | 1200ms, delay 0ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered |
| 4 | Hero disc sweep | Page load, once | Violet disc along first arc, transform | 1800ms, delay 0ms | cubic-bezier(0.45, 0, 0.15, 1) | CDP rendered |
| 5 | Title dot toggle | Scroll state change | Title dot, opacity 1 to 0 and back | 100ms | linear | CDP rendered |
| 6 | Diagram cross-fade | Scroll | Diagram fills and strokes, colour to colour | 300ms small, 400ms rings | ease | CDP rendered |
| 7 | Manifesto line rise | 20 percent visible | Each line, translateY(48px) to 0 | 1050ms, delays 0, 60, 75, 120, 150, 180, 225, 240, 300, 375, 450ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered |
| 8 | Strike line draw | Line enters | Strike bar, scaleX(0) to scaleX(1) | 1000ms | cubic-bezier(0.65, 0, 0.35, 1) | CSS measured |
| 9 | Manifesto sub-lines | Line group enters | Rule lines and sub-line, opacity 0 to 1 | 800ms, delay 450ms | ease | CDP rendered |
| 10 | Text ring rotation | Continuous | Circular label ring, rotate 0 to 360deg | 26000ms infinite | linear | CDP rendered |
| 11 | Generic reveal | 20 percent visible, once | Paragraphs and titles, opacity 0 to 1, translateY(24px) to 0 | 900ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered |
| 12 | Underline sweep | Block enters | Accent underline, scaleX(0) to scaleX(1) | 1000ms, variant 1100ms | cubic-bezier(0.65, 0, 0.35, 1) | CDP rendered |
| 13 | Section ground change | Scroll between sections | Section background and text colour | 400ms each | ease | CDP rendered |
| 14 | In-section copy swap | State change inside section | Copy and claim, opacity and transform | 300ms | ease | CSS measured |
| 15 | Box build-in | Box enters | Panel frame keyframes | 1050ms, fill both | linear as rendered | CDP rendered |
| 16 | Box text arrival | After build-in | Copy then claim, opacity 0 to 1, translateY(24px) to 0 | 900ms, copy delay 1250ms, claim delay 1400ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered |
| 17 | Box backdrop | Hover or state change | Backdrop opacity 250ms, background 300ms, backdrop-filter 350ms | 250 to 350ms | ease | CDP rendered |
| 18 | Constellation fade | Section enters or leaves | Constellation layer, opacity | 450ms | ease | CDP rendered |
| 19 | Diagram dots | Scroll step | Dot background 300ms ease; width and height 300ms | 300ms | ease and cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 20 | Orbit plane rotation | Continuous | Cases plane, rotate 0 to 360deg | 52500ms infinite | linear | CDP rendered |
| 21 | Orbit track rotation | Continuous | Tracks at 9000, 10125, 10800, 13500, 16200, 18000, 20250, 27000, 32400, 40500, 54000ms; icons counter-rotate in reverse | As listed, infinite | linear | CDP rendered |
| 22 | Orbit collapse | Scroll through section | Orbit scale 1 to 0.35 and back, disc colour and position follow scroll | Scrubbed to scroll, no fixed duration | None, scroll-linked | live |
| 23 | Centre hub resize | Scroll | Hub width, background | Width 450ms, background 300ms | cubic-bezier(0.22, 1, 0.36, 1) and ease | CSS measured |
| 24 | Hub label | Hub state change | Label opacity and transform | 280ms, delay 60ms | ease | CSS measured |
| 25 | Gallery focus | Project focused | Frame radius, shadow, filter; image scale; shade opacity | 550ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 26 | Gallery overlay | Project focused | Overlay opacity 800ms ease, width 550ms | 550 to 800ms | ease and cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 27 | Biography key colour | Term crosses centre | Key term colour to violet | 800ms, interrupted variant 403ms | cubic-bezier(0.33, 1, 0.68, 1) | CDP rendered |
| 28 | Rotating dot | Continuous | Dot on circular path | 2800ms infinite | cubic-bezier(0.62, 0.03, 0.36, 1) | CSS measured |
| 29 | Footer tick run | Continuous | Tick inner bar | 2600ms infinite | cubic-bezier(0.55, 0.06, 0.45, 0.94) | CSS measured |
| 30 | Contact sphere | Hover, focus-visible | Sphere scale; background and colour 300ms ease; label opacity 500ms ease | Scale 350ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 31 | Sphere rings | Hover, focus-visible | Outer ring 5000ms, inner ring 7000ms, counter-rotating | 5000ms and 7000ms infinite | linear | CSS measured, not confirmed live |
| 32 | Footer arrival | Footer enters | Footer opacity 600ms ease; tick opacity 400ms ease; links colour 300ms ease | 300 to 600ms | ease | CDP rendered |
| 33 | Honours badge | Hero leaves viewport | Badge opacity and visibility | 350ms | ease | CSS measured |
| 34 | Page blend | Navigate to legal page | Incoming root blend, fill both | 850ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 35 | Scripted tweens | Scroll triggers | Script duration literals 120ms, 160ms, 170ms, 550ms, 850ms, 1050ms, 1600ms for small diagram and panel moves | As listed | Library default unless row above states a curve | JS literal |
| 36 | Custom cursor | Pointer move | Cursor opacity 350ms, arrow 250ms, dot 300ms, transform 400ms | 250 to 400ms | ease and cubic-bezier(0.22, 1, 0.36, 1) | CSS measured, not recorded live |
| 37 | List-view toggle | Click | Row layout switch | not recorded | not recorded | not recorded |
| 38 | Orbit drag | Pointer drag | No rotation, no reordering | not recorded | not recorded | live, no change |

Likely libraries: a scroll-trigger tween library plus a smooth-scroll library drive rows 4, 11, 15, 16, 22, and 35; GSAP with ScrollTrigger and Lenis match the measured behaviour, and the free alternative is the Web Animations API with IntersectionObserver for reveals plus native scroll-linked animation where supported, keeping every duration and curve above unchanged. All other rows are plain CSS transitions and keyframes and need no library.

Reduced-motion fallback: the stylesheet carries a dedicated reduced-motion branch with 48 declarations. Under prefers-reduced-motion: reduce, the orbit plane, tracks, text ring, rotating dot, footer tick, and sphere rings stop rotating; entrance fades and rises resolve instantly to their final state; the strike line and underlines render fully drawn; the scroll-linked orbit collapse is disabled so the orbit stays at scale 1; the view-transition blend is removed. Content order and layout do not change.

## Responsive

Breakpoints measured in the stylesheet: max-width 860px, max-width 720px, max-width 640px, min-width 641px, plus pointer coarse, hover none, and portrait orientation queries. At 390 by 844 mobile emulation the h1 renders at 48px, the page has no horizontal overflow with scroll width equal to the 390px viewport width, and the full page height is about 11985px. Implement: below 860px the two-column section grid stacks to one column and the side margin drops from 56px to 24px; below 720px the orbit stage height becomes 80vh, thumbnails shrink to 160px by 108px, and the hub maximum width rises to 34vw; below 640px the hero claim clamps to its 56px floor, manifesto lines to 32px, the text ring shrinks to 220px, and the contact sphere to 140px. On coarse pointers, hover-only states including the sphere rings and gallery arrows are replaced by always-visible labels, and tap targets are at least 44px. In portrait orientation the portrait placeholder anchors top instead of right so the claim keeps the lower third clear.

## What does not exist

No shop, cart, checkout, price, or currency figure. No telephone number and no tel link. No contact form, booking form, calendar, or account sign-in. No cookie dialog, analytics, or tracking script. No carousel controls on the home page, no accordion, and no tabs. No individual project pages; thumbnails are not links. No audio and no video element; all hero motion is SVG and CSS. No splash screen or preloader. No hover change on the Contact link or the centre orbit link. No drag behaviour on the orbit. No second language version.

## Build

Build two HTML files, one stylesheet, and one script. Structure the home page as header, main with hero, manifesto, bold, hybrid, orbit, biography, clients, awards, quotation, and closing sections in that order, then footer. Draw the hero diagram and orbit tracks as inline SVG so fills, strokes, and rotations use the measured transitions. Drive reveals with IntersectionObserver at threshold 0.2, once only, adding a state class that starts the 900ms reveal. Drive the orbit collapse and diagram state from scroll position, scrubbed, updating the coordinate readouts as text. Use the tween and smooth-scroll libraries named in the motion table, or the free alternative, without changing any measured value. Placeholder boxes carry visible labels and a 1px hairline border in #2B2B2B on dark ground and #EFEFEF on paper ground. Keep every invented name from this specification exactly as written.

## Verify

Check each item in a browser before calling the build done. One h1 only, spaced-letter name, with the three-word claim visually dominant. Header entrance lands at 1000ms after a 150ms delay; claim after a 300ms delay. Hero pixel change over 2 seconds stays near 2.51 percent, confined to ring, dot, and disc. Manifesto lines rise over 1050ms with the listed stagger delays. Text ring completes one revolution in 26 seconds. Orbit plane period is 52.5 seconds and track periods match the table. Scrolling collapses and re-expands the orbit; dragging it changes nothing; hovering Contact and the centre link changes nothing. Box copy arrives at a 1250ms delay and its claim at 1400ms. Biography key terms colour over 800ms. Sphere rings run at 5 seconds and 7 seconds on hover and focus. Footer tick runs at 2600ms. Legal page navigation blends over 850ms where supported. At 390px width there is no horizontal overflow and the h1 measures 48px. With reduced motion enabled, nothing rotates and every reveal resolves instantly. No price, phone number, form, cookie dialog, or real-world name appears anywhere.
