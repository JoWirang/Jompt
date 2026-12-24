---
title: OctalForge Compute — Enterprise Intelligence, Accelerated
sourceUrl: https://www.8bit.ai
siteType: Landing Page
author: tole
tags: dark, webgl, enterprise, scroll-story, minimal
---

# OctalForge Compute — Enterprise Intelligence, Accelerated

## Role

You are a senior creative developer building a single-page, scroll-driven marketing experience for a fictional accelerated-computing company. You are comfortable with a fixed full-viewport canvas stage, chapter-based storytelling driven by scroll progress rather than normal document flow, staggered text reveals, a slide-in menu panel, and restrained dark UI chrome floating above an immersive background scene. You treat motion timing as a specification, not decoration: every duration and easing in this document is measured, and anything not measured is explicitly marked as not recorded rather than invented.

## Goal

Build a fictional landing page for "OctalForge", a company that sells on-demand accelerated compute clusters, a multi-agent operations platform called "LumenMesh", and bespoke enterprise AI services. The page is not a conventional scrolling document. It is a fixed, full-screen stage: a dark animated background scene fills the viewport, a slim fixed header and footer frame it, and four narrative chapters cross-fade and slide through the centre as the visitor scrolls. Each chapter has the same anatomy — a small overline, a very large two-line headline, then an explanatory panel with a title, a paragraph, a horizontal row of feature cards, and a single call-to-action link. The overall feeling is cinematic, sparse, and confident: near-black background, white type, one muted blue-grey accent, enormous condensed headlines, and almost no visible boxes or borders. The visitor should feel they are moving through a machine hall at night, chapter by chapter, rather than reading a brochure.

All brand names, product names, people, statistics, and copy in this specification are fictional placeholders written for the replica. Replace nothing with real-world brands, real product names, real chip model numbers, or real company claims. Contact details must use `.example` addresses only, for example `hello@octalforge.example`.

## Rules

1. One page only. No routing, no extra pages, no blog, no pricing table, no testimonial wall, no logo strip, no FAQ accordion, and no newsletter form beyond the menu's simple email field described below.
2. The stage is fixed and full-viewport. The body does not scroll like a normal document; scroll input advances chapter progress. On the home view, touch scrolling is captured for the same purpose.
3. Never replicate any cookie, consent, privacy, or tracking banner, bar, dialog, or notice of any kind, in any language. If a privacy link is needed, it is a plain footer/menu text link only.
4. Media is represented by clearly labelled placeholder boxes and CSS/canvas-generated atmosphere. Do not hotlink photographs, videos, icons, fonts, or 3D assets from anywhere. A labelled placeholder such as `[ Placeholder: rotating compute-core scene ]` is correct.
5. Colour is restricted to the measured palette in §1. Do not introduce additional hues, gradients with new colours, or decorative accent colours. Transparency of palette colours is allowed.
6. Typography is described by character, not by proprietary font name. Use a condensed grotesque for display headlines and a neutral neo-grotesque for body text, both from system or freely licensed stacks.
7. Motion must follow §8A exactly. Do not invent durations, delays, or easings for effects marked "not recorded"; implement those as simple, tasteful equivalents and keep the honest label in code comments if you wish.
8. The header, footer, scroll hint, and audio toggle stay fixed above the scene at all times. Chapter content must never slide underneath them in a way that makes text unreadable.
9. Every interactive element needs a visible keyboard focus state and an accessible name. The menu button, audio toggle, and chapter call-to-action links must be real buttons/links, not clickable divs.
10. Respect `prefers-reduced-motion`: chapter changes become instant cross-fades, the rotating loader ring stops, and the background scene renders a single static frame.
11. Text must remain legible over the background scene at every chapter: keep the scene dark, add a subtle dark scrim behind text panels if needed, and never place body copy over bright scene elements.
12. Do not add analytics, chat widgets, popups, exit-intent modals, sticky discount bars, or social-share buttons. None of these exist in the reference experience.

# Replica Specification

The page consists of, in stacking order: (a) a full-viewport animated background scene, (b) the chapter content layer, (c) fixed header chrome, (d) fixed footer chrome, (e) a slide-in menu panel, and (f) a brief loading overlay that fades away once the scene is ready. There is no conventional hero-plus-sections document flow; the four chapters below are states of the same stage, advanced by scroll progress, with the first chapter visible on load after the loader fades.

