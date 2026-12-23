---
title: Orbitdesk
sourceUrl: https://huly.io/
siteType: SaaS & Dashboard
author: tole
tags: saas, team-workspace, dark-ui, project-management, landing-page
---

# Orbitdesk — Everything App for Your Teams

## Role

You are a senior front-end engineer and product designer building a single, polished marketing homepage for a fictional open-source team workspace. You care about dense product storytelling: every section shows a believable miniature of the product itself — calendars, boards, chat panes, documents, virtual rooms — rather than abstract decoration. You build with semantic HTML, modern CSS, and a small amount of vanilla JavaScript for scroll reveals, dropdowns, a marquee, and hover states. No build step is assumed; a single page that opens cleanly in a browser is the deliverable.

## Goal

Recreate the feeling and structure of a dark, cinematic SaaS homepage that sells one idea: a single workspace replacing a stack of separate tools for planning, projects, chat, documents, and meetings. The visitor should scroll through a long, confident page — hero with a glowing product visual, a feature marquee, a productivity grid, a virtual-office section, a two-way sync section with an external code host, a connected-knowledge section, a documents section, and a closing call to action — and finish understanding exactly what the product does without ever leaving the page. All brand names, people, copy, and data are fictional. Contact details, where shown, use `.example` addresses only, for example `hello@orbitdesk.example`.

## Rules

- Fictionalise everything: the brand is Orbitdesk, people are invented, metrics and testimonials are invented, and no real company, product, or person is named anywhere in the visible page.
- Dark theme throughout. The page background is near-black, text is white and soft grey, and colour appears only as controlled accents inside product mockups and glows.
- Product mockups are built from labelled placeholder boxes, bars, dots, and miniature UI chrome — never hot-linked screenshots or external images. Each media area is a clearly labelled placeholder box describing what belongs there.
- No cookie banner, consent bar, or privacy pop-up is replicated, in any language, at any point.
- Motion is restrained and purposeful: short colour and opacity transitions on interactive elements, gentle scroll reveals, one slow infinite marquee on small screens, and soft fades on hero video placeholders. Nothing bounces, spins decoratively, or blocks reading.
- Every timing stated in this specification is a measured value; where a behaviour was not measured, this specification says "not recorded" and you must choose a sensible, subtle default rather than inventing a precise-looking number.
- Links are inert placeholders pointing to `#` or `.example` addresses. Buttons do not submit anything.
- Keep the page accessible: visible focus states, sufficient contrast for body text, alt-style labels on placeholder media, and respect for `prefers-reduced-motion` by disabling the marquee and reveals.

# Replica Specification

## §1 Palette and type

Measured palette — use only these seven colours as literal values, and derive tints with opacity rather than introducing new hues:

- Page background, near-black: `#090a0c`
- Primary text and bright surfaces: `#fff`
- Pale lavender highlight, used for soft glows, selected states, and light panels inside mockups: `#dcdbff`
- Dark panel and border grey: `#2d2f31`
- Product blue, used in gradients, pins, links inside mockups, and call-to-action accents: `#478beb`
- Warm orange accent, used sparingly for highlights, avatars, and gradient warmth: `#ff7950`
- Light panel grey for document and card surfaces inside mockups: `#f6f6f6`

Everything else is expressed as white or black at reduced opacity over the near-black background: secondary text around 60–70% white, hairline borders around 10–15% white, panel fills around 4–8% white. Gradients fade from the near-black background into transparency so sections melt into one another, and a blue-to-transparent vertical gradient appears behind hero and feature visuals. A warm radial glow — pale centre, orange edge — sits behind the closing section and behind selected feature cards.

Type is a clean, neutral humanist sans-serif throughout, in the character of a modern interface grotesque: tight letter-spacing on large headings, regular weight body text, semibold labels. A monospace companion, in the character of a system mono stack, appears only for tiny labels, keyboard shortcuts, and code-like snippets inside mockups. Measured sizes to anchor the scale: hero heading around 80px on wide screens stepping down through 64px, 56px, and 48px; section headings around 48–56px; card titles 20–24px; body text 15–16px; small labels 12–14px; micro-labels inside mockups 9–11px. Line-height is dense on headings (roughly 1.0–1.1) and comfortable on body copy (roughly 1.5). Uppercase micro-labels use wide letter-spacing. Corner radii measured across the page: fully pill-shaped buttons and chips, 14px on dropdown items, 18–24px on large cards, 10px on small panels, and 4–8px on miniature mockup elements.

