---
title: FaceForward
sourceUrl: https://anam.ai/
siteType: SaaS
author: tole
tags: ai-avatar, video-agent, api, landing-page, developer-tools
---

# FaceForward

## Role
You are a senior front-end engineer building a single-page marketing site for a fictional real-time interactive avatar platform. Build it as a polished, responsive landing page with fictional copy throughout; do not use real company names, real people, real customer names, or real product model names anywhere in the visible page.

## Goal
Recreate the structure and feel of a modern developer-facing avatar platform homepage: a confident hero with a live-feeling avatar carousel, proof numbers, benchmark comparisons, feature grids, customer-story cards, a developer code section, enterprise reassurance, and a strong closing call to action above a dense footer.

## Rules
- All brand, people, companies, metrics framing, and testimonials are fictional placeholders written for this replica.
- Media are labelled placeholder boxes with descriptive alt-style captions; do not hotlink external imagery or video.
- Links and emails use .example addresses only, for example hello@faceforward.example and https://faceforward.example/docs.
- Do not build a cookie or consent banner.
- Respect prefers-reduced-motion by disabling non-essential animation.
- Keep the page accessible: visible focus states, semantic headings in order, labelled carousel controls, and sufficient contrast.

# Replica Specification

## §1 Palette and type
Measured palette, seven colours maximum: paper white #fff, ink black #000, signal orange #ff6200, soft panel grey #f5f5f5, near-white wash #fafafa, muted body grey #525252, and hairline grey #e5e5e5. Orange is an accent only — small markers, active states, and highlights — never a large background wash. The dominant impression is white and very light grey panels with black type, separated by hairlines, with occasional inverted black panels for contrast.
Type character: a clean neutral grotesque sans for headings and body, tight tracking on large headings, regular weight body at about 15px, small labels around 12–13px, section headings roughly 32–40px, and a hero heading scaling toward 64–96px on wide screens. A monospace companion face is used for code, metric labels, terminal-style readouts, and small technical captions. Headings often pair a solid black lead phrase with a muted grey continuation phrase on the same line or the next line. Buttons are pill-shaped; cards use generous radii around 24–32px, smaller controls around 6–12px, and fully round chips at 50px radius.

## Header and navigation
A slim top bar holds a simple wordmark on the left, centre navigation groups labelled Developers, Pricing, and Resources with dropdown affordances, and Sign in plus a black pill Start building button on the right. Dropdown panels, when opened, list fictional items such as Documentation, Integrations, Tools, Changelog, Blog, Customer stories, Benchmark, and Glossary in a clean white card with hairline border. A skip-to-content link is present for keyboard users. On narrow screens the centre navigation collapses behind a menu button.

## Hero
The hero opens with a small announcement pill about a fictional expressive model release, then a large two-part heading: a short lead line followed by a muted continuation, conveying creating interactive avatars for a business. Two calls to action sit below: a black pill Sign up and a light pill Get a demo. The centrepiece is a wide rounded avatar stage: a labelled placeholder box for a photorealistic talking-head video, flanked by Previous avatar and Next avatar round controls. Beneath the stage, a row of persona chips cycles fictional roles such as skills training, customer support, sales, language tutor, and medical services, each paired with a fictional first name. A quiet trust line notes thousands of fictional builders. A talk-with panel invites the visitor to start a sample conversation, with a short fictional greeting in a speech-card layout.

## Why face-to-face
A two-column section argues that conversation is moving from text and voice to video. Left: heading and short paragraphs. Right: a stat card highlighting a fictional engagement uplift percentage in large type, with supporting copy and a chat call to action. Keep the numbers clearly illustrative in tone, presented as marketing proof rather than documentation.

## Avatar models
Heading pattern: a bold lead phrase, then a muted continuation about models bringing agents to life, plus a Start building link. Three feature cards follow: human realism, expression control, and image-to-avatar. Each card has a labelled media placeholder, a title, and two sentences. One card includes a playful terminal-style readout in monospace — fictional model name, frequency, memory, processor usage, process count, and expression state — with small face, eyes, and mouth labels, giving a lab-instrument feel against the clean marketing surface.

