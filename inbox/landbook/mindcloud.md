---
title: Circuitry Junction
sourceUrl: https://mindcloud.co
siteType: Tech & SaaS
author: agot
tags: integrations, automation, api platform, logo carousel, animated counters
---

# Circuitry Junction

## Role

You are a senior front-end engineer and motion designer building a single-page marketing homepage for a fictional integration and automation company. Work from measured values only: every colour, size, duration, delay and easing below is an exact number captured from the rendered page or measured in its shipped styles and scripts. Each motion row in section 8A carries a source label: CDP rendered (recorded from the running page in a headless browser), CSS measured (read from the served stylesheet), JS literal (read from a script chunk), or not recorded. Where a value was not recorded, use the stated fallback instead of inventing a flourish.

Capture note for this specification: a CDP capture pass over the live page recorded 208 animation events on the first attempt, including the hero entrance, the call-to-action orbit sequence, the logo carousel transitions, the testimonial crossfade and the sliding-number counters. Rendered CDP values win over stylesheet values wherever the two differ, and the table in section 8A already reflects that reconciliation.

## Goal

Build the homepage of Circuitry Junction, a fictional company that connects business systems, application programming interfaces and workplace apps, then builds and manages the workflows between them. The page is a light, precise, grid-ruled software marketing page: a sticky translucent header with dropdown menus, a centred hero with a small award badge, a two-line headline, a prompt-style call-to-action box wrapped in an animated orbit outline, a rotating customer logo strip, a dark full-service section with a three-step tab system and an animated chat-card visual, a testimonial feature card that cycles through five quotes with a crossfading image layer, a statistics section with sliding-digit counters, a closing call to action, and a dense multi-column footer. A floating chat launcher sits in the corner. All names, companies, people, statistics and copy in your build are the fictional ones written below.

## Rules

- Fictional content only. Use the brand Circuitry Junction, the invented product names, the invented customers and the invented copy exactly as written. Do not substitute real companies, real products or real people.
- No currency symbols and no currency codes anywhere. Any amount of money, if one is ever needed, is written out in words; this page needs none.
- Media are labelled placeholder boxes, never photographs of people. Customer logos are invented wordmarks set in type, testimonial imagery is a tinted placeholder panel with a centred label, and product visuals are drawn with markup and CSS shapes.
- Contact details are fictional. The only email address is hello@circuitryjunction.example and it must appear mid-sentence, never at the end of a sentence. No telephone numbers and no postal addresses.
- Specific numbers only: pixel sizes, hex colours, millisecond durations and named easings from this specification. Do not use vague motion words in code comments or class names.
- Self-contained build: one page, no external design files, no references to source material. Everything is hand-written CSS and JavaScript; no animation library is required, because every measured motion on the captured page is a CSS transition, a CSS keyframe animation, or a class toggle driven by an intersection observer and timers.
- Respect prefers-reduced-motion: reduce by applying the fallback column of the motion table. The measured stylesheet carries five reduced-motion blocks; the entrance, orbit, marquee and counter motions must collapse to their final states under that setting.
- Keyboard access: every interactive element is reachable by tab, dropdown menus open on focus as well as hover, the mobile menu and chat panel close with Escape, and focus rings use a 2px solid #006fff outline offset by 2px.

# Replica Specification

## §1 Palette and type

Ground and ink:

- Page ground: #ffffff. Soft panel ground: #f7f7f8. Deeper panel ground: #f2f2f3.
- Primary ink: #27272a. Near-black ink for the dark section ground: #20242a. Pure black #000000 is reserved for small glyphs and the darkest text on light panels.
- Secondary text: #434349 and #43434a. Muted text: #606169 and #4f4f55. Faint text and hairline labels: #777880. Disabled and placeholder grey: #bababf.
- Accent blue, bright: #52aeff, the most-used colour after white and ink; it carries orbit strokes, glows, active indicators and link highlights.
- Accent blue, deep: #006fff for primary actions and focus rings. Accent blue, deepest: #0056ec for pressed states and gradient ends.

Type:

