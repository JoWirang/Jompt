---
title: Brightline Agents
sourceUrl: https://www.happyrobot.ai/
siteType: Tech & SaaS
author: tole
tags: ai-agents, saas-platform, logistics, voice-demo, enterprise
---

# Brightline Agents

## Role

You are a front-end developer building a homepage for Brightline Agents, a fictional AI-native platform that deploys, evaluates, and manages AI agents for business operations, together with one heading-only second view reached from the footer. The homepage is a single centred column on a pale warm-grey ground: an announcement bar, a header with two dropdown panels, a very large centred hero headline with an inert email row and a dark blue-to-purple gradient voice-call demo panel, a proof band with four story cards and six customer name cells, a platform-diagram section holding the animated line diagram, an eight-card industries grid, a three-card platform section, an enterprise-oversight section, a final call to action with the same inert email row, and a pale four-column footer. Build only what is described here. Add no pricing table, no FAQ, no blog, no working form, no login screen, no chat widget, and no extra product pages.

## Goal

One self-contained page that feels calm, spacious, and enterprise-ready: pale warm grey and white surfaces, near-black text, dark blue-grey panels, one blue-to-purple gradient panel as the visual centrepiece, and a single red accent used sparingly. The copy is short and confident, the sections are generously spaced, and every control whose destination was not verified is inert rather than pretending to work, while the rendered motion recorded in §8A — navigation and link fades, dropdown panels, a line-diagram graphic, and card image scaling — is reproduced exactly as tabled. The second view contains a single heading and a way back, nothing more. Load nothing external, embed no real photography or video, and play no audio. Every visual panel is a labelled placeholder box describing what belongs there, and the customer names in the strip are plain text labels, never drawn logos.

## Rules

- Use only the fictional brand, customer names, copy, and labels written in this prompt. No other company, product, or person is named anywhere on the page.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Any other tone is described in words and mixed from those colours at partial opacity.
- Motion must follow the motion table in §8A, whose rendered rows come from completed rendered captures at desktop and mobile widths (291 animations and transitions started on desktop, 101 on mobile). Reproduce those durations, delays, and easings exactly. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing; in particular, never invent a timing for scroll reveals or for the voice-call panel.
- Stylesheet-only timings for components with no rendered evidence on this homepage are not reproduced and are not listed as build instructions.
- Respect reduced-motion preferences: looping and intro motion rests in its final readable state, and hover and dropdown transitions become instant. No content may depend on an animation finishing to be readable.
- All links point to in-page anchors or to addresses ending in .example. The only working link on the homepage is the footer item that opens the second view, and the only working link there returns home. Navigation dropdown panels may open and close with the §8A timing, but every destination inside them, and every other nav item, button, card, and footer item, is inert text or a button with no navigation action.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: voice-call demo panel, dark blue-to-purple gradient".
- No popup, award badge, chat widget, or consent prompt appears anywhere on the page; the slim announcement bar at the very top is inert text, and the two email fields collect and submit nothing.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Pale warm grey #F0EEEB: the page ground behind the hero and between white sections.
- White #FFFFFF: section surfaces, cards, the proof band, and text on dark panels.
- Warm near-black #0E0D0C: primary text, the hero headline, and the dark buttons.
- Dark blue-grey #101828: the darkest panels and the announcement bar ground.
- Platform blue #1447E6: the blue end of the voice-call demo gradient.
- Violet #AC4BFF: the purple end of the voice-call demo gradient.
- Signal red #E40014: the single small accent, used for the "AI Agents" label in the enterprise-oversight section and nothing else.

Colour beyond these values — the soft shadow under a card, the pale border of a card, the muted grey of secondary text, the pink warmth inside the gradient — is described in words and mixed from the colours above at partial opacity. The page stays pale, white, and near-black; the gradient panel and the one red label are the deliberate interruptions.

Typography by character only, never by name. Everything is set in a plain, neutral, humanist sans-serif. The hero headline is very large, bold, and tightly set, centred across most of the content width. Section headings are large and bold but clearly smaller than the hero. Body copy is regular weight at a comfortable reading size with calm line height. Navigation, chips, buttons, and footer items are small plain sans-serif, with the navigation items in spaced capital letters. A matching plain monospace character may be used for small technical labels if needed, but no label on the page requires it. Corners are gently rounded on cards, panels, and buttons, and square on the full-width bands and footer.

## Announcement bar and header

At the very top sits one slim announcement bar, a single centred line of small text reading "New: Brightline Agents raises its latest round to put AI workers to work across the real economy", with a short label at its right reading "Latest round — AI workers for the real economy". The bar is inert text; choosing it does nothing.

