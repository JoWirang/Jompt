---
title: Glozzpop Studio — Design So Loud the Rivals Complain
sourceUrl: https://waxyweb.agency
siteType: Agency & Studio
author: agot
tags: design agency, playful branding, marquee rows, draggable slider, pastel colour
---

# Glozzpop Studio — Design So Loud the Rivals Complain

## Role
You are a front-end developer building a single-page site for Glozzpop Studio, a fictional design agency selling interface design, brand identity, no-code builds and front-end development to startups. Every company, client, person, testimonial and figure on the page is invented. Portraits, project screenshots and mascot artwork are labelled placeholder boxes with exact pixel sizes; never hotlink media and never reproduce a real face.

## Goal
Produce one exuberant scrolling page, roughly 7653px tall at a 1920px by 1000px viewport, on a black body ground where each chapter is a huge rounded pastel card stacked with small gaps. A numbered loading dial counts to one hundred before the page reveals itself. The hero shouts an oversized headline over a masked pastel backdrop with a draggable strip of project cards and a floating contact pill. Then come a client name marquee in coloured chips, an about paragraph, four expanding service rows, a second draggable project strip, a scattered testimonial card field that reshuffles itself, a giant success headline with a reactive face illustration, social link rows with rolling tyre graphics, and a contact footer with copy-to-clipboard rows. The tone is playful, sugary and confident, with motion everywhere but always in short, springy bursts.

## Rules
- Use only the hex values, pixel sizes and millisecond timings written here.
- No real agency, client, person or place name appears anywhere; Glozzpop Studio and every name below are invented.
- Media are labelled placeholder boxes with exact pixel size and a centred caption; faces are simple invented illustrations, never photographs of people.
- Amounts are written in words with no currency symbol and no currency code; in practice the page shows no prices at all.
- Email addresses use the reserved example domain and never end a sentence, for example write to hello@glozzpop.example for a first call.
- No telephone numbers anywhere; the chat row copies a placeholder handle, not a number.
- Motion follows section 8A exactly, including the rendered marquee periods and the glitch steps.
- Respect prefers-reduced-motion on every row fallback in section 8A; the source stylesheet carries no reduced-motion blocks, so the fallbacks here are the build requirement, not an optional extra.
- The loading dial is decorative theatre: it must never block content for longer than its stated sequence, and it is skipped entirely under reduced motion.

# Replica Specification

## §1 Palette and type
- Body ground: #000000, with the scrollbar hidden. Chapter cards sit on this black with 32px radius and 16px to 32px gaps.
- Bubblegum pink: #FFADE4, the dominant chapter wash. Lemon yellow: #FFF570, the second wash and the active loader numeral ground. Peach orange: #FFA970. Magenta accent: #D747A7, used for the active loader numeral and the spinning button halo.
- Supporting chip colours, cycled in order: #FFA970, #B4E4DB mint, #AB6349 cocoa, #FFF570, #0088CC blue, #FFADE4, #A3DAF5 sky. Green disc behind the reactive face: #25A750. Signal red for the small round close button: #E85935. Pale grey loader disc: #F0F0F0 with numerals in rgba black at 8 percent.
- Typeface: a neutral grotesque in the Helvetica Neue manner for almost everything, weight 300 for the hero and 500 for headings and buttons; a light editorial serif in the Editorial New manner for single accent words inside headlines. Letter spacing is tight throughout, roughly minus 4 percent of size.
- Hero headline: 160px at full width, rendered 159.36px at a 1920px viewport because the layout scales in viewport units above 1920px; weight 300, line height 80 percent, letter spacing -9.6px, colour #000000. One accent word is set in the editorial serif italic.
- Service headline: 96px, weight 500, line height 96px. Success headline: 96px, weight 500, line height 76.8px. Footer contact headline: 159.36px rendered, weight 500, line height 100 percent.
- Body and card text: 24px, weight 500, line height 100 percent, letter spacing -0.96px; secondary text in rgba black at 64 percent. Button label: 24px, weight 500, letter spacing -0.96px.
- Contact pill: height 48px, label padding 12px by 16px, radius 200px, white ground, with a separate 48px circular arrow disc 2px to its right. The floating hero pill is larger: height 96px, label 48px with padding 0 32px, black ground, white text, beside a 96px circular face placeholder, the whole assembly rotated -15 degrees.