## §1 Palette and type

Measured palette — use only these seven values, plus transparency variations of them:

| Role | Value | Usage |
| --- | --- | --- |
| Stage black | `#000` | Page background, menu panel background, loader background |
| Primary white | `#fff` | Headlines, body text on dark, hairlines, icon fills, light surfaces |
| Muted steel accent | `#8faab2` | Overlines, secondary labels, hover states, small accent text |
| Pale mist | `#cfe0e5` | Light accent text, subtle highlights on dark |
| Charcoal panel | `#1d1d1d` | Raised dark surfaces, card backgrounds at low opacity |
| Deep slate | `#455d64` | Gradient stops, scene fog colour, muted fills |
| Near-black ink | `#111111` | Text on the rare light surface, deep shadow tone |

The design is overwhelmingly black and white; the steel accent appears only in small type and hover states, never as a large fill. Hairlines are white at roughly 30% opacity. Cards are transparent or charcoal at low opacity with a hairline outline, never solid bright blocks.

Type character:

- Display: a condensed grotesque, uppercase or title case, tight line-height around 0.95–1.05, slight negative tracking, used at very large sizes for chapter headlines (fluid, roughly 3.9rem on small screens scaling past 6rem and 7.6rem on large screens). Headlines break into two lines deliberately; honour the line breaks given per chapter.
- Body: a neutral neo-grotesque, regular weight, base size 1.6rem with the root font size scaled so 1rem equals 10px at desktop, line-height around 1.5, white at full or 80% opacity for paragraphs.
- Labels and overlines: the same neo-grotesque or the condensed face in uppercase, small (around 1.28rem), letter-spaced, in the steel accent.
- Small print: around 1.024rem–1.28rem, muted white.
- Numerals in labels may use tabular figures where available.

Layout constants measured from the reference: page margin grows from 2rem on small screens to 4rem, then 6rem, then 10rem at the widest breakpoint; gutter is 1rem rising to 3rem; fixed header height is 6.1rem. Breakpoints to honour: 640px, 768px, 1024px, 1280px, and 1800px. Content is inset by the page margin on both sides; nothing except the background scene and menu panel touches the viewport edge.

## §2 Loading overlay

On first load, a full-viewport black overlay covers the stage, centred with a large thin rotating ring (about 23rem square) and a small spinning glyph. It communicates "the scene is compiling" without any percentage counter or progress bar copy. When the scene is ready, the overlay fades out and is removed from the accessibility tree; it never reappears during chapter changes. Keep it brief and non-blocking for keyboard users: focus is never trapped inside it, and with reduced motion it is simply absent. Do not put marketing copy, a logo animation sequence, or a "click to enter" gate on this overlay — there is no entry gate; scrolling begins as soon as the overlay clears. The measured fade for this overlay is listed in §8A, but treat the ring/spinner itself as a loading artifact, not as brand motion to be celebrated.

## §3 Fixed header

A fixed header, 6.1rem tall, spans the top of the viewport with the page margin as horizontal padding. On the left, a compact wordmark: a small geometric glyph (a square-ish mark drawn with inline SVG shapes, placeholder-drawn, not a copied logo) followed by the word "OctalForge" in the condensed face. On the right, a single "Menu" button in small uppercase type with two short horizontal strokes beside the label; the strokes animate into an offset arrangement when the menu opens (see §8A). There is no inline navigation row, no search icon, no language switcher, and no call-to-action button in the header. The header background is transparent; the scene shows through. Header elements fade or slide in once after load and then stay put for the entire experience, including while the menu is open, where the same button becomes the close control.

## §4 Fixed footer and scroll hint

A fixed footer bar sits at the bottom, inset by the page margin. On the left, a small copyright line: "© 2026 OctalForge Systems. All rights reserved." In the centre or left-of-centre, a "Scroll down to continue" hint paired with a thin vertical line about 0.1rem wide whose filled segment grows and shrinks in a looping motion (measured in §8A), signalling that scrolling advances the story. On the right, four small social icon links (professional network, short-form social, photo social, video channel) drawn as simple inline SVG glyphs with screen-reader labels, plus a plain "Privacy Policy" text link. Social links point to `https://social.example/octalforge` style placeholder addresses, never to real profiles. An audio toggle button with a small waveform/polyline glyph sits near the footer or header edge, labelled for assistive technology as "Toggle ambient sound"; it starts muted, and toggling it animates the waveform amplitude (measured in §8A). No actual audio file is required; if you wire sound, use a generated tone or silence-safe placeholder and never autoplay.

