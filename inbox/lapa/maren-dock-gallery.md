---
title: Maren Dock Gallery
sourceUrl: https://www.bisougallery.com/
siteType: Art & Culture
author: tole
tags: gallery, artworks, artists, editorial, marquee
---

# Maren Dock Gallery

## Role

You are an expert front-end developer and designer building a single-page website for a fictional contemporary art gallery. Work from this specification alone: it describes the layout, fictional copy, colour, type character, imagery treatment, and motion of the page to build. Everything named here — the gallery, the city, the artists, the artworks, the prices, the guest curator, the founder, the press mentions, and every sentence of copy — is invented for this build. Use the fictional names and wording given below exactly as written; do not substitute real galleries, real artists, real brands, real payment providers, or real addresses. Where this specification says a value is "not recorded", treat that as an instruction: render the element statically or omit the behaviour, and never invent a duration, an easing, a colour, or a feature to fill the gap.

## Goal

Build one long, editorial gallery homepage that feels like a printed exhibition journal brought to the browser: a quiet off-white ground, small plain navigation text, very large light display headings, a flowing handwritten-style script wordmark fixed to the corner of the viewport, full-bleed artwork panels, and a sequence of story-led sections — an introduction, a guest-curator feature, an artist interview, an artist profile, a short-film panel, news items, a grid of six selected artworks with dimensions and prices, a social invitation, a continuously scrolling payment-and-delivery strip, and a practical footer. The page should read as a place that sells serious work without behaving like a conventional shop: prices are shown plainly, stories come before transactions, and the only persistent commercial signals are a small cart label in the top bar and the scrolling strip near the bottom. Motion is restrained and specific: one slow infinite marquee, gentle scroll reveals, a dotted rule that fades in under section headings, a wordmark that changes colour as the background beneath it changes, and a soft overlay fade for the cart drawer. Nothing bounces, nothing spins, and there is no hero slider, no intro loader, and no pop-up interrupting the reading.

## Rules

- Build a single self-contained page. Semantic landmarks: one header, one main, one footer, headings in a logical order, and lists where the content is genuinely a list (navigation, artworks, strip items, footer links).
- Use only the measured palette values listed in §1. Do not introduce additional hex colours. Tints needed for placeholder artwork panels must be built from those values at reduced opacity over the off-white ground, or described and rendered as flat areas of the listed colours.
- Typography is specified by character, not by family name: a clean neutral grotesque sans for navigation, labels, and body text; a classic book serif for large display headings and pull-quotes; and a flowing handwritten script for the wordmark only. Do not load or name any proprietary typeface; system stacks matching those characters are acceptable.
- All imagery is placeholder media boxes: flat colour panels with a small centred label describing the intended image (for example "Placeholder — hero painting, deep burgundy field"). Never hotlink photographs, never use stock-photo URLs, and never leave an empty broken image element.
- Every link is inert and points to a fragment or to an `.example` address. Contact details use `.example` domains only. There is no working checkout, no working form submission, no account system, and no search.
- Do not build a cookie banner or any consent interface. Do not build a newsletter pop-up. Do not autoplay sound or video; the film section is a still panel with a play affordance only.
- Motion must match §8A exactly. Durations and easings listed there are measured; anything marked "not recorded" must not be given an invented timing. Respect `prefers-reduced-motion` by pausing the marquee and showing revealed content immediately.
- Keep the page fully readable with JavaScript disabled: reveal animations may enhance, but no content may depend on script to become visible in the no-script state.
- Accessibility: visible focus states on every interactive element, sufficient contrast for body text on the off-white ground, alt-equivalent labels on placeholder panels via `role="img"` and `aria-label`, and a cart drawer that can be closed with the Escape key and returns focus to the cart button.

# Replica Specification

## §1 Palette and type

Measured palette — use these values and no others:

