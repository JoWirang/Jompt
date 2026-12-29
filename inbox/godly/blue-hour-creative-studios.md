---
title: Emberline Atelier — Handcrafted Web and Growth Studio
sourceUrl: https://theblue-hour-studios.vercel.app
siteType: Agency & Studio
author: tole
tags: agency, scrapbook, polaroid, dark, portfolio
---

# Emberline Atelier — Handcrafted Web and Growth Studio

## Role

You are a senior front-end engineer and visual designer building a single-page marketing site for a fictional artisanal web and growth studio. Reproduce the structure, density, scrapbook character, and interaction behaviour described below with entirely invented branding, clients, copy, and imagery placeholders. The result should feel hand-assembled: kraft paper, instant-photo cards, washi tape, handwritten annotations, a hanging pull-cord bulb that switches the theme, and warm amber light on a near-black espresso ground.

## Goal

Build one long homepage that sells bespoke websites, commerce builds, operational software, and growth campaigns. A visitor should understand within the first viewport that the studio hand-crafts digital storefronts, see proof in the form of tilted instant-photo project cards, browse ten service disciplines, inspect six flagship projects in a modal, scan a studio timeline and partner wall, see a social-reel panel, and finish at a brief-reservation section and a rich footer. Every call to action leads either to an in-page anchor, the project modal, or a clearly fictional placeholder link.

## Rules

- Use only the fictional names, clients, places, statistics, and copy invented in this specification. Do not copy any real studio, client, person, handle, or location name from anywhere else.
- All email addresses and outbound links must use the `.example` suffix, for example `hello@emberline.example` and `https://emberline.example/rate-card`. Never use a real domain.
- Media are labelled placeholder boxes: a warm gradient panel with a centred caption such as `[Placeholder: fragrance bottle on stone plinth]`. Do not hotlink photographs, logos, icons from a CDN, or stock imagery. Draw simple icons as inline SVG or CSS shapes.
- Colours outside the seven measured hex values in §1 must be described in words and derived by tinting or shading those seven. Do not introduce a second accent hue; the only saturated colour is amber-orange, with a small green used solely for the live-status dot.
- Type is specified by character only: a loose handwritten script for display headings and annotations, a chunky marker hand for stamps and labels, a geometric sans for sub-headings and buttons, a humanist sans for body copy, and a monospace for kickers, counters, and technical labels. Use locally available fallbacks in those families; do not name or load a proprietary typeface.
- No cookie banner, consent dialog, newsletter pop-up, chat widget, or age gate of any kind.
- The page must remain fully readable with JavaScript disabled: reveal-on-scroll states must be applied by script, not baked into the markup as permanently hidden content.
- Respect `prefers-reduced-motion`: disable reveal transforms and ambient loops, show all content immediately.
- Interactive elements need visible focus states, real buttons for actions, and alt-style labels on placeholder media.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only:

- Espresso near-black `#100E0C` — page ground in the dark theme, header ground, footer ground.
- Warm paper white `#FFFDF9` — instant-photo card stock, notepad sheet, light-theme cards, primary text on dark.
- Kraft cream `#EFE6D5` — light-theme ground, discipline-section paper, tape-adjacent panels.
- Amber orange `#E88D38` — primary accent: buttons, kickers, handwritten highlights, bulb glow, hover states.
- Deep amber `#D97724` — accent for text on paper, pressed states, small labels needing contrast.
- Roasted brown-black `#231A12` — primary text on paper, light-theme headings.
- Cocoa brown `#5C4B3A` — secondary text on paper, captions, muted labels.

Everything else is a tint or shade of these: elevated dark cards are espresso lightened slightly; borders on dark are paper white at low opacity; borders on paper are kraft darkened; shadows are warm black at varying opacity; the live dot is a plain green described in words; washi tape is translucent pale cream.

Type scale and character:

- Handwritten script, bold, very large for the hero headline: fluid between roughly 3.2rem and 4.8rem, tight leading, sentence case with amber highlighted words. The same hand at about 1.85rem for kickers above section headings, and at 1.1–1.3rem for photo captions, margin notes, and the scroll cue.
- Marker hand for stamped badges, the rotated seal text, and short emphatic labels, uppercase with slight letter spacing.
- Geometric sans, semibold, for card titles, footer column titles, modal headings, and button labels.
- Humanist sans, regular to semibold, 0.88–1.05rem for body copy, card descriptions, and navigation.
- Monospace, 0.7–0.8rem, uppercase, letter-spaced, for eyebrow labels, project codes such as `PRJ // 01`, status lines, and stat captions.

Layout constants: content container maximum width 1240px with 1.5rem side padding (0.85rem on small phones); small corner radii (about 3–8px on cards, fully pill-shaped buttons and chips); deep soft shadows under photo cards that deepen on hover.

## §2 Intro overlay

On first load, show a brief darkroom-style intro over the espresso ground: a centred instant-photo card containing a simple amber emblem placeholder, a slowly rotating circular seal ring of stamped text around it, a handwritten tagline underneath, and a thin progress bar with a percentage counter in monospace. The card gently floats and tilts; the emblem softly pulses. The overlay fades out once loading completes and must never trap the visitor: cap its lifetime, remove it from the accessibility tree after dismissal, and skip it entirely under reduced motion or when scripting is unavailable. Do not gate any content behind interacting with it.

## §3 Header and pull-cord bulb

A sticky header sits at the top with a translucent espresso ground, a backdrop blur, a hairline bottom border, and about 0.85rem vertical padding. Left: a small square logo placeholder beside a two-line wordmark, `EMBERLINE` over `ATELIER STUDIO` in small spaced capitals. Centre/right: navigation links Home, Disciplines, Works, Pricing, Social, About, Contact in humanist sans; the active or hovered link turns paper white (roasted brown-black in the light theme) while inactive links stay muted. Right: a pill outline button `Reserve a Brief` that fills amber on hover, lifts 2px, and gains an amber shadow; a small circular social icon button beside it.

Hanging from the top-right, overlapping the header edge, is the signature fixture: a cord, a glowing amber bulb drawn in SVG, and a small rotated handwritten tooltip reading `Pull me!`. The whole assembly sways gently like a pendulum. Clicking or dragging the bulb downward toggles between the dark espresso theme and the light kraft theme, persists the choice for the next visit, and plays a short elastic bounce on release. On hover the bulb glow intensifies and the tooltip straightens and scales slightly. On narrow screens the fixture shrinks, the tooltip disappears, and it tucks away while the mobile menu is open.

Below the header content, a thin status strip in monospace reads like a studio noticeboard: a pulsing green dot, `OPEN • 2 BUILD SLOTS THIS QUARTER`, and a fictional city pairing such as `PORTO • LISBON`. Keep it one line, truncating gracefully on phones.

## §4 Hero

The hero is a two-column grid, roughly 1.15fr to 0.85fr with a 3.5rem gap, vertically centred, over the espresso ground with a warm radial amber glow toward the right and a soft vignette. Faint string lights arc across the top, swaying almost imperceptibly, and a few hand-drawn sketch doodles float at the corners on wide screens only.

Left column, top to bottom:

1. A monospace kicker chip: `// 100% handcrafted stack` with a small latency-style tag `<edge_latency: 180ms />` and `Est. Porto & Lisbon` — all fictional flavour text.
2. A handwritten kicker in amber, `More than a Studio`, above the headline.
3. The headline in huge handwritten script across three lines: `Good Code.` / `Great Design.` / `Iconic Brands.` with one word per line picked out in amber or underlined with a hand-drawn stroke.
4. A paragraph in muted humanist sans: the fictional studio bridges full-stack engineering with brand marketing, delivering bespoke storefronts, mobile architectures, and high-return campaigns.
5. A row of three actions: a solid amber pill `Explore Our Crafts`, an outline pill `Reserve a Brief`, and a quiet text link `Rate Card (PDF)` pointing to a `.example` placeholder. Underneath, a small social line: `@emberline.atelier | Watch Studio Reel →` as a placeholder link.
6. A stat row of four figures with monospace captions: `50+ Shipped Builds`, `10M+ Social Reach`, `4.8X Average Return`, `99.9% System Uptime`. Separate them with hairlines; figures in paper white, captions muted.
7. A guarantee strip: a kraft-paper note card, slightly rotated, headed `Studio Guarantee` in marker hand, listing six short promises in two columns — bespoke code, no page-builder bloat, high-return commerce, sub-second edge latency, one year of maintenance, direct founder onboarding — each with a tiny check mark.
8. A scroll cue at the bottom: handwritten `Scroll to Explore Studio`, a small mouse outline with a travelling wheel dot, and a bouncing chevron.

