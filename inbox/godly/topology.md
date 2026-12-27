---
title: Sablepoint Edge Capital
sourceUrl: https://www.topology.vc
siteType: Finance
author: agot
tags: venture-capital, dark-editorial, webgl-canvas, gsap-scroll, monospace-labels
---

# Sablepoint Edge Capital

## Role

You are a senior front-end engineer building a single-page marketing site for a fictional early-stage venture firm. You write semantic HTML, one stylesheet, and one script module. You reproduce the layout, palette, type scale, section order, and motion timings in this specification exactly, with every brand name, person, company, quotation, and paragraph replaced by the fictional copy supplied here.

## Goal

Build the complete homepage for Sablepoint Edge Capital: a fixed header over a dark charcoal field, a 180px hero headline beside a live canvas visual, an origin statement, a numbered two-block introduction, three principle blocks with attributed quotations, a three-person team list with a supporter strip, an eight-card investment grid, a four-row public-goods index, and a footer. The page reads as one continuous dark editorial column with bone-white text, hairline borders, uppercase monospace labels, and arrow glyphs that loop vertically every 2000ms.

## Rules

- Use only the fictional names, people, companies, and copy in this specification. Invent no additional brand names, logos, people, or external links.
- Render every photograph, portrait, logo, map, and canvas scene as a labelled placeholder box with its pixel size printed inside the box, except the hero canvas, which is a real animated canvas element with a labelled fallback.
- Use no currency symbols and no currency codes anywhere. Write any amount in words.
- Use no telephone numbers. The only contact address is hello@sablepoint.example, always placed mid-sentence and never at the end of a sentence.
- Keep every duration, delay, stagger, easing, hex value, and pixel size at the exact values stated. Do not round 300ms transitions to a generic value and do not substitute a default easing for a stated cubic-bezier curve.
- Honour prefers-reduced-motion: reduce by removing the transitions and loops listed in the motion table and showing final states immediately.
- Keep the page usable with JavaScript disabled: all copy, cards, and rows remain visible in final position, and only the canvas, reveal offsets, and looping arrows depend on script.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet custom properties and rendered body colours:

- Page background, dark charcoal: #151515. The body background renders as rgb(21, 21, 21) at a 1920px by 1000px viewport.
- Bone text and border corner colour: #E4E2D8.
- Pure black, used for the scrollbar thumb and the deepest panels: #000000.
- Pure white, used for the hero arrow stroke and highest-contrast marks: #FFFFFF.
- Secondary light grey for card fills on hover: #DBDBDB.
- Mid grey for muted labels and inactive rows: #9B9B9B.
- Blue grey for secondary diagrams and quiet captions: #A7B4BA.
- Hairline border edge: rgba(224, 232, 236, 0.3), equivalent to the eight-digit hex #E0E8EC4D used across 40 declarations.
- Faint bone wash for panel separators: #E4E2D808 at 3 percent opacity, and #E4E2D84D at 30 percent opacity for stronger dividers.
- Near-black panel variant: #020202. Mid-dark grey for disabled text: #424242.

No accent hue exists. Every interactive state is expressed by moving between #151515, #E4E2D8, #DBDBDB, #9B9B9B, and #FFFFFF. Do not add a brand colour, a gradient hero, or coloured buttons.

Type families, in load order:

- Display grotesque for the hero and section headlines: a light-weight grotesque in the style of a neo-grotesque, loaded at weight 300 and weight 400, with system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, and sans-serif as fallbacks. Name the stack in code as Display Grotesque, system-ui, sans-serif.
- Secondary grotesque for principle headlines and card titles: a light grotesque at weight 300, named in code as Secondary Grotesque, system-ui, sans-serif.
- Monospace for navigation, labels, numbers, buttons, and body-adjacent metadata: a mono face at weight 400, named in code as Label Mono, ui-monospace, monospace. The rendered body font-family begins with the monospace stack, so labels and metadata inherit mono unless a headline class overrides them.

Type scale, measured utility sizes converted at 16px per rem: 11px, 12px, 14px, 16px, 18px, 19px, 20px, 22px, 24px, 28px, 30px, 32px, 40px, 46px, 48px, 50px, 54px, 60px, 72px, 100px, 120px, 160px, and 180px. The hero headline is 180px at desktop width, rendered and confirmed at a 1920px viewport. Section headlines sit at 100px to 120px. Principle headlines sit at 60px to 72px. Body paragraphs sit at 18px to 20px with a line-height of 1.45. Monospace labels sit at 12px to 14px, uppercase, with letter-spacing of 0.08em. Number markers such as 01. sit at 14px mono in #9B9B9B.

