---
title: Northdot Studio — One-Person Creative Developer
sourceUrl: https://miscstudio.nl/
siteType: Agency & Studio
author: tole
tags: portfolio, creative developer, dot field, process dial, pricing
---

# Northdot Studio — One-Person Creative Developer

## Role

You are a senior front-end engineer and interaction designer rebuilding a single-page studio site for a fictional one-person creative-development practice. The page sells one promise — the same person designs, builds and secures the site — through a calm, dot-based visual system, a pinned process dial, a rotating ring of project screens, fixed-price packages, a journal list, an FAQ and a contact form. Build it as one self-contained page with semantic HTML, one stylesheet and vanilla JavaScript. Canvas or WebGL may be used for the dot fields; everything else is DOM and CSS.

## Goal

Recreate the layout, rhythm, copy structure and motion of the reference homepage using entirely fictional branding, people, projects and prices. The result should feel like a quiet, confident portfolio: near-white and pale-grey surfaces alternating with near-black and one saturated-blue section, huge tightly-tracked grotesque headlines, small uppercase eyebrows with a blue dot, pill buttons, rounded panels, and a single material — a field of tiny dots — reused for the logo mark, section seams, process icons and project screens.

## Rules

- Fictionalise everything: brand, person, town, clients, projects, journal posts, prices and contact details are invented below; use them as written and add no real-world names.
- No cookie or consent banner of any kind.
- No external images, fonts or libraries are required; media areas are labelled placeholder boxes with the dot pattern drawn in CSS or canvas.
- Email and links use `.example` domains only, for example `hello@northdot.example`.
- Respect `prefers-reduced-motion`: reveals, marquee, dial and orbit become static or instant.
- Motion timings come only from the motion table in §8A; where it says "not recorded", choose a tasteful value and do not claim it was measured.
- Keep the page fully usable with JavaScript disabled: content visible, form fields present, work list readable as a grid.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as listed:

- Ink `#111111` — primary text on light surfaces, dark button fills.
- Paper `#f5f5f5` — pale section canvas and panels on white.
- White `#ffffff` — light canvas, text on dark and blue.
- Void `#141414` — near-black section canvas (process and footer areas).
- Graphite `#6a6a6a` — mid-grey section canvas; its panels sit one step darker.
- Accent blue `#0022ff` — the single saturated colour: primary buttons, dots, links, the pricing highlight and one full-bleed blue band.
- Live green `#4ade80` — only the small "available" status dot and its breathing ring.

Supporting neutrals are derived, not new hues: soft ink is a mid grey for secondary copy, hairlines are ink or white at roughly 12–25% opacity, form fields are ink or white at roughly 5–10% opacity, and the accent deepens slightly on hover. Error states use a red border on a pale red field; describe those in words rather than adding more swatches.

Type is one grotesque sans throughout — a neutral, slightly condensed grotesk with tight tracking: headings at about −0.05em, body copy at about −0.02em. No serif, no mono except tabular numerals for counters and indexes. Scale (fluid, clamp-based): mega display roughly 56–120px for the work headline and closing wordmark; display roughly 48–81px for section headlines; narrative roughly 28–40px for the large intro statement; title roughly 24–30px for card and menu-link headings; heading 20px; body 16px; button about 17px; caption 12px uppercase for eyebrows, indexes and meta. Line-height is tight on display text (about 0.95–1.05) and comfortable on copy (about 1.5).

Layout tokens: page container max about 1720px; side gutter fluid from 24px to 48px; section spacing steps built from the gutter; card radius equals the gutter (24–48px), inner "well" radius slightly smaller, media radius 12px, buttons and chips fully pill-shaped. A faint film-grain overlay and a dot-grid texture (2px dots on a 24px grid at low opacity) sit over surfaces.

## §2 Header and menu

Fixed header, transparent over the hero, gaining a soft backdrop blur and hairline as the page scrolls. Left: the wordmark in bold grotesque with a small blue dot-tile logo mark. Centre or right: a status pill — green breathing dot plus "Available for new projects" — a local-time readout ("--:-- in Rotterdam" style, fictional town), and two pill controls: "Contact" and a "Menu" button. On narrow screens the status and time collapse away, leaving wordmark, Contact and Menu.

