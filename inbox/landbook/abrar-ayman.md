---
title: Devan Zolwick
sourceUrl: https://abrarayman.com
siteType: Portfolio
author: agot
tags: portfolio, design engineer, smooth scroll, custom cursor, mascot assistant
---

# Devan Zolwick

## Role

You are a senior front-end engineer and motion designer building a single-page portfolio homepage for a fictional design engineer. Work from measured values only: every colour, size, duration, delay, stagger and easing below is an exact number taken from a capture pass, and anything marked "not recorded" must use the stated fallback instead of an invented flourish. Motion rows carry a source label: CDP rendered (recorded from the running page), CSS measured (read from the served stylesheet), JS literal (read from a script), or not recorded.

## Goal

Build the homepage of Devan Zolwick, a fictional UI/UX and visual designer and design engineer working globally from a coastal studio city. The page is a white, editorial, slow-motion portfolio: a sticky header with pill navigation and a rolling-letter contact button, a full-viewport hero with three project panels and a floating mascot, a selected-work section with large project bases, a five-principle philosophy list with illustrated rows, a one-article journal section, a logic-and-instinct statement, a closing call to action with dual timezone clocks, a giant gradient name banner on black, and a footer. A custom sunset-coloured cursor, smooth scrolling, an assistant chat panel opened from the mascot, a privacy choice card and full-screen page transitions complete the behaviour. All names, projects, places and copy in your build are the fictional ones written below.

## Rules

- Fictional content only. Use the name Devan Zolwick, the invented projects and the invented copy exactly as written. Do not substitute real people, real companies or real places.
- No currency symbols and no currency codes anywhere. Any amount is written out in words.
- Media are labelled placeholder boxes, never photographs of people. Project and illustration areas are tinted placeholder panels with centred labels such as "Project preview placeholder, 4:5". The portrait area is an illustrated-portrait placeholder panel, not a photo.
- Contact details are fictional. The only email address is hello@devanzolwick.example and it must appear mid-sentence, never at the end of a sentence. No telephone numbers and no postal addresses.
- Specific numbers only: pixel sizes, hex colours, millisecond durations and named easings from this specification. Do not use vague motion words in code comments or class names.
- Self-contained build: one page, no external design files, no references to source material. The smooth-scroll library named in §8A may be loaded from a public CDN; everything else is hand-written.
- Respect prefers-reduced-motion: reduce by applying the fallback column of the motion table. The measured stylesheet removes animation and transition globally under reduced motion; keep that behaviour.
- Keyboard access: every interactive element is reachable by tab, the assistant panel traps focus while open and closes with Escape, and focus rings use a 2px solid #30302e outline offset by 2px. The custom cursor must never hide the native cursor for keyboard users.

# Replica Specification

## §1 Palette and type

Measured palette (CSS custom properties and repeated hex values):

- Background: #fbfbfa (page ground). Panel: #f7f7f5. Pure white #ffffff (hero, featured section, cards).
- Ink: #30302e (primary text, dark panels, assistant bubbles). Deep ink #111111 (privacy card text, headings on white). True black #050505 (name banner ground).
- Soft grey: #b8b8b4 (muted labels). Mid greys: #c2c2be, #aaaaaa, #777777, #8d8d8d, #d8d8d8, #eeeeee, #f2f2f2, #f7f8f8 (hairlines, placeholders, disabled states).
- Sunset cursor ramp, in keyframe order: #93b4e9 at 0 and 100 percent, #a0b9e1 at 16 percent, #c3c3cd at 32 percent, #e9c2a1 at 48 percent, #f9b375 at 64 percent, #ff9d5c at 80 percent, #fe8b54 at 92 percent. The same blues and oranges tint the name-banner gradient and the philosophy illustrations: blue #93b4e9 and #a0b9e1, orange #ff8c4d, #ff9d5c and #fe8b54.
- Accent lime: #d9ff64, used once as a small highlight. Pale tints #f0eefb, #edf6f2 and #9caaa4 appear as project placeholder grounds.
- No other hues. The page reads white and ink with a blue-to-orange sunset accent confined to the cursor, the name banner and illustration placeholders.

Type system (measured):

