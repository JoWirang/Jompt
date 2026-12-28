---
title: Tokenharbor
sourceUrl: https://zeroheight.com/
siteType: Tech & SaaS
author: agot
tags: design-systems, saas, documentation, ai-agents, enterprise
---

# Tokenharbor

## Role

You are a senior front-end engineer and product designer building a single-page marketing site for a fictional design-system management platform. You are fluent in warm paper-toned interfaces, sticker-like tilted cards, springy micro-interactions, and dense but calm enterprise copy. Everything must be self-contained: no real company names, no real logos, no external screenshots. Product imagery is represented by labelled placeholder panels that describe the fictional interface they stand in for.

## Goal

Build one long homepage for Tokenharbor, a fictional platform that keeps a company's design system documented, in sync, and usable by both human teams and AI coding agents. The page must move through a clear argument: a hero with a two-line statement and calls to action, a customer proof strip, a source-of-truth section, an AI-context section, an integrations strip, a governance section, an enterprise section, a testimonial carousel, and a closing call to action above a large footer. Motion is specified exactly in the motion table: masked word rises, spring hovers, opacity fades on imagery, a rotating sticker card, and a slow logo marquee.

## Rules

1. Use only fictional names for the product, customers, tools, people, and publications. Refer to third-party categories generically: design tool, component workshop, code repository, chat tool, AI assistant.
2. No prices, fees, or currency amounts anywhere. Write quantities in words where needed; percentages and counts from the fictional copy are fine.
3. Every screenshot, logo, avatar, and illustration is a labelled placeholder panel with a centred caption describing the fictional scene.
4. Contact addresses, if any, use the reserved example domain mid-sentence, never ending a sentence.
5. Motion values are exact: durations, delays, staggers, and easing curves come from the motion table and must not be rounded or swapped for defaults.
6. All copy is present in the initial markup; animation enhances but never gates reading.
7. The layout must hold at a 390px-wide viewport with no horizontal scrolling, and interactive elements need visible focus states.

# Replica Specification

## §1 Palette and type

The interface sits on warm paper tones with near-black ink, punctuated by a vivid mint accent and soft pastel sticker colours.

- Paper background: #f3f2ed, with lighter panels #fafaf7 and #f9f9f7, and pure white #ffffff cards
- Deep panel and footer background: #0a0a0a, with raised dark panels #111111, #1a1a1a, #1c1c1c, #212126, and #2c2c2c
- Primary ink: #111111; secondary ink #2c2c2c; muted text #757675; hairlines #eae7df and #d8d2c0
- Mint accent: #00cba0, used for highlights, check marks, and the primary call to action on dark
- Chartreuse accent: #c7f000 with ink #111111 on top
- Coral accent: #ff4f32; gold accent: #f3b54a
- Pastel sticker fills: #c1bdff (lilac), #e0ffcf (pale green), #ffa7c8 (pink), #eae7df (sand)
- Neutral ramp for text and borders: #fafaf7, #f1efe8, #d8d2c0, #c4bda9, #9a937f, #6f6a5c, #55503f
- Translucent white overlays on dark panels at ten, thirty, fifty, and ninety percent opacity; translucent black shadows at ten percent opacity.

Typography pairs a characterful display sans for headings with a neutral grotesk for body text and a mono for labels and code-like chips. Free substitutes: a display grotesk such as General Sans alternatives like Archivo Expanded or Space Grotesk for headings, Inter for body, and IBM Plex Mono or Geist Mono alternatives for mono. Keep the measured sizes regardless of substitute.

Type scale, measured from utility classes and the stylesheet:

- Hero statement: 56px on desktop, 44px at a 390px viewport, weight 700, line-height 1.05, letter-spacing slightly negative.
- Section statements: 40px to 56px, weight 700, line-height 1.1.
- Card and feature headings: 34px for the large feature title, 28px for feature headings, 24px and 20px for smaller headings, weight 600 to 700.
- Lead paragraph: 18px, line-height 1.55, colour #2c2c2c.
- Body copy: 16px, line-height 1.6.
- Small copy and navigation: 14px, line-height 1.5.
- Eyebrow and chip labels: 12px mono, uppercase, letter-spacing 0.06em.
- Buttons: 14px, weight 600, letter-spacing 0.01em, minimum height 37px, radius 6px to 10px.

Spacing: side padding 20px mobile, 40px from 768px, 64px from 1024px; content maximum width about 1280px to 1408px. Sections breathe with 96px to 160px vertical padding on desktop. Cards use 10px to 16px corner radius, hairline borders in #eae7df, and soft shadows. Several feature cards are deliberately tilted by a few degrees, like stickers placed by hand.

