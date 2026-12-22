---
title: Auditline — Compliance-First Software Studio
sourceUrl: https://cedanotech.com
siteType: Tech & SaaS
author: tole
tags: compliance, scroll-film, pinned-slides, blueprint, studio
---

# Auditline — Compliance-First Software Studio

## Role

You are a front-end engineer rebuilding a single-page marketing site for a fictional software studio, Auditline, that sells one idea: systems designed for audits, security reviews, and enterprise buyers from day one. Work from this specification only. Every name, product, organisation, and line of copy below is fictional placeholder content written for this replica; keep that fictional layer intact and never substitute a real company, product, or client.

## Goal

Produce one long, scroll-driven homepage that feels like a technical drawing coming alive: a warm paper background ruled with a faint blueprint grid, deep navy ink, condensed oversized display type, and small monospace labels. The page opens behind an entry gate, plays a pinned four-beat scroll film, then moves through a services index, a three-column values grid, five full-bleed pinned product slides, a client-logo board that assembles on scroll, and a deep-navy contact section with a form and a giant wordmark footer. Motion is the product here: smooth inertial scrolling, scrubbed pinned sequences, typewriter accents, and restrained hover shifts. Nothing should feel like a generic SaaS template; it should feel measured, ruled, and stamped.

## Rules

- One page only. No routing, no extra pages, no dashboard, no blog.
- All copy is the fictional copy given here or clearly equivalent fictional copy in the same register. Do not invent real-sounding client names, certifications, statistics, addresses, or phone numbers.
- Media is placeholder only: drawn blueprint panels, gradient fields, geometric marks, and labelled image frames. Any URL you need must end in `.example`. Never hot-link stock photos or real logos.
- No cookie or consent banner of any kind, and no replica of one.
- No proprietary font names anywhere in code or comments. Describe type by character only, as specified in §1, and use system or openly licensed equivalents.
- Colour is limited to the measured palette in §1. Do not introduce new hues for decoration; the single warm accent is reserved for one product mark.
- Honour `prefers-reduced-motion`: pinned sequences become static stacked sections, loops stop, and all content is readable without scrolling choreography.
- Every interactive element is keyboard reachable, the full-screen menu traps focus while open and returns focus on close, and a skip-to-content link is the first focusable element.
- Timings in §8A are measured values. Where a row says "not recorded", choose a tasteful equivalent and do not present it as measured.

# Replica Specification

## §1 Palette and type

Measured palette (the only colours to use):

- Paper `#f4f2ec` — page background, light text on navy.
- Card paper `#fbfaf6` — logo tiles and raised panels.
- Deep navy `#0f2a66` — contact section, menu overlay, dark slide fields.
- Ink navy `#12306b` — primary text on paper.
- Slate `#465b84` — secondary text on paper.
- Muted slate (a greyed step of the slate above) — eyebrows, captions, form labels.
- Signal blue `#2453c4` — links, rules, blueprint lines, focus accents.
- Pale blue (a tint of the signal blue) — accents and secondary text on navy.
- Warm accent `#ff5a36` — one product mark only, never UI chrome.

The paper background is overlaid with a 28px blueprint grid: 1px lines at roughly 7% blue opacity in both axes, fixed to the page so sections feel drawn on graph paper. Hairlines between rows and around cards are the signal blue at about 18% opacity on paper, and paper at about 22% opacity on navy.

Type has three voices, described by character only:

- Display: a condensed grotesque, medium weight (500, semibold 600 for the giant footer word), tight tracking at -0.03em, line-height 0.95, balanced wrapping. Scale steps: extra-large `clamp(44px, 9vw, 148px)`, large `clamp(44px, 6.4vw, 104px)`, medium `clamp(34px, 4.4vw, 64px)`, small `clamp(26px, 2.6vw, 40px)`. The verb sequence in the film uses `clamp(34px, 4.8vw, 76px)` at line-height 1.02. The footer wordmark reaches `clamp(64px, 18.5vw, 300px)` at line-height 0.8.
- Body: a neutral humanist sans, 16px/1.6 base. Lead paragraphs are `clamp(17px, 1.35vw, 20px)` at line-height 1.6, capped near 52ch, in slate with strong phrases lifted to ink navy.
- Mono: a plain monospace for eyebrows (11px, weight 500, 0.16em tracking, uppercase), counters, captions, and the "typewriter" accent words inside display headlines. Those accent words sit at 0.86em of the headline, tracking -0.04em, in slate, and carry a blinking caret bar after them once revealed.