- Primary face: "Neue Montreal", Arial, sans-serif, weights 300 to 700, loaded as woff2 with font-display swap. Body fallback stack in the base stylesheet is Manrope, sans-serif at 14px, line height 1.45; the authored portfolio face overrides it for headings and interface text. In the build, load Neue Montreal if available to you, otherwise substitute Inter or Manrope and keep every size below.
- Measured sizes: body 14px; interface labels 11px to 15px; nav and header 14px; section eyebrows 12px uppercase; philosophy headings clamp(24px, 2.25vw, 32px); statement heading clamp(42px, 4vw, 62px); closing heading clamp(44px, 3.9vw, 60px); hero discipline lines clamp(28px, 2.78vw, 40px); name banner words 16.1cqw and 17.25cqw container units, falling back to 18vw; giant footer name 105px to 150px.
- Letter-spacing is 0 on body text and is explicitly reset to 0 under reduced motion; uppercase labels use 0.08em to 0.12em.
- Parenthesised eyebrows are a signature device: "( About )", "( Featured works )", "( How I design )", "( Blog )", "( Scroll for selected work )", set in 12px uppercase with the parentheses included.

Layout constants: page gutter 24px desktop, 12px mobile; header height 86px including padding 22px vertical, 24px horizontal; hero height calc(100vh minus 86px); section gaps 104px in the work view; featured project bases 35 percent flex basis with aspect ratios 4:3 for the first and 4:5 for the rest; name banner padding 0 24px with a negative top margin of minus 104px pulling it over the previous section; corner radius is small and functional: pills fully round, cards 16px to 24px, privacy card 20px padding with a 1px border at twenty percent ink and shadow 0 18px 50px at twenty percent black.

## §2 Header, loader and page transition

Loader: on first load a loader panel covers the viewport; a thin progress line and meta text sit at the bottom. Minimum loader duration is 400ms as a JS literal; the loader exit uses transform 1600ms cubic-bezier(.9, 0, .1, 1) on its cover pseudo-element, CSS measured. Under reduced motion the loader transitions are removed and the page is shown immediately.

Page transition: navigating to Work, About, Blog or Contact covers the screen before the route changes: a dim layer at forty-six percent black fades in with opacity 1600ms cubic-bezier(.9, 0, .1, 1) while a white sheet translates over it with transform 1600ms on the same easing, CSS measured. The transition layer is fixed, inset 0, z-index 3000, pointer-events none, and is display none under reduced motion. In this single-page build, run the cover animation on nav clicks and then scroll to the matching section; total cover time 1600ms, reveal by reversing the sheet.

Header: sticky, top 0, z-index 4000, flex, space-between, gap 38px, padding 22px 24px, 14px text, transparent over the hero. Left: brand block, name "Devan Zolwick" 500 weight with a role line "Design Engineer" under it in #777777. Centre: pill navigation, white at seventy percent with backdrop blur, fully round, links Work, About, Blog at 14px, colour transition 300ms cubic-bezier(.9, 0, .1, 1), and 600ms on the same easing when the header gains its scrolled background. Right: contact button, ink pill, white text, label "Contact me" split into per-letter spans; on hover each letter rolls upward (translateY 0 to minus one hundred percent of the letter track) over 500ms cubic-bezier(.9, 0, .1, 1) with a 20ms per-letter stagger, and an arrow icon track rolls with a 200ms delay on the same 500ms timing, all CSS measured. Header entrance: brand, role, nav and button reveal through overflow-hidden masks, opacity and transform 1600ms cubic-bezier(.9, 0, .1, 1), delay calc(index times 90ms), CDP and CSS confirmed. On scroll the header pills gain background colour and backdrop blur over 600ms cubic-bezier(.9, 0, .1, 1), CDP rendered.

Mobile header: padding 20px 12px, brand left, a two-line menu toggle right (line width 1.5px, transform 450ms cubic-bezier(.9, 0, .1, 1), background 280ms). The mobile menu is a full-screen white panel translating in over 680ms cubic-bezier(.9, 0, .1, 1) with visibility delayed 680ms on close and 860ms in the closing state; menu link labels rise with opacity and transform 1600ms on the signature easing, and fade out at 260ms ease-out with transform 680ms when closing, CSS measured.