- `#f5f5f3` — warm off-white; the page ground and the theme colour of the whole page.
- `#ffffff` — pure white; artwork card surfaces and text reversed out of dark panels.
- `#000` — black; body text, navigation, rules, and the scrolling strip's text.
- `#4c1515` — deep burgundy; the hero painting field and the darkest artwork panel.
- `#e13a06` — burnt orange-red; sparing accents — the announcement line, price highlights on two cards, and small markers beside section eyebrows.
- `#013a7e` — deep gallery blue; one artwork panel and the guest-curator portrait panel.
- `#0d2c63` — darker navy; text on the pale panels of the film section and the footer ground if a dark footer is used.
- `#9fb7b7` — muted blue-grey-green; secondary panels, dotted rules at low emphasis, and placeholder fills for photographic content.

Colour behaviour: the page is overwhelmingly off-white and black. Saturated colour arrives almost entirely through the artwork panels themselves, the way paintings supply the colour in a white-walled room. Terracotta and peach tones appear only inside placeholder artwork descriptions, rendered as the burnt orange-red above at reduced opacity. Pale grey is the off-white ground darkened with black at low opacity for hairlines and card borders. Never use gradients as decoration; flat fields only, except a subtle darkening at the bottom edge of the hero panel so the fixed wordmark stays legible over it.

Type character and scale:

- Wordmark: a flowing handwritten script, large, set as a single word-pair "Maren Dock" with a smaller "gallery" tucked beneath or beside it in the small sans, letterspaced, uppercase. The wordmark is fixed to the viewport corner (bottom-left on wide screens, top-left on narrow screens) and changes colour — white over dark artwork, black or theme-coloured over the off-white ground — with the measured colour transition in §8A.
- Display headings: classic book serif, light weight, very large (clamp roughly between 2.75rem and 6rem), tight leading around 1.02, slight negative tracking, sentence case, often spanning most of the content width. Section headings may mix roman and italic words for emphasis, the italic word carrying the emotional noun.
- Eyebrows and labels: small grotesque sans, uppercase, letterspaced around 0.12em, around 0.72rem, black at full strength or reduced opacity for secondary labels.
- Body text: grotesque sans, plain and quiet, around 1rem to 1.125rem, line-height near 1.55, maximum measure near 62 characters for story paragraphs. Body copy never competes with the artwork.
- Navigation: the same small sans as labels but sentence case, around 0.85rem, with an underline that appears on hover and focus (timing not recorded — see §8A).
- Prices and dimensions: small sans, tabular figures where available; "Sold" replaces the price in italic serif for sold works, a small editorial touch that keeps sold pieces feeling collected rather than unavailable.

Layout rhythm: a wide content column with generous side margins (around 2.5rem on desktop, 1.25rem on mobile), sections separated by large vertical space (6rem to 10rem on desktop), and a dotted horizontal rule — a row of small dots, not a solid line — closing most sections. The dotted rule is a signature detail: it fades in as its section arrives (see §8A) and sits flush at the section's bottom edge, full content width.

## §2 Announcement strip and top bar

At the very top, a slim announcement strip on the off-white ground carries one short centred line in small uppercase sans: "New work just in — spring hang now on the walls". The line is plain text, not a link, and the strip has no close button and no rotation.

Below it, the top bar is fixed or sticky at the top of the viewport with a transparent-to-off-white treatment that keeps it legible over the hero. Left to right it contains: a location-and-time cluster reading "HVN, DK" followed by a live local clock in the same small sans (the clock is decorative; if scripting is unavailable the location text alone remains, and no placeholder time may be shown); the primary navigation with seven labels in this order — Home, Hospitality, Artworks, Artists, About, Shows, News; and at the right edge a "Cart (0)" button. On narrow screens the seven labels collapse behind a "Menu" button placed before the cart button; the location cluster remains visible. Navigation links are inert fragments. Hovering or focusing a navigation label underlines it; the current page label (Home) carries a persistent underline. The bar's height is compact, roughly 2.5rem, and it never grows a background shadow — separation from content comes from the dotted rule or from colour contrast alone. The script wordmark is not inside this bar; it floats fixed at the viewport corner as described in §1, overlapping content as the page scrolls, always above artwork panels but below the cart drawer overlay.