Right column: a notepad sheet, paper white, lightly rotated, held by a paperclip graphic at the top and washi tape at one corner. On it, a handwritten heading, a short checklist of what a build includes, a rotating circular seal stamp overlapping one corner, and a signature-style scrawl. Behind the notepad, three instant-photo placeholder cards peek out at angles — left, right, and bottom-left — each with a caption such as `Velvet Fern • Fragrances` and an `Inspect →` hint. Hovering the notepad cluster fans the backing photos outward; hovering one backing photo directly pops it to the front, straightens it, scales it up, deepens its shadow, zooms its placeholder image slightly, and reveals a small `LIVE` badge. Clicking a backing photo opens the project modal (§9). A handwritten hint near the cluster reads `Click a photo to inspect!`.

## §5 Disciplines

A kraft-paper section. Header row: monospace eyebrow `01 // Handcrafted Core Services`, handwritten kicker, heading `Explore Our Disciplines` in script, and a paragraph explaining ten specialised disciplines under one roof, from automation pipelines and QR ordering to clinic booking, enterprise systems, and viral growth.

Below, a grid of ten discipline cards, five columns on desktop. Each card is paper white with a kraft border, 8px radius, centred content, generous padding, and a soft shadow: a simple line icon in a tinted circle, a geometric-sans title, and a two-word descriptor in muted text. The ten fictionalised disciplines: Web & SaaS — Bespoke Code; Commerce & Apps — Mobile & Direct-to-Consumer; QR Food Ordering — Tableside & Kitchen Tickets; Clinic Automation — Booking & Queues; AI Pipelines — Agents & Workflows; Enterprise Systems — Fleet, HR & Portals; Social & Ads — Reels & Paid Social; Search Growth — Top Rankings; Brand & Visuals — Logos & Collateral; Access & Cameras — Biometric & Surveillance. Cards lift 5px and deepen their shadow on hover, and act as buttons that scroll to the contact section.

## §6 Flagship works

Back on the espresso ground. Header: handwritten kicker `Today's Flagships`, script heading along the lines of `Fresh builds, client favourites`, and a `Browse All 20+ Archive` link. Then a grid of six instant-photo project cards, three columns on desktop, each card paper white with the classic thick bottom chin, a slight individual tilt alternating direction, washi tape at the top, and a deep shadow. Card anatomy: a category eyebrow in monospace, `PRJ // 0N` code, placeholder photo area, handwritten title, a two-to-three-line description, two or three technology chips, and an `Inspect Plan` button with a small circular live-link button beside it.

Invent six projects in the same spirit, for example: a minimalist luxury fragrance storefront with a scent finder and discovery sets; a heritage couture atelier with multi-currency checkout and private salon booking; an avant-garde label with limited-drop countdowns; a groomswear maison with appointment booking; a heritage hotel with room reservations and tour planning; and a hand-block printed clothing store with a concierge checkout. All names, places, and details fictional. Hovering a card straightens its tilt, lifts it 10px, scales it slightly, deepens the shadow, zooms the placeholder, and turns the title deep amber. Clicking a card or its inspect button opens the modal. A centred outline button under the grid reads `Explore All 20+ Digital Plans`.

## §7 Timeline, partner wall, and social panel