Menu opens as a dialog: dimmed, blurred backdrop (about 6px blur) and a right-aligned rounded panel, max about 480px wide, near-black at roughly 88% opacity with a strong backdrop blur. Panel top row: small uppercase "Menu" label and a circular close button that rotates 90 degrees on hover. Links are numbered rows — index "01"–"06", large title-size label, arrow at the right — for Studio, How it works, Work, Pricing, FAQ and About; the current page carries a small blue dot. A soft highlight block slides behind the hovered row. Footer of the panel: availability line and two social text links. Links stagger in on open (see §8A).

## §3 Hero

Full-viewport light section. Background: a canvas field of tiny dots forming the studio's logo mark, gently reacting to the pointer; dots near the cursor brighten or drift, then settle. Top meta row under the header: availability pill, fictional town and country, live local time. The headline sits anchored to the foot of the hero, spanning most of the width: a short statement in display type, for example "Every pixel matters." followed by a second line "A creative developer who designs, builds and secures your website." Below or beside it, an offer row: primary blue pill "Start a project", a quiet text note "Free intro call · No obligation", and a secondary outline pill "See the work" with a small arrow that swaps on hover. A giant spaced wordmark strip ("N O R T H D O T" style, letterspaced, outlined or dot-rendered) runs along the bottom edge, partially cropped. Headline lines rise from masked rows on load after the intro (see §8A); hero elements fade-rise with staggered delays.

Intro: on first load a brief glass-tile reveal plays — a droplet-like rounded tile lands centre-screen holding the white mark, then settles into the flat blue logo tile and the page is revealed, with panels shuttering away. Keep it under about two seconds, skippable, with a hard failsafe that hides it after 4s even if scripting stalls. If you cannot reproduce the glass effect, a simple blue tile scaling down into the header mark is an acceptable stand-in; do not block content behind it.

## §4 Approach

Paper-grey section. Eyebrow "Approach" with blue dot, then a narrative-size statement: "Every pixel matters. I design it, build what I design and check the security along the way. One person from first sketch to launch, so nothing gets lost in a handover." Below, a two-column block: left, a portrait placeholder box (labelled "Portrait placeholder — studio founder") with the heading "One person. From first sketch to launch." and a short paragraph introducing the fictional founder, plus an outline pill "More about me"; right, a 2×2 grid of principle cards. Each card: index number, title-size heading with a full stop, two-sentence copy, and a small line icon that draws itself when the card reveals. The four principles: system architecture planned before coding; security built in, not bolted on; UX starting with the person; fixed price agreed before work starts. Under the grid, a tools strip: heading "The tools. Picked for the job, not the trend." and an infinite marquee of tool names (frameworks, design and hosting tools, fictionalised or generic) separated by blue dots, duplicated once for a seamless loop.

## §5 Process dial

Near-black section, pinned while scrolling. Eyebrow "How it works", display headline "From first call to launch.", and a counter "01 / 05". Three columns on desktop: left, a large number dial that rotates as steps change, the active numeral sharp and neighbours dimmed; centre, the five steps rising through a masked column — the centred step is sharp, steps above and below blur and fade; right, a dot-field canvas that reforms from one step's icon into the next (phone, document, pen, code brackets, rocket shapes drawn in dots). Steps: 01 Intro call, 02 Scope & quote, 03 Design, 04 Build, 05 Launch & support — each with a short paragraph and three small tag chips. Scrolling drives the sequence; clicking a numeral jumps to that step. On mobile the pin is released and steps stack as a simple list with the dial reduced to the counter. Exact scroll-to-step mapping is not recorded; make it smooth, one step per viewport-height of scroll, and never trap the page.

## §6 Work orbit

