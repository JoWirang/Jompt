---
title: Railform
sourceUrl: https://outlign.co
siteType: Tech & SaaS
author: agot
tags: project management, creative agencies, client portal, saas, landing page
---

# Railform

## Role

You are a senior front-end engineer building a marketing homepage for a fictional project-management product. You reproduce layout, motion, and interaction behaviour faithfully from this specification, using only the fictional brand, copy, and placeholder media defined here.

## Goal

Build a single-page homepage for Railform, a simple, process-driven project management tool for creative agencies. The page opens with a blinking-caret headline and a demo video, names three agency pain points, then walks through a three-step process story, a benefits list, a bento-style feature grid with an internal-versus-client switch, an origin story, testimonials, two pricing plans written in words, and a closing call to action above a large footer. Motion is a designed reveal system: split-line headings rise or wipe in, rules draw themselves, tiles fill upward, and small floating interface cards land with a spring curve, all over a restrained off-white and near-black palette with one signal red.

## Rules

- Fictional brand only: the company is Railform, the plans are Starter and Studio, and every agency, person, and place named in testimonials is invented for this build. Never use any other company, product, or person name.
- No photographs of people. Every portrait, testimonial image, and product screenshot is a labelled placeholder panel with a soft gradient and a caption such as "Client portal preview placeholder". Never generate or embed a face.
- Money amounts are written in words, for example "twelve a month per agency user" and "nineteen a month per agency user". No currency symbols and no currency codes anywhere.
- Links that would leave the page point to paths on railform.example written mid-sentence, for example "the full changelog lives at railform.example/changelog for reference", never as the final token of a sentence.
- Motion values in section 8A are measured or rendered values, each labelled with its source. Implement them as written; do not substitute generic smooth defaults.
- Honesty labels: this specification was captured from served HTML, CSS, and JavaScript plus a headless-browser animation capture. No live visual observation was available, so anything marked "not observed" must be built to the stated fallback rather than invented detail.
- Capture outcome, stated plainly: the animation capture timed out on its first attempt waiting for full page load, then succeeded on its second attempt using a domcontentloaded navigation variant and recorded thirty-four rendered animation events, including floating-card landings, a clip-path step reveal, bento-switch transitions, caret blinks, and navigation transitions. Build those exactly as specified; remaining motion is specified from measured CSS and JavaScript literals.

# Replica Specification

## §1 Palette and type

Palette, measured from the served CSS custom properties:

- Signal red, the single brand accent: #ff3d00. It colours headline emphasis, link underlines, active switch states, and the signup pill pulse. A translucent version at sixty percent opacity starts the pulse shadow, fading to fully transparent.
- Brand dark: #252525, the main text colour and dark section background. Near-black ink for interface mockups: #1c1c1e, with greys #636366, #8e8e93, #48484a, #3a3a3c, and #2c2c2e, and pale fills #f2f2f7 and #f5f5f5.
- Page background is white #ffffff with off-white section fills in the #f5f5f5 to #f2f2f7 range. Hairlines use the pale greys above.
- Shader sphere colours, measured in the served markup data attributes: #3f6080, #617c91, #8e9bab, #b5b2ab, #cdc4b5, and #e6d3bb, with a dent colour #5a7f9c and strength 0.5. This muted blue-to-sand ramp is the only multicolour element on the page.
- Small interface accents measured in the custom stylesheet, for status dots and mockup chrome only: red #ff4245, orange #ff9230, yellow #ffd600, green #30d158, teal #00dac3, cyan #00d2e0 and #3cd3fe, blue #0091ff, indigo #6d7cff, purple #db34f2, and pink #ff375f. Keep these inside placeholder interface panels; the page itself stays red, dark, and off-white.
- A warm tan #b78a66 appears in mockup details. Link underline thickness is measured as the larger of 1.5px and 0.08em.

Type, measured:

- Display face: a grotesque in the Denim INK WD family, falling back to Inter and system sans. Weight 500, letter-spacing 0, line-height 110 percent for most display sizes and 120 percent for the extra-large step, with font synthesis of weight disabled. A free substitute with the same feel is Inter at weight 500 with tight tracking.
- Body face: Inter, falling back to system sans. Accent and numeric face: JetBrains Mono, falling back to ui-monospace and Menlo, used for eyebrows, step numbers, prices, and small labels.
- Display size steps, measured: extra-extra-large clamp from 3rem to 5rem at five viewport-width units, with a small-screen rule of the smaller of 2rem and 8.2 viewport-width units; extra-large clamp 2.25rem to 3.5rem, small-screen 1.75rem; large clamp 2rem to 2.5rem, small-screen 1.5rem; medium clamp 1.5rem to 2rem; small clamp 1.25rem to 1.5rem; extra-small clamp 1.125rem to 1.25rem at line-height 140 percent.
- The mobile capture measured the H1 at 31.98px in a 390 by 844 viewport with no horizontal overflow and a total page height of 14345px; treat roughly 32px as the small-screen H1 size, matching the smaller-of rule above.
- Section spacing tokens: a 3.5rem section gap and a 9rem extra-large section gap. Corner radii follow the measured scale from 0.25rem to 2rem, with extra steps at 4rem and 6rem for large panels; buttons and the navigation pill are fully rounded.
- Easing tokens, measured and reconciled: the custom layer redefines the utility defaults, so the effective values are ease-out cubic-bezier(0.22, 1, 0.36, 1), ease-in-out cubic-bezier(0.65, 0, 0.35, 1), ease-in cubic-bezier(0.4, 0, 1, 1), draw cubic-bezier(0.76, 0, 0.24, 1), and spring cubic-bezier(0.34, 1.56, 0.64, 1). The default transition is 150ms with cubic-bezier(0.4, 0, 0.2, 1). Where a rule names a token, use these effective values.

## §2 Global chrome and navigation

- A skip-to-content link comes first, transitioning transform over 150ms ease-out when focused (CSS measured).
- Fixed top navigation. Left: the Railform wordmark followed by a blinking underscore caret — cursor-blink keyframes hold opacity 1 from 0 to 45 percent, opacity 0 from 55 to 95 percent, and return to 1, over 2000ms linear infinite (CSS measured and rendered in the capture on both the navigation logo and the footer caret). The logo carries a custom property that transitions over 150ms ease-out (rendered in the capture); its visual role is a small progress or fill effect in the wordmark, exact appearance not observed, so implement a subtle fill sweep and label it a fallback.
- Navigation items: a "Product" dropdown containing "Smoother Projects", "Happy Clients", "Focused Teams", "Connect your AI", and "Switch to Railform"; then "Changelog", "About", and "Pricing" links; then a "Get Started" pill button and a "Sign up" action. Dropdown panels open with grid-template-rows and visibility transitions over 200ms ease-out, with the closed state delaying visibility by 200ms (CSS measured); dropdown links use the 150ms default transition, and the open link state transitions over 160ms with a 90ms component (CSS measured). The menu pill itself transitions border-radius over 120ms ease-out with a 200ms delay, and its items transition background-color and colour over 120ms (CSS measured).
- Scrolling state: once the page scrolls, the navigation gains a scrolling state transitioning all properties over 250ms ease-in-out (CSS measured; rendered as a 250ms ease-in-out transform transition). A sticking state uses the same 250ms ease-in-out. The bar height transitions over 100ms ease-in-out. The exact scrolled appearance, such as a filled pill background, was not observed live; implement a compact filled pill with a hairline border as the labelled fallback.
- Mobile navigation: small buttons inside the mobile menu transition opacity and translate over 200ms with cubic-bezier(0.22, 1, 0.36, 1) and delayed visibility (CSS measured). The served markup shows the mobile menu toggling an open class with a 250ms timing hint in its inline handler; keep the measured 200ms transitions and treat 250ms as the toggle duration fallback.
- Buttons, measured in detail: the base button transitions colour and background-color over 150ms, and border-color over 100ms linear with a 450ms delay. Its fill pseudo-element scales over 450ms with cubic-bezier(0.65, 0, 0.35, 1), and its arrow or caret pseudo-element translates over 200ms with cubic-bezier(0.22, 1, 0.36, 1). On hover, colour transitions over 200ms with a 200ms delay, border-color over 100ms linear with a 700ms delay, and the fill scales over 700ms with cubic-bezier(0.45, 0, 0.15, 1) — a slow red fill sweep that lags the text colour change. The plain button variant transitions border-color over 200ms, its underline scales over 180ms with cubic-bezier(0.22, 1, 0.36, 1), and on hover a caret after it blinks with the 2000ms cursor-blink after a 400ms delay. A signup pill pulses a red shadow ring: box-shadow from zero spread at sixty percent red to a 0.375rem spread fully transparent at seventy percent of the cycle (CSS keyframes measured; cycle duration was not isolated, so use 2000ms and label it a fallback).
- Text links inside paragraphs and lists carry an animated underline: background-size transitions over 400ms with cubic-bezier(0.65, 0, 0.35, 1) and colour over 250ms (CSS measured), using the measured underline thickness from section 1.