## §2 Loading dial
- A fixed white overlay, 100vh, z-index above everything, padding 32px, holds one sentence at 24px, maximum width 370px, in invented copy: Hold on a moment while the studio puts its party clothes on. To the right, an enormous dial 4876px in diameter is centred off-canvas so only its left edge crosses the viewport as a vertical column of numbered discs.
- The dial carries one hundred discs, each 140px square, radius 50 percent, ground #F0F0F0, numeral 80px weight 500 in rgba black at 8 percent, placed every 3.6 degrees around the circle. The active disc is lemon #FFF570 with a magenta #D747A7 numeral.
- On window load the dial rotates to a randomly chosen stop from the set 68.4, 129.6, 180 and 291.6 degrees over 2500 ms with power4.inOut easing, lighting each numeral as it passes the reading position with a 100 ms colour swap. After a 500 ms pause it rotates on to -356.4 degrees over another 2500 ms, then the overlay collapses its height and padding to zero over 1500 ms with the same easing and is removed from interaction.
- Total theatre time is about 7000 ms. Content beneath is already rendered; the overlay is a curtain, not a gate on data.

## §3 Navigation
- A slim bar sits above the hero card: wordmark Glozzpop at left, then links About, Service, Work and a More item that opens a dropdown listing Testimonial, Client and Footer, each row with a small image placeholder. At right, a contact pill labelled Free Consultation with its arrow disc.
- The dropdown toggles on click: the list transitions over 200 ms, and the toggle icon swaps between a plus-style glyph and a close glyph. Only one dropdown exists; do not build a mega menu.
- The contact pill halo: behind label and arrow sits a pseudo-element 4px larger than each piece, radius 200px, solid black at rest. On hover it becomes a conic gradient from the current angle, magenta #D747A7 at 0 percent, black at 50 percent, magenta at 100 percent, and the angle spins a full turn over 2000 ms linear, infinite, for as long as the hover lasts.

## §4 Hero card
- The hero is a rounded card, radius 32px, margin top 82px, its backdrop a pastel illustration placeholder masked to the card shape, with a subtle glitch treatment on the backdrop layer described in section 8A. Inside, padding 32px.
- Top right of the card, a paragraph column 50 percent wide, pushed right with 16px left padding, 24px text in rgba black at 64 percent, margin bottom 160px, in invented copy: We raise brands with bold design, sharp strategy and results you can point at, turning rough ideas into finished, shining things.
- Below it the headline at 160px over two lines, invented copy: Design so good, your rivals will grumble. The word good is set in the editorial serif. A contact pill labelled Let us talk sits near the headline.
- The lower half of the card is a draggable strip of project cards. Each card is a rounded rectangle with a screenshot placeholder and a small caption chip; the strip is duplicated so it can loop, auto-slides left over 70000 ms linear infinite, and can be grabbed and thrown horizontally with inertia, wrapping around at half its scroll width. Card links transition over 200 ms, and hovering a card image plays the scale-up wobble in section 8A.
- Centred over the strip floats the big black contact pill assembly, rotated -15 degrees, gently bobbing on the floating loop in section 8A; hovering pauses the bob, and its face placeholder swaps expression on hover, press and release.

## §5 Client marquee and about
- A chapter card holds the label Client and a marquee of client name chips: pill-shaped labels, each a different colour from the chip cycle in section 1, names in invented form such as Northbeam Toys, Paperplane Bank, Cactus Club, Moonmilk, Fernway, Boldbeans, Tiny Giant, Hotel Marmalade, Prose and Co, and Kite and Anchor. The row is duplicated three times and slides left over 40000 ms linear infinite, translating from 0 to -100 percent of one copy width.
- The about chapter pairs a small triple-slash mark with a paragraph at 32px in invented copy: At Glozzpop, ideas arrive with the morning coffee and stay for the office cat; we are interface obsessives who polish one pixel at a time. A Free Consultation pill sits beneath. A small badge graphic beside the paragraph shakes sideways every 4000 ms: six hops of 100 ms each, x offsets 20, -20, 20, -20, 20, 0 pixels.