Light section. Eyebrow "Selected work", counter "01 / 07", mega headline "Made with care. Built to last." and a one-line intro: client sites, sales sites, a data story and a hackathon build, each with a case study. The centrepiece is a ring of curved project screens seen from inside: a canvas or CSS-3D stage where seven project panels sit on the inside wall of a cylinder, the active panel centred and legible, neighbours curving away and dissolving into dots at the edges. Scrolling through the pinned section turns the ring; it can also be dragged or flicked, and previous/next arrow buttons plus arrow keys step one project at a time. A caption row under the stage shows the active project's fictional title and tag (for example "Harbour Bakery — Client website · 2026", "Northwind OS — Client website · 2026", "Day Ledger — Sales site · 2026", "River Gauge — Data visualisation · 2026", "Studio Academy — Sales site · 2026", "Orbital Lab — Hackathon · 2026", and a final "Your project. Could be next." panel with a "Start a project" pill). Below the stage, the same projects appear as a plain accessible grid list of cards — media placeholder box, title, tag, "View case study" link with a plus icon that rotates 90 degrees on hover — so the content never depends on the orbit. Panel artwork is placeholder boxes with dot patterns and a label; no real screenshots.

## §7 Pricing, journal, FAQ

Pricing on paper: eyebrow "Pricing", headline "Choose. Your project." with the intro "One fixed price per project, agreed before any work starts." Three cards. Small project "From €1,800 /project" — landing page or small site, up to five pages, responsive, fast and accessible, two feedback rounds, launch and one week of support. Larger project, visually highlighted (blue or ink panel, badge "Research to launch") "From €4,500 /project" — everything in small plus research and flows, design system, CMS and APIs, animation work. Custom project "On request" — scope worked out together, fixed quote before anything starts, no obligation. Each card has a checklist whose ticks pop in staggered on reveal, and a full-width pill CTA. A closing line offers a free intro call for anything that fits neither package.

Journal on white: eyebrow "Journal", headline "Notes. From the work.", an "All posts" pill, and three post rows or cards with dot-pattern cover placeholders, category chip, date and reading time, and a fictional title each (a framework retrospective, a commerce-platform explainer, a security hardening guide). Rows lift or shift their arrow on hover.

FAQ on paper: eyebrow "FAQ", headline "Your questions. My answers.", a note that unlisted questions can go in the form below with a same-day reply, and grouped accordions under three group headings — How it works, Pricing, Launch & after — two questions each, covering how a project starts, who you work with, design input, cost, fixed pricing, self-editing via CMS, post-launch support, and phone/security testing. Accordion panels expand smoothly; only one open per group is fine. Exact accordion timing is in §8A where measured.

## §8 Contact and footer

Contact section, split layout. Left: eyebrow "Contact", headline "Another question? Let's talk.", copy promising a same-day reply, and a meta list — availability with green dot, "Reply the same day", fictional town. Right: the form on a white rounded panel. Fields: first name, last name, work email, company name, a project-size select (small, larger, not sure yet), a message textarea, and a service picker of three selectable option cards (UX design, web development, not sure yet) with short descriptions. Submit is a blue pill "Send message" with an animated state sequence — sending dots, then a success ring and tick with "Message sent" — and an error shake with red field styling if validation fails. The form is front-end only; on submit, simulate the states and show a note that messages go to `hello@northdot.example`.

Closing band in accent blue: "This is where the page ends. Your project starts here." with white primary pill "Start a project", the no-obligation note, and an outline "See pricing" pill; the giant dot wordmark closes the band. Footer on near-black: wordmark, one-line descriptor "Design, build and secure. A small studio in the Netherlands." (fictionalise the country if you prefer), availability line, and four link columns — Explore (numbered section links), Services, Projects, Elsewhere (social and award-site text links) — then a bottom row with copyright for the fictional founder, year, and a fictional registration number. Seam transitions between sections use the dot field: dots thin out and reform across the boundary rather than a hard edge, where feasible.

## §8A Motion Table

