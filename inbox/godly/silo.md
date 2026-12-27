---
title: Ternstack — Machined Storage Capsules in Aluminium, Brass and Titanium
sourceUrl: https://www.silosilosilo.com
siteType: Shopping & Retail
author: agot
tags: product-configurator, machined-metal, minimal, ecommerce, scroll
---
# Ternstack — Machined Storage Capsules in Aluminium, Brass and Titanium

## Role
You are a senior front-end engineer rebuilding a single-page product configurator for Ternstack, a fictional maker of precision-machined stacking storage capsules. The page sells one object in three metals and five heights: visitors compare material columns, scroll through a wall of stacked capsules, click a stack to add it to a cart bar, and check out. Every brand name, price and label in your build is invented and spelled out without currency symbols.

## Goal
Produce one minimal, gallery-like shopping page: a slim fixed navigation, a full-viewport hero with a background video placeholder and an oversized logotype, a material tab bar, three material columns with billet imagery and price rows, a long scrolling wall of capsule stacks grouped by height, a persistent cart bar with a running total and checkout button, and a waitlist state for the titanium line. Motion is restrained and mechanical: 180ms hover shifts on the stacks, 450ms colour transitions on controls, and a scripted expand-and-release choreography when a stack is added, all timed exactly as in section 8A.

## Rules
- One self-contained page; no external requests, no web fonts, no image or video files. Product photography and footage are labelled placeholder panels.
- Fictional copy only; invent the brand, grades may use generic alloy designations, and never reference any real shop or maker.
- No currency symbols and no three-letter currency codes anywhere; write amounts as words followed by the word dollars, for example "nineteen dollars".
- Exact hex colours, pixel sizes and millisecond timings from this specification.
- Video moments are labelled placeholders with a centred caption; never embed real media.
- Respect prefers-reduced-motion: hover shifts and the expand choreography become instant state changes, smooth scrolling is disabled.
- The cart must be fully operable by keyboard, with visible focus and a polite live region announcing total changes.

# Replica Specification

## §1 Palette and type
- Black: #000000. Primary text, logotype, active tab underline, checkout button background in its resting state.
- White: #ffffff. Page background and text on black.
- Off-white panel: #fafafa. Material column and stack section backgrounds alternating with white.
- Hairline grey: #dddddd. Row dividers in the price lists.
- Mid greys: #666666 for secondary text and prices, #5b5b5b for column notes, #707070 for captions, #616161 for the checkout button background when the cart has items and for its hover state.
- Dark grey: #222222 for headings on off-white; #333333 for body copy.
- Pale greys: #cccccc and #eeeeee for placeholder fills and disabled states; #999999 for waitlist text.
- Typeface: Helvetica Neue with Arial and sans-serif fallbacks, weights 300 (light, for large headings), 400 and 500. Large storage headings are light weight, uppercase, letter-spacing 0.02em. Labels and tabs are uppercase, 13px to 15px, letter-spacing 0.08em.
- Type scale: hero logotype scales with viewport width, about 18vw, weight 500, tight leading. Storage section headings about 56px on desktop (5.6rem in the cart total), material names 32px, price rows 16px, captions 13px. Mobile headings step down to about 34px.
- Layout: content container max width 1200px with 24px side padding (16px mobile); the stack wall sections bleed full width. Price rows are flex rows, label left, amount right, 14px vertical padding, 1px #dddddd bottom border.
- Corners are square or near-square: 2px radius maximum on buttons and panels, reinforcing the machined feel. Borders are 1px solid #000000 on interactive outlines.

## §2 Navigation
A fixed top bar, height 64px, white at 90 percent opacity with a backdrop blur, bottom hairline #eeeeee. Left: the Ternstack logotype as text, 20px, weight 500, uppercase. Right: a "Login" text link and an outlined "Button" pill (label it "Cart" in the replica for clarity, keeping the same geometry: 1px black border, 10px by 20px padding, uppercase 13px). Nav links transition colour, border-color, opacity and background-color over 450ms, cubic-bezier(0.215,0.61,0.355,1) — the page's signature easing. On mobile the bar keeps logotype and button; Login moves into the material tab row.