Layout constants: side gutter `clamp(16px, 3.5vw, 48px)`; section vertical padding `clamp(96px, 12vw, 180px)`; section-head bottom margin `clamp(48px, 6vw, 88px)`; split columns gap `clamp(32px, 6vw, 96px)`. Corners are mostly square — blueprint discipline — with pills at 999px radius, logo cards at 16px, and small tiles at 12–18px. Buttons are outlined pills (10px by 18px padding, 13px text) that fill with ink on hover.

## §2 Entry gate

The page loads behind a full-screen fixed gate on the paper background. Centre stage is a large fictional wordmark lockup, up to `min(754px, 88vw)` wide, drawn as vector lettering or a placeholder emblem, entering with a slow fade-and-rise. Two soft radial glows bleed in from the left and right edges over several seconds. A small rotating compass-like mark (a thin ring with tick marks) spins slowly above or below the lockup. Beneath it, a single outlined pill button labelled "Enter" in 12px uppercase with very wide 0.3em tracking; on hover it fills with ink, text turns paper, and tracking widens slightly. A short tagline eyebrow such as "Built to standard" sits with the lockup.

Clicking Enter fades the whole gate out over about 0.8s, removes it from the layout, resets scroll to the top, starts smooth scrolling, and triggers the first film beat. The gate is an intro, not a wall: content behind it must still be present in the document, and with reduced motion or no scripting the gate must not trap the reader. Do not add a loading percentage, spinner bar, or consent text to the gate.

## §3 Header and full-screen menu

A fixed header spans the top: wordmark with a small tagline at left, three text nav links centred-left, and at right a "Book a call" pill plus a two-line burger button (44px target). The header is transparent over the film; after roughly 40px of scroll it gains a translucent paper background (about 88% opacity) with a 10px backdrop blur and a hairline shadow. Nav links carry an underline that scales in from the left on hover. Header padding respects the device safe-area inset at the top.

The burger opens a full-screen deep-navy menu that wipes down with a clip-path reveal. Inside: a top row with wordmark and a close button, a large display-type link list (five destinations: Home, Work, Services, About, Contact — all pointing at in-page anchors or `.example` placeholders), each link staggering in with increasing transition delay, and a side column holding the "Book a call" pill. The open menu locks background scroll, makes the rest of the page inert, traps keyboard focus, closes on Escape, and returns focus to the burger. On narrow screens the menu collapses to one column and the header nav links disappear, leaving wordmark, pill, and burger; on the narrowest screens the pill hides too.

## §4 The scroll film (pinned hero)

The hero is a 600vh scroll track with a sticky 100vh (100svh) stage. The stage background is paper with the blueprint grid, a subtle film-grain overlay at low opacity with multiply blending, and a soft fade gradient at the edges. As the reader scrolls, four text "beats" crossfade and rise in sequence, anchored to the lower-left, inset by the gutter, max-width about 1100px, bottom offset `clamp(64px, 12vh, 140px)`:

1. Eyebrow "Compliance and security first", then the extra-large headline "Software that survives an audit" with the last word as a mono typewriter accent.
2. Large headline "Shipping is easy. Trust is earned." with a lead paragraph explaining that security, access control, audit trails, and data rules are designed in from day one.
3. A verb sequence in display type — "We map the rules. We design. We build. We document. We launch. We maintain." — each phrase starting at about 18% ink opacity and lighting to full ink one by one as scroll progresses.
4. Large headline "Proven once. Built right" with a lead paragraph about reusing production-proven patterns for access control, consent, audit logging, and workflow rules, plus a "Book a call" call to action.

A thin progress rail sits at the right gutter, vertically centred, 38vh tall: a hairline track, an ink fill that scales from the top with film progress, and small tabular-numeral counters (current beat over total, e.g. 01 / 04) at its ends. A scroll cue — the word "Scroll" over a 48px vertical line that grows and fades in a loop — sits bottom-centre early in the film. Partway through, the stage inverts to a dark treatment: background deepens toward navy, headlines turn paper, lead text softens to 80% paper, and unlit verbs drop to 28% paper. The inversion is scroll-scrubbed, not a hard cut. Beats are pointer-events-none except the active one, so text never blocks scrolling.

