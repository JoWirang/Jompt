---
title: Talvera Studio
sourceUrl: https://redomedia.co
siteType: Agency & Studio
author: agot
tags: design agency, dark editorial, split-text hero, testimonial marquee, spring motion
---

# Talvera Studio

## Role

You are a senior front-end engineer and motion designer building a one-page marketing site for Talvera Studio, a fictional design and marketing partnership for ambitious founders and business leaders. Reproduce the layout, typography, colour, section order, interactive states and motion timing specified below. Every brand, person, client, project, figure and sentence in the build is invented for this page. Where a motion value is labelled not recorded, implement the stated behaviour with the stated fallback timing and never present that fallback as a measured value.

## Goal

Build one long, dark, editorial landing page. It opens with a fixed slim navigation bar and a full-viewport hero whose headline is set in three stacked lines with an italic serif accent line, a live local-time chip, and a scroll cue. A split-character manifesto paragraph follows, then a trusted-by count, a three-card "where are you in your journey" selector, six numbered service rows with long capability lists, a call-to-action band, five featured-work cards, a client wordmark strip, a dense wall of partner testimonials, a two-founder section, three animated stat counters, a closing contact block with a copy-email control, and a compact footer. The visual language is near-black panels (#0F0F0F and #141414), white display type, warm cream (#EAE7E0) secondary surfaces, a signal red accent (#FF2C32, deepened to #B30000), and pill-shaped controls. Motion is spring-based throughout: long, soft, zero-bounce springs drive entrances, while short springs drive hovers and taps. There is no video anywhere on the page; all imagery is labelled placeholder boxes.

## Rules

- Fictionalise everything: the studio is Talvera Studio, wordmark "Talvera." with a full stop. Every founder, client, project, testimonial author, company and figure is invented. No real names, logos, photographs of people, or copied sentences may appear anywhere, including alt text, aria labels, hash routes and code comments.
- Money, if mentioned at all, is written in words only, for example forty-eight thousand US dollars, with no currency symbols and no currency code literals anywhere.
- Email addresses and links use the .example domain, for example hello@talverastudio.example, and an .example address is never the final token of a sentence; always follow it with a word or a closing bracket.
- No telephone numbers anywhere. No street address; a fictional city name may appear only inside the hero time chip as a three-letter code.
- All photography is a labelled placeholder box, for example a 4:3 box labelled "Placeholder image, brand identity spread". Avatar slots are initials in coloured circles, never a photograph of a person.
- The page is self-contained: no external images, no external video, fonts from a public font service are allowed, and no reference to any tool, file path or capture process appears in the page or its copy.
- Motion values carry a source label in the motion table in section 8A. Implement measured and rendered values exactly; for not recorded rows use the fallback timing given and keep the same trigger, property and from-to values.
- Respect prefers-reduced-motion throughout: split-character reveals, spring entrances, the testimonial marquee, the grain overlay and the counters all resolve to their final state immediately, as detailed per row in section 8A.
- Anchor navigation is smooth-scrolled; the three in-page anchors are services, work and reviews, plus a mobile-only reviews anchor variant.

# Replica Specification

## §1 Palette and type

Palette, measured from the served styles and inline styles:

- Page and panel near-blacks: #0F0F0F is the dominant panel background, #141414 the second panel tone, #000000 the deepest ground, with #121111, #1A1A1A, #1A1C1D, #18181B, #09090B and #27272A as raised-card and border steps, and #2A2A2A for hover fills.
- Text on dark: #FFFFFF primary, white at 20 percent opacity for hairline borders, white at 10 percent opacity for faint fills, #E5E5E5 and #D4D4D8 for secondary text, #5A5A5A for muted captions.
- Warm cream: #EAE7E0, used for light section grounds and borders at 30 percent opacity (#EAE7E04D).
- Signal red accent family: #FF2C32 primary accent, #B30000 deep red, #CC0000 mid red, #FF9D9D and #FFDADA pale red tints for chips and glows.
- Secondary accents used sparingly in project-card art direction: sky #33AAFF with pale sibling #99EEFF, orange #FA6800 and #FF4400, lime #E6FF99, mint #99FFA7, violet #9C99FF.
- Selection colour and focus ring: #FF2C32 on #0F0F0F, 2px solid with 2px offset.

Type, measured from the served font stacks and inline sizes:

- Display sans: a tight grotesque in the Inter Display family, weights 400 to 600, letter-spacing -0.02em to -0.04em at display sizes. Free alternative: Inter from a public font service, same weights.
- Italic serif accent: an editorial serif italic in the Times style, used for single accent words inside headlines and for testimonial pull words. Free alternative: STIX Two Text italic.
- Body sans: Inter, 14px to 20px, line-height 1.4 to 1.6.
- Mono micro-labels: a neutral mono for the time chip, index numbers and tag chips, 12px, uppercase, letter-spacing 0.08em. Free alternative: Roboto Mono.
- Measured size steps across breakpoints: hero headline 64px at wide desktop, 56px at desktop, 46px at tablet, 42px at 390px mobile width; section headlines 56px down to 32px; card titles 32px, 26px and 20px; body 18px, 16px and 14px; micro-labels 12px. The 64, 56 and 46 steps are three breakpoint variants of the same headline elements, not three different headlines.
- Radii: 8px, 12px and 16px cards, 4px chips, and 2000px full pills for buttons and tags.
- Breakpoints, measured: up to 809.98px mobile, 810px to 1439.98px tablet and laptop, 1440px to 1699.98px desktop, 1700px to 2399.98px wide, 2400px and above extra wide. Content max width grows with each step; side padding is 20px mobile, 40px tablet, 64px desktop.

## §2 Header navigation

A fixed header, full width, height 64px desktop and 56px mobile, transparent over the hero and gaining a #0F0F0F background at 80 percent opacity with a 12px backdrop blur once the page scrolls past 24px; that scroll-state change itself is not recorded, so use a 300ms ease-out background and blur transition as the fallback. Left: the wordmark "Talvera." in 20px semibold white, the full stop in #FF2C32. Centre-right: three text links, Services, Featured Work and Reviews, 14px medium white at 80 percent opacity, rising to full opacity on hover. Right: a pill button "Get In Touch", white background, #0F0F0F text, 14px medium, padding 10px 20px, radius 2000px, linking to the contact block. The same header markup exists in three breakpoint variants; build one responsive header instead. On mobile the three links collapse behind a menu button; the mobile menu panel behaviour is not recorded, so implement a full-screen #0F0F0F panel whose links fade and rise 16px with a 1000ms zero-bounce spring, staggered 80ms per link, closing on link tap or on the close button, with focus trapped while open. Nav link hover uses the spring in row 9 of section 8A; the pill button scales to 1.03 on hover and 0.97 on tap with the tap spring in row 10.

## §3 Hero

Full viewport height, minimum 720px desktop, ground #000000 with a faint radial red glow (#B30000 at 18 percent opacity, blurred 120px) low in the frame and an animated film-grain overlay above everything at 5 percent opacity (row 6 of section 8A). Layout: headline block left-aligned in the lower two-thirds, a time chip top-right under the header, and a scroll cue bottom-left.

- Eyebrow chip: mono 12px uppercase, text "Design and marketing partners" inside a 1px white-at-20-percent pill, padding 6px 12px.
- Headline, three lines, 64px desktop stepping to 42px mobile, line-height 1.02, white: line one "Imagine a space", line two "between vision and impact" with the word "impact" in italic serif, line three in italic serif at 70 percent opacity, "that is where we thrive." Each line is masked by an overflow-hidden wrapper and rises from translateY(110 percent) to 0 with the long hero spring in row 1 of section 8A; the three lines are delayed 0ms, 200ms and 1200ms respectively, exactly as rendered.
- Sub-paragraph, 18px, white at 70 percent opacity, max width 520px: one invented sentence about crafting brand identities, narratives and digital experiences that keep pace with ambition. It fades from opacity 0 with the 2000ms spring in row 2.
- Time chip: mono 12px, a red dot pulsing beside text in the form "9:41 AM" over "VEL, fictional studio time", updating once per minute from the visitor clock. The chip container carries the 10000ms rendered animation in row 3; implement it as a slow 10000ms linear drift of the glow behind the chip, not as a text animation.
- Scroll cue: the words "Scroll to Explore" in 14px medium with a 24px down-arrow icon, bottom-left, bouncing gently; the bounce timing is not recorded, so use translateY 0 to 6px to 0 over 1600ms ease-in-out infinite as the fallback, and fade the cue out after the first 120px of scroll over 300ms.
- A row of fourteen small character spans inside the hero eyebrow area animates at 800ms with a 400ms delay (row 4); implement this as the eyebrow text revealing character by character, each character from opacity 0 and translateY(8px), all starting together after the 400ms delay, no per-character stagger, because the rendered events share one delay.

## §4 Manifesto and trusted-by count

A cream #EAE7E0 section, padding 120px vertical desktop, 72px mobile. One large paragraph, 46px desktop, 32px tablet, 24px mobile, #141414, max width 1100px, split into individual character spans. As the section scrolls into view each character transitions from opacity 0.15 to opacity 1 in reading order, scrubbed by scroll progress rather than by time; the scrub mapping is not recorded, so implement it as scroll-linked: character opacity equals clamp of section progress mapped across the character index, with no easing, and the whole paragraph fully opaque by the time the section top reaches 30 percent of viewport height. Under reduced motion every character is opacity 1 immediately. Below the paragraph, a count block: "Trusted by 60+ Organizations" set as "Trusted by" 20px, "60+" 64px semibold, "Organizations" 20px, with a row of eight fictional client wordmarks in #5A5A5A at 40 percent opacity, text only, no logos. The count number does not count up in this section; it is static text.

## §5 Journey selector

Dark section, ground #0F0F0F, padding 120px vertical. Headline two lines, 56px: "Where are you" then "in your journey?" with "journey" in italic serif. Three cards in a row on desktop, stacked on mobile, each #141414, radius 16px, padding 32px, 1px border white at 10 percent opacity:

- Card one, index "(01)", title "Going Zero to One", body one invented sentence about navigating a new business unit, a new venture, or a new market.
- Card two, index "(02)", title "Scaling from One to N", body about having achieved product and service market fit and scaling to new heights.
- Card three, index "(03)", title "Need Quick Solutions", body about knowing exactly what is wanted and needing a team that can step in quickly.

Each card carries a small placeholder image box, 16:10, labelled with the card title, at 50 percent opacity until hover. Hover: card background lifts to #1A1A1A, border to white at 20 percent, image opacity to 1, and the card translates up 4px, all on the hover spring in row 9. Cards enter on scroll with the 1000ms zero-bounce spring in row 7, from opacity 0 and translateY(32px), staggered 120ms per card; the stagger value is a fallback, the 1000ms spring itself is measured in the code. Clicking a card scrolls to the services section; no card is preselected and there is no selected state.

## §6 Services

Anchor id services. Dark section continuing the #0F0F0F ground. Header row: headline "With Our Services" 56px with "Services" in italic serif, and right-aligned supporting line 18px white at 70 percent: "We help you achieve more at every stage of business growth". Six numbered rows, each a full-width band separated by a 1px white-at-10-percent hairline, padding 40px vertical, grid: index "(01)" mono 14px red, title 32px semibold, capability list in two columns of 16px white-at-80-percent items, and a 40px circular arrow button at the right edge:

- (01) Brand Strategy: Brand Positioning, Logo Design, Brand Guidelines, Pitch Decks, Packaging Design, Brand Revamps.
- (02) Websites: Website Design and Development, Web Apps and Platforms, Web Revamps, Conversion Rate Optimisation, Search Engine Optimisation, Website Management.
- (03) Product Design: User Research and Analysis, UX Audits, Minimum Viable Product Planning and Design, Interface Design and Prototyping, Product Management.
- (04) AI-Powered Solutions: AI Applications, Agentic AI Orchestration, Software Products, AI Chatbots, AI Automations, Intelligent Integrations.
- (05) Motion Design: Motion Graphics, Explainer Videos, Brand Launch Videos, Interactive Presentations.
- (06) Full-stack Marketing: Marketing and Growth Strategy, Emails and Newsletters, Copywriting, Technical Content Writing, Campaigns, Social Media Management, Community, Events and Podcasts, Strategic Partnerships, Personal Brand Management.

Rows are not accordions; every capability is visible without interaction. Hover on a row shifts the title 8px right and fills the arrow circle #FF2C32 with a white arrow, on the hover spring in row 9. Rows enter on scroll from opacity 0 and translateY(24px) with the 800ms zero-bounce spring in row 8, staggered 80ms per row as a fallback. Below the rows, a call-to-action band: centred 32px line "Build Your Vision With Us" and a white pill button "Start a project" linking to the contact block, scaling 1.03 on hover and 0.97 on tap (row 10).

## §7 Featured work

Anchor id work. Cream #EAE7E0 section, padding 120px vertical. Headline "Featured Work" 56px #141414 with "Work" in italic serif, supporting line "We have transformed bold ideas into tangible realities" 18px #5A5A5A. Five project cards in an asymmetric grid: two large cards in the first row, three smaller in the second, gap 24px, stacking to one column on mobile. Each card: a labelled placeholder image box (4:3 large, 16:10 small), a one-line invented project summary in 20px medium #141414, and tag chips, 12px mono uppercase inside 1px #141414-at-20-percent pills. The five invented projects:

- "Minimum viable product design for a job marketplace startup", tags Product Design and Website.
- "Brand identity design for a newly merged AI venture", tags Brand Strategy, Merchandise and Pitch Decks.
- "Brand revamp to empower a locker network global expansion", tags Brand Identity.
- "Web design for a marketing technology company", tags Website and Creative Direction.
- "Strategic design and marketing for an exam-preparation platform", tags Marketing, Brand Identity and Product Design.

Hover: the placeholder box scales its inner label layer to 1.04 and the card lifts 4px with a soft shadow, on the hover spring in row 9; the whole card is a link to a fictional case-study route in the form /work/project-one, which may be a dead anchor in this one-page build but must keep the link semantics and a visible focus ring. Cards enter on scroll from opacity 0, translateY(40px) and filter blur(8px) to opacity 1, translateY(0) and blur(0), with the 1200ms spring and 50ms delay in row 11. Above the testimonial section, a strip reads "Trusted by revolutionary startups and global organizations" in 20px, followed by eight fictional wordmarks in text.

## §8 Testimonials

Anchor id reviews, with a mobile anchor variant id mobile-reviews on the same section. Dark ground #0F0F0F, padding 120px vertical. Headline three lines, 56px: "Hear From", "Our", "Partners", with "Partners" in italic serif; supporting line "With over 60 clients served, here is what they have to say", 18px white at 70 percent. Fourteen testimonial cards, each #141414, radius 16px, padding 28px, containing: a quote in 16px white at 90 percent, two to four invented sentences praising professionalism, responsiveness and clarity; an author row with an initials avatar circle 40px, an invented author name in 14px semibold, and an invented role and company in 14px white at 60 percent "Founder, Brindle and Co". No real person, company or quote may be used.

Layout and motion: on desktop the cards form a horizontally auto-scrolling marquee track, two identical lists back to back inside an overflow-hidden viewport, translating from 0 to -50 percent over 26200ms linear infinite (row 5, rendered). Hover pauses the marquee. On mobile the marquee becomes a single-column stack with no auto-scroll. The marquee list element is a ul; keep that semantics. Under reduced motion the track is static and horizontally scrollable by hand. Cards also fade in on first scroll into view with the 700ms spring in row 12, from opacity 0 and translateY(24px); once the marquee is running this entrance must not restart on loop.

## §9 Founders and stats

Cream #EAE7E0 section. Intro line 20px #141414: an invented sentence about two founders who are always up for a good coffee chat. Two founder cards side by side, stacking on mobile: a labelled placeholder portrait box 3:4, never a photograph of a person, name in 32px semibold split across two lines, role in 16px #5A5A5A, and two text links, LinkedIn and Instagram, pointing at fictional profiles on the .example domain, for example talverastudio.example/founder-one (never sentence-final). Invented founders: "Maren Quill", Co-Founder and Head of Marketing; "Devon Ash", Co-Founder and Head of Design. Hover on a founder card lifts it 4px on the hover spring in row 9.

Stats band below, three columns on #141414, radius 16px, padding 40px: a large number 64px white, a label 20px, and a supporting sentence 16px white at 70 percent. Invented figures: "9" Years of Experience, "140" Projects Delivered, "18" Industries Impacted, each with one invented supporting sentence about solving complex product, design and marketing challenges across sectors such as AI, finance, fashion, gaming, education and manufacturing. Numbers count up from 0 when the band enters the viewport; the counter timing is not recorded, so use 1600ms with cubic-bezier(0.22, 1, 0.36, 1) as the fallback, integer steps, and set the final value immediately under reduced motion. A closing line in italic serif 32px: "That is our story" followed by "Let us reimagine yours" with "reimagine" in italic serif.

## §10 Contact and footer

Dark ground #000000, padding 120px vertical, centred. Headline "Get In Touch" 64px desktop, 42px mobile, with "Touch" in italic serif. Below, an email copy component: the address hello@talverastudio.example shown in 20px mono inside a pill with a copy icon button; clicking copies the address and swaps the label to "Copied" for 2000ms, then back. The copy confirmation timing is not recorded; 2000ms is the fallback. A white pill button "Book an intro call" sits under the email pill. Footer, hairline top border white at 10 percent, three columns: left the wordmark and the line "Copyright 2026 Talvera Studio. All rights reserved." in 14px white at 60 percent; centre links Services, Featured Work and Testimonials; right the email address again as a mailto link to hello@talverastudio.example with a trailing word after it in the same line so the address is never sentence-final. No telephone number, no street address, no social icons beyond the two founder text links.

## §8A Motion Table

Source labels: CDP rendered means the animation was captured running in a real browser engine with the stated duration, delay and easing. JS literal means the value was read from the shipped script bundles. CSS measured means read from the served stylesheets. Not recorded means no value was captured; the fallback given is an implementation choice, not a measurement. This page ships zero CSS transition or animation declarations and zero keyframes; all motion is script-driven spring animation rendered through the Web Animations API, so there are no CSS measured rows. The spring library renders each spring as a sampled linear easing curve; where the rendered easing is that sampled curve, the table states the spring parameters that produced it. Library: a Motion-style spring engine (the free Motion library for React, or Framer Motion) plus a Lenis-style smooth-scroll layer; free alternatives are the same Motion library, GSAP with ScrollTrigger for reveals, and native CSS scroll-behavior smooth plus IntersectionObserver if no library is used. Every row resolves to its final state immediately under prefers-reduced-motion, and the smooth-scroll layer is disabled entirely under reduced motion.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Page load | Hero headline lines, transform translateY inside masked wrappers | 110 percent to 0 | 4000ms, delays 0ms, 200ms and 1200ms per line, no stagger beyond those delays | Spring, bounce 0, rendered as sampled linear curve | CDP rendered, delays and duration; JS literal, bounce 0 duration 4 spring |
| 2 | Page load | Hero sub-paragraph and secondary hero blocks, opacity and translateY | Opacity 0, translateY(24px) to opacity 1, translateY(0) | 2000ms, delay 0ms | Spring, bounce 0 | CDP rendered |
| 3 | Page load | Hero time-chip glow container, transform drift | translate(0, 0) to translate(12px, -8px) and back | 10000ms, delay 0ms, plays once | Linear | CDP rendered, duration and easing; drift path not recorded, fallback as stated |
| 4 | Page load | Hero eyebrow character spans, opacity and translateY | Opacity 0, translateY(8px) to opacity 1, translateY(0) | 800ms, delay 400ms, fourteen spans, no per-character stagger | Spring rendered as sampled linear curve | CDP rendered |
| 5 | Always, after section enters | Testimonial marquee track ul, transform translateX | 0 to -50 percent, duplicated list, seamless loop | 26200ms, delay 0ms, infinite | Linear | CDP rendered |
| 6 | Always | Film-grain overlay, background position or transform steps | 0 to one tile offset, 256px tile, opacity 0.05 default | 8000ms, delay 0ms, infinite | Steps, 10 steps, start | JS literal |
| 7 | Scroll into view | Journey cards and generic reveal blocks, opacity and translateY | Opacity 0, translateY(32px) to opacity 1, translateY(0) | 1000ms, delay 0ms, stagger 120ms fallback | Spring, bounce 0 | JS literal, duration 1 bounce 0 spring is the most common transition in the bundle; stagger not recorded |
| 8 | Scroll into view | Service rows, opacity and translateY | Opacity 0, translateY(24px) to opacity 1, translateY(0) | 800ms, delay 0ms, stagger 80ms fallback | Spring, bounce 0 | JS literal, duration 0.8 bounce 0 spring; stagger not recorded |
| 9 | Hover | Nav links, cards, service rows, arrow circles, founder cards: colour, background, border, translateY, title shift | Resting values in sections 2, 5, 6, 7 and 9 to hover values stated there | Spring settling, no fixed duration; nav indicator variant stiffness 600, damping 45, mass 1; generic hover default stiffness 400, damping 30 | Spring | JS literal |
| 10 | Hover and tap | Pill buttons, transform scale | 1 to 1.03 hover, 0.97 tap, back to 1 | 150ms and 300ms tween variants exist in the bundle; use 150ms for tap, 300ms for hover scale | Default spring easing of the library; cubic-bezier(0.44, 0, 0.56, 1) is the most common tween easing in the bundle | JS literal |
| 11 | Scroll into view | Featured-work cards, opacity, translateY and filter blur | Opacity 0, translateY(40px), blur(8px) to opacity 1, translateY(0), blur(0) | 1200ms, delay 50ms | Spring, bounce 0 | JS literal, duration 1.2 delay 0.05 spring; blur from-value from inline styles, 37 blurred elements measured |
| 12 | Scroll into view | Testimonial cards and closing blocks, opacity and translateY | Opacity 0, translateY(24px) to opacity 1, translateY(0) | 700ms and 1600ms variants, delay 0ms | Spring, bounce 0 | JS literal, duration 0.7 and 1.6 bounce 0 springs |
| 13 | Scroll, scrubbed | Manifesto paragraph character spans, opacity | 0.15 to 1 in reading order, mapped to scroll progress | No duration; progress-mapped | Linear mapping, no easing | Not recorded; behaviour inferred from split-character markup, fallback mapping stated in section 4 |
| 14 | Scroll into view | Stat counters, text content | 0 to final integer | 1600ms fallback | cubic-bezier(0.22, 1, 0.36, 1) fallback | Not recorded |
| 15 | Page scroll | Whole-page smooth scrolling | Native wheel and touch deltas smoothed | Lenis-style layer present in the bundle, version 1.1.9; instantiation parameters not recorded, use lerp 0.1, smooth wheel on, sync touch off as fallback | Exponential smoothing | JS literal, library presence; parameters not recorded |
| 16 | Click | Copy-email control label swap | "Copy" to "Copied" and back | 2000ms fallback | Instant swap, opacity crossfade 150ms fallback | Not recorded |
| 17 | Hover | Tweened micro-interactions using cubic-bezier arrays | Per element | 400ms to 800ms variants | cubic-bezier(0.44, 0, 0.56, 1) most common; also cubic-bezier(0.12, 0.23, 0.5, 1), cubic-bezier(0.33, 0.22, 0.23, 0.98), cubic-bezier(0.16, 0.3, 0.27, 0.99) | JS literal |
| 18 | Scroll into view | Spring variants with physical parameters | Per element, opacity and transform | Stiffness 200 with damping 40 or 60 or 64; stiffness 500; stiffness 360 | Spring | JS literal |

Scroll behaviour summary: entrances trigger once when an element enters the viewport and do not replay on scroll back; the manifesto is the only scrubbed, progress-mapped effect; the marquee and grain run continuously regardless of scroll position once mounted; there is no parallax layer, no pinned section and no horizontal scroll section recorded. Reduced-motion fallback for every row: final state immediately, marquee static and hand-scrollable, grain removed, counters set to final values, smooth scrolling off.

## Responsive

- Extra wide, 2400px and above: content max width 1800px, hero headline stays 64px, side padding 96px.
- Wide, 1700px to 2399.98px: content max width 1560px, side padding 80px.
- Desktop, 1440px to 1699.98px: content max width 1320px, side padding 64px, hero 64px, section headlines 56px.
- Tablet and laptop, 810px to 1439.98px: hero 56px then 46px at the narrow end, journey cards stay three across until 1024px then stack, featured grid two columns, services capability list one column under 1024px.
- Mobile, up to 809.98px: hero headline 42px at 390px width with no horizontal overflow, measured in a 390 by 844 viewport; page height at that width is about 12084px; header links collapse to a menu button; journey, founders and stats stack to one column; testimonial marquee becomes a static stack; services rows stack index, title, list and arrow vertically; side padding 20px; section vertical padding 72px.
- Touch targets minimum 44px; hover states must have focus-visible equivalents with the 2px #FF2C32 ring.

## What does not exist

- No video element, no video file, no canvas and no WebGL scene anywhere on the page.
- No CSS keyframe animations and no CSS transitions; do not add a stylesheet-driven motion system.
- No pricing table, no prices, no checkout, no cart and no booking calendar.
- No contact form and no newsletter form; contact is the copy-email control and one call button only.
- No blog index, no article list and no search box on this page.
- No light or dark theme toggle; the dark and cream section alternation is fixed.
- No cookie banner, no modal, no lightbox and no toast system beyond the copy label swap.
- No photographs of people, no client logos as images, and no map.
- No accordion behaviour in services; all capabilities are always visible.
- No selected or active state on journey cards.

## Build

Build a single self-contained page with semantic landmarks: header, main with one section per numbered part above, footer. Use one h1 for the hero headline, h2 for section headlines, h3 for card and service titles. Implement motion with the free Motion library for React or an equivalent spring engine that can render zero-bounce springs of 700ms to 4000ms and physical springs at the stiffness and damping values in rows 9 and 18; GSAP plus ScrollTrigger is the free alternative for the scroll reveals, and plain IntersectionObserver plus CSS transitions at the stated durations is the no-library fallback. Smooth scrolling uses Lenis or the native fallback in row 15. Split the manifesto and eyebrow text into character spans with aria-label on the parent and aria-hidden on the spans so screen readers read whole sentences. Placeholder boxes carry visible labels and role img with an aria-label. The marquee duplicates its list with aria-hidden on the second copy and pauses on hover and on focus within. All invented copy is written fresh for this build; do not reuse sentences from any existing agency site.

## Verify

- Header, hero, manifesto, journey, services, featured work, testimonials, founders, stats, contact and footer appear in that order, with anchors services, work, reviews and mobile-reviews resolving.
- Hero headline lines animate at 4000ms with delays 0ms, 200ms and 1200ms; eyebrow characters at 800ms after a 400ms delay; marquee loops at 26200ms linear and pauses on hover.
- Palette matches section 1 exactly: #0F0F0F, #141414, #000000, #EAE7E0, #FF2C32, #B30000, white hairlines at 10 and 20 percent.
- At 390px width the hero headline is 42px, nothing overflows horizontally, and the testimonial section is a static stack.
- With prefers-reduced-motion enabled, every element is in its final state on load, the marquee does not move, grain is absent, counters show final values and scrolling is native.
- No currency symbols, no currency code literals, no telephone numbers, no real names or companies, every email and link on the .example domain and never sentence-final, and every image slot is a labelled placeholder.
- Keyboard only: nav links, pill buttons, cards, copy control and footer links are reachable in order with a visible 2px #FF2C32 focus ring, and the mobile menu traps focus while open and closes on Escape.
