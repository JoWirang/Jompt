---
title: Amberroom — Live Creative Review Rooms
sourceUrl: https://pactto.com/
siteType: SaaS
author: tole
tags: creative review, live collaboration, ai assistant, dark theme, pricing
---

# Amberroom — Live Creative Review Rooms

## Role

You are a senior front-end engineer and product designer rebuilding a single dark marketing homepage for a fictional software product called Amberroom: persistent online rooms where creative teams present work, review it together by voice, and let an AI assistant apply the agreed changes live, without leaving the room. Work from this specification alone. Do not fetch, copy, or imitate any real company's branding, name, logo, client list, people, integrations, copy, screenshots, or legal text. Every brand, client, person, quotation, and contact detail in the build is invented for Amberroom or is a generic placeholder. Where this specification gives a measured value, use it exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static or generic treatment and leave the timing unclaimed.

## Goal

Build one self-contained homepage that feels like a late-night studio tool: an almost-black page, white type, one warm amber accent, a fixed translucent header, a large confident hero heading with three actions, an auto-advancing screenshot carousel with a thin progress bar, a sideways-drifting client wordmark strip, and then a long, calm sequence of explanation sections — the problem, the solution, testimonials, room memory, live editing, live translation, three numbered steps, asset import, nine use-case cards, pricing with a billing toggle and comparison tables, a twelve-question FAQ, a final call to action, and a dark footer. Motion is quiet and functional: the wordmark strip drifts continuously, the carousel crossfades, the price figure rises in when billing changes, and links and buttons ease their colours on hover. Nothing bounces, nothing gates the page, and there is no form anywhere.

## Rules

- Fictionalise everything: the product is Amberroom. Do not name any real company, client, agency, person, file-storage service, review platform, chat community, or social network. Generic words such as "cloud drive", "video review library", "community chat", "client wordmarks", and "connected apps" are fine.
- One page only: the marketing homepage. Do not build an about page, use-case pages, a sign-in flow, a registration flow, a demo-booking flow, or a working product room. Every link is an inert `#` anchor.
- No cookie or consent banner of any kind, in any language. No intro loader, splash screen, percentage counter, or enter gate: the page loads straight into the header and hero.
- No real photography, logos, screenshots, or avatars. The logo is set as a text wordmark. Carousel slides, client wordmarks, testimonial avatars, animated feature panels, and integration marks are labelled placeholder media boxes with flat palette fills. Never hotlink an image; there is no video, canvas, or iframe anywhere on the page.
- Contact details use `.example` domains only, for example `hello@amberroom.example`. No external URLs appear in the build at all; links point to `#` anchors within the page.
- Use only the seven measured hex values listed in §1 for brand colour. Secondary tones may be derived by opacity over those colours; do not invent additional brand hexes and present them as measured.
- Typography is described by character, not by proprietary family name: a clean geometric-humanist sans throughout, heavy and tight for headings, plain and small for body text, from system or open font stacks.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or uses an obviously generic treatment; do not fabricate millisecond values for it.
- Respect `prefers-reduced-motion`: with it set, the wordmark strip stops drifting, the carousel holds its first slide, the price figure appears without rising, and all content is simply visible and still.
- Keep the page accessible: semantic landmarks, one `h1` (the hero heading), a logical heading order, visible focus states, sufficient contrast of white and muted text on the near-black page, real buttons for the billing toggle and FAQ questions with expanded state announced, and placeholder panels that announce what they stand in for.
- The build is a single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript for the carousel, the billing toggle, and the FAQ accordion. No frameworks, no external requests, no analytics, no tracking pixels.

# Replica Specification

## §1 Palette and type

Measured palette — use these values and no other brand hexes:

- Near-black `#0a0a0a` — the page and hero background, almost black rather than pure black.
- Deep charcoal `#1c1c1c` — raised section panels and the translucent fixed header's base tone.
- Charcoal `#2a2a2a` — cards, table surfaces, and hairline borders on the dark ground.
- Soft charcoal `#303030` — hovered or secondary raised surfaces and placeholder media fills.
- Muted grey `#737373` — secondary text, captions, eyebrow labels, and quiet table text.
- White `#ffffff` — headings, primary body text, and the light pill buttons on the dark hero.
- Warm amber `#ffba03` — the single accent: primary buttons, highlights, the carousel progress fill, active toggle state, and small markers. Amber carries near-black text, never white text.