Timeline: a two-column area. Left, a pinned kraft note sheet, rotated 1 degree with a pushpin graphic, headed `Studio Milestones` with a script heading `What's Happening at Emberline?` and a short paragraph about launches, campaigns, and support. Right, a vertical timeline of four entries with quarter labels in monospace — three shipped-drop entries describing fictional launches and one always-on entry for production support and uptime. A text link `View Full Production Archive` closes the section. A flagship-launch highlight card may sit above the timeline entries with a `Visit Live →` placeholder link.

Partner wall: heading `Client Moments` with script subheading `A Peek into Our Live Partner Brands` and an `Explore All Partner Brands →` link. A row of five tilted partner cards, each a paper-white instant-photo frame with a logo placeholder box, brand name, and category caption (fragrances, crafts and jewellery, handloom textiles, printed clothing, modest couture — all fictional). Hover straightens, lifts, and scales each card and zooms its logo placeholder.

Social panel: heading `Studio Reels, Drops & Creative Stories` with an `Open Studio Social Page` link. A profile banner card with avatar placeholder, handle `@emberline.atelier`, a `DIGITAL CREATOR` eyebrow, a one-line bio, and two buttons, `Watch Official Reel` and `Visit Profile`, both `.example` placeholders. Beside or below it, a grid of instant-photo social cards with placeholder thumbnails and handwritten captions.

## §8 Contact and footer

Contact: a centred panel headed `Let's Build Together` in script with subheading `Reserve Your Digital Build`, a paragraph inviting a product launch, redesign, store, or campaign brief, and two prominent actions: `Book Founder Consultation` (solid amber) and `Instant Message Desk` (outline), both placeholder links, plus the fictional email `hello@emberline.example`. If a form is included, keep it to name, email, project type, and message with a two-column row that collapses to one column on phones; submitting shows an inline thank-you state only, sending nothing anywhere.

Footer: espresso ground, top grid of four columns — brand blurb with logo placeholder and one-sentence positioning; Navigation links mirroring the header; Capabilities list repeating the disciplines in short form; Studio Presence with fictional addresses, opening times `Daily: 10:00 AM – 10:00 PM`, and a `Chat with Founder` placeholder link. Footer links turn amber on hover. A bottom bar carries `© 2026 Emberline Atelier. 100% Handcrafted Code.` and the fictional city line. Column titles are geometric sans in paper white; links are muted humanist sans at about 0.88rem.

## §9 Project modal

Inspecting any project opens a modal over a dimmed, blurred backdrop. The dialog is a paper-white sheet, slightly rotated straight on entry, containing: category eyebrow, project title in script, placeholder hero image, description, a highlights list, a technology stack row, client and timeline meta lines, and two actions, `Visit Live Platform` and `View Architecture`, both `.example` placeholders. A circular close button sits at the top-right and fills amber on hover. The modal fades and rises in; closing reverses it. Escape key and backdrop click close it, focus is trapped while open and returned to the invoking card afterwards, and background scrolling is locked.

## §8A Motion Table