## §3 Hero

Hero section: relative, width 100 percent, height calc(100vh minus 86px), overflow hidden, padding 8px 24px 24px, flex column, background #ffffff. Top meta row, three columns of 12px uppercase labels with line reveals: "Currently / Available for new projects", "Specialized at / UI/UX, Website and Branding", "Working globally / Coastal studio city". Middle: three discipline lines, Archivo-style weight 500 at clamp(28px, 2.78vw, 40px): "UI/UX Design", "Website Design", "Branding", each a masked line reveal, plus a right-aligned year line "ZOLWICK / 2026" and a large outlined word "ZOLWICK" with a copyright glyph. Bottom: three project panels in a row, each a link with a number, a type label and a media area: "01, Zellora Health, Website", "02, Loopfield, App", "03, Torvane Wheels, Website". Panel media reveal with clip-path inset from one hundred percent to 0 over 1000ms cubic-bezier(.9, 0, .1, 1); panel text inners reveal opacity and transform 1600ms on the signature easing with delay calc(1000ms plus index times 90ms), CSS measured and CDP confirmed for the clip-path family. A "Scroll" cue with a looping arrow sits at the lower left: arrow track animation 1600ms cubic-bezier(.9, 0, .1, 1) infinite, translateY minus 18px to 0, CSS measured; CDP recorded the animation running at 1600ms. A floating mascot, a round illustrated character placeholder 72px across, sits at the lower right; it fades and rises with opacity and transform 700ms cubic-bezier(.9, 0, .1, 1) delayed 200ms, and its hover layer scales over 360ms cubic-bezier(.2, .8, .2, 1). The mascot is the assistant trigger in §9; its eye-tracking shader behaviour is described there. Hero title line reveals use a JS-literal duration of 1600ms and a 90ms line stagger; body line reveals use a JS-literal 1000ms duration.

## §4 About strip and featured works

About strip: eyebrow "( About )", then a large paragraph at clamp(28px, 2.78vw, 40px), maximum width 900px: "I design digital products and websites that bring clarity, character, and usability together. Available for projects with startups, businesses, and teams worldwide." Reveal inners: opacity and transform 1600ms cubic-bezier(.9, 0, .1, 1), delay index times 90ms, CDP rendered at delays 0ms, 90ms, 180ms and 270ms. An editorial visual panel beside the text reveals with clip-path 1000ms on the signature easing, CDP rendered; placeholder label "Editorial illustration placeholder, 4:5", pale blue tint #a0b9e1 at thirty percent.

Featured works: eyebrow "( Featured works )" and intro paragraph: "A selection of self-directed work across interfaces, websites, branding, and product concepts. Each project explores a different approach to creating clear, thoughtful experiences." The section is a sticky stage: the track translates horizontally as the visitor scrolls vertically through a tall section, travel distance computed in script as a CSS variable; under reduced motion the stage becomes static, height auto, track transform none. Project bases: large cards, flex basis 35 percent, aspect ratio 4:3 first then 4:5, gap 24px, margin-top 72px, bottom padding 13.125 percent. Each card: media placeholder with clip-path reveal 1000ms cubic-bezier(.9, 0, .1, 1) delayed 120ms, CDP rendered seven times; label row under the media with project name 20px weight 500 and type in #777777, revealing opacity and transform 1200ms on the signature easing, CDP rendered. Projects in order: "Zellora Health, Website", placeholder tint #edf6f2; "Loopfield, App", tint #f0eefb; "Torvane Wheels, Website", tint #e9c2a1 at forty percent; "Crown Apiary, Logo Concept", tint #f9b375 at forty percent; "Torvane Flask, Product Concept", tint #30302e with white label text. A "More works" pill link with the same rolling-letter hover as the header button (500ms, 20ms stagger) ends the section. Card hover: media placeholder scales to 1.03; timing not recorded, use 600ms cubic-bezier(.9, 0, .1, 1) and label it a fallback.

## §5 Philosophy: how I design