Beneath it, a slim header row sits at the top of the pale page. At the left stands the wordmark "Brightline Agents" in bold near-black text; the exact original wordmark treatment was not separately recorded, so plain bold text is the build. Across the centre and right, in this exact order, stand the navigation items "Platform" and "Solutions", each with a small chevron, then "Customers", "Newsroom", and "Careers", followed by a dark button reading "Book a demo". "Platform" and "Solutions" open dropdown panels beneath the header (opacity, height, and chevron timing in §8A); navigation and link items fade in opacity and colour on hover with an underline that scales in, at the §8A timings. No destination was verified for any item, so every destination is inert.

The "Platform" dropdown panel holds, in this exact order: "Platform Overview", "Loom", "Field", and "Enterprise Oversight" as its first group; then "Agents" with four small chip labels beneath it — "Workflows", "Conversational AI", "Reasoning agents", and "Scalability"; then "Performance" with chips "Targets", "Tests", "Audits", and "Self-improving Agents"; then "Context" with chips "Memory", "Edge", and "External systems"; and finally three plain rows, "Interfaces", "Security & reliability", and "Developer tools". The "Solutions" dropdown panel holds two groups and one feature card: first the industries "Logistics", "Utilities", "Airlines", "Finance", "Insurance", "Manufacturing", "Retail", and "Telecom"; then the functions "Customer support", "Sales", "Finance", "Operations", and "HR & recruiting"; and at its side a bordered feature card headed "Solutions" with the line "Built for the real economy" and the sentence "AI workers deployed into the operations that move goods, keep the lights on, and serve customers." Every entry, chip, and the feature card is inert; the panels only open and close.

On narrow screens the same header keeps the wordmark, the "Book a demo" button, and a two-line menu icon. Tapping the icon morphs it into a close cross and expands a mobile navigation panel (timings in §8A) whose rows stand in this exact order: a "Platform" accordion row that expands to the same Platform entries and chips as the desktop dropdown, a "Solutions" accordion row that expands to the same industries and functions with the "Built for the real economy" line, then plain rows "Customers", "Newsroom", and "Careers". Every mobile row is inert beyond expanding and collapsing.

## Hero

Beneath the header, the hero fills most of the first screen on the pale warm-grey ground with generous empty space above and below. The headline, very large and bold, reads: "Agents, ready for work". Beneath it, in regular body text across a narrower measure, the subcopy reads: "Brightline Agents is the AI-native platform that deploys, evaluates, and manages AI agents for your operations." Beneath the subcopy stands one inert email row: a text field with the placeholder "Enter your work email" and a dark button reading "Book a demo" beside it. The field collects and submits nothing; typing in it and choosing the button do nothing. Beneath the email row sits a wide labelled placeholder panel filled with a dark gradient running from platform blue to violet, reading "Placeholder: voice-call demo panel, dark blue-to-purple gradient" in white text. The panel is completely still: no waveform moves, no transcript types itself out, and no audio or video plays. The animated line-diagram graphic does not belong to the hero; it sits in the platform-diagram section below, with its timings in §8A.

## Proof — customer stories and name cells

Below the hero, on a white band with a thin rule along its top, a large heading reads "Already at work in the real world", with a small inert "Customers" link beside it. Beneath the heading stand four story cards in a row, each carrying a small "Read story" label, a category word, and one metric line, in this exact order: "Global scale — 10+ live use cases across 3 divisions"; "Customer experience — 9.4/10 customer satisfaction in the first weeks"; "Performance — 78% autonomous execution on critical work"; and "Speed to deploy — Production-ready in 4 weeks". Each story card carries a labelled placeholder image area above its text; hovering a card scales that placeholder image slightly within its frame and fades the card heading, at the §8A card timings. Beneath the story cards stand six square name cells in a row, each holding one fictional customer name as a plain text label in spaced capitals — "NORTHVALE FREIGHT", "HARBORLINE", "J. M. CALDER", "FENWICK LOGISTICS", "ALDER TRANSIT GROUP", and "CASTELLAN" — with a small inert "Case study" label in each cell. The names are fictional stand-ins, rendered as quiet grey text, never as drawn or imitated logos, with no links and no marquee movement; the cells stand completely still apart from the §8A card hover timings on their placeholder areas.

## Platform diagram