Type: one sans family in character — clean, geometric-humanist, neutral. Headings are large, bold, tight-tracked (around −0.02em), and short-lined (line-height near 1.15); the hero heading is the largest text on the page and section headings share one consistent display size. Body text is small and plain (roughly 14–16px, line-height near 1.6), with 13px small text for captions and table cells. Eyebrow labels above sections are tiny, uppercase, and wide-tracked in muted grey or amber. Small pill tags and the billing toggle use compact medium-weight labels. Numbers in pricing are large and bold. No proprietary font is named or loaded.

Shapes: generously rounded cards and image panels (roughly 12–16px radius), rounded-rectangle buttons, a pill-shaped billing toggle, a thin rounded progress bar, and hairline borders in charcoal separating panels from the near-black ground.

## §2 Fixed header

A fixed header spans the top of the viewport: a text wordmark "Amberroom" at the left; navigation links in the middle (Use cases, CLI, MCP, Pricing, Help, About); and on the right a community-chat link, an "Open Amberroom" link, a "Log in" link, and an amber "Start for free" button. The header surface is translucent deep charcoal with a backdrop blur and a faint inset hairline, so page content softens as it passes underneath. On narrow widths the middle navigation collapses behind a single menu button at the right. All links are inert.

## §3 Hero and screenshot carousel

Below the header, centred or left-aligned within a wide container (about 1260px maximum), a large bold heading in the spirit of "The room where teams gather, agree, and the assistant gets to work", a supporting paragraph explaining that you upload work, show it beautifully, discuss it together, and let the assistant turn decisions into changes without leaving the room, and three actions: an amber "Start for free" button, a quiet "Go to your rooms" link, and a "Book a demo" link. Beneath them sits a wide rounded screenshot panel: an eleven-slide carousel of placeholder media boxes, each captioned with a short line describing what the slide would show (a room in use, a meeting, a canvas, video review, comments, a board, documents, live edits). A thin progress bar under the panel fills in step with the current slide — one eleventh of the track on the first slide. The carousel advances on its own and crossfades between slides; the exact auto-advance interval was not recorded, so use a calm generic interval and do not claim it as measured.

## §4 Client wordmark strip

A short line noting that client teams already review in Amberroom sits above a clipped strip of seven invented client wordmarks — for example Northlight Pictures, Harbor & Pine, Velvet Cola Co., Kestrel Motors, Marrow Studios, Alto Beverages, and Fieldnotes Media — each rendered as an unnamed-style placeholder panel in muted grey. The strip holds four copies of the seven wordmarks and drifts sideways continuously, translating by one quarter of its width per cycle so the loop is seamless; hovering pauses the drift.

## §5 Problem and solution

Two stacked text sections, each with an eyebrow label, a bold heading, and one paragraph. The problem section argues that assets are now made faster than ever while review has not caught up: comments scattered across five places, decisions vanishing after the call, sign-off taking forever, file versions multiplying. The solution section answers with one AI-native platform where people and an assistant work together to show, check, change, and approve work: rooms that persist, a canvas gathering clips, pictures, files, sound, and shared screens, and a format list naming video, image, document, and multi-screen sharing.

## §6 Testimonials

An eyebrow label in the spirit of "What client teams say" above three cards in a row. Each card holds a round placeholder avatar box, an invented quote of two or three sentences praising live review and persistent rooms, and an invented name with role and city — for example a creative chairman at a fictional agency, a partnerships director at a fictional production studio, and a programme manager at a fictional sports organisation. Cards are charcoal with hairline borders and rounded corners.

## §7 Room memory, live editing, and translation

Three feature sections, each a bold heading with one or two paragraphs and a placeholder media panel. Room memory: the room keeps learning the more it is used; unlike call software where context vanishes, every chat, decision, and remark stays, so returning a week later the assistant already knows the history, outcomes, and open items. Live editing: talk, and watch the canvas update — an invented exchange where a director asks for a busier background, the assistant proposes a warmer look, and one tap refreshes the picture for everyone. Translation: everyone understands each other live, with speech turned into speaker-grouped text and rendered at once in each person's own language; list eleven supported languages by name (English, Portuguese, Spanish, French, Chinese, Japanese, Korean, German, Bahasa Indonesia, Italian, and Arabic) as small pill tags.

## §8 Three steps and bringing work in