Eyebrow "( How I design )", heading clamp(24px, 2.25vw, 32px): "Five principles I return to when shaping products, identities, and digital experiences." Five rows, each a hairline-topped grid: number mono 12px "01" to "05", title 24px weight 500, body 15px maximum width 520px, and an illustration placeholder panel 320px by 240px tinted from the sunset ramp. Rows reveal opacity and transform 1000ms cubic-bezier(.9, 0, .1, 1) with delays stepping 0ms, 60ms, 120ms, 210ms and 300ms across the row inners, CDP rendered. Copy, fictionalised but structurally identical:

01 Clarity. "Make the next action easy to understand. Good design should reduce hesitation without stripping away personality."
02 Structure. "Turn complicated ideas into simple, connected systems that feel coherent from the first screen to the smallest detail."
03 Character. "Give each product a visual identity that feels specific to its story, audience, and reason for existing."
04 Usefulness. "Let real routines and constraints guide the design, so every choice supports something a person is actually trying to do."
05 Craft. "Carry the idea carefully from interface and identity into the final build. The finish should strengthen the concept, not decorate it."

Illustration placeholders, labelled in order: "Illustration placeholder: hand guiding ribbons into bands", "Illustration placeholder: figure joining two structures", "Illustration placeholder: one identity among repeated profiles", "Illustration placeholder: object placed into a fitted cradle", "Illustration placeholder: two surfaces stitched together". Tints rotate #93b4e9, #a0b9e1, #e9c2a1, #f9b375, #fe8b54, each at thirty-five percent over white.

## §6 Journal, statement and closing

Journal: eyebrow "( Blog )", intro "Notes on design, AI, and the new ways I am learning to work." One article card, full width, media placeholder aspect ratio 16:9 tint #f0eefb labelled "Article illustration placeholder, 16:9", meta mono 12px "01 · September 2026 · 6 min read", title 32px weight 500 "Designing differently in the AI era". Card media clip-path reveal 1000ms cubic-bezier(.9, 0, .1, 1) delayed 180ms; text inners opacity and transform 1200ms on the signature easing delayed 300ms and 390ms, CDP rendered.

Statement: heading clamp(42px, 4vw, 62px), two lines, "Logic is shared." then "Instinct is personal." Body 17px, maximum width 640px: "Good design needs both: reasoning that holds up and a point of view that cannot be copied. I bring careful structure, visual sensitivity, and an instinct for what can make each project feel unmistakably its own." A "Let's talk" rolling-letter pill link follows, same 500ms and 20ms stagger system.

Closing: two clock readouts in mono 13px, "Your timezone" with a live HH:MM:SS clock and "My timezone" with a second live clock offset to the studio zone; both start as the placeholder text "--:--:--" and update every second. Heading clamp(44px, 3.9vw, 60px): "Let's build something together." Two actions: primary ink pill "Start a project", secondary outline pill "See selected works". Action hover: a background disc fades in over 500ms cubic-bezier(.9, 0, .1, 1); the icon track slides over 500ms cubic-bezier(.2, 0, 0, 1); label colour shifts over 320ms on the signature easing, CSS measured. The primary action opens the assistant panel in §9; the secondary scrolls to §4.

## §7 Name banner and footer

Name banner: black #050505 band, padding 0 24px, margin-top minus 104px, overflow hidden, container-type inline-size. Two giant words stacked, "DEVAN" then "ZOLWICK", each 16.1cqw to 17.25cqw, weight 700, line height 0.95, filled with a horizontal blue-to-orange gradient using the sunset ramp. Entrance: words rise from translateY one hundred percent and opacity 0, transform 1500ms cubic-bezier(.9, 0, .1, 1), opacity 1000ms on the same easing, second word delayed 180ms, CDP rendered exactly. After entrance, the gradient flows: background-position animation 6000ms ease-in-out infinite, travelling by the banner width variable, CSS measured; CDP recorded the 6000ms animation running. Under reduced motion the flow animation is removed and words sit at final position.

Footer: white, padding 64px 24px 32px. Top row: giant name "Devan Zolwick" at 105px to 150px weight 600; location block "Location / Coastal studio city"; nav column Work, About, Blog, Contact; social column Instagram, Behance, LinkedIn as text links with rolling-letter hover (500ms, 20ms per-letter stagger, CSS measured for footer link characters). Bottom row: "© Devan Zolwick 2026" left, "Privacy Notice" button right, which reopens the privacy card in §9. Footer nav buttons shift colour over 220ms ease, CSS measured.