## Benchmark and speed
A benchmark section presents a fictional quality comparison: an overall-experience headline percentage, category rows for lip sync, visual quality, naturalness, responsiveness, and interruptibility, and horizontal bars comparing the fictional platform against three fictional competitors, with a footnote explaining share of ratings above neutral. Two speed panels follow: fastest replies and fastest connection, each with a large median latency figure in seconds, a smaller comparison figure, and a short explanation of what was measured. Bars and numbers should feel precise and instrument-like, set in monospace where appropriate.

## Expression, languages, latency
A three-card row covers expressive facial movement, support for many languages with native voices, and low latency with connection-time figures. Cards are light grey on white, generously padded, with small orange markers. Copy stays short and benefit-led.

## Integration and agentic actions
A section invites integrating an agent today via a widget or an API, with two option cards: no-code platform and API integration. Below, a darker or denser panel describes agentic video agents that take action in real time, with three sub-features: tool calling with external tools, knowledge-base retrieval, and runtime configurability. A labelled placeholder shows an agent panel with action rows.

## Any character, any style
A gallery section with heading split across two lines, the second muted. Style tabs or chips read 3D avatar, photorealistic, anime, and comic book. A grid of labelled portrait placeholder boxes shows varied fictional characters. Supporting rows note picking from a library or uploading an image, and choosing from many voices or uploading a voice, the latter possibly rendered as spaced-out display type for visual texture.

## Customer stories
A horizontally scrollable or grid set of fictional industry story cards: language learning, sales enablement, user retention, corporate training, and inbound demand. Each card has an industry label, a one-line outcome headline, a short fictional quote or summary, and one or two bold metric figures such as a percentage lift or a multiple. Cards repeat in a marquee-like arrangement only if motion is recorded below; otherwise present a clean scrollable row with visible controls. A closing strip asks about a unique use case and offers Get started.

## Developer section
Heading for developers who want custom experiences, with a Read docs link. Language tabs for JavaScript and Python plus framework integration options appear as chips. A dark code panel shows a short fictional client-creation snippet with line numbers, comments about microphone input and voice detection, and syntax colouring kept restrained. Four resource cards follow: video-agent quickstart, starter projects, and two framework integrations, each with a simple line icon, title, and Get started link.

## Enterprise scale
A section on building for enterprise scale lists concurrency that scales, multi-region servers, uptime, model versioning, intelligent model routing, and compliance badges described generically. Layout is a two- or three-column grid of compact cells with hairline dividers, plus an Experience the platform link. Keep compliance wording fictional and generic.

## Closing call to action and footer
A large closing heading about building the future of customer experience today, with a single Get started pill. The footer is dense and organised in columns: Product, Company, Resources, Legal, and Contact, with fictional links, social placeholders, a copyright line for the fictional brand, and small compliance notes. Contact email uses a .example address.