## §6 Services
- The services chapter is headed The Magic We Deliver. Four rows follow, each a full-width band with a 96px title, a paragraph and an arrow disc: Interface Design; Brand Identity; No-Code Builds; Front-End Craft. One-line invented descriptions sit under each title, for example Creating friendly interfaces that lift brands and delight the people using them.
- On viewports wider than 1281px each row starts compressed, its paragraph hidden by clipping the row width to the title width; hovering the row expands it to full width over 200 ms while the paragraph slides from x 32px to x 0 over 200 ms, and leaving reverses both. The row wrapper itself carries a 300 ms ease-out transform transition and the arrow a 200 ms transition.
- At or below 1281px the hover trick is disabled; instead each paragraph and image is revealed by a scroll trigger starting when the row top reaches 30 percent of the viewport height, scrubbed with a smoothing factor of 1.

## §7 Projects, testimonials and the success face
- The project chapter repeats the draggable strip pattern with a second set of cards and a note in invented copy: Do not worry, we never share client work in public without permission. A floating contact pill overlaps the strip top edge. Cards carry a hover chip reading View the case study, repeated on every card.
- The testimonial chapter is a scattered field of five tilted review cards, each with a quote, an invented name, a role and a portrait placeholder. Every 3500 ms one card at random is chosen: it flies to x 100px, y 500px, opacity 0, rotated 45 degrees past its resting angle over 400 ms; swings to x -100px, y 500px, rotated 45 degrees the other way over 1000 ms while its text, name, role and portrait swap to a new invented review; then settles back to x 0, y 0, opacity 1 and its resting angle over 500 ms. The section itself fades to opacity 1 when its trigger enters.
- The success chapter centres a 96px headline over two lines, invented copy: Let us craft your success, with a supporting line Mesmerise your audience; grow your business; we make it happen, and a peach #FFA970 contact pill. To the left, a green #25A750 disc holds a face placeholder; three curved line graphics beside it morph with elastic easing on hover and press, and the face expression swaps between three states, as detailed in section 8A. The centre panel behind the headline is peach with radius 400px, a giant pill.

## §8 Social rows, contact footer and copy toast
- A link chapter stacks social rows — Behance-style portfolio, image board, photo feed, professional network and inspiration gallery in invented labels — each row a large word with a rolling row of tyre graphics sliding left over 20000 ms linear infinite behind or beside it. The thinking chapter above it uses the same 20000 ms slide for a strip of grouped portrait placeholders.
- The footer is a pink #FFADE4 outer card containing a lemon #FFF570 inner card. Inside: quick links Index, Works, Testimonial, Service, Client; company links Pitch Deck, Career, Privacy Policy, Terms; and two giant copy rows at 159.36px labelled Email and Chat. The email row shows hello@glozzpop.example inside a sentence; clicking either row copies its value and raises a toast.
- The toast is fixed, centred horizontally, bottom -100 percent at rest, padding 16px, radius 10px, backdrop blur 80px, ground rgba white at 23.4 percent, shadow 0 4px 15px rgba black at 64 percent, text Copied to clipboard. On copy it moves to bottom 16px over a 200 ms transition, stays 2000 ms, then returns.
- A bottom contact bar, height 167px, gradient from #FFADE4 at 78 percent to transparent, holds one more floating pill at the left. The footer marquee of the copyright line slides over 40000 ms linear infinite. The copyright line itself is invented: 2025 Glozzpop Studio, all rights reserved, repeated as marquee copies.