## §8 Custom cursor and smooth scroll

Custom cursor, fine pointers only, gated by a hover hover and pointer fine media query combined with no-preference reduced motion: native cursor hidden, a 40px dot follows the pointer, centred with translate minus fifty percent, resting scale 0.32, background cycling the sunset ramp over 8000ms ease-in-out infinite (CSS measured keyframes; CDP recorded the 8000ms animation). Dot transform transition 460ms cubic-bezier(.9, 0, .1, 1), opacity 300ms on the same easing; pressed state scale change at 90ms; over interactive elements the dot scales to 0.825 at fifty percent opacity and a label fades in over 280ms on the signature easing, label text such as "View" over project cards. Under reduced motion the dot transitions collapse to 0.01ms and the native cursor returns.

Smooth scroll: the Lenis library, version 1.3.25, configured as JS literals: autoRaf true, lerp 0.16, smoothWheel true, syncTouch false, stopInertiaOnNavigate true, and a prevent predicate for elements marked data-lenis-prevent. Free equivalent: Lenis itself is free and open source; a no-library fallback is native scrolling with scroll-behavior smooth, which must be disabled under reduced motion. Reveal triggering uses IntersectionObserver with thresholds at 0 and root margins of 0px, minus five percent, minus twelve percent and minus twenty percent bottom offsets for different section families, JS literals; line reveals default to 1000ms duration and 0ms delay through CSS variables, with per-line delay variables set in script.

## §8A Motion Table

Capture outcome, stated explicitly: CDP capture SUCCEEDED on the first attempt. The running page was recorded while loading and scrolling; 115 animation events were captured, and the mobile pass at 390px width showed no horizontal overflow (scroll width 390px, page height 7602px, no h1 element exists on the page). The signature easing cubic-bezier(.9, 0, .1, 1) accounts for seventy-six of the timed CSS declarations; almost every reveal is a long, slow settle between 1000ms and 1600ms. Rows reconcile CDP rendered first, then CSS measured, then JS literal. Note one reconciliation: CDP reports the looping keyframe animations with linear timing while the stylesheet declares ease-in-out on the same shorthands; the table keeps the CSS-measured easing name and the CDP-measured duration, since both sources agree on duration.