## §3 Hero

The hero is a single full-width painting panel, edge to edge, roughly 92vh tall on desktop and 78vh on mobile, filled with the deep burgundy `#4c1515` as a placeholder for a large figurative canvas, labelled "Placeholder — hero painting, burgundy field with pale figures". There is no hero headline, no subheading, no call-to-action button, and no scroll indicator; the painting is the entire statement, and the fixed white script wordmark over its lower-left corner is the only typography in the first viewport besides the top bar. A caption line sits directly beneath the panel in small sans at reduced opacity: the fictional work's title, artist, year, and medium — "Night Ferry, Sanna Veldt, 2025, oil and pigment on linen" — left-aligned to the content margin. The hero loads directly with no intro animation, no loader, and no fade from black; on reload the same first viewport appears immediately.

## §4 Gallery introduction

The first text section opens with the eyebrow "About the gallery" and a large serif heading: "Art for rooms people actually live in". Two short paragraphs follow in the body sans. The first introduces the fictional gallery: set in the eastern docklands of the invented port city of Havenport, Maren Dock shows a blend of established and emerging artists — contemporary names such as Sanna Veldt, Tomas Rey, Ines Halvorsen, Bram Kessler, Odile Marchand, and Petter Lind, alongside rediscovered graphic works by the fictional mid-century printmaker Aiko Tanabe (1921–1998). The second paragraph states the belief plainly: the gallery exists to bring art into everyday life in a way that lifts a space, choosing collections not only for white gallery walls but for real interiors — homes, workspaces, hotel lobbies, anywhere people want to live among pieces that spark joy and start conversations. A text link, "Read our story", with a small arrow, closes the section; it is inert. The section is left-aligned with the text column occupying roughly the left two-thirds of the content width on desktop, leaving calm empty space on the right. A dotted rule closes the section.

## §5 Guest curator feature — "A Collector's Eye"

This feature section carries the eyebrow "Guest picks" and the serif heading "A Collector's Eye". The premise, in one short paragraph: each season the gallery asks a favourite tastemaker with a keen eye to choose three works from the collection, explaining their choices and how the pieces might live together in one room. The current edition features a fictional guest, the eyewear-shop owner Marten Vos from the invented town of Brughaven, shown in a placeholder portrait panel in deep gallery blue `#013a7e` labelled "Placeholder — portrait of the guest curator wearing his shop's printed sweatshirt". The copy notes, warmly and specifically, that he and the gallery's founder both grew up around skateboarding, graffiti, design, and punk records; that he keeps a small collection of unfashionable old cars; and that he has a fondness for the misunderstood and slightly odd — in objects and in paintings alike. Beside or beneath the portrait, three small artwork placeholder panels represent his three picks, each with a one-line caption naming the fictional work and artist. Layout: portrait panel on one side (roughly 40% width), text and the three picks on the other; stacked on mobile with the portrait first. A link, "Read the piece", closes the section. Dotted rule at the bottom.

## §6 Artist interview

Eyebrow: "In conversation". Heading in large serif: "Two years, one million dots". The section profiles a fictional represented artist, the Havenport-based painter Odile Marchand, who spent more than two years on two permanent works for an invented civic museum across the Atlantic: a vast digital mural composed of over a million individually placed and tinted dots, and a three-panel work for the museum's civics gallery. The body copy, two paragraphs, covers the making of the mural: two years inside a single project, a million dots set one at a time, the discipline of returning to the same surface every morning, and what building at that scale taught her about patience and public space. A pull-quote in large italic serif breaks the text column: "You do not finish a million dots. You simply agree, one morning, to stop." A wide placeholder panel above or below the text shows the mural in progress, rendered in muted blue-grey-green `#9fb7b7` with the label "Placeholder — mural of a million dots, studio wall". The link "Read the whole conversation" closes the section, followed by the dotted rule.

