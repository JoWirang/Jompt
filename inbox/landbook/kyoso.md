---
title: Canvasmint Studio
sourceUrl: https://kyoso.com
siteType: Tech & SaaS
author: agot
tags: ai creative platform, infinite canvas, agent workflows, pricing tiers, scroll reveal
---

# Canvasmint Studio

## Role

You are a senior front-end engineer building a marketing homepage for a fictional agentic creative platform. You reproduce layout, motion, and interaction behaviour faithfully from this specification, with entirely fictional branding and copy. Measurements are given in pixels, milliseconds, or hex values; where a value is marked "not recorded", choose a tasteful equivalent and do not invent a claim about the original.

## Goal

Build one self-contained page for "Canvasmint Studio", a fictional platform where one canvas holds graphic design, motion design, and video editing, with an AI agent carrying work between them. The page is a long, light, neutral product story: a fixed pill navigation, a huge tight-tracked headline, an interactive canvas mock with an agent command menu, feature sections with scroll reveals, a film showcase, a customer quote, three capability columns, template and motion sections, testimonials, a changelog, six pricing tiers with a monthly-yearly toggle, an FAQ accordion, and a footer. Motion is restrained: 150ms interface transitions, an 800ms scroll reveal, a shimmering status line, and a tilting hero card.

## Rules

- Fictional everything: brand, people, companies, film credits, and changelog entries are invented. The only real reference is the sourceUrl in the header.
- Prices are written in words, never with currency symbols: for example "twenty-seven per month". Credit volumes may use numerals with thousands separators.
- Media are labelled placeholder boxes and CSS-drawn canvas mocks. No photographs of people, no real logos, no external image URLs. One small looping animal clip in the original becomes a labelled placeholder tile.
- Links use a placeholder domain written mid-sentence, for example docs at canvasmint.example written as docs@canvasmint.example inside a sentence, never as a bare final token. No phone numbers, no street addresses.
- Motion values come from the capture record summarised in section 8A: rendered CDP events first, then measured CSS, then JavaScript literals. Respect prefers-reduced-motion as described there.
- One static file, no build step. Utility CSS may be hand-written; do not depend on a framework runtime.

# Replica Specification

## §1 Palette and type

The palette is a neutral near-monochrome scale with one acid accent used sparingly.

- Page background: #FAFAFA. Card and panel background: #FFFFFF. Muted panel: #F5F5F5.
- Primary ink: #171717. Secondary ink: #737373. Faint ink: #A1A1A1.
- Borders and hairlines: #E5E5E5. Strong border: #262626. Deepest surface, used for the dark showcase band: #0A0A0A.
- Acid accent: #FCFC00, with a darker olive variant #A2A200 for text on light ground and a pale tint #FDFFE0 for fills.
- Supporting hues appear only inside canvas-mock artwork tiles: amber #FCBB00, orange #F99C00, violet #AC4BFF, magenta-red #FF2357, and blue #1447E6.
- The checkerboard transparency pattern inside the canvas mock uses #666666 squares at 8px size, offset 0 and 4px, at forty-five degrees.

Typography pairs a geometric-humanist sans for headings with a neutral sans for body and a mono for labels and credits. The hero headline is font-weight 500, 44px on mobile, 72px at the medium breakpoint, 104px at extra-large, letter-spacing tight, line-height 1.02, max-width 1000px. Section headings are weight 600, 32px rising to 44px, line-height 1.05, tight tracking. Body copy is 16px to 18px with relaxed leading in secondary ink. Eyebrow labels and credit lines are 13px to 14px mono or medium sans in faint ink. Buttons are 14px medium with 8px radius; cards use 24px to 32px radius, the largest panels a full 32px. Content column maximum is about 1416px with 48px of combined side padding on desktop, 8px on mobile.

## §2 Fixed navigation

A fixed header bar spans the top, padded 8px on mobile and 48px on desktop, content capped near 1416px. Left: the fictional wordmark with a small Beta pill. Centre links: Community, Pricing, Plugin and MCP, Careers with a "we are hiring" tag. Right: a solid dark "Book an intro" button. The bar itself transitions opacity and translate over 300ms with cubic-bezier(.4,0,.2,1) when it settles after load or scroll state change; this was captured rendered. Nav links and icon buttons use the standard interface transition: all properties 150ms cubic-bezier(.4,0,.2,1). On mobile the centre links collapse behind a menu button; the exact mobile menu animation was not recorded, so use the 150ms interface transition with a fade and 8px rise.

## §3 Hero