- Display face: a geometric humanist sans in the Roobert family, falling back to the system sans stack. Use a free geometric sans with similar proportions if the named face is unavailable, and keep the fallback stack in this order: display face, system-ui, -apple-system, Segoe UI, Arial, sans-serif.
- Text face: Inter, falling back to system-ui, -apple-system, Segoe UI, Arial, sans-serif.
- Mono face for the typewriter header visual and small technical labels: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace.
- Measured font sizes in the shipped stylesheet cluster at 13px (eighteen declarations), 12px (fourteen), 16px (nine), 14px (six), 38px (six, section headlines), 32px (four), 24px (four), 11px (three), 10px (two), 28px (two), 22px, 34px, 48px and 21px (one each). Body copy is 16px, navigation and button labels are 13px to 14px, eyebrow labels are 11px to 12px uppercase with wide letter spacing, section headlines are 38px, and the hero headline is the largest type on the page, set in the display face with tight leading across two lines.
- Corner radii measured in the stylesheet: 6px (eleven declarations, buttons and chips), 16px (seven, cards), 4px (six, small controls), 24px (six, large cards and the prompt box), 999px (six, pills and the chat launcher), 20px (three), 12px (three), 9px, 2px, 7px, 40px and 32px (one or two each).

Layout constants measured from custom properties:

- Content maximum width 1280px. Page frame gap 12px on each side. Grid outer gutter 12px.
- Two-column sections use a left column basis of 400px, a right column maximum of 620px and a column gap of 24px.
- Header navigation gap 24px. The full-service visual column is at most 448px wide; its content column is at most 1008px wide.
- Testimonial grid gap 16px, three equal columns.
- Hairline grid rules run vertically down the page at the content edges, in a faint grey, giving the page its ruled, blueprint character. Keep them behind all content and hide them below 768px.

## §2 Header

A sticky header, one row, translucent white with a backdrop blur once the page scrolls. The header wrapper transitions background, border colour and backdrop filter over 220ms with the default ease; the CDP pass recorded exactly those three 220ms transitions when the solid state engaged on scroll.

- Left: the Circuitry Junction wordmark, a small geometric mark plus the name in the display face. Two logo variants, dark and light, crossfade with a 200ms opacity transition when the header passes over the dark section; the capture recorded both 200ms opacity transitions.
- Centre navigation, 13px to 14px labels with a 24px gap: Products, Apps, Resources, Docs. Each item transitions colour and opacity over 200ms, and an underline pseudo-element transitions background and opacity over 200ms. The capture recorded 200ms colour transitions on all four items.
- Products, Resources and Docs open dropdown panels. A panel fades and slides with opacity and transform over 180ms. Panel rows transition background over 160ms on hover, and their small icon images transition opacity over 160ms. The Products panel lists four entries, each with a bold name and a one-line description: Full-Service Integrations, "Custom integrations, built and managed for you"; Patchboard Builder, "Build and automate integrations visually"; Sable, "Automate work with an AI assistant"; Universal API, "Connect to thousands of apps through one API". The Resources panel lists Blog and Changelog. The Docs panel lists product documentation, assistant documentation, builder documentation, embedded documentation and API documentation, each with a one-line description.
- Right: a Sign in link and a dark Get started pill button. Right-side items use the same 200ms colour and opacity transitions and 200ms underline transitions as the centre navigation.
- Below the desktop breakpoint the centre navigation collapses into a menu button. The button transitions colour over 300ms; its two lines transition transform over 320ms, opacity over 240ms and stroke over 300ms as they morph into a close glyph. The mobile menu and its backdrop fade with opacity over 280ms, the menu also transitioning filter over 280ms. Mobile nav items transition colour over 200ms, accordion chevrons rotate with a 200ms transform transition, and accordion panels expand by transitioning grid-template-rows over 400ms with cubic-bezier(0.22, 1, 0.36, 1). Mobile action rows transition opacity over 200ms.

## §3 Hero

Centred composition on the white ground, ruled by the vertical hairlines.

