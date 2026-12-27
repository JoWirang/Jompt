---
title: Stonebridge Compliance Front Door
sourceUrl: https://bayshore.ai
siteType: SaaS
author: tole
tags: legal-tech, compliance, enterprise, ai-platform, landing-page
---

# Stonebridge Compliance Front Door

## Role

You are a senior front-end engineer building a faithful, self-contained replica of a premium enterprise legal-technology landing page. Recreate the layout, hierarchy, rhythm, and motion described below with entirely fictional branding and copy. Do not fetch external assets, fonts, or images; every visual is a labelled placeholder box or pure CSS/SVG geometry you draw yourself.

## Goal

Build a single long-scrolling marketing page for "Stonebridge", a fictional governed front door where employees ask legal and compliance questions and receive instant, audit-ready answers. The page must feel calm, institutional, and expensive: dark opening, warm paper-like middle sections, hairline borders everywhere, generous whitespace, small numbered labels, and restrained blur-and-rise entrance motion.

## Rules

- Use only the fictional brand, people, and copy supplied in this specification. Never use real company names, real people, or real product names.
- Colours come only from the measured palette in §1. Do not introduce additional hex values.
- Type is described by character only; use a local system sans stack and a classical serif stack for display accents. Do not load webfonts.
- Media are labelled placeholder boxes with a short caption inside, never external image URLs.
- Contact links use `.example` addresses only, for example `hello@stonebridge.example`.
- Never build a cookie banner, consent bar, newsletter popup, or chat widget.
- Keep every interactive element keyboard reachable with a visible focus ring.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Near-black warm ink `#1b1b1a` — dark hero background, primary text on light sections, footer ground.
- Warm paper `#f2efeb` — main light section background.
- Pale lavender-grey `#efebf1` — alternate panel and manifesto wash.
- Greige border `#d5cdc1` — hairline dividers, card borders, table rules.
- Soft sand `#eacba6` — small highlights, numbered markers, hover accents on dark.
- Deep chestnut `#6d464c` — selection colour, primary button ground on light, accent rules.
- Muted institutional blue `#2e558b` — sparing link and data accent only.

Type character: a neutral grotesque sans with tight letter-spacing for headings, regular weight for body, medium weight for labels; a classical Roman-capital serif appears only for the wordmark and occasional eyebrow labels, letterspaced and uppercase. Headlines are large, balanced across two or three lines, with tight line-height. Body copy is quiet grey-brown, never pure black on paper. Eyebrows and tab numbers are small, uppercase, widely tracked.

## Header navigation

A fixed top bar overlays the dark hero, transparent at first with white text, gaining a solid ground and dark text after scrolling. Left: the fictional wordmark "STONEBRIDGE" in letterspaced serif capitals. Centre-left links, in order: Overview, Impact, Industries, About, Security, Careers. Right: a pill-shaped "Book a call" button, outlined on dark and filled on light. A skip-to-content link is the first focusable element. On narrow screens the links collapse behind a two-line hamburger that opens a full-width menu panel revealed by a clip-path wipe. Dropdown items, where present, expand by animating grid rows from zero height, with a dimmed backdrop fading in behind.

## Hero

Full-viewport dark section on near-black warm ink. A small eyebrow reads "The governed front door for legal and compliance". The headline, in large grotesque type across three lines, reads: "One front door for every rule your business runs on." Beneath it, a two-sentence paragraph explains that regulations, policies, and expert know-how become one governed intake-to-decision flow with a full audit trail. A single primary button, "Book a call", sits below, followed by a quiet text link, "Read the manifesto". The right or lower half holds a large labelled placeholder panel captioned "Product visual: request intake console", framed by a hairline border, with a subtle parallax drift on scroll. Heading, paragraph, and button enter in staggered sequence with blur clearing as they rise.

## Manifesto

A light paper section headed by the eyebrow "Our Manifesto" and three stacked paragraphs of editorial copy: regulation as the quiet agreement that lets people trust each other; how approval bottlenecks slowed the business to a crawl; and the fictional company's answer, encoding law into executable logic that is fast for the front line and controlled by the second line. A "Read manifesto" text link with an animated underline closes the section. Text column is narrow, left-aligned, with large vertical padding and hairline rules above and below.