The hero opens with the headline "Brief, design, animate, edit. One canvas." in the 104px display size, followed by one supporting sentence explaining that the fictional platform is one canvas for graphic design, motion design, and video editing, with an agent carrying work between them. Below, a client strip labelled "Our clients:" with a row of fictional wordmark placeholders in faint ink. The hero visual is a large rounded canvas mock: a sidebar panel, a dotted canvas field, floating artwork tiles in the supporting hues, a small looping-clip placeholder tile, and an agent command bar. The whole mock card tilts in three dimensions following the pointer: rotationY up to plus or minus 4 degrees scaled by horizontal pointer offset, rotationX up to plus or minus 2 degrees, each move tweened over 800ms with a power2-out ease; on pointer leave it returns to flat over 800ms with power2-in-out. Clicking a designated tile triggers a press ripple: the tile scales to 0.82 over 90ms, back to 1 over 160ms, while a ring scales from 0.3 to 1.9 and fades from opacity 0.9 to 0 over 500ms power2-out, starting at the same moment. On first appearance the tile scales in from 0.7 and opacity 0 over 300ms power2-out. These are JavaScript-literal values from the original bundle; implement with any tween helper or CSS transitions matched to the same numbers.

A status line inside the mock reads as a shimmering muted label: a 3000ms linear infinite background-position animation sweeping a highlight across the text, captured rendered twice. A skeleton tile pulses with the standard pulse keyframe, opacity dipping to 0.5 at the midpoint, 2000ms infinite; the rendered capture shows linear easing on this instance. A small spinning pill badge rotates 360 degrees over 1000ms linear infinite in the dark variant of the mock.

## §4 Agent command menu section

Heading: "Your personal creative director" as eyebrow, then "One surface to create anything", with a paragraph about every model across video, image, audio, animation, layers, and upscaling, plus templates for product pages and ads. The centrepiece is an open command menu mock listing agent actions, each row an icon, a bold label, and a one-line description: ask the agent, use a workflow, create a document, new image, new video clip, animate, save workflow, describe, create variant, create from document, create image, create video, change document, extract prompt, edit, change background, change colour, remove subject. Rows highlight on hover with the 150ms interface transition. The menu panel itself enters with the enter keyframe: from opacity 0 and a small translate and scale, 150ms ease. A search field at the top carries the placeholder "Type an instruction". This section, like most below, is wrapped in the scroll reveal described in section 8A.

## §5 Film showcase

A dark band on #0A0A0A introduces work made on the platform: heading "Film directors make their work here", a wide 16:9 placeholder film frame with a "Play the film" button, and a credit block in mono label style: director, executive producers, composer, and production company, all fictional names, labels in faint ink and values in white. The play button uses the 150ms interface transition and scales slightly on hover; exact hover scale was not recorded, use 1.04. No real video file is required; the frame is a labelled placeholder with a subtle checkerboard or gradient artwork tile.

## §6 Customer story and capability columns

A quote section: eyebrow "Customer story", heading "Brands scale ten times faster", one long testimonial paragraph, and an attribution line with a fictional name and role at a fictional company. Then "One canvas. One surface." with three columns: Agents, Creation, and Scale, each a heading and a paragraph about the agent learning from canvas moves, generating campaign concepts and hook variations, and spinning up dozens of variations across languages and formats. Columns sit in a two-column grid at extra-large widths with 80px gaps, stacking on smaller screens. Section spacing is generous: 100px top margin on mobile, 200px on desktop, between major blocks.

## §7 Templates, motion, and video sections

Three feature blocks follow, each pairing copy with a canvas-mock visual. "Create your designs" covers layouts and variants: compositions with text, shapes, layers, and effects; multiple variants side by side; the agent iterating copy, colours, images, and fonts while checking brand consistency. "Where teams scale motion" covers animate with agents, full control through natural language or simple controls, and image-to-video depth, ending with a plugin call to action. "Edit your next video" covers delegating to the agent, trimming and composing clips, and mixing text, shapes, and images with the same effects as 2D animation. A second customer-story strip names a fictional brand exploration. Each block reveals on scroll with the standard reveal; mock tiles inside use 150ms hover transitions, and toggle switches in the mocks transition visibility and background over 150ms cubic-bezier(.4,0,.2,1), captured rendered.

A floating agent cursor chip inside one mock glides between positions: left and top transition over 700ms with cubic-bezier(0,0,.2,1), captured rendered three times. Reproduce this as a small labelled pill that moves between two or three anchor points on a timer or on scroll into view; the trigger cadence was not recorded, use a 2400ms interval.

## §8 Testimonials, compliance, changelog

"Testimonials" eyebrow, heading "What creative teams say", one supporting sentence, and a grid of fictional quote cards with name, role, and company. A compliance strip states the platform is enterprise compliant and secure, with a "Contact our sales team" link. The changelog lists four dated entries, newest first, each with a date, a tag such as Release or Launch, and a one-line summary; invent fictional feature names in the same spirit, for example node reference pills, server-side exports, undo and redo, colour grading, segmentation tools, tables in documents. A "See all updates" link closes the block. Dates are written in words or standard month-day-year form; no amounts appear here.

