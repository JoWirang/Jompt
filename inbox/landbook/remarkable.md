---
title: Marginquiet — Paper Tablets for Focused Work
sourceUrl: https://remarkable.com/
siteType: Tech & SaaS
author: agot
tags: paper tablet, focused work, e-ink notebook, product homepage, calm minimal
---
# Marginquiet — Paper Tablets for Focused Work

## Role

You are a senior front-end engineer and product designer building a single-page marketing homepage for Marginquiet, a fictional maker of paper-like writing tablets for focused work. Build exactly the page specified below: same section order, same warm paper palette, same serif-and-sans type pairing, same full-bleed film placeholders, same three-product comparison band, same press-quote strip, same community-story grid, and the same measured motion timings. Every brand, product name, person, publication, place, quotation, and statistic in this specification is fictional and must be used as written. Do not substitute any real company, real product line, real publication, real reviewer, or real retailer anywhere in the build, including alt text, aria labels, class names, file names, comments, and placeholder captions.

## Goal

Produce one calm, confident, editorial product homepage. The journey is: a slim region notice and fixed header, a large hero statement about working better rather than busier, a full-bleed looping film placeholder about pen and paper evolving, a distraction-free manifesto block, a digital-tools block, a four-card "ways you can work better" grid covering planning, meetings, creating, and reading, a three-tablet product band, a press-quote strip, a community-stories grid for managers, lawyers, creatives, and academics, a fifty-day trial call to action, and a quiet multi-column footer. The mood is paper, ink, and restraint: warm off-white fields, near-black brown ink, one clear blue interaction colour, generous white space, hairline rules, square or barely rounded imagery, and motion dominated by 100ms opacity fades, 500ms to 1000ms hero fades, and 750ms to 1000ms script-driven reveals with two signature easings. Nothing shouts, nothing badges, nothing counts down; the page should feel like a well-lit reading room.

## Rules

- Fictional brand only: the maker is Marginquiet. Its fictional tablets are the Marginquiet Slate Pro, the Marginquiet Slate Move, and the Marginquiet Slate Pure. Never introduce another company or product name.
- Every link that would leave the page points to a path on marginquiet.example written mid-sentence, for example "the full tablet range lives at marginquiet.example/tablets for reference", never as the final token of a sentence.
- Contact address, where needed, is hello@marginquiet.example written mid-sentence so no full stop directly follows the domain.
- Prices and money amounts are written in words if mentioned at all, for example "from four hundred and ninety-nine dollars" spelled out in full, with no currency code and no currency symbol. Percentages, counts, and day numbers may use digits.
- Media are labelled placeholder boxes with a visible caption such as "Placeholder: hand writing on a paper tablet, 2520 by 1434px". Never hotlink photography and never reproduce photographs of people; lifestyle frames are empty warm-toned boxes with captions.
- Film areas are labelled video placeholders: muted, looping, autoplaying, inline film areas represented by still warm-toned panels with a visible caption and a pause control. Do not embed any real film file.
- One page only. No routing, no working cart, no checkout, no account system, no analytics, no consent banner, and no chat widget. Shop, search, and region controls open simple labelled panels only.
- Use semantic landmarks: one header, one nav, one main, one footer, and exactly one h1. Menu, carousel, accordion, and dialog controls are real button elements; product and story cards are anchor elements.
- Motion values in section 8A are measured values, not suggestions. Implement them literally, including rendered easing where it differs from a declared value, and keep the source label of every row in a code comment.
- Respect prefers-reduced-motion exactly as described in section 8A. The measured stylesheet contained reduced-motion blocks, so the fallback is part of the design, not an afterthought.
- No vague sizing. Every headline, gap, padding, radius, and duration below is given in exact px, rem, vw, or ms; do not round them into a generic scale.

## Replica Specification

## §1 Palette and type