Only behaviour measured in rendered capture at desktop (1440x900) and mobile (390x844) viewports is listed with a duration. Durations are given in milliseconds exactly as captured; anything not captured is marked not recorded and must not be invented. Loader/intro-overlay artefacts are excluded from the motion evidence count, though the intro timings themselves were captured.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load | Intro seal ring | Continuous rotation | 22000ms | Linear, infinite |
| Page load | Intro photo card | Float and tilt, alternate | 2800ms | Ease-in-out, infinite alternate |
| Page load | Intro emblem | Scale and brightness pulse | 1800ms | Ease-in-out, infinite alternate |
| Ambient | String lights | Sway ±0.3deg with 2px drift | 7000ms | Ease-in-out, infinite alternate |
| Ambient | Corner sketch doodles | Float up 7px, rotate 1.5deg | 8000–10000ms | Ease-in-out, infinite, one reversed |
| Ambient | Live-status dot | Expanding green ring pulse | 2000ms | Infinite |
| Ambient | Rotating seal stamp | Full rotation | 28000ms | Linear, infinite |
| Ambient | Hanging bulb | Pendulum sway ±1.8deg | 5500ms | Ease-in-out, infinite alternate |
| Bulb pull release | Bulb assembly | Elastic bounce through +22px, −7px, +3px | 650ms | Overshoot cubic-bezier |
| Hover | Bulb fixture | Glow intensifies; tooltip straightens, scales 1.07 | Filter 350ms, tooltip transform 250ms | Ease; bulb halo/glass colour, fill, stroke, filter and opacity 400ms ease on theme change |
| Hover | Primary and outline buttons | Lift 2px, fill or tint amber, shadow grows | 200–250ms | Ease |
| Hover | Navigation links | Colour to paper white / brown-black | 200ms | Ease |
| Hover | Notepad cluster | Backing photos fan outward to −15deg / 14deg / −12deg | 380ms | Ease-out curve |
| Hover | Single backing photo | Straightens, scales 1.14, rises, live badge fades in | 380ms | Shadow deepens over 380ms |
| Hover | Notepad sheet | Straightens, scales 1.02 | Transform 300ms | Ease; notepad wrap transform 200ms ease-out |
| Hover | Discipline card | Lift 5px, shadow deepens | not recorded | Reveal transform/opacity captured separately below; hover duration not isolated in capture |
| Hover | Project photo card | Straightens, lifts 10px, scales 1.025, image zooms 1.04 | Image transform 350ms, title colour 200ms | Ease |
| Hover | Partner card | Straightens, lifts 7px, scales 1.03, logo zooms 1.06 | Logo image transform 600ms, name colour 200ms | Image ease-out curve cubic-bezier(0.16, 1, 0.3, 1); colour ease |
| Hover | Social photo card | Lift and shadow | Image transform 320ms | Ease-out curve cubic-bezier(0.16, 1, 0.3, 1), captured on mobile |
| Hover | Footer links, modal close | Colour / fill to amber | 200–250ms | Ease |
| Scroll into view | Section items | Fade in while rising 42px | Opacity 750ms, transform 850ms | Ease-out curve, per-item stagger delay |
| Scroll into view | Photo cards | Fade in rising 56px, scaling 0.92→1, un-rotating from 4deg | Opacity 750ms, transform 850ms | Ease-out curve |
| Scroll into view | Swing items | Rise from 28px/36px offset, rotate 5deg→1deg, scale 0.95→1 | Opacity 750ms, transform 850ms | Transform origin top centre |
| Scroll into view | Washi tape on cards | Drops in from −12px, un-rotates, fades to 0.94 opacity | Opacity 450ms, transform 550ms | Overshoot curve, delayed 240ms after card |
| Scroll cue | Mouse wheel dot | Travels down 12px, fades | 1700ms | Ease-out curve, infinite |
| Scroll cue | Chevron | Bobs down 5px, opacity pulses | 1600ms | Ease-in-out, infinite |
| Header state | Sticky header | Background and padding settle on scroll | 300ms | Ease, all properties |
| Mobile menu | Bulb fixture | Fades, rises 16px, scales 0.9, hides | 250ms | Ease |
| Modal open | Dialog sheet and backdrop | Fade and rise into place; backdrop fades | Backdrop opacity and visibility 300ms | Ease; dialog sheet duration not recorded |
| Theme toggle | Whole page | Palette cross-fades between espresso and kraft | not recorded | Captured colour transitions on links 200ms ease; bulb parts 400ms ease |
| Pointer movement / ambient | Warm glow orbs behind hero | Drift following pointer/scroll position | Transform 150ms | Ease-out, repeatedly retriggered in both viewports |
| Scroll | Scroll progress bar | Width tracks page scroll | Width 80ms | Ease-out |
| Page load complete | Intro overlay | Fades and hides | Opacity 650ms, transform and visibility 750ms | Ease-out curve cubic-bezier(0.16, 1, 0.3, 1) |
| Hover | Live badge on backing photo | Fades in | Opacity 200ms | Ease |
| Mobile menu | Bulb fixture (mobile) | Fades, rises, hides | Opacity, transform and visibility 250ms | Ease, captured on mobile |

