---
title: Tobin Larkspur
sourceUrl: https://www.mackenziechild.me/
siteType: Portfolio
author: tole
tags: portfolio, designer, drawer, timeline, one-page
---

# Tobin Larkspur

## Role

You are a front-end developer and interaction designer rebuilding a single-page personal portfolio for a fictional designer-builder named Tobin Larkspur. The whole experience fits inside one viewport-height screen: there is no long scrolling marketing page, no hero-plus-sections funnel, and no separate routes. Instead, five content panels are stacked like a deck of index cards or a set of drawers, and the visitor opens one panel at a time while the others peek out behind it, scaled down and dimmed. Your job is to reproduce that deck-of-panels feeling faithfully — the soft grey backdrop, the squircle-cornered cards, the mono-spaced micro-labels, the dense but calm typography, and the springy 400–500 ms panel motion — using entirely fictional copy, fictional employers, fictional projects, and labelled placeholder boxes wherever imagery would go.

## Goal

Build one self-contained page that presents Tobin Larkspur as a designer and builder of internet things. The visitor should immediately understand three things: who Tobin is, what Tobin has done over a long career, and what Tobin is making on the side. The page must feel like a personal object rather than a corporate site: a small header bar floating over a grey field, a centred column of stacked cards roughly 460 px wide, tiny uppercase mono labels for metadata, and a copy-my-email button as the only conversion action. Every panel must be openable, closable, and scrollable internally, and the deck must remain usable at a 390 px phone width where the header controls move to a bottom bar.

## Rules

- Fictionalise everything. The person, employers, schools, projects, products, places, dates, and contact details in this specification are invented; keep them invented. Do not substitute any real person's name, real company, real product, or real domain.
- The only real address permitted anywhere in the build is the source reference in the header of this document. Every link inside the page itself must point at a fictional `.example` address, for example `https://hello.tobinlarkspur.example/` or `mailto:hello@tobinlarkspur.example`.
- Media is represented by labelled placeholder boxes only: a bordered, softly filled rectangle carrying a short caption such as "Placeholder: project screenshot, 16:9". Never hot-link, embed, or imitate real artwork, logos, app icons, or photographs.
- No cookie banner, consent bar, newsletter modal, chat widget, or tracking notice of any kind.
- Colours come only from the measured palette in §1. Do not introduce additional hues; project placeholder boxes may use tints derived from the palette neutrals plus the single lime accent.
- Type is described by character, not by proprietary name: a grotesque sans for prose and headings, a mono for labels and metadata. Use system or openly licensed equivalents with similar proportions.
- Motion timings come only from the §8A table. Anything not listed there is "not recorded" and must not be given an invented millisecond value; keep such motion simple or omit it.
- The page is one screen tall. Panels scroll internally; the document itself does not scroll.
- Respect `prefers-reduced-motion`: panel transitions collapse to an instant swap or a short fade.
- Support both the light theme and the dark theme described in §1, following the visitor's colour-scheme preference, with a manual toggle in the header.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used for everything:

- Backdrop grey `#e4e4e7` — the field the whole deck sits on in the light theme; a cool, slightly blue zinc grey, visibly darker than the panels so the cards read as objects lying on a desk.
- Panel off-white `#fafafa` — the face of each stacked card and of the header bar.
- Card white `#ffffff` — inner cards, buttons, and raised rows sitting on a panel face.
- Ink `#3f3f46` — primary text; a soft near-black zinc, never pure black for body copy.
- Tertiary grey `#71717b` — secondary and tertiary text: mono labels, dates, captions, hairline-adjacent metadata.
- Lime accent `#62a400` — the single saturated colour. Used sparingly: the availability dot, the active panel indicator, small status pills, and focus rings. Never as a background wash.
- Dark backdrop `#09090b` — the dark-theme field; in the dark theme panels step up through near-black zinc tones, text inverts to the off-white above, tertiary text stays mid-grey, and the lime accent is unchanged.