## §2 Header and mega menu

A fixed header with rounded bottom corners (10px radius) that slides in from above on load and gains a white background with a hairline border once scrolled. Left: the Tokenharbor wordmark as styled text with a small mint square mark. Centre navigation: Product, Pricing, Customers, Resources, each opening a mega-menu panel on hover or focus. The Product panel groups links under three headings: Create and maintain (Documentation, Design Tokens, Tokenharbor AI), Connect and deliver (Integrations, Agent Protocol, API), and Measure and secure (Adoption Analytics, Security). A second column lists platform entries: Core Platform, Single Source of Truth, Design Context for AI Agents, Governance, and Enterprise Platform, each with a one-line description. The Resources panel lists Learn items (Blog, Reports and Ebooks, Learning Hub, Webinars, Podcast, Community) and free tools (Agent Readiness Checker, Maturity Model Assessment, ROI Calculator), plus a featured card for the latest fictional blog post. Right side: Log in text link, Book a demo outline button, Create account filled button. On mobile the navigation collapses to a hamburger opening a full-height sheet with the same groups as accordions. Menu panels fade and rise using the motion table values; the header itself translates down over 200ms.

## §3 Hero

Eyebrow chip in mono: "Design systems, documented once". Hero statement across two lines: "Get every team and agent building from your design system". Words rise from overflow-hidden masks in the staggered sequence from the motion table. Lead paragraph: "The design system management platform for enterprise teams. Document your entire system in one place, and keep it in sync so teams and AI always work from the same source of truth." Two calls to action: Start for free (filled, ink background, white text, press scale in the motion table) and Book a demo (outline). Below, a wide product placeholder panel labelled "Placeholder: documentation home with token tables and component previews", tilted decorative sticker cards at its corners in lilac, pale green, and pink, one of which rotates into place with the springy overshoot curve in the motion table. A customer proof row follows: a fictional retail group wordmark with the caption "Rolled out their design system to seventeen products across nineteen countries in seven months", the number seven counting up in a mono digit strip, flanked by two more fictional wordmarks, a ride-hailing company and an airline, rendered as styled text.

## §4 Source of truth section

Section statement: "Build a single source of truth for your design system". Supporting copy explains that the system is scattered across a design tool, a component workshop, code, and unread documents, and that Tokenharbor puts it all in one place. Three feature rows, each with heading, copy, an Explore link, and a placeholder panel:

1. "Connect and sync every source" — pull in designs and variables, workshop components, and code from repositories; docs stay in sync as they change.
2. "Document in one place" — build documentation sites with no-code editing and customisable templates; everything published is ready for AI agents too.
3. "Manage tokens from design to code" — document tokens for every brand and mode; ship changes as an automatic pull request.

Placeholder panels fade in on scroll with the 300ms opacity transition from the motion table. A slowly scrolling logo marquee of fictional customer wordmarks runs beneath the section, pausing on hover.

## §5 AI context section

Section statement: "Stop AI from guessing at your design system". Copy: give an agent half a system and it invents the rest, components that do not exist and hard-coded values instead of tokens; Tokenharbor connects the complete system to AI tools through an agent protocol and API. Three cards:

1. "Enable everyone to build with your system" — designers and product managers turn ideas into working prototypes using the real components.
2. "Ship code that follows your rules" — coding agents receive components, tokens, and guidance up front, so review takes fewer rounds.
3. "Ask your design system anything" — answers arrive inside the design tool, chat tool, and AI assistant, without digging through docs.

Include a dark terminal-style placeholder panel labelled "Placeholder: agent session connecting to the design system", with mono lines such as "workspace@brand: connect your design system" and a blinking square cursor using the badge-blink timing in the motion table. Beside it, an integrations strip: heading "Connect your design system to the AI agents and tools your teams already use", a row of generic tool chips (Design Tool, Component Workshop, Code Host, Chat Tool, AI Assistant, Issue Tracker), and a See all integrations link. Chips use the tab-style hover and selected rotation from the motion table.

## §6 Governance section

Section statement: "Keep everyone building from the version you approved". Copy describes drift between design, docs, and code, and how the platform keeps docs current and flags off-system usage. Three cards with an Explore Governance link:

1. "Keep docs up to date with AI" — automatic updates as sources change, or bulk edits from a single prompt.
2. "Control what gets used" — approve changes before publishing, flag stale guidance, control who can view and edit.
3. "Spot and close adoption gaps" — see which docs get read and which components reach code, with real numbers for budget conversations.

A placeholder analytics panel shows adoption bars and a ring diagram; the rings swing gently using the ring-swing timing in the motion table, and a small arrow nudges beside the call to action.

