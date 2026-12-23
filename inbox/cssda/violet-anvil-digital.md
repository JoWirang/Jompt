---
title: Violet Anvil Digital — Agency for Growing Companies
sourceUrl: https://www.mindforge.de/
siteType: Agency & Studio
author: tole
tags: agency, landing-page, violet, aurora, rotating-headline
---

# Violet Anvil Digital — Agency for Growing Companies

## Role

You are a senior front-end engineer rebuilding a single, very long marketing homepage for a fictional digital agency. Build it as one self-contained page with semantic HTML, modern CSS, and small vanilla-JavaScript behaviours. No framework is required. Every brand name, person, testimonial, project, address, and sentence in your build must be the fictional copy supplied in this specification — invent nothing that resembles a real company, and copy no real-world wording, logos, photographs, or client names from anywhere.

## Goal

Produce a bright, confident, violet-led agency homepage aimed at owner-led mid-sized companies. The page must feel premium and slightly futuristic — aurora light, light rays, a rotating headline, glassy cards, and constant small pulses of motion — while staying readable, fast, and conversion-focused: a phone number and a "Request advice" call to action are never far away. The page is long (roughly ten stacked sections) and every section earns its place: hero, proof stats, testimonials, client logos, selected projects, seven services, a service promise, a three-step process, an FAQ accordion, a newsletter strip, and a large footer.

## Rules

- Fictional content only. The agency is **Violet Anvil Digital**. Contact details use reserved placeholders only: `hello@violet-anvil.example`, links such as `https://violet-anvil.example/services`, and the fictional phone number `+49 000 000 0000`.
- All imagery is a labelled placeholder box (a tinted panel with a short caption such as "Project image — optical retail relaunch"), never a hot-linked or copied photograph. Client logos are plain text wordmarks in a neutral sans, set in grey.
- Do not build any cookie banner, consent dialog, tracking prompt, or privacy pop-up of any kind.
- Use only the seven measured colours listed in §1. Do not introduce additional hex values; tints and glows are made with opacity or `color-mix` from those seven.
- Motion timings come from the §8A table. Where the table says "not recorded", use a tasteful default and do not present it as measured.
- Respect `prefers-reduced-motion`: disable the aurora drift, rays, rotating headline, pulses, and scroll reveals, and show all content in its final state.
- The page must work with JavaScript disabled for reading: headline phrases, FAQ answers, and all copy remain present in the DOM.

# Replica Specification

## §1 Palette and type

Measured palette — use exactly these seven values and no others:

- Page background: `#ffffff`; soft section background: `#fafafa`.
- Headline ink: `#121317`; body text: `#45474d`.
- Primary violet accent: `#a456f1`; darker violet for small text on white (accessibility): `#873fcc`.
- Electric cyan spark, used sparingly for aurora/ray highlights and tiny status details: `#00e5ff`.

Gradients run violet-to-lighter-violet (headline text, aurora washes) and violet-to-cyan only inside the hero light effects. Cards are white on `#fafafa` sections and `#fafafa` on white sections, separated by hairline borders in a low-opacity mix of `#121317`, with soft, wide, low-opacity shadows. A dark theme exists behind a header toggle: near-black surfaces derived from `#121317`, white text, the same violet accent; keep it simple and derived from the palette above.

Typography character (no proprietary font names): headlines use a geometric humanist sans, bold (700), tight leading around 1.2, slightly condensed feel, sentence case, never letterspaced uppercase. Body copy uses a friendly grotesque sans at medium weight (500), 1rem base, line-height about 1.6, colour `#45474d`. The rotating hero line uses an extra-bold (800) cut of the body family. Eyebrows and card labels are small (0.75–0.85rem), semibold, uppercase, letterspaced. Buttons are 1.1rem, bold, uppercase.