## §8A Motion Table
Source labels: CDP rendered means the event was recorded from the live page in a headless browser at 1920 by 1000 with staged scrolling and pointer movement; CSS measured means the value was read from the served stylesheet; JS literal means the value was read from the served script. Rendered values win over declared ones where they differ. Artefacts excluded from the genuine count: none of the recorded events were consent, spinner or skeleton artefacts; the loading dial is genuine page theatre and is specified in row 2 from JS literals because its rotation is script-driven and produced no CSS animation events. Genuine rendered events recorded: 23. Every row states trigger, element and property, from and to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library plus a free alternative, and the reduced-motion fallback.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---------|--------------------|-----------|----------------------------|--------|------------------|------------------------------|----------------|--------|
| 1 | Page scroll, wheel | Whole page scroll position | Native jump → smoothed glide, lerp 0.1, smooth wheel on, smooth touch off, vertical | Continuous; each frame closes 10 percent of the remaining distance | Exponential approach, no named easing | Replaces native wheel scrolling; touch scrolling stays native | Lenis smooth-scroll library; free alternative is native scrolling with scroll-behavior smooth for anchors only | Disable smoothing entirely | JS literal |
| 2 | Window load | Loading dial rotation, then overlay height and padding | 0 degrees → random stop from 68.4, 129.6, 180, 291.6 degrees; pause; → -356.4 degrees; overlay height and padding → 0 | 2500 ms, then 500 ms pause, then 2500 ms, then 1500 ms collapse; numeral colour swaps 100 ms each as they pass | power4.inOut for rotation and collapse; default ease for numeral swaps | Overlay is fixed; page beneath is already laid out | GSAP; free alternative is the Web Animations API with cubic-bezier(0.77, 0, 0.175, 1) approximating power4.inOut | Skip the overlay; show content immediately | JS literal |
| 3 | Always, from first paint | Client chip marquee and footer copyright marquee, transform translateX | 0 percent → -100 percent of one copy, looped | 40000 ms, delay 0 ms, infinite | linear | None; runs regardless of scroll position | Plain CSS keyframes; free alternative is the same | Static row, no slide | CDP rendered, 4 events at 40000 ms linear, matching CSS measured |
| 4 | Always | Hero and project card strips, transform translateX | 0 percent → -100 percent of one copy, looped | 70000 ms, delay 0 ms, infinite | linear | None; the strip is also draggable, see row 5 | Plain CSS keyframes; free alternative is the same | Static strip, still draggable | CDP rendered, 4 events at 70000 ms linear |
| 5 | Pointer drag on a card strip | Strip x position with inertia | Grab point → thrown position, bounded between negative half scroll width and 0, wrapping by half width at either end | Follows the pointer; inertia decay is library default and was not measured | Inertia, no named easing | Horizontal only; page scroll unaffected | GSAP Draggable with InertiaPlugin; free alternative is native overflow-x scrolling with scroll-snap | Native scrolling, no inertia | JS literal; the accompanying 200 ms ease transform transition on the strip was CDP rendered twice |
| 6 | Always | Portrait group strip and tyre rows, transform translateX | 0 percent → -100 percent, looped | 20000 ms, delay 0 ms, infinite | linear | None | Plain CSS keyframes; free alternative is the same | Static | CDP rendered, 2 events on the group and 2 on the tyres, 20000 ms linear |
| 7 | Always; pauses on hover | Floating contact pill assembly, transform | translate(-50 percent, -50 percent) rotate 0 degrees → offset 12px right and 18px up rotate 4 degrees at 25 percent → 12px down at 50 percent → 12px left and 18px up rotate -4 degrees at 75 percent → start | 5000 ms, delay 0 ms, infinite | Declared ease-in-out in CSS; rendered easing reported as linear, so build ease-in-out and note the discrepancy | None; the pill is centred over its strip | Plain CSS keyframes; free alternative is the same | Static pill at rest rotation -15 degrees | CDP rendered, 2 events at 5000 ms; CSS measured keyframes |
| 8 | Always | Hero backdrop glitch layer, transform and clip slices | Rest → stepped slice offsets, looped | 2000 ms, delay 0 ms, infinite; two step counts observed, 31 steps and 9 steps, jump-start | steps(31, jump-start) and steps(9, jump-start) | None | PowerGlitch library with shake velocity 4, amplitude 0.4 on both axes; free alternative is a hand-written stepped keyframe set | No glitch; static backdrop | CDP rendered, 7 Web Animations at 2000 ms; JS literal for parameters |
| 9 | Pointer hovers a contact pill | Halo pseudo-elements behind label and arrow, conic gradient angle | Solid black → conic gradient magenta #D747A7, black, magenta, angle spinning 0 to 360 degrees | 2000 ms per revolution, delay 0 ms, infinite while hovered | linear | None | Plain CSS with a registered custom property for the angle; free alternative is a rotating oversized gradient disc clipped by the pill | Static magenta halo, no spin | CSS measured; not triggered during capture, so declared, not rendered |
| 10 | Pointer hovers a project card image | Card image scale and rotation | Scale 0.4 rotate 0 degrees → scale 0.6 rotate 15 degrees at 25 percent → scale 0.8 rotate -15 degrees at 50 percent → scale 1 rotate 0 degrees | 400 ms, delay 0 ms, plays once per hover entry | ease-in-out | None | Plain CSS keyframes; free alternative is the same | No wobble | CSS measured |
| 11 | Every 4000 ms | About badge graphic, x offset | 0 → 20 → -20 → 20 → -20 → 20 → 0 pixels, six hops | 100 ms per hop, 600 ms total, delay 0 ms, stagger 0 ms | Default GSAP ease, power1.out | None | GSAP timeline; free alternative is a CSS keyframe shake on a 4000 ms interval via script | No shake | JS literal |
| 12 | Every 3500 ms, after the testimonial trigger | One random review card, x, y, opacity, rotation | Resting angle → x 100px, y 500px, opacity 0, angle plus 45 degrees; → x -100px, y 500px, angle minus 45 degrees with content swap; → x 0, y 0, opacity 1, resting angle | 400 ms, then 1000 ms, then 500 ms; delay 0 ms; one card at a time, never the same card twice in a row | Default GSAP ease, power1.out | Starts when the testimonial section trigger enters; section opacity goes to 1 at the same moment | GSAP plus ScrollTrigger; free alternative is the Web Animations API with an IntersectionObserver | Cards swap content in place with a 0 ms cut, no flight | JS literal |
| 13 | Pointer enters, leaves, presses the success face panel | Three curved line paths, path data; face expression | Resting curves → stretched curves reaching 45px and 370px anchor points on hover, back on leave; face swaps expression on hover, press and release | 1500 ms per morph, delay 0 ms, all three paths together | elastic.out(1, 0.3) | None | GSAP attribute tween; free alternative is CSS transition on path data in supporting browsers, or a spring in script | Instant swap of curves and face | JS literal |
| 14 | Pointer hovers a service row, width above 1281px | Row width and paragraph x offset | Clipped width, paragraph x 32px → full width, paragraph x 0; reverse on leave | 200 ms each, delay 0 ms, both together | Default GSAP ease, power1.out; the row wrapper also has a 300 ms ease-out transform transition in CSS | None | GSAP; free alternative is a CSS width transition with the same 200 ms timing | Paragraph always visible, rows full width | JS literal and CSS measured |
| 15 | Service row top reaches 30 percent of viewport height, width at or below 1281px | Service paragraph and image display | Hidden → shown, scrubbed to scroll | Scrub smoothing factor 1; no fixed duration | Linear against scroll | ScrollTrigger start top 30 percent, scrub 1 | GSAP ScrollTrigger; free alternative is IntersectionObserver toggling a class | Shown immediately | JS literal |
| 16 | Click on the More nav item | Dropdown list and toggle icon | Closed → open with close icon; click again to close | 200 ms, delay 0 ms | ease, the CSS default | None | Plain CSS transition plus class toggle; free alternative is the same | Instant toggle | CSS measured and JS literal |
| 17 | Click an Email or Chat copy row | Toast bottom position | Bottom -100 percent → bottom 16px, hold, → bottom -100 percent | 200 ms in, 2000 ms hold, 200 ms out | ease, the CSS default | Toast is fixed; page scroll unaffected | Plain CSS transition plus clipboard script; free alternative is the same | Toast appears and disappears instantly | CSS measured and JS literal |
| 18 | Pointer hovers or presses the floating pill face | Face placeholder expression and pill artwork | Normal → hover artwork on enter, pressed artwork on click, normal on leave | 0 ms swap, delay 0 ms | none | None | Vanilla script swapping image sources; free alternative is CSS background swapping | Keep the normal expression | JS literal |