Layout constants: the fluid container is width 100 percent with 16px left and right padding on small screens, widening its side padding at each breakpoint listed in the Responsive section. The rendered desktop page height is 12430px at 1920px by 1000px, which tells you the page is a long single column, not a set of full-screen panels. Buttons carry 24px vertical and 32px horizontal padding. Portfolio cards use an aspect ratio of 4 to 3. Team members carry a 160px bottom margin between entries on desktop. The hero arrow glyph is 32px wide and 48px tall, with a 24px left margin; the reversed arrow in the about block carries a 32px left margin.

## §2 Header and navigation

The header is fixed to the top of the viewport, full width, transparent over the #151515 field, with 16px side padding matching the container. On the left sits the wordmark placeholder: a labelled box 180px by 40px reading LOGO PLACEHOLDER 180 BY 40, with an animated variant note beneath it in 11px mono reading ANIMATED MARK and a static variant note reading STATIC MARK. The animated mark is an inline SVG whose strokes draw in on load over 1500ms; the static mark is the same geometry with no draw animation, swapped in when reduced motion is requested.

On the right, the desktop navigation is a horizontal list in 14px uppercase Label Mono, bone #E4E2D8, with 32px gaps between items. The seven items, in order, are ABOUT, PRINCIPLES, TEAM, PORTFOLIO, PUBLIC GOODS, RESEARCH, and CAREERS. Each link is an anchor to its section on the same page, except RESEARCH and CAREERS, which point to placeholder routes written as /research.example and /careers.example inside the href attribute value only, never as visible text. Link colour transitions over 300ms with ease-out on hover and on focus-visible, moving from #E4E2D8 to #FFFFFF. A 1px underline bar in #E4E2D8 scales from scaleX(0) to scaleX(1) with transform-origin at the left edge over 300ms with cubic-bezier(0.65, 0, 0.35, 1) on hover.

Below 768px the navigation list is hidden and a menu toggle appears at the top right: two horizontal spans, each 28px wide and 2px tall, stacked with a 6px gap, in #E4E2D8. The spans transition transform over 300ms with ease-out; in the open state the first span rotates 45deg and translates down 4px, the second rotates negative 45deg and translates up 4px, forming a cross. The opened mobile menu is a full-viewport #151515 panel with the seven links stacked at 40px Display Grotesque, 24px apart, starting 120px from the top.

## §3 Hero

The hero occupies the first viewport height, minimum 1000px at desktop, on #151515. The headline is set in Display Grotesque weight 300 at 180px, line-height 0.95, colour #E4E2D8, left aligned, in two lines: Meet us, then at the edge. followed by the looping arrow glyph inline after the final word. The arrow is an inline SVG 32px by 48px, stroke #FFFFFF, margin-left 24px, running the arrow-loop keyframes: at 0 percent translateY(-65 percent) and opacity 0, at 50 percent translateY(0) and opacity 1, at 100 percent translateY(65 percent) and opacity 0, duration 2000ms, linear easing as rendered, infinite iterations. The stylesheet declares the animation as 2s infinite with no easing keyword, and the rendered easing is linear; record that difference and build the linear version.

Behind and to the right of the headline sits the canvas visual: a real canvas element, 960px by 720px at desktop, absolutely positioned at the right edge, rendering a slowly deforming wireframe point field in #A7B4BA lines at 30 percent opacity over #151515. The canvas is decorative, aria-hidden true, and its fallback is a labelled box reading CANVAS PLACEHOLDER 960 BY 720. One canvas element exists on the page and zero video elements exist; do not add a video hero. The fluid-simulation character of the visual means points drift toward the pointer within a 240px radius and settle back over 1500ms; implement this with a plain two-dimensional canvas and requestAnimationFrame, capped at 60 frames per second, paused when the hero leaves the viewport.