## Problem, solution, impact tabs

A tabbed showcase with three numbered items: "01 Problem", "02 Solution", "03 Impact". Selecting a tab cross-fades the accompanying visual panel and swaps the copy block. Problem copy: "Business waits. Compliance drowns." with three pain points — hunting the right policy, half-finished requests triggering weeks of email, expert hours burned on triage. Solution copy: "We turn law into action." with three proof points — faithful to your interpretation, configured with your lawyers, audit-ready by design. Impact copy: "Speed for the business. Control for compliance." with three outcomes — routine requests resolved in seconds, you decide what escalates, dashboards turn requests into insight. Each tab number sits in a small pill that fills when active; inactive tabs are faded.

## Before and after comparison

A two-column comparison headed "Compliance, before and after". The left column, "Without Stonebridge", lists five frustrations: hunting policies and forms, chasing context across tools, inconsistent answers per reviewer, reasoning scattered in inboxes, capacity growing only with headcount. The right column, "With Stonebridge", answers each line: one front door with instant answers, automatic context gathering, the same logic every time, a full audit trail, and scale without scaling the team. Rows are separated by hairline greige rules; the right column sits on the pale lavender-grey wash.

## Industries grid

Headed "One platform for all rules", a four-column grid of sector cards: All Enterprises, Pharma, Finance, and Defence. Each card lists six governed workflows, for example gifts and hospitality approvals, data-protection requests, anti-bribery checks, third-party due diligence, export controls, sanctions screening, and promotional-material review, all written as fictional generic workflow names. Cards have hairline borders, a small sector eyebrow, and a hover state that lifts the background toward sand. On mobile the grid stacks to one column.

## Leadership

A section introducing the team as legal engineers, researchers, and enterprise builders, followed by three fictional profile cards. Each card has a labelled portrait placeholder box, a name, a role line, and a three-sentence biography: "Mara Ellison — Legal AI and Development", a lawyer-engineer who turns regulation into code; "Jonas Feld — Operations", a strategist who founded his first company at twenty; "Priya Nair — Product and Technology", an automation engineer from robotics and autonomous systems. An "Open roles" link sits above the grid.

## Security

Four cards under the heading "Safe and secure": information-security certification, regional data residency with zero-retention models, cloud or on-premise deployment for classified environments, and privacy regulation alignment with explainable decisions and human oversight. Each card carries a small geometric SVG mark drawn inline, a short title, and two sentences of copy. The section background returns to the dark ink or a deep panel so the page rhythm alternates.

## Closing call to action and footer