- Paper field: #fcfbf8. This is the dominant page background, the header field at rest, the product-card field, and the footer field. Warm, never pure white.
- Pale field: #f8f7f6 and #f7f8f7. Use #f8f7f6 for alternating section bands and #f7f8f7 for text on dark bands and for neutral button fields.
- Ink: #211e1c. Primary text, headline colour, icon strokes, and the darkest rule colour. Secondary ink tones: #231a1a for dense body copy, #6e635e for muted captions, #745858 for warm muted labels.
- Dark green-ink band: #1c211c. Use for the distraction-free manifesto band and the trial band, with #f7f8f7 text, #cdd6cd muted text, #bcc8bc hairlines, and #5f6d5f muted margin marks.
- Interaction blue: #2559f4 at rest, #1142d4 on hover, #003bb2 when active. Focus ring and secondary border accent: #99c3ff, with #6aa6fb as the stronger secondary accent. Pale blue wash: #e9f2ff, deepening to #cce1ff on hover for subtle primary buttons.
- Warm neutrals: #d2cabc for hairlines on paper, #cbbdb9 for soft dividers, #bcc8bc for green-grey dividers. Danger and form-error red: #da0810, used only inside the region-notice form validation state. Soft danger wash on dark: #f7979b.
- Overlays: ink at 75 percent for dialog backdrops, paper at 90 percent with a 16px backdrop blur for the scrolled header, black at 10 percent for card shadows. Shadows are flat and rare: 0 1px 2px at 6 percent black on product cards only, never a floating drop shadow.
- Type pairing: a quiet editorial serif for display headlines and pull quotes, a neutral grotesque sans for body, navigation, buttons, and labels, and a mono only for tiny specification labels. In code, name the stacks --font-serif, --font-sans, and --font-mono, each falling back to Georgia, system sans, and ui-monospace respectively. Never load a real brand font file.
- Display scale: hero h1 72px / 1.02 serif at 1920px wide, 56px at 1024px, 40px at 768px, 32px at 390px. Section h2 48px / 1.08 serif desktop, 36px tablet, 28px mobile. Card h3 24px / 1.2 sans semibold. Body 18px / 1.55 sans desktop, 16px mobile. Caption and label 13px / 1.4 sans, uppercase labels letter-spaced 0.08em. Press quotes 28px / 1.3 serif italic.
- Layout grid: 12 columns, max page width 1600px, side padding 64px desktop, 40px tablet, 20px mobile, column gap 24px. Section vertical padding 128px desktop, 96px tablet, 64px mobile. Hairline rules are 1px in #d2cabc on paper and #bcc8bc on dark.
- Radius: 4px on buttons and inputs, 8px on cards, 0px on full-bleed film panels. Pills are not used except the small region chip in the header, radius 999px.

## §2 Region notice and header

- Region notice: a slim bar above the header, paper field #fcfbf8, 1px bottom rule #d2cabc, 13px sans text reading "Marginquiet does not ship to your current location yet. Please see our alternative shipping countries." A "Sign up for updates" button opens a labelled panel with one email input, one submit button, and the consent line "By signing up, you consent to Marginquiet processing your data. Unsubscribe anytime." The panel also lists fictional shipping regions in four columns headed North, East, South, and West, each with six fictional country names. A close button dismisses the bar for the session. This bar is content, not a consent banner; it never blocks scrolling.
- Header: fixed, full width, height 72px desktop and 60px mobile, transparent over the hero at rest, then paper at 90 percent with 16px backdrop blur and a 1px bottom rule once the page scrolls past 24px. The background-colour change is a measured 300ms transition, section 8A row 4.
- Left: the wordmark "Marginquiet" in 20px serif, ink #211e1c, linking to the top of the page. Centre-left navigation, 15px sans, 32px gaps: "Shop", "Why Marginquiet", "Guides and support", "For business". Each item is a button opening a simple labelled mega panel; the Shop panel lists "All products", "Slate Pro", "Slate Move", and "Slate Pure" with one-line descriptions. Right: a region chip, a search icon button, and a primary blue "Shop now" button, 40px tall, 20px horizontal padding, radius 4px.
- Mobile: navigation collapses behind a menu button at 768px and below. The menu panel slides from the top, full width, paper field, 20px links stacked with 16px gaps, close button top right. Focus is trapped while open and returns to the menu button on close.
- Skip link: first focusable element, visually hidden until focused, reading "Skip to main content", ink on paper, 8px padding.