Beneath the headline, a mono label row reads EARLY-STAGE EMERGING TECHNOLOGY VENTURE FIRM in 14px uppercase #9B9B9B, followed by the sentence: We are an early-stage emerging technology venture firm. set at 24px in #E4E2D8 with a maximum width of 640px. A scroll cue at the bottom left pairs the word SCROLL in 12px mono with the reversed arrow glyph, 32px by 48px, stroke #E4E2D8, margin-left 32px, running arrow-loop-reversed: 0 percent translateY(65 percent) opacity 0, 50 percent translateY(0) opacity 1, 100 percent translateY(-65 percent) opacity 0, 2000ms, linear, infinite.

Hero entrance: the headline lines rise from translateY(48px) and opacity 0 to translateY(0) and opacity 1 over 1500ms with the custom ease described in the motion table, staggered by 75ms per line. The label row and sentence fade from opacity 0 to opacity 1 over 1000ms, delayed 450ms. These entrance values come from script literals, because the animation library drives them through requestAnimationFrame rather than the browser animation timeline.

## §4 Origin statement and numbered introduction

Directly under the hero, a two-column block on #151515 with a 1px top border in rgba(224, 232, 236, 0.3). The left column, 320px wide, holds the mono label WHERE OUR NAME COMES FROM at 14px uppercase #9B9B9B. The right column, maximum width 880px, holds two paragraphs at 28px Display Grotesque weight 300, line-height 1.35, colour #E4E2D8:

Paragraph one: Inspired by dimension reduction, a mathematical and machine-learning technique that simplifies complex, high-dimensional data while preserving its essential features and core qualities.

Paragraph two: We see our work the same way: distilling intricate webs of information into the few insights that drive high-conviction investments and long-term partnerships.

Below that, two numbered blocks side by side, each with a mono number marker and a headline. Block one: marker 01. in #9B9B9B, headline What we do at 60px, body at 20px reading: We partner with brilliant technologists who hold unreasonable ambition. We dream big and are devoted to advancing the intersection of technology and humanity. We are currently focused on artificial intelligence, robotics, autonomous discovery, and neurotechnology. Block two: marker 02., headline How we do it at 60px, body reading: We are extremely selective in who we partner with. Straight up, we have a network we are phenomenally proud of, are fun to work with, deeply technical, and run through walls to help our founders win.

Each numbered block carries a split-border decoration: two 1px lines, one at the top edge and one at the bottom edge, in rgba(224, 232, 236, 0.3), whose opacity transitions over 300ms with ease-in-out when the block enters the viewport, from opacity 0 to opacity 1. An arrow glyph at the right of each block starts at opacity 0 and translateX(-8px), and moves to opacity 1 and translateX(0) over 300ms with ease for both properties when the block is hovered or focused.

## §5 Principles

The principles section opens with the headline Principles at 120px Display Grotesque, then three principle blocks stacked vertically, each separated by a 1px border in rgba(224, 232, 236, 0.3) and 96px of vertical padding. Each block contains a headline at 72px Secondary Grotesque weight 300, a supporting sentence at 24px, a quotation at 32px italic-free Display Grotesque in #DBDBDB, and an attribution in 14px uppercase mono #9B9B9B.

Block one: headline Execute with Vision. Supporting sentence: The greatest impact emerges when wild imagination meets calculated execution. Quotation: Vision without action is a daydream. Action without vision is a nightmare. Attribution: FIELD PROVERB.

Block two: headline Self Author. Supporting sentence: Have the confidence to pursue the future state you know is within reach. Quotation: The self-authoring mind can take responsibility for its own values and ideology rather than depend on others to define its reality. Attribution: MAREN VOSS, PSYCHOLOGIST.

Block three: headline Lead with Curiosity. Supporting sentence: The path to changing the world often begins with an earnestly spoken why. Quotation: I just wondered how things were put together. Attribution: ELIAS RENN, ENGINEER.

Above the principles, a two-line interlude at 100px reads You jump... on the first line and We jump... on the second line, each line revealing from translateY(64px) and opacity 0 over 1500ms with the custom ease, staggered 100ms apart, triggered when the interlude crosses 70 percent of the viewport height.

## §6 Team and supporters

The team section opens with the headline Team at 120px. Three member entries follow, each a row with a portrait placeholder box 480px by 600px labelled PORTRAIT PLACEHOLDER 480 BY 600, the member name at 60px Display Grotesque, a role label in 14px uppercase mono #9B9B9B, and a previous-affiliation line at 18px in #A7B4BA. Entries carry 160px bottom margin on desktop. Social icon links sit under each name as 24px square inline SVGs whose fill transitions over 300ms with ease-out from #9B9B9B to #FFFFFF on hover.

