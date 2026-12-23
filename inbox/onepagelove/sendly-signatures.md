---
title: Sendly — Proposals and E-Signatures
sourceUrl: https://docspo.com/
siteType: SaaS & Dashboard
author: tole
tags: saas, e-signature, proposals, landing-page, gradient
---

# Sendly — Proposals and E-Signatures

## Role

You are a front-end developer rebuilding a single marketing homepage for a fictional proposal-and-e-signature SaaS product called Sendly. Recreate the layout, hierarchy, copy structure, colour behaviour, and motion described below as closely as possible, using only the fictional brand and copy given here.

## Goal

Produce one long, bright, friendly scrolling homepage that sells an all-in-one tool for designing beautiful proposals, letting clients pick packages, and collecting legally binding electronic signatures. The page should feel airy and confident: huge black headlines on white, one vivid blue used sparingly for actions, playful animated gradient words, handwritten scribble annotations, product screenshots in soft cards, and a dark teal closing section. A visitor should understand the pitch in the hero, scan feature proof in the middle, and land on a single get-started call to action.

## Rules

- Build the homepage only. Do not build pricing, blog, template, login, or comparison pages; those exist only as text links.
- Use the fictional brand name Sendly everywhere. Do not use any real company, product, customer, or competitor names.
- All media are placeholder boxes with descriptive labels and the aspect ratios given; do not hotlink real screenshots, logos, or photos.
- Links point to in-page anchors or to `https://sendly.example/...` paths. Never use a real domain.
- Do not add a cookie banner, consent bar, chat widget, newsletter popup, or exit-intent modal.
- Motion must match the Motion Table: only the listed durations and easings. Anything not listed is either instant or not recorded — do not invent timings.
- Keep the page fully responsive with the breakpoints described; no horizontal scrolling at any width.
- Respect `prefers-reduced-motion` by pausing the looping gradient and arrow animations.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours, used exactly as listed):

| Role | Value | Where it appears |
| --- | --- | --- |
| Page background / card white | `#ffffff` | Body background, cards, button text |
| Primary action blue | `#0095ff` | Primary buttons, focus ring tint, links accents |
| Near-black headline ink | `#111827` | Headlines and strong text |
| Deep slate ink | `#0f172a` | Secondary headings, dark text blocks |
| Hairline / divider grey | `#e5e7eb` | Borders, dividers, input outlines |
| Cool grey panel | `#f1f1f4` | Bento feature panels, soft section fills |
| Dark teal closing panel | `#12272b` | Final get-started section background |

Supporting colour behaviour (described, no extra hex values): the hero headline words carry animated gradients — one phrase sweeps from deep blue through sky blue to bright cyan, the other from warm yellow through amber to orange. A later headline word uses a wide pastel rainbow gradient (soft yellow, mint, peach, coral, white, pink, periwinkle, aqua) clipped to the text. Secondary buttons are charcoal with white text and lighten slightly on hover; the primary blue also lightens a step on hover. Body copy sits in mid greys between the headline ink and the hairline grey. One bento panel has a pale cream caption strip; testimonial and feature panels stay on white or the cool grey panel colour. Shadows are soft neutral black at low opacity, largest under product screenshots.

Type character: a clean geometric-humanist sans-serif throughout, in regular, semibold, bold, and extra-bold weights, with tight headline line-height around 1.05. The hero headline is extra-bold and fluid, scaling with viewport width up to roughly 98px on wide screens. Section headlines are large and extra-bold, roughly 54–72px on desktop. Lead paragraphs run about 21–30px with line-height near 1.5–1.6; ordinary body text is 15–22px. A casual handwritten marker-style script is used only for small scribble annotations (statistics and asides), never for headlines or body copy. Buttons are medium weight, sentence case, generously padded, with a corner radius around 10px. Cards use radii between 8px and 10px; the closing screenshot card rounds only its top corners at about 20px. Pills and avatars, where present, are fully round.

Layout rhythm: content sits in a centred container up to about 1024–1280px wide with side padding around 40px on desktop. Sections breathe with 100–200px of vertical padding at the top of the page and 60–120px further down. The overall page is long — roughly ten viewport heights on desktop and more on mobile — so each section should feel like its own chapter.

## §2 Header

A slim header sits at the very top over the white background, initially static with generous top padding (about 50px), then a fixed variant slides in once the visitor scrolls (see Motion Table). Left: the Sendly wordmark as a simple bold lowercase logo placeholder. Right: a quiet text link "Sign in", a primary blue pill-ish button "Start", and a text link "Pricing". Header items have about 20px padding and a small corner radius; on narrow screens the secondary label inside items hides so only the essentials remain, and a "Menu" button appears for the collapsed navigation. The fixed header carries a faint bottom hairline shadow. When the fixed header hides and reappears during scrolling, its container fades (opacity transition, see Motion Table). No mega-menu, no search field, no language switcher.