Footer links use the measured hover behaviour: opacity drops to about 50% on hover-capable devices with the standard 300ms transition from §8A. The footer must not overlap chapter card rows; reserve bottom padding in the chapter layer equal to the footer height plus gutter.

## §5 Chapter one — Accelerating enterprise intelligence

Anatomy shared by all chapters: first an intro state (overline plus huge headline over the scene), then, as scroll progress continues, an explanatory state (panel title, paragraph, card row, call-to-action). Implement each chapter as these two beats cross-fading/sliding within the stage, or as a single composition where the headline shrinks upward and the panel rises; either is acceptable provided the sequence and copy hierarchy are preserved and timings follow §8A.

Chapter one intro: overline "Accelerating", headline on two lines: "Enterprise" / "Superintelligence". The background scene here is at its most open: a dark field with a slowly rotating wireframe core or particle lattice, labelled in code as a placeholder scene. A faint steel-tinted glow may sit behind the headline, using only palette colours at low opacity.

Chapter one panel: title "On-demand accelerated compute and end-to-end AI solutions". Paragraph, fictional: "OctalForge exists to make next-generation AI and accelerated compute reachable for every organisation. Move beyond legacy silos and operational drag, and give your teams a robust end-to-end AI stack engineered for the autonomous decade." Then a row of four feature cards, each with a small line-icon placeholder box, a title, and two to three lines of copy:

1. "Sovereign compute infrastructure" — "Launch rack-scale accelerator clusters in minutes, with high-speed fabric networking, petabyte-scale distributed storage, and a 99.95% uptime commitment. From a single node to an exaflop-class hall."
2. "LumenMesh — enterprise AI that ships" — "A unified framework for multi-agent orchestration, enterprise search, and production deployment. Any model, any cloud. Prototype to production in weeks, not quarters."
3. "AI-as-a-service for enterprise" — "Consulting and delivery for organisations that need more than a platform: strategy, data architecture, production rollout, and ongoing optimisation, handled end to end."
4. "White-glove AI operations" — "Fully managed pipelines from compute provisioning to model monitoring. Dedicated solution architects, round-the-clock support, and zero DevOps overhead for your team."

Call to action: a text link with a small arrow glyph, "View services", pointing to `#chapter-two` or a placeholder `https://octalforge.example/services`. Cards sit in a horizontal row on desktop (each roughly one quarter of the content width), with hairline dividers, generous internal padding, and icon placeholders about 1.6rem. Card titles use the condensed face at about 2rem; card copy is small body text at muted white.

## §6 Chapter two — Accelerated computing cloud

Intro: overline "Accelerated", headline "Computing" / "Cloud". The scene shifts character here: denser, more architectural — imagine rows of dark server monoliths or a chip-grid plane receding into fog, still only palette colours, still a labelled placeholder scene. The transition of the scene between chapters is a slow morph or cross-fade driven by scroll progress; its exact duration is not recorded (see §8A), so tie it to scroll position rather than a clock.

Panel: title "Supercomputing foundations for superintelligent enterprise transformation." Paragraph, fictional: "Launch large, high-performance accelerator clusters with a single action. A multi-agent operations layer keeps the cloud healthy at scale, while the underlying stack runs in highly efficient, top-tier data halls." Five feature cards this time (the row scrolls horizontally or wraps to a 3-plus-2 arrangement on narrower widths; card width follows the measured slide sizing: about one-and-a-half cards visible on small screens, three on medium, four on large):

1. "Rack-scale accelerator clusters" — "Frontier-class accelerators in full-rack pods, bare metal or managed. Provision a 64-accelerator training cluster in under five minutes and scale to exaflop-class supercomputing."
2. "High-speed fabric and petabyte storage" — "Low-latency interconnect fabrics with multi-rack topology and no network bottlenecks, paired with distributed storage engineered for AI workloads."
3. "Cluster orchestration" — "Accelerator-aware scheduling with auto-scaling nodes, time-slicing for shared workloads, and native integration with common ML pipeline tools."
4. "End-to-end MLOps pipelines" — "Train, evaluate, deploy, monitor, and catalogue models in one pipeline, with distributed training at petabyte scale and CI/CD for ML built in."
5. "Infrastructure and 24/7 support" — "Dedicated architects, SLA-backed support, and zero-disruption migration across multi-region top-tier facilities with automated failover."