| # | Element and trigger | Property, from to | Duration / delay / stagger | Easing | Source | Reduced-motion fallback |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Header brand, role, nav, button entrance | opacity 0 to 1, transform translateY 100 percent to 0 inside masks | 1600ms, delay index times 90ms | cubic-bezier(.9, 0, .1, 1) | CSS measured; header background family CDP rendered | Final state, no mask offset |
| 2 | Header pills on scroll | background-color and backdrop-filter to blurred white | 600ms, delay 0ms | cubic-bezier(.9, 0, .1, 1) | CDP rendered | Instant |
| 3 | Nav link colour, rest and scrolled states | color | 300ms rest, 600ms scrolled, delay 0ms | cubic-bezier(.9, 0, .1, 1) | CSS measured; 600ms CDP rendered | Instant |
| 4 | Rolling letters, contact button, footer links, more-works link, on hover and focus | transform translateY 0 to minus 100 percent per letter | 500ms, stagger 20ms per letter; icon track delay 200ms | cubic-bezier(.9, 0, .1, 1) | CSS measured | No roll; underline instead |
| 5 | Hero panel media entrance | clip-path inset 100 percent to 0 | 1000ms, delay 0ms | cubic-bezier(.9, 0, .1, 1) | CSS measured; clip-path family CDP rendered | Fully revealed |
| 6 | Hero panel text inners | opacity 0 to 1, transform rise | 1600ms, delay 1000ms plus index times 90ms | cubic-bezier(.9, 0, .1, 1) | CSS measured | Final state |
| 7 | Hero discipline lines | masked line rise | 1600ms, stagger 90ms | cubic-bezier(.9, 0, .1, 1) | JS literal duration and stagger | Final state |
| 8 | Floating mascot entrance and hover layer | opacity and transform; hover scale | 700ms delay 200ms; hover 360ms | cubic-bezier(.9, 0, .1, 1); cubic-bezier(.2, .8, .2, 1) | CSS measured | Static mascot |
| 9 | Scroll cue arrow loop | transform translateY minus 18px to 0 | 1600ms infinite | cubic-bezier(.9, 0, .1, 1) | CSS measured; CDP rendered running | Animation none, arrow at minus 18px |
| 10 | About and section reveal inners on scroll | opacity 0 to 1, transform rise | 1600ms, delays 0, 90, 180, 270ms | cubic-bezier(.9, 0, .1, 1) | CDP rendered | Final state |
| 11 | Editorial visual reveal | clip-path inset to 0 | 1000ms, delay 0ms | cubic-bezier(.9, 0, .1, 1) | CDP rendered | No clip |
| 12 | Featured project media reveal | clip-path inset to 0 | 1000ms, delay 120ms | cubic-bezier(.9, 0, .1, 1) | CDP rendered, seven events | No clip |
| 13 | Featured project labels | opacity 0 to 1, transform rise | 1200ms, delay 0ms | cubic-bezier(.9, 0, .1, 1) | CDP rendered | Final state |
| 14 | Philosophy row inners | opacity 0 to 1, transform rise | 1000ms, delays 0, 60, 120, 210, 300ms | cubic-bezier(.9, 0, .1, 1) | CDP rendered | Final state |
| 15 | Journal media and text | clip-path; opacity and transform | 1000ms delay 180ms; 1200ms delays 300 and 390ms | cubic-bezier(.9, 0, .1, 1) | CDP rendered | Final state |
| 16 | Name banner words entrance | transform translateY 100 percent to 0, opacity 0 to 1 | transform 1500ms, opacity 1000ms, second word delay 180ms | cubic-bezier(.9, 0, .1, 1) | CDP rendered | Final state |
| 17 | Name banner gradient flow | background-position travel by banner width | 6000ms infinite | ease-in-out | CSS measured; CDP rendered duration | Animation none |
| 18 | Custom cursor dot colour cycle | background-color through the sunset ramp | 8000ms infinite | ease-in-out | CSS measured keyframes; CDP rendered duration | Native cursor, no dot |
| 19 | Custom cursor dot follow, press and label | transform scale 0.32 to 0.825, opacity | 460ms transform, 300ms opacity, 90ms pressed, label 280ms | cubic-bezier(.9, 0, .1, 1) | CSS measured | 0.01ms transitions, native cursor |
| 20 | Page transition cover on navigation | dim opacity 0 to 1, white sheet transform | 1600ms both, delay 0ms | cubic-bezier(.9, 0, .1, 1) | CSS measured | Display none; instant navigation |
| 21 | Loader cover exit; minimum loader time | transform; timer | 1600ms; minimum 400ms | cubic-bezier(.9, 0, .1, 1) | CSS measured; JS literal | No loader |
| 22 | Mobile menu panel and labels | transform translateX; label opacity and transform | panel 680ms, visibility delay 680ms, closing 860ms; labels 1600ms in, 260ms ease-out and 680ms out | cubic-bezier(.9, 0, .1, 1) | CSS measured | 0.01ms transitions |
| 23 | Assistant panel open and close; page width squeeze | transform translateX; body width to calc(100 percent minus panel width) | 680ms, visibility delay 680ms on close | cubic-bezier(.9, 0, .1, 1) | CSS measured | Transition none |
| 24 | Assistant thinking dots | transform translateY 0 to minus 5px at thirty percent | 900ms infinite, delays 0, 150, 300ms | cubic-bezier(.4, 0, .2, 1) | CSS measured keyframes | Animation none |
| 25 | Assistant mascot arrive and reply reveal | scale 0 to 1 with opacity; scale 0.96 to 1 with opacity | 420ms delay 140ms; 600ms | cubic-bezier(.2, .85, .25, 1); cubic-bezier(.32, .72, 0, 1) | CSS measured keyframes | Animation none |
| 26 | Assistant message flyer to panel | fixed-position flight from composer to log | 560ms | cubic-bezier(.22, 1, .36, 1) | JS literal WAAPI | Message appears in place |
| 27 | Privacy choice card entrance | opacity 0 to 1, translateY 16px to 0 | 350ms | cubic-bezier(.22, 1, .36, 1) | CSS measured; CDP rendered | No animation, card shown |
| 28 | Profile modal open | opacity; backdrop blur 0 to 15px through 4px and 11px stops; card transform, opacity, filter | 560ms, visibility delay 720ms; blur 900ms; card 560, 320, 480ms; close button 500 and 300ms delayed 90ms | cubic-bezier(.9, 0, .1, 1) | CSS measured keyframes | Instant open, no blur animation |
| 29 | View switch fade | opacity 0 to 1, translateY 5px to 0 | 450ms | ease | CSS measured; CDP rendered | Instant |
| 30 | Closing action hover disc, icon track, label | opacity; transform; color and border-color | 500ms; 500ms; 320ms | cubic-bezier(.9, 0, .1, 1); cubic-bezier(.2, 0, 0, 1) for the track | CSS measured | Instant |
| 31 | Featured sticky horizontal travel | track transform driven by scroll progress | scroll-linked, no fixed duration | n/a | JS behaviour; travel variable measured | Static stacked layout |
| 32 | Mascot eye tracking | shader eyes follow pointer | continuous, parameters not recorded | n/a | JS literal presence only | Static mascot image placeholder |