## §3 Hero

- Full-viewport opening, min-height 92vh desktop and 78vh mobile, paper field, content starting 160px from the top desktop and 112px mobile. Eyebrow label, 13px uppercase mono, muted #6e635e: "The paper tablets for focused work".
- H1, serif, ink, max-width 980px: "Work better, not busier". The comma phrase breaks after "better" on desktop. A hand-drawn highlighter sweep sits behind the word "better": a pale blue wash #cce1ff revealed by a clip-path sweep, 800ms, cubic-bezier(0.87, 0, 0.13, 1), delay 200ms plus a per-instance delay variable, with a 600ms ease-out pen-tip dot travelling the same path. Both are CSS-measured rows in section 8A; under reduced motion the wash is simply present.
- Supporting paragraph, 20px / 1.55 sans, max-width 640px, muted ink: "Modern work is full of distraction. Focus is lost. The Marginquiet paper tablet removes the digital noise so you can think clearly and work deeply."
- Two buttons: primary blue "Discover our products" and neutral paper "Why choose Marginquiet" with a 1px #d2cabc border. Both 48px tall, 28px horizontal padding, radius 4px, 16px sans semibold. Hover deepens blue to #1142d4 over 200ms; the neutral button wash deepens to #f8f7f6 over 200ms.
- Hero media: below the copy, a full-bleed 16 by 9 film placeholder, radius 0, warm grey-beige field #d2cabc at 40 percent over paper, caption bottom-left "Placeholder: looping film of a hand writing on a paper tablet, 2520 by 1434px", pause button bottom-right. The panel fades in over 1000ms with delay 0ms, section 8A row 2. A thin vertical ink rule, 3px wide desktop and 4px at medium widths, origin top, grows down the left edge of the hero copy block over 1000ms, section 8A row 6.
- Hero copy entrance: headline block, paragraph block, and button row each fade in over 1000ms, delays 0ms, 500ms, and 750ms respectively, with a second paragraph variant at 1000ms delay where the layout repeats the block for large screens. Rendered easing is linear in the capture even though the declared hero fade token carries cubic-bezier(0.16, 1, 0.3, 1); implement the rendered linear timing and note the discrepancy in a comment, section 8A row 1.

## §4 Manifesto blocks

- Block one, paper field, two columns at desktop (7 and 5), stacked on mobile. H2 serif: "Pen and paper, evolved." Body: "Reading and writing on paper improves focus. Marginquiet puts this insight above all else. It is like real paper, with digital powers." Right column: a square 1 by 1 film placeholder, caption "Placeholder: pen tip meeting a matte paper-like surface, 2129 by 2124px", pause control, radius 8px.
- Block two, dark green-ink band #1c211c, full bleed, 128px vertical padding. H2 serif in #f7f8f7: "Deliberately distraction-free." Body in #cdd6cd: "There are no apps, no notifications, not even a clock. It is just you and a quiet space to read, write, and think." Three short proof lines with hairline tops in #bcc8bc: "No apps", "No notifications", "No clock", each 15px sans with a small ink dot marker that fades in over 700ms ease with 200ms delay, section 8A CSS rows.
- Block three, paper field. H2 serif: "Powerful digital tools, inspired by paper." Body: "Share notes on a bigger screen, sync between devices, convert handwriting to text, and more." A text link "Why choose Marginquiet" with a 1px underline in #d2cabc that deepens to blue #2559f4 on hover over 300ms colour transition. Right column: a 4 by 3 placeholder panel showing three stacked note cards as flat rectangles with caption "Placeholder: notes syncing between tablet, phone, and laptop".
- Each manifesto block reveals on scroll: opacity from 0 to 1 over 100ms with cubic-bezier(0.4, 0, 0.2, 1) once its top crosses 85 percent of the viewport, exactly as captured, section 8A row 3. Do not add translate movement to these blocks; the measured reveal is opacity only, with transform reserved for the script-driven inner rows in section 8A rows 5 and 7.