An intro line about the three jobs every creative team does, then three numbered steps (01, 02, 03), each with a heading and paragraph: presenting work at its best (full-quality clips for the whole group together, true colours, intact frames, several presenters at once); reviewing by voice while the assistant works (spoken notes filed as tidy remarks with context attached and a fix proposed; notes can be spoken, sketched over frames, or pinned to frames); and finishing with a decision in the room (choices made together on the spot, files refreshing live, sign-offs logged, rooms staying put). Below, a "bring your work" section: everything in one place, added by dropping files from your machine or fetching them from linked libraries, with five generic source panels — local files, a video review library, a cloud drive, a file-sharing service, and one marked as arriving later.

## §9 Use cases

A heading in the spirit of "Many ways to use one room" above nine cards in a three-by-three grid. Each card carries a category name — Creative Agencies, Podcast Teams, Roundtables, Language Tutors, Sports Coaching, Mental Coaching, Architects, Pitching, Event Organizers — a short invented heading, three brief bullet points, and an inert link to the full use-case page.

## §10 Pricing

A heading in the spirit of "Start free. Upgrade when you need more." above a pill-shaped billing toggle with two options, Monthly and Annual with a 25% saving noted. Two plan cards: Free at $0 (no payment card needed, a pair of rooms with the full editing and commenting set) and Pro at $19 per month billed annually ($228 a year, or $25 billed monthly; unlimited rooms and guests, generous storage, memory that never fades, connected apps, and terminal access for coding agents). Switching the toggle updates the Pro figure, which rises and fades in. Below the cards, a plan-features table with Free and Pro columns and rows covering cost, room count, edit tools, notes, storage, access, guests, call length, file limits, permissions, memory, summaries, credits, translation, extra credits, connected apps, and the terminal tool, using plausible figures in the same spirit (for example 2 rooms and 5GB on Free against unlimited rooms and 500GB on Pro).

## §11 FAQ and comparison table

A "common questions" heading above twelve question buttons, each expanding to reveal a short invented answer. Topics: what a room is; what can be done inside one; collaborator versus guest reviewer; what the free plan includes; whether clients must pay; free versus Pro room memory; how assets get in; compatibility with video review libraries; terminal access on the free plan; content security; white labelling; and how this compares with async tools and video calls. Below, a comparison table with columns for what the buyer needs, async tools, video calls, and Amberroom, and rows covering showing work as made, everyone presenting together, viewing one frame at once, drawing notes on the piece, the assistant catching notes and applying fixes live, decisions and files staying put, guests joining at no cost, importing from review libraries, live translation for worldwide teams, memory spanning sessions, and spoken notes tied to frames. Mark support with simple ticks and dashes.

## §12 Final call to action and footer

A closing section with a bold heading in the spirit of "Amberroom is here. The room is ready." and an amber "Start for free" button. The footer is full-width near-black with three link columns — Product (Use cases, CLI, MCP, Help, Pricing, Book a demo, Log in), Company (About, Contact, Community chat), Legal (Terms, Privacy) — a short tagline in the spirit of "Present better. Review smarter. Approve faster.", the contact email `hello@amberroom.example`, and a copyright line naming Amberroom and the current year. All footer links are inert.

## §8A Motion Table

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Client wordmark marquee | Continuous (auto) | Wordmark strip, four copies of seven marks | 30000ms desktop; 7000ms at phone width | 0ms | linear | Rendered in capture at both widths; translates 0 to −25% per cycle, infinite; hover pauses it |
| 2 | Price figure entrance | Billing toggle switch | Pro price figure | 320ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered in capture at both widths; from opacity 0 and a 0.3em rise to rest, fill both |
| 3 | Header surface transition | Scroll / state change | Fixed header background, shadow, backdrop filter | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered in capture at both widths |
| 4 | Primary button hover | Hover | Amber call-to-action buttons, background colour | 200ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered in capture on desktop hover |
| 5 | Link hover | Hover | Navigation and text links, text colour | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered repeatedly in capture on desktop hover |
| 6 | Content container entrance | Load / scroll into view | One wide content container | 700ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | A single rendered instance on desktop; do not generalise it to every section |
| 7 | Carousel slide crossfade | Slide change (auto-advance) | Carousel slide panels, opacity and transform | 650ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | Measured in the site's styles; not rendered during capture |
| 8 | Carousel progress fill | Slide change (auto-advance) | Progress bar fill, transform | 500ms | 0ms | ease-out | Measured in the site's styles; not rendered during capture |
| 9 | Billing toggle hover | Hover | Toggle option buttons, text colour | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured in the site's styles; not rendered during capture |
| 10 | FAQ expand / collapse | Click on a question button | FAQ answer containers, grid rows | 200ms | 0ms | ease-out | Measured in the site's styles; answers start collapsed |
| 11 | Carousel auto-advance interval | Automatic | Hero carousel | not recorded | not recorded | not recorded | Advancing was observed; the interval itself was not measured |
| 12 | Section fade / slide-in on scroll | Scroll | Page sections generally | not recorded | not recorded | not recorded | Observed impression only, apart from the single 700ms instance in row 6; keep sections visible by default |