## §3 Hero and demo

- Eyebrow in mono: "PM made for agencies". H1 in the extra-extra-large display step across two lines: "Outline your process" then "align your clients", each line ending with the blinking underscore caret motif. Emphasis words take the signal red #ff3d00. The heading lines reveal with the split-line system in section 8A; a JavaScript timeline also animates a heading band with a clip-path wipe, measured in the bundle as a brow element wiping from inset(0 percent 0 percent 100 percent 0 percent) with an 8px rise to fully open over 600ms with a power3.out ease, and a heading line wiping from inset(-0.25em 100 percent -0.3em 0 percent) over 850ms starting at 450ms into the timeline (JavaScript literals; element mapping beyond the heading band was not fully readable, so apply them to the eyebrow band and first heading line as labelled).
- Supporting paragraph: "Stop losing profit to messy feedback and work that always goes off the rails, with the simple project management tool built around your process - keeping your team calm and your clients engaged."
- Two actions: "Watch demo" and a primary "Start free trial" pill using the measured button behaviour.
- Demo panel below: a video with controls, autoplay, inline playback, and preload auto, showing a "Loading the demo" state until data loads (served HTML measured). Here it is a labelled placeholder panel captioned "Product demo video placeholder" with a play control and the same loading label; do not embed any real video file. A separate testimonial video and an embedded walkthrough frame also exist in the served markup; both become labelled placeholders in this build.
- Floating interface cards drift over the hero or the following section: small user-interface chips that land with scale and translate transitions over 700ms with cubic-bezier(0.2, 0.9, 0.3, 1.15) after a 550ms delay, opacity over 400ms ease-out after the same 550ms delay, and later settle or exit with translate, opacity, and scale each over 250ms ease-in (all rendered in the capture, multiple events each). Build three such chips with generic labels such as "Approval requested", "Revision round two of three", and "Client viewed the portal", as placeholder panels.

## §4 Problem statement and process story

- Statement section: heading "Creative projects shouldn't feel like chaos. But somehow they always do" ending with the caret motif, set in the large display step in brand dark with strong words in signal red. The statement text carries a wipe animation: statement-wipe keyframes end at background-position 0 0, rendered in the capture as five events of roughly 7ms linear, which is treated as an interrupted or already-complete background wipe rather than a designed 7ms effect; implement a scroll-linked background-position wipe across the statement text and label the exact duration as not observed.
- Three numbered pain points in mono numerals: "01 Your process never runs quite the same project to project" with copy about a documented process in a wiki that the team still improvises; "02 Client communication gets messy" with copy about feedback scattered across emails, calls, docs, and chat; "03 Scope creep eats into your margins" with copy about untracked extra work and dragging revisions. Rows reveal with the row variant in section 8A: a rule draws over 900ms and the row content rises over 850ms after a 150ms delay.
- Pivot section: heading "Railform helps you ditch the headaches and put your process on rails" with the caret motif, supporting copy about a process-driven setup and built-in client portal, and four short promises: "Break work up into chunks from start to finish"; "Keep track of inclusions like revisions"; "Stop being asked where's my project at?"; "Get rock solid approvals at key steps".
- "How it works" eyebrow, then heading "Get your process out of your head and run it consistently in a tool your team and clients will actually want to use" with the caret motif. Three numbered steps, each with a screenshot placeholder panel that reveals by clip-path: the capture rendered two step-shot clip-path transitions over 800ms with cubic-bezier(0.65, 0, 0.35, 1). Step one, "Turn your SOPs into templates and stop starting from scratch", copy about breaking work into phases and steps. Step two, "Show your clients the project, not the chaos behind it", copy about the client view, education, videos, and feedback forms. Step three, "Set the scope up front and stop doing free revisions", copy about revision rounds and approvals built into the process. A work-layer crossfade also rendered at 700ms ease on opacity; use it when switching step imagery.