## §5 Ways you can work better

- Section heading row: H2 serif "Ways you can work better" left, and a right-aligned text link "Explore more ways to use" with the line "Get more out of creating, planning, reviewing, and collaborating." beneath it in 15px muted sans.
- Four cards in a 12-column grid: planning spans 6, meetings spans 6, creating spans 7, reading spans 5 on desktop; two columns on tablet; one column on mobile. Card field #f8f7f6, radius 8px, padding 40px desktop and 24px mobile, 1px border #d2cabc at 50 percent.
- Card one: H3 "Better planning." Body: "The space to think through your day, plan your work, review documents, and prepare for key moments." Placeholder panel 16 by 10, caption "Placeholder: a day plan written by hand".
- Card two: H3 "Better meetings." Body: "Jot down thoughts ahead of a meeting, close your laptop during it, and share your thoughts after it." Placeholder panel 16 by 10, caption "Placeholder: meeting notes on a paper tablet".
- Card three: H3 "Better creating." Body: "Come up with ideas with no distractions, sketch out thoughts on a paper-like surface, and easily move work from your paper tablet to your phone or laptop." Placeholder panel 16 by 10, caption "Placeholder: a sketch becoming a finished diagram".
- Card four: H3 "Better reading." Body: "Read through work presentations or articles away from your laptop on a glare-free screen, marking up and annotating as you go." Placeholder panel 16 by 10, caption "Placeholder: annotated article pages".
- Card hover: border colour deepens and the placeholder panel scales to 1.02 over 500ms ease-in-out transform transition, section 8A CSS rows. Cards reveal with the same 100ms opacity fade as the manifesto blocks when scrolled into view.

## §6 Product band

- Eyebrow, 13px uppercase mono muted: "Our paper tablets". H2 serif: "Whether you work in colour or black and white, at the office or on the go, there is a paper tablet for you." Text link right: "Compare our paper tablets".
- Three product cards, equal columns desktop, stacked mobile, paper field, radius 8px, padding 32px, hairline border. Each card: a 4 by 3 placeholder panel with caption, H3 product name, one-line descriptor, two specification lines in 13px mono, and a "Learn more" text link.
- Card one: "Marginquiet Slate Pro", descriptor "Our most advanced paper tablet", specs "Colour display, 11.8 inch" and "Front light, adjustable warmth", caption "Placeholder: Slate Pro tablet at a three-quarter angle".
- Card two: "Marginquiet Slate Move", descriptor "Our most portable paper tablet", specs "Colour display, 7.3 inch" and "Fits a coat pocket", caption "Placeholder: Slate Move tablet held in one hand".
- Card three: "Marginquiet Slate Pure", descriptor "Our best black and white paper tablet", specs "Monochrome display, 10.3 inch" and "Weeks of battery", caption "Placeholder: Slate Pure tablet beside a paper notebook".
- Prices, if shown, are words only, for example "from four hundred and ninety-nine dollars" in 15px sans under the descriptor. No currency symbol or code anywhere.
- Product panels pop in on scroll: translateY(100px) scale(0) to translateY(0) scale(1) over 600ms with a per-card delay variable defaulting to 1000ms, staggered 0ms, 120ms, 240ms across the three cards in this build, section 8A CSS rows. Under reduced motion the panels are simply present.

## §7 Press quotes, stories, trial, and footer