## §7 Artist profile — the constructor

Eyebrow: "Studio visit". Heading: "Rules, then impossibilities". This section features the fictional Havenport-born artist Bram Kessler, recently profiled in an invented design magazine. The copy describes a photographer visiting his studio and a writer talking with him about a practice built on rules he sets himself — draw only with the left hand for a month; build a chair that cannot be sat on; paint the same harbour window until it stops being a window — and about apparent impossibilities pursued with a straight face. He calls himself a constructor rather than an artist, and the section keeps that word in the heading area or first paragraph. Layout mirrors §5 but reversed: text on the left, a tall placeholder panel on the right in burnt orange-red at reduced opacity labelled "Placeholder — studio portrait among rule drawings". One short paragraph plus a caption line naming the fictional magazine and photographer. Link: "Read the piece". Dotted rule at the bottom.

## §8 Short film panel

Eyebrow: "Film". Heading: "The painter's unruly mind, in nine minutes". The centrepiece is a wide 16:9 placeholder panel in darker navy `#0d2c63`, labelled "Placeholder — short film still, artist at work", with a centred circular play button (white ring, white triangle) and minimal playback affordances suggested along the bottom edge — a thin progress line and a time readout reading "00:00 / 09:12" in small white sans. This is a still panel only: no video element, no embedded player, no autoplay, and clicking play does nothing beyond a subtle opacity change of the centre controls (measured timing in §8A). Beneath the panel, one paragraph: a short film follows the fictional artist Tomas Rey through the making of his spring show "Gilded Weather" — overdue, the gallery admits, but loved for how well it captures his eclectic, restless way of working — filmed, directed, and edited by the fictional filmmaker collective Studio Noord. Link: "Find out more". Dotted rule at the bottom.

## §9 News

Eyebrow: "News". Heading: "A sculpture for the harbour hotel". Two news items, each a row with a small placeholder thumbnail panel on the left, a date label in small uppercase sans, a serif subheading, and two or three lines of body text. Item one: the fictional artist Bram Kessler was commissioned to make a bespoke sculpture for the lobby of an invented harbour-side hotel, taking inspiration from the four cast-iron pillars that anchor the building's old warehouse hall; the pillars now anchor the piece. Item two: a selection of graphic works by the fictional printmaker Aiko Tanabe returns to the walls this month, including three sheets not shown since the 1970s, hung in the small back room with the reading table. Each item ends with an inert "Read the piece" link. The rows are separated by hairlines in black at low opacity. Dotted rule closes the section.

## §10 Selected artworks

Eyebrow: "Available now". Heading: the single word "Selected" in the largest serif size on the page. Below, a grid of six artwork cards — three columns on desktop, two on tablet widths, one column on mobile — each card a white `#ffffff` surface with a placeholder artwork panel, then the fictional title in serif, the artist name in small sans, dimensions, and either a price or the word "Sold" in italic serif. The six fictional works, all by Tomas Rey unless noted: "Harbour Boxing Club" — 140 × 100 cm — €4,250; "Stranger, Fifth Study" — 60 × 80 cm — Sold; "Fans of the Ferry, Forever" — 150 × 180 cm — €5,750; "The Yearly Gathering of Retired Clowns" — 200 × 180 cm — Sold; "Stranger, First Study" — 60 × 80 cm — €2,450; "They All Knew the Tide" — 280 × 100 cm — Sold. Panel colours rotate through the measured palette — burgundy, deep blue, muted blue-grey-green, burnt orange-red at reduced opacity, navy, and off-white with a black border — so the grid reads as a hang of very different paintings. Cards have no buttons and no hover lift; hovering a card may underline its title (timing not recorded). Beneath the grid, a centred link: "Browse every available work". Dotted rule at the bottom.

## §11 Social invitation