## §3 Hero

Centred, text-only hero on white with very large top padding. The headline is two short phrases stacked or side by side at extra-bold fluid size: "Pitch it." and "Close it." Each phrase is rendered twice in layers — a solid ink layer and a gradient layer clipped to the text — and the two phrases crossfade against each other on an 8-second infinite loop: while one phrase shows its blue-to-cyan gradient, the other sits in plain ink, then they swap, with the gradient layer fading in and out at offset points in the cycle (roughly the first third versus the middle of the loop). The gradient runs at a steep diagonal angle. Under the headline, one light-weight lead line, centred, max-width about 15em: "Send beautiful proposals without effort." Below that, a wide product placeholder box (proposal document screenshot, roughly 16:10) with soft shadow and rounded corners, showing a fictional proposal cover with a client name such as "Northwind Studio". The hero contains no email form and no secondary button row; the header "Start" button is the conversion path. A small row of three feature items follows directly beneath the hero image (next section) rather than logos.

## §4 Feature trio

Three equal columns on desktop, each with a circular icon badge, a bold title, and one sentence of copy:

1. "Design" — "Create beautiful documents in no time."
2. "E-signature" — "Close deals faster with legally binding e-signatures."
3. "Analytics" — "Get instant updates on all your key metrics."

Each item carries a small animated arrow motif (a masked chevron strip) that slides horizontally on a 1-second linear infinite loop, suggesting forward flow between the three steps. Icons are simple line glyphs in the primary blue or ink inside pale circles. On mobile the trio stacks into a single column. Keep copy to one sentence per item; no links inside the trio.

## §5 Beautiful proposals

A two-part editorial section. Headline: "Beautiful proposals. Every. Time." with each short sentence given its own line or strong pause. Paragraph: first impressions matter, so send proposals that show clients you are forward-thinking in every part of your business. Beside or below the text, a large placeholder screenshot of the proposal editor (roughly 4:3) in a rounded card with a deep soft shadow. A handwritten scribble annotation near the screenshot reads "83% of recipients say they're impressed", rotated slightly, in the marker script. The section background stays white; separation comes from whitespace and the screenshot shadow, not a coloured band.

## §6 One complete tool — what it replaces

Headline: "A complete e-signature tool." Paragraph: go from draft to completion inside one tool — design, collaborate, approve, and sign every agreement without leaving Sendly. Below, a four-column "replaces" matrix. Each column has a bold stage title, the word "Replaces" as a small label, and three muted list items naming generic tool categories (fictionalised, no real product names):

- "Draft & Design" replaces: word processors, page-layout apps, slide decks.
- "Collaborate" replaces: email threads, shared docs, PDF mark-up tools.
- "Sign" replaces: legacy signature services, scanned signatures, fax-and-print.
- "Storage" replaces: cloud drives, shared folders, local hard drives.

Columns are separated by hairlines in the divider grey; list items are quiet grey text. On tablet the matrix becomes two columns, on mobile one column. No logos anywhere in this section.

## §7 Spend less time

A wide statement section, left-aligned, large semibold text around 30px with line-height near 1.8, laid out as text plus a narrow 300px side column on desktop. Copy: "Spend less time switching back and forth between different apps. Cut your costs and increase your team's productivity with an end-to-end agreement solution." A handwritten scribble annotation adds "Save 15 minutes per proposal". Below or beside, a placeholder showing a phone mockup with a blue proposal screen (portrait, roughly 9:19) next to a smaller editor screenshot. On screens under about 1024px the grid collapses to one column with a large gap between text and visual.

## §8 Smooth editing

Headline: "Smooth editing." Paragraph: create beautiful proposals with a couple of clicks and swipes using a drag-and-drop editor — no design background needed. A wide placeholder screenshot of the drag-and-drop editor (roughly 16:9) dominates the section, with small floating UI chips suggested inside the placeholder label (for example "drag block", "signature field", "price table"). A handwritten scribble annotation reads "No design skills required". Keep the section on white with generous vertical padding; the screenshot card has rounded corners and a soft shadow.

## §9 Testimonials

Headline: "What do our users say?" Three testimonial cards in a row on desktop, stacked on mobile. Each card: a short quote in large text, then a name and a fictional company, and the whole card is a link to `https://sendly.example/customers/...`. Use fictional people and companies, for example:

- "Sendly is a fantastic proposal tool — the proposals look beautiful and professional." — Maya Lindqvist, Freelance Coach Co.
- "We use Sendly simply because it's awesome, smooth, and effective." — Emir Kovac, Rental Studio.
- "We're sending beautiful, legible agreements to our clients. We love it, and our clients love it." — Jonas Berg, Webshop Partners.

Cards sit on white or the cool grey panel colour with rounded corners and a faint shadow; no star ratings, no avatar photos (initials in a pale circle are acceptable). A soft tinted backdrop shape may sit behind the card row.

## §10 Stand out

Headline in two beats: "Stand out from the others. Be unique." One word of the headline carries the animated pastel rainbow gradient text (5-second ease-in-out infinite background-position flow, gradient sized at about 300%). Paragraph: differentiate yourself from competitors with proposals that leave clients a lasting impression. A handwritten scribble annotation reads "Increases close rate by 38%". Keep this section compact and centred or left-aligned with strong whitespace; it acts as a bridge into the interactive bento grid.

## §11 Interactive bento grid

A bento-style grid: four columns, two rows of about 310px on desktop, 30px gaps, panels with 10px radius. The first panel spans two columns and two rows and shows a placeholder proposal with selectable packages; its caption strip is pale cream, pinned to the bottom of the panel with generous padding. Inside that panel, three package rows are visible: "Package Small" with one currency symbol and a "Selected" state, "Package Medium" with two symbols and an "Add package" affordance, "Package Large" with three symbols and an "Add package" affordance. The remaining panels, on the cool grey panel colour with about 40px padding, carry an icon, a bold title, and two or three lines:

- "Multiple-choice packages" — let your client decide what they want.
- "Interactive proposals" — give clients a better buying experience: pick and choose packages, accept payments, ask for details with forms, and more.
- "Analytics" — know where you and your team stand at every moment, with instant feedback on key metrics.
- "Security" — bank-like encryption in transit and at rest; every document's integrity is sealed mathematically and can be verified.

Under about 1024px the grid becomes a single column, the large panel keeps a tall fixed height (around 600px) with its caption strip full-width, and panel side padding grows slightly before shrinking again on small phones. Package rows must look tappable but need no working checkout logic; a selected state with a blue accent is enough.

## §12 Closing call to action

A full-bleed dark teal panel (`#12272b`) with white text. Behind the content, a decorative "number matrix" — a faint field of oversized digits or glyphs drifting at the right edge, partially cropped, non-interactive, fading in with an opacity transition when it appears (see Motion Table). A soft dark gradient vignette deepens the panel edges. Centred content: headline "Get started today.", one supporting line "Using Sendly costs a lot less than losing deals.", and a large primary blue button "Start" with about 26px text and 10px radius (smaller on mobile). Below the button, a wide placeholder screenshot of the product rises from the bottom edge of the panel, top corners rounded at about 20px, with a strong soft shadow, cropped by the section boundary. No email input in the closing section; the button links to `https://sendly.example/start`.

## §13 Footer

A quiet white footer with a faint top hairline shadow, small 15px text in dark grey. Left: the Sendly wordmark. Link columns: product links "Start", "Pricing", "Blog", "Templates", "Login"; a "Compare" column with entries such as "Alternative to legacy sign tools", "Alternative to proposal suites", "Alternative to PDF editors", "Alternative to document clouds"; a "Contact" column with `hello@sendly.example`. Bottom row: "© Sendly — Designed in the Nordics", plus "Terms of Service", "Cookies", and "Privacy notice" links, all pointing at `https://sendly.example/...` paths. On screens under about 1024px the footer stacks in reverse column order with centred links and taller line-height. No social icons row and no newsletter form.

## §8A Motion Table

Measured rows only. "Rendered" rows were observed running on the live homepage at desktop (1440×900) and mobile (390×844) sizes; "CSS" rows are measured from the homepage's own stylesheet but were not separately confirmed in the rendered pass; "JS-literal" rows are timing constants found in the page scripts whose exact on-screen target was not isolated, so treat them as supporting evidence only.