## Responsive

Verified at two captured viewports only: desktop 1440×900 and phone 390×844. At desktop width the header shows full navigation, testimonial and use-case cards sit in rows and a three-column grid, and the wordmark marquee cycles in 30000ms. At phone width the navigation collapses behind a menu button, sections stack in a single column, cards go full width, tables scroll horizontally within their panels if needed, and the marquee cycles faster, in 7000ms. The hero heading wraps differently at narrow widths. Intermediate widths were not captured; use sensible fluid breakpoints between the two verified sizes without claiming they were measured. Touch targets stay at least 44px at phone width.

## What does not exist

- No cookie or consent banner, in any language.
- No form of any kind — no contact form, newsletter field, or sign-in form.
- No video, canvas, iframe, map, chat widget, pop-up, loader, or enter gate.
- No about page, use-case pages, blog, careers page, or working product room; this is one homepage.
- No real brand, client, person, integration, screenshot, photograph, or logo artwork anywhere.
- No external requests: no web fonts, no hotlinked images, no analytics.

## Build

Build a single self-contained HTML file with embedded CSS and a small vanilla script. Structure it as header, main with the sections in the order above, and footer, using semantic landmarks and exactly one `h1`. Set the wordmark as text. Build the carousel as eleven placeholder panels crossfading on a timer with a progress fill advancing one eleventh per slide, pausing under `prefers-reduced-motion` and on hover or focus. Build the wordmark strip as a clipped track holding four copies of the seven marks, translated −25% per cycle at the measured durations for desktop and phone widths, pausing on hover and under reduced motion. Wire the billing toggle to swap the Pro figure between $25 monthly and $19 annual with the measured 320ms rise-and-fade, and the FAQ buttons to expand and collapse answers over 200ms with correct expanded state. Placeholder media boxes are divs with flat palette fills, hairline borders, rounded corners, and centred captions naming what they stand in for. All links point to `#`; the only email shown is `hello@amberroom.example`. Apply the hover, header, and entrance timings from the Motion Table exactly, and leave everything marked "not recorded" static or obviously generic.

## Verify

Before finishing, check the build against this list:

- The page loads straight into the fixed translucent header and hero — no loader, banner, gate, or pop-up.
- The hero heading, supporting paragraph, and three actions are present, followed by the eleven-slide carousel with captions and a progress bar starting at one eleventh.
- The wordmark strip shows seven invented marks in four copies, drifts seamlessly, pauses on hover, and runs faster at phone width than at desktop width.
- Problem, solution, testimonials, room memory, live editing, translation with eleven language pills, three numbered steps, asset sources, and nine use-case cards all appear in order.
- Pricing shows the pill toggle, Free at $0, Pro at $19 annual / $25 monthly, the price figure rising in on toggle, and the plan-features table.
- Twelve FAQ questions expand and collapse; the comparison table has async-tool, video-call, and Amberroom columns.
- The final call to action and the three-column footer with tagline, `.example` email, and copyright line close the page.
- Only the seven measured hex values from §1 appear as brand colours; amber always carries near-black text.
- Type is a clean geometric-humanist sans by character; no proprietary font is named or loaded.
- Every image area is a captioned placeholder box or set type; there are no external requests of any kind.
- No real brand, client, platform, or person names appear anywhere; the fictional product is Amberroom throughout.
- Motion matches the Motion Table; nothing marked "not recorded" is given a fabricated millisecond value, and reduced motion stills the marquee, carousel, and price entrance.
- At desktop width rows and grids hold; at phone width everything stacks, navigation sits behind a menu button, and touch targets are at least 44px.
- There is no cookie banner, form, video, canvas, iframe, or second page anywhere in the build.