## §8A Motion Table
Re-capture R19, 23 Dec 2026 (desktop 1440×900, mobile 390×844, scroll + hover + non-anchor click passes): desktop 566 raw CDP events / 394 started / 387 genuine; mobile 275 raw / 173 started / 168 genuine. Genuine excludes cancellations, zero-duration no-ops (desktop one 0.03ms colour event, mobile one 0ms background-colour event), and progress/fill artefacts (desktop 6, mobile 4); no loader, spinner, skeleton, or consent artefacts were present. Gate targets were empty on both viewports and no cookie or consent control was clicked — desktop click targets were only the Developers and Resources nav buttons and Previous/Next avatar; mobile click targets were only the menu toggle, Previous/Next avatar, and one round glass button. Fractional durations in the raw capture (for example 16.3ms, 72.5ms, 137.1ms, 239.2ms, 899.99ms) are interrupted-transition remnants, not nominal values, and are not listed below.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Click / tap | Menu and dropdown panels | Fade and slight rise in | 160ms | ease-out |
| Hover | Navigation items | Colour change | 160ms | ease |
| Hover / state | Sign-in, header, and talk-button surfaces | Background-colour change | 200ms | ease; ease-in-out on the mobile talk button |
| Hover / state | Tabs | Colour change | 300ms | cubic-bezier(.22,1,.36,1), one tab family cubic-bezier(.12,.23,.5,1) |
| Load | Character-by-character headline text | Characters fade/rise in, 20ms stagger steps from 50ms | 400ms | cubic-bezier(.22,1,.36,1) |
| Carousel | Avatar card change | Card reveal, delays 250/450/650/850ms | 500ms | cubic-bezier(.22,1,.36,1) |
| Carousel | Avatar slot | Transform shift | 900ms | cubic-bezier(.22,1,.36,1) |
| Carousel | Persona roulette text | Enter fade/rise, with matching transform and opacity transitions | 150ms | ease-out |
| Carousel | Logo swap | Enter and exit fades | 500ms | ease |
| Carousel / state | Avatar poster and label | Opacity change | 400ms poster, 300ms label | ease |
| Reveal | Screenshot or stage panel | Fade/slide in | 400ms | ease-out |
| Scroll reveal | Cards | Card entrance | 400ms | cubic-bezier(.25,.46,.45,.94) |
| Scroll reveal | Labels | Label entrance | 200ms | cubic-bezier(.25,.46,.45,.94) |
| Scroll reveal | Fields, icons, and text | Fade in | 200ms | ease-out |
| Reveal | Lines and drawn strokes | Line draw-in | 200ms | linear |
| State / reveal | Card surface and its content | Card opacity 600ms; content transform and opacity 500ms | 500–600ms | ease for card opacity; cubic-bezier(0,.63,.31,1) for content |
| Hover / state | Ring element | Transform shift | 550ms | cubic-bezier(.22,1,.36,1) |
| Layout (mobile) | Tiles, image cards, wave, gaps, positioned elements | Background-colour, left/right/top/bottom/height, column-gap and row-gap change | 400ms | cubic-bezier(.22,1,.36,1) |
| Progress | Benchmark or timer progress bar | Fill across (measured, but excluded from the genuine counts above) | 4000ms and 5000ms | linear |
| Dock / floating panel | Bottom dock entrance | Rise in — measured CSS value from the earlier stylesheet pass, not isolated in this capture | 400ms | cubic-bezier(.2,.8,.2,1) |
| Ambient loops, marquee speed, avatar video motion | Persona row, portrait media | not recorded | not recorded | not recorded |

Durations above are CDP-rendered values from the R19 re-capture unless a row says otherwise. Anything not measured is marked not recorded; do not invent millisecond values for marquee or video behaviour.

## Responsive
Breakpoints measured in the stylesheet cluster around 810px as the main mobile threshold, with further steps near 1000px, 1100px, and 1200px, plus small-screen adjustments near 380px and 480px. Below roughly 810px: centre navigation collapses, multi-column grids stack to one column, the avatar stage keeps its aspect ratio with controls overlaid, persona chips wrap or scroll horizontally, benchmark bars remain full width, code panels scroll horizontally rather than wrapping, and footer columns wrap to two then one column. Hover-only effects are gated behind hover-capable, fine-pointer media queries. Responsive behaviour beyond these measured breakpoints and the stacked layout described here is not verified in detail; treat intermediate widths sensibly rather than pixel-matching.

## What does not exist
No pricing table on this page, no blog article body, no documentation content, no real sign-in form, no working avatar session, no checkout, and no cookie or consent banner. Dropdowns and tabs are presentational. The code snippet does not run. Customer metrics are fictional marketing copy, not a data product.

## Build
Build a single static page with semantic sections in the order above, placeholder media boxes with labels, pill buttons, hairline-divided grids, one dark code panel, and the motion table implemented with CSS transitions and keyframes at the stated durations. Use system sans and monospace stacks matching the character described; do not embed proprietary fonts. Keep all copy fictional and all links on .example addresses.

## Verify
Check: heading order is logical; carousel controls are labelled and keyboard reachable; no real brand, person, or customer names appear; only the seven palette colours are used; motion matches the table and stops under prefers-reduced-motion; layout stacks cleanly at about 390px wide and spreads at about 1440px wide; no consent banner exists; every link and email uses .example.