Type scale, measured: H1 `clamp(2.5rem, 5vw, 4rem)`; section H2 around `clamp(2rem, 3.5vw, 2.6rem)`; card titles 1.25–1.5rem; lead paragraphs 1.1–1.25rem; body 1rem; small print 0.8–0.9rem.

Layout constants, measured: content container max-width 1320px, wide container 1480px, side padding 1.5rem; header height about 110px on desktop; section vertical padding `clamp(2.75rem, 5.2vw, 5rem)`; button radius 50px (full pill); card radii mostly 24px, 20px, and 12px; circular badges and avatars use 50% radius. Buttons: pill, padding 0.75rem 2rem, primary fill `#a456f1` with white text, and a skewed dark sweep panel that slides across on hover (see §8A).

## §2 Header and full-screen menu

A fixed/sticky header, white with a hairline bottom border, holds: left, the wordmark "Violet Anvil" with a small anvil/prism glyph in violet; centre-right, three text links — Services, Projects, Contact — plus a Search item with a magnifier icon; right, a compact contact cluster ("Free personal advice" small label above the phone number), a violet pill button "Request advice", a theme toggle (sun/moon), and a hamburger button. On smaller screens the links and contact cluster collapse away, leaving wordmark, theme toggle, and hamburger.

The hamburger opens a full-screen overlay menu with a diagonal clip-path wipe (700ms, §8A). Inside: grouped columns — "Strategy & visibility" (Search optimisation, AI-answer optimisation, AI consulting, Online marketing advice, Paid search advice), "Advice & delivery" (Web design & branding, Corporate & digital design), "Agency" (Who we are, About us), and "Knowledge" (five guide links) — plus a closing panel asking "Do you like this website?" with a "Request advice" button and "Free & non-binding" microcopy. Menu links stagger in with small divider lines drawing themselves (320ms after a 360ms delay, §8A). A close button returns focus to the hamburger.

Search opens an overlay panel with one large input ("What are you looking for?"), a submit arrow, and staggered result rows; the panel shell animates in 570ms and rows follow at 260ms with 65ms + 28ms-per-row delays (script-measured, §8A). Search is decorative in this build: typing filters a short fictional index of the page's own sections.

## §3 Hero — rotating headline over aurora and rays

The hero is top-aligned, white, and tall. Behind the copy sit three layered light effects, all decorative and `aria-hidden`: a slow aurora wash (violet/cyan, drifting on a 10000ms alternate loop), fine radiating brand rays from behind the headline that sweep in once on load, and a faint star/particle field. Implement with CSS gradients plus one canvas, or pure CSS; keep it subtle enough that `#121317` text stays crisp.

Copy block, centred-left within the container: H1 "The digital agency for growing companies" (the words "digital agency" may carry the violet gradient). Beneath it, a rotating line cycles four phrases, each two lines with the key noun in extra-bold violet: "AI-ready web design & branding that stays in mind", "Search & AI-answer dominance for maximum visibility", "Holistic marketing advice that turns vision into revenue", "AI consulting & strategy that makes companies more profitable". Phrases rotate character by character: outgoing characters fade/slide out and incoming characters fade/slide in, 500ms per character transition, with a width-morphing wrapper (400ms) so the line reflows smoothly; each phrase rests about 6000ms (the fourth, longer phrase about 10000ms). A blinking prompt caret (800ms step blink) sits at the line's end, like a terminal cursor.

Below: a bold one-liner "Less theory. More revenue. →", a primary pill "Let's talk about your goals", a secondary "Request advice" link-button, and microcopy "Free & non-binding". Then a lead paragraph: "More qualified enquiries for growing companies: Violet Anvil is the new digital agency of a studio that has been in the market since 2009 — 1,000+ projects. We combine web design, marketing, and visibility in search and AI answers into one efficient enquiry system, from a single source, with direct support from the experts who deliver your project." A small pill badge with a pulsing status dot reads "Currently accepting new projects" (dot colour pulses, 300ms transitions).

## §4 Proof stats and "what sets us apart"