## §5 Benefits, feature bento, and the internal-client switch

- Benefits heading: "Running process-driven projects helps you", followed by five numbered rows: "Drastically reduce scope creep"; "Keep clients updated and engaged"; "Ensure your team sticks to the plan"; "Reduce mistakes and stress levels"; "Do better work and keep more project profits". Closing line: "Your agency runs like a system, not a scramble" with the caret motif, and a "Start free trial" pill. One testimonial sits here: "This is the only project management tool I've used that's actually saved me money", attributed to an invented founder at an invented agency, with a portrait placeholder and no photograph.
- Features heading block: eyebrow "Key features", heading "Everything your projects need, in one place.", and copy "Plan the work, run it with your team, and keep your clients in the loop - without stitching five tools together."
- Bento grid of eight features: "Dual sided projects" with copy about an internal workflow and client portal side by side, and a mockup placeholder showing a project named generically with Process, Messages, and Files tabs and Client versus Internal labels including "Not visible to client"; "Forecasting" on seeing what lands when; "Docs" on briefs and scopes living next to the work; "Boards" on board-style projects; "Integrations" on connecting AI agents, automation tools, and embeds, named generically only; "Time tracking" on timers from any task; "Chat" on team chat without another tool; "Deals pipeline" on turning a won deal into a project. Tiles reveal with the tile variant: fill upward by clip-path over 900ms ease-in-out, then inner interface rises over 800ms ease-out after a 450ms delay (CSS measured).
- The dual-sided feature carries a working switch between internal and client views. Rendered capture values: switch buttons transition background-color and colour over 200ms ease; the resting pane transitions opacity over 150ms ease; callouts transition translate, opacity, and scale each over 150ms ease. Build the switch so toggling crossfades the mockup pane and moves its callout labels with exactly those timings.
- A shader sphere canvas decorates one section: aria-hidden, gradient type sphere, the six measured colours plus dent colour and 0.5 strength from section 1, fading in with an opacity transition over 700ms ease once live (rendered in the capture). A free alternative is a canvas radial-gradient sphere using the same colours; it must remain decorative and never block text.

## §6 Origin, testimonials, pricing, closing, footer