## §8A Motion Table

Capture outcome, stated plainly: CDP capture succeeded on the third attempt. The first two attempts timed out waiting for the full load event; the third used a domcontentloaded navigation variant and recorded 96 animation events. Mobile emulation at 390 by 844 reported no horizontal overflow, hero headline 44px, and a very long page. Rows are labelled by source: CDP rendered, CSS measured, or JS literal. Anything not observed is written as not recorded.

| # | Element and trigger | Property, from to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Scroll reveal wrapper, entering viewport | opacity 0 to 1; transform translateY(40px) to none | opacity 500ms, transform 800ms, delay 0 | opacity ease-out; transform cubic-bezier(.16,1,.3,1) | CDP rendered, repeated; CSS measured |
| 2 | Buttons and icon buttons, hover and state change | all properties, visibility captured | 150ms | cubic-bezier(.4,0,.2,1) | CDP rendered, about thirty events; CSS measured |
| 3 | Larger interactive tiles, hover | translate and opacity | 300ms | cubic-bezier(.4,0,.2,1) | CDP rendered |
| 4 | Fixed header settle | opacity and translate | 300ms | cubic-bezier(.4,0,.2,1) | CDP rendered |
| 5 | Agent cursor chip glide | left and top between anchors | 700ms | cubic-bezier(0,0,.2,1) | CDP rendered |
| 6 | Status shimmer label | background-position sweep | 3000ms linear infinite | linear | CDP rendered; CSS measured |
| 7 | Skeleton tile pulse | opacity to 0.5 midpoint | 2000ms infinite | linear rendered; cubic-bezier(.4,0,.6,1) in CSS | CDP rendered; CSS measured |
| 8 | Spinning pill badge, dark mock | rotate 360deg | 1000ms linear infinite | linear | CDP rendered |
| 9 | Command menu panel enter | opacity and transform via enter keyframe | 150ms | ease in CSS, linear rendered | CDP rendered; CSS measured |
| 10 | Hero card pointer tilt | rotationY plus or minus 4deg, rotationX plus or minus 2deg, return to flat | 800ms each way | power2-out, return power2-in-out | JS literal |
| 11 | Tile click ripple | scale 1 to 0.82 to 1; ring scale 0.3 to 1.9, opacity 0.9 to 0 | 90ms, 160ms, ring 500ms | power2-out | JS literal |
| 12 | Tile first appearance | opacity 0 to 1, scale 0.7 to 1 | 300ms | power2-out | JS literal |
| 13 | FAQ accordion open and close | height 0 to content height | 200ms | ease-out | CSS measured |
| 14 | Dialog and popover enter and exit | opacity and transform keyframes | 150ms | ease | CSS measured |
| 15 | Consent banner, third-party | opacity 700ms, close button 150ms | 700ms and 150ms | ease | CDP rendered; do not reproduce the banner itself |
| 16 | Motion library defaults in bundle | spring stiffness 500 damping 25; keyframes 800ms; ease array .25,.1,.35,1 at 300ms; duration 450ms ease .4,0,.1,1 | as listed | as listed | JS literal, unmapped to specific elements |

Reveal mechanics: twenty-six elements carry the reveal attribute in the served HTML, starting at opacity 0 and translateY(40px); an observer adds the revealed class as each enters the viewport. The observer threshold was not recorded; use 0.15 and reveal once. Stagger between siblings was not recorded; the captured events show no per-item delay, so reveal each wrapper as a unit with zero delay.

Reduced-motion fallback: the stylesheet contains one prefers-reduced-motion no-preference block and no reduce block, which is itself a finding. In the replica, under prefers-reduced-motion, show revealed content immediately with no transform, stop the shimmer, pulse, and pill spin, disable the hero tilt and ripple, and keep only instant state changes. State this divergence in a code comment.

Library notes: the original is a React and utility-CSS build with a GSAP-driven tilt and ripple, a Motion-style spring default in the bundle, and Radix-style accordion and dialog primitives. Free alternatives: vanilla CSS transitions for rows one to nine and thirteen to fourteen, GSAP free tier or a small hand-rolled tween for the tilt and ripple, and native details elements styled to match for the FAQ if scripting must be minimal.

## §9 Pricing

Heading "Pricing", subheading "No margin on generation", one sentence explaining that design, animation, and canvas are free and upgrades buy generation credits and agent work. A monthly-yearly toggle with a "Save one month" tag; toggling switches every price label with the 150ms interface transition, and the toggle thumb transitions over 150ms. Six tiers in a grid:

- Free: zero per month, ten thousand credits monthly, basic tools, hard credit cap, no margin on generation, no reasoning costs, design and animation features free.
- Plus: twenty-seven per month, thirty thousand credits monthly, all tools, same no-margin lines.
- Pro, marked Popular with the acid accent: eighty-seven per month, one hundred thousand credits monthly, all tools, priority support.
- Ultra: three hundred thirty-two per month, four hundred thousand credits monthly, all tools, priority support.
- Business: one thousand one hundred eighty-eight per month, one and a half million credits monthly, dedicated success manager, all options in other plans included.
- Enterprise: custom credit volumes, security review, direct line, pricing scales with usage not seats, contact sales button.

Yearly prices were not recorded; when yearly is selected, show the same figures with a "billed yearly, one month free" note rather than inventing different amounts. Each card has a call-to-action button using the 150ms transition; the Popular card is visually lifted with a strong border or acid tint.

## §10 FAQ and footer

FAQ block: heading "Frequently asked questions", supporting line "Get your questions answered.", and seven accordion questions covering how the platform differs from other creative tools, supported content types, training on brand assets, brand-style adherence, use from an AI assistant or coding agent, who it is for, and whether creations are used for training. Answers are two or three fictional sentences each. Accordion height animates 200ms ease-out both ways; only one item open at a time was not recorded, so allow independent toggling.

A closing band carries the Beta pill and the line "Join the future of agentic creativity" with a get-started button. The footer has four columns: Product (Community, Pricing, Plugin and MCP, Book an intro), Company (Careers, we are hiring), Follow us (five fictional social links as text), Resources (what is new, prompt package, cookie settings, status), and Legal (privacy policy, terms of service, cookie policy). Footer text is 14px secondary ink on the page background with hairline top border.

## Responsive

Breakpoints follow the utility scale: 640px, 768px, 1024px, 1280px, and 1536px min-width. Hero headline steps 44px, 72px, 104px. Section top margins step from 100px to 200px at desktop. Two-column feature grids collapse to one column below extra-large; pricing grid collapses from three columns to one. Header padding steps from 8px to 48px. The canvas mock sidebar hides or shrinks on mobile; exact behaviour was not recorded, so stack the mock panels vertically under 768px. CDP mobile emulation at 390px confirmed no horizontal overflow and a 44px headline. Hover-only effects, including the tilt, are disabled on touch; tap targets remain at least 40px tall.

## What does not exist

- No video hero background; media lives inside canvas mocks as tiles.
- No logo marquee animation; the client strip is static text placeholders.
- No statistics counters, animated numbers, or progress bars.
- No chat widget, live demo embed, or working editor; every product surface is a static mock.
- No blog cards, press logos with links, or awards row.
- No currency symbols anywhere in the replica; prices are words only.
- No cookie banner in the replica, even though one was captured rendered; it is third-party furniture, listed in the motion table only as a capture note.

## Build

One static HTML file with embedded CSS and JavaScript. Hand-write the utility-style classes actually used; do not ship a framework. Reveal: IntersectionObserver adding a revealed class, CSS handling the 500ms opacity and 800ms transform pair. Tilt and ripple: pointermove handler computing normalised offsets, CSS transform with perspective, transition 800ms cubic-bezier matching power2-out closely enough, or GSAP free tier for exact eases. Shimmer, pulse, and pill spin: CSS keyframes at 3000ms, 2000ms, and 1000ms linear infinite. Accordion: button plus height animation at 200ms ease-out. Pricing toggle: swap label text and note. Placeholder tiles: flat supporting-hue boxes with labels such as artwork tile, clip tile, and checkerboard transparency tile.

## Verify

- Load the page: header settles over 300ms, headline at 104px on desktop and 44px at 390px width, no horizontal overflow.
- Scroll through every section: each wrapper rises 40px and fades in, transform 800ms cubic-bezier(.16,1,.3,1), opacity 500ms ease-out, once only.
- Hover buttons, menu rows, and tiles: 150ms transitions; larger tiles 300ms.
- Move the pointer across the hero mock: tilt follows within plus or minus 4 degrees, returns flat over 800ms on leave; click the designated tile for the 90ms press, 160ms release, and 500ms ring.
- Watch the status label shimmer on a 3000ms loop, the skeleton pulse at 2000ms, and the pill badge spin at 1000ms.
- Open and close FAQ items: 200ms ease-out height animation.
- Toggle monthly and yearly pricing: labels swap, prices remain words with no symbols.
- Enable prefers-reduced-motion: content visible immediately, no shimmer, pulse, spin, tilt, or ripple.
- Search the file for the real brand name outside the header sourceUrl: zero hits; no currency symbols; no phone numbers.