A prism-themed section on white: a row of stat cards — "1,000+ projects delivered", "11+ experts in the team", "Since 2009 in the market", "20+ years of experience" — numbers counting up when scrolled into view (about 2000ms count). A rotating conic highlight sweeps around the active stat card's border (3100ms linear loop). Then an H2 "We are Violet Anvil! The forward-looking digital agency for marketing strategy, web design, search and AI solutions from a single mould", two paragraphs of positioning copy (bridge between visionary ideas and measurable market success; personal support nationwide by video call), and an H3 "What sets us apart?" above three cards: "AI-ready web design & branding", "Search & AI-answer dominance", "Holistic marketing strategy", each with two sentences and a hover background that blooms from the card corner. Closing line with two buttons: "Request an offer" and "Let's talk about your goals".

## §5 Testimonials and client logos

On `#fafafa`: H2 "Measurable advantage: what our clients say". A grid/slider of six testimonial cards, each with a large quote mark, two-to-three-sentence fictional quote, author name, role and fictional company (e.g. "Mara Lindqvist — Head of Marketing, Northwind Media"), and a circular avatar placeholder that "unrolls" into view on scroll (1000ms, §8A). Cards reveal with the standard 680ms content reveal, staggered by row. Below, H3 "Strong brands that rely on us" and a calm grid of twelve grey text wordmarks (fictional: Northwind, Klarheit, Terra Nova Living, Just & Partner, MedResearch, Colourful Kids, Optik Meister, Bauhaus Living, Finovia, Hotel Lindenhof, Praxis Plus, Stadtwerke Beispiel). Logos are grey at rest and colourise on hover (300ms).

## §6 Selected projects

White section, header row with H2 "Selected projects by Violet Anvil", a short intro, and an "Our projects" link. Three large project cards in a row (stacking on mobile), each: labelled image placeholder (16:10), eyebrow tag ("HIGH-END WEB DESIGN · B2C"), H3 title, two-sentence outcome copy with one hard number, and a "View case" link with arrow. Fictional cases: "Optik Meister — craftsmanship restaged" (19 brand worlds, perfect performance scores), "Automated receipt collector" (40+ sources, one click, 97.5% less time), "Projectdeck — everything in view" (drag-and-drop task tiles). Card images scale slightly on hover; the whole card is one link; reveal on scroll uses the 680ms content reveal, image unroll 1000ms.

## §7 Services — seven numbered rows

On white with separated rows: H2 "Holistic services: your digital agency for predictable enquiries & leads", H3 "Digital services for mid-sized companies", then seven full-width service rows numbered 01–07: Web design (AI-ready); Search optimisation & dominance; AI-answer optimisation; AI consulting; Online marketing advice; Paid search advice; Corporate & digital design. Each row: big number in violet outline, title, two-sentence description, arrow link; hovering fills the row with a soft violet wash that grows from the left and nudges the arrow. A pause/play control labelled "Pause service overview" sits under the list (the rows auto-highlight in sequence when idle; pausing stops the cycle — exact cycle timing not recorded, use a calm default).

## §8 Service promise

A two-column panel: left H3 "Our Violet Anvil service promise" with copy explaining that web design, search, AI answers, marketing, AI, and design interlock instead of running side by side — one experienced contact person, full budget control, support after launch. Right: a checklist card (single contact, transparent fixed-price frame, measurable results, personal support) and a "Let's talk about your goals" button. The panel reveals with the 900ms contact reveal (§8A).

## §9 Process — three steps with travelling light

H2 "Project process — how we proceed as a digital agency", a quote-style intro ("Transparency from the first minute: a clear roadmap from first idea to measurable success"). Three step cards: 1 "Intro call, 10–20 min — free & non-binding", 2 "Strategy & fixed-price guarantee — full cost control", 3 "Delivery & support — we don't leave you alone". A prism beam runs behind the cards: a pulse, a travelling highlight, and glowing step numbers share a 12000ms linear loop (later steps offset by about 3700ms), with a 1400ms glow flicker. Then a wide CTA box: H2 "What could your company achieve digitally?", supporting copy, microcopy "(Free intro call · Personal service · Fair & transparent)", and a pill button "Secure your intro call now" beside the phone number.