## §5 What we build (services index)

A standard section: eyebrow "What we build", extra-large headline "Built like someone will check" (final word as typewriter accent), and a lead paragraph stating that security and compliance are designed first, so the system is ready for a security review or vendor questionnaire at launch. Below, a ruled index list of six services. Each row is a full-width link with a hairline top border, 22px vertical padding, the service name in display type at `clamp(32px, 4.6vw, 72px)`, and a small mono tag right-aligned on the baseline (for example "Any industry", "Operations · finance", "Regulated data", "Sensitive data", "Payments · records", "No risky tracking"). Fictional service rows: secure client and member portals; workflows with approvals and audit trails; compliance dashboards and audit evidence; data pipelines with locked-down access; systems that handle sensitive data; websites built to the same standard. On hover a row indents by 24px and its text deepens from slate to ink. The list ends with a hairline and an underlined "Book a call →" link whose arrow gap widens on hover. Rows reveal with a gentle rise as they enter the viewport; exact reveal timing is in §8A.

## §6 Values grid

Eyebrow plus extra-large headline "Built to grow what matters", a lead paragraph, then a three-column grid separated by 1px hairline gutters (the grid background shows through as rules). Each cell is paper, padded 32px by 28px by 40px, with a small numbered label (01, 02, 03), a small display heading — "Customers", "Distribution", "Data" — and a 15px slate paragraph about onboarding and payments, owned reach, and consented clean data respectively. Cells tint to the slightly deeper paper tone on hover. The grid auto-fits with a 240px minimum column, so it stacks gracefully on phones without a dedicated breakpoint.

## §7 Product slides (pinned showcase)

A second 600vh track pins a full-viewport stage holding five product slides, one visible at a time, crossfading and scaling as scroll progresses. Each slide is inset by the gutter on the sides, about 92px from the top (below the header) and `clamp(16px, 3vh, 32px)` from the bottom, with a hairline border and a placeholder visual field: layered blueprint gradients, diagonal construction lines, and a labelled frame corner, standing in for product imagery. A soft shade gradient rises from the bottom so text stays legible. Top-left sits a white logo card (16px radius, `clamp(104px, 12vw, 180px)` wide) holding a simple geometric fictional mark. Bottom-left meta row: large display product name, a one-sentence description, and a small credit line; a mono category eyebrow sits bottom-right. A counter at top-right reads like "01 / 05" and updates per slide. The whole slide is one link to a `.example` placeholder.

Five fictional products, in order: a market-intelligence brief tool for healthcare executives; a bid-and-grant finder for small teams; a QR-code workspace; a benefits-renewal tracker with member reminders; and a release-planning tool for independent musicians — the last one on a dark slide whose mark uses the single warm accent. Two of the five slides use the dark treatment (white text, navy shade); the rest are light. Slide imagery parallaxes slightly inside its frame while active, and the incoming slide's visual settles from a mild overscale.

## §8 Client board

A 220vh track with a sticky stage: eyebrow "Who we've built for", large headline "Trusted where it counts" (last word typewriter accent), then a board of client tiles, max-width 1180px, four columns on desktop with `clamp(10px, 1.4vw, 18px)` gaps and a 1200px perspective on the board. Five fictional organisations across design, technology, law, healthcare, and nonprofit sectors. Each tile is card-paper with a hairline border, centred fictional wordmark or geometric mark, and a small sector label. As the reader scrolls, tiles fly in from scattered directions and rotations and lock into the blueprint grid while thin signal-blue construction lines draw behind them; a footer counter counts up to the organisation total beside the words "organizations · across industries". Tiles are links to `.example` placeholders; on hover a tile's mark goes from muted to full ink. The assembled board must also read perfectly as a static grid with reduced motion.

## §8A Motion Table

Evidence priority: live animation capture first, then measured stylesheet values, then script literals. Durations below are milliseconds. "Not recorded" means the motion exists but no trustworthy duration was captured; do not invent one.