Member one: Ines Halvorsen, role INVESTING, affiliation line: previously at Northwind Systems and Halden Partners. Member two: Tomas Ibarra, role RESEARCH, affiliation line: previously at Calder Institute. Member three: Priya Nandakumar, role OPERATIONS AND FINANCE, affiliation line: previously at Meridian Exchange.

Under the team, a supporter strip with the mono label SUPPORTED BY at 14px #9B9B9B, then three supporter names at 40px with role lines at 16px #A7B4BA: Aldous Grey, founder of Greyfield Computing; Ruth Calloway, founding member of Calloway Institute; and Henrik Dahl, partner at Dahl Ventures. Each supporter name is a labelled text block, not a logo image.

## §7 Investment grid and public goods

The investment section opens with the headline Select investments at 120px. Eight cards follow in a grid of four columns on desktop, 24px gaps. Each card is aspect ratio 4 to 3, background #020202, 1px border in rgba(224, 232, 236, 0.3), with a centred logo placeholder box 200px by 80px labelled with the fictional company name and the words LOGO PLACEHOLDER 200 BY 80, a mono number marker at the top left from 01. to 08., and an arrow glyph at the bottom right. Card background-colour transitions over 300ms with ease from #020202 to #DBDBDB on hover, and the centred mark scales from scale(1) to scale(1.04) over 400ms with ease. The arrow starts at opacity 0 and translate(-6px, 6px) and moves to opacity 1 and translate(0, 0) over 300ms with ease for both properties. Cards five through eight carry a small asterisk marker at the top right, and a footnote line under the grid reads: * Partnered before the fund was formed. at 14px mono #9B9B9B.

The eight fictional companies, in order: 01. Lumenfield Robotics, 02. Cartograph Bio, 03. Sable Systems, 04. Orbitwell, 05. Fenwick Compute, 06. Alder Neuroscience, 07. Vantage Materials, 08. Quarry AI.

The public-goods section opens with the headline Public goods at 120px, then four full-width rows, each 120px tall, separated by 1px borders in rgba(224, 232, 236, 0.3). Each row holds a mono number from 01. to 04., a title at 48px Display Grotesque, a type label in 14px uppercase mono #9B9B9B, an icon placeholder 40px by 40px, and an arrow glyph at the right. Row background-colour transitions over 300ms with ease from transparent to #E4E2D808 on hover; the icon opacity transitions over 300ms with ease from 0.4 to 1; the call-to-action text colour transitions over 300ms with ease from #9B9B9B to #E4E2D8; the arrow opacity and transform transition over 300ms with ease from opacity 0 and rotate(0deg) to opacity 1 and rotate(-45deg).

The four rows: 01. Neural Atlas, type INTERACTIVE MAP. 02. Scientific Computing Atlas, type INTERACTIVE MAP. 03. Robotics Atlas, type INTERACTIVE MAP. 04. Latent Archive, type CODE REPOSITORY.

The footer sits on #000000 with 96px top padding. It contains the wordmark placeholder 180px by 40px, a column of the seven navigation links at 16px mono, a social icon row of 24px SVGs with fill transition 300ms ease-out from #9B9B9B to #FFFFFF, and a legal line at 14px #9B9B9B reading: Write to hello@sablepoint.example, and a partner will reply within five working days. A second legal line reads: Sablepoint Edge Capital. Terms and conditions apply to this fictional demonstration page.

## §8A Motion Table

Capture disclosure: rendered-motion capture was attempted in four variants. A plain load-wait capture and a domcontentloaded capture both timed out while the page assets crossed a slow proxy. A commit-wait capture with media and tracker requests blocked rendered the shell but the main thread stayed busy. The successful variant fulfilled the same-origin document, stylesheet, and script from bytes fetched earlier in the session, blocked images, fonts, media, and trackers, and rendered the full page at 1920px by 1000px with body background rgb(21, 21, 21), hero headline 180px, page height 12430px, one canvas element, and zero video elements. That variant recorded 2 genuine animation events and 0 artefacts: there was no consent banner, loader, spinner, skeleton, player, or challenge element to exclude. The count is thin because the page drives its scroll and entrance motion through a requestAnimationFrame animation library, which does not emit browser animation-timeline events; the two looping arrows are the only timeline animations on the page. Scroll and hover interaction in the capture session stalled on the busy main thread, so hover and scroll rows below are labelled CSS-measured or JS-literal rather than CDP-rendered. Mobile values come from the stylesheet breakpoints, because the mobile capture pass did not complete in the same session.