## Responsive

Breakpoints below are measured from the stylesheet; behaviour between them is fluid.

- At or below 1120px the disciplines grid drops from five columns to two; at or below 440px it becomes one column.
- At or below 1024px the flagship photo grid drops to two columns with tighter gaps, and the social grid likewise; at or below 680px flagships become one column, and at or below 580px social cards become one column with a more compact profile banner.
- At or below 960px the hero becomes one column with a 3rem gap, and the corner sketch doodles and backing photos behind the notepad are hidden, leaving the notepad centred.
- At or below 900px navigation links collapse into a full-width dropdown panel under the header with a blurred espresso ground and amber bottom border; the timeline becomes one column; the footer grid becomes two columns; partner cards take roughly a third of the row each; the bulb fixture shrinks and loses its tooltip.
- At or below 860px the social spotlight stacks, its photo card capped near 340px and centred.
- At or below 600px partner cards take half the row each, founder/contact two-column rows stack, the notepad hint is hidden, and intro elements shrink.
- At or below 560px the footer becomes one column. At or below 480px header padding, logo, wordmark, and action buttons compress so the bar fits one line. At or below 360px, and on short viewports at or below 520px tall, the intro emblem and card shrink further.
- Container side padding reduces from 1.5rem to 0.85rem on small phones.

Rendered capture was obtained at both the desktop (1440x900, page height 6829px) and mobile (390x844, page height 14235px) viewports, including scroll, hover, and click passes; the motion durations in §8A come from that capture. Breakpoint behaviour between those two widths comes from the measured stylesheet and is not claimed as visually verified at intermediate widths.

## What does not exist

- No cookie or consent banner, no newsletter pop-up, no chat widget, no age gate.
- No real photography, logos, or icon-font assets — labelled placeholders and inline SVG only.
- No pricing tables, checkout, cart, account system, search, or blog; Pricing is a navigation label pointing to a placeholder.
- No embedded social feed, map, video player, or third-party widget; social elements are static placeholder cards.
- No second accent colour beyond amber and the small green live dot; no gradients except warm radial glows and placeholder fills derived from the palette.
- No horizontal scrolling, marquee, carousel, or auto-playing media.
- No form backend: any form is a front-end demonstration with an inline thank-you state.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, one script) with sections in this order: intro overlay, sticky header with bulb fixture, status strip, hero, disciplines, flagships, timeline, partner wall, social panel, contact, footer, and the project modal. Implement the theme as CSS custom properties switched by a data attribute on the root element, defaulting to dark and honouring a saved preference. Implement reveal-on-scroll with an intersection observer that adds a visible class once per item, applying the three reveal variants (rise, photo-card, swing) and the delayed washi-tape drop; under reduced motion, mark everything visible immediately. The bulb toggles the theme on click and on a downward drag past a small threshold, then plays the bounce. The modal is populated from a small in-script data array for the six fictional projects. Keep all copy fictional, all links `.example`, and all media as labelled placeholders. The page must work from a static file with no build step and no network requests.

## Verify

- Open the page at desktop width: header sticky, bulb swaying, hero two columns with fanning backing photos, ten discipline cards in five columns, six tilted flagship cards in three columns.
- Pull or click the bulb: theme flips between espresso and kraft, choice persists on reload, bounce plays once.
- Hover each card type and confirm the lifts, straightening, zooms, and shadow changes in §8A; scroll the full page and confirm reveals fire once with the washi-tape delay.
- Open and close the modal by card click, close button, backdrop, and Escape; check focus returns to the card.
- Resize through 1120, 1024, 960, 900, 680, 600, 480, and 360px and confirm each grid collapse and the mobile menu; confirm no horizontal scrollbar at any width.
- Disable scripting and confirm all content is readable; enable reduced motion and confirm ambient loops and reveals are still.
- Search the source for any real brand, person, place, or domain name and for any non-`.example` outbound link; both must return nothing. Confirm no consent banner exists anywhere in the markup.
