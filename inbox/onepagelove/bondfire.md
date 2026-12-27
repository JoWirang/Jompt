---
title: Kindred Workshop — Commerce, Composed
sourceUrl: https://bf.inc/
siteType: Portfolio & Agency
author: tole
tags: agency, portfolio, commerce, editorial, monospace
style: bordered sheet, data-table, orange accent
---

# Kindred Workshop — Commerce, Composed

## Role

You are a senior front-end engineer and interaction designer rebuilding a single-page studio homepage as a faithful, self-contained replica. The fictional studio is **Kindred Workshop**, a customer-experience practice for independent consumer brands. Every brand, client, person, address, and piece of copy in the build is invented for this exercise. Work from the measurements in this specification only; where a value is marked "not recorded", choose a restrained equivalent and do not present it as measured.

## Goal

Produce one long, bordered "sheet" of a page that reads like a printed ledger crossed with a working index: a fixed right-hand rail on desktop carrying the wordmark and navigation, a huge two-line display headline over a statement line, four numbered case studies, a dense multi-decade client table whose rows light up and preview imagery on hover, two programme descriptions, an about statement, and a contact / inquiry form, closing with a centred footer navigation and a tiny scroll-and-cursor readout. The page must feel precise, dry, and typographic — almost everything is 12px monospace data type inside hairline black borders on white, punctuated by one saturated orange. Motion is short, mechanical, and mostly about panels unzipping open, dots fading in, images sliding over one another, and a small disc that spins forever.

## Rules

- Single page, single scroll column inside a bordered sheet; no routing, no separate sub-pages are built.
- All copy, client names, dates paired with names, addresses, and email addresses are fictional. Links point only to `.example` placeholder destinations such as `https://kindred.example/studies`.
- Media are labelled placeholder boxes (e.g. `[Placeholder image: folded canvas tote on a studio table, 4:5]`), never real photography, never hot-linked assets.
- No consent banner of any kind is built or shown in the page.
- No proprietary typeface names anywhere; describe and implement type by character (monospace data face, neutral grotesque display face, plain sans for long text).
- Colour is restricted to the measured palette in §1. Do not introduce gradients except the measured slot-machine edge fade described in §5, and do not add shadows except the measured hard offset card shadow.
- Corners are square everywhere except genuinely circular elements (nav dots, the spinning disc, the circular submit disc). Border radius is 0 as the default.
- Respect `prefers-reduced-motion: reduce` by disabling the disc spin, panel unzips, and hover wiggles, matching the measured behaviour.
- Every interactive element must be keyboard reachable with a visible focus state mirroring its hover state.

# Replica Specification

## §1 Palette and type

Measured palette (seven values, the complete set to use):

- Ink black `#000000` — borders, primary text, filled hover states. By far the dominant colour.
- Paper white `#ffffff` — page and sheet background, text on black.
- Signal orange `#fd630c` — the single accent: nav-dot intro flash, circular submit disc, active markers. Used sparingly; a screen should never be more than a few percent orange.
- Pale grey-green `#e6e7e2` — panel fills, slot-machine lit background, quiet section washes.
- Mid grey `#bfbfbf` — field backgrounds at rest, hairlines inside tables, disabled text.
- Muted grey `#737373` — secondary data text, dates, captions.
- Media grey `#d9d9d9` — placeholder image box fill before imagery "loads".

Translucent variants of the greys and black (roughly 25%, 40%, and 65% opacity) are used for hover washes and the hard card shadow `4px 4px 0` in 15% black; derive them from the values above rather than adding new hues. There is no dark mode.

Type, by character:

- **Data monospace** — a clean, even-coloured monospace with tabular figures. This is the voice of the page: navigation, table rows, labels, buttons, form fields. Base size 12px, line-height about 19px for data rows (roughly 1.55), weight 400 only. Letter-spacing is near zero, occasionally +0.15px in the mobile menu. Uppercase is used for section labels and small eyebrows, never for body text.
- **Display grotesque** — a neutral, slightly condensed grotesque sans, regular and medium weights, tight letter-spacing (-1px at headline size), line-height 0.9. Used only for the two-line hero headline and large section titles. Measured display sizes cluster at 30px, 40px, 50px, 90px; the hero headline is 50px on small screens and scales up toward 90px on wide screens.
- **Plain sans** — an unremarkable humanist sans for the longer programme and about paragraphs, 12–13px, line-height 1.25, slight positive tracking. It should be almost indistinguishable in colour from the monospace at a glance; the page's texture comes from the monospace.