| # | Trigger | Element | Effect | Duration | Easing / notes |
|---|---------|---------|--------|----------|---------------|
| 1 | Page load | Gate wordmark | Fade in, rise 12px to rest | 1200ms, 150ms delay | ease, forwards |
| 2 | Page load | Gate edge glows | Radial glows fade in | 3000ms | ease |
| 3 | Loop | Compass mark | Full rotation | 2400ms | linear, infinite |
| 4 | Click Enter | Whole gate | Fade to hidden, then removed | 800ms | ease (opacity + visibility), capture-measured |
| 5 | Hover | Enter button | Fill ink, tracking 0.3em → 0.38em | 400ms colour, 600ms tracking | ease |
| 6 | Scroll > ~40px | Header | Translucent paper + blur + hairline | 400ms | ease |
| 7 | Hover | Nav link underline | Scale X 0 → 1 from left | 500ms | cubic-bezier(.77,0,.18,1) |
| 8 | Click burger | Full-screen menu | Clip-path wipe down | 900ms | cubic-bezier(.77,0,.18,1) |
| 9 | Menu open | Menu links | Rise/fade stagger, 60ms steps from 250ms delay | not recorded | per-link transition delay |
| 10 | Scroll (scrub) | Film beats 1–4 | Crossfade + rise 40px, one active at a time | scrubbed over 600vh | progress-mapped, no fixed ms |
| 11 | Scroll (scrub) | Verb phrases | Light from 18% to full ink sequentially | scrubbed; colour transition 500ms | ease |
| 12 | Scroll (scrub) | Progress rail fill + counters | Scale Y from top; beat counter updates | scrubbed | transform-origin top |
| 13 | Loop | Scroll cue line | Grow scaleY 0 → 1, fade out | 2000ms | ease-in-out, infinite |
| 14 | Scroll (scrub) | Film stage | Light → dark inversion | scrubbed | background + text colours |
| 15 | Reveal | Typewriter accent word | Clip-path reveal in 12 steps | 1200ms, 200ms delay | steps(12, end) |
| 16 | Loop after reveal | Accent caret | Blink | 1000ms, 1600ms delay | steps(1), infinite |
| 17 | Hover | Service row | Indent 24px, slate → ink | 500ms padding, 300ms colour | cubic-bezier(.77,0,.18,1) |
| 18 | Hover | Underlined CTA link | Arrow gap 10px → 16px, border deepens | 400ms gap, 300ms border | ease |
| 19 | Hover | Values cell | Background tint deepens | 500ms | ease |
| 20 | Hover | Pill buttons | Fill ink, text paper | 400ms | ease |
| 21 | Scroll (scrub) | Product slides | Crossfade/scale between five slides | scrubbed over 600vh | counter updates per slide |
| 22 | Scroll (scrub) | Slide imagery | Inner parallax drift, settle from overscale | scrubbed | transform only |
| 23 | Scroll (scrub) | Client tiles | Fly in, rotate to grid, lines draw | scrubbed over 220vh, smoothed | counter counts to total |
| 24 | Hover | Client tile mark | Muted → full ink | 400ms | filter + opacity |
| 25 | Reveal | Section heads / rows | Rise about 30px, fade from 10% | 1000ms, 60ms stagger | power3.out character |
| 26 | Reveal | Giant footer word | Rise 35% of height, fade from 10% | 1400ms | power3.out character |
| 27 | Continuous | Whole page | Smooth inertial scrolling | not recorded | lerp-style smoothing; disabled for reduced motion / touch |
| 28 | Hover | Burger lines | Lower line slides 8px left | 500ms | cubic-bezier(.77,0,.18,1) |

Capture evidence: in a live animation capture at desktop size, 48 animation events started and 23 were genuine after excluding 24 zero-duration header shadow transitions and 1 decorative compass rotation; at mobile size, 47 started and 22 were genuine under the same exclusions. The capture clicked only the Enter gate button, the menu burger, and the menu close button; no consent controls were present or clicked. Scroll-scrubbed sequences (film beats, slides, client board) are progress-mapped and therefore carry no fixed millisecond duration above.

## §9 Contact and footer