The next section, on a tinted ground with a thin rule along its top, opens with a large heading: "The platform to build and orchestrate agents". Beneath the heading sits the line-diagram placeholder panel: a wide labelled panel reading "Placeholder: platform architecture line diagram" in which thin lines draw in on load, staggered, and then cycle continuously through their drawn states, with photo placeholder panels inside the graphic cycling in step and one small indicator dot blinking — every one of those timings exactly as tabled in §8A, where the rows name this graphic. This section, between the proof band and the industries grid, is the line diagram's only home on the page. Beneath the panel stands one inert button reading "Platform overview"; it does not navigate, because the only working "Platform overview" item is the one in the footer.

## Industries grid

The following section opens with a large heading: "Serving the industries that move the world". Beneath it stand eight square industry cards in a grid, each carrying a two-digit number, an industry name, and one short sub-label, in this exact order: "01 Telecom — Network provisioning"; "02 Utilities — Outage dispatch · field ops"; "03 Insurance — First notice of loss"; "04 Retail — Order status · returns"; "05 Airlines — Cargo rebooking · ops"; "06 Finance — Collections · settlement"; "07 Logistics — Carrier sales · track & trace"; and "08 Manufacturing — Supplier onboarding". Each card carries a labelled placeholder image area filling its square; hovering a card scales that placeholder image slightly within its frame and fades the card heading, at the §8A card timings. Every card is inert and navigates nowhere.

## Platform — three cards

The next section, on a warm tinted ground, opens with a large heading: "We handle the work that matters most". Beneath it stand three feature cards in a row on white, each carrying a labelled placeholder image area above a single bold heading and nothing else, in this exact order: "Complex workflows", "Entirely yours", and "Shared context". No body copy for the cards was recorded, so no card carries a paragraph, an icon, a link, or a button. Hovering a card scales its placeholder image slightly within its frame and fades its heading, at the §8A card timings — this card image scale belongs to these cards, the story cards, and the industry cards, and to nothing else.

## Enterprise oversight

The next section, on a white ground with a thin rule along its top, opens with a small red label reading "AI Agents", followed by a large heading: "This is enterprise oversight, end to end". Beneath the heading stand three short lines, each on its own line: "Your voice. Your brand. Your procedures." then "The Brightline Platform" then "Deploy, scale and manage every agent across your organization." Beneath the lines stands one inert dark button reading "Explore oversight". Nothing else stands in this section: no cards, no panel, and no form.

## Final call to action

Near the foot of the page, a centred closing block carries one large line: "Put agents to work in your enterprise." Beneath it stands the same inert email row as the hero: a text field with the placeholder "Enter your work email" and a dark button reading "Book a demo" beside it, collecting and submitting nothing. Nothing else stands in this block: no supporting sentence and no contact details.

## Footer

The footer is a pale band with a thin rule along its top and bottom, its link items in small regular text arranged in columns in this order: "Platform overview", "Loom", "Field", and "Enterprise Oversight" in the first column; "Agents", "Context", "Performance", "Interfaces", "Security & reliability", and "Developer tools" in the second; "Blog", "Customers", "Newsroom", "Hub", "Careers", "Media Kit", and "Trust center" in the third; and "Book a demo", "Contact", "Professional network", "Short posts", "Newsletter", "Terms of service", "Privacy policy", "Cookie policy", and "Consent Preferences" in the fourth. At one corner of the footer stands a small bordered language button reading "English" with a small downward marker; it is inert and opens no language list. Exactly one footer item works: "Platform overview" opens the heading-only second view described next. Every other item renders static and inert, because no other destination was verified. There is no footer wordmark block, no newsletter field, no address, no copyright line, and no back-to-top control.

## Platform overview second view

The second view is a separate plain view on the pale warm-grey ground containing a single large heading: "The operating system for AI agents". No body copy for this view was recorded, so no paragraph, card, image, or button is invented for it. A single small link reading "Back to home" returns to the homepage; that link is a build device so the view is not a dead end. The view is reached only from the footer item "Platform overview", and nothing else on the homepage leads to it.

## §8A Motion Table