Type scale to implement: 10px micro-labels, 11px footnotes, 12px data base, 13px form/long text, 17px lead-ins, 22px sub-titles, 30px section titles, 33px and 40px intermediate display, 50px hero (mobile), 60–90px hero (desktop). Weights: 400 everywhere, 500 only for display emphasis. No italics except where a placeholder caption needs them; no bold data text — hierarchy is made with size, position, and rules, not weight.

Layout constants measured from the sheet: outer gutter 10px on mobile, 12px from 768px; right rail width 222px on desktop; detail panel width 250px, height 375px; container padding 10–12px; hairlines are 1px solid black; the whole sheet carries a 1px black border and sits 10px from the viewport edges.

## §2 Fixed right rail and navigation (desktop)

From 1024px up, a fixed rail occupies the right edge: 222px wide, inset 10px from the top, right, and bottom of the viewport, white, 1px black border, a vertical flex column, centre-aligned. It is a sibling of the main sheet, which leaves room for it; the sheet never slides under the rail.

Top of the rail: the wordmark, a stacked two-line lockup reading "Kindred" over "Workshop" in the display grotesque, about 100px tall including padding, linking to `https://kindred.example/`. Beneath it, the primary navigation as a centred vertical stack of text links in 12px monospace: Home, Studies, Programmes, Library, About, Contact. Each link is a row with a 6px circular dot positioned at its top-right (8px offsets). The dot is transparent at rest; the current section's dot is filled orange briefly on entry, then black; hovering a link fills its dot. Below the nav, two underlined text buttons, "Inquiry" and "Subscribe", stacked with generous spacing; both open panels described in §9 and §10. Near the bottom of the rail sits a small circular disc graphic (the "radio disc", §3) and two social text links, "Instagram" and "LinkedIn", in muted grey, pointing to `.example` destinations.

On load the rail performs its entrance: it unzips vertically — height from 0 to full, opacity held at 0 for the first half, visible from about 60% — over 1000ms ease-in-out (rendered, §8A). The nav dots fade in over 200ms; one dot plays a 600ms intro variant that starts orange and settles. Do not stagger the nav links themselves; the dots carry the entrance.

## §3 Hero statement block

The sheet opens with a full-viewport-height white section, flex column, position relative, overflow visible. At its centre: a statement line in 12px monospace, "Kindred Workshop is a customer experience company." — repeated once as a slot-machine strip (see §5) so the sentence appears to roll — and below it the display headline on two centred lines:

"Commerce," / "Composed™"

The trademark glyph is a small superscript at the end of the second line. Headline lines are block spans, letter-spacing -1px, line-height 0.9, user-select none. Under the headline, a square-ish media tile about 306px on desktop (`[Placeholder image: hands packing a parcel in warm light, 1:1]`) with a 1px border. The vertical rhythm is measured in named gaps: 8px small gaps, a 42px statement block, a 51px cluster gap before the tile. On phones the block adds a 160px space after the marquee strip and a 190px space before the closing hairline rule, so the hero breathes vertically rather than shrinking.

Hero interaction: hovering the headline cluster swaps the statement line with a short alternate ("Independent since 2012." — fictional) using a fast 150ms fade in and a slower 900ms fade out; the hover-out for the tile image is 600ms with a strong ease `cubic-bezier(.12,.02,.92,.85)`. These are measured CSS values; the exact pointer tracking of the original tile is not recorded, so implement a simple crossfade and a 1.02 scale on the tile, and label nothing else as measured.