- Award badge: a small pill above the headline reading, in fictional form, "Number three hundred fifty-one on the fastest-growing companies list, with nine hundred eighty-one percent growth" followed by a Read more link. The badge enters with the hero-copy-in keyframes over 820ms with no delay. Its glow pseudo-element transitions opacity and filter over 450ms and runs two slow drift animations of 6500ms and 9000ms; the drift keyframes translate the glow from 22px left of centre to 22px right of centre and back.
- Headline, two lines in the display face: "Connect to anything." then "Automate everything." The headline block enters with hero-copy-in over 820ms after a 180ms delay.
- Subtitle, 16px to 18px muted text, maximum width near 620px: "Circuitry Junction connects all your tools and builds the workflows for you, so your systems work together without the engineering overhead." It enters with hero-copy-in over 820ms after a 520ms delay.
- The hero-copy-in keyframes are measured exactly: from opacity 0.01, filter blur(8px) and transform translateY(18px), to opacity 1, no blur and translateY(0). The easing is linear in the rendered capture; the blur and rise carry the softness. All three entrance elements were recorded by CDP at 820ms with delays of 0ms, 180ms and 520ms, so the stagger is 180ms then 340ms.
- Call-to-action prompt box: a wide rounded rectangle, radius 24px, containing a text prompt input and a Get Started button, sitting inside an animated orbit outline. The sequence is a small choreography, all recorded by CDP:
  - Two orbit flares, top and bottom, travel the outline over 1420ms linear after a 900ms delay. The stylesheet variables name this exactly: orbit delay 900ms, orbit duration 1420ms.
  - The outline path itself draws in over 820ms linear after a 1420ms delay, forwards fill.
  - The box surface fades in over 240ms with cubic-bezier(0.22, 1, 0.36, 1) after a 1960ms delay, forwards fill.
  - A soft blue bloom behind the box expands over 900ms linear after a 2020ms delay, forwards fill.
  - A listening state, shown while voice input is active, rotates a trail over 2800ms linear infinite and fades in over 300ms ease-out; the trail copy is offset by a negative 1400ms delay so the two trails sit opposite each other.
- The prompt box shell transitions height over 180ms with cubic-bezier(0.22, 1, 0.36, 1); the inner prompt input transitions height and margin-bottom over 180ms with the same easing as it grows from one line to several. The capture recorded both 180ms transitions. Buttons inside transition all properties over 160ms. The voice button transitions background colour and colour over 180ms; its level bars transition opacity over 140ms, each bar span transitions transform over 90ms linear, and while connecting the bars pulse with a 1000ms ease-in-out infinite animation staggered by 120ms, 240ms and 360ms delays on the second, third and fourth bars. The stop control transitions opacity and transform over 140ms, and the connecting spinner rotates over 900ms linear infinite.
- A secondary button style used lower on the page transitions background and box-shadow over 200ms. Section link buttons transition all properties over 160ms, and their dark variant transitions its label colour over 160ms.

## §4 Customer logo strip

Directly under the hero, headed by a centred two-line label in muted text: "Trusted by fast-growing companies around the world". Below it, a row of invented customer wordmarks set in type at 86 percent scale, in muted grey, with edge fade masks 56px wide on the left and 96px wide on the right on desktop.

The strip is a rotating carousel, not a static row. Logo shells transition opacity over 900ms and transform over 1800ms, both with cubic-bezier(0.45, 0, 0.2, 1). Entering and exiting slots transition both opacity and transform over 1800ms with the same easing; a right-buffer slot snaps opacity with a 0ms linear transition while its transform still runs 1800ms. The CDP pass recorded the 1800ms transform transitions on ordinary, entry and exit shells, confirming the rotation runs on load and continues on a timer. Implement it as a fixed set of visible slots whose contents rotate: one logo exits, one enters, the row shifts, all inside the 1800ms window.

On mobile the carousel becomes a marquee: a track translating from 0 to negative 50 percent with linear easing, infinite, over 54000ms, with a 54px gap between wordmarks. The marquee keyframes are measured exactly as translate(0) to translate(-50 percent), and the track content is duplicated once so the loop is seamless.

## §5 What the company does

A short explanatory section. Eyebrow label "What Circuitry Junction does", then one paragraph of plain description, then three columns:

- Full-service integrations: experts design, build, launch, monitor and maintain production workflows for customers.
- Sable: the AI work assistant connects to workplace apps, learns how work gets done, and handles repetitive tasks in natural language.
- Public API: authenticate with a bearer key, choose read-only, run-workflows or full-access levels, and run the same app actions through a REST interface.