Hairlines are one-step-darker greys than the surface they sit on, drawn at roughly half a pixel to one pixel, often paired with a very soft layered card shadow: a hairline ring, a faint top highlight inset, and a shallow bottom shade inset. Corners are squircle-like: panels use a 16 px radius, inner cards about 8–16 px, small chips fully rounded or near it. The overall impression is a stack of physical cards with machined edges, not flat web sections.

Typography: a grotesque sans with slightly narrow proportions and a calm, bookish feel carries headings and prose; a matching mono carries every label, date, tag, and micro-caption, usually uppercase with wide letter-spacing at 11 px. Body text sits around 14–16 px with relaxed leading. Panel titles are modest, roughly 20–30 px, medium weight, tight tracking — this design never shouts. The person's name in the header is small, about 14 px medium. Metadata rows pair an 11 px uppercase mono label in tertiary grey with a 14 px value in ink. Numbers in the career timeline are mono, tabular, and right-aligned in a narrow rail.

## §2 Overall layout and the deck

The viewport is a fixed stage. Behind everything is the backdrop grey, optionally with an extremely subtle vignette. Centred horizontally is a column about 460 px wide (480 px absolute maximum) that holds the deck: five panels, each the full width of the column and most of the viewport height, absolutely positioned over one another. The front panel is at scale 1, fully opaque, unblurred, with a 16 px radius. Panels behind it are scaled down slightly, translated downward a few pixels each, dimmed, and given a light blur, so their top edges form a visible stepped stack below and behind the front card — like a hand of cards fanned just enough to show there is more underneath. Each panel's header strip remains visible and clickable even when the panel is behind, so the stack itself is the navigation: clicking a peeking header brings that panel to the front.

Above the deck floats a header bar, also about 460–480 px wide and centred, roughly 48 px tall, panel off-white, squircle corners, hairline border, soft shadow. It carries the name on the left and two small icon buttons on the right. The deck begins below the header with a small gap and extends to near the bottom of the viewport, leaving a margin of backdrop visible on all sides. Nothing else exists on the stage: no footer, no sidebar, no scroll indicator.

## §3 Header bar

Left: a small square avatar placeholder box, about 24 px, squircle corners, captioned for assistive technology as a portrait placeholder, followed by the name "Tobin Larkspur" in 14 px medium ink, and a small lime availability dot. The name block is a button that returns the deck to the first panel. Right: two 32 px icon buttons in white squircle chips with hairline borders — one toggles the colour theme (sun/moon glyph), one opens the social link `https://social.tobinlarkspur.example/` (a simple at-sign or arrow glyph). Icon buttons darken their background slightly on hover over 150 ms. On narrow screens the same controls relocate to a bottom bar (see Responsive), keeping the top of the stage clean.

## §4 Panel one — About

Header strip: the label "About me" in mono uppercase tertiary, with a small chevron or index number at the right edge. Body, top to bottom:

- A greeting heading of two to three lines at about 24–30 px: "Hey, I'm Tobin. I design and build internet things — sometimes for the teams I work with, sometimes just for myself."
- A short paragraph in 15 px ink: Tobin lives in the fictional town of Millbrook with a partner and a toddler, balancing shipping projects with raising a small human and learning from both.
- A row of two actions: a white chip button labelled "Copy email" with a small copy glyph, which copies `hello@tobinlarkspur.example` and briefly swaps its label to "Copied"; and a quiet text link to the social address above.
- A definition list of six metadata rows, each a hairline-separated row with an 11 px mono label left and a 14 px value right, wrapping under on very narrow widths:
  - Role — "Designer & builder. I take ideas from rough sketches to real, usable products."
  - Focus — "Product design and front-end development, with dabs of brand and illustration."
  - Stack — "A short fictional tool list: sketching, prototyping, component systems, and static-site tooling."
  - Experience — "15+ years building and shipping digital products, for companies and for my own ideas."
  - Teaching — "Hundreds of design and code lessons shared through videos and courses."
  - Location — "Millbrook, north side."