The spinning disc: a small circular graphic (concentric rings with a notch, drawn in SVG, black on white with one orange segment) that on load spins up 138.6 degrees over 1400ms with `cubic-bezier(.5,0,1,1)`, then continues rotating a full turn every 1818ms, linear, infinite, starting after a 1400ms delay. This is the page's only perpetual motion besides the slot strips. Under reduced motion it is static.

The whole sheet itself unzips on first load: height 0 to 100vh, opacity 0 until 20%, over 500ms ease-in-out, overflow hidden during the animation, then released. On mobile the same 500ms unzip applies to the sheet; a centred seal/wordmark above the sheet slides its `top` position over 500ms ease-out as the sheet opens, and a small icon fades in over 600ms (opacity held at 0 until 60%).

## §4 Studies index

A section headed "Studies" in 30px display type with 60px of space below the header row. Four featured studies are listed as numbered rows, each row a full-width hairline-separated strip: a mono index in the form `164_` followed by a fictional client name — for example `164_Fernwood Supply`, `095_Alder & Kiln`, `077_North Pier Goods`, `146_Marigold Tea Co.` — with a north-east arrow glyph at the right edge that is invisible until hover/focus, when the row wash (25% grey) appears and the arrow fades in. Row hover wash transitions background-color over 250ms ease-in-out. Clicking a study row opens the detail panel (§8) rather than navigating; the rows are buttons in behaviour even where they look like links.

Above or beside the four rows, a thumbnail cluster shows the active study's imagery: a portrait placeholder box 218×328px. When the active study changes, the incoming image slides up from translateY(100%) to 0 while the outgoing slides to translateY(-100%), both 500ms ease-in-out, stacked absolutely inside an overflow-hidden frame. A smaller thumbnail variant fades and rises 8px over 350ms ease-out on entry, and reverses over the same timing on exit (measured CSS; entry was rendered on mobile as the 500ms image pair).

## §5 Client ledger table

The largest section, headed "Clients", is a ledger table with three mono columns headed "Date:", "Client:", "Category:". Around fifty-four rows, each row: a date range in muted grey (e.g. "2026–Present", "2019–2025", "2013–2015"), a fictional client name, and a category, many suffixed with the word "Website" to mark the deliverable. Categories repeat from a small set: Apparel, Home, Beauty, Food & Drink, Hospitality, Outdoor, Pets, Finance, Kids, Home & Garden. Invent all names; keep them plausible independent-brand names, none of them real. Example rows to seed the tone (continue in the same register to roughly fifty-four rows, dates descending in a loose, imperfect order as a real ledger would):

2026–Present, Fernwood Supply, Outdoor · 2024–Present, Alder & Kiln, Home Website · 2024–Present, North Pier Goods, Apparel Website · 2025–Present, Marigold Tea Co., Food & Drink Website · 2015–Present, Petal & Post, Beauty Website · 2019–2025, Harbourline, Apparel Website · 2021–Present, Kiln House Ceramics, Home Website · 2023–2024, Saffron Row, Food & Drink Website · 2018, Roundframe Optics, Apparel Website · 2022–2026, Juniper Rugs, Home Website · 2016–2018, Hearth & Hollow, Home Website · 2018–2020, Pantry Standard, Food & Drink Website · 2021, Ledgerly, Fintech · 2018, Wayfarer Stays, Hospitality · 2015, Little Acorn, Kids · 2013–2015, Cobble & Co., Apparel.

Each row is a two-column subgrid on desktop (date column narrow, name and category sharing the rest), 12px mono, 19px line-height, hairline separators only where the ledger groups change — most rows have no rule, the density is the texture. Row text never wraps: names are single-line, truncated with the slot effect below if long.

Slot-machine names: each client name sits in an overflow-hidden slot; on hover the name rolls vertically (translateY to -50% of a doubled stack) as a linear infinite loop — 10s duration with 0.5s delay in the standard variant, 16s with 1.5s delay in the slow variant — so long names ticker through their slot. The slot's right edge carries a fade mask: a linear gradient from transparent at 80% to white at rest, and to pale grey-green at 45% opacity when the row is lit. Implement with a duplicated name stack and CSS animation; pause the roll when the pointer leaves.