Keep this section quiet: no entrance motion was recorded for it beyond the page-level reveals, so text simply sits on the ruled grid. This restraint is part of the design; do not add scroll-triggered flourishes here.

## §6 Full-service dark section

A dark section on the #20242a ground with light text, eyebrow "Full service", headline across two lines, "Integrations are hard," then "let us help." with the second line repeated as a faint echo behind the first. Body copy explains that an enterprise-ready platform is paired with a dedicated delivery team. A Talk to our team button uses the dark section link style.

Behind the content, a blueprint pattern: two large orbit rings rotate slowly, the inner ring over 40000ms and the outer ring over 80000ms, both linear and infinite. These are ambient, barely perceptible motions; keep them at very low opacity.

A three-step tab system: Requirements, Build, Launch and support. A sliding indicator under the active tab transitions transform and width over 560ms with cubic-bezier(0.22, 1, 0.36, 1) and opacity over 240ms; the capture recorded the 560ms width transition and the 240ms opacity transition when the tab changed during scroll. Tab labels transition colour and text-shadow over 200ms. The first panel copy reads: most integration work starts as a business process, not a perfect specification; solutions engineers ask the right questions and turn context into a buildable plan. Write equivalent fictional copy for the other two panels, one short paragraph each.

Beside the tabs, an animated chat-card visual: a small blueprint-style card showing a conversation between a customer and the delivery team, with message rows revealing in sequence. Each message row runs a reveal animation of 780ms linear; the capture recorded seven assistant rows and three customer rows at 780ms. A status row shows a connecting state with a spinning status dot rotating over 5500ms linear. A profile element in the card transitions transform, filter and opacity over 480ms with cubic-bezier(0.22, 1, 0.36, 1). Above the card, a typewriter header types three lines in sequence once the section becomes visible: mask rectangles wipe each line over 400ms, 550ms and 850ms, starting at delays of 2100ms, 2600ms and 3250ms, with steps easing of 26, 30 and 32 steps respectively in the stylesheet; glyphs settle over 280ms at the same three delays, and a cursor blinks over 2100ms. All of these were recorded by CDP with those exact durations and delays. Trigger the whole sequence once, when the section first enters the viewport, using an intersection observer; do not replay it on every scroll pass.

## §7 Testimonials

Eyebrow-free section headed "Leaders trust us. Operators depend on us." A large feature card cycles through five fictional testimonials. Each quote is two to three sentences about connecting a storefront, an enterprise resource planning system, a customer database or a warehouse tool, followed by an invented name and job title: for example a director of operations, a chief operating officer, a director of information technology, a vice president of information technology and a director of finance. Invent all five quotes and all five people; keep the operational, specific tone and avoid superlatives that read as advertising.

Motion, all recorded by CDP nine times over during the capture, which shows the cycle advancing roughly every few seconds:

- The image layer crossfades: opacity over 600ms with cubic-bezier(0.45, 0, 0.2, 1), active and next layers both recorded.
- The outgoing copy exits over 300ms, and the incoming copy enters over 300ms. The stylesheet names cubic-bezier(0.45, 0, 0.2, 1) for both; the rendered capture reports linear, and the rendered value wins, so use linear. The enter keyframes are measured: from opacity 0 and filter blur(10px) to opacity 1 and no blur.
- The card itself transitions over 600ms.
- Below the feature card, a three-column grid with a 16px gap holds smaller quote cards. The stylesheet variables define the column width as one third of the container minus the gaps; keep that arithmetic.

Advance the feature card on a timer, pause on hover and on focus within, and provide previous and next controls with visible labels for keyboard users. The exact timer interval was not recorded; use five seconds and mark it in a code comment as a chosen fallback, not a measured value.

## §8 Statistics

Headline across three short lines: "The numbers", "speak", "for themselves." Supporting copy: behind each update is a real production workflow, moving data between business systems and keeping operations running every minute. A Book a demo button sits beside the copy. An "Annual figures" label introduces four statistics, each with a sliding-digit counter:

- API calls, a ten-digit count.
- Records processed, in the hundreds of millions.
- Workflow runs, in the hundreds of millions.
- Data processed, in the hundreds of terabytes.

Invent the exact figures; they must be plausible for a large integration platform and must be written as digits because the counter mechanism is the point of the section. Each digit sits in a reel of the ten digits stacked vertically; the reel transitions transform over 800ms with cubic-bezier(1, 0, 0.35, 0.95) after a 1200ms delay. The script chunk carries the same values as literals, duration eight tenths of a second and ease array 1, 0, 0.35, 0.95, and the CDP pass recorded ninety-four of these reel transitions at 800ms with that easing and a 1200ms delay, one per digit position across the counters. The stylesheet fallback for the reel is 720ms with the default ease, but the rendered 800ms value wins. Trigger the counters once when the section enters the viewport; digits roll upward to their final values and stop. The card frame behind the statistics transitions opacity over 2200ms, and its pseudo-element borders transition opacity and transform over 2200ms, a slow settle as the section arrives. Statistic value links transition colour over 160ms.

## §8A Motion Table

| # | Element and trigger | Property, from to | Duration | Delay or stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Award badge, on load | opacity 0.01 to 1, blur 8px to 0, translateY 18px to 0 | 820ms | 0ms | linear | CDP rendered |
| 2 | Hero headline, on load | opacity 0.01 to 1, blur 8px to 0, translateY 18px to 0 | 820ms | 180ms | linear | CDP rendered |
| 3 | Hero subtitle, on load | opacity 0.01 to 1, blur 8px to 0, translateY 18px to 0 | 820ms | 520ms | linear | CDP rendered |
| 4 | Badge glow drift, ambient | translateX negative 22px to positive 22px around centre | 6500ms and 9000ms | none | not recorded | CSS measured |
| 5 | Orbit flares top and bottom, on load | travel along prompt box outline | 1420ms | 900ms | linear | CDP rendered |
| 6 | Orbit outline path, on load | stroke draw-in, forwards | 820ms | 1420ms | linear | CDP rendered |
| 7 | Prompt box surface, on load | opacity to 1, forwards | 240ms | 1960ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered |
| 8 | Prompt box bloom, on load | scale and opacity, forwards | 900ms | 2020ms | linear | CDP rendered |
| 9 | Listening trail, voice active | rotation, infinite, second trail offset | 2800ms | negative 1400ms offset | linear | CSS measured |
| 10 | Prompt input growth, typing | height and margin-bottom | 180ms | none | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered |
| 11 | Header solid state, on scroll | background, border colour, backdrop filter | 220ms | none | ease | CDP rendered |
| 12 | Header logo variants, over dark section | opacity crossfade | 200ms | none | ease | CDP rendered |
| 13 | Navigation items and underlines, hover | colour, opacity, background | 200ms | none | ease | CDP rendered |
| 14 | Dropdown panels, hover or focus | opacity and transform | 180ms | none | ease | CSS measured |
| 15 | Dropdown rows and icons, hover | background, opacity | 160ms | none | ease | CSS measured |
| 16 | Mobile menu button lines, toggle | transform, opacity, stroke | 320ms, 240ms, 300ms | none | ease | CSS measured |
| 17 | Mobile menu and backdrop, toggle | opacity, filter | 280ms | none | ease | CSS measured |
| 18 | Mobile accordion panel, toggle | grid-template-rows | 400ms | none | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 19 | Logo shells, carousel rotation | opacity 900ms, transform | 1800ms | timer, interval not recorded | cubic-bezier(0.45, 0, 0.2, 1) | CDP rendered |
| 20 | Logo entry and exit slots | opacity and transform | 1800ms | none | cubic-bezier(0.45, 0, 0.2, 1) | CDP rendered |
| 21 | Mobile logo marquee, ambient | translateX 0 to negative 50 percent, infinite | 54000ms | none | linear | CSS measured |
| 22 | Blueprint orbit rings, ambient | rotation, infinite | 40000ms inner, 80000ms outer | none | linear | CSS measured |
| 23 | Tab indicator, tab change | transform and width, opacity 240ms | 560ms | none | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered |
| 24 | Chat card message rows, section visible | reveal, opacity and rise | 780ms | sequenced, exact stagger not recorded | linear | CDP rendered |
| 25 | Chat card profile, section visible | transform, filter, opacity | 480ms | none | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered |
| 26 | Status dot spin, connecting | rotation | 5500ms | none | linear | CDP rendered |
| 27 | Typewriter lines one to three, section visible | mask wipe with steps easing | 400ms, 550ms, 850ms | 2100ms, 2600ms, 3250ms | steps(26, end), steps(30, end), steps(32, end) | CDP rendered |
| 28 | Typewriter glyph settle and cursor | settle 280ms, cursor blink 2100ms | 280ms | 2100ms, 2600ms, 3250ms | linear | CDP rendered |
| 29 | Testimonial image crossfade, cycle | opacity | 600ms | cycle timer not recorded | cubic-bezier(0.45, 0, 0.2, 1) | CDP rendered |
| 30 | Testimonial copy exit and enter, cycle | opacity, blur 10px to 0 on enter | 300ms each | none | linear | CDP rendered |
| 31 | Statistics digit reels, section visible | transform roll to final digit | 800ms | 1200ms | cubic-bezier(1, 0, 0.35, 0.95) | CDP rendered |
| 32 | Statistics card frame, section visible | opacity, border pseudo-elements opacity and transform | 2200ms | none | ease | CSS measured |
| 33 | Chat launcher, hover and appear | opacity, visibility, box-shadow, colour; badge pop 240ms | 200ms and 240ms | none | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 34 | Voice level bars, connecting | transform pulse, infinite | 1000ms | 120ms, 240ms, 360ms stagger | ease-in-out | CSS measured |
| 35 | Buttons and section links, hover | all properties, background, box-shadow | 160ms to 200ms | none | ease | CSS measured |
| 36 | Auth modal controls, if built | opacity, background, box-shadow | 150ms | none | ease | CSS measured |