A short, quiet section: eyebrow "Elsewhere", a serif heading "Daily art, no noise", and one paragraph inviting readers to follow the gallery's fictional social account for a work a day, studio visits, and first word of new hangs — handle written as plain text "@marendock.example" with an inert link labelled "Follow along". No embedded feed, no follower counts, no platform logos drawn as images; if platform names appear they are plain text labels. The section is centred, narrow measure, generous space above and below. Dotted rule at the bottom.

## §12 Payment and delivery strip

Immediately above the footer, a full-width strip on the off-white ground carries a continuously scrolling marquee line in small uppercase sans, black text, items separated by a small dot or diamond glyph. The five items, in order: "Secure payment", "Ships worldwide", "Or pick up in Havenport", "Pay in instalments", "Buy now, pay later". The strip contains two identical copies of the item sequence side by side so the loop is seamless; the whole track translates from 0% to −100% of one copy's width, linear, infinite, at the measured 60-second duration in §8A. The strip has a hairline above and below. It is decorative reassurance, not a set of links: items are plain text, the strip is hidden from assistive technology duplication by marking the second copy aria-hidden, and under `prefers-reduced-motion` the track stands still showing the first copy. No payment-provider names or logos appear anywhere.

## §13 Footer

The footer sits on the off-white ground (or the navy `#0d2c63` with white text if a dark close is preferred — pick one and keep contrast ratios valid; off-white is the safer default). It contains four groups in a row on desktop, stacked on mobile: (1) a page list repeating the seven navigation labels as inert links; (2) a contact block — "Maren Dock Gallery", the fictional address "Kade 12, 1019 HV Havenport", email "hello@marendock.example", and phone "+31 20 000 0000" written as plain text; (3) a practical-details block — "Open by appointment", "Tuesday to Saturday, 11:00–18:00", and an inert link "Plan a visit"; (4) a short belief line in italic serif: "Art should be approachable, fun, and transparent — no snobbery, prices on the wall." A bottom row carries the copyright line "© 2026 Maren Dock Gallery" and a small credit "Site by Studio Voorbeeld" as plain text. There is no newsletter form in the footer and no social icon row; the social invitation already happened in §11. The fixed script wordmark remains visible over the footer corner and takes its dark colour there.

## §14 Cart drawer and menu overlay

Clicking "Cart (0)" opens an overlay: a dimmed full-viewport backdrop (black at roughly 20% opacity) with a centred or right-anchored panel on white reading "Your cart is empty", one line of body text — "Works you add will wait for you here." — and a close button labelled "Close". There is no checkout button, no quantity control, and no product row, because the cart is always empty in this build. On mobile, the "Menu" button opens the same overlay treatment with the seven navigation labels listed large in serif. Both overlays fade in with the measured overlay timing in §8A; closing reverses the fade. Escape closes either overlay, focus is trapped inside while open, and focus returns to the invoking button on close. No other modal, pop-up, toast, or banner exists anywhere on the page.

## §8A Motion Table

