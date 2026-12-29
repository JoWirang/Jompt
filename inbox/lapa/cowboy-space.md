---
title: Frontier Orbit Works — Orbital Compute
sourceUrl: https://www.cowboyspace.com
siteType: Tech & SaaS
author: tole
tags: orbital, ai-infrastructure, rockets, dark, landing
---

# Frontier Orbit Works — Orbital Compute

## Role
You are a front-end builder recreating a single long-form marketing homepage for a fictional orbital-compute company. Work from this specification only; invent no extra pages, products, prices, or claims beyond what is described here.

## Goal
Build one scrollable homepage that sells a simple idea: terrestrial power grids cannot keep pace with AI demand, so the company is putting solar-powered GPU data centres in low Earth orbit, launched and serviced by its own reusable rocket system. The page must feel cinematic, technical, and frontier-flavoured — dark starfield imagery, warm off-white paper tones, burnt-orange accents, huge condensed uppercase headlines, and small italic uppercase eyebrow labels framed by thin corner brackets.

## Rules
- One homepage only. Navigation items (News, Store, Careers) are plain links to placeholder destinations such as https://placeholder.example/news — do not build those pages.
- Use only the fictional names in this spec: Frontier Orbit Works (company), Longhorn Fleet (orbital data-centre fleet), Anvil (satellite platform and rocket), Anvil Express (launch service for others), Basecamp Yard (ground site). No real brand names, logos, or domains anywhere.
- The only form is an email waitlist field with a submit button; wire it to a no-op handler with a visible success state, and use hello@placeholder.example style placeholders only.
- Never add a cookie or consent banner, popup, chat widget, pricing table, testimonial carousel, or blog grid — none of those exist on this page.
- Imagery is generated or placeholder artwork in the same spirit (starfield, orbital hardware, rocket on a pad, deployment diagrams); never hotlink external assets.
- Keep every animation listed in the motion table; anything marked not recorded must stay static or use an unobtrusive default that is not presented as measured.

# Replica Specification

## §1 Palette and type
Measured palette (use at most these seven values): warm paper #f9f7f3, pale stone #ebe6e0, taupe line #dbd4cd, muted warm grey #76716a, deep espresso ink #1f1509, signal orange #ff7443, and softer apricot orange #f47d49. Dark sections sit on near-black warm charcoal described in words only; orange is reserved for hairline borders, corner brackets, rules, and the waitlist button, never as a large fill except that button.
Type: a wide, heavy, condensed-feeling display sans in all caps for headlines (very large, tight leading around 105%, slight negative tracking), a clean grotesque sans for body copy at roughly 16–20px with 1.25–1.45 line height, and small 10–12px italic semibold uppercase eyebrow labels with wide tracking. Body copy is left-aligned in narrow columns; display headlines may centre. Buttons and inputs use asymmetric corner radii (small radius on two opposite corners, roughly double on the other two), giving a cut-corner technical feel.

## §2 Header and waitlist card
A slim top bar overlays the hero: wordmark at left, and News / Store / Careers links at right in small uppercase type. Floating over the opening scene (and repeated in the responsive layout) is a dark translucent waitlist card with a thin warm-grey border, asymmetric corners, and a soft shadow. Inside: a minus-sign toggle at the corner, an italic uppercase eyebrow "Introducing", a 34px uppercase display heading "Anvil Express", one line explaining it is the company's launch service for others, an invitation line "If you want a ride, sign up here.", an uppercase email label, and a row with a paper-white email input (orange hairline border) beside an apricot submit button labelled "Join waitlist" with a right-arrow glyph. On narrow screens the row stacks and the button becomes full width with a minimum 48px height.

## §3 Hero
Full-viewport opening scene: a looping muted background video or still of orbital hardware against a starfield, darkened for legibility, with a poster frame fallback. Over it, an enormous stacked uppercase headline in pale stone: "Powering / Humanity From / the High Frontier", set so wide it nearly touches both edges. Beneath, a short paragraph explains the company is building an orbital power grid for artificial intelligence, combining satellites and rockets to deliver high-performance computing from low Earth orbit over optical links, expanding AI compute beyond the limits of the terrestrial energy grid. Small corner-bracket frames and hairline rules in orange decorate section edges throughout the page.