## §2 Header and navigation

A slim fixed header sits over the hero, transparent at the top of the page, with a centred container. Left: a small square logo mark — a labelled placeholder box — beside the word "Orbitdesk" in semibold white. Centre-left navigation, in 14px white text: "Pricing", "Resources" with a small chevron, and "Community" with a small chevron. Right: a quiet text link "Download", a bordered pill button "Star Us" with a small star glyph, a text link "Sign In", and a solid white pill button "Sign Up" with dark text. On narrow screens the centre navigation collapses behind a hamburger made of three thin white bars; the logo and the sign-up action remain visible.

"Resources" and "Community" each open a dropdown panel on hover on desktop. The panel is a dark rounded rectangle with a hairline border, positioned below the nav item, containing rows of two-line items: a semibold title and a smaller grey description, for example "Blog — Read our latest insights", "Docs — Explore our tutorials", "Changelog — See what shipped this week", and under Community, "Chat — Join the conversation", "Code host — Star the project", "Social — Follow the latest news", "Video — Subscribe to the channel". Each row highlights with a slightly lighter background on hover and reveals a small arrow at its right edge. The panel fades and becomes visible over 200ms; rows change background colour over 200ms; the arrow fades in over 200ms. Clicking the nav buttons also toggles the panels, so keyboard and touch users are not excluded. Nav link text colour transitions over 200ms on hover, from white to a softer grey and back.

## §3 Hero

The hero fills the first viewport. Behind everything, a full-bleed labelled placeholder box represents a cinematic product film still: a dark, softly lit workspace scene with a blue-violet glow. A gradient overlay fades the bottom of the hero into the page background. Centred text block, pushed toward the upper-middle of the viewport: a huge two-line heading, "Everything App for your teams", in white, tight tracking, with the second line possibly carrying a subtle gradient. Beneath it, one centred paragraph in soft grey, roughly two lines at desktop width: "Orbitdesk, an open-source platform, serves as an all-in-one replacement for your issue tracker, your chat tool, your docs, and your project boards." Beneath the paragraph, a single prominent pill call to action, "See in Action", white background, dark text, generous padding, with a small play glyph. The button border colour transitions over 200ms on hover.

Below the text, the hero visual dominates: a wide, rounded-corner product window placeholder showing a miniature workspace — left sidebar with navigation rows, a central board with columns of task cards, right-hand detail pane — rendered as labelled placeholder boxes, grey bars, and coloured dots, tilted very slightly or presented flat with a soft shadow and a blue glow behind it. Small floating UI fragments overlap its edges: a notification card, a calendar chip, an avatar cluster. The hero video placeholder fades in over 500ms with an ease-out curve on load. Exact hero entrance choreography for the heading and paragraph was not recorded; use a gentle fade-and-rise with a short stagger and keep it subtle.

Directly under the hero, a centred line in small grey text, "Everything you need for productive team work:", followed by the feature marquee: a horizontal list of six items with small icons — "Team Planner", "Project Management", "Virtual Office", "Chat", "Documents", "Inbox" — in semibold white. On desktop the list sits static and centred, possibly duplicated in two rows for rhythm. On small screens it becomes an infinite scrolling marquee: two identical lists side by side translating continuously, one full loop in 60000ms, constant speed, repeating forever. The marquee must pause or stop under `prefers-reduced-motion`.

## §4 Unmatched productivity

A centred section heading, "Unmatched productivity", followed by a centred grey paragraph: "Orbitdesk is a process, project, time, and knowledge management platform that provides amazing collaboration opportunities for developers and product teams alike." Below, a bento-style grid of feature cards on dark panels with hairline borders and large radii. The grid mixes wide and narrow cards across two or three rows; each card has a small title, one or two lines of grey description, and a miniature product visual built from placeholder boxes.

Cards, in order:

1. "Keyboard shortcuts." — "Work efficiently with instant access to common actions." Visual: a command-palette mockup, a centred search field with a list of actions and mono shortcut chips at the right of each row.
2. "Team Planner." — "Keep track of the bigger picture by viewing all individual tasks in one centralised team calendar." Visual: a week calendar grid with coloured task blocks in blue, lavender, and orange, avatar dots on blocks, and a "today" column highlighted.
3. "Notifications." — "Keep up to date with any changes by receiving instant notifications." Visual: a stack of notification rows with avatar circles, bold names, and grey event text; one row carries an unread dot.
4. "Time-blocking." — "Transform daily tasks into structured time blocks for focused productivity." Visual: a day timeline with stacked blocks and a current-time line.