Notes on honesty: the shake keyframes for the email row exist in the stylesheet but are commented out, so they are not specified as live motion. Several hover effects, rows 9 and 10, are declared in CSS but were not triggered during the rendered capture; they are labelled declared rather than rendered. The floating pill easing discrepancy in row 7 is recorded as captured.

## Responsive
- The layout scales in viewport-width units above 1920px, so at exactly 1920px the hero headline renders at 159.36px rather than the nominal 160px; reproduce with a fluid root size or clamp values that land on the same rendered sizes.
- Breakpoints in the reference stylesheet cluster at max-width 1472px, 1440px, 1080px, 1024px, 900px, 853px, 600px, 452px and 360px, with several height-based queries; the behaviourally important thresholds are 1281px for the service hover trick and 767px for tyre sizing.
- At 390px by 844px the hero headline renders at 64px with line height 80 percent and letter spacing -3.2px, height about 219px; the page is about 8410px tall with no horizontal overflow. The right-hand hero paragraph becomes full width, maximum 270px, text 16px, margin bottom 188px.
- Hero card padding drops to 16px and its top margin to 74px; the floating pill shrinks to height 80px, label 24px, face disc 64px, and sits below the strip instead of centred on it.
- The loading dial discs shrink to 120px with 64px numerals, the sentence centres at 16px near the top, and the dial column centres horizontally.
- Service rows stack with paragraph and image always visible, revealed by the scrub trigger in row 15; service titles step down from 96px.
- The footer contact headlines step down from 159.36px, the bottom contact bar becomes 96px tall with 16px side padding, and the floating pill stretches to full width minus 32px.
- Navigation collapses to wordmark, a round menu button with rgba black at 4 percent ground, and the contact pill inside the opened panel.