Reduced-motion fallback for every row: final state immediately, no blur, no travel, no rotation, counters showing final digits, marquee static with the first set of wordmarks visible, testimonial cycle manual only.

Library note: no motion library was verified in the script chunks. The page uses CSS transitions and keyframes plus intersection observers and timers in hand-written script; the sliding-number easing and duration appear as plain literals in a chunk, matching the rendered capture. Build it the same way. If a library is preferred, a free alternative is the Web Animations API built into the browser, which can reproduce every row above without a dependency.

## §9 Closing call to action and footer

Closing section: headline "Ready to connect everything?" then "Let us talk." on the second line, with a Contact us button. A grid-dot and grid-line decorative pattern sits behind this section in the stylesheet; draw it with CSS gradients at low opacity, with the company mark centred in the pattern as a placeholder glyph.

Footer: the wordmark and tagline "Connect anything. Automate everything." repeated, then three link columns. Products: Sable, Patchboard Builder, Sign in to Patchboard, Universal API, Embedded integrations, Full-service integrations, Apps directory. Popular integrations: a list of invented integration categories such as warehouse systems, storefront platforms, customer databases, help desks, accounting tools and field-service apps, each phrased as a category, never a real product name. Company: About, Blog, Contact, Speak to a human, Status, Partner with Circuitry Junction, Trust Center, Privacy Policy, Terms of Service, Terms of Use. Footer links transition colour over 200ms; social icons transition colour over 200ms and their images transition filter over 200ms. A copyright line carries the fictional company name and the current year. One sentence in the footer invites email, written so the address hello@circuitryjunction.example sits mid-sentence with words after it.

Floating chat launcher: a pill in the bottom corner labelled "Ask Circuitry Junction". It transitions opacity and visibility over 200ms and box-shadow and colour over 240ms with cubic-bezier(0.22, 1, 0.36, 1); its badge pops in over 240ms with the same easing, and a hero-surface variant of the launcher fades in over 240ms after a 1960ms delay in step with the prompt box. Opening the panel is a state change; the panel interior was not captured, so build a simple panel with a greeting, three suggested questions and a text input, and mark the interior layout as your own construction in a comment.

## Responsive