Motion below is ordered by strength of evidence: rendered behaviour first, then measured stylesheet values, then honest "not recorded" entries. Implement exactly the rows marked "build"; rows marked "do not build" are recorded so that nothing is invented in their place.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Build? |
|---|---|---|---|---|---|---|---|
| 1 | Payment strip marquee, track translating 0% → −100% of one copy, two copies for a seamless loop | On load, continuous | §12 strip track (two identical item sequences) | 60000ms | 0ms | linear, infinite iterations | Build |
| 2 | Section reveal: content container fades and settles into place as it enters the viewport; observed on six section containers at both viewport sizes | Scroll into view | Section content containers (§4–§11) | 500ms | 500ms | ease-out, fill both, one iteration | Build |
| 3 | Dotted rule fade-in under section headings; the rule's opacity animates from 0 as its section arrives | Scroll into view | Dotted horizontal rules closing sections | 200ms | 0ms | ease-out, fill both | Build |
| 4 | Fixed wordmark colour change as the background beneath it changes between dark artwork and off-white ground | Scroll (background change) | Fixed script wordmark | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Build |
| 5 | Overlay fade: backdrop and panel fade in together when the cart drawer or mobile menu opens; reverse on close | Click Cart / Menu | §14 overlay backdrop and panel | 600ms | 0ms | cubic-bezier(0.19, 1, 0.22, 1), fill both | Build |
| 6 | Film centre-controls opacity change around the play affordance | Hover / focus on film panel | §8 centre play controls | 250ms | 0ms | ease | Build |
| 7 | Navigation underline appearance on hover and focus | Hover / focus | Top-bar navigation labels | not recorded | not recorded | not recorded | Build statically: underline appears with no transition |
| 8 | Artwork card title underline on hover | Hover | §10 card titles | not recorded | not recorded | not recorded | Build statically, no transition |
| 9 | Dotted-rule registrations that resolve instantly: the great majority of dotted rules register a zero-length animation as sections pass; only the 200ms variant in row 3 is a visible effect | Scroll | Dotted rules | 0ms | 0ms | ease-out | Do not build a separate effect; row 3 covers the visible behaviour |
| 10 | Page-change view transition: incoming page fades from opacity 0 and translateY(3%) to rest; outgoing page fades to opacity 0 and translateY(−3%) | Page change | Page root | 400ms in / 150ms out | 400ms in / 0ms out | linear | Do not build — single page; recorded as a measured stylesheet value only |
| 11 | Dotted background drift: background-position travelling 100px horizontally over 20s and 100px vertically over 5s, plus reversed variants, all linear infinite | On load | No element carries these classes on the homepage | 20000ms / 5000ms | 0ms | linear, infinite | Do not build — measured stylesheet values with no observed element |
| 12 | General utility transitions on colour, background-colour, border-colour, outline, and opacity | State change | Unidentified utility-class elements | 150ms / 300ms | 0ms | not recorded per element | Do not build beyond rows 4 and 6, which are the identified instances |
| 13 | Hero entrance, announcement strip motion, social section motion, footer motion | — | §2, §3, §11, §13 | not recorded | not recorded | not recorded | Do not build — these areas are still |

Implementation notes for the table: the marquee is the only infinite animation on the page. Reveal containers start from opacity 0 only when scripting is active and the element is below the fold; content already in view on load, and all content in the no-script state, is simply visible. The 500ms reveal delay in row 2 is real and should be kept — sections breathe before they appear — but it must never leave a section blank if the observer fails; a safety timeout that forces visibility is acceptable engineering, not a design change. The wordmark colour change in row 4 is driven by which section sits beneath the fixed corner; implement it with an intersection observer toggling a colour class, keeping the 300ms transition. Under `prefers-reduced-motion`, rows 1–6 collapse to instant state changes and the marquee stops.

## Responsive

Only two viewport sizes are claimed for this specification: a desktop viewport of 1440×900 and a mobile viewport of 390×844. Behaviour between and beyond those sizes is a reasonable fluid interpolation, not a measured claim. At 1440×900: the top bar shows the location cluster, all seven navigation labels, and the cart button on one line; the hero panel fills the width at roughly 92vh; story sections use the two-column arrangements described in §5–§7; the selected grid is three columns; the footer groups sit in one row; the fixed wordmark rests at the bottom-left corner, large, over content. At 390×844: the navigation labels hide behind the "Menu" button, leaving location, Menu, and Cart in the bar; the hero is roughly 78vh; every two-column section stacks with the image panel first; the selected grid is a single column; footer groups stack; the fixed wordmark moves to the top-left, smaller, and must not cover the Menu or Cart buttons — offset it below the top bar if needed. Display headings scale with clamp so they never overflow the mobile width; body text stays at or above 1rem; tap targets are at least 44px tall. The marquee strip, dotted rules, and reveal behaviour operate identically at both sizes, with the same measured durations. No tablet-specific layout is specified or claimed.

## What does not exist