## What does not exist
- No pricing, packages table or currency figure anywhere; the only conversion element is the Free Consultation pill.
- No blog, case-study detail pages or article list; project cards are placeholders with a hover chip and no destination content.
- No contact form; contact happens through copy-to-clipboard rows and the pill links only.
- No cookie banner, consent dialog, chat widget or newsletter popup in the captured page; do not add one.
- No dark-mode toggle; the black ground with pastel cards is the only theme.
- No search, language switcher or account area.
- No video element anywhere on the page; all motion is CSS, script-driven transforms or the glitch layer.
- No real client logos; client names are text chips, and every portrait is a placeholder.

## Build
- Single static page: semantic HTML, one stylesheet, one script. Libraries in the reference build are GSAP with ScrollTrigger, Draggable and InertiaPlugin, Lenis for smooth scrolling, and PowerGlitch for the backdrop; each row of section 8A names a free alternative, and a vanilla build is acceptable if timings match.
- Duplicate marquee and strip content in markup or by script so the -100 percent loop is seamless; mark duplicates aria-hidden.
- Build the loading dial by script: one hundred stripe elements rotated in 3.6 degree steps, each holding a numbered disc, inside the 4876px circle.
- Keep the chip colour cycle as a repeating nth-child sequence of the seven colours in section 1.
- Placeholder boxes carry a 1px dashed outline in #AB6349, a centred caption naming the missing medium and its pixel size, and the exact dimensions stated in each section.
- Guard the service hover behaviour behind the 1281px width check and the scrub reveal behind its complement, exactly as specified.
- Hide the body scrollbar while keeping scroll fully functional by wheel, touch and keyboard.

## Verify
- Load the page: the dial counts through lit numerals, pauses, completes its turn and collapses in about 7000 ms total, revealing the hero card; with reduced motion the hero is simply there.
- Watch the marquees: client chips and copyright line complete a loop in 40000 ms, card strips in 70000 ms, portrait and tyre rows in 20000 ms, all linear with no visible seam.
- Drag a card strip and throw it: it glides with inertia and wraps seamlessly at both ends.
- Hover a contact pill: the magenta halo spins one revolution per 2000 ms; hover a card image: the 400 ms scale wobble plays once.
- Wait beside the testimonials: every 3500 ms one card flies out, swaps its review and settles back, never the same card twice in a row.
- Hover and press the success face: curves morph over 1500 ms with elastic overshoot and the expression changes.
- Click the Email row: the toast rises to bottom 16px, holds 2000 ms and retreats, and the clipboard holds the example address.
- Resize to 390 by 844: hero headline 64px, no horizontal overflow, service paragraphs visible, floating pill full width in the footer.
- Enable prefers-reduced-motion: no dial, no marquees, no glitch, no smooth scrolling, content fully readable.
- Search the finished file for any real agency, client or person name, any currency symbol, any telephone pattern and any email address outside the reserved example domain; all four searches must return nothing.