Rendered evidence: completed rendered captures at a desktop viewport of 1440 by 900 (291 animations and transitions recorded as started) and a mobile viewport of 390 by 844 (101 started). Rows marked "Rendered" reproduce those exact durations, delays, and easings. Interrupted transitions that started part-way through are not listed as separate nominal timings. Anything with no rendered evidence is marked not recorded and stays static or changes instantly; no stylesheet-only timing is promoted to build motion.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Navigation and link fade | Hover | Navigation items, links, and buttons | Opacity and colour transition | 350 ms | 0 ms | cubic-bezier(0.33,0,0.15,1) | not recorded | Rendered — desktop |
| Underline scale | Hover | Underline beneath navigation and link items | Underline scales in from one side | 300 ms | 0 ms | cubic-bezier(0.33,0,0.15,1) | not recorded | Rendered — desktop |
| Chevron rotate | Dropdown open or close | Small chevron beside dropdown navigation items | Chevron rotates to point the other way | 300 ms | 0 ms | cubic-bezier(0.4,0,0.2,1) | not recorded | Rendered — desktop and mobile |
| Dropdown panel fade | Dropdown open or close | Dropdown panel surface beneath the header | Opacity transition | 280 ms | 0 ms | cubic-bezier(0.33,0,0.15,1) | not recorded | Rendered — desktop |
| Dropdown panel height | Dropdown open or close | Dropdown panel container beneath the header | Height expands and collapses | 420 ms | 0 ms | cubic-bezier(0.33,0,0.15,1) | not recorded | Rendered — desktop |
| Card heading fade | Hover | Card headings | Heading opacity transition | 150 ms | 0 ms | cubic-bezier(0.4,0,0.2,1) | not recorded | Rendered — desktop |
| Card image scale | Hover | Placeholder image area inside cards | Image scales up slightly within its frame | 600 ms | 0 ms | cubic-bezier(0.33,0,0.15,1) | not recorded | Rendered — desktop |
| Line-diagram intro | Load | Thin lines of the hero line-diagram graphic | Lines draw in, staggered across the graphic | 1600 ms | 60–540 ms staggered | linear | Line-draw keyframes recorded in capture | Rendered — desktop and mobile |
| Line-diagram loop | Load, continuous loop | Thin lines of the hero line-diagram graphic | Lines cycle through their drawn states, staggered | 18000 ms | 0–900 ms staggered | linear | Line-cycle keyframes recorded in capture | Rendered — desktop and mobile |
| Photo-panel loop | Load, continuous loop | Photo placeholder panels inside the line-diagram graphic | Panels cycle in step with the line loop, staggered | 18000 ms | 300–660 ms staggered | linear | Panel-cycle keyframes recorded in capture | Rendered — desktop and mobile |
| Indicator blink | Load, continuous loop | Small indicator dot | Dot blinks on and off | 2400 ms | 0 ms | linear | Blink keyframes recorded in capture | Rendered — desktop and mobile |
| Mobile menu icon | Tap | Two-line menu icon at mobile width | Lines translate and rotate into a close cross | 150 ms | 0 ms | cubic-bezier(0.4,0,0.2,1) | not recorded | Rendered — mobile |
| Mobile menu panel | Tap | Expanding mobile navigation panel | Panel rows expand and fade in | 300 ms | 0 ms | cubic-bezier(0.33,0,0.15,1) | not recorded | Rendered — mobile |
| Scroll fade and slide-in | Scroll | Sections entering the viewport | No distinct rendered reveal timing was isolated | not recorded | not recorded | not recorded | not recorded | Not recorded — sections are built fully visible |
| Voice-call panel motion | Load | Gradient voice-call demo panel | No looping, typing, or auto-playing motion was isolated for this panel | not recorded | not recorded | not recorded | not recorded | Not recorded — panel built static; click behaviour is not built |
| Customer name strip motion | Load or hover | Customer name strip items | No rendered marquee or hover timing was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — strip built static |

No other motion exists in the build: no carousel, no parallax, no cursor follower, no page transition, and no typing effect. Under reduced-motion preferences the line-diagram, photo-panel, and blink loops rest in a final readable state and every transition becomes instant. Element names in the rows above are the capture labels; their placement in the build follows the specification — the line-diagram graphic sits in the platform-diagram section between the proof band and the industries grid, the customer names stand as six still cells in the proof band, and the card image scale applies to the story, industry, and platform cards — with every duration, delay, and easing exactly as tabled.

## Responsive

Rendered captures were completed at 1440 by 900 and at 390 by 844, so both widths are verified for motion; exact breakpoint values were not recorded. On narrow screens, keep the single centred column: the announcement bar keeps its one line, the header keeps the wordmark, the "Book a demo" button, and a two-line menu icon whose lines translate and rotate into a close cross (150 ms, §8A) while the mobile navigation panel expands and fades in (300 ms, §8A) with its "Platform" and "Solutions" accordion rows above "Customers", "Newsroom", and "Careers". The hero headline scales down so "Agents, ready for work" still fits without horizontal scrolling, the email field and its button stack vertically, and the gradient placeholder panel spans the full content width. The four story cards, six name cells, eight industry cards, and three platform cards stack into one column in their recorded order, the line-diagram panel spans the full width with its loops unchanged, and the footer columns stack above the inert language button. No horizontal scrolling appears at any width.