Card visuals may include small video placeholders; where they do, they fade in over 500ms ease-out when scrolled into view. Card hover behaviour beyond colour transitions was not recorded; a barely perceptible border brightening is acceptable. Section reveal timing for the heading was not recorded; use the same gentle fade-and-rise as elsewhere.

## §5 Work together, like in the office

Heading: "Work together. Like in the office." Supporting paragraph: "Create customised virtual office spaces for any department or event with high quality audio and video conferencing." The centrepiece is a large rounded visual: a labelled placeholder box for an illustrated top-down or isometric office floor — desks, meeting rooms, plants — with small avatar markers showing where fictional teammates are sitting. Overlaid on the visual is a meeting card: "Onboarding Meeting", "4 participants", and a list of invented names with avatar circles — for example "Mara Linden", "Theo Park", "Ines Duarte", "Sam Whitaker" — each with a small status dot.

Below the visual, a row of three text columns, each with a semibold title and grey description: "Collaborating with remote teams is easy in your virtual office environment. Enjoy real-time communication within your workspace without additional software hassle." Then titled items: "Customise workspace — Create your own offices and meeting rooms to suit your team's needs."; "Audio and video calls — Collaborate efficiently and seamlessly with high quality virtual conferencing."; "Invite guests — Meet with guests without ever needing to leave your workspace." Small icon glyphs in circles sit above each title; the icons change fill colour over 150ms on hover, from grey to white. This 150ms fill transition is measured and applies to the social and feature icon set across the page.

## §6 Two-way sync with your code host

Heading: "Sync with your code host. Both ways." Paragraph: "Manage your tasks efficiently with Orbitdesk's bidirectional synchronisation. Use Orbitdesk as an advanced front-end for issues and projects in your repository." The visual is a wide product window placeholder: a task list on the left with status pills, a detail pane on the right showing a description, labels, and a linked pull-request chip, with small bidirectional arrows between two miniature panels to suggest sync. One panel may carry a slowly drawing highlight: a background-size sweep measured at 1000ms and 1500ms with accompanying colour change over 500ms, ease timing — replicate as a soft underline or highlight that sweeps across two key phrases in the visual when the section enters the viewport, the longer sweep delayed behind the shorter.

Below, a grid of six compact feature items, three across on desktop, each a title plus one line: "Two-way synchronisation — Integrate your task tracker with your code host to sync changes instantly."; "Private tasks — Integration and management of multiple data repositories effectively."; "Multiple repositories — Organise multiple projects for more effective planning and collaboration."; "Milestone migration — Seamless migration of key project milestones between repositories."; "Track progress — Keep track of contributions and changes within your workspace."; "Advanced filtering — Precise project data search with advanced filtering capabilities."

## §7 Connected knowledge

Heading: "Orbitdesk Mindgraph" — a fictional name for the connected-knowledge layer. Paragraph: "Connect every element of your workflow to build a dynamic knowledge base. Soon, Orbitdesk AI will turn it into a powerful asset — a second brain for your team." The visual is a constellation: a central glowing node with orbiting labelled chips connected by thin lines — "Create tasks. Schedule your personal events and todos."; "Plan your work. Visualise your workday in your planner."; "Take notes. Create documents to keep track of team resources."; "Sync in real time. Connect with your team instantly to monitor progress and track updates."; "Chat with team. Send direct messages and create group chats."; "Manage projects. Customise your workspace to fit the needs of your teams." Each chip is a dark pill or small card with an icon dot; lines are hairlines at low opacity. A soft lavender-and-blue radial glow sits behind the constellation. Gentle floating motion for the chips was not recorded; if you add any, keep it slow, small, and disabled under reduced motion — or leave the constellation static, which is equally faithful.

## §8 Knowledge at your fingertips — documents

Heading: "Knowledge at Your Fingertips", with a playful oversized map-pin graphic overlapping the second line: a circular avatar placeholder inside a blue ring, a thin stem, and a dot at its base, casting a soft shadow. The pin scales to 1.05 and lifts slightly while pressed, transitioning over 200ms. A vertical hairline runs down the centre behind the heading. Paragraph: "Orbitdesk offers a wide range of features to create and manage your project documentation. Its suite of collaborative editing tools boosts team efficiency."