Call to action: "View services", same styling as chapter one. A thin progress indicator may show chapter position (for example four small ticks with the current one filled); if included, keep it in the footer area and in palette colours only.

## §7 Chapter three — Presenting the platform

Intro: overline "Presenting", headline "LumenMesh" on one line, set as large as the two-line headlines. The scene becomes more network-like: nodes and connecting lines, a constellation suggesting agents exchanging messages, steel accent used sparingly for node highlights.

Panel: title "Multi-agent AI operations platform for the superintelligent enterprise." Paragraph, fictional: "LumenMesh gives critical operations a single conversational source of truth: automation, process governance, and enterprise data administration through one self-adapting integration layer." Five feature cards:

1. "Any model, one unified interface" — "Route leading language models through a single API. Auto-detect complexity, optimise token spend, and switch providers without touching your codebase."
2. "Agentic retrieval that works" — "Unified enterprise search with native connectors for document stores and data warehouses, interactive citations down to the exact page, and permission mirroring built in."
3. "Procedure-driven multi-agent workflows" — "Build complex workflows on a visual canvas or in code. Sequential and parallel agent chains with task decomposition, structured and auditable by design."
4. "Enterprise voice automation" — "Voice agents in more than fifty languages with long-context reasoning, speech engines, real-time transcription, and seamless handoff to human agents."
5. "Full observability into every decision" — "Visualise complete reasoning chains from intent to execution, with explainability, real-time audit trails, and automated bias and fairness monitoring."

Call to action: "Explore LumenMesh", placeholder link. Card icon placeholders alternate between two simple glyphs (a chip-like square and a lock-like outline) drawn as inline SVG; do not copy any real icon set.

## §8 Chapter four — Bespoke solutions, and closing state

Intro: overline "AI-as-a-service", headline on two lines: "Bespoke solutions" / "for enterprise." The scene opens into a tunnel or corridor of light-edged frames receding to a vanishing point, suggesting a path forward; again a labelled placeholder scene in palette colours.

Panel: title "Architect your superintelligent enterprise with personalised solutions." Paragraph, fictional: "We adapt to your business to design domain-specific solutions and long-term AI strategies: define tailored goals, craft risk-proof action plans, develop and manage pipelines, and stay hands-on at every step." Four feature cards:

1. "Custom enterprise AI solutions" — "Purpose-built systems designed for your domain, compliance requirements, and data architecture, deployed on sovereign infrastructure."
2. "Professional AI consulting" — "Strategy, architecture, and implementation from proof of concept to enterprise-scale rollout, engineered around your existing estate."
3. "Data engineering and lakehouse architecture" — "The petabyte-scale data foundation for enterprise AI: ingestion pipelines, lakehouse design, and governance-ready infrastructure."
4. "End-to-end generative AI implementation" — "Precision-engineered modular pipelines from data curation and multi-agent orchestration to production deployment and performance monitoring."

After the fourth panel, scrolling reaches a closing state: the scene settles, the headline "Accelerating enterprise superintelligence" returns at moderate size, and two quiet links appear — "Contacts" and "Discover more" — above the fixed footer. There is no giant footer sitemap, no address block, and no map. A newsletter invitation lives inside the menu (see §9), not as a page section.

## §9 Slide-in menu

Clicking "Menu" opens a full-height panel from the right edge. On desktop it is a wide column (maximum width about 46rem plus twice the page margin); on mobile it covers the full width below the header. Background is stage black. Inside, from top: primary links in large condensed type — "LumenMesh", "Accelerated Cloud Platform", "Data Studio" — each row separated by a hairline that scales in from the left; then secondary links — "Newsletter", "Contacts"; then a newsletter block with a heading "Join our newsletter", one line of muted copy, an email input with placeholder "Enter your email", and a submit button labelled "Start for free". The form is decorative in the replica: submitting shows a polite inline confirmation and sends nothing anywhere; the email field uses `type="email"` and any example address shown must be on `.example`. At the panel bottom, small links: "Privacy Policy" and the four social glyphs. Menu items stagger in with the measured delays in §8A; closing reverses the panel slide. The page behind the menu dims slightly or is simply covered; focus moves into the panel on open, is trapped while open, returns to the Menu button on close, and Escape closes it.