## §3 Hero
Full viewport height. Background: a labelled video placeholder panel, fill #222222, caption centred in white 13px uppercase: "Video placeholder — capsules turning on a lathe, muted loop". Centred over it, the logotype "TERNSTACK" in white at about 18vw, weight 500, letter-spacing -0.01em, with a small line under it: "Machined storage, stacked to order." in 16px white at 80 percent opacity. A scroll hint at the bottom centre: the word "Scroll" in 12px uppercase with a 1px vertical line 48px tall beneath it. The hero content fades in on load: opacity 0 to 1, 600ms, ease-out. No parallax on the logotype; the background placeholder scales from 1.04 to 1.00 over 1200ms ease-out on load as a slow settle.

## §4 Material tabs and columns
Directly under the hero, a tab bar with three uppercase links: Aluminium, Brass, Titanium. The active tab is black with a 2px black underline; inactive tabs are #666666. Switching tabs transitions colour and border-color over 450ms, cubic-bezier(0.215,0.61,0.355,1), and scrolls the corresponding column into view with smooth scrolling. Below, three columns side by side on desktop (stacked on mobile), each column: a header block with the material name at 32px light uppercase, a grade note in #5b5b5b (for example "6061-T6" for aluminium, "C360" for brass, "Grade 5" for titanium), and a billet placeholder panel, aspect ratio 4 by 3, fill #eeeeee, caption "Image placeholder — raw billet". Then the price list rows, label left and amount right in words: Lid, 15 mm, 30 mm, 60 mm, 90 mm, Stack, and where offered Inserts 30 mm and 60 mm. Invented amounts: aluminium lid nine dollars, 15 mm nineteen dollars, 30 mm twenty-nine dollars, 60 mm thirty-nine dollars, 90 mm forty-nine dollars, full stack one hundred dollars, inserts nineteen dollars each. Brass: lid twenty-nine dollars, 15 mm fifty-nine dollars, 30 mm eighty-nine dollars, 60 mm one hundred nineteen dollars, 90 mm one hundred forty-nine dollars, stack two hundred ninety-nine dollars. Titanium: every row reads "Waitlist" in #999999 except the stack row, which reads "one thousand dollars" with a "Join waitlist" button beneath the column. Row hover darkens label and amount from #666666 to #000000 over 450ms with the signature easing. Each row is a button that adds that piece to the cart.

