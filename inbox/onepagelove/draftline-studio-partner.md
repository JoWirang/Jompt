---
title: Draftline Studio
sourceUrl: https://www.theoutline.design/
siteType: Agency & Studio
author: tole
tags: one-page, studio, modal cards, pricing, minimal
---

# Draftline Studio

## Role

You are a senior front-end developer building a faithful one-page replica of a small product-design studio site. The whole experience fits inside a single viewport-height frame: a centred headline, a row of four expandable topic cards, and a quiet call-to-action row at the bottom. Everything else — work, services, about, plans — lives in full-screen modal panels that open from those cards. Reproduce the layout, proportions, colour discipline, and motion character described below, using only the fictional brand, people, projects, prices, and copy given here.

## Goal

Build one self-contained page for "Draftline Studio", a fictional design-and-development partner for early-stage product teams. A visitor should understand the offer in seconds, hover the four cards to feel them breathe and widen, open any card into a scrollable modal panel, read the work / services / about / plans content there, close it with the pill button or the Escape key, and finish at the email / book-a-call actions. No routing, no extra pages, no scrolling page body on desktop.

## Rules

- Fictional content only: use the brand, names, projects, prices, and copy in this specification. Do not use any real studio name, logo, client, person, or price.
- Contact links use `.example` addresses only, for example `hello@draftline.example` and `https://draftline.example/call`.
- Every image is a labelled placeholder box (a soft grey or pastel panel with a short caption such as "Placeholder — mobile app screens"). Never hotlink stock photos or real screenshots.
- No cookie banner, no consent bar, no newsletter pop-up, no chat widget, no preloader.
- Colour discipline: the page is black, white, and greys, with pastel tints appearing only inside card artwork placeholders, project thumbnails, and one checklist sticker. Do not introduce a saturated brand colour.
- Type is one neutral grotesque sans family throughout, described by character in §1. Do not load a display serif, a mono accent, or a second family.
- Motion must match §8A exactly where a duration is given. Where §8A says "not recorded", keep the change simple and instant or near-instant; do not invent a fancy choreography.
- The four modals are mutually exclusive: opening one closes any other, and only one close button is visible at a time.

# Replica Specification

## §1 Palette and type

Measured palette — use only these seven values anywhere a hex value is needed:

- Ink black `#000` — body text, primary button fill, logo mark.
- Paper white `#fff` — the main panel, modal panels, text on black.
- Frame grey `#f1f1f1` — the outer page frame behind the white panel and card borders.
- Card grey `#f7f7f7` — resting fill of the four hero cards.
- Mid grey `#a7a7a7` — the second half of the headline and other large muted text.
- Text grey `#727272` — secondary paragraphs, captions, modal body copy.
- Sticker lilac `#e0e1fd` — the plans checklist sticker background.

All other tints are described in words and should be mixed as soft pastels from the same family: pale violet, pale pink, pale butter yellow, and pale mint, used only inside placeholder artwork and thumbnail panels. Shadows are soft, diffuse, and neutral — a faint grey blur under hovered pills, never a hard offset shadow. The modal backdrop is a translucent dark scrim with a gentle backdrop blur (about 6–8 px), so the hero stays faintly visible behind the panel.

Type character: a clean, neutral, humanist grotesque sans with even stroke weight, open apertures, and no decorative terminals — the kind of face that disappears into the layout. Weights used are regular, medium, semibold, and bold only. Base size is 1rem with 1.5 line-height. Headings are bold and tightly leaded: the hero headline sits around 3rem at line-height 1.2, modal titles around 2rem, sub-headings 1.5rem and 1.25rem, small labels 0.875rem and 0.75rem. Letter-spacing stays at default everywhere; hierarchy comes from size, weight, and grey value, not tracking or uppercase. Buttons and card labels are semibold at 1rem. Almost everything is centre-aligned on the hero; modal content is left-aligned.