Hover preview: while the pointer travels the ledger, a fixed portrait preview frame (218×328px, 11px from the top of its column, switching to fixed positioning 10px from the viewport top once scrolling, and parking at the section end) shows the hovered client's placeholder image, crossfading between clients with the 500ms slide pair from §4. Only the "hot" row keeps its grey wash; other rows' washes and arrows are suppressed while following. On touch devices there is no hover preview; tapping a row opens the detail panel instead. The exact pointer-follow easing is not recorded — use a direct position update with the measured image slide, no invented lag values.

## §6 Programmes

Headed "Programmes", two stacked entries, each with a 22–30px display title, a plain-sans paragraph of about ninety words, and a closing mono line beginning "TLDR;". Fictional copy in this register:

**Foundation** — "Our Foundation Programme establishes the ground your brand stands on and how it speaks across every digital channel. Through working sessions, design-system building, and technical implementation, we lay the platform that carries your message and connects with the people it is for." TLDR; "Establish your digital brand world."

**Momentum** — "Our Momentum Programme is focused on steady, measurable growth for your online storefront. Through analytics, user testing, planning, and iterative development, we ship ongoing improvements that strengthen affinity, lift conversion, raise order value, and deepen retention over time." TLDR; "Maximise the performance of your online store."

Entries are separated by hairlines, titles left, text in a measure of roughly 60 characters, generous 60px space under the section header. No cards, no icons, no pricing — the absence of pricing is deliberate and must be preserved.

## §7 About

Headed "About". A lead sentence in larger type (17–22px): "We exist to help businesses reach their full potential by creating experiences that turn connection into belonging." Followed by one plain-sans paragraph: the studio is based in a fictional coastal town, founded in a fictional year (use 2012), bringing design and technology together across digital platforms, commerce, physical touch-points, and ongoing brand systems, defined by clarity and craft. Beside or below the text, one landscape placeholder box: `[Placeholder image: a person working at a desk beside a window, 3:2]`. No team grid, no headshots, no statistics row — none exist on the page.

## §8 Study / client detail panel

Selecting a study or client opens a detail panel: 250px wide, 375px tall on desktop, white, 1px black border, hard shadow `4px 4px 0` in 15% black, positioned as a floating card near the rail. Its entrance is an unzip: height 0 to 375px with opacity arriving after 20%, 300ms ease-in-out for project details; a slower 850ms variant (opacity and height held until 80%) exists for the generic detail sheet. Inside: the client name in mono, category and date lines, a portrait placeholder image, and a short fictional description of two or three sentences. The panel body expands from height 0 to 300px over 150ms ease-in-out when its content section opens, and collapses over the same 150ms. Images inside swap with the 500ms slide pair. On mobile the panel becomes a centred card that scales from 0 to 1 over 250ms ease-in-out when it enters view and back to 0 over 250ms when dismissed or scrolled away (both rendered). A close control (× glyph) sits top-right; closing reverses the unzip. The panel is cursor-move draggable on desktop in the original; implement simple drag with pointer events, no inertia values claimed.

## §9 Contact and inquiry form

Headed "Contact", top hairline, two columns on desktop. Left column, mono data lines: "Office" / "Offline:" / the fictional studio name and a fictional street address in a fictional town with postcode; "Online:" / `office@kindred.example`. Right column, the inquiry form headed "Inquire": a field for "Company website", an "Area of Interest:" group of three checkboxes — Branding, Ecommerce, Photography — then "Details:" fields for Name, Company Name, Email Address, and Notes (Optional) as a three-row textarea. A small-print line: "By entering your email, you agree to receive marketing communications." Submit is a text button "Submit Form" beside a circular orange disc; on desktop the disc is a filled circle behind the label that scales from 1 to 1.05 on hover over 200ms, and a scale-in/scale-out pair (250ms ease-in-out, scale 0↔1) marks the button entering and leaving the viewport on mobile (rendered). Fields are flat: mid-grey at 25% opacity at rest, deepening to 40% on focus, no border, square corners, 12px mono (13px on small screens), background-color transitioning over 250ms ease-in-out; focus also transitions border colour over 250ms even though the border is effectively invisible — keep the transition so focus feels identical. The form does not submit anywhere; on submit, show an inline thank-you line fading in over 200ms (the success fade timing is measured CSS at the fast 120ms token for the modal variant; the inline variant is not recorded — use 200ms and do not claim it).