The visual is a large document-editor window placeholder on a light panel: a formatting toolbar row — "Link", "Bold", "Italic", "Underline", "Line through", "Mention", "Highlight" — above several paragraphs of grey placeholder text bars, with a coloured caret and a collaborator name flag, and a comment thread card overlapping the right edge. Beneath, supporting copy: "Documents can be used for sharing reference materials among team members, collaborating on plans and roadmaps, storing meeting notes and assigning action items." Repeated in a second column with variation: "With live real-time collaboration, remote teams are able to work together to bring a unified vision to life on the page." A small "Tap here to continue..." hint may appear on the document visual on touch layouts; its behaviour was not recorded beyond its presence.

Two closing feature columns for this section: "Collaborate — Enhance teamwork with powerful real-time collaboration features." and "Version History — Track every edit effortlessly, and never lose a single change." Each with a small icon whose fill transitions over 150ms on hover, matching the icon behaviour measured elsewhere.

## §8A Motion Table

All durations below are measured values from rendered observation of the page; easing is given where measured. Anything not listed here was not recorded — do not invent precise timings for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Hero video placeholder | Fade in | 500ms | ease-out |
| Scroll into view | Feature-card video placeholders | Fade in | 500ms | ease-out |
| Hover / focus | Nav dropdown panel | Opacity and visibility toggle | 200ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Dropdown row | Background colour change | 200ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Dropdown row arrow | Opacity fade in | 200ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Nav text links | Colour change | 200ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Primary pill button | Border colour change | 200ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Feature and social icons | Fill colour, grey to white | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / reveal | Caption overlay on feature visuals | Opacity fade | 300ms | ease-in-out |
| Scroll into view | Sync-section highlight sweep, first phrase | Background-size sweep | 1000ms | ease |
| Scroll into view | Sync-section highlight sweep, second phrase | Background-size sweep | 1500ms | ease |
| Scroll into view | Sync-section highlighted text | Colour change | 500ms | ease |
| Press | Map-pin graphic in documents heading | Scale to 1.05 and lift | 200ms | not recorded |
| Always, small screens | Feature marquee list | Infinite horizontal translation, one loop | 60000ms | constant speed |
| Scroll into view | Section headings and cards | Fade-and-rise reveal | not recorded | not recorded |
| Page load | Hero heading and paragraph entrance | Fade-and-rise | not recorded | not recorded |

Notes for the builder: the 200ms colour/opacity family is the page's signature interaction timing — reuse it for every hover state not otherwise specified. The 150ms icon fill is deliberately snappier. Video placeholders always fade at 500ms ease-out, never slide. The marquee loop is very slow by design; do not speed it up. Loader or spinner animations, if any appear in a reference, are artefacts and must not be replicated as design features.

## §9 Join the movement — closing call to action

A final centred section over a warm radial glow. Heading: "Join the Movement". Paragraph: "Unlock the future of productivity with Orbitdesk. Remember, this journey is just getting started." Two buttons side by side: a solid white pill, "See in Action", and a bordered pill, "Join our Community". Button border and background transitions follow the measured 200ms family. Below, generous empty space before the footer so the glow can breathe.

## §10 Footer

A quiet footer on the near-black background with a hairline top border. Left: the logo placeholder and "Orbitdesk", with a line beneath: "Copyright © 2026 Orbitdesk Labs. All rights reserved." Centre or right: two text links, "Terms of Service" and "Privacy Policy", in grey, colour transitioning over 200ms on hover. A row of small social icons — generic glyphs for chat, code, video, and social — each filling from grey to white over 150ms on hover. A closing line in small grey text: "Made with passion and Orbitdesk." An email contact, if shown, reads `hello@orbitdesk.example`. No newsletter form, no banner, no pop-up.

## Responsive

Measured breakpoints in the page's styles cluster at max-widths of 1439px, 1280px, 1279px, 1023px, 767px, 639px, and 413px; design for those thresholds rather than inventing a different system. Behaviour by range:

- Wide desktop (above 1279px): centred container with generous side margins; hero heading at its largest size; bento grid at full width with mixed card spans; six-item feature grids three across; dropdown navigation fully visible.
- Laptop and small desktop (1024–1279px): container margins shrink; hero heading steps down; bento cards keep their spans but with tighter gaps; three-column rows remain three across with smaller type.
- Tablet (768–1023px): navigation collapses toward the hamburger pattern; bento grid becomes two columns with wide cards spanning both; three-column feature rows become two columns or stack; the office and document visuals remain full-width with overlays repositioned inside the frame.
- Mobile (below 768px, tightening again below 640px and 413px): single column throughout; hero heading at its smallest step; the feature list becomes the 60000ms infinite marquee; cards stack full-width; buttons may stack or sit side by side if they fit; footer links wrap under the logo block; micro-labels inside mockups may be hidden rather than shrunk below legibility.

Rendered observation covered both a 1440×900 desktop viewport and a 390×844 mobile viewport. The desktop pass exercised dropdowns, hovers, and scroll reveals across the full page height; the mobile pass confirmed the marquee and the hero fade, but the mobile page height observed was limited, so deep-section mobile behaviour is specified from the measured breakpoints and layout rules above rather than from direct observation of every section at 390px wide. Where the two disagree, prefer a clean single-column stack over a squeezed multi-column layout.

## What does not exist

- No cookie banner, consent bar, privacy pop-up, or settings toggle of any kind.
- No pricing table on this page; "Pricing" is a navigation link only.
- No sign-up form, email capture field, or newsletter block.
- No testimonial carousel, logo wall of real companies, or press mentions.
- No blog index, article cards, or news feed on the homepage.
- No chat widget, support bubble, or floating help button.
- No light theme or theme toggle; the page is dark throughout.
- No real screenshots, photographs of real people, or external imagery — every visual is a labelled placeholder box or miniature UI built from shapes.
- No autoplaying audio, and no video with sound; video areas are silent fading placeholders.
- No page beyond this single homepage is in scope; every link is an inert placeholder.

## Build

Build one self-contained page. Structure it semantically: header with nav, main with one section per numbered part above, footer. Use CSS custom properties for the seven palette colours and reuse them everywhere; derive secondary tones with opacity. Build each product visual from nested placeholder boxes, bars, dots, and pills with small text labels naming what each area represents — for example "Placeholder: week calendar with task blocks" — styled so the labels read as part of the miniature UI rather than as annotations. Implement dropdowns with hover on pointer devices plus click and keyboard toggling. Implement scroll reveals with an intersection observer adding a class; keep reveals to opacity and a small vertical translation. Implement the marquee by duplicating the feature list and translating the track; enable it only below the mobile threshold. Fade video placeholders in at 500ms ease-out when they enter the viewport. Honour `prefers-reduced-motion` by removing the marquee animation, reveals, and sweeps, showing final states immediately. Ensure focus is visible on every interactive element and that dropdown panels are reachable and dismissible by keyboard. No external fonts, images, scripts, or stylesheets are required; system font stacks in the character described are sufficient.

## Verify

Before calling the page done, check each of the following by eye and by interaction:

1. The header shows logo, Pricing, Resources, Community, Download, Star Us, Sign In, and Sign Up; both dropdowns open on hover and on click, rows highlight, and arrows fade in — all within the 200ms family.
2. The hero heading, paragraph, and single call to action are centred over a dark glowing visual; the hero placeholder fades in at 500ms ease-out on load; the bottom of the hero melts into the page background with no hard edge.
3. The six-item feature list is static and centred on desktop and becomes a slow infinite marquee on a narrow viewport, one loop taking a full minute.
4. Every section from §4 to §9 is present in order, with its heading, supporting copy, visual placeholder, and feature items as specified; no section is merged or skipped.
5. Icon hovers fill from grey to white noticeably faster than other hovers — the 150ms family — while caption overlays fade at 300ms ease-in-out.
6. The sync section's two highlight sweeps run at visibly different speeds, roughly one second and one and a half seconds, with the text colour settling over half a second.
7. Only the seven palette colours appear as literal values; every other tone is an opacity derivative. Type follows the measured size steps, with the hero heading clearly the largest element on the page.
8. At 390px wide the page is a clean single column with a hamburger, no horizontal scrolling, and legible type; at 1440px wide the container is centred with generous margins.
9. No cookie banner, form, chat widget, real brand name, real person, or external image appears anywhere; the only email-style string uses `.example`.
10. With reduced motion enabled, the marquee is still, reveals show final states immediately, and the page remains fully readable.