Rendered capture evidence (desktop 1440×900 and mobile 390×844, scroll + hover + menu click): 865 started animation events on desktop and 477 on mobile before exclusions. Excluding loader/intro artefacts (intro zoom, four shutter panels, intro failsafe) and the three sending-dot spinner events in each viewport leaves 856 genuine started events on desktop and 468 on mobile. No consent UI was present or clicked. Rendered durations confirmed the measured values below, including marquee 38000ms, breathe 3600ms, tick-pop 550ms with 350–630ms delays, link-in 600ms staggered 80–305ms, panel-in 500ms, arrow-swap 550ms, ping 1200ms after 200ms, caption-in 500–600ms on work captions, and wordmark letter rise 1600ms with 1350–2100ms delays.

Measured CSS/JS motion (homepage stylesheet and scripts only; consent, loader and spinner artefacts excluded from genuine counts):

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Intro glass tile | Droplet tile lands, holds mark, settles to flat logo; shutter panels leave | intro zoom 1500ms; shutter 1000ms after 1050ms delay; failsafe hide at 4000ms | cubic-bezier(.76, 0, .24, 1) |
| Page load | Hero elements | Fade-rise 16px, staggered 90ms per item after intro delay | 1000ms | cubic-bezier(.22, 1, .36, 1) |
| Scroll into view | Reveal blocks | Fade + rise 24px, stagger 80ms per index | 900ms | cubic-bezier(.22, 1, .36, 1) |
| Scroll into view | Masked headline lines | Lines rise from 105% offset, 90ms stagger | 1000ms | cubic-bezier(.22, 1, .36, 1) |
| Scroll into view | Principle card icons | Line icons draw via stroke offset, 350ms delay | 1600ms | cubic-bezier(.22, 1, .36, 1) |
| Scroll into view | Pricing checklist ticks | Tick pops from scale 0 / −45°, delays 350–630ms in 70ms steps | 550ms | cubic-bezier(.2, 1, .25, 1) |
| Scroll into view | Eyebrow dot | Expanding ping ring, 200ms delay | 1200ms | cubic-bezier(.22, 1, .36, 1) |
| Continuous | Availability dot | Breathing ring | 3600ms, infinite | ease-in-out |
| Scroll into view | Work captions | Fade, rise 0.6em, unblur | 500–600ms | cubic-bezier(.22, 1, .36, 1) |
| Page load | Giant wordmark letters | Rise from masked row, staggered delays 1350–2100ms | 1600ms | cubic-bezier(.22, 1, .36, 1) |
| Continuous | Tools marquee | Translate −100% loop | 38000ms, infinite | linear |
| Continuous | Gradient headline text | Background drift | 10000ms, infinite alternate | ease-in-out |
| Continuous | Button sheen | Highlight sweep | 3800ms, infinite | linear |
| Hover | Primary/outline pills | Fill wipe via clip-path; arrow swap 550ms | 420ms wipe | cubic-bezier(.2, 1, .25, 1) |
| Hover | Menu close button | Rotate 90° | 400ms | cubic-bezier(.22, 1, .36, 1) |
| Hover | Menu row highlight | Highlight slides/resizes to row | 240ms; opacity 120ms | cubic-bezier(.165, .84, .44, 1) |
| Hover | Menu link label | Nudge 6px right | 300ms | cubic-bezier(.22, 1, .36, 1) |
| Menu open | Backdrop | Dim + blur to 6px | 400ms | cubic-bezier(.22, 1, .36, 1) |
| Menu open | Panel | Fade, drop −12px, scale .96 to 1 | 500ms | cubic-bezier(.32, .72, 0, 1) |
| Menu open | Links | Fade-rise 12px, staggered | 600ms | cubic-bezier(.22, 1, .36, 1) |
| Hover | Work card plus icon | Rotate 90° | not recorded | not recorded |
| Scroll (pinned) | Process dial | Dial rotates, steps rise/blur, dot icon reforms | not recorded (scroll-driven) | not recorded |
| Scroll / drag / keys | Work orbit ring | Ring turns one project per step | not recorded (scroll/drag-driven) | not recorded |
| Pointer move | Hero dot field | Dots react around cursor, settle after | not recorded | not recorded |
| Click | FAQ accordion | Panel expands/collapses | not recorded | not recorded |
| Submit | Send button | Sending dots 1200ms loop; success ring 1000ms after 250ms; error shake 450ms | as listed | ease-in-out / cubic-bezier(.22, 1, .36, 1) |
| Page transition | Outgoing/incoming page | Scale to .85 with 24px radius, slide | leave 900ms; arrive 1200ms | cubic-bezier(.76, 0, .24, 1) |
| Small UI | Colour/background hovers | Fast state changes | 140ms | cubic-bezier(.22, 1, .36, 1) |
| Small UI | Base transitions | Transform/gap/border changes | 240ms | cubic-bezier(.22, 1, .36, 1) |