Source labels: CDP-rendered means the value was read from a rendered animation event. CSS-measured means the value was read from a transition or animation declaration in the stylesheet. JS-literal means the value was read from a duration, ease, or stagger literal in the script bundle.

Row 1. Trigger: page load, continuous. Element and property: hero arrow SVG, transform and opacity. From translateY(-65 percent) and opacity 0, through translateY(0) and opacity 1 at 50 percent, to translateY(65 percent) and opacity 0. Duration 2000ms, delay 0ms, stagger none, infinite iterations. Easing linear as rendered; the stylesheet declares 2s infinite with no easing keyword, so the declared easing is absent and the rendered easing is linear. Scroll behaviour: runs regardless of scroll position while the hero is on screen. Library: plain CSS keyframes; free alternative is the same keyframes with no library. Reduced motion: animation removed, arrow shown static at translateY(0) and opacity 1. Source: CDP-rendered, 1 event.

Row 2. Trigger: page load, continuous. Element and property: reversed scroll-cue arrow SVG, transform and opacity. From translateY(65 percent) and opacity 0, through translateY(0) and opacity 1, to translateY(-65 percent) and opacity 0. Duration 2000ms, delay 0ms, infinite. Easing linear as rendered, declared with no easing keyword, same difference as row 1. Scroll behaviour: continuous in the hero. Library: plain CSS keyframes. Reduced motion: static at opacity 1. Source: CDP-rendered, 1 event.

Row 3. Trigger: page load. Element and property: hero headline lines, transform and opacity. From translateY(48px) and opacity 0 to translateY(0) and opacity 1. Duration 1500ms, delay 0ms, stagger 75ms per line. Easing: custom cubic path M0,0 C0.8,0 0.8,0.5 1,1, registered as a named custom ease in the script; approximate with cubic-bezier(0.8, 0, 0.8, 0.5) only if the custom-ease plugin is unavailable, and note the approximation in code comments. Scroll behaviour: plays once on load, not scroll-linked. Library: GSAP with a custom-ease plugin and a smooth-scroll companion; free alternative is the Web Animations API with the same cubic-bezier values and a native scroll container. Reduced motion: lines shown at final position with no offset. Source: JS-literal, duration 1.5 and stagger 0.075 read from the bundle, the most frequent duration and stagger pair in the script.

Row 4. Trigger: section entering the viewport at 70 percent height. Element and property: section headlines and principle blocks, transform and opacity. From translateY(64px) and opacity 0 to translateY(0) and opacity 1. Duration 1500ms, stagger 75ms between sibling blocks, delay 0ms. Easing custom path M0,0 C0.2,0 0.1,1 1,1 for entrances and M0,0 C0.333,0 0,1 1,1 for the in-out variant; the in-out variant is the most frequent ease literal in the bundle at 18 occurrences, the out variant follows at 9 occurrences. Scroll behaviour: plays once per section, reverses never, smooth scrolling is eased by the companion library. Library: GSAP with ScrollTrigger; free alternative is IntersectionObserver plus the Web Animations API. Reduced motion: final state immediately. Source: JS-literal.

Row 5. Trigger: hover or focus-visible on a navigation link. Element and property: link colour and underline scaleX. Colour from #E4E2D8 to #FFFFFF over 300ms ease-out; underline from scaleX(0) to scaleX(1) over 300ms cubic-bezier(0.65, 0, 0.35, 1). Delay 0ms, stagger none. Scroll behaviour: none. Library: plain CSS transitions. Reduced motion: colour changes instantly, underline appears without scaling. Source: CSS-measured.

Row 6. Trigger: hover on a button. Element and property: button border colour, inner text translateY, and arrow transform and opacity. Border colour over 300ms ease-out; text from translateY(0) to translateY(-100 percent) with a duplicate line entering from translateY(100 percent), 300ms cubic-bezier(0.65, 0, 0.35, 1); arrow from translateX(-8px) opacity 0 to translateX(0) opacity 1, 300ms cubic-bezier(0.65, 0, 0.35, 1) for both properties. Button padding is 24px vertical and 32px horizontal. Library: plain CSS. Reduced motion: no text roll, arrow static at opacity 1. Source: CSS-measured.