- A playful final row, "Age", whose value is a live-ticking decimal number of years with ten decimal places, updating continuously in mono tabular figures. This is the one whimsical detail; keep it deadpan.

The about panel is the default front panel on load.

## §5 Panel two — Career journey

Header strip label: "Career journey". The body is a vertical timeline. A narrow left rail, about 42 px wide, carries year labels in 11 px mono tertiary, descending from a near-future year at the top to the earliest year at the bottom, one label per year, evenly spaced along a tall inner column (the timeline content is roughly 1,170 px tall inside its scrolling panel). A hairline vertical rule runs beside the rail. Against the years sit role entries, each a white inner card or hairline row containing:

- Role title at 15 px medium ink, for example "Design Engineer", "Product Designer", "Senior Staff Designer", "Founding Designer", "Web Designer", "Graphic Designer".
- Fictional employer name in tertiary grey, for example "Northwind Studio", "Palefire Labs", "Copperline", "Fernway", "Alder & Co.", "Brightpath Health", "Studio Marrow".
- A date range in 11 px mono, for example "Jan — May '26", "Sep '25 — Jan '26", "Dec '21 — Dec '24".
- A small external-link glyph at the right edge; the whole row is a link to a fictional `.example` address.

Entries are ordered newest first and roughly eight roles deep, spanning about fifteen years. Below the roles, three milestone rows without cards mark life events in tertiary text: "Graduated — Millbrook College of Art", "Graduated — high school", and "Bought my first laptop — secured design software". A final grouping label, "Freelance & side projects", sits above the most recent entry. The panel scrolls internally with the year rail scrolling along with the entries; the top and bottom of the scroll area fade out under a gradient mask so rows dissolve rather than clip.

## §6 Panel three — Highlighted work

Header strip label: "Highlighted work". The body is a vertical stack of project entries, about seven of them. Each entry is a button-like card: a 16:9 placeholder box labelled with the project name and "screenshot placeholder", a title row beneath it at 15 px medium, a small mono tag where relevant ("Personal project", "Company"), and a chevron or plus glyph indicating it expands. Fictional entries, in order:

1. "Maybe: a decision-wheel app" — personal project; placeholder shows colourful wheel segments on phone frames.
2. "Copperline learning platform redesign" — placeholder shows a course homepage.
3. "Fernway academy platform" — company; placeholder shows a grid of lesson pages.
4. "Fernway analytics exploration" — placeholder shows charts in two colour modes side by side.
5. "Alder & Co. design system and marketing site" — placeholder shows component variants: buttons, a cart, product details, a date picker.
6. "Fernway conference keynote illustrations, first year" — placeholder shows a set of spot illustrations.
7. "Fernway conference keynote illustrations, second year" — placeholder shows another illustration set.

Expanding an entry reveals, inside the same panel, a short paragraph of fictional case-study copy and one or two additional 16:9 placeholder boxes with captions. Only one entry needs to be open at a time; opening another closes the previous. The exact expand timing is not recorded — use the panel-family easing from §8A without claiming a measured value, or keep it instant under reduced motion. Entries are separated by hairlines or small gaps, never by heavy dividers.

## §7 Panel four — Side projects

Header strip label: "Side projects". Six link cards in a single column, each a white squircle card with hairline border and soft shadow containing: a small square icon placeholder box at the left, the project name at 15 px medium, a one-line description in 13–14 px tertiary, and the fictional domain in 11 px mono at the bottom or right, for example `maybe-app.example`, `colouringpages.example`, `templateclub.example`, `palettes.example`, `utilitykit.example`, `megapack.example`. Fictional projects:

- "Maybe" — a free, fun decision wheel for when you just don't know what to choose.
- "Colouring Pages" — free printable colouring pages for kids and adults alike.
- "Template Club" — website templates and education.
- "Palette Postcards" — curated colour palettes shown in the context of a real-looking website.
- "Utility Kit" — a utility framework for site builders.
- "Mega Pack" — everything for a website workflow, neatly organised in notes.

Cards lift very slightly and deepen their shadow on hover; the timing of that lift is not recorded, so keep it within the 150 ms hover family from §8A. The whole card is one link to its `.example` address, opening in a new tab.

## §8 Panel five — Ideas being explored

Header strip label: "Ideas I'm exploring". A short intro line in tertiary text, then a list of four idea rows, each with a small placeholder thumbnail box and a one- or two-sentence fictional concept:

- A bento-style link-in-bio page that is infinitely customisable, with a widget customiser for size, shape, and colour.
- A to-do list app where higher-priority tasks visually shout louder at you.
- A colour-palette inspiration site showing the same palette across several website templates.
- A tiny daily sketch prompt delivered as a printable card.

Rows are separated by hairlines, text at 14–15 px, thumbnails about 56 px square with squircle corners. This panel is deliberately the quietest: no buttons, no links except optionally a mailto line at the bottom, "Working on something similar? hello@tobinlarkspur.example".

## §8A Motion Table

Evidence basis, stated honestly: rendered animation events were captured in a headless browser at desktop 1440×900 and mobile 390×844, reconciled against the homepage's own linked stylesheet and inline styles. No live manual observation was available; anything not captured or measured is marked not recorded. Raw captured events were 65 desktop and 41 mobile, including cancellations. Excluded from the genuine counts as no-op artifacts: six zero-duration web-animation starts in each viewport and one zero-duration background-colour transition on desktop. Genuine started animations: 49 desktop, 29 mobile. The page is one viewport tall, so there is no scroll-triggered reveal system; motion is concentrated in panel changes, hover states, and one drawer-style slide.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Panel change (click a peeking header) | Incoming/outgoing panels | Transform (scale + translateY) settling into the stack | 400 ms | cubic-bezier(0.32, 0.72, 0, 1) |
| Panel change | Panels behind the front card | Opacity dimming | 300 ms | ease |
| Panel change | Panels behind the front card | Filter blur increase | 300 ms | ease |
| Panel open (drawer-style entry, desktop) | Full-height sheet | Slide up from bottom, opacity with it | 500 ms | cubic-bezier(0.32, 0.72, 0, 1) per keyframe |
| Panel open | Panel corners | Border radius settling to 16 px on all four corners | 500 ms | ease |
| Panel open | Panel face | Background colour cross-fade | 500 ms | ease |
| Hover on cards, chips, icon buttons | Card/button surfaces | Background colour and text colour shift | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover on small controls | Glyphs and chips | Translate nudge | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Theme toggle / content swap | Full-panel overlay layer | Opacity fade | 700 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Copy-email feedback | Button label | Label swap; timing not recorded | not recorded | not recorded |
| Highlighted-work expand | Case-study region | Height/opacity reveal; timing not recorded | not recorded | not recorded |
| Age counter | Decimal years value | Continuous numeric tick; no easing | not recorded | not recorded |
| Marquee keyframes present in stylesheet | Any marquee strip | Linear infinite loop defined at 20,000 ms in CSS but not observed running in capture | 20,000 ms (CSS only, unobserved) | linear |

Notes: the 400 ms panel transform with the 0.32/0.72 curve is the signature motion — a fast start with a long soft landing, like a card being placed rather than slid. The 300 ms opacity and blur companions run slightly ahead of it, so depth resolves before position does. Hover motion is uniformly 150 ms. No spinner, loader, skeleton, or consent-widget animation exists to exclude beyond the zero-duration no-ops named above.

## Responsive