## §10 FAQ accordion

On `#fafafa`: H2 "Frequently asked questions", six accordion items with fictional-but-generic questions: What is a digital agency? Which companies is a digital agency suitable for? How can a digital agency help my company? How does working together proceed? What does working with a digital agency cost? How can I measure a digital agency's success? Each answer is two short paragraphs. Opening animates the answer panel's grid rows over 500ms with `cubic-bezier(0.4, 0, 0.2, 1)` and inner padding over 400ms; the chevron rotates; a soft aura pulses behind the hovered/open item (3000ms loop). Only one item open at a time; full keyboard support with `aria-expanded`.

## §11 Newsletter strip

A violet-tinted strip: H2 "Newsletter", line "Decide digitally, better. Achieve more impact.", copy about monthly developments in web design, search, AI answers, AI, paid search, and design; microcopy "Once a month · Unsubscribe anytime". One email field with label "Email*", a pill submit "Subscribe", a privacy note sentence linking to `https://violet-anvil.example/privacy`, and a hidden success state ("Almost done — just confirm your email") shown after a valid submit, with no network call. Invalid input shows an inline error in the darker violet, never red-by-default styling beyond a clear message.

## §12 Footer

A large footer with a brand reveal: oversized wordmark "Violet Anvil" spanning the width, contact column ("Personal advice" + phone, `hello@violet-anvil.example`, "Request advice" pill), two fictional office addresses ("Anvil House 31, 50670 Example City" and "Forge Street 12, 51379 Example Town", each with phone and "Digital agency in …" link), social icon placeholders (LinkedIn, Instagram, Facebook, X — labelled boxes, 30px), a services link column (the seven services), agency links (About us, Contact, All guides), legal links (Privacy, Imprint) pointing to `.example` URLs, and a floating circular chat button bottom-right with a scanning light sweep and a 5000ms holographic pop loop. A final line invites: "Let's talk about your goals".

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations are milliseconds. Anything not listed here was not observed — treat it as not recorded rather than inventing a value.

