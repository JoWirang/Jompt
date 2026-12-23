---
title: Halvern — Digital Studio for Brands, Websites and Products
sourceUrl: https://www.bra-ko.com
siteType: Agency & Studio
author: tole
tags: studio, portfolio, dark, motion, editorial
---

# Halvern — Digital Studio for Brands, Websites and Products

## Role

You are a senior front-end engineer and motion designer rebuilding a single, very long studio homepage as a faithful structural replica. The fictional studio is **Halvern**, an independent design-and-technology practice. Everything you need is in this specification: layout, copy, palette, type character, section order, responsive behaviour and measured motion. Build it as one self-contained page with no external assets.

## Goal

Recreate the experience of an award-calibre studio homepage: a dark, near-black canvas with off-white editorial type, a huge word-by-word hero statement, a client wall, animated counters, a six-group capabilities index, a draggable selected-works canvas, three "ways to work with us" paths, a four-step process, a contact call to action, an FAQ accordion and a dense footer. Motion is the product here — reveals are slow, eased and staggered; hovers are magnetic and rolling; a marquee runs continuously. The page should feel engineered, not decorated.

## Rules

- Fictional content only. Use exactly the invented brand, people, projects, numbers and copy given below. Do not introduce real company names, real product names or real social platforms; refer to channels generically ("social profile", "messaging", "email").
- Media are labelled placeholder boxes: flat panels with a centred caption such as `[Project cover — dashboard UI]`, `[Portrait — founder]`, `[Logo — client]`. No external images, no stock URLs, no icon fonts. Draw simple glyphs (globe, arrows, plus signs) as inline SVG strokes.
- No cookie banner, no consent dialog, no newsletter pop-up, no chat widget. Nothing overlays the page except the navigation menus and the contact sheet described below.
- All links are inert placeholders (`#` anchors to section ids, or `mailto:hello@halvern.example`). Email addresses use the `.example` suffix only.
- Colour: use only the seven measured hex values listed in §1. Every other tone must be derived with opacity from those values (for example white at 70% or 12% over the near-black ground). Do not invent additional hex colours.
- Type by character, not by name: a neutral grotesque sans with tight tracking for display, and a slightly warmer humanist sans for UI labels. Use a system sans stack; do not load proprietary fonts.
- Motion timings come only from the measured table in §8A. Where this spec says "not recorded", choose a tasteful value but do not present it as measured. Respect `prefers-reduced-motion`: collapse transitions to near-instant and stop the marquee.
- The page is one long scroll (roughly sixteen thousand pixels tall on desktop). Sections reveal as they enter; nothing is hidden behind a gate, form or intro screen. A small loading percentage may flash in the corner, but content must be usable immediately.
- Keep the custom cursor, magnetic buttons and drag interactions desktop-only; touch devices get plain taps and native scroll.

# Replica Specification

## §1 Palette and type

Measured palette (seven values, no others):

- Ground near-black: `#0b0b0b` — the page background for most sections.
- Pure white: `#fff` — primary text on dark, and the ground of the few light sections (inverted).
- Signal blue: `#3860f6` — links, active states, focus rings, small accents.
- Warm paper: `#f1f0ea` — hero display type and light-section ground tint.
- Pale sky: `#86b9eb` — hero shader/globe accent, used sparingly at low opacity.
- Warm grey: `#70706c` — secondary text, hairlines' labels, captions.
- Live green: `#3ddc84` — the pulsing "available / live" dot only.

Derived tones via opacity: white at 70% for body copy on dark, white at 12% for hairline borders, black at 70% for body copy on light, blue at 15% for hover washes. Radius language: pills are fully round (999px), cards use 10–14px, small chips 8px, images 12px, avatars and dots 50%. Borders are 1px hairlines, never shadows; depth comes from contrast and motion, not elevation.

Type scale (measured character): display hero fluid between about 54px and 59px on wide desktop, tightening to roughly 30px on small screens; section titles clamp from 40px to 65px; lead paragraphs 18–20px; body 15–16px; UI labels 13–15px; micro-labels and eyebrows 11–12px, uppercase, letter-spaced. Headings use weight 500 with tracking around −0.02em and line-height near 1.0–1.1. Numbers in counters are tabular. Eyebrows pair a short index ("003") with a label, separated by generous space.