## §8A Motion Table

Evidence hierarchy used here: rendered capture first, then measured stylesheet values, then script literals. Rows marked "not recorded" were not observed with a trustworthy duration and must not be given invented millisecond values. Honest capture note: in the desktop viewport only the loading overlay's rotating elements were observed before they were cancelled, and the page reported a height equal to the viewport because the experience is scroll-locked; the menu and card-row transitions below were rendered and measured in the mobile viewport, and the chapter text reveals come from measured script literals. Chapter-to-chapter scene morphs are scroll-progress driven and have no fixed duration.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Page load | Loading overlay | Fades out (opacity) once ready | 1000ms | cubic-bezier(0.645, 0.045, 0.355, 1) | Rendered capture, mobile |
| Page load | Loader ring / spinner glyph | Continuous rotation (loading artifact, excluded from brand motion) | 1000ms / 2000ms loop | linear | Rendered capture, both viewports |
| Menu open | Menu panel | Slides in from right (transform) | 500ms | cubic-bezier(0.645, 0.045, 0.355, 1) | Rendered capture, mobile |
| Menu open | Menu button strokes | Scale/translate into offset arrangement, second stroke delayed | 300ms, delay 0ms and 75ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Rendered capture, mobile |
| Menu open | Menu links, labels, icons, hairlines | Translate into place with staggered delays | 500ms, delays 300ms–540ms in roughly 30–50ms steps | cubic-bezier(0.215, 0.61, 0.355, 1) | Rendered capture, mobile |
| Chapter / card row settle | Card-row containers | Transform transition as rows settle into place | 500ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Rendered capture, mobile |
| Chapter panel reveal | Panel headline and copy blocks | Rise 20px and fade in (autoAlpha), staggered | 800ms, stagger 40ms | power3.out equivalent | Script literal |
| Chapter panel reveal | Feature cards | Rise 20px and fade in, staggered | 1000ms, stagger 40ms | power3.out equivalent | Script literal |
| Chapter intro reveal (desktop pattern) | Intro panel | Slides up from below viewport (yPercent 100 to 0) | 1200ms | power3.inOut equivalent | Script literal |
| Chapter intro reveal (desktop pattern) | Intro rule line | Scales vertically from 0 to 1, delayed | 1000ms, delay 640ms | power3.inOut equivalent | Script literal |
| Idle | Scroll-hint vertical line | Filled segment grows then shrinks, looping | 1500ms loop | power2.inOut equivalent | Script literal |
| Audio toggle | Waveform glyph amplitude | Amplitude value tweens between muted and active states | 800ms | power2.out equivalent | Script literal |
| Hover (fine pointers) | Footer and social links | Opacity to about 50% | 300ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Measured stylesheet |
| Hover (fine pointers) | Text links generally | Colour transition | 150ms–300ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Measured stylesheet |
| Scroll | Background scene morph between chapters | Cross-fade / morph tied to scroll progress | not recorded | not recorded | Scroll-driven, no fixed duration observed |
| Scroll | Headline parallax within chapter | Slight vertical drift against scene | not recorded | not recorded | Not observed with measurable values |
| Menu close | Menu panel and items | Reverse of open sequence | not recorded | not recorded | Close pass not captured |

General motion character: long, soft, confident easing — the two cubic-bezier curves above account for nearly every transition. Nothing bounces, nothing overshoots, nothing spins except the loader. Staggers are small (40ms) and delays are used to sequence panel, copy, then cards.

## Responsive

