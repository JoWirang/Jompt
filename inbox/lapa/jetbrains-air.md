---
title: Vela Deck — One Workspace for Software Agents
sourceUrl: https://air.dev
siteType: Landing Page
author: tole
tags: developer-tools, ai-agents, dark-ui, product, saas
---

# Vela Deck — One Workspace for Software Agents

## Role

You are a senior front-end engineer building a faithful, self-contained recreation of a long-form developer-tool product landing page. The fictional product is called Vela Deck. Every brand, person, project, metric, and line of copy in this specification is invented; build exactly what is described here and do not substitute real product names, real logos, or real screenshots.

## Goal

Produce one responsive marketing page that explains a single system for building software with coding agents. The page must move a visitor through four audiences in order — individual developers, teams, larger organisations, and the platform's own agents and models — and end with four ways to start. The dominant impression is a calm, near-black developer surface with white type, a violet accent, dense product-interface mockups built from labelled placeholder boxes, and one continuously rotating word in the hero subline.

## Rules

- Use only the fictional names and copy given in this specification. Contact and placeholder links use the `.example` suffix, for example `hello@veladeck.example` and `https://veladeck.example/docs`; never use any other placeholder domain.
- All imagery is drawn with CSS and labelled placeholder boxes. Do not hotlink photographs, logos, store badges, or screenshots; where a store badge or product screen belongs, render a bordered box containing a short text label such as "Product screen placeholder".
- No consent banner, cookie notice, newsletter popup, chat widget, or exit-intent overlay exists on this page. Do not add one.
- Motion timings come only from the motion table in §8A. Where a row says "not recorded", either omit that motion or implement it without claiming a measured duration in code comments.
- Keep the page usable with keyboard focus visible on every link and button, and honour reduced-motion preferences by disabling the rotating hero word and the blinking terminal caret.
- Do not add pricing tables, testimonials, customer logo walls, blog cards, or a FAQ accordion; none of those belong to this page (see "What does not exist").

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used as the only colour literals in the build:

- Ink background and primary text on light bands: `#19191c`
- Pure white text and light-band background: `#fff`
- Primary violet accent (links, active states, focus emphasis): `#6b57ff`
- Softer violet for dark-band accents and glows: `#8473ff`
- Pale violet wash for chips and highlighted rows: `#e1ddff`
- Deep violet panel fill behind featured cards: `#2e2b49`
- Raised dark panel fill for product mockups: `#1e1f22`

Supporting greys, hairlines, and muted text are derived from the ink and white values with opacity rather than additional colour literals. The overall scheme alternates: a dark hero and dark product bands, light feature bands with ink text, and a dark closing band and footer. Violet is an accent, never a full-page background.

Type is described by character, not by proprietary name. Headings and body use a neutral grotesque humanist sans with slightly tight letter-spacing at display sizes; the hero headline is about 72px on desktop with a 72px line-height and a medium-bold weight, dropping to about 42px with a 50px line-height on small screens. Section headings sit near 40–48px, card headings near 20px, body copy near 16–20px, and small interface text inside mockups near 13px. A monospace face of similar character is used inside the terminal mockup and for small code-like labels, at about 16px with a 1.45 line-height in the terminal. Buttons and navigation use the sans at 13–16px. Corner radii are small and consistent: roughly 4px on chips, 8px on cards and inputs, and 12px on large product panels.

## §2 Global header

A slim top bar sits above everything: on the left, a compact wordmark placeholder box labelled "Vela Deck"; in the centre-left, four text menu buttons labelled "Products", "For Business", "Education", and "Solutions", followed by "Support" and "Pricing" links and a "More" item; on the right, a quiet "Log in" link. Directly beneath it, a second sticky product bar carries the product name on the left, section links "Editors", "Governance", "Command line", "Context", and "Documentation", and a filled violet pill button "Try Vela Deck" on the right. The sticky bar remains visible while scrolling. Menu buttons open simple dropdown panels; the exact panel contents are not recorded, so keep panels minimal with a few fictional links each. On mobile the top bar collapses to the wordmark and two icon buttons, and the sticky bar keeps the product name, a couple of links, and the call to action.

## §3 Hero