Geometry: the white hero panel has a 20 px corner radius and floats inside a 1rem grey frame. Hero cards share the 20 px radius with a 2 px light-grey border. Pricing cards use a 16 px radius, accordion rows and image panels about 14 px, and every button is a full pill (50 px radius or more). Spacing runs on a simple scale — 0.5rem gaps between cards, 1rem card padding, 1.25rem panel padding, 2rem and 2.5rem section breathing room.

## §2 Page frame and logo

The page body does not scroll on desktop. A full-viewport section with the frame-grey background and 1rem padding centres one white panel that fills the remaining width and height, radius 20 px, overflow hidden, arranged as a vertical flex column with space-between: logo at the top, headline and cards in the middle, call-to-action row at the bottom. Top padding is about 1.25rem, bottom padding about 2.5rem.

At the top centre sits the fictional wordmark "Draftline" as a small black logo placeholder — simple lowercase letterforms with a short horizontal rule through the first letter, roughly 120 px wide, no tagline, no navigation beside it. There is no menu, no header bar, and no footer link list anywhere on the page; the four cards are the entire navigation.

## §3 Hero headline

Centred in the upper-middle of the panel, one bold headline in two tonal halves:

"Design and build partner for **product-minded founders**"

The first half is ink black, the second half ("product-minded founders") is mid grey, same size and weight, wrapping to two lines on desktop at roughly 3rem with 1.2 line-height. No eyebrow label above it, no paragraph below it, no button under it — the headline hands straight over to the card row. Keep the measure narrow enough that the grey half starts on the second line at desktop widths.

## §4 The four topic cards

Directly under the headline, a centred flex row about 41.5rem wide and 12.5rem tall, 0.5rem gaps, holding four equal cards in this order: **Work**, **Services**, **About**, **Plans**. Each card is card-grey fill, 2 px frame-grey border, 20 px radius, flexing from an equal share of the row. Inside, a link block stacks a centred artwork placeholder (about 7.5rem tall, image contained, never cropped) above a semibold label naming the topic. Placeholder captions: Work — "Placeholder — project thumbnails collage"; Services — "Placeholder — phone and browser mockups"; About — "Placeholder — two portrait illustrations"; Plans — "Placeholder — price tags and calendar".

Hover behaviour is the signature interaction: the hovered card widens while its three neighbours compress, because the hovered card takes a 10% flex-basis against the others' zero basis, and the whole row redistributes smoothly over 700 ms with a plain ease (see §8A). The label and artwork stay centred as the card grows; nothing lifts, tilts, scales, or changes colour. Moving the pointer away reverses the redistribution over the same duration. Clicking (or tapping, or pressing Enter on) a card opens its modal panel from §5–§8. Cards must be real focusable links or buttons with visible focus states.

## §5 Modal shell (shared by Work, Services, About, Plans)

Each topic opens a fixed, full-viewport modal layer above the hero: a translucent dark scrim with backdrop blur, and a centred white content panel with rounded corners (about 20 px), internal vertical scrolling, and generous padding. The panel is narrower than the viewport — roughly 90% width at tablet widths and a comfortable reading column on desktop — and its content scrolls while the scrim and hero stay still.

A pill-shaped close button sits at the panel's top-right, overlapping the corner: light-grey fill, black semibold text "Close" with a small × glyph, padding about 0.5rem by 1rem. On hover it turns white and gains the soft diffuse shadow. Closing works three ways: the Close pill, the Escape key, and — as a sensible replica choice — clicking the scrim outside the panel. Only one modal is open at a time. Modal titles are bold, about 2rem, left-aligned, followed by a text-grey intro paragraph.

The open/close transition itself was not captured with a trustworthy duration (see §8A): implement a plain, quick fade of the scrim and panel with no slide, scale, or bounce, and do not add staggered child animations.

## §6 Work modal

Title "Work". Below it, a "Recent projects" list of four fictional projects, each row a full-width link with the project name in semibold black on the left and a small diagonal arrow glyph in a pale circle on the right, separated by hairline dividers:

- "Lumen Ledger" — bookkeeping app for freelancers.
- "Fernway Health" — habit and sleep tracker.
- "Cobalt Shield" — security dashboard for small teams.
- "Marigold Roasters" — subscription coffee storefront.

Hovering a row reveals a floating thumbnail placeholder (pastel panel, caption "Placeholder — project preview") overlaid near the row; the row text itself does not move. Under the list, a loose grid of twelve case-image placeholders in two to three columns — phone screens, dashboards, landing pages — each a rounded (about 14 px) pastel or grey panel with a one-line caption, varying slightly in height so the grid feels like a studio wall rather than a table. A secondary pill button labelled "Email" and a black pill "Book a call" sit at the bottom of the panel.

## §7 Services modal

Title "Services", intro paragraph in text grey: "We team up with founders and small teams to bring ideas to life — a single landing page, a complete marketing site, or a full web and mobile product. No template work: every engagement starts from your product and your users."

Then a three-row accordion. Each row header is a padded bar (about 1.25rem by 1.5rem) with a semibold title left and a plus/minus icon right; expanding reveals a text-grey paragraph and an artwork placeholder panel. Rows:

1. "Mobile and desktop app design" — "Whether you are starting fresh or refining what exists, we design flows your users can learn in one sitting — from simple habit trackers to full trading-style dashboards."
2. "Website design" — "Every page is designed with a clear job: raising awareness, explaining the product, or converting a visitor into a trial."
3. "Web development" — "We build fast, maintainable marketing sites with clean structure and room to grow, and hand over with documentation your team can actually use."

Only one accordion row needs to be open at a time. Accordion open/close timing was not recorded (see §8A): expand plainly without bounce. The panel ends with the same Email / Book a call pill pair.

## §8 About modal

Title "About", intro: "We are a small team with a soft spot for early products. Between us we have spent over a decade inside young companies, shipping design that had to earn its keep."

Two team members side by side, each a portrait placeholder panel (caption "Placeholder — portrait illustration") with a semibold name and a text-grey role line: "Mara Venn — Product Designer, based in Lisbon" and "Theo Lark — Design Engineer, based in Toronto". Hovering a portrait may swap to a second placeholder panel (a playful alternate pose); if implemented, the swap is instant — no timing was recorded.

Below, a "Summary" block of four short statements, each a semibold lead line followed by one text-grey sentence:

- "At our core, we are product people." — "We do not just decorate; we shape products around user experience and market fit."
- "We design with clear goals." — "Work that looks good and performs — lifting engagement and supporting growth."
- "Details matter to us." — "Small decisions compound; we sweat the ones users feel."
- "We stay in the trenches with you." — "Weekly working sessions, honest pushback, no hand-off-and-disappear."

Close with the Email / Book a call pill pair.

## §9 Plans modal

Title "Plans". First, a short checklist block headed "Before it gets serious, check our boxes:" with three custom checkbox rows:

- "You genuinely care about your product and how it affects your users."
- "You talk to your users regularly, and their feedback shapes the product."
- "You want something distinctly yours, not a copy of a competitor."

Checking a box strikes through its label. When all three are checked, a lilac sticker panel (sticker-lilac background, about 8 px radius, centred text) fades in reading "Looks like we are on the same page."; unchecking any box fades it back out. The sticker fade is 200 ms (see §8A); the checkbox row colour change is 400 ms.

Then three pricing cards stacked vertically, each white with a 2 px frame-grey border, 16 px radius, 1.25rem padding, a semibold plan name, a large price line, and one text-grey sentence:

- "Flat monthly fee" — "$4,800 /month" — "Best if you want steady, ongoing design work without hiring."
- "Site care and development" — "$1,900 /month" — "For ongoing support and consistent updates to your existing site."
- "Project based" — "Custom" — "Perfect for a bigger one-time build with a fixed scope."