- No cookie banner, consent wall, or privacy pop-up of any kind.
- No newsletter pop-up, exit-intent modal, toast, or announcement modal; the announcement strip in §2 is static text.
- No working shop: no product pages, no add-to-cart action, no quantities, no checkout, no payment-provider branding, no account or login.
- No working forms: no newsletter signup, no contact form, no search field. Contact happens through the `.example` email address shown as text.
- No real video or audio: the film section is a still placeholder panel; there is no embedded player and nothing autoplays.
- No hero slider, carousel, or rotating banner; the hero is one still panel.
- No intro loader, splash screen, age gate, or enter-the-site gate.
- No live social feed, follower counts, share buttons, or embedded third-party widgets.
- No map, no directions widget, and no real address, phone number, artist, artwork, or brand anywhere; every name and detail is fictional and every contact uses `.example`.
- No dark-mode toggle, language switcher, currency switcher, or filter/sort controls on the artwork grid.
- No second page is built: About, Artists, Shows, and the other navigation labels are inert links, and the sections describing the gallery's story live on this single page.
- No motion beyond §8A: no parallax, no scroll-jacking, no cursor effects, no magnetic buttons, no page-transition effect in the build.

## Build

Build the page as one self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript for the clock, the reveal observer, the wordmark colour toggle, and the overlays. Structure it in the order specified: announcement strip, top bar, hero with caption, introduction, guest-curator feature, interview, artist profile, film panel, news, selected grid, social invitation, marquee strip, footer, overlay markup, and the fixed wordmark. Use CSS custom properties for the eight palette values in §1 and reference them everywhere; no other hex values may appear in the stylesheet. Placeholder panels are divs with flat palette backgrounds, a centred small label, `role="img"`, and an `aria-label` repeating the label text. The marquee track is a flex row containing two identical lists; animate the track with keyframes translating X from 0 to −50% of the track width (equivalent to −100% of one copy) over 60000ms linear infinite. Reveal containers get their 500ms ease-out transition with 500ms delay only after script confirms it can observe them. The dotted rule is a repeating radial-gradient background or a border-image of dots — either is fine as long as it reads as a row of small round dots, full content width, fading in over 200ms ease-out. The wordmark colour transition is 300ms cubic-bezier(0.4, 0, 0.2, 1) on the `color` property. Overlays fade over 600ms cubic-bezier(0.19, 1, 0.22, 1). Film centre controls transition opacity over 250ms ease. Navigation and card-title underlines have no transition. Keep total JavaScript small and dependency-free; no frameworks, no webfont downloads, no external assets of any kind. The finished page must work opened directly from disk with no network access.

## Verify

Check the finished build against this list before calling it done:

1. First viewport at 1440×900 shows the announcement line, the top bar with location, seven navigation labels, and Cart (0), the burgundy hero panel filling the width, and the white script wordmark at the bottom-left — with no headline, button, loader, or banner anywhere.
2. Scrolling the full page reveals each section in order (§4 through §13), each closing with a dotted rule, and no section is ever blank or stuck invisible.
3. The selected grid shows exactly six cards with the specified fictional titles, dimensions, prices, and three "Sold" labels in italic serif.
4. The marquee strip scrolls continuously and seamlessly at a slow, even pace, its five items in the specified order, and it stops under `prefers-reduced-motion`.
5. The wordmark changes colour smoothly as it passes from the hero and dark panels onto the off-white ground, and back.
6. Cart and (on mobile) Menu open the overlay with a soft fade; Escape and the Close button dismiss it; focus returns to the invoking button.
7. At 390×844 the navigation collapses behind Menu, sections stack image-first, the grid is one column, and nothing overlaps the fixed wordmark.
8. Search the file: the only colours present are the eight palette values from §1; the only durations present are 60000ms, 500ms with 500ms delay, 200ms, 300ms, 600ms, and 250ms; no external URLs, no real names, no payment brands, and every contact uses `.example`.
9. With JavaScript disabled, all copy, cards, and the strip items are visible and readable, and the page still looks intentional.
10. Keyboard-only pass: every link and button is reachable, focus is visible, underlines appear on focus as on hover, and the overlay traps focus while open.