The hero is a dark band with a large, soft violet radial glow offset to the right of centre, behind the content; the glow is decorative and disappears entirely on narrower screens. The headline reads "Vela Deck is one system for building software with agents", set across three lines with the product name leading. Below it, a subline reads "Works with the agents you already use" followed by a rotating inline slot that cycles fictional agent names — "Atlas Agent", "Beacon", "Northloop", "Pairwise", "Openforge" — each shown with a small square logo placeholder, and then the trailing phrase "and any you can connect through the open agent protocol." The rotating slot is an inline grid so the line does not reflow as names change; outgoing names roll upward and fade while incoming names roll in from below (see §8A). Two calls to action follow: a filled violet button "Try Vela Deck" and a quiet text link "Read more". Under them, a label "Choose where you work:" introduces four selectable surface tabs — "Editors", "Web", "Command line", "Mobile" — and a large product-interface mockup placeholder panel that changes content per tab. The default editor mockup shows a project sidebar with fictional entries ("Project Neptune", "Storefront", "Core platform"), a task list, an automations table with columns for trigger, runs, last run, and credits spent, and rows such as "Notes updater", "Auto-rebaser", "Code reviewer", and "Issue triage" with small invented numbers. The mobile tab instead shows two phone-shaped placeholder boxes labelled as app screens with store-badge placeholder boxes beneath. A terminal mockup with a blinking caret may appear inside the command-line tab; its caret blinks continuously (see §8A).

## §4 Switch screens band

A light band headed "Switch screens without a second thought" explains that agents run in the cloud, so work is not tied to one machine or team member, with a short paragraph noting gradual rollout. Beside or below the copy sits a wide placeholder composition of overlapping device screens — editor window, browser window, and phone — drawn as labelled boxes. The layout is two columns on desktop and stacks on mobile. No carousel controls, dots, or arrows are present in this band.

## §5 For developers

A section introduced by a small eyebrow "For developers" and the heading "Run any agent and review every change in your editor". Four feature blocks follow in a two-by-two grid on desktop: "Track parallel work" (several projects open at once, each with its own sessions, unread updates, changed files, and outgoing commits), "Easily connect agents" (compatible agents found on the machine and connected with a click, plus a registry for adding more), "Review every change in context" (diffs opened from an agent session, validated with editor tools, with line comments the agent can act on), and "Flexible model access" (bring an existing subscription or keys, switch providers even mid-session). Each block pairs its heading and two or three sentences with a small interface placeholder panel. The section closes with a filled button "Try in your editor" and a text link "Explore the editor experience".

## §6 For teams

An eyebrow "For teams" and the heading "Bring your team and agents together" introduce four more feature blocks in the same grid rhythm: "Run shared projects" (agent tasks in dedicated cloud environments, invitations and access managed in one place), "Automate busywork" (repeatable tasks such as code review, release notes, and fixes delegated to agents), "Control project environments" (machine size, internet access, and variables managed per project), and "Centralise your setup" (shared tool servers connected once for the whole team and its agents). One panel in this section uses the deep violet fill to break the rhythm. The section ends with a single call to action, "Get early access for teams". Copy stays fictional; do not name real collaboration tools, chat products, or cloud vendors anywhere in this section.

## §7 For organisations and own models

An eyebrow "For organisations" and the heading "Adopt agents at scale with governance" lead four feature blocks: "Set rules and permissions" (model and agent access granted per organisation or per team), "Control the cost" (spend directed where it adds value, with flexible limits), "Use any vendor" (keys from any provider added once for all developers), and "Optimise with analytics" (which tools teams use and where agents contribute most). Two calls to action follow: "Explore governance" and "Request a demo". Immediately after, a band headed "Our own agents and models" presents three cards: a shared team agent that adapts to how a team already works, marked with an "Early access" chip; a cost-efficient coding agent now integrated with the platform; and fast models for routing and specialised tasks instead of relying on a single large model. Each card has a fictional name, two sentences, and an "Explore" text link. A final context band, headed "Give agents full and precise context", contains one feature block, "Reduce exploration overhead", explaining that semantic indexing lets agents start with an understanding of the project instead of scanning the whole codebase, with a "Learn more about context" link.

## §8 Try it today and footer

A closing band headed "Try Vela Deck today" with the line "Use managed access, or bring your own subscription or key" offers four entry cards: "In your editor" (install the plugin and run agents inside your editor), "In your browser" (work from any machine and share sessions with your team), "From the command line" (bring terminal agents into the same system), and "On your phone" (steer agents running elsewhere while away from your desk, with two store-badge placeholder boxes). Above the footer, a very large display line reads "get some headroom" in oversized type spanning the content width. The footer is a dense multi-column link directory on the dark background with columns headed "Agents", "Developer Tools", "Solutions", "Initiatives", "Education", "Store", "Support", "Resources", "Community", and "Company", each holding six to ten short fictional links, followed by a bottom row with a wordmark placeholder, a copyright line for the fictional company, and links to `https://veladeck.example/privacy` and `https://veladeck.example/terms`. Footer links are inert placeholders pointing at `.example` addresses.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations below are stated only where measured; everything else is "not recorded" and must not be invented.