Opening the inquiry from the rail instead presents the same form in a takeover card that slides up from translateY(1000px) to 0 over 300ms ease-in-out and exits back down over 300ms forwards (entry rendered on desktop). On mobile a background layer grows from height 0 to 100vh over 200ms ease-in-out behind the card and collapses the same way.

## §10 Subscribe panel and footer

"Subscribe" opens a small email panel: height 0 to 116px over 120ms ease-in-out on desktop, 0 to 140px over 120ms on mobile, containing one email field and a submit label; closing reverses it. A centred modal variant exists with a card at most 338px wide, white, 1px border, padding 18px 17px, over a 65% black backdrop; its card uses the same 300ms slide-up as the inquiry takeover, and its close glyph scales 1 to 1.1 on hover over 200ms. Success state fades in; the form fades out first (both at the fast token; exact sequencing not recorded beyond that).

Footer: a centred vertical nav repeating Home, Studies, Programmes, Library, About, Contact as large-ish mono links with the same 6px dots, then a row of small links — "Contact", "Inquiry", "General", "Press", "Email", "Subscribe" — a "Social" label with Instagram and LinkedIn text links, and the line "© 2012 – 2026". At the very bottom, a tiny mono readout showing scroll progress and cursor position in the form `0/100%` and `0 (X) , 0 (Y)`, updating live as the user scrolls and moves the pointer. This readout is part of the page's character; implement it exactly in that format, 11px, muted grey. Its update rate is not recorded; update on scroll/pointermove via requestAnimationFrame.

Mobile menu: below 1024px the rail disappears. A fixed top bar holds the centred seal/wordmark and a hamburger button (three 1px lines, 17×14px). The menu panel slides with a transform transition: opening 200ms `cubic-bezier(.2,.7,.2,1)`, closing 160ms ease-in with a 60ms delay and visibility flipping after a further 60ms; menu items fade in over 120ms ease-out delayed by (open duration − 40ms), i.e. 160ms (rendered: transform 200ms, opacity 120ms at 160ms delay). Items are 12px mono, 24px line-height, letter-spacing 0.15px, on a pale grey panel 30px tall per row band, inset 10px from the screen edges, top offset 9px. A full-screen overlay behind the hero icon fades opacity over 150ms.

## §8A Motion Table