Layout grid: fluid gutters clamp from 20px to 39px on desktop (18px minimum on mobile). Content is full-bleed with internal padding; there is no centred max-width column — sections stretch edge to edge and align to the gutter. Vertical rhythm is large: section bottom padding clamps roughly 60–76px on desktop, more around the hero and process.

## §2 Header and navigation

A fixed header sits over the dark ground, transparent at the top, gaining a near-black blur backdrop after scrolling. Left: the wordmark "HALVERN" in spaced capitals with a small globe glyph. Centre/right: primary links — Works, Almanac, About us, Capabilities, FAQ — each a rolling-text link (the label duplicates vertically and rolls up on hover, §8A). Two of the items are menu triggers with a small chevron: "For business" opens a panel listing E-commerce, SaaS & Startups, Partner Studios with one-line descriptors; "Almanac" opens Notes, References, Skills, Open Source, the last three tagged "coming soon" with a tiny lock glyph. Right end: a language toggle EN / PT, a live local-time readout ("12:00 PM — Porto Alto"), and a pill "Contact" button, white ground, black text, magnetic on hover.

On mobile the header collapses to wordmark, time, and a burger button labelled "Open navigation". The menu is a full-screen near-black sheet: large links stacked, the two submenu groups expanded inline, language toggle and Contact pill at the bottom. Opening and closing animate opacity and translate (§8A); focus is trapped while open and Escape closes it.

A slim scroll ruler runs down one edge on desktop: a hairline track with a thumb and a tiny percentage readout that counts as you scroll. A coordinates readout ("x: 0 y: 0") follows the pointer in the hero only, in mono micro-type — a playful studio signature. Both are decorative and `aria-hidden`.

## §3 Hero

Full-viewport dark hero. Background: a very subtle animated shader field — slow drifting pale-sky and blue gradients at low opacity with film grain over the near-black ground; if shaders are unavailable, a static radial gradient in the same tones is acceptable. Foreground, bottom-left aligned: an eyebrow row "About Us" with a hairline, then the display statement set word by word, each word its own span for staggered reveal:

"We're Halvern, a studio for design and technology"

Above it, a smaller rotating line cycles the crafts: "Crafting websites, software, products, 3D, brands, UI, and motion" — set as a single quiet sentence, not a carousel control. Below the statement: a magnetic pill "Start a project" (white) and a text link "Scroll" with a downward arrow that nudges gently. Top-right of the hero, a vertical marquee strip or edge label reads "HALVERN — PORTO ALTO → WORLD — est. 2018" in micro capitals. A nominee-style badge placeholder sits at the right edge: `[Award badge — nominee]`, small, monochrome.

Hero words reveal on load: fade plus rise with stagger (§8A). The globe glyph beside "world" in later sections rotates its meridians continuously; in the hero the same glyph appears static in the wordmark.

## §4 About and client wall

Light-on-dark editorial block. Heading: "Companies We've Worked With". Body copy (fictional): "Brands we've worked for, directly, through partner studios or through our parent practice. Halvern is the in-house division dedicated to work at the very highest level. Some of our largest projects are under NDA and can't be shown here." A route line "Porto Alto → World" with the animated globe glyph sits above the copy.

Below, a logo wall: a grid of twelve labelled placeholder cells `[Logo — client]`, each cell hairline-bordered, logo centred at 60% opacity, brightening to full on hover with a background wash. Beside or beneath the wall, a founder card: `[Portrait — founder]` placeholder, name "Marina Halvern", role "Founder & creative director", handle "@marinahalvern", and a paragraph: "Led by Marina Halvern, our studio focuses on creating brands and interfaces that feel unmistakable — built with clarity, character, and enough visual strength to become recognizable at first sight." A "Start a project" pill and two generic social text-links close the block. A date strip reads "// 2018 – 2026".

## §5 Numbers band

A full-width band, inverted to paper ground with near-black type, or kept dark with paper type — either way it must contrast with neighbours. Three animated counters in a row, huge tabular numerals counting up when scrolled into view: "3,120 Days", "180+ Projects", "7 Countries". Under the countries figure, the list in small type: "Portugal, Spain, Germany, United States, South Korea, Canada and the Emirates." A heading above: "From Porto Alto to the world." with the rotating-meridian globe glyph inline before "world", and an eyebrow "In Numbers — Since 2018". Counters animate once; the exact count duration is not recorded, so use a smooth ease-out over roughly a second and a half without claiming measurement.

## §6 Capabilities index