## What does not exist

- No animation or transition beyond the rendered rows in §8A.
- No scroll fade or slide-in timing; every section is fully visible from the start.
- No moving customer-name marquee; the six name cells stand still as text labels.
- No working form anywhere on the page; the only fields are the two inert "Enter your work email" fields in the hero and the closing block, which collect and submit nothing, and there is no select, phone field, or checkbox.
- No deep-field glow or live pulse; the only looping graphic is the line-diagram placeholder panel in the platform-diagram section and its blinking indicator dot, and no line diagram appears in the hero.
- No workforce tabs, step tabs, quote cards, or demo section; the sections stand in the order given in the specification and no others are built.
- No card body copy, icons, attributions, photographs, or ratings beyond the recorded story-card metric lines and industry sub-labels.
- No audio, video, waveform, or typing transcript in the voice-call panel, and no click behaviour on it.
- No working destination for any navigation item, dropdown entry, button, card, or footer item except "Platform overview" and "Back to home"; dropdown panels open and close but navigate nowhere.
- No pricing, FAQ, blog, newsletter field, chat widget, or login screen.
- No popup, badge, or consent prompt; the announcement bar is the only top strip.
- No real photography, drawn logos, or external assets; panels are labelled placeholders and customer names are plain text.

## Build

Build one self-contained page plus the heading-only second view, with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic sans-serif stack and the seven measured colours only, mixing other tones from them at partial opacity. Lay the homepage out as one centred column in the recorded order — announcement bar, header with the Platform and Solutions dropdown panels and the mobile accordion menu, hero with its inert email row and still blue-to-violet gradient placeholder panel, proof band with four story cards and six name cells, platform-diagram section with the animated line-diagram placeholder panel, eight-card industries grid, three-card platform section, enterprise-oversight section, final call to action with its inert email row, pale four-column footer with its inert language button — and give the second view its single heading and return link. Implement exactly the rendered motion in §8A and nothing else; elements marked not recorded rest in their final readable state. Keep every unverified destination inert. Collapse to the narrow-screen arrangement described in the responsive section. All links point to in-page anchors or .example addresses, and the only two that navigate are "Platform overview" and "Back to home".

## Verify

- The announcement bar shows its one inert line above the header; the header shows "Brightline Agents", "Platform" and "Solutions" with chevrons, "Customers", "Newsroom", "Careers", and a "Book a demo" button; both dropdown panels open with the §8A opacity, height, and chevron timings and hold their entries, chips, and feature card in the recorded order, and every destination is inert.
- The hero headline reads "Agents, ready for work" above the recorded subcopy, the inert "Enter your work email" field with its "Book a demo" button, and the still blue-to-violet gradient placeholder panel; no line diagram, real image, or video appears in the hero.
- The proof band shows its heading, the inert "Customers" link, exactly four story cards with their metric lines in order, and exactly six fictional name cells as still text labels, with no marquee movement and no drawn logos.
- The platform-diagram section shows its heading, the line-diagram placeholder panel whose lines draw in over 1600 ms and loop over 18000 ms with its blinking indicator dot, and the inert "Platform overview" button beneath it.
- The industries grid shows its heading and the eight numbered industry cards in order, each with its sub-label and placeholder image area.
- The platform section shows its heading and three heading-only cards in order — "Complex workflows", "Entirely yours", "Shared context" — each with a placeholder image area.
- The enterprise-oversight section shows the red "AI Agents" label, its heading, the three recorded lines, and the inert "Explore oversight" button.
- The closing line with its inert email row appears above the pale four-column footer with its inert "English" language button, and only "Platform overview" in the footer navigates.
- The second view contains only the heading "The operating system for AI agents" and a "Back to home" link.
- Only the §8A rendered motion runs: navigation and link fades at 350 ms, underline scale at 300 ms, dropdown opacity at 280 ms and height at 420 ms, card heading fade at 150 ms, card image scale at 600 ms on the story, industry, and platform cards, and the line-diagram loops in the platform-diagram section; every section is visible without scrolling tricks, and reduced motion rests everything in its final state.
- Only the seven measured hex values appear in the build, type is a plain sans-serif throughout, and no popup, working form, audio, video, external request, or real photograph appears anywhere.
- At 390 px wide the page is a single readable column with no horizontal scrolling, the menu icon morphs over 150 ms, and the mobile navigation panel with its Platform and Solutions accordions expands over 300 ms.