| Trigger | Element / effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Load | Aurora wash drift, alternate loop | 10000ms | cubic-bezier(0.45, 0.05, 0.55, 0.95) per keyframe | rendered |
| Load | Hero rays intro sweep (delay 1000ms) | 1700ms | cubic-bezier(.16, 1, .3, 1) | script literal |
| Load | Hero rays secondary sweep (delay 1000ms) | 550ms, then 700ms | cubic-bezier(.2, .65, .3, 1) | script literal |
| Loop | Rotating headline, per-character transform + opacity | 500ms | ease | rendered |
| Loop | Rotating headline wrapper width morph | 400ms | cubic-bezier(0.25, 1, 0.5, 1) | rendered |
| Loop | Phrase rest time (4th phrase longer) | 6000ms / 10000ms | — | script literal |
| Loop | Prompt caret blink | 800ms | steps(1) | rendered |
| Loop | Shine sweep on text links / badges | 4000ms | linear | rendered |
| Loop | Conic border spin on stat/USP cards | 3100ms | linear | rendered |
| Loop | Status-dot / pulse background | 3000ms | linear | rendered |
| Loop | Pulse ring (chat button, badges) | 2000ms | cubic-bezier(0.215, 0.61, 0.355, 1) | rendered |
| Loop | Holographic pop, floating chat button | 5000ms | cubic-bezier(0.2, 0, 0, 1) | rendered |
| Loop | Orb pulse | 2500ms | ease-in-out | rendered |
| Loop | Data-stream reveal on teaser slides | 800ms | linear | rendered |
| Loop | FAQ aura pulse behind item | 3000ms | linear | rendered |
| Loop | Process prism pulse / traveller / numbers | 12000ms (offset ≈3700ms) | linear | rendered |
| Loop | Process prism glow flicker | 1400ms | linear | rendered |
| Scroll into view | Content reveal (fade + rise), most blocks | 680ms | cubic-bezier(0.22, 0.68, 0.22, 1) | rendered |
| Scroll into view | Contact/CTA panel reveal | 900ms | cubic-bezier(0.22, 0.8, 0.24, 1) | rendered |
| Scroll into view | Image unroll (avatars, project images) | 1000ms | cubic-bezier(0.65, 0, 0.3, 1) | rendered |
| Scroll into view | Stat count-up | 2000ms default | — | script literal |
| Hover | Primary button skewed dark sweep | 400ms | cubic-bezier(0.77, 0, 0.175, 1) | stylesheet |
| Hover | Generic colour/shadow transitions | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | stylesheet |
| Hover | Card lift / arrow nudge | 200–400ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | stylesheet |
| Click | Hamburger overlay diagonal clip wipe | 700ms | cubic-bezier(0.65, 0, 0.15, 1) | rendered |
| Click | Menu divider lines draw (delay 360ms) | 320ms | linear | rendered |
| Click | FAQ answer open (grid rows / padding) | 500ms / 400ms | cubic-bezier(0.4, 0, 0.2, 1) / ease | rendered |
| Click | Search overlay shell / result rows | 570ms / 260ms (delay 65ms + 28ms×n) | cubic-bezier(0.22, 0.75, 0.2, 1) | script literal |
| Theme toggle | Colour cross-fade | 300ms | ease | stylesheet |

Not recorded: exact hero particle behaviour, testimonial slider auto-advance timing, service-row auto-highlight cycle length, and footer brand-reveal duration. Use calm defaults for these and do not claim they are measured.

## Responsive

Verified at two rendered viewports: desktop 1440×900 (page height ≈14690px) and mobile 390×844 (page height ≈32226px, so expect a very long single column). Measured breakpoints cluster at 479px, 767px, 1023px, and 1279px, with container steps at 1024px and 1280px. Behaviour: below 1024px the header links/contact cluster hide behind the hamburger; project and testimonial grids go 3 → 2 → 1 columns; stat cards wrap 4 → 2 → 1; service rows keep number + title with description wrapping under; the promise and process sections stack; footer columns stack with the oversized wordmark scaling by viewport width. H1 clamps down to 2.5rem; tap targets stay at least 44px. Intermediate widths between the two verified viewports were not individually rendered — interpolate with the breakpoints above and check 768px and 1024px by eye.

## What does not exist

No cookie or consent banner. No pricing table, no shop or checkout, no login, no blog article body (guide links only), no video player, no map embed, no chat widget beyond the floating button visual, no form other than the newsletter email field and the decorative search. Do not add any of these.

## Build

Single page, semantic landmarks (`header`, `nav`, `main`, `section` with `aria-labelledby`, `footer`), skip-to-content link first. CSS custom properties for the seven colours, container widths, header height, pill radius, and the 300ms standard transition. Scroll reveals via `IntersectionObserver` adding a class; rotating headline via splitting phrases into character spans with staggered transition delays (enter stagger ≈25ms per character, exit ≈20ms); counters via `requestAnimationFrame`. Canvas aurora/rays must pause when off-screen or when reduced motion is preferred. All interactive elements keyboard-focusable with a visible violet focus ring.

## Verify

Check: only the seven §1 hex values appear in the stylesheet; no real brand, person, or client name appears anywhere; every email/link uses `.example`; hero phrases rotate and pause on hover/focus and under reduced motion; FAQ opens one at a time with the 500ms grid animation; menu wipe runs 700ms and traps focus; page renders cleanly at 1440×900 and 390×844 with no horizontal scroll; content is fully readable with JavaScript disabled; no consent banner exists.