| Trigger | Element | Effect | Duration | Easing / notes |
| --- | --- | --- | --- | --- |
| Automatic cycle in hero subline | Incoming agent name in rotating slot | Fades in while rising from 16px below to its resting position | 500ms | Measured in rendered capture on both viewports; stylesheet curve is a standard ease-in-out cubic, reported by the capture at effect level as linear |
| Automatic cycle in hero subline | Outgoing agent name in rotating slot | Fades out while rising 16px above its resting position | 500ms | Runs simultaneously with the incoming name; slot is an inline grid so layout does not shift |
| Idle, continuous | Terminal caret in command-line mockup | Opacity blink, fully off at the midpoint, repeating indefinitely | 1050ms per cycle | Step-end timing; caret rests at partial opacity when visible; disabled under reduced motion |
| Hover / focus on header menu buttons and links | Button and link labels | Opacity shift between resting and hovered states | 100ms | Ease; the most frequent transition on the page |
| Hover on icon links | Icon glyph | Colour shift | 100ms | Ease; observed on small header/footer icons |
| Opening a header menu | Menu overlay panel | Opacity fade-in | 100ms | Ease-in |
| Switching hero surface tab | Active tab panel wrapper | Opacity crossfade to the newly selected panel | 300ms | Ease |
| Page load / sticky bar settling | Product logo in sticky bar | Opacity fade | 500ms | Ease-in |
| Hover on cards and feature panels | Card surface | not recorded | not recorded | No card hover transition was isolated in the capture; keep any hover change subtle and unclaimed |
| Scroll into view | Section headings and feature blocks | not recorded | not recorded | No scroll-reveal animation was isolated; do not add reveal choreography and claim it as measured |
| Cursor press effect inside product mockup | Mock cursor ring | Scale press and expanding fading ring exist in the stylesheet | 250ms press, 450ms ring | Stylesheet-measured only; not isolated in the rendered capture, so treat as optional decoration |
| Loading spinner inside mockups | Rotating icon | Full rotation loop exists in the stylesheet | 1200ms | Stylesheet-measured only; a loader artifact, excluded from genuine page motion counts |

The interval at which the hero agent names rotate is not recorded; choose a calm interval of a few seconds and do not document it as measured. Reduced-motion preferences disable the rotating names and the caret blink entirely.

## Responsive

Breakpoints measured in the stylesheet cluster at widths of 1276px, 1000px, and 640px and below. Above 1276px the hero glow sits offset right of centre; at or below 1276px it shifts further right; at or below 1000px it is removed. At or below 1000px, two-column bands and the two-by-two feature grids collapse toward a single column, and the hero surface mockup spans the full content width. At or below 640px, the hero headline drops from about 72px to about 42px, navigation collapses to icon buttons, feature blocks stack with their placeholder panels below the copy, the four entry cards stack vertically, and footer columns wrap into two or three columns. Honest limits: the desktop capture's initial load timed out before full settle, so desktop scroll-triggered behaviour below the fold is verified less completely than mobile, where the full page height was traversed; exact intermediate widths between the measured breakpoints, and the precise stacking order of the device composition in §4, are not recorded and should follow the natural document order. Touch targets in the sticky bar remain at least about 40px tall on mobile.

## What does not exist

There is no pricing section or plan comparison, no testimonial or customer-quote block, no customer logo wall, no statistics band with company metrics, no blog or news cards, no FAQ accordion, no newsletter signup form, no contact form, no live chat, no video player or autoplaying media, no image carousel with arrows or dots, no consent or cookie banner, and no dark/light theme toggle. The only form-like element is the decorative terminal mockup, which accepts no real input. Do not invent any of these to fill space; the page is already long without them.

## Build

Build a single static page with semantic landmarks: header with two navigation bars, main containing the hero and each numbered section in order, and the footer directory. Use CSS custom properties for the seven palette values and the two type characters (grotesque sans and monospace, system stacks only). Implement the hero rotating names with a small script that toggles active and leaving classes on the inline-grid slot items, the surface tabs with buttons that swap the mockup panel and crossfade it, and the header menus as simple disclosure panels that close on Escape and on outside click. All product screens, device compositions, store badges, and logos are labelled placeholder boxes with dashed or hairline borders and centred small labels. Keep every link pointed at an `.example` address and every button inert except the tabs and menus. The page must render correctly with scripts disabled except for the rotating names, tabs, and menus, which degrade to showing the first item and static panels.

## Verify

Check the finished page at a wide desktop width and at a narrow phone width. Confirm: the headline and rotating subline render without layout shift as names change; the glow appears on wide screens and is absent on narrow ones; each surface tab swaps its mockup with a crossfade; header menus open, close on Escape, and never trap focus; the terminal caret blinks and stops under reduced-motion emulation; only the seven palette values appear as colour literals; no real brand, product, or person name appears anywhere in the visible copy; every placeholder link uses the `.example` suffix; no consent banner, popup, pricing table, testimonial, or FAQ exists; and the footer directory wraps cleanly without horizontal scrolling at phone width.