Row 7. Trigger: hover on an investment card. Element and property: card background-colour from #020202 to #DBDBDB over 300ms ease; centred mark scale from 1 to 1.04 over 400ms ease; arrow opacity 0 to 1 and translate(-6px, 6px) to translate(0, 0) over 300ms ease. Delay 0ms. Scroll behaviour: none. Library: plain CSS. Reduced motion: background changes instantly, mark does not scale. Source: CSS-measured.

Row 8. Trigger: hover or focus-visible on a public-goods row. Element and property: row background-colour transparent to #E4E2D808 over 300ms ease; icon opacity 0.4 to 1 over 300ms ease; call-to-action colour #9B9B9B to #E4E2D8 over 300ms ease; arrow opacity 0 to 1 and rotate(0deg) to rotate(-45deg) over 300ms ease. Reduced motion: the stylesheet itself sets transition none for the row, icon, call to action, and arrow under prefers-reduced-motion: reduce, while keeping the arrow at rotate(-45deg) on hover and focus-visible; reproduce that exact behaviour. Source: CSS-measured, including the reduced-motion block.

Row 9. Trigger: numbered block entering the viewport, then hover. Element and property: split-border lines opacity 0 to 1 over 300ms ease-in-out; block arrow opacity 0 to 1 and translateX(-8px) to translateX(0) over 300ms ease for both properties. Library: plain CSS with an IntersectionObserver class toggle; free alternative is the same observer, no library needed. Reduced motion: borders at opacity 1, arrow static. Source: CSS-measured.

Row 10. Trigger: hover on a team or footer social icon. Element and property: SVG fill from #9B9B9B to #FFFFFF over 300ms ease-out. Delay 0ms. Library: plain CSS. Reduced motion: instant fill change. Source: CSS-measured.

Row 11. Trigger: tap on the mobile menu toggle. Element and property: two toggle spans, transform. First span rotate(0deg) to rotate(45deg) translateY(4px), second span rotate(0deg) to rotate(-45deg) translateY(-4px), 300ms ease-out. Menu panel opacity 0 to 1 and translateY(-16px) to translateY(0) over 500ms with the custom out ease. Library: plain CSS for the spans, script class toggle for the panel. Reduced motion: panel appears without translation. Source: CSS-measured for the spans, JS-literal duration 0.5 for the panel.

Row 12. Trigger: pointer movement over the hero, continuous. Element and property: canvas point field, point positions. Points within 240px of the pointer displace up to 36px away from the pointer and settle back over 1500ms. Easing is a per-frame lerp factor of 0.06, not a CSS easing. Scroll behaviour: pauses when the hero leaves the viewport. Library: a WebGL scene library with a fluid simulation in the reference build; free alternative is a two-dimensional canvas with the same lerp, which is what this specification asks you to build. Reduced motion: render one static frame of the point field and stop the animation loop. Source: JS-literal and rendered canvas presence, 1 canvas element confirmed, 0 video elements confirmed.

Row 13. Trigger: scroll through the principles interlude. Element and property: the two interlude lines, transform and opacity. From translateY(64px) opacity 0 to translateY(0) opacity 1, duration 1500ms, stagger 100ms, custom in-out ease M0,0 C0.333,0 0,1 1,1. Scroll behaviour: triggered once at 70 percent viewport height, not scrubbed. Library: GSAP with ScrollTrigger; free alternative IntersectionObserver plus Web Animations API. Reduced motion: final state immediately. Source: JS-literal, stagger 0.1 read from the bundle.

Row 14. Trigger: hover on a journal-style image card if the research route is built. Element and property: image scale from 1 to 1.06 over 600ms cubic-bezier(0.33, 1, 0.68, 1). This is the longest CSS transition in the stylesheet and the only 600ms declaration. Library: plain CSS. Reduced motion: no scale. Source: CSS-measured.