## §7 Enterprise section

Section statement: "Your design system tooling should not need its own engineering team". Copy: go live in weeks instead of spending months building internal tools, then run every brand, product, team, and agent from one secure platform. Three cards with an Explore Enterprise link:

1. "Skip the in-house build" — internal tools are cheap to start and expensive to keep.
2. "Run multiple brands and products" — parent and child systems, independent brands, or one global system.
3. "Get through IT without a fight" — the security questions are already covered, including independent audit reports and single sign-on, so rollout does not stall in procurement.

## §8 Testimonials and closing call to action

Heading: "Trusted by a fifth of the largest hundred companies". A carousel of three fictional customer cards, each with a wordmark as styled text, a sector label, and a View design system link: a ride-hailing company in Transportation, a national railway in Transportation, and a payments company in Finance. The carousel repeats its set so it can loop, advances on arrow buttons, and cross-fades card imagery with the 300ms opacity transition. Closing section on a dark panel: statement "Get teams and agents building from your design system", Start for free and Book a demo buttons at large size (76px tall), decorative tilted sticker shapes behind them. Footer: newsletter signup line "Sign up to the latest updates" with an email field, then link columns Platform, Features, Company, Resources, and Support, a bottom row with the wordmark, a copyright line with the current year written as a numeral, Terms and Privacy links, and social icons as labelled placeholder squares.

## §8A Motion Table

Sources are labelled per row. Rendered capture values outrank stylesheet measurements, which outrank script literals. Where rendered and declared easing disagree, both are recorded and the rendered value is the one to build.