The final section inverts to deep navy with paper text (secondary text at 80% paper, muted at 58%, hairlines at 22% paper, grid lines at 6% paper). A two-column grid, gap `clamp(40px, 7vw, 120px)`: left, eyebrow "Book a call", large headline "Building something that has to hold up?" with the last phrase as typewriter accent, and a lead paragraph offering a 30-minute mapping call. Right, the form: paired rows for name/email, organisation/industry select, need-type select/timeline select, then a full-width textarea ("What are you building, and for whom?"), and an outlined pill submit button. Labels are 11px uppercase with 0.2em tracking; fields are transparent with hairline underlines, paper text, and a signal-blue focus state. Select options stay generic (technology, finance, healthcare, public sector, nonprofit, education, professional services, other; timelines from "within a month" to "just exploring"). Submitting shows an inline note; it must not post anywhere real — point any action at a `.example` placeholder or handle it entirely in-page.

Below, a footer grid (auto-fit, 200px minimum columns, 40px gaps, hairline top border): studio blurb with a fictional locality line, an Explore link list, opening hours by day, and a Recognition column with three small square placeholder award marks and a caption. Then the giant wordmark — the fictional studio name in condensed semibold at up to 300px, centred, nowrap, rising into view on scroll — and a legal row: copyright line left, "Terms · Privacy" right, both in mono eyebrow style.

## Responsive

Measured breakpoints cluster at 980, 860, 820, 760, 700, 640, 600, 520, and 480px, plus hover-none, coarse-pointer, landscape-short, and reduced-motion queries. Behaviour to reproduce: at 860px and below the header nav links hide and the contact grid stacks to one column; at 820px the split section stacks; at 760px the menu becomes one column; at 520px form rows stack; at 480px the header pill hides. Display type is fluid via clamp throughout, so headlines shrink rather than wrap awkwardly; the film beats keep their lower-left anchor with the gutter inset; the progress rail stays at the right edge; slides keep their gutter inset and meta wraps under the title; the client board reduces columns so tiles stay legible. On touch devices hover-only effects (row indent, tile brighten, peek previews) simply do not apply, and pinned sequences still scrub by scroll. This responsive account is derived from the measured stylesheet breakpoints; exact per-breakpoint pixel behaviour beyond the rules above is not recorded.

## What does not exist

- No cookie or consent banner, and no replica of one.
- No real client logos, product screenshots, photography, or brand marks — placeholders only.
- No pricing table, testimonial carousel, blog, newsletter signup, chat widget, or social feed.
- No account system, login, or checkout.
- No sound-on autoplay; any ambient audio concept stays off unless the reader explicitly enables it, and the replica may omit audio entirely.
- No second page: nav destinations are anchors or `.example` placeholders.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, one script). Structure: skip link, gate overlay, header, menu overlay, main containing film section, services, values, slides, client board, contact/footer. Use CSS custom properties for the palette, gutters, and the signature easing `cubic-bezier(.77,0,.18,1)`. Pinned sequences use sticky positioning inside tall tracks (600vh film, 600vh slides, 220vh board) with scroll progress mapped in script; smooth scrolling is a lerp-based wheel enhancement that must never hijack touch scrolling or keyboard navigation. Placeholder visuals are drawn with gradients, borders, and inline SVG geometry — blueprint crosses, construction diagonals, compass ticks, simple product marks. Keep the blueprint grid on the body background so every light section shares it, and scope the navy inversion to the contact section, menu, dark slides, and the film's dark phase. Form validation is inline and friendly; required fields are name and email only.

## Verify

- Gate appears first, Enter dismisses it in about 0.8s, scroll starts at the top, beat one is active.
- Scrolling the film cycles four beats, lights the verbs in order, fills the rail, updates the counter, and inverts the stage to dark and back without jumps.
- Services rows indent on hover; values cells tint; pills fill; nav underlines sweep from the left.
- Slides advance through all five products with the counter tracking, dark slides stay legible, and each slide is one reachable link.
- Client tiles assemble into the grid and the counter reaches the organisation total; with reduced motion everything is static and readable.
- Menu opens with the clip wipe, traps focus, closes on Escape, and returns focus to the burger.
- At 390px wide: no horizontal scroll, headlines fit, form rows stack, header shows wordmark and burger only.
- Palette audit: only the §1 colours appear; the warm accent occurs once. No real names, no non-`.example` URLs, no consent banner.