- Origin section: eyebrow "Railform's origin", heading "In our own agency, we struggled to stick to a calm and repeatable process" with the caret motif, and four short paragraphs in the captured spirit: years without a process, knowledge trapped in heads, a thorough wiki nobody opened, and the realisation that a process must be tied to the work. Signed by three invented founders with invented first names, plus an "Our story" link pointing at railform.example/about mid-sentence.
- Testimonials heading: "Loved by creative teams and their clients" with the caret motif. Three quote cards with invented agencies, invented people, and invented cities, each praising the client portal or the lean feature set; one card carries a "Play video" control with a "Loading the video" state, built as a labelled placeholder. Portrait areas are gradient placeholders with captions, never faces.
- Pricing heading: "Two simple plans, one easy choice." with "Free for 30 days, then pick the plan that suits.", a "Compare the plans" link, and the note "Client users are always free." A monthly-annual toggle labelled "Monthly" and "Annually" with "Save 20%" written as "Save twenty percent" in visible copy if numerals are avoided, or keep the numeral with the word percent; never use a currency symbol or code.
- Starter plan: "twelve a month per agency user" billed annually, with a billed-monthly alternative noted in words, described as "Projects, templates and a client portal, with unlimited clients.", a "Start free trial" pill, "No credit card required.", and feature rows "Projects, tasks and templates", "Client portal, with client users always free", and "Unlimited clients and projects".
- Studio plan: "nineteen a month per agency user" billed annually, described as "Everything in Starter, plus time tracking, scheduling, deals and white label.", with rows "Everything in Starter", "Time tracking", "Scheduling", "Deals pipeline", and "White label your workspace". Toggle behaviour beyond swapping the billed note was not observed; implement a simple price and note swap with the 150ms default transition and label it a fallback.
- Closing section: heading "Run your projects, so they don't run you.", copy "Get your process out of your head, try it with one client, and feel the difference on the very next project.", actions "Try for free" and "Start free trial", and the lines "Outline your process." and "Align your teams." A newsletter block headed "Join the newsletter" with the caret motif, copy "An irregular newsletter for creative folk from the founders of Railform.", fields "First Name", "Last Name", and "Email", a "Subscribe" button, and success copy "You're on the list. Thanks for subscribing!" Form submission behaviour, including validation messages, was present in the served code but is not reproduced beyond inline success and error states with generic copy.
- A seasonal offer banner exists in the served markup, offering half price for the first six months with an end date and terms. Reproduce it only as a generic dismissible banner with amounts in words, for example "half price for your first six months", or omit it entirely and note the omission in code comments; do not reproduce real dates or terms.
- Footer: the Railform wordmark with blinking caret, "Get our updates" capture, link columns "Product" with the five product entries, then "What's new" with "Changelog" and "Roadmap", "About", "Pricing", "Blog", and "Contact", legal links "Privacy", "Terms", and "Cookies", and a copyright line for Railform with the current year. Footer links use the 150ms default transition; social icons transition transform and filter over 150ms ease-out (CSS measured). A cookie notice with "Accept" and a policy link pointing at railform.example/cookies mid-sentence may be included as a static bar; its entrance was not observed.

## §8A Motion Table

Trust order used for reconciliation: rendered capture first, then CSS measured, then JavaScript literal, then visual impression. No live visual observation was available. The reveal system is class-driven: elements start armed, an observer marks them revealed, and CSS animations run backwards-filled with a per-element reveal delay. Observer configuration measured in the bundle includes root margins of minus fifty percent top and bottom, zero zero minus twelve percent zero, and fifteen percent zero, with thresholds including zero; exact mapping per component was not readable, so use the minus-twelve-percent bottom margin for reveals as the labelled default.