Eyebrow "003 — Our Capabilities". Heading: "From strategy to code, we create brands, products, and digital experiences that move businesses forward." A "Start a project" pill repeats at the section head. Then six capability groups, each a row or card with a title and a wrapped list of services separated by hairlines or middots; rows highlight on hover (background wash, title slides slightly, an arrow appears):

1. Websites & Digital Experiences — Website Strategy & Architecture; Digital Art Direction; Immersive & Interactive Websites; E-commerce Design & Development; WebGL & 3D Experiences; CMS Development; Performance & Conversion Optimization.
2. Brand & Creative Direction — Brand Strategy & Positioning; Visual Identity; Narrative & Messaging; Campaigns & Activations; Rebranding & Brand Evolution; Digital & Physical Applications; Creative Direction.
3. Products & Interfaces — Digital Product Strategy; Information Architecture; User Flows & Journeys; UX/UI Design; SaaS, Dashboards & Platforms; Design Systems; Interface Testing & Refinement.
4. Motion, 3D & Interaction — Motion Branding; Microinteractions; Scroll-Driven Animations; 3D Art Direction; Product Visualization; Campaign Content; Spatial & Interactive Experiences.
5. Technology & Innovation — Technical Direction; Creative Development; Custom Components; Integrations & APIs; Workflow Automation; Internal Tools & Products; Performance & Scalability.
6. Teams & Partnerships — Fractional Creative Direction; Design Partner; Launch Partnerships; Product & Venture Partnerships; On-Demand Creative Development; Open-Scope Projects.

The list ends with a quiet "And more" line. On mobile each group becomes a card in a horizontal snap-scroll rail with a progress thumb under it.

## §7 Selected works canvas

Eyebrow "01 / 06 — Selected Works". Heading: "Products and sites we've put live." Instruction microcopy: "Navigate the canvas by holding and dragging". The works live on a draggable canvas: a wide plane of project cards the visitor pans by drag (desktop) or swipe (mobile), with momentum and soft bounds. Six fictional projects, each card: index number, category tag, name in large type, "Built in …" meta, one-sentence description, cover placeholder, and where relevant a "See it live" link with a green live dot:

1. 01 — Dashboard — "Northbeam Ops" — Built in 1 month — "The operations dashboard for a logistics platform. Volume, revenue and alerts, read in seconds." `[Project cover — dashboard UI]`
2. 02 — Website — "Lingua Coach" — Built in 3 weeks — "An AI language coach that trains the mistakes learners make most, so they stop freezing when they speak." `[Project cover — learning app]`
3. 03 — Dashboard — "Profile Vault" — Built in 1 month — "Hundreds of profiles and proxies, kept calm and legible." `[Project cover — admin table]`
4. 04 — Website — "Meridian Invest" — Built in 3 weeks — "Investing with security and speed, told through a living market map." `[Project cover — market map]`
5. 05 — Website — "Northbeam" — Built in 3 weeks — "A software studio's website: engineering for high-performance markets." `[Project cover — studio site]`
6. 06 — E-commerce — "Golden Hen" — Online ordering — "An ordering store built to taste, with a cart that keeps up." `[Project cover — food store]`

Card names and tags reveal with staggered fade/translate when the canvas first enters (§8A). A closing card invites: "Start a project like this". Dragging must not trigger link clicks; a small movement threshold distinguishes drag from tap. Keyboard users get previous/next buttons and focusable cards in DOM order.

## §8 Ways to work, process, contact, FAQ, footer

**For Business.** Eyebrow tag "For Business". Heading: "Three ways to work with Halvern, each with its own page: what we deliver, how it works and what it takes to start." Three large link rows, each with title, paragraph and "See the page" arrow link, hairline-separated, hover wash and arrow slide:

- E-commerce. "Stores built to measure, in your brand's own identity. From the storefront to checkout, every step is designed to sell, on a custom theme or headless."
- SaaS & Startups. "Digital products, dashboards and AI features, from the first prototype to launch. Design and code in one team, so what gets approved is what ships."
- Partner Studios. "Design and development for studios and agencies, delivered under your name. We work inside your process, under NDA when the project calls for it, and you present the result as yours."

**Process.** Eyebrow "How we work". Heading: "From first call to launch, without surprises." Lead: "Every project follows the same four steps. You always know where it stands, what comes next and what we need from you." Four step panels, each with a big index, a tag chip ("01 — Conversation & discovery"), a short paragraph and a row of keyword chips; panels stack and pin briefly as you scroll on desktop, and simply stack on mobile:

1. Discovery — "We start by listening: the business, the goal and what success means to you." Chips: Kickoff, Audit, Goals, Audience, Scope, Proposal.
2. Design — "We set the direction and design the experience, validating with you at every decision." Chips: Strategy, Identity, Architecture, Journeys, UX/UI, Design system.
3. Build — "The same team that designed it builds it, so nothing gets lost along the way." Chips: Front end, Back end, Integrations, AI, E-commerce, QA.
4. Launch — "We launch, measure and keep evolving together with the product." Chips: Launch, Training, Metrics, Support, AI tuning, New phases.

A progress rail labels the four steps (Discovery / Design / Build / Launch) and fills as panels pass; microcopy "Scroll to continue" with a nudging arrow.

**Contact call to action.** Heading: "Let's shape what's next". Copy: "Tell us where the project stands, what needs to change and where you want it to go. We'll use the first conversation to understand the context and outline the clearest way forward." A large magnetic pill "Get in touch" opens a contact sheet: a modal panel sliding up with a short form (name, email, project type select, message), a submit pill, and a close button. Beside it: "Do you prefer email communication? hello@halvern.example". The form is front-end only; submitting shows a thank-you state in place. No data leaves the page.

**FAQ.** Eyebrow "Questions — Answers". Heading: "Questions before we start?" Eight accordion items, first open by default, plus/minus icon rotating on toggle, answer height animating via grid-rows transition (§8A). Fictional answers, two to four sentences each:

1. What does Halvern do? — design and technology studio; websites, products, stores, AI features; one team for strategy, design, engineering.
2. Who do you work with? — companies along the three paths above.
3. Does the same team design and build? — yes, wireframe to production.
4. Do you work with AI? — when it solves something real; grounded in the client's own material; hands off to a person when unsure.
5. How long does it take, and how is it priced? — proposal after a first conversation; fixed scope or ongoing partnership; some projects live in three weeks.
6. Do you sign NDAs? — yes; largest projects are under NDA and not shown.
7. What happens after launch? — documentation, training, support, measurement, new phases.
8. Is Halvern part of a larger practice? — yes, an in-house division; some client logos come from parent-practice projects.

**Footer.** Dense, dark, hairline-divided columns. Route line "Porto Alto → World" with globe glyph. Columns: Links (Lab, Client Area, Website Usage Manual); Sub-brands (three fictional lab projects with one-line descriptors and handles like @halvernlab); For business (E-commerce, SaaS & Startups, Partner Studios); Almanac (Notes, References, Skills, Open Source); Contact (social profile, messaging, email, support). A giant wordmark "HALVERN" spans the full width at the very bottom, cropped slightly by the viewport edge, with footer lines animating in on entry. Legal row: "© 2026 Halvern · Parent Practice Lda." plus Privacy and Cookies text links (inert). A marquee strip above the footer repeats "HALVERN — PORTO ALTO → WORLD — " continuously (§8A).

## §8A Motion Table

Measured motion only. Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not listed here is "not recorded" — implement tastefully, never cite an invented millisecond figure as measured.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Hero words on load | fade + rise, staggered per word | 880ms base (fast variant 420ms, slow 1250ms) | cubic-bezier(0.16, 1, 0.3, 1) | measured stylesheet tokens + rendered |
| Section reveals on scroll | opacity + translate | 620ms | cubic-bezier(0.16, 1, 0.3, 1) | rendered, both viewports |
| Reveal companion fade | opacity | 360ms | ease | rendered, both viewports |
| Rolling nav/link labels | translateY roll of duplicated label | 320ms | cubic-bezier(0.65, 0, 0.35, 1) | rendered, dominant desktop transition |
| Case card name reveal | fade + rise | 520ms | cubic-bezier(0.16, 1, 0.3, 1) | rendered snapshot |
| Case card tags reveal | fade, 30ms delay after name | 260ms | ease | rendered snapshot |
| Generic hover transitions | background-color, border-color, color | 200–260ms | ease | measured stylesheet + rendered |
| Button/pill hover | scale / translate micro-shift | 240ms | cubic-bezier(0.34, 1.56, 0.64, 1) spring overshoot | measured stylesheet |
| Menu panel open/close | opacity + translate | 420ms | cubic-bezier(0.22, 1, 0.36, 1) | measured stylesheet |
| FAQ answer expand | grid-template-rows + opacity | 500ms | cubic-bezier(0.16, 1, 0.3, 1) | rendered |
| Marquee strip | continuous horizontal loop | 38000ms per cycle | linear | rendered, both viewports |
| Live dot pulse | opacity/scale breathing | 1800ms loop | linear | rendered |
| Scroll hint nudge | small translateY oscillation | not recorded | ease-in-out character | rendered keyframes, duration not recorded |
| Globe meridian rotation | SVG meridian paths cycling | 1600ms loop | linear | rendered snapshot |
| Curtain/page transition | full-screen wipe | 1250ms | cubic-bezier(0.87, 0, 0.13, 1) | measured stylesheet tokens |
| Magnetic buttons | pointer-follow translate with spring return | not recorded | spring character | script behaviour, timing not recorded |
| Draggable works canvas | pan with momentum | not recorded | — | script behaviour, timing not recorded |
| Counter count-up | numeric interpolation | not recorded | ease-out character | observed behaviour, timing not recorded |
| Custom cursor | scale states via custom property | 160–220ms | ease | rendered transitions |