Timing census for verification: the stylesheet holds 21 timed declarations. Durations are 300ms in 20 declarations, 400ms in 1, 600ms in 1, and 2000ms in the 2 looping arrows, counting multi-property declarations per property. Easings inside declarations are ease in 11, ease-out in 5, cubic-bezier(0.65, 0, 0.35, 1) in 4, ease-in-out in 1, and cubic-bezier(0.33, 1, 0.68, 1) in 1. Script literals: duration 1 second in 15 places, 1.5 seconds in 13, 0.5 seconds in 5, 2.5 seconds in 3, 0.3 and 0.8 and 1.2 and 3 seconds in the remainder; stagger 0.075 seconds in 9 places, 0.05 in 3, 0.1 in 2. Build to those numbers, not to a generic 300ms everywhere.

## Responsive

Breakpoints measured in the stylesheet: 375px, 768px, 1024px, 1366px, 1536px, and 1921px, plus hover-capable fine-pointer queries and coarse-pointer queries. At 1921px and wider, container side padding grows to 64px and the hero headline stays 180px. At 1536px, side padding is 48px. At 1366px, side padding is 40px and section headlines step down to 100px. At 1024px, side padding is 32px, the investment grid drops to two columns, the hero headline steps down to 120px, and the canvas visual moves behind the headline at 50 percent opacity. At 768px, side padding is 24px, the navigation list hides and the menu toggle appears, the hero headline steps down to 72px, principle headlines step down to 48px, the numbered blocks stack vertically, and team entries stack with the portrait placeholder full width at aspect ratio 4 to 5. At 375px, side padding is 16px, the hero headline is 54px, section headlines are 48px, public-goods rows grow to 144px tall with the type label wrapping under the title, and the investment grid is one column. Coarse-pointer devices get 48px minimum touch targets on navigation links, rows, and cards, and hover-only arrow reveals become permanently visible at opacity 1. No horizontal scrolling at any width: the canvas is clipped by overflow hidden on the hero, and the 180px headline wraps within the container.

Mobile capture note: the 390px by 844px capture pass did not complete in the capture session, so the mobile sizes in this section are derived from the stylesheet breakpoints and utility scale, not from a rendered mobile measurement. Verify them at 390px width during your own build check and keep the no-overflow rule absolute.

## What does not exist

- No video element, no video hero, and no autoplaying media of any kind.
- No consent banner, cookie notice, loader, spinner, skeleton screen, or challenge widget in the visible page.
- No accent colour, gradient, or coloured button; the palette is charcoal, bone, greys, black, and white only.
- No pricing table, no amount of money, no currency symbol, and no currency code.
- No contact form, newsletter field, search box, or account sign-in.
- No photograph of a real person; every portrait is a labelled placeholder box.
- No second page in this build: research and careers are placeholder routes only, and the journal image transition in row 14 is specified for completeness if that route is added later.
- No light mode toggle in the visible header; the page is dark at every width.

## Build

Build one HTML file with embedded style and script, or three files with the same content split. Structure the document as header, main with hero, origin, numbered introduction, principles, team, supporters, investments, and public goods sections in that order, then footer. Use the exact copy, names, numbers, and placeholder labels in this specification. Implement the canvas point field in two dimensions with the 240px pointer radius, 36px maximum displacement, and 0.06 lerp factor. Implement entrance and scroll reveals with the Web Animations API or an animation library, at the durations, staggers, and custom ease paths in the motion table; if a library is used, the free alternative column tells you the fallback that must produce identical timings. Keep all hover transitions in plain CSS at the measured values. Add the reduced-motion rules exactly as row 8 describes for public-goods rows, and apply the same final-state rule to every other row.

## Verify

Check each item and report the result next to it. One: hero headline measures 180px at 1920px width and the body background is #151515. Two: both arrows loop at 2000ms linear, one rising and one falling, with opacity peaking at the midpoint. Three: navigation link colour and underline transitions measure 300ms, ease-out and cubic-bezier(0.65, 0, 0.35, 1) respectively. Four: investment card background, mark scale, and arrow measure 300ms ease, 400ms ease, and 300ms ease. Five: public-goods row transitions measure 300ms ease, and under reduced motion they compute to transition none with the arrow held at rotate(-45deg). Six: exactly one canvas element and zero video elements exist in the document. Seven: at 390px width there is no horizontal scrollbar, the menu toggle is visible, and the hero headline is 54px. Eight: with JavaScript disabled, all copy and cards are visible in final position. Nine: no currency symbol, currency code, telephone number, or real brand name appears anywhere in the rendered page. Ten: the contact address appears only mid-sentence and never ends a sentence.