A centred closing block: the headline "Move forward with confidence.", a primary "Book a call" button, and a secondary "Copy email" button that copies `hello@stonebridge.example` and briefly confirms the copy. The footer is dark, with the wordmark, a copyright line with a dynamic year, and quiet links: Careers, Manifesto, LinkedIn, Imprint, Privacy Policy. Footer links fade slightly at rest, brighten on hover, and grow an underline from the left.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals; anything unobserved is marked "not recorded" and no duration is invented. Rendered CDP capture on 26 Dec 2026 produced genuine animation events at both viewports (desktop 1440 by 900 and mobile 390 by 844; see Capture status), so rows marked "CDP capture" are render-measured with durations exactly as captured; remaining rows are measured stylesheet values only.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Hero heading, paragraph, button | Opacity 0 to 1, blur 10px to 0, rise from translateY 20% to 0, staggered by index | 1600ms each, delays 0ms, 300ms and 600ms | linear at the animation level in CDP, with the sampled ease-out curve inside the keyframes | CDP capture, both viewports (3 hero-reveal events each) |
| Scroll | Hero, comparison and product images inside parallax frames (5 images) | Image drifts upward, translateY 0% to -16%, tied to scroll position | not recorded (scroll-driven timeline, no fixed duration in ms; CDP reports a 100-unit timeline) | ease-in-out in keyframes, linear timeline | CDP capture, both viewports (5 parallax events each) |
| Scroll | Fixed navigation bar | Colour and background cross-fade between transparent-on-dark and solid-on-light | 300ms | ease | CDP capture, both viewports (background-color and color transitions) |
| Click | Mobile menu open | Panel revealed by clip-path polygon wipe from top edge to full height | 400ms | ease-in-out | Measured stylesheet keyframes |
| Click | Mobile menu close | Clip-path wipe reverses, panel collapses to top edge | 400ms | ease-in-out | Measured stylesheet keyframes |
| Click/hover | Navigation dropdown list | Grid rows expand from 0fr to 1fr; backdrop opacity fades | 400ms | not recorded | Measured stylesheet custom property |
| Scroll/click | Problem/solution/impact tab switch | Visual panel cross-fades, opacity only; tab number background and colour also transition | 600ms panel, 300ms tab number | ease | CDP capture, desktop (opacity, background-color and color transitions) |
| Hover | Footer bottom links | Underline background grows horizontally | 300ms | ease | Measured stylesheet |
| Hover | Footer links | Opacity brightens from faded to full | 100ms | ease | Measured stylesheet |
| Click | Navigation chevron and hamburger lines | Rotation / line transform | 200ms | ease | Measured stylesheet |
| Scroll | Section reveals below the fold | not recorded | not recorded | not recorded | Not observed in capture |
| Hover | Main button surface | Background colour transitions on hover; padding transitions on the mobile pass | 200ms | ease | CDP capture (desktop background-color, mobile padding) |
| Hover | Industry cards | not recorded | not recorded | not recorded | Not observed in capture |

## Responsive

Rendered CDP capture completed at desktop 1440 by 900 and mobile 390 by 844 (see Capture status), so the page is verified to render and animate at both reference widths; intermediate widths were not captured. Treat the stacking rules here as the intended layout between those widths. The industries grid goes four columns to one, leadership three to one, security four to one, and the comparison stacks with the "with" column below the "without" column. The navigation collapses to the hamburger menu on narrow screens. Headline size scales down fluidly, tab numbers stay visible, and placeholder panels keep their aspect ratio. No horizontal scrolling at either reference width.

## What does not exist

There is no pricing table, no customer logo wall, no testimonial carousel, no blog index, no search field, no login form, no chat widget, no cookie banner, and no newsletter signup on this page. Do not add any of them. There are no prices, statistics counters, or star ratings anywhere in the specification.

## Build

Build one static page with semantic landmarks: header, nav, main, sections with labelled headings, and footer. Implement the tabs with real buttons and aria-selected state, the mobile menu with aria-expanded, and the copy-email button with a polite live region for its confirmation. Use CSS custom properties for the seven palette values and reuse them everywhere. Draw all icons as inline SVG strokes. Placeholder boxes get a dashed hairline border, a centred caption, and a subtle diagonal hatch so they read as placeholders, not broken images. Respect prefers-reduced-motion by disabling the hero blur-rise, parallax, and clip-path wipes, showing content immediately.

## Verify

Check that the hero enters with the staggered blur-rise and ends fully opaque; that scrolling flips the navigation from transparent to solid; that each of the three tabs cross-fades its panel and updates aria-selected; that the mobile menu wipes open and closed and traps no focus; that the copy-email button copies the `.example` address and announces confirmation; that no external requests are made; that no hex value outside the seven measured colours appears; and that the page is fully usable by keyboard at desktop and mobile widths with no horizontal overflow.

## Capture status

Ready. Re-captured via CDP on 26 Dec 2026 at desktop 1440 by 900 and mobile 390 by 844. Desktop: 142 raw CDP events, 132 genuine started events after excluding 5 canceled button background transitions; mobile: 20 raw and 20 genuine. Genuine motion includes the 1600ms staggered hero reveal, 5 scroll-driven parallax images, 300ms navigation colour/background transitions, 600ms tab panel opacity cross-fades with 300ms tab-number transitions (desktop), and 200ms button hover transitions. No loader, spinner, preloader or consent artifacts were counted, no consent or popup control was clicked or hovered, and no cookie banner is replicated.