## §4 Fleet and platform
A dark section introduces the fleet with a giant repeated display word "Longhorn Fleet" and a paragraph whose words are individually wrapped for a staggered reveal: the fleet is the planned constellation of orbital data centres; Anvil is its 1-megawatt satellite platform with four racks of GPUs and six laser links, each targeting 1.2 terabits per second. Below, a three-state deployment diagram labelled "Stowed", "Solar deployment", and "Fully deployed" shows the platform unfolding its solar wings and radiators, presented as a scroll-driven sequence or stepped panels with orange hairline framing.

## §5 Why orbit
A section headed "Fenced In by the Grid" (repeated as a display treatment) argues that Anvil brings solar power, computing, and laser connectivity together in orbit. Keep it typographic: oversized headline, one supporting paragraph, starfield texture background, and generous empty darkness rather than cards or statistics grids.

## §6 Rocket specifications
A light paper-toned section titled "Anvil — Built for Orbit" pairs a tall rocket illustration with specification copy: the vehicle carries its data centre into orbit, where the outer shell opens into radiators and solar wings deploy to power four compute racks; it stands 90 metres tall, with nine engines on the booster and one on the upper stage. A companion block covers Anvil Express, the planned launch service for others, with first launches targeted for 2029. Use bracket-framed spec rows and small uppercase labels; no table chrome, no pricing.

## §7 Ground site and careers
A section headed "Basecamp Yard" explains that getting to orbit starts on the ground: manufacturing and launch operations brought together so the team can build, launch, and fly again. Three columns follow — Build (one engine design serves both stages), Launch (four launch pads and boosters designed for rapid reuse), Recover (downrange booster landings to support reuse). Then a careers block: eyebrow "Join the team", headline "Build the future", copy noting a team of more than 100 building rockets and orbital data centres with a factory in the Pacific Northwest, and an "Explore open roles" link styled as a bracket-framed button.

## §8 Footer
Footer on dark ground: Careers and Media Kit links, a media-kit download line with an agreement note, copyright line for the fictional company dated 2026, Terms and Conditions and Privacy Policy links (placeholder destinations), and a long small-print paragraph of forward-looking-statements legal text in muted warm grey. Keep the legal block dense, left-aligned, and clearly secondary.

## §8A Motion Table
Evidence priority was rendered capture first, then measured styles, then script literals; unobserved motion is marked not recorded and must not be given invented timings.
| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Scroll into view | Headline word spans | Rise and fade in with a slight spring overshoot, staggered by word (delays measured 0–100ms on desktop, up to 3100ms across later mobile sections) | 650ms | spring-like sampled easing with about 2.8% overshoot | rendered capture |
| Scroll into view | Body and label word spans | Rise about 20px while fading in, staggered per word (delays measured 0–620ms) | 300ms | spring-like sampled easing with about 2.8% overshoot | rendered capture plus measured initial state |
| Hover | Navigation and footer links | Link state transition (colour/underline shift) | 200ms | cubic-bezier(0.12, 0.23, 0.5, 1) | rendered capture |
| Scroll | Deployment diagram | Stowed to deployed states progress with scroll | not recorded | not recorded | not recorded |
| Load | Hero background video | Muted looping playback with poster fallback | not recorded | n/a | measured markup |

## Responsive
Breakpoints measured at roughly 1200px, 810px, and 700px. Desktop (1440×900) uses the full-bleed hero, multi-column ground-site row, and side-by-side waitlist input and button. Tablet narrows headline scale and stacks spec copy under imagery. Mobile (390×844) stacks everything in one column: waitlist card full width with stacked input and button, deployment states vertical, three ground-site columns become a single stack, footer links wrap, and display type scales down while staying uppercase and edge-to-edge. Nothing may overflow horizontally at 390px.

## What does not exist
No cookie or consent banner, no popup or modal, no pricing, no testimonials, no customer logos wall, no blog or news grid on the homepage, no search, no account or login, no chat widget, no FAQ accordion, and no secondary pages beyond placeholder links.

## Build
Build a single static page (semantic HTML, one stylesheet, small vanilla script for reveals and the waitlist no-op) or the equivalent in a component framework. Use CSS custom properties for the seven palette values, clamp() for display type, IntersectionObserver for word and heading reveals, and a muted, looping, playsinline hero video with poster. Respect prefers-reduced-motion by disabling reveals and video autoplay. All links point to example destinations; the form must not transmit data anywhere.

## Verify
Check at 1440×900 and 390×844: hero headline fits without horizontal scroll, waitlist card stacks correctly on mobile, deployment labels read in order, careers and footer blocks are present, legal small print is legible, keyboard focus shows a clear orange outline on the input and button, reduced-motion mode leaves all copy visible, and no consent banner or popup appears at any point.