| # | Element / trigger | Property, from → to | Duration | Delay / stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Floating interface chips, landing | scale and translate into place | 700ms | 550ms delay | cubic-bezier(0.2, 0.9, 0.3, 1.15) | rendered capture |
| 2 | Floating interface chips, landing | opacity 0 → 1 | 400ms | 550ms delay | ease-out | rendered capture |
| 3 | Floating interface chips, settle or exit | translate, opacity, and scale | 250ms each | 0ms | ease-in | rendered capture, three events each |
| 4 | Process step screenshot, reveal | clip-path inset closed → open | 800ms | 0ms | cubic-bezier(0.65, 0, 0.35, 1) | rendered capture, two events |
| 5 | Work layer switch | opacity crossfade | 700ms | 0ms | ease | rendered capture |
| 6 | Bento switch buttons | background-color and colour | 200ms | 0ms | ease | rendered capture |
| 7 | Bento resting pane | opacity | 150ms | 0ms | ease | rendered capture |
| 8 | Bento callouts | translate, opacity, scale | 150ms each | 0ms | ease | rendered capture |
| 9 | Shader sphere canvas, becomes live | opacity 0 → 1 | 700ms | 0ms | ease | rendered capture |
| 10 | Navigation logo caret and footer caret, continuous | opacity 1 hold, 0 hold, blink loop | 2000ms | 0ms | linear | rendered capture plus CSS keyframes |
| 11 | Navigation bar, scrolling state | transform and related properties | 250ms | 0ms | ease-in-out | rendered capture plus CSS |
| 12 | Navigation logo custom property | fill progress value | 150ms | 0ms | ease-out | rendered capture plus CSS |
| 13 | Statement text wipe | background-position to 0 0 | not observed; rendered artefacts near 7ms are not the design value | 0ms | linear in artefacts | rendered capture plus CSS keyframes |
| 14 | Split-line heading, lines variant | opacity 0 and translateY 0.45em → natural, per line | 800ms | reveal delay plus 90ms per line index | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 15 | Split-line heading, wipe variant | clip-path inset(-0.3em 100 percent -0.35em 0) → inset(-0.3em 0 -0.35em 0) | 850ms | reveal delay plus 150ms per line index | cubic-bezier(0.76, 0, 0.24, 1) | CSS measured |
| 16 | Generic rise reveal | opacity 0 and translateY 1.75rem → natural | 850ms | reveal delay | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 17 | Row reveal | rule scaleX 0 → 1 over 900ms; row children rise over 850ms | 900ms / 850ms | children delayed 150ms past reveal delay | cubic-bezier(0.65, 0, 0.35, 1) / cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 18 | Note reveal | arrow path draw 550ms, arrow head draw 250ms, label fade 600ms, chip land 550ms from translateY 0.75rem | 550ms / 250ms / 600ms / 550ms | delays 150ms, 650ms, 0ms, 200ms past reveal delay | ease-in-out, ease-out, ease, cubic-bezier(0.34, 1.56, 0.64, 1) | CSS measured |
| 19 | Tile reveal | clip-path inset(100 percent 0 0) → inset(0); inner interface rise | 900ms / 800ms | inner delayed 450ms | cubic-bezier(0.65, 0, 0.35, 1) / cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 20 | Focus reveal | filter blur 14px and scale 1.04 → sharp at scale 1 | 1100ms | reveal delay | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 21 | Cells reveal | each cell child rises 850ms | 850ms | 110ms per step index | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 22 | Marks reveal | check path stroke draw | 450ms | 200ms plus 90ms per step index | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 23 | Grid reveal | vertical rules scaleY 900ms, horizontal rules scaleX 900ms, media fill down 1000ms, quote rise 850ms, author rise 850ms | 900ms to 1000ms | staggers 45ms and 90ms per index; media 300ms, quote 650ms, author 800ms | cubic-bezier(0.65, 0, 0.35, 1) and cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 24 | Wipe utilities | clip-path from left or right edge to full | 1000ms | 0ms | ease-in-out | CSS measured |
| 25 | Primary button hover | fill scale 450ms to 700ms hover timing, caret translate 200ms, colour 200ms delayed 200ms, border 100ms linear delayed 700ms | see section 2 | delays 200ms, 450ms, 700ms by property | cubic-bezier(0.65, 0, 0.35, 1), cubic-bezier(0.45, 0, 0.15, 1), cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 26 | Navigation dropdowns and pill | grid rows 200ms, pill radius 120ms delayed 200ms, items 120ms, open state 160ms and 90ms | 90ms to 200ms | visibility delayed 200ms on close | ease-out and ease-in-out | CSS measured |
| 27 | Accordion and dropdown content, generic | label and icon 250ms, content 500ms | 250ms / 500ms | 0ms | not stated, use default ease | CSS measured; homepage use not confirmed |
| 28 | Hero heading band timeline | clip-path wipe with 8px rise; heading line wipe | 600ms / 850ms | second wipe at 450ms in timeline | power3.out for the band | JavaScript literal |
| 29 | Additional bundle timelines | durations 900ms and 1200ms present without readable element mapping | 900ms / 1200ms | not observed | not observed | JavaScript literal, unmapped |
| 30 | Waiting dots and carousel spinner, if built | opacity and scale pulse; rotate loop | not isolated | 0ms | not isolated | CSS keyframes measured; components not confirmed |

Notes on reconciliation: easing tokens are redefined by the custom stylesheet layer, so token names resolve to the effective curves in section 1, not the utility defaults; a generic utility transition remains 150ms with cubic-bezier(0.4, 0, 0.2, 1) unless a duration utility of 150ms, 200ms, 300ms, 500ms, or 700ms on small screens overrides it. Duration census across the stylesheet peaks at 200ms and 150ms, with a long tail through 250ms, 300ms, 350ms, 450ms, 700ms, 850ms, and 900ms; the table above assigns the meaningful values to their elements rather than listing the census. Libraries verified from the bundle include a scroll-animation engine, a carousel, and a reactive attribute framework for toggles and forms; free alternatives are hand-rolled intersection-observer reveals with the same CSS animations, a scroll-snap carousel, and plain script toggles, provided every measured value is kept. No smooth-scroll library was found in the bundle.