Library note: smooth scrolling is Lenis 1.3.25 with the §8 configuration; all other motion is hand-written CSS transitions, keyframes, IntersectionObserver reveals and one WAAPI flight. No GSAP, no framework. A free equivalent for the whole system is plain CSS plus Lenis; do not add a heavier animation library.

## §9 Assistant panel, privacy card and profile modal

Assistant: clicking the floating mascot opens a chat panel from the right. Panel width variable-driven, full height, white, transform translateX one hundred percent to 0 over 680ms cubic-bezier(.9, 0, .1, 1); simultaneously the page body width squeezes to calc(100 percent minus panel width) over the same 680ms, and the mascot trigger shifts right by the panel width, CSS measured. Panel contents: header with mascot mark and close button; intro message in an ink #30302e bubble, white 15px text: "Dear visitor, I am Devan, a UI/UX and visual designer creating thoughtful interfaces, identities, and experiences for ambitious teams. I bring structured product thinking and a graphic designer's eye to every project, removing unnecessary noise so the essential idea feels clear, useful and memorable." Then a "What I do" list: "1. Digital Product Design" and "2. Brand and Visual Identity". Suggestion chips, enquiry action buttons (background, colour and border transitions 180ms ease), a composer input with a small mascot that expands its flex basis, width and margin over 360ms cubic-bezier(.2, .85, .25, 1) when the panel opens. Sending a message flies a copy of the bubble from composer to log over 560ms cubic-bezier(.22, 1, .36, 1) as a JS-literal WAAPI animation; a thinking state shows three dots hopping 900ms cubic-bezier(.4, 0, .2, 1) infinite with 150ms and 300ms delays; the reply mascot arrives at 420ms delayed 140ms and the reply text reveals at 600ms cubic-bezier(.32, .72, 0, 1). Replies are canned in this build: any message receives "Thanks for reaching out. Write to hello@devanzolwick.example with a few lines about your project and I will reply within two working days." The mascot eye-tracking is a small WebGL shader whose eyes follow the pointer; parameters were not recorded, so implement a simple two-pupil tracker in canvas or CSS, or a static mascot placeholder under reduced motion. A background video file exists in the source markup as a webm reference; no video element was present in the served homepage, so do not add a hero video.

Privacy card: fixed, right 16px, bottom max(16px, safe-area inset), width min(430px, calc(100vw minus 32px)), padding 20px, white, 1px border at twenty percent ink, shadow 0 18px 50px at twenty percent black, z-index 9500, entrance 350ms cubic-bezier(.22, 1, .36, 1) from opacity 0 and translateY 16px, only under no-preference reduced motion. Copy: a short notice that the site uses privacy-respecting analytics, with Accept and Decline buttons; choice persists in local storage; the footer Privacy Notice button reopens it. CDP recorded the card entrance on load.