Rendered values (observed in a real browser capture at 1440×900 and 390×844) take precedence, then measured stylesheet values, then script literals. "Not recorded" means the motion exists but no trustworthy duration was observed; do not invent one.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load | Main sheet | Unzip: height 0→100vh, opacity 0 until 20% | 500ms | ease-in-out | Rendered, both viewports |
| Page load | Right rail (desktop) | Unzip: height 0→full, opacity 0 to ~60% | 1000ms | ease-in-out | Rendered desktop |
| Page load | Nav dots | Opacity 0→1 | 200ms | ease-in-out | Rendered desktop |
| Page load | Active nav dot | Opacity 0→1, starts orange | 600ms | ease-in-out | Rendered desktop |
| Page load | Spinning disc | Rotate 0→138.6° | 1400ms | cubic-bezier(.5,0,1,1) | Rendered desktop |
| After spin-up | Spinning disc | Rotate full turn, infinite, 1400ms delay | 1818ms/turn | linear | Rendered desktop |
| Page load (mobile) | Hero icon overlay | Opacity 0 (held to 60%)→1 | 600ms | ease-in-out | Rendered mobile |
| Page load (mobile) | Centred seal | `top` reposition | 500ms | ease-out | Rendered mobile |
| Sheet tab entry | Tab slots and glyphs | translateX 34px→0/2px, delays 0/8/16/24ms | 70ms | ease-in-out (per-keyframe) | Rendered desktop |
| Secondary sheet | Sheet unroll with travelling edge line | Clip-path inset reveal + edge translateY 0→100vh | 500ms | ease-in-out | Rendered desktop |
| Click "Inquiry"/"Subscribe" | Takeover card | translateY 1000px→0 | 300ms | ease-in-out | Rendered desktop |
| Open project detail | Detail panel | Unzip height 0→375px, opacity after 20% | 300ms | ease-in-out | Rendered desktop |
| Expand panel body | Panel body | Height 0→300px | 150ms | ease-in-out | Rendered desktop |
| Field focus | Inputs / textarea | Background and border colour deepen | 250ms | ease-in-out | Rendered, both viewports |
| Scroll (mobile) | Detail card | Scale 0→1 in view, 1→0 out of view | 250ms | ease-in-out | Rendered mobile |
| Image change (mobile) | Detail images | Incoming translateY 100%→0, outgoing 0→-100% | 500ms | ease-in-out | Rendered mobile |
| Scroll (mobile) | Circular submit disc | Scale 0→1 / 1→0 | 250ms | ease-in-out | Rendered mobile |
| Open mobile menu | Menu panel | Transform slide | 200ms | cubic-bezier(.2,.7,.2,1) | Rendered mobile |
| Open mobile menu | Menu items | Opacity fade, 160ms delay | 120ms | ease-out | Rendered mobile |
| Overlay toggle (mobile) | Full-screen overlay | Opacity | 150ms | ease-in (measured CSS) | Rendered mobile |
| Hover client row | Client name slot | Vertical roll, infinite, 0.5s delay | 10000ms | linear | Measured CSS |
| Hover client row (slow variant) | Client name slot | Vertical roll, infinite, 1.5s delay | 16000ms | linear | Measured CSS |
| Hover study/client row | Row wash + arrow | Background wash, arrow opacity | 250ms | ease-in-out | Measured CSS |
| Hover headline cluster | Statement line | Fade in / fade out | 150ms in, 900ms out | ease-in-out | Measured CSS |
| Hover hero tile | Tile image | Crossfade/scale out | 600ms | cubic-bezier(.12,.02,.92,.85) | Measured CSS |
| Page load | Header text | Opacity held 0 to 80%, then 1 | 700ms | ease-in-out | Measured CSS |
| Thumbnail change | Study thumbnail | Opacity + translateY 8px→0 (and reverse) | 350ms | ease-out | Measured CSS |
| Hover submit disc | Orange disc | Scale 1→1.05 | 200ms | default ease | Measured CSS |
| Hover close glyph | × icon | Scale 1→1.1 | 200ms | default ease | Measured CSS |
| Open subscribe (desktop) | Email panel | Height 0→116px | 120ms | ease-in-out | Measured CSS |
| Open subscribe (mobile) | Email panel | Height 0→140px | 120ms | ease-in-out | Measured CSS |
| Close takeover card | Card | translateY 0→1000px, forwards | 300ms | ease-in-out | Measured CSS |
| Mobile inquiry backdrop | Background layer | Height 0→100vh (and reverse) | 200ms | ease-in-out | Measured CSS |
| Generic detail sheet | Panel | Unzip, held to 80% | 850ms | ease-in-out | Measured CSS |
| Badge hover (library motif) | Rotated badge | Wiggle -9.29°→-13.5°→-6°→-9.29° | 420ms | ease-in-out | Measured CSS |
| Pointer pulse marker | Small pointer dot | Opacity 0.2→1→0.2, infinite | 3000ms | ease-in-out | Measured CSS |
| Scroll | Section reveals generally | — | not recorded | not recorded | Unobserved |
| Pointer travel | Ledger preview follow | Position tracking | not recorded | not recorded | Unobserved |
| Drag | Detail panel drag | Pointer-follow | not recorded | not recorded | Unobserved |
| Submit | Inline thank-you | Fade in | not recorded | not recorded | Unobserved |