| # | Element / trigger | Effect | Duration | Easing | Source |
| --- | --- | --- | --- | --- | --- |
| 1 | Feature trio arrow motif, continuous | Masked chevron strip slides horizontally, infinite loop | 1000 ms | linear | Rendered (desktop) |
| 2 | "Stand out" gradient headline word, continuous | Pastel gradient background-position flows 0% → 100% → 0%, infinite loop | 5000 ms | ease-in-out per keyframe | Rendered (desktop + mobile) |
| 3 | Fixed header appearing on scroll | Slides down (transform) into place | 300 ms | cubic-bezier(0.5, 1, 0.89, 1) | Rendered (desktop + mobile) |
| 4 | Fixed header container hide/show | Opacity fade | 500 ms | ease | Rendered (desktop + mobile) |
| 5 | Closing panel number-matrix backdrop | Opacity fade-in when it appears | 500 ms | ease | Rendered (desktop + mobile) |
| 6 | Hero headline gradient phrases, continuous | Two phrases crossfade ink ↔ gradient layers, infinite loop, offset keyframe windows | 8000 ms | not recorded (default) | CSS |
| 7 | Buttons and header items, hover/state change | Background, border-colour, and shadow transitions | 150–200 ms | cubic-bezier(0.075, 0.82, 0.165, 1) for general UI; ease for transform/opacity pairs | CSS |
| 8 | Generic fade elements | Opacity transition | 500 ms | not recorded | CSS |
| 9 | Loading spinner inside buttons (state only) | Rotating ring, infinite | 500 ms | linear | CSS |
| 10 | Script-driven tweens (targets not isolated) | Short UI tweens with small staggers | 150–750 ms, stagger 250 ms | power/expo-style easings | JS-literal |

Not recorded: scroll-triggered reveal animations for individual sections, testimonial hover behaviour, package-row selection animation, mobile menu open/close timing, and any parallax. If you add reveals, keep them subtle and do not claim they match the original. The hero crossfade (row 6) must loop seamlessly with no blank frame where both phrases are invisible.

## Responsive

Breakpoints measured in the stylesheet cluster around 425px, 525px, 640px, 675px, 768px, 1024px, 1200px, 1280px, and 1536px. Behaviour to reproduce: the hero headline scales fluidly with viewport width between phone and wide desktop sizes; section headlines step down at tablet and phone widths (phone headlines can use viewport-relative sizing around 9vw); the feature trio, replaces matrix, testimonials, and bento grid all collapse to a single column by about 1024px; the spend-less-time grid loses its side column at the same point; header item sub-labels hide under about 525px and the Menu button takes over navigation; footer stacks in reverse order under 1024px; container side padding shrinks from 40px to roughly 6vw on small phones. Honest limits: exact intermediate layouts between 675px and 1024px, the precise mobile menu panel design, and tablet-specific bento arrangements were not fully verified — choose sensible single-column stacking that preserves reading order and tap target sizes. The page is long on mobile (well over ten viewport heights), so keep section padding tighter there without crowding the headlines.

## What does not exist

- No cookie or consent banner anywhere in the rebuild.
- No pricing table, plan comparison, or currency toggle on the homepage.
- No email capture form, newsletter signup, or demo-booking widget.
- No customer logo wall; social proof is the three testimonial cards only.
- No video, autoplay media, carousel, or slider.
- No dark-mode toggle; only the closing panel is dark.
- No search, language switcher, or live-chat bubble.
- No real brand names, customer names, competitor names, screenshots, or external links.

## Build

Build a single static page (semantic HTML, one stylesheet, minimal JavaScript) with the sections in order: header, hero, feature trio, beautiful proposals, replaces matrix, spend less time, smooth editing, testimonials, stand out, bento grid, closing call to action, footer. Implement the hero crossfade and gradient flows with pure CSS keyframes at the measured durations; implement the fixed-header slide/fade and number-matrix fade with a small scroll listener toggling classes so the 300ms and 500ms transitions fire as specified. Use placeholder boxes with labels and aspect ratios for every screenshot, phone mockup, and icon. Keep all copy fictional as written above, all links on `sendly.example` or in-page anchors, and the palette limited to the seven measured colours plus described gradient colour words. The page must work with JavaScript disabled except for the fixed-header behaviour, which may simply stay static.

## Verify

- Hero: both phrases visible in turn, gradient crossfade loops every 8 seconds with no blank frame; lead line centred under the headline.
- Trio arrows slide continuously at 1 second per loop; gradient headline word flows at 5 seconds; both pause under `prefers-reduced-motion`.
- Scrolling down slides the fixed header in over 300ms; hiding/showing it fades over 500ms; the closing number matrix fades in over 500ms.
- Palette audit: only the seven listed hex values appear in the stylesheet; gradients are built from colour stops consistent with the descriptions.
- At 390px wide: single-column stacking everywhere, header shows Menu, no horizontal scroll, bento large panel caption strip stays readable.
- At 1440px wide: bento grid is four columns by two rows with the large panel spanning 2×2; replaces matrix shows four columns; testimonials sit three across.
- No cookie banner, no real brand or competitor names, no external links, and every image is a labelled placeholder.