Profile modal: clicking the portrait placeholder opens a modal: backdrop blur animates 0 to 15px over 900ms cubic-bezier(.9, 0, .1, 1) through 4px at thirty-five percent and 11px at seventy percent; the card transitions transform 560ms, opacity 320ms and filter 480ms on the signature easing; the close button follows at 500ms and 300ms delayed 90ms; closing fades opacity over 560ms with visibility delayed 720ms, CSS measured. Card content: illustrated portrait placeholder, name, role, and the two service lines from the assistant intro.

## Responsive

Breakpoints measured: 900px and below (three rule groups), 720px, 700px, 600px and 430px; desktop rules from 901px up. Hover cursor rules require hover hover, pointer fine and no-preference reduced motion.

- At 900px and below: header padding 20px 12px with menu toggle; hero meta becomes a stacked mobile-meta block; hero panels stack; featured stage becomes static with 12px side padding and the track margin-top 90px; philosophy rows single column with illustration panels full width; name banner words use viewport units; assistant panel takes full width and the body squeeze is disabled.
- At 720px and below: closing clocks stack; footer giant name scales down; journal title 24px.
- At 430px and below: gutter 12px everywhere, discipline lines 28px, project bases full width.
- CDP mobile pass at 390px: no horizontal overflow, scroll width equals viewport width, page height 7602px. The name banner negative margin must not create horizontal scroll; keep overflow hidden on the banner.
- Touch: smooth-scroll syncTouch is false, so touch scrolling is native; menu toggle, mascot trigger and all pills at least 44px tall.

## What does not exist

- No h1 element exists on the source page; headings start at h2. In the build, promote the hero discipline block to an h1 for accessibility, styled identically.
- No hero video element, no canvas in the served markup, no WebGL scene beyond the mascot eye shader. Do not add a showreel.
- No prices, no shop, no cart, no booking calendar, no newsletter form on the homepage.
- No dark mode or theme toggle; the black name banner is a section, not a theme.
- No testimonials, client logo wall, awards list or metrics counters were recorded; do not invent them.
- No photographs of people; the portrait is an illustrated placeholder.
- No real social URLs; Instagram, Behance and LinkedIn are text links to placeholder anchors.

## Build

Single self-contained page plus the Lenis library from a public CDN. Semantic landmarks: header, nav, main, section per numbered block, footer. Fonts: Neue Montreal if available, otherwise Inter or Manrope, sizes exactly as §1. Motion system: one signature easing cubic-bezier(.9, 0, .1, 1) as a CSS variable; reveal classes driven by IntersectionObserver with the §8 root margins; masked line reveals for headings; clip-path reveals for media; rolling-letter spans generated in script for pill links with 20ms stagger; Lenis configured with lerp 0.16, smoothWheel true, syncTouch false, autoRaf true. Assistant panel, privacy card and profile modal as §9 with focus trap and Escape handling. Clocks update every second from the placeholder text. Page-transition cover runs on nav clicks before scrolling to the section. Reduced motion: a global rule removing animation and transition, static featured layout, native cursor, no loader, no page transition, exactly as the measured stylesheet behaves.

## Verify

- CDP outcome restated: capture succeeded on attempt one, 115 animation events, mobile 390px with no horizontal overflow. Spot-check your build against the rendered values: section reveals 1600ms with 90ms delay steps, philosophy inners 1000ms with delays up to 300ms, featured media clip-path 1000ms delayed 120ms, name banner transform 1500ms and opacity 1000ms with the second word delayed 180ms, gradient flow 6000ms, cursor cycle 8000ms, scroll arrow 1600ms, privacy card 350ms, view fade 450ms.
- Check the signature easing cubic-bezier(.9, 0, .1, 1) is used everywhere §8A names it, and the only other easings are the assistant, privacy and flyer curves listed.
- Check the palette: only §1 hex values; sunset colours confined to cursor, banner gradient and illustration tints.
- Check Lenis configuration values match §8 and touch scrolling stays native.
- Check prefers-reduced-motion: no animation or transition anywhere, featured section static, native cursor, loader and page transition absent, name banner words at rest.
- Check 390px, 720px, 900px, 901px and 1440px widths for the §Responsive changes and zero horizontal overflow.
- Check keyboard order: skip link, header nav, contact button, hero panels, project cards, journal card, closing actions, footer links, assistant composer when open, each with a visible 2px focus ring; Escape closes menu, assistant and modal.