1. Hero word rise. Trigger: page load. Element/property: word spans inside overflow-hidden masks, transform translateY and opacity. From-to: translateY 110 percent and opacity 0, to translateY 0 and opacity 1. Duration 400ms, delay staggered in 50ms steps from 200ms to 400ms across the statement (200ms, 250ms, 300ms, 350ms, 400ms observed). Easing: ease-out rendered; script literals include cubic-bezier(0.25, 0.1, 0.35, 1) for the same family of moves, recorded as the declared curve. Scroll behaviour: plays once on load. Library: a Motion-style animation library driving the Web Animations API; free alternative: hand-rolled Web Animations API calls with the same values. Reduced motion: words visible immediately, opacity only. Source: rendered capture, twelve events at 400ms.
2. Masked line reveal for feature headings. Trigger: heading enters viewport. Element/property: inline-flex mask wrapper and heading text, transform translateY. From-to: translateY 100 percent to 0. Duration 300ms, delay 200ms. Easing: cubic-bezier(0.25, 0.1, 0.35, 1), rendered and script literal agree. Scroll behaviour: intersection-triggered, once. Library: Motion-style library; free alternative: IntersectionObserver plus Web Animations API. Reduced motion: no translation. Source: rendered capture, fifteen events at 300ms with this curve, including a 34px feature heading.
3. Short word pop. Trigger: load or scroll entry for inline emphasised words. Element/property: inline-block word span, transform translateY and opacity. From-to: translateY 0.5em and opacity 0, to translateY 0 and opacity 1. Duration 200ms, delay 0ms. Easing: ease-out. Scroll behaviour: once. Library: Motion-style library; free alternative: CSS keyframes. Reduced motion: instant. Source: rendered capture, six events at 200ms.
4. Imagery fade-in. Trigger: placeholder panel or logo image finishes loading or enters viewport. Element/property: opacity. From-to: opacity 0 to 1. Duration 300ms for most imagery, 200ms for compact panels, delay 0ms. Easing: cubic-bezier(0.4, 0, 0.2, 1) rendered; the stylesheet default transition is 150ms with the same curve, and the 300ms and 200ms utility durations override it, which is the disagreement to preserve. Scroll behaviour: once per panel. Library: CSS transition on opacity; free alternative: same. Reduced motion: panels visible immediately. Source: rendered capture, twenty-four opacity transitions (twenty-one at 300ms, three at 200ms).
5. Header slide and surface change. Trigger: page load, then scroll position. Element/property: header translate and background-color. From-to: translateY negative one hundred percent to 0 on load; transparent to white background once scrolled. Duration 200ms for translate, 300ms for background-color, delay 0ms. Easing: cubic-bezier(0.4, 0, 0.2, 1). Scroll behaviour: background toggles at a small scroll threshold, no parallax. Library: CSS transitions; free alternative: same. Reduced motion: header present immediately, background swaps instantly. Source: rendered capture, two translate transitions at 200ms and background transitions at 300ms.
6. Sticker card rotate-in. Trigger: hero panel enters viewport. Element/property: tilted sticker card, rotate. From-to: rotate 0 degrees to rotate negative four degrees, overshooting slightly past the target before settling. Duration 700ms, delay 500ms. Easing: a sampled spring curve, linear with stops at 0 percent value 0, 1.8 percent value 0.024, 4 percent value 0.101, 12.9 percent value 0.571, 17.5 percent value 0.767, 22.3 percent value 0.903, 24.9 percent value 0.95, 27.6 percent value 0.984, 32 percent value 1.014, 37.4 percent value 1.024, 62.5 percent value 1.001, 100 percent value 1. Scroll behaviour: once. Library: CSS transition with the sampled linear easing; free alternative: a spring in any animation library tuned to overshoot about two percent. Reduced motion: card rests at negative four degrees with no movement. Source: rendered capture, one event at 700ms with the full sampled curve.
7. Integration tab select. Trigger: click or keyboard selection on a tool tab. Element/property: tab background-color, rotate, and scale on press. From-to: sand surface to white, rotate 0 to negative four degrees when selected, scale 1 to 0.95 while pressed. Duration 300ms, delay 0ms. Easing: cubic-bezier(0.4, 0, 0.2, 1). Scroll behaviour: none. Library: CSS transitions on background, colour, and rotate; free alternative: same. Reduced motion: instant state change, no rotation. Source: rendered capture, background and rotate transitions at 300ms; stylesheet confirms the press scale.
8. Button press and hover. Trigger: hover and active press on calls to action. Element/property: scale, colour, background-color. From-to: scale 1 to 0.975 while pressed, background shifting one step lighter on hover. Duration 400ms, delay 0ms. Easing: ease-in-out. Scroll behaviour: none. Library: CSS transition on scale, colour, and background; free alternative: same. Reduced motion: colour change only. Source: stylesheet measured from button utility classes.
9. Logo marquee. Trigger: always running while section is on screen. Element/property: logo track, transform translateX. From-to: translateX 0 to negative fifty percent, looping. Duration twenty-five seconds, delay 0ms, infinite. Easing: linear. Scroll behaviour: pauses on hover; no scroll link. Library: CSS keyframes; free alternative: same. Reduced motion: marquee stops and logos wrap in a static row. Source: stylesheet measured, with a hover-pause rule.
10. Ring diagram swing. Trigger: governance panel visible. Element/property: three concentric rings, rotate. From-to: rotate negative three degrees to positive three degrees, alternating. Durations 3000ms, 4000ms, and 5000ms for the three rings, delay 0ms, infinite alternate. Easing: ease-in-out. Scroll behaviour: runs only while visible. Library: CSS keyframes; free alternative: same. Reduced motion: rings rest still; the stylesheet already disables this animation under reduced motion. Source: stylesheet measured.
11. Arrow nudge and block step. Trigger: panel visible. Element/property: small arrow translateX; stacked block translateY. From-to: arrow 0 to 6px, block 0 to negative 4px, alternating. Durations 1200ms for the arrow, 1100ms for the block, infinite alternate. Easing: ease-in-out. Scroll behaviour: visible only. Library: CSS keyframes; free alternative: same. Reduced motion: both rest still. Source: stylesheet measured.
12. Handover panel entrance. Trigger: terminal panel sequence reaches its final step. Element/property: panel transform and opacity; badge and core fade; rings scale out. From-to: panel translateY 16px and opacity 0 to rest; rings scale 1 to 1.15 fading out. Durations: panel 500ms with 350ms delay, badge fade 300ms, rings 1000ms with 100ms delay. Easing: ease-out for panel and fade, cubic-bezier(0.55, 0, 0.3, 1) for rings. Scroll behaviour: once when the panel enters view. Library: CSS keyframes with forwards fill; free alternative: Web Animations API. Reduced motion: final state shown immediately. Source: stylesheet measured.
13. Blinking badge and dots. Trigger: terminal panel visible. Element/property: square cursor opacity; trailing dots content. From-to: opacity 1 to 0 in steps; dots cycle through one, two, three points. Durations 2000ms for the square, 1500ms for the dots, infinite. Easing: step-end. Scroll behaviour: visible only. Library: CSS keyframes; free alternative: same. Reduced motion: cursor solid, dots static. Source: stylesheet measured.
14. Digit count-up. Trigger: proof strip enters viewport. Element/property: mono digit strip, transform translateY through digit columns. From-to: each column rolls to its final digit. Duration 1000ms, delay 0ms. Easing: a sampled ease-in-out curve rendered as a linear stop list, symmetric around the midpoint; build with cubic-bezier(0.65, 0, 0.35, 1) and note the rendered form. Scroll behaviour: once. Library: Motion-style library; free alternative: Web Animations API per column. Reduced motion: final digits shown immediately. Source: rendered capture, one event at 1000ms.
15. Spring hover lifts. Trigger: hover on cards and chips. Element/property: transform translateY and scale. From-to: rest to translateY negative 4px. Duration is spring-defined rather than fixed; script literals show spring transitions throughout, with timed fallbacks clustering at 200ms, 300ms, 400ms, and 800ms, plus 275ms and 450ms for menu items. Easing: spring with mild overshoot; free alternative: cubic-bezier(0.34, 1.56, 0.64, 1) at 300ms. Scroll behaviour: none. Library: Motion-style library; free alternative: CSS transition with the overshoot curve. Reduced motion: no lift. Source: script literals, forty-three spring declarations.
16. Menu panel entrance. Trigger: navigation item hover or focus. Element/property: mega-menu panel opacity and translateY. From-to: opacity 0 and translateY 8px, to opacity 1 and translateY 0. Duration 275ms to 450ms depending on panel size, delay 0ms. Easing: cubic-bezier(0.4, 0, 0.1, 1) from script literals. Scroll behaviour: none. Library: Motion-style library; free alternative: CSS transition. Reduced motion: panel appears instantly. Source: script literals.
17. Global defaults. Trigger: any utility transition without an explicit duration. Duration 150ms, easing cubic-bezier(0.4, 0, 0.2, 1). Reduced-motion blocks in the stylesheet disable the decorative loops (rings, arrow, badge, block) and must be preserved. Source: stylesheet measured.