Desktop capture at 1440×900 and mobile capture at 390×844 both rendered the deck; page height equalled viewport height in both, confirming the fixed-stage layout. Breakpoints measured in the stylesheet sit at 40 rem, 48 rem, 64 rem, 80 rem, and 96 rem (640, 768, 1024, 1280, and 1536 px at a 16 px root), plus hover-capable and dark colour-scheme queries. Tablet behaviour between 640 and 1024 px is breakpoint-inferred, not directly captured: the column stays centred at its 460 px width with more backdrop margin, and the header bar stays on top.

At phone width the column becomes full-bleed with small side margins, panels keep their squircle corners and stepped stack, and the header controls (theme toggle, social link) move to a bottom bar within thumb reach while the name remains at the top. Panel header strips stay tappable at a minimum 44 px height. The career timeline's year rail narrows but keeps its mono labels; metadata rows in the about panel stack label above value if needed. Internal panel scrolling must use momentum scrolling and must not chain to the document. Text sizes do not shrink below 11 px for mono labels or 13 px for prose at any width.

## What does not exist

- No conventional hero section, navigation menu, or footer.
- No separate pages or routes; every panel lives on the one screen.
- No contact form — the copy-email button and mailto link are the only contact paths.
- No blog, newsletter signup, testimonials, client-logo wall, pricing, or services list.
- No real photography, real logos, real app icons, or real screenshots; placeholders only.
- No cookie or consent banner, no chat widget, no popups.
- No scroll-triggered reveal animations, parallax, or marquee in the rendered experience; the marquee keyframes exist in CSS but were not observed running, so do not add a visible marquee strip.
- No prices, statistics counters, or skill-percentage bars.

## Build

Build a single page with semantic landmarks: a header for the floating bar, a main region containing five section panels, each panel labelled by its header strip, with buttons for panel headers, the copy-email action, theme toggle, and expandable work entries. Manage the deck with a single active-panel state; derive each panel's scale, translateY, opacity, and blur from its distance behind the active panel, and animate changes with the §8A timings. Keep inactive panels' content inert to keyboard and assistive technology while keeping their header strips focusable and operable. Each panel body is its own scroll container with a gradient fade mask at top and bottom. Implement the age counter with a requestAnimationFrame or interval update writing tabular mono text, paused when the about panel is inactive or the document is hidden. The copy-email button uses the clipboard API with a graceful fallback that selects the address text. Theme follows the colour-scheme preference by default and the toggle overrides it for the session. All placeholder boxes are divs with a dashed or hairline border, a neutral fill, and a visible caption; decorative glyphs are inline SVG drawn from simple shapes, never copied artwork. No external fonts, images, scripts, or stylesheets are required; system font stacks matching the described character are acceptable.

## Verify

- Open the page at 1440×900: header bar centred, deck column about 460 px wide, about panel in front, four header strips peeking in a stepped, dimmed, slightly blurred stack, backdrop grey visible on all sides, document does not scroll.
- Click each peeking header in turn: the chosen panel comes to the front with a 400 ms transform on the 0.32/0.72 curve while opacity and blur settle over 300 ms; previously front panels recede into the stack.
- Scroll inside the career panel: year rail and entries move together, rows fade under the top and bottom masks, the document behind never scrolls.
- Expand a highlighted-work entry and open another: only one stays open, placeholder boxes carry captions, no real imagery appears anywhere.
- Hover cards and icon buttons: background and colour shift over 150 ms; keyboard focus shows a visible lime-accented ring.
- Press copy email: the fictional address is copied and the label briefly confirms.
- Toggle the theme: backdrop becomes the dark value, panels step up in near-black tones, text inverts, lime accent unchanged, and the overlay fade runs about 700 ms.
- Resize to 390×844: controls move to the bottom bar, panels remain tappable and internally scrollable, mono labels stay legible, nothing overflows horizontally.
- Enable reduced motion: panel changes become instant or short fades, the age counter still updates, and no content becomes unreachable.
- Search the built output: the only real-world address present is the source reference from this document's header; every in-page link ends in `.example`, and no real person, company, product, or place name appears.