- Press strip: pale field #f8f7f6 band, four quotes in a row desktop, two by two tablet, stacked mobile. Each quote: 28px serif italic ink, attribution 13px uppercase mono muted. Fictional quotes: "The best digital notepad I have ever used" — The Daily Ledger. "The best digital note taker around" — Expert Review Weekly. "Using the Slate Pure is a happy experience." — The Independent Journal. "Marginquiet's best paper-tablet value yet" — The Shortcut Post. All four publications are fictional.
- Stories: H2 serif "Stories from the desks of our community", eyebrow "Who are our paper tablets for?", text link "See all stories". Four cards: Managers, Lawyers, Creatives, Academics. Each card: 3 by 2 placeholder panel with caption, H3 role name, one sentence, "Read more" link. Sentences: Managers — "How a chief of staff plans a week on one quiet page." Lawyers — "Marking up contracts without a glowing screen." Creatives — "Sketching first, refining later, syncing always." Academics — "Reading papers the way paper intended."
- Trial band: dark green-ink #1c211c full bleed, centred copy, 96px vertical padding. H2 serif #f7f8f7: "Try it for 50 days". Body #cdd6cd: "Try our paper tablets for 50 days and if they miss the mark, we will offer you a full refund." Primary blue button "Discover our products", 48px tall. A slow mask-fade sheen crosses the band once on entry: mask position from 100 percent to 0 over 8000ms cubic-bezier(0.16, 1, 0.3, 1), section 8A CSS rows; disabled under reduced motion.
- Footer: paper field, 1px top rule, four link columns headed "About", "Support", "Legal", and "Company", with fictional links including "Join the community", "Scientific Advisory Board", "What is Marginquiet?", "Our Brand Manifesto", "Sustainability", "Blog", "Room to Think", "Contact", "Privacy policy", "Accessibility statement", "Transparency act", "Investor relations", "Newsroom", "Careers", and "Cookie policy". Bottom row: "© 2026 Marginquiet. All rights reserved." in 13px muted sans, region chip repeated, and three social icon buttons with aria labels. Footer links change colour to blue over 300ms on hover.

## §8A Motion Table

Capture summary, stated honestly: rendered-motion capture was attempted six times. Load-wait and domcontentloaded-wait attempts timed out at 60000ms; commit-wait and media-blocked commit attempts rendered the page with 0 animation events; an interact attempt with a hover sweep recorded 8 genuine events; a long-wait commit attempt with extended scroll pauses recorded 53 genuine events and is the primary source below. No consent, loader, spinner, player, skeleton, or challenge events are counted in the 53. Trust order for every row: CDP rendered first, then CSS measured, then JS literal, each labelled.