Measured breakpoints in the stylesheet: 1440px, 1359px, 1280px, 1220px, 1100px, 1080px, 1024px, 1000px, 960px, 900px, 800px, 768px, 760px, 640px, 480px, 380px and 360px, with the heaviest use at 640px (eleven blocks), 768px (six), 480px (four), 1100px (four) and 900px (four). A mobile capture at 390 by 844 recorded the hero headline at 32px with no horizontal overflow.

- At and below 1100px, two-column sections stack: the 400px left column and 620px right column become full width in reading order.
- At and below 900px, the testimonial three-column grid becomes one column and the statistics grid becomes two columns.
- At and below 768px, the centre navigation collapses into the menu button, the vertical hairlines hide, and the logo strip switches from the rotating carousel to the 54000ms marquee.
- At and below 640px, section headlines step down from 38px toward 28px, the hero headline reaches 32px at 390px wide, the prompt box stacks its button below the input, and footer columns wrap two per row.
- At and below 480px, statistics stack one per row, the chat launcher shrinks to its icon and short label, and page frame padding stays at 12px.
- At 360px wide nothing may overflow horizontally; long statistic figures shrink with the digit size rather than wrapping mid-number.

## What does not exist

- No video anywhere on the page. A code check of the served markup found zero video elements and zero video file references; do not add a hero video or background loop.
- No canvas element and no WebGL scene. The blueprint pattern, orbit rings and grid decorations are CSS and inline vector shapes.
- No pricing section, no pricing table and no currency figures.
- No photograph of any person. Testimonial imagery is a labelled placeholder panel; customer logos are invented wordmarks in type.
- No real customer names, real product names, real integration brand names or real award-body names anywhere in the build.
- No cookie banner was captured; do not invent one. No newsletter form; the only form-like element is the hero prompt box and the chat panel input.
- No scroll-jacking, no smooth-scroll library and no parallax was recorded. Scrolling is native; reveals are triggered by visibility, not by scroll position scrubbing.
- The auth modal behind Sign in exists in the stylesheet with 150ms control transitions, but its interior was not captured; either omit it and link Sign in to a placeholder anchor, or build a minimal dialog and label the interior as constructed, not measured.

## Build

Build one self-contained page. Structure it as header, main with hero, logo strip, explanation, dark full-service section, testimonials, statistics and closing call to action, then footer and the floating chat launcher. Use semantic landmarks, one h1 for the hero headline, h2 for section headlines and h3 for card titles. Draw the orbit outline, blueprint rings and grid pattern with inline SVG and CSS gradients. Implement the logo carousel, testimonial cycle, tab indicator, typewriter sequence and digit counters in hand-written JavaScript with intersection observers and timers, honouring every duration, delay and easing in section 8A. Keep the ruled hairline grid behind the content at desktop widths. All copy is the fictional copy from this specification; where this specification gives a sentence, use it verbatim.

## Verify

- The hero entrance runs once on load: badge at 0ms, headline at 180ms, subtitle at 520ms, each 820ms from blur 8px and an 18px rise.
- The prompt box orbit sequence completes by about 2920ms: flares at 900ms for 1420ms, outline at 1420ms for 820ms, surface at 1960ms for 240ms, bloom at 2020ms for 900ms.
- The header turns solid on scroll with 220ms transitions and the logo crossfades over the dark section in 200ms.
- The logo strip rotates with 1800ms cubic-bezier(0.45, 0, 0.2, 1) transitions on desktop and marquees over 54000ms linear on mobile.
- The dark section typewriter types its three lines at delays of 2100ms, 2600ms and 3250ms exactly once, and the tab indicator slides over 560ms.
- The testimonial card crossfades its image over 600ms and swaps copy over 300ms linear, pausing on hover and focus.
- The statistic digits roll over 800ms with cubic-bezier(1, 0, 0.35, 0.95) after a 1200ms delay and land on the final figures.
- At 390px wide the hero headline is 32px and there is no horizontal overflow; at 360px wide nothing overflows either.
- With prefers-reduced-motion set, every element is in its final state immediately and no ambient rotation or marquee runs.
- A text search of the finished build finds no currency symbol, no currency code, no real company or product name, and exactly one email address, sitting mid-sentence.