Breakpoints at 640px, 768px, 1024px, 1280px, and 1800px. Page margin steps 2rem → 4rem → 6rem → 10rem; gutter steps 1rem → 3rem at the medium breakpoint; header height stays 6.1rem. Headline size is fluid between roughly 3.9rem and 7.6rem. Card rows show about one-and-a-half cards on small screens (inviting horizontal swipe), three on medium, and four on large; five-card chapters therefore scroll or wrap rather than shrink text. On mobile the menu panel is full-width below the header, the footer compresses to copyright plus social glyphs (the scroll hint may move above the footer), and chapter panels become vertically scrollable within the stage if copy exceeds the viewport, while chapter advancement still responds to scroll intent at the panel edges. Hover effects apply only on hover-capable, fine-pointer devices; touch devices get active states instead. Honest limitation: desktop chapter behaviour beyond the loader was not directly rendered in capture because the scroll-locked stage reported viewport height only, so desktop chapter sequencing above follows the measured script pattern and the mobile-rendered transitions; verify visually at 1440×900 and 390×844 and adjust panel spacing, not timings, if copy crowds the footer.

## What does not exist

- No cookie, consent, privacy-preference, or tracking banner, dialog, or bar — in any language, at any point.
- No conventional scrolling document, article body, or multi-section page below a hero.
- No pricing plans, comparison tables, calculators, or checkout.
- No testimonials, client logos, case-study cards, statistics band, or awards row.
- No blog, news list, resource centre, or search function.
- No contact form on the page itself; contact is a menu link and a closing-state link only.
- No chat widget, popup, modal offer, exit-intent layer, or sticky announcement bar.
- No inline header navigation, mega-menu, breadcrumbs, or language switcher.
- No autoplay audio, video background with sound, or "click to enter" gate.
- No light mode; the experience is dark at every viewport and colour-scheme preference.
- No real brand names, real product or chip model names, real people, or real social profiles — everything is fictional with `.example` addresses.

## Build

Build as a single self-contained page. Structure: a fixed canvas or CSS-animated scene layer (labelled placeholder scenes per chapter, cross-faded by scroll progress), a chapter layer containing four chapter compositions (intro beat plus panel beat each), fixed header, fixed footer with scroll hint and audio toggle, slide-in menu panel, and loading overlay. Drive chapter progress from wheel, touch, and keyboard (arrow keys and Page Down/Up) input with a smoothed progress value; map progress ranges to chapters and beats. Implement text reveals with the §8A durations, staggers, and easing equivalents; implement menu, hover, and loader transitions with the exact measured cubic-bezier curves. Use semantic landmarks: header, main with one section per chapter and labelled headings, nav inside the menu panel, footer. Icon glyphs are small inline SVGs you draw yourself. The scene may be a lightweight canvas particle/wireframe animation in palette colours; it must pause when the tab is hidden and render one static frame under reduced motion. No external assets, fonts, or libraries are required; if you use an animation library, configure it to the measured values rather than its defaults.

Suggested fictional copy is given in full above; you may tighten paragraph lengths for fit but must keep every chapter's overline, headline, panel title, card titles, and call-to-action labels recognisable and in order. Placeholder labels for scene and icon boxes should be present in code comments or visually subtle captions, not as visible lorem-ipsum blocks.

## Verify

1. Load at 1440×900 and 390×844: loader appears briefly, fades over 1000ms, and never returns; no consent or cookie UI appears at any point.
2. Scroll through all four chapters and the closing state: each overline, two-line headline, panel title, paragraph, card row (4, 5, 5, 4 cards), and call to action appear in order; header and footer remain fixed and legible throughout.
3. Open and close the menu by mouse, touch, and keyboard: panel slides in 500ms, items stagger with 300ms–540ms delays, button strokes animate over 300ms with a 75ms offset, Escape closes, and focus returns to the Menu button.
4. Check timings against §8A with browser animation inspection: menu and hover transitions use the two measured cubic-bezier curves; panel reveals rise 20px over 800ms–1000ms with 40ms stagger; the scroll-hint line loops at 1500ms.
5. Confirm the palette contains only the seven measured values (plus transparency), headlines use a condensed grotesque, and no proprietary font names, real brands, real product names, or non-`.example` addresses appear anywhere.
6. Enable reduced motion: loader ring stops, chapter changes cross-fade instantly, scene is static, and all content remains reachable by keyboard alone.
7. Resize through 640px, 768px, 1024px, 1280px, and 1800px: margins step as specified, card rows show roughly 1.5 / 3 / 4 cards, and no text overlaps the fixed footer.
8. Toggle the audio button: its accessible name and pressed state update, the waveform amplitude animates over 800ms, and no sound autoplays on load.
