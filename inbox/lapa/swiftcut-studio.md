---
title: Launchcut Studio — Launch Videos People Cannot Scroll Past
sourceUrl: https://shortscut.com/
siteType: Agency & Studio
author: agot
tags: [launch-videos, social-content, agency, gsap-scroll, video-grid]
---

# Launchcut Studio — Launch Videos People Cannot Scroll Past

## Role

You are a senior front-end engineer and motion designer. Build a complete, production-quality single-page marketing site for a fictional agency called Launchcut Studio. The agency makes short-form launch videos and ongoing social content for fast-growing technology companies and consumer brands. The page must feel like an editorial magazine crossed with a video feed: warm off-white paper, near-black ink, one signal orange, huge grotesque display type, a live clock in the header, looping muted video tiles, and numbers everywhere proving that the work gets watched.

## Goal

Deliver one self-contained page (semantic HTML, one stylesheet, one script; a framework is acceptable if the output stays a single page) that a visitor can scroll from a giant hero statement, through a client wordmark strip, six featured project case studies with view metrics, two service blocks with a fourteen-step timeline, four testimonials, and a huge closing call to action. Every interactive element must work: navigation dropdowns, menu overlay, project hover video, service accordion, timeline scrub, testimonial stepping, back-to-top, and the live header clock. Nothing may link to a real company, a real person, or a real address.

## Rules

- All brand names, people, places, statistics, and contact details are fictional. Invent them; never copy a real agency, client, founder, or city address. Use placeholder media blocks (labelled gradient panels with a play glyph and a caption such as "placeholder launch film 01") wherever video or photography would sit, and wire them so a real muted looping clip can be dropped in later without layout change.
- Use the exact palette, type scale, spacing, and motion values in this specification. Do not substitute a generic dark theme, purple gradient, or default component-library look.
- Motion is part of the content. Implement every row of the motion table in section 8A with its stated trigger, duration, delay, and easing. Respect prefers-reduced-motion everywhere: no split-character rolls, no pinned scrubbing, no marquee drift, no autoplay motion beyond a static poster frame.
- The page must work with keyboard only: visible focus rings, dropdowns operable with arrow keys and escape, accordion buttons expose expanded state.
- No currency symbols and no prices anywhere. Metrics are view, follower, and engagement counts only, written as plain numbers with suffixes such as m+ and K+.
- Keep the layout intact at 1920 by 1000, 1366 by 768, 390 by 844, and 360 by 640 with no horizontal overflow.

# Replica Specification

## §1 Palette and type

Colour tokens (use these hex values exactly):

- Warm paper white, primary ground: #fefcf6
- True black, primary ink and dark scene ground: #000000
- Signal orange accent: #ff4500
- Light grey panel fill: #eae9e5
- Warm mid grey for secondary text: #817f79
- Charcoal for dark panels that are not pure black: #161716
- Button ink: #131313
- Border grey: #cfccc6
- Pure white #ffffff for button surfaces and text on black.

The measured body background in capture was rgb(0, 0, 0) because the preloader scene is black; the document ground token is the paper white #fefcf6 and the accent token is #ff4500. Alternate paper scenes with one black hero-adjacent band and a black footer; orange is used sparingly for indices, hover shine, and the primary call to action.

Typography:

- Primary face: a neutral grotesque in the spirit of "GT Standard", sans-serif fallback. Semibold weight 600 is the workhorse; display lines use weight 600 with tight tracking rather than a black weight.
- Fluid scale driven by viewport between 20rem and 100rem: display clamp from 4.5rem to 8.5rem; display extra-large clamp from 7rem to 10.25rem; heading one clamp from 3.5rem to 5.65rem; heading two clamp from 2.5rem to 4rem; heading three clamp from 2.25rem to 3rem; heading four clamp from 1.75rem to 2rem; heading five clamp from 1.375rem to 1.5rem; large text clamp from 1.125rem to 1.25rem; main text clamp from 1rem to 1.125rem; small text clamp from 0.875rem to 1rem; extra-small clamp from 0.75rem to 0.875rem.
- Line heights: 1.2 for body, 1.0 to 1.05 for display. Letter-spacing -0.01em on display, normal elsewhere. A monospace face is used for indices, the clock, and timeline numbers at extra-small size.
- The screen-reader-only heading measured 18px on desktop and about 16.1px at 390px width; visible display lines follow the fluid scale above.

Spacing tokens: gutter 1rem; site margin clamp from 0.75rem to 1rem; section space small clamp 3rem to 5rem, main clamp 4rem to 7rem, large clamp 5.5rem to 10rem, page-top clamp 7rem to 14rem. Breakpoints: 479px, 767px, 991px, and min-width steps at 768px, 1280px, 1440px, 1920px.