General motion character: long, soft ease-outs (the 0.16/1/0.3/1 curve dominates), durations clustered at 200–260ms for hovers, 420–700ms for reveals, 880–1250ms for hero and curtain moments. Reduced-motion: transitions collapse to effectively instant and loops stop.

## Responsive

Breakpoints that matter (measured): around 1350px the desktop composition compacts (gutters, hero size and header padding shrink fluidly above it up to a 1514px reference, then authored sizing takes over toward 1920px); at 1200px multi-column rows tighten; at about 810px the layout switches to the mobile composition — burger navigation, stacked sections, capability cards become a snap rail, works canvas becomes swipeable full-width cards, process panels stack without pinning, counters stack or go two-plus-one; at 767px and 480px type and gutters step down again (gutter floor 18px, section titles near 30px); at 360px micro-labels shrink and the time readout may hide. The hero statement wraps to three or four lines on phones with the same word stagger. Nothing may overflow horizontally except the intentionally cropped footer wordmark and the marquee. Tap targets are at least 44px on touch.

## What does not exist

- No cookie/consent banner, preferences dialog or tracking notice of any kind.
- No real brand, client, person, project, platform or award names — everything is the fictional Halvern content above.
- No external images, fonts, videos or embeds; only labelled placeholder boxes and inline SVG glyphs.
- No working backend: form, language toggle and links are front-end states only. The EN/PT toggle may swap a few labels but must not navigate away.
- No pricing tables, testimonials carousel, blog grid or team directory beyond the founder card.
- No autoplay sound, no scroll-jacking that blocks native scroll (the works canvas and process pinning must release cleanly), no intro gate that hides content.

## Build

Single-page build, semantic landmarks (header, nav, main, section with aria-labelledby, footer). Use CSS custom properties for the seven palette values and the three duration tokens (420ms / 880ms / 1250ms) and easing curves from §8A so motion stays consistent. IntersectionObserver drives reveals and counters; requestAnimationFrame drives magnetic buttons, cursor and canvas momentum, all disabled under reduced-motion or coarse pointers. The FAQ uses real buttons with aria-expanded and region answers. The contact sheet is a dialog with focus trap and Escape to close. Keep the shader background optional and cheap: pause it off-screen, cap device pixel ratio, and fall back to a static gradient. All placeholder boxes share one component style: hairline border, 12px radius, centred caption in warm grey micro-type, subtle diagonal texture optional.

## Verify

- Palette audit: exactly the seven hex values from §1 appear in the stylesheet; all other tones are opacity derivatives.
- Leakage audit: search the built page for any real-world brand, person, place or platform names — none may appear; the only email domain is `.example`.
- Motion audit: every duration/easing in code matches a row of §8A or is clearly an unrecorded tasteful choice; marquee loops at 38000ms linear; hero stagger uses the 880ms base token.
- Interaction audit: menus open/close with keyboard, FAQ toggles with aria state, contact sheet traps and releases focus, works canvas drags without firing link clicks, counters run once.
- Responsive audit: check 1440×900, 1024, 810, 390×844 and 360 widths — no horizontal scroll, burger below the mobile breakpoint, tap targets ≥44px.
- Reduced-motion audit: with the preference set, reveals are instant, marquee and pulses stop, cursor and magnetic effects disable, and all content is visible without scrolling animations.