## §5 Stack wall
The core of the page: a repeating sequence of full-width sections, one per capsule height and material grouping, each showing a large stack visual beside a giant heading. Section structure: a wall container with a centred stack placeholder panel (aspect ratio about 3 by 4, fill #fafafa or #eeeeee alternating, caption such as "Image placeholder — aluminium stack, 60 mm"), the height as a huge light uppercase heading (for example "60 MM") overlapping the panel edge, and a small caption in #707070 naming material and contents. Five stack visuals are indexed is-1 to is-5 in the reference; the replica keeps five primary stacks (lid, 15, 30, 60, 90) and repeats the pattern for brass and for the shelved variant, where stacks sit on a horizontal shelf line with a soft shadow. Hovering a stack visual shifts it: transform translateY(-6px) over 180ms, ease — this is the rendered transition measured in the browser and the page's most frequent motion. Clicking a stack adds the full stack to the cart and plays the expand choreography in 8A. Sections reveal on scroll: heading and panel opacity 0 to 1 with translateY(24px) to 0, 600ms, ease-out, once each. The page is long by design: about 9200px at mobile width in the reference capture, because each material repeats the wall.

## §6 Cart bar and checkout
A persistent cart bar fixed to the bottom of the viewport, white background, top hairline #dddddd, height about 88px. Left: line items summary in 13px uppercase, for example "Aluminium stack × 1" with quantity steppers (minus and plus buttons, 32px square, 1px black border) per item; quantity changes transition background-color and colour over 100ms. Centre or right: the total at 56px light weight when the bar is expanded, otherwise 28px, written in words, for example "one hundred dollars", starting at "zero dollars". The checkout button is a full-height block on the right, background #616161, white uppercase text "Checkout", with a sub-line "Click the stack to add it" in 11px that disappears once an item is added. Button hover keeps #616161 (no darkening) but raises opacity to full; the transition is 300ms for all properties. Adding an item animates the total with a brief scale pulse, 300ms, ease-out, and announces the new total in the live region. Checkout is inert in the replica: clicking shows an inline note "Checkout is disabled in this replica" for 3000ms.

## §7 Waitlist and footer
The titanium column and its stack section carry a "Join waitlist" button: outlined, uppercase 13px, hover fills black with white text over 400ms, cubic-bezier(0.215,0.61,0.355,1). Clicking swaps the label to "On the list" and disables the button. Footer: a single row, 13px #666666, logotype left, "Machined in small batches" centre, and a "Back to top" link right with the 450ms colour transition. Padding 48px vertical, top hairline #eeeeee.

## §8A Motion Table
Source labels: CDP means rendered events measured in a real browser session (load, scroll, hover and click variants at 1920 by 1000 and 390 by 844); CSS means declared stylesheet values; JS means script literals from the page's animation code. The reference uses a GSAP-style timeline (requestAnimationFrame driven, so its tweens do not surface as browser animation events) plus a Lenis-style smooth scroller; the replica may use GSAP or the Web Animations API as long as timings match, and native smooth scrolling is the free alternative to Lenis. Reduced motion for every row: instant state change, no smooth scroll, no expand choreography.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing (rendered vs declared) | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Hover stack visual | Stack panel transform | translateY(0) to translateY(-6px) | 180ms, delay 0 | ease rendered; declared transition on the visual class | None | CSS transition; free: WAAPI | No shift | CDP |
| 2 | Hover or focus | Nav links, tabs, price rows: colour, border-color, opacity, background-color | #666666 to #000000 and underline grow | 450ms | cubic-bezier(0.215,0.61,0.355,1) declared; not separately rendered in capture | None | CSS; free: none needed | Instant | CSS |
| 3 | Hover | Waitlist and outline buttons fill | transparent to #000000, text to white | 400ms | cubic-bezier(0.215,0.61,0.355,1) declared | None | CSS; free: none needed | Instant | CSS |
| 4 | Hover or press | Quantity steppers background and colour | white to #eeeeee | 100ms | ease declared (no curve specified) | None | CSS; free: none needed | Instant | CSS |
| 5 | Hover | Checkout button opacity | 0.92 to 1, background stays #616161 | 300ms all properties | ease declared | None | CSS; free: none needed | Instant | CSS |
| 6 | Click stack to add | Stack expand choreography, proxy progress | stacked pieces separate vertically then settle | total run 1000ms; opening duration computed with a minimum of 200ms; closing 600ms | opening power2.out, closing expo.out (JS literals) | Page scroll locked during the run, then released | GSAP timeline; free: WAAPI keyframes | Instant add | JS |
| 7 | Click stack to add | Piece stagger within expand | each piece offset in sequence | stagger 60ms per piece (0.06 of the 1000ms run) | power1.inOut for the frame, power3.inOut for the stack body | None | GSAP; free: WAAPI with delay per piece | No stagger | JS |
| 8 | Expand phases | Side labels and offer panel | sides opacity 0 to 1; offer opacity held at 1 | phase durations 820ms, 300ms and 400ms (0.82, 0.3 and 0.4 of the run); hold 1150ms before release | power1.out in, power2.in out (JS literals) | Release scrolls back over the hold-scaled duration | GSAP; free: WAAPI | Instant | JS |
| 9 | Scroll | Smooth scrolling with grid snap | native scroll eased; near the stack grid the scroller snaps to the grid top | continuous; snap when within 1px above grid while target is below | Lenis-style easing; free alternative scroll-behavior smooth plus scroll-snap | Whole page | Lenis in reference; free: CSS smooth scroll | Native instant scroll | JS |
| 10 | Scroll into view | Stack section heading and panel reveal | opacity 0 translateY(24px) to rest | 600ms, stagger 80ms heading then panel | ease-out | Once per section | IntersectionObserver plus CSS; free: GSAP ScrollTrigger | Instant | CSS + JS |
| 11 | Load | Hero logotype and caption fade; background settle | opacity 0 to 1; background scale 1.04 to 1.00 | 600ms fade; 1200ms settle | ease-out | None | CSS; free: WAAPI | Instant | CSS |
| 12 | Add to cart | Cart total pulse | scale 1.06 to 1.00 | 300ms | ease-out | None | CSS keyframes; free: WAAPI | No pulse | JS |
| 13 | Carousel (if used for stack variants) | Slide translate | one slide width | 300ms default of the slider library | ease | Drag and buttons | Swiper in reference; free: scroll-snap | Instant | JS |

Excluded artefacts: the stylesheet's 800ms linear infinite spinner keyframe belongs to loading states and is not part of the design; no consent, skeleton or player-chrome events were counted. The 180ms hover transition is the only motion that surfaced as rendered browser animation events (eleven events across the five stack visuals during hover and scroll interaction); the expand choreography is script-driven and specified from its literals, so implement it faithfully even though it will not appear in a browser animation timeline.

## §10 Catalogue detail
Render the full catalogue from data so every surface agrees. Aluminium pieces: lid, 15 mm, 30 mm, 60 mm, 90 mm, inserts at 30 mm and 60 mm, and the complete stack. Brass pieces: lid, 15 mm, 30 mm, 60 mm, 90 mm and the complete stack, with no inserts offered. Titanium pieces: lid, 15 mm, 30 mm, 60 mm, 90 mm, a 15 mm insert and the complete stack, all waitlist only. Each stack wall section names its contents in the caption, for example "Aluminium, lid plus four heights, inserts nested inside the 60 mm piece", so a visitor understands that the stack is one object assembled from the listed pieces rather than a separate product. Quantity steppers in the cart cap at nine per line; reaching the cap disables the plus button with the pale grey #cccccc treatment and an aria-disabled state. Removing the last item restores the "Click the stack to add it" sub-line, returns the total to "zero dollars", and re-enables the expand choreography hint pulse on the first stack visual: a single 180ms shift up and back, ease, played once after 800ms of idle time, never looping.

## Responsive
- At 390 by 844: single column, material columns stack in tab order, stack wall sections full width with heading about 34px overlapping the panel, cart bar compresses to total plus checkout with line items in a horizontally scrollable row, hero logotype about 16vw. No horizontal overflow; measured scroll width equals viewport width, and the page runs about 9200px tall because the wall repeats per material.
- Between 768px and 1024px: material columns become two plus one wrapping; stack sections keep side-by-side heading and panel at reduced sizes.
- Touch: hover shift on stacks becomes a tap press shift with the same 180ms timing; tab bar remains sticky under the nav on mobile so material switching is always reachable.
- The cart bar never covers content: add bottom padding equal to its height (88px) to the page.

## What does not exist
- No real product photography, video, logos or shop accounts; placeholders and invented labels only.
- No payment processing, address forms or order confirmation; checkout is an inert button with an explanatory note.
- No search, filters, reviews, ratings or related-products rail.
- No blog, about page or multi-page navigation; Login is an inert link.
- No cookie banner, analytics or tracking scripts in the replica.
- No dark mode; the white and off-white scheme is fixed.
- No currency symbols or codes anywhere; amounts are words.

## Build
Build a single HTML file with embedded CSS and script. Structure: nav, hero, tab bar, three material columns, stack wall sections grouped by material (aluminium wall, brass wall, titanium shelved wall), waitlist block, footer, and the fixed cart bar. Data-drive the catalogue from a small script object: materials, pieces, heights and amounts in words, so price rows, stack sections and cart lines render from one source. Implement the cart with add, increment, decrement and total recomputation, the expand choreography as a WAAPI or GSAP timeline using the exact phase durations and easings in 8A, smooth scrolling with the grid snap, and IntersectionObserver reveals. Placeholder panels carry role img and aria-labels describing the fictional object. Keep the script self-contained and under 25 kilobytes; no framework required.

## Verify
- Load at 1920 by 1000: hero fades in over 600ms, background settles over 1200ms, no console errors, no network requests.
- Hover each of the five stack visuals: each shifts up 6px over 180ms with ease and returns on leave.
- Hover nav links, tabs and price rows: colour transitions complete in 450ms on cubic-bezier(0.215,0.61,0.355,1).
- Click a stack: pieces separate with a 60ms stagger inside a 1000ms run, hold, then release; cart total updates in words and is announced; checkout sub-line disappears.
- Switch material tabs: active underline moves, page smooth-scrolls to the column, titanium shows waitlist states and the join button swaps its label.
- At 390 by 844: no horizontal scroll, cart bar usable, quantity steppers tappable at 32px, page length in the same range as the reference.
- Enable reduced motion: no hover shift, no expand choreography, instant scrolling, cart still fully functional.
- Search the file: no currency symbols or codes, no real brand or shop names, every colour appears in section 1.