Easing tokens: transition ease cubic-bezier(0.22, 1, 0.298, 0.955); fade ease cubic-bezier(0.25, 0.1, 0.25, 1); parallax ease cubic-bezier(0.73, 0.05, 0.112, 1); menu ease cubic-bezier(0.76, 0, 0.24, 1); in-out ease cubic-bezier(0.6738, 0, 0, 1); button hover ease cubic-bezier(0.625, 0.05, 0, 1); button click ease cubic-bezier(0.4, 0, 0.2, 1); button focus ease cubic-bezier(0.32, 0.72, 0, 1).

## §2 Header and navigation

Fixed header over the hero: wordmark left; centre navigation with items Home, Launches, Social Content, All projects, Case studies, About, Behind the scenes, Work with us; right side a live clock reading hours, minutes, and meridiem plus a date line in day, month, year order and a GMT offset label, updating every second; a Start a project pill button; and a Menu button that opens a full-screen overlay. Launches and Social Content open dropdown panels listing fictional brand names and a preview tile; the brand list item leads to the projects section. The overlay menu repeats navigation in display type with social labels (X, Instagram, LinkedIn as plain text labels, not real links) and a Close button. Dropdown panels fade and rise over 200ms; the overlay wipes with the menu ease.

## §3 Hero

Full-viewport paper scene. Eyebrow row: "Hello world" left, section index right. The visible statement is built from three display lines mixing roman and italic words, in the spirit of: "We create STORYTELLING short-form launch videos people can't scroll past", with STORYTELLING and people set in italic serif-leaning alternates or outlined style. A screen-reader heading carries the plain sentence "We create videos people want to watch". Under it, a supporting line: "Helping companies go viral, without getting lucky." A stat block: "Over 4 billion organic views generated since 2023" with the number in display size and orange. A "Trusted by top brands" strip of seventeen fictional wordmarks in a slow marquee or static wrapped row. A cycling hero media tile (16 by 9) crossfades through placeholder launch clips every few seconds. A circular "Our reel" badge rotates slowly and scrolls to the projects section when clicked.

## §4 Featured projects

Section heading "Featured projects" with a count "(06)" and the line "The views are nice. What matters is who applied, who signed, who changed how they saw you." Six case-study rows, each with a large title, a two-sentence description, a placeholder video tile that plays its loop on hover or focus, and two or three metric pairs (value in heading-four size, label beneath). Invent six fictional clients, for example:

1. A developer-tools platform — launch videos that make building with artificial intelligence feel possible; metrics 77.5m+ views across platforms, 22.6K+ engagement across platforms.
2. A spicy snack brand — relatable content that keeps an iconic brand in the conversation; 1.5m+ followers in 12 months, 900m+ views, 5m+ engagement.
3. A creator storefront — building a founder's personal brand through stories people connect with; 50m+ views, 2m+ engagement.
4. An artificial-intelligence coding company — making complex products easy to understand; 782K views, 5.4K engagement.
5. A fintech announcing a funding round — a launch film that makes the story clear; about 800K estimated impressions, 5.7K engagement.
6. An autonomous-company startup — an anime-style launch film that makes the product feel human; 1.2M+ estimated impressions, 14k+ engagement.

Rows alternate media left and right on desktop. A duplicated compact list under the rows powers a hover preview that follows the cursor on wide screens; on touch devices it is hidden. Two wide link bars close the section: "View our launch videos" and "View our social content", each with a split-character roll hover.

## §5 Services and timeline

Two service blocks. First, "Launch videos": heading, the line "A launch day is your single best shot to recruit talent, land marquee customers, and reset the narrative." Second, "Social content": the line "Your brand isn't competing with competitors for attention, it's competing with everything else in the feed. We make content good enough to win there. Better than the meme. Better than the dog video. That's the bar." Each block has an accordion of deliverables (strategy, scripting, shooting, editing, captions, posting) expanding with a 600ms grid-rows transition, and a column of vertical placeholder clips with file-name captions such as "founder-launch-final.mp4" written as fictional names.

Between and beneath the blocks, a horizontal timeline labelled with second markers from 1s to 14s: fourteen posts on a stem, each with a monospace number, a short label, and a track block whose left offset transitions over 150ms as the visitor drags or scrolls. Dragging the timeline scrubs which service visual is highlighted. Service index numbers and titles change colour over 300ms with the fade ease when their block becomes active.

## §6 Testimonials