Smooth scrolling is eased (a lerp-based scroller with about 1150ms duration literal in script); anchor jumps animate over about 1100ms. Equaliser-style bars in one decorative element bounce at 690–1070ms per bar. Anything not listed above was not observed and is not recorded.

## Responsive

Breakpoints measured in the stylesheet: 40rem (640px), 48rem (768px), 64rem (1024px), 80rem (1280px) and 90rem (1440px), with hover-capability queries separating pointer and touch behaviour. Below 768px: header collapses to wordmark, Contact and Menu; hero headline stacks above the offer row; approach cards go single-column; the process dial unpins into a stacked step list; the work orbit keeps its stage but captions and arrows move below it and the grid list becomes one column; pricing cards stack with the highlighted card first or in natural order; the contact split becomes one column with the form full-width; footer columns wrap two-by-two. Between 768px and 1024px (tablet, breakpoint-inferred rather than separately observed): two-column grids hold, the dial keeps three columns in compressed form, pricing may show two cards plus one full-width. Rendered capture evidence (desktop 1440×900 and mobile 390×844, scroll + hover + menu click): 865 started animation events on desktop and 477 on mobile before exclusions. Excluding loader/intro artefacts (intro zoom, four shutter panels, intro failsafe) and the three sending-dot spinner events in each viewport leaves 856 genuine started events on desktop and 468 on mobile. No consent UI was present or clicked. Rendered durations confirmed the measured values below, including marquee 38000ms, breathe 3600ms, tick-pop 550ms with 350–630ms delays, link-in 600ms staggered 80–305ms, panel-in 500ms, arrow-swap 550ms, ping 1200ms after 200ms, caption-in 500–600ms on work captions, and wordmark letter rise 1600ms with 1350–2100ms delays._RESPONSIVE

## What does not exist

No cookie or consent banner. No blog article pages, case-study pages, about page or any second route — this is one page with in-page anchors only. No real photography, client logos, testimonials, star ratings or award badges. No e-commerce, cart, checkout, login, search, newsletter signup, chat widget, video, audio or map. No dark-mode toggle; dark sections are fixed design surfaces. No language switcher. The contact form sends nothing anywhere real.

## Build

Build one page: header with menu dialog, hero with dot canvas and intro tile, approach with principle cards and tools marquee, pinned process dial, work orbit with accessible grid fallback, pricing, journal, FAQ accordions, contact form with simulated states, blue closing band and footer. Use semantic landmarks, skip-to-content link, visible focus rings, aria labels on icon buttons, and alt-free decorative canvases marked aria-hidden. Placeholder media are labelled boxes with the dot pattern and the project or post name. Keep all copy fictional as specified; the only contact address is `hello@northdot.example`.

## Verify

Check at 1440×900 and 390×844: header collapses correctly; menu opens, staggers and closes with Escape; hero headline and offer row fit without overlap; reveals fire once and content is visible without JavaScript; marquee loops seamlessly; process dial advances through all five steps and releases the pin; orbit steps through seven projects by scroll, drag, buttons and arrow keys, and the grid below lists the same seven; pricing ticks pop in; FAQ accordions expand; form validation, sending and success states show; no horizontal scrollbar; reduced-motion renders a calm static page; and no real brand, person, client or domain name appears anywhere in the build.