Under the cards, a "Note" paragraph in text grey: "We are selective about partnerships and rarely take on more than three or four projects at once. Quality means staying focused — we will challenge your ideas and push back when it helps your users. If you prefer a hands-off vendor, we are probably not the right fit." End with the Email / Book a call pill pair. A form success/error message pair ("Thank you — your message has been received." / "Something went wrong; please try again.") may exist in markup for the checklist form, hidden by default.

## §10 Bottom call-to-action row

Anchored at the bottom centre of the white panel: first a small centred pricing teaser line in semibold small text, two phrases separated by a wide gap — "Project-based builds" and "Flat monthly fee: $4,800" — then a centred button row: a light-grey secondary pill "Email" (linking to `hello@draftline.example`) and a black primary pill "Book a call" (linking to `https://draftline.example/call`), each about 0.75rem by 1.25rem padding, semibold. Beneath, one tiny centred disclaimer line in light grey at 0.75rem: "*Disclaimer: we design for your users, not just for you." The disclaimer is hidden on small screens.

Primary pill hover: the black softens to a very dark grey with a faint shadow and slight opacity change over 400 ms. Secondary pill hover: fill turns white with the soft shadow over 300 ms. No arrows inside the pills, no underlines.

## §8A Motion Table

Evidence basis: rendered capture at desktop (1440×900) and mobile (390×844) viewports, reconciled against the homepage's own measured styles. Genuine started transitions were observed in both viewports; the dominant, repeated signal is the hero-card flex redistribution. No looping, ambient, scroll-driven, or keyframed animation was observed; the page body does not scroll on desktop, so there is no scroll choreography to replicate. Initial hidden states exist for modal layers (not displayed, transparent) and some hero elements start offset, but no trustworthy entrance duration was captured, so entrance timing is "not recorded" — do not invent one.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Hover / pointer enters card | Hero topic card | Flex-basis grows to 10% against siblings' zero basis; card widens, neighbours compress | 700 ms | ease | Rendered capture, both viewports, repeated |
| 2 | Pointer leaves card | Hero topic card | Flex-basis returns; row redistributes to equal shares | 700 ms | ease | Rendered capture, both viewports |
| 3 | Hover | Secondary pill (Email, Close) | Fill light-grey → white, soft shadow appears | 300 ms | ease | Rendered capture (mobile) + measured style |
| 4 | Hover | Primary pill (Book a call) | Black softens, faint shadow, slight opacity change | 400 ms | ease (default) | Measured style only |
| 5 | Hover | Modal Close pill | Fill → white, soft shadow | 300 ms | ease (default) | Measured style only |
| 6 | Check / uncheck | Plans checklist row | Label colour shift and strikethrough | 400 ms | ease (default) | Measured style only |
| 7 | All three boxes checked | Plans sticker panel | Opacity 0 → 1 (reverses on uncheck) | 200 ms | ease (default) | Measured style only |
| 8 | Click card | Modal layer | Panel and scrim appear | not recorded | not recorded | Initial hidden state measured; no duration captured |
| 9 | Close pill / Escape | Modal layer | Panel and scrim disappear | not recorded | not recorded | Behaviour confirmed; no duration captured |
| 10 | Click accordion header | Services accordion row | Body expands / collapses, icon flips | not recorded | not recorded | Structure measured; no duration captured |
| 11 | Hover project row | Work thumbnail overlay | Preview placeholder appears | not recorded | not recorded | Structure measured; no duration captured |
| 12 | Page load | Headline, cards, CTA row | Entrance from offset / transparent states | not recorded | not recorded | Initial states measured; no duration captured |
| 13 | Scroll | Page body | None — single viewport frame on desktop | — | — | Observed |

Interrupted hovers produce shortened reverse transitions (the browser rescales the remaining distance); that is standard transition behaviour, not a separate timing to implement. Do not add parallax, marquee, cursor followers, magnetic buttons, or reveal-on-scroll effects — none exist here.

## Responsive

Measured breakpoints are 991 px, 767 px, and 479 px (max-width). Behaviour by range:

- **Above 991 px (desktop, captured):** as specified — grey frame, white panel, four cards in one row, headline about 3rem, modal panel a centred reading column.
- **991 px and below (tablet, breakpoint-inferred from measured styles, not separately captured):** modal content panel widens to about 90% of the viewport; the Close pill moves to about 2% from the top and right edges; large spacing utilities step down. The card row and headline otherwise keep their structure until the next breakpoint.
- **767 px and below (captured at 390×844):** headline drops to about 2.5rem, modal titles to about 2rem; the white panel gains large bottom padding and becomes internally scrollable; the bottom call-to-action becomes a fixed bar pinned to the viewport bottom with a backdrop blur; the tiny disclaimer line is hidden; the four cards stack into a single column of full-width rows with taller artwork areas, and the hover-widen effect still fires on touch/hover as a flex-basis transition. Modal panels fill more of the screen and their content scrolls, with extra bottom margin so the fixed CTA bar never covers the last paragraph.
- **479 px and below (breakpoint-inferred):** modal titles about 1.75rem, hero content gains 5% side padding, pricing-card footer rows stack vertically, accordion artwork becomes auto-height, and checklist checkboxes grow slightly relative to the viewport.

Touch targets stay at least the pill height everywhere. Nothing essential is hover-only: cards open on tap, accordion rows toggle on tap, and project rows are plain links.

## What does not exist

- No top navigation, menu button, sidebar, or footer link columns.
- No scrolling marketing page: no feature sections, testimonials, logo wall, FAQ, blog, or newsletter block outside the four modals.
- No cookie or consent banner, no chat widget, no preloader, no custom cursor.
- No saturated brand colour, gradient hero, dark-mode toggle, or background video.
- No real photography, client logos, or screenshots — placeholder panels only.
- No account, login, search, cart, or checkout.
- No second typeface, no uppercase eyebrow labels, no numbered section markers.

## Build

Build a single self-contained HTML page (inline CSS and a small script are fine; a tiny framework is acceptable but unnecessary). Structure: outer frame section → white panel → logo, headline, card row, CTA row; then four modal layers as siblings after the panel. Implement the card widening with real flexbox (`flex: 1 1 0` on cards, `flex-basis: 10%` on hover, `transition: all 700ms ease`) so the redistribution matches §8A rather than faking widths. Modals: one open at a time, Escape closes, focus moves into the panel on open and returns to the card on close, body scroll locked while open. Accordion: button headers with `aria-expanded`, one row open at a time. Checklist: real checkbox inputs; the sticker opacity toggles only when all three are checked, labels strike through individually. Use the seven palette values from §1 and pastel mixes described in words for artwork. Placeholder panels are divs with centred captions and the radii specified. All links point to `.example` addresses. Keep the script small and dependency-free.

## Verify

- Desktop at 1440×900: grey frame visible on all sides, white rounded panel fills the rest, no page scrollbar, logo top-centre, headline two lines with grey second half, four equal cards, CTA row and disclaimer at the bottom.
- Hover each card: it widens smoothly over about 700 ms while neighbours compress; leaving restores equal widths; no colour change, lift, or tilt.
- Open each of the four cards: correct modal, scrim blur, Close pill top-right, content scrolls inside the panel, Escape and Close both dismiss, opening a second modal replaces the first.
- Work modal shows four project rows with hover previews and twelve captioned placeholders; Services accordion expands one row at a time; About shows two people and four summary statements; Plans checklist strikes labels and reveals the lilac sticker only when all three are checked, with three pricing cards below.
- Pill hovers: secondary turns white with soft shadow (~300 ms), primary softens (~400 ms).
- Mobile at 390×844: headline smaller, cards stacked full-width, CTA bar fixed and blurred at the bottom, disclaimer hidden, modals usable with internal scrolling and nothing hidden behind the CTA bar.
- Search the built file: only the seven palette hex values appear, every link uses `.example`, no real brand or person names, no cookie banner, and every image area is a labelled placeholder.