Heading "Hear what our clients say" with the word testimonials in italic. Four quote cards, one visible at a time with previous and next controls and a progress indicator. Invent four fictional quotes with fictional names and roles, for example a growth lead at a developer platform praising speed and quality, a marketing manager at a snack brand celebrating a follower milestone, a founder describing millions of views on a first video, and a growth lead at a travel company saying the work goes viral without getting lucky. Each card has a placeholder portrait tile. Stepping crossfades and slides the card; auto-advance every seven seconds, pausing on hover or focus.

## §7 Closing call to action and footer

Black scene: "Create content people want to watch" in display extra-large, a Start a Project split-character button, and a line "Prefer email instead?" followed by an address on the example domain written as hello at launchcut.example in the contact block. Footer columns: Navigation (Home, Launches, Social Content, About, Behind the scenes, Work with us), Socials (X, Instagram, LinkedIn as text labels), Headquarters ("A northern city, working globally" — keep it fictional and vague), the live clock repeated, "Website version 3.0", a Back to top link with an up arrow, and a copyright line with the current year and the fictional studio name. A preloader scene (black ground, wordmark, percentage) may flash on first load but must never block content for more than about one second and must be skipped entirely under reduced motion.

## §8A Motion Table

Source labels: CDP means measured in a real browser animation capture of the reference page; CSS means read from its stylesheet; JS means read from its script bundle. Rows marked untriggered were present in code but did not fire during capture; implement them as written and label them honestly in code comments. Library column: GSAP with ScrollTrigger, SplitText-style character splitting, and Lenis smooth scroll, with a free alternative in parentheses for each row.

| # | Trigger | Element and property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library (free alternative) | Reduced motion | Source |
|---|---------|----------------------|---------|----------------------------|--------|------------------|----------------------------|----------------|--------|
| 1 | Hover or focus | Split-character button letters, translate | rest to rolled-up duplicate | 500ms in, stagger 22ms per character; 372ms out, stagger 18ms | cubic-bezier(0.625, 0.05, 0, 1) | none | CSS transitions (same) | colour change only | CDP |
| 2 | Hover or focus | Split-character shine, text-shadow | none to orange glow | 100ms in after 200ms base delay plus 22ms per character; 250ms out | ease | none | CSS (same) | no shine | CDP |
| 3 | Hover | Button background disc, scale | 1 to 1.06 | 450ms | cubic-bezier(0.625, 0.05, 0, 1) | none | CSS (same) | instant | CDP |
| 4 | Press | Button, scale | 1 to 0.955 by 0.925 | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | none | CSS (same) | no scale | CSS, untriggered in capture |
| 5 | Hover | Navigation dropdown panel, opacity transform visibility | hidden and 8px down to visible | 200ms each property | ease | none | CSS (same) | instant show | CDP |
| 6 | Menu open | Overlay wipe and link rise | clipped to open, links staggered 30ms to 80ms | 600ms to 900ms | cubic-bezier(0.76, 0, 0.24, 1) | locks scroll | GSAP (CSS clip-path) | fade only | JS, untriggered in capture |
| 7 | Scroll into view | Display lines, split-word rise | translateY 110 percent to 0, stagger 30ms to 60ms | 810ms to 875ms | cubic-bezier(0.22, 1, 0.298, 0.955) | once on enter | GSAP SplitText style (manual spans plus CSS) | lines visible | JS |
| 8 | Scroll scrub | Hero media tile, parallax translate | -40px to 40px | scrubbed | cubic-bezier(0.73, 0.05, 0.112, 1) | scrub | GSAP ScrollTrigger (CSS scroll timeline) | static | JS, untriggered in capture |
| 9 | Idle cycle | Hero media crossfade | clip A to clip B | 600ms fade every 4000ms | cubic-bezier(0.25, 0.1, 0.25, 1) | none | JS timer (CSS keyframes) | first poster only | JS |
| 10 | Scroll into view | Project rows, opacity and rise | 0 and 40px to 1 and 0, stagger 50ms | 450ms to 650ms | cubic-bezier(0.22, 1, 0.298, 0.955) | once on enter | GSAP (IntersectionObserver plus CSS) | visible | JS |
| 11 | Hover | Project video tile, scale and play state | poster to playing loop, scale 1.03 | 500ms | cubic-bezier(0.16, 1, 0.3, 1) | none | CSS plus video element (same) | poster only | CSS |
| 12 | Accordion toggle | Service deliverables, grid-template-rows | 0fr to 1fr | 600ms | cubic-bezier(0.625, 0.05, 0, 1) | none | CSS (same) | instant open | CDP |
| 13 | Drag or scroll | Timeline track block, left offset | post to post | 150ms | ease | horizontal scrub | JS pointer events (range input) | step buttons only | CDP |
| 14 | Block becomes active | Service index and title, colour | grey to black or orange | 300ms | cubic-bezier(0.25, 0.1, 0.25, 1) | scroll-triggered class | CSS (same) | instant | CDP |
| 15 | Hover | Wide link bar text, translate | rest to rolled duplicate | 650ms, delay 50ms | cubic-bezier(0.22, 0.72, 0, 1) | none | CSS (same) | colour only | CDP |
| 16 | Testimonial step | Quote card, opacity and translateX | out 24px to in | 450ms | cubic-bezier(0.22, 1, 0.298, 0.955) | none | GSAP (CSS) | instant swap | JS, untriggered in capture |
| 17 | Page transition | Route change wipe | paper panel up and away | 800ms to 1200ms | cubic-bezier(0.22, 1, 0.298, 0.955) | locks scroll briefly | Barba style (plain navigation) | no wipe | JS, untriggered in capture |
| 18 | Scroll | Smooth scrolling inertia | native to eased | continuous | Lenis default | whole page | Lenis (native scroll) | native scroll | JS |
| 19 | Idle | Reel badge rotation | 0deg to 360deg | 14000ms infinite | linear | none | CSS keyframes (same) | static badge | CSS, untriggered in capture |
| 20 | Focus | Button focus ring, box-shadow | none to 2px ring inset -0.125em | 300ms | cubic-bezier(0.32, 0.72, 0, 1) | none | CSS (same) | ring instant | CSS |