Duration tokens behind the table: fast 120ms, base 200ms, slow 400ms, slower 500ms, all ease-in-out unless stated. Small measured transitions also exist at 50ms (opacity), 60ms (transform with `cubic-bezier(.55,.02,.85,.35)`, and a 60ms ease-in opacity), 85ms linear (background/border colour on certain buttons), 100ms ease-out (transform), and 300ms ease-in-out (generic all-property). Use these for micro-states rather than inventing new values. Script-level timers observed in literals (150–2100ms range) drive panel sequencing; no script-driven easing curves were isolated, so none are claimed.

## Responsive

Breakpoints measured: 640px, 768px, 1024px, 1148px, 1280px, 1536px, with 768px and 1024px carrying almost all layout change. Below 768px: single column, sheet inset 10px, hero headline 50px, form fields 13px, ledger collapses to name-plus-date with category hidden or wrapped beneath, hover preview disabled, mobile menu bar present, detail panel becomes the centred scaling card. 768–1023px: gutters widen to 12px, fields drop to 12px, ledger shows all three columns, still no rail. From 1024px: the 222px fixed rail appears, the sheet leaves room for it, hover states activate under `(hover: hover)` and fine-pointer conditions, the ledger preview frame follows the pointer, and the detail panel floats at 250×375px. A short-viewport rule at 1024px wide and under 705px tall tightens hero spacing. At 1280px and 1536px only container widths and headline size step up; the structure does not change. The page height on a 390×844 phone is roughly 5900px of scroll; on desktop the sheet is a full-height frame with internal section flow. Nothing is hidden behind horizontal scrolling at any width; long client names slot-roll instead of wrapping.

## What does not exist

No consent banner. No pricing, plans, or checkout. No blog, news, or article list on this page. No team grid, headshots, testimonials, client logos wall, awards row, statistics counters, FAQ, search box, language switcher, dark-mode toggle, video background, carousel with arrows or dots (the image swaps are hover/selection driven only), map embed, chat widget, newsletter pop-up on a timer, or social feed embeds. No rounded cards, drop shadows (beyond the one hard offset panel shadow), gradients (beyond the slot fade mask), or colour beyond the seven measured values. If a component is not described above, do not add it.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, one script; a component framework is acceptable if the output is equivalent). Structure: fixed rail aside (desktop), mobile menu bar and panel, main sheet containing hero, studies, clients, programmes, about, contact sections, footer nav, readout line, plus the detail panel, inquiry takeover, and subscribe panel as overlays. Implement the ledger from a data array of roughly fifty-four fictional rows so the slot-roll duplication and preview mapping stay consistent. Use CSS custom properties for the seven colours, the four duration tokens, rail width, and gutters, switching values at the measured breakpoints. Draw the disc, dots, arrows, and hamburger as inline SVG. Placeholder media are bordered boxes in media grey with a centred mono caption naming the intended image and aspect ratio. All links use `.example` hosts. The readout updates scroll percentage and pointer coordinates. Keyboard: rows and cards operable with Enter/Space, Escape closes overlays, focus returns to the invoking control, focus-visible styles mirror hover. Reduced-motion media query disables spin, unzip, roll, and wiggle animations and makes panel changes instant.

## Verify

Check at 1440×900 and 390×844: sheet unzips in 500ms; rail unzips in 1000ms with dots fading at 200ms and the orange intro dot at 600ms; disc spins up over 1400ms then turns every 1818ms; headline is two centred lines with superscript mark; four study rows show arrows only on hover/focus; ledger shows about fifty-four single-line rows, names roll on hover at the 10s/16s loops, preview frame follows with 500ms image slides; programmes and about match the fictional copy structure with no pricing anywhere; form fields deepen on focus over 250ms; inquiry card slides up 300ms; subscribe panel opens 120ms; mobile menu slides 200ms with items fading at 120ms after 160ms; readout shows scroll percent and cursor coordinates in the specified format; no banner, no real brand names, no non-`.example` links, no colour outside the seven measured values, square corners except dots/disc, and reduced-motion disables the perpetual animations. Confirm every duration in the build appears in §8A or is explicitly marked not recorded there.