Excluded from the table: nine rendered no-duration web-animation events are initial-state placements, not visible motion, and a carousel preloader spinner in the stylesheet is a loading artefact; neither is replicated.

## Responsive

Breakpoints measured from the stylesheet: 640px, 768px, 1024px, 1280px, and 1536px in rem terms, plus bespoke steps near 400px, 460px, 890px, 1182px, and 1408px. Below 768px: hero statement 44px at 390px wide with no horizontal overflow, navigation behind a hamburger sheet, feature rows stack with the placeholder panel below the copy, testimonial cards one per view, footer columns wrap two per row, closing buttons full width at 76px tall. Between 768px and 1024px: two-column feature grids, mega menu still available, side padding 40px. At 1024px and up: full mega menu, three-column card rows, side padding 64px, content capped near 1280px to 1408px. Tilted sticker cards reduce their tilt and overlap on small screens so nothing clips. The logo marquee keeps its twenty-five second loop at every width, with smaller wordmarks on mobile.

## What does not exist

There is no pricing table on this page, no checkout, no live product, no real documentation content, no blog index (only menu links), no search, no account dashboard, no real customer logos or screenshots, and no dark-mode toggle. Do not invent any of these. The testimonial carousel is the only carousel; feature sections are static rows, not sliders.

## Build

Build as a single static page with semantic landmarks and labelled sections. Use CSS custom properties for the palette. Split the hero statement into masked word spans in markup. Use IntersectionObserver to trigger heading reveals, imagery fades, the sticker rotation, and the digit count-up, each once. Implement springs with a small Motion-style helper or the Web Animations API using the sampled easing stops for the sticker card. The mega menu opens on hover and focus, closes on escape, and traps no focus. The testimonial carousel uses buttons and aria-live polite announcements. Placeholder panels are divs with role img, an aria-label, and a visible caption. Decorative loops pause when off-screen via IntersectionObserver and stop entirely under reduced motion.

## Verify

Check each item before calling the build done. Hero words rise over 400ms in 50ms stagger steps starting at 200ms. Feature headings reveal over 300ms with cubic-bezier(0.25, 0.1, 0.35, 1) after a 200ms delay. Imagery fades over 300ms, compact panels over 200ms, both cubic-bezier(0.4, 0, 0.2, 1). Header slides down over 200ms and its background settles over 300ms. The sticker card rotates to negative four degrees over 700ms after 500ms with a slight overshoot. Selected integration tabs rotate negative four degrees over 300ms and press to scale 0.95. Buttons press to scale 0.975 over 400ms ease-in-out. The logo marquee loops in twenty-five seconds and pauses on hover. Rings swing at three, four, and five seconds; arrow nudges at 1200ms; badge blinks at 2000ms. At 390px wide the hero reads at 44px with no horizontal scroll. With reduced motion, loops stop and all content is visible immediately. No real company, tool, person, or publication names appear; no currency symbols or amounts; every image is a labelled placeholder.