| # | Element / trigger | From → to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Hero copy blocks on load | opacity 0, visibility hidden → opacity 1, visible | 1000ms; delays 0ms, 500ms, 750ms, 1000ms across blocks | linear rendered; declared token cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered, long-wait commit, 4 events |
| 2 | Hero film panel on load | opacity 0 → 1 | 1000ms, delay 0ms | linear rendered | CDP rendered, long-wait commit |
| 3 | Manifesto, ways, and story cards entering viewport | opacity 0 → 1, no translate | 100ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered, interact 8 events and long-wait repeats |
| 4 | Header backdrop on scroll past 24px | transparent → paper 90 percent with blur; background-colour transition | 300ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) rendered | CDP rendered, long-wait commit |
| 5 | Inner content rows, script reveal on scroll | opacity and translateY reveal, exact from-values set by script | 750ms, delays 0ms, 1500ms, 2500ms on staged rows | cubic-bezier(0.87, 0, 0.13, 1) | CDP rendered WAAPI, 15 events |
| 6 | Vertical ink rule beside hero and section copy | scaleY 0 → 1, origin top, width 3px, 4px at medium widths | 1000ms, delay 0ms | cubic-bezier(0.87, 0, 0.13, 1) | CDP rendered WAAPI, 5 events |
| 7 | Wide content rows, script reveal on scroll | opacity and translateY reveal | 1000ms, delays 0ms and 200ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered WAAPI, 25 events |
| 8 | Fixed header colour settle after load | colour transition on the fixed bar | 300ms, delay 0ms | sampled linear steps rendered | CDP rendered WAAPI, 1 event |
| 9 | Highlighter sweep behind hero word | clip-path polygon left sliver → full width | 800ms, delay 200ms plus per-instance variable | cubic-bezier(0.87, 0, 0.13, 1) | CSS measured |
| 10 | Highlighter pen dot | travels the sweep path | 600ms, delay per-instance variable | ease-out | CSS measured |
| 11 | Fade tokens, general | opacity 0 → 1 or reverse | fade-in 300ms; fade-in slow 500ms; fade-out 300ms; fade-out slow 600ms; hero token 500ms declared, rendered 1000ms per row 1 | cubic-bezier(0.16, 1, 0.3, 1) hero; cubic-bezier(0.5, 1, 0.89, 1) grid | CSS measured |
| 12 | Slide-in family, panels and toasts | translate 50px from named edge → 0, opacity 0 → 1 | 1000ms, delay 0ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS measured |
| 13 | Pop-in product panels | translateY(100px) scale(0) → translateY(0) scale(1) | 600ms, delay variable default 1000ms | default ease as declared | CSS measured |
| 14 | Slide-fade-in long reveal | opacity 0, translateY(128px) → opacity 1, translateY(0) | 2000ms, delay 0ms | default ease as declared | CSS measured |
| 15 | Draw-svg check marks | stroke-dashoffset full → 0 | 500ms, delay 200ms | ease | CSS measured |
| 16 | Fade-in dot markers | opacity 0 → 1 | 700ms, delay 200ms | ease | CSS measured |
| 17 | Mask-fade sheen, trial band | mask position 100 percent → 0 | 8000ms, delay 0ms, once | cubic-bezier(0.16, 1, 0.3, 1) | CSS measured |
| 18 | Blur vignette ambient | scale(1.5) → scale(1) → scale(1.5) | 6000ms, infinite | linear | CSS measured |
| 19 | Bounce-slow scroll cue | translateY bounce | 3000ms, infinite | default ease as declared | CSS measured |
| 20 | Pulse status dot | opacity pulse | 2000ms, infinite | cubic-bezier(0.4, 0, 0.6, 1) | CSS measured |
| 21 | Button and link transitions | background-color, colour, transform | all 300ms most common; transform 200ms; background-color 200ms ease-in-out; all 100ms ease-in-out; margin 500ms; background 500ms | ease-in-out where declared, otherwise default | CSS measured, 13 transition declarations |
| 22 | Script motion literals | duration values in seconds: 1, 0.5, 1.5, 0.3, 0.2, 2, 0.8 most frequent | as listed | ease arrays cubic-bezier(0.16, 1, 0.3, 1) nine times, cubic-bezier(0.87, 0, 0.13, 1) four times, plus easeInOut and easeOut names | JS literal grep |
| 23 | Spinner, excluded from genuine count | rotate | 1700ms, infinite | linear | CSS measured, excluded |
| 24 | Reduced motion | all reveals, sweeps, sheens, and ambient loops off; content present at final state; header colour change instant | 0ms | none | CSS measured, 6 reduced-motion blocks |

Scroll behaviour: native scrolling only; no smooth-scroll library was measured in the script bundles. Reveals trigger once per element as it enters the viewport and do not reverse on scroll up. The header backdrop toggles at 24px of scroll. Film placeholders autoplay muted and loop; the pause control stops the placeholder shimmer and swaps its label to "Play".

Library guidance: implement rows 1 to 8 with the Web Animations API and IntersectionObserver in vanilla script, or with a motion library using the same duration and easing arrays from row 22. Free alternative: pure CSS keyframes for rows 9 to 21 plus a 40-line IntersectionObserver helper; no dependency is required.

## Responsive