Honest caveats: the reference page loaded too slowly through the capture proxy for a plain navigation capture, so the CDP events above were recorded with the page's own HTML, stylesheet, and script bundle fulfilled from local copies while media requests were blocked; 140 genuine transition events were recorded that way, all of them CSS transitions from hover, scroll, and accordion interaction. GSAP-driven reveals therefore appear as JS-sourced rows from bundle literals (durations 0.2s to 1.8s, staggers 0.01s to 0.08s, and the named custom eases) rather than as captured events, and are labelled as such. The preloader and skeleton placeholders are artefacts and are excluded from the genuine count. Mobile capture at 390 by 844 showed no horizontal overflow and a document height of about 7602px against about 9719px on desktop.

## Responsive

Breakpoints: 991px, 767px, 479px, with min-width refinements at 768px, 1280px, 1440px, and 1920px. Behaviour: below 991px the centre navigation collapses into the Menu overlay and project rows stack media above text; below 767px the hero statement drops to the heading-one clamp, the wordmark strip wraps to three columns, service blocks stack with the clip column becoming a horizontal snap row, and the timeline remains draggable with larger touch targets; below 479px display type uses the small end of its clamp, metric pairs wrap two per row, testimonial controls move under the card, and the footer columns stack. The clock stays visible in the header at all widths. Test at 390 by 844 and confirm no horizontal scrollbar.

## What does not exist

No pricing, no currency amounts, no client logos as images (wordmarks are text only), no blog, no careers page, no login, no search, no contact form (the call to action is a mailto-style link to the fictional example address), no map embed, no real social embeds, no analytics dashboard, and no case-study detail pages beyond the six rows on this page. Do not invent awards or named real clients.

## Build

Single page, semantic landmarks: header, main with one section per scene, footer. Placeholder media as figure elements with aspect-ratio boxes (16 by 9 for project tiles, 9 by 16 for service clips, 4 by 5 for portraits) so real muted looping video with playsinline can replace them; load video sources lazily only when a tile nears the viewport or is hovered. Use GSAP with ScrollTrigger and Lenis from a public CDN, or the free alternatives named in the table; either way the page must remain fully readable with JavaScript disabled, with all rows and quotes visible. Split-character buttons must keep an accessible name equal to the plain label. Keep total custom CSS under roughly 70 kilobytes and script under 50 kilobytes before compression.

## Verify

Check each item and report pass or fail: clock ticks every second in the header and footer; dropdowns open on hover and keyboard and close on escape; overlay menu traps focus and closes; hero statement, stat, and wordmark strip render at the fluid sizes; six project rows show metrics and hover plays the placeholder loop state; both service accordions expand with the 600ms transition and correct expanded state; timeline drag moves the track block and highlights the matching visual; testimonials step manually and auto-advance with pause on hover; split-character buttons roll with the stated stagger and keep accessible names; reduced-motion mode removes rolls, scrubbing, rotation, and auto-advance; keyboard-only pass reaches every control with a visible ring; 390 by 844 and 360 by 640 show no horizontal overflow; no real names, addresses, prices, or currency symbols appear anywhere; all hex values match section 1.