## Responsive

- Breakpoints measured in the served CSS: 640px, 768px, 1024px, 1280px, and 1536px minimum-width steps, matching 40rem, 48rem, 64rem, 80rem, and 96rem, plus a 1729px extra-wide step and a 360px small-phone guard. Build mobile-first, widen the bento grid at 768px, and use the full multi-column layouts from 1024px.
- Mobile capture facts: 390 by 844 viewport, H1 at 31.98px, no horizontal overflow, page height 14345px. Display steps already carry small-screen sizes in section 1; use them below 768px rather than shrinking desktop clamps further.
- Navigation collapses to the mobile menu below 1024px as a stated fallback, since the exact collapse point was not isolated; the measured mobile-menu button transitions in section 2 still apply. Pricing plans stack below 768px, testimonial cards stack below 768px, and the bento grid becomes one column with the internal-client switch still operable by touch.
- Hover-dependent motion, including the button fill sweep and link underlines, is guarded by hover-capable media queries in the source pattern; on touch devices keep the resting states fully legible and never hide content behind hover.
- Reduced motion: eleven reduced-motion blocks and nine no-preference blocks were measured in the served CSS. Under prefers-reduced-motion, disable the caret blink, statement wipe, split-line travel, tile fills, floating-chip landings, shader drift, and button fill sweep; show every revealed element in its final state immediately; and keep the internal-client switch as an instant swap. No-preference is normal play and keeps the full table above.

## What does not exist

- No free-plan tier, seat calculator, or checkout on this page; pricing is two plans with a trial call to action only.
- No product login form, workspace switcher, or live application surface; every interface visual is a placeholder panel.
- No blog index or article cards on the homepage, only footer and navigation links.
- No logo wall of customer brands was present in the captured copy; do not invent one.
- No chat widget or support bubble was captured; do not add one.
- No photographs of people anywhere, including testimonial portraits; placeholders only.
- Carousel and accordion styles exist in the shared stylesheet, but no carousel or accordion component was confirmed in the homepage markup; do not build them unless a section above asks for them.

## Build

Build one static page with semantic sections in the order given: skip link, fixed navigation with dropdown and mobile menu, hero with demo placeholder and floating chips, statement and pain points, pivot, three-step process story, benefits, feature bento with internal-client switch and shader sphere, origin, testimonials, pricing, closing and newsletter, optional generic offer banner, cookie bar, and footer. Use the measured palette, type steps, and easing tokens from section 1, placeholder panels for all media, and the motion table values exactly, each traceable to its labelled source. Keep the fictional brand Railform everywhere, write amounts in words, and place every external-looking link on railform.example mid-sentence. Prefer hand-rolled observer reveals and toggles; no build step, framework, or network dependency is required.

## Verify

- Search the finished build for any real brand, person, agency, or place name from outside this specification; the only company name present is Railform, with invented testimonial names.
- Confirm no currency symbol or currency code appears, and every amount is written in words, including twelve and nineteen a month.
- Confirm every external-looking link sits on railform.example and appears mid-sentence, never as the final token of a sentence.
- Confirm no photograph or generated face of a person appears; every media area is a labelled placeholder.
- Check floating chips land over 700ms with cubic-bezier(0.2, 0.9, 0.3, 1.15) after a 550ms delay, step screenshots wipe by clip-path over 800ms, and the bento switch uses 200ms button and 150ms pane timings.
- Check carets blink at 2000ms linear, split-line headings rise 800ms with 90ms per-line stagger or wipe 850ms with 150ms per-line stagger, and tiles fill over 900ms with inner interface delayed 450ms.
- Check primary buttons sweep their fill over 700ms on hover with the colour change delayed 200ms, and navigation gains its scrolling state over 250ms ease-in-out.
- Check at 390px width: H1 near 32px, no horizontal overflow, mobile menu and pricing toggle fully usable, and reduced-motion mode shows all content without animation.