- Breakpoints measured in the stylesheet: 23.438rem (375px), 29.688rem (475px), 48rem (768px), 64rem (1024px), 90rem (1440px), and 120rem (1920px), with hover-only rules gated behind a hover-capable media query. Use exactly these.
- At 1440px and above, side padding grows to 80px and the hero h1 reaches 80px. At 1920px the page max-width 1600px centres with paper margins either side.
- At 1024px, manifesto blocks stack copy above media, ways cards go two columns, product cards stay three columns with 24px padding, press quotes go two by two.
- At 768px, navigation collapses to the menu button, header height 60px, hero h1 40px, section padding 64px vertical, ways and story cards one column, product cards one column, footer columns two by two.
- At 475px and 375px, side padding 20px then 16px, hero h1 32px, buttons full width stacked with 12px gap, region notice text wraps to three lines with the sign-up button below.
- Mobile capture check: at a 390px-class viewport the rendered h1 measured 32px with no horizontal overflow and a body scroll height near 15485px on the full page; the replica should show no horizontal scrollbar at 390px and keep the h1 at 32px.
- Touch targets: all buttons and links at least 44px tall on touch widths; card links keep 8px clear space from neighbouring targets.

## What does not exist

- No working cart, checkout, account, wishlist, or order tracking. Shop controls open labelled panels only.
- No real film files, no hotlinked photography, no photographs of people, and no real product renders; every visual is a captioned placeholder panel.
- No consent banner, cookie wall, chat widget, newsletter pop-up, countdown, discount badge, or exit-intent overlay. The region notice is a dismissible content bar, not a blocker.
- No smooth-scroll hijacking, no parallax background layers, no cursor follower, no preloader, and no page-transition wipe. Motion is the measured set in section 8A and nothing else.
- No pricing table with currency symbols, no financing calculator, no trade-in widget, and no live stock indicator.
- No blog index, support search results, or community forum on this page; footer and nav links point to labelled placeholder panels or marginquiet.example paths written mid-sentence.

## Build

- Single static page: semantic HTML, one stylesheet with custom properties for the palette and motion tokens in section 1 and section 8A, and one small script for the header state, menu and mega panels, region panel, IntersectionObserver reveals, WAAPI row reveals, and film-placeholder pause controls.
- Name motion tokens after their measured values, for example --animate-fade-in-hero, --animate-slide-in-duration: 1000ms, and --animate-slide-in-easing: cubic-bezier(0.16, 1, 0.3, 1), so the table and the code stay in sync.
- Keep every placeholder caption visible in the layout, not as alt text only, and give each film placeholder a real pause button with an aria-pressed state.
- Fonts: system serif, sans, and mono stacks only; do not fetch font files. Icons: inline SVG strokes in ink, 1.5px stroke width, round caps.
- Accessibility: one h1, heading order without skips, visible focus ring 2px in #99c3ff with 2px offset, colour contrast of body text at least 7 to 1 on paper, menu and dialog focus management as specified, and the reduced-motion behaviour of row 24.

## Verify

- Open the page at 1920px, 1024px, 768px, and 390px widths. Confirm the section order: region notice, header, hero, three manifesto blocks, ways grid, product band, press strip, stories, trial band, footer, with no horizontal scrollbar at any width and the h1 at 72px, 56px, 40px, and 32px respectively.
- Reload at the top and confirm hero copy fades at 0ms, 500ms, and 750ms delays over 1000ms, the highlighter sweep runs 800ms after a 200ms delay, and the vertical ink rule grows over 1000ms.
- Scroll slowly through the page and confirm manifesto and card reveals are 100ms opacity-only fades, script rows reveal at 750ms with cubic-bezier(0.87, 0, 0.13, 1) and at 1000ms with cubic-bezier(0.16, 1, 0.3, 1), and the header backdrop settles over 300ms after 24px of scroll.
- Hover every button and link: blue deepens #2559f4 to #1142d4, neutral washes deepen, card media scales to 1.02 over 500ms, and no element moves layout.
- Enable reduced motion in the operating system or devtools and confirm all content is present immediately, the sweep and sheen are static, and nothing loops.
- Search the built files for any real brand name, any currency symbol or code, and any sentence ending in the example domain; all three searches must return nothing. Confirm every placeholder caption is visible and every control is reachable and operable by keyboard alone.
