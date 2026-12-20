---
title: Vale & Verity Studio
sourceUrl: https://parker.studio/
siteType: Agency & Studio
author: tole
tags: branding, studio, serif, portfolio, clocks
---

# Vale & Verity Studio

## Role

You are a front-end developer building the website of Vale & Verity Studio, a fictional brand and digital design studio. The site has two views: a homepage and a studio view. The homepage opens with a thin top bar and a huge centred serif statement whose three key words are underlined, then a studio introduction, a large tilted pale-green services card, a project list set as large text rows with image panels, a quiet invitation to start a project, a deliberate empty white gap, and a pale grey footer carrying live clocks for three cities. The studio view explains a three-phase way of working, lists three services, introduces an eleven-person team, names clients and partners, sets out six pillars of a brand, and closes with featured projects above the same footer. A menu button slides a sidebar in from the left, and a small custom cursor — a crosshair with a tiny circle at its top-right — follows the pointer across both views. Every photograph area is a labelled placeholder panel in a flat measured colour or a tone described in words; no real photography, logo file, video, or audio is loaded anywhere.

## Goal

The site should feel bright, editorial, and playful without ever becoming busy: a white page, black text, one very large elegant serif carrying the headlines, and small plain sans-serif labels, buttons, and body copy keeping everything else quiet. Colour arrives in confident flat accents — a bright blue enquiry button, a yellow newsletter button, a pale mint-green services card tipped at a slight angle, and pink, pale-yellow, and pale blue-grey hover markers. Motion is quick and precise where it was recorded: hero rows fade and slide in over 160 ms and 170 ms on load, the sidebar and the page content shift together over 520 ms, small header and title changes run between 120 ms and 240 ms, a card shadow eases over 480 ms, and the footer clock second hands sweep continuously, one revolution every 60,000 ms. Nothing bounces, loops decoratively, or moves on its own besides those clock hands.

## Rules

- Use only the fictional studio, people, clients, projects, cities, and copy in this prompt. Invent no further projects, clients, dates, prices, or contact details.
- Keep the palette to the six measured hex values below. Add no further hex anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is black, white, or a tone described in words, or one of the six at partial opacity.
- Motion must follow the motion table exactly. Where a duration is not recorded, change the element instantly or keep it settled, and never invent a timing to make a section feel livelier.
- The underlined hero words, the enquiry button, the newsletter button, the footer social labels, and the footer legal labels are inert, because where they lead was never verified. They must not open pages, forms, or mail clients.
- The only working navigation is between the two views of this site and the menu sidebar opening and closing. The view switch itself has no recorded timing, so it happens instantly with no fade.
- The large white gap above the homepage footer is deliberate and stays empty. Do not fill it with a banner, a quotation, a logo row, or any invented section.
- Every image area is a labelled placeholder panel. Load no real image, icon font, video, or media file.
- The only contact address allowed is the placeholder address given in the footer section, on an `.example` domain.
- No cookie, consent, privacy, or age prompt of any kind appears, at any width.

# Replica Specification

## §1 Palette and type

Six measured colours, and no others:

- `#2b3eb1` — bright blue. The enquiry button in the header and sidebar, and the strongest accent markers.
- `#b7e3b6` — pale mint-green. The large tilted services card on the homepage.
- `#88d8c0` — mint-teal. Secondary placeholder panels and one of the coloured bars in the hero tooltip.
- `#fbffa7` — pale yellow. The newsletter button and pale-yellow hover markers.
- `#ffc1e8` — soft pink. Hover markers and one of the coloured bars in the hero tooltip.
- `#c41e3a` — deep red. A rare small marker only, such as a single tooltip bar or a tiny status dot; never a full section or button.

Black and white may be used plainly — white for the page ground and cards, black for text and the custom cursor — and the footer grey, the pale blue-grey hover marker, and any placeholder tone beyond the six above are described in words and mixed from black and white at partial opacity. Add no further hex for any of them.

Type has two characters. Headlines, including the hero statement, the section headings, and the large project rows, use a very large elegant serif with fine, high-contrast strokes and generous line-height, centred on the homepage and left-aligned only where a section below says so. Labels, buttons, body copy, team and client names, and footer text use a small plain sans-serif, quiet and neutral, with the smallest labels lightly letter-spaced. A monospace character may be used sparingly for clock readouts and the small dice tile in the sidebar. No proprietary font name is specified; choose freely available faces with those characters and use their regular and medium weights only.

## Header

A thin top bar sits across the top of both views on the white ground. On the left is the wordmark "Vale & Verity Studio" in the small sans-serif. In the centre is a menu button reading "Open menu". On the right is a bright blue button reading "Inquire" in white text; it is inert and leads nowhere. The bar is present from the first paint and settles in with the hero on load; no separate header entrance timing was isolated, so build no distinct header animation beyond the hero-row timings in the motion table. Hovering the blue button animates its background colour and all four corner radii over 120 ms with an ease-out curve, and its label's opacity over the same 120 ms, so the button visibly softens and rounds under the pointer and returns when the pointer leaves. The menu button's inner icon shifts with a 150 ms ease-out transform when the sidebar state changes. No other hover change is specified for the wordmark or the menu label.

## Hero

The hero is a huge centred serif statement set over three lines on the white ground, reading exactly: "We shape brands, websites and campaigns made to stir hearts, minds and moments." The words "hearts", "minds", and "moments" are underlined. They render as underlined words only and are inert; clicking them opens nothing. On load, the headline rows fade in over 160 ms while sliding up from under their line over 170 ms, both with cubic-bezier(0.22, 1, 0.36, 1) easing, arriving settled and fully opaque; companion hero lines fade with a 520 ms opacity transition using cubic-bezier(0.33, 1, 0.32, 1), and the hero copy block carries a 700 ms transform transition with cubic-bezier(0.77, 0, 0.175, 1) as it settles. Hovering the word "moments" shows a small floating tooltip panel to its right containing a short stack of coloured bars — pink, mint-teal, pale yellow, and one deep red bar — above the single word "Moments". The tooltip's own appearance timing was not recorded, so it appears and disappears instantly with the hover, with no invented fade or slide. No image, button, or scroll cue belongs to the hero.

## Intro

Below the hero, a long centred column introduces the studio. The heading reads "We Are Vale & Verity" in the large serif, with a small sans-serif line beneath it reading "We Are Hiring". Two short paragraphs follow, exactly: "Vale & Verity is a brand and digital design studio. We help brands show up clearly, connect deeply, and move people to act." and "A brand is a promise. And promises are built through design, content and experiences. We do the best work for brands who are building something they believe in." The paragraphs are centred, set in the small sans-serif at a comfortable reading width, with generous white space above and below. The hiring line is plain text, not a link, and no portrait, logo row, or statistic accompanies this section.

## Services card

The services are presented inside one large pale mint-green card, tilted at a slight angle against the white page, wide enough to dominate the column. Inside it, a single line of serif text reads exactly: "Our services are tailored to the needs of your brand…" — the ellipsis is part of the copy and the sentence is deliberately left unfinished; do not complete it, and do not add a service list, prices, or a button inside the card. The card's shadow eases over 480 ms with cubic-bezier(0.45, 0, 0.55, 1) when its state changes under interaction, as recorded for the yellow call-to-action card family in the motion table; the tilt itself is static and never straightens, wobbles, or follows the pointer. Generous white space surrounds the card so the angle reads as a deliberate, playful interruption in an otherwise centred page.

## What We Work On

The heading reads "What We Work On" in the large serif, centred, with a small sans-serif category line beneath it reading exactly: "Design, Strategy, Content, Digital Marketing". A further line reads "A new way to look at the world". Below, the project list is three large serif text rows, each paired with a labelled placeholder panel standing for a project image, captioned in small sans-serif, for example "Project image: a harbour at first light". The three rows read exactly, in order: "We built a brand with the world in mind.", "The 2025 Year in Review", and "We built a campaign that made climate action personal." The rows are not links and open nothing. Section titles of this kind change colour over 220 ms with an ease curve when hovered or focused, as recorded in the motion table; the project rows and panels themselves have no recorded hover movement, so keep them still. No dates, client names, tags, or result figures accompany the rows beyond the captions on the placeholder panels.

## Start a New Project

A centred invitation closes the homepage content. The heading reads "Start a New Project" in the large serif, with a small sans-serif line beneath it reading "Take the next step". No form, button, or contact detail is attached to this section in the build; it is a statement, not a funnel. Below it sits the deliberate large white gap — an empty stretch of page roughly a screen tall — before the footer begins. The gap contains nothing at any width: no text, panel, rule, or animation. Its emptiness is part of the design and must survive every responsive change.

## Menu sidebar

Clicking "Open menu" slides a sidebar in from the left edge while the page content, the header's leading cluster, and the header's centre slot shift right to make room, all over 520 ms with cubic-bezier(0.55, 0.085, 0.675, 0.19) easing; the menu icon wraps through the same 520 ms transform, and on a narrow screen a backdrop layer moves with the same timing. The sidebar contains, from top to bottom: a short menu listing the two views, "Home" and "Studio", which switch views instantly when chosen; a line reading "Live from Vale Radio"; a line reading "Toronto, CA"; a small square tile labelled "d20" in the monospace character, rendered as a static tile that rolls nothing and opens nothing; a bright blue "Inquire" button, inert; and a yellow "Join Our Newsletter" button, inert, opening no form. A close control in the sidebar slides it back out over the same 520 ms curve, returning the content and header clusters to their resting positions. Nothing else lives in the sidebar — no social links, no search, no account area.

## Studio view — phases and services

The studio view replaces the homepage content beneath the same header, switching instantly with no recorded transition. It opens with the line "We work in three phases, so you always know where you stand." in the large serif, followed by the three phases as large quiet rows, exactly: "01 Discover", "02 Design", and "03 Deliver". No descriptions accompany the phases. Below, the three services stand as three further large rows, exactly: "01 — Brand", "02 — Digital", and "03 — Content", again with no descriptions, prices, or links. The rows are separated by hairline rules in a grey described in words, and the section titles among them take the same 220 ms ease colour change on hover or focus as the homepage titles.

## Studio view — team, clients, pillars, featured work

The heading "Meet the team" introduces eleven names set as a calm list in the small sans-serif, in this order: "Mara Vale", "Jonas Verity", "Priya Anand", "Tom Ellery", "Sofia Lindqvist", "Ben Okafor", "Clara Whitfield", "Owen Marsh", "Nina Petrova", "Sam Delacroix", and "Ruth Calloway". No portraits, roles, or biographies accompany the names. The heading "Our Clients and Partners" follows, with a single flowing line of fictional client and partner names: "Northlight Ferries, A Quieter Kind of Bank, Halcyon Hotels, Fernway Athletics, Maison Verre, and The Slow Post". The heading "Pillars of a brand" introduces exactly six pillar names and nothing more: "Values", "Vision", "Voice", "Visual Identity", "Audience", and "Value Proposition" — no explanatory text is invented for any pillar. The view closes with the heading "Featured Projects" and four large serif rows, exactly: "Fernway Athletics", "Maison Verre", "Halcyon Hotels", and "A Quieter Kind of Bank", each optionally paired with a labelled placeholder panel. The featured rows are not links and open nothing.

## Footer

The footer is a pale grey band, the grey described in words and mixed from black and white, arranged in three columns on a wide screen. The first column carries the line "Vale & Verity Studio, Ltd" and the line "Working from: Amsterdam, NL / Singapore, SG / Toronto, CA", together with the placeholder contact address "hello@valeandverity.example". The second column carries three live clocks, one per city, each showing the city name, a small analogue face whose second hand sweeps continuously — one full revolution every 60,000 ms, linear, repeating forever, offset per city so each hand shows that city's true seconds — and a digital readout in the monospace character that updates every second. The clocks show real current time in each city, never a fixed snapshot. The third column carries the social labels "Instagram, LinkedIn, Substack" as inert text, the line "© 2026 Vale & Verity Studio, Ltd — All Rights Reserved", and the legal labels "Terms of Service, Privacy Policy, Cookies", also inert. The same footer closes both views. Nothing in the footer animates besides the clock hands and the per-second readout updates; there is no newsletter form, map, or back-to-top control.

## Custom cursor

Across both views, the pointer is accompanied by a small custom cursor: a fine black crosshair with a tiny circle at its top-right, following the mouse smoothly and sitting above all content without ever blocking a click. It does not grow, label itself, or change shape over links and buttons, because no such behaviour was recorded. On touch devices, where there is no pointer, the custom cursor simply does not appear, and the ordinary system cursor remains available wherever a pointer exists. The cursor is decoration only; removing it must not change any layout or interaction.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Hero row fade-in | Load | Hero headline rows | Rows fade from transparent to opaque | 160 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) | Opacity |
| Hero row slide from under | Load | Hero headline rows | Rows slide up from under their line into place | 170 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) | Transform |
| Hero companion line fade | Load | Hero lines | Lines fade to full opacity | 520 ms | 0 ms | cubic-bezier(0.33, 1, 0.32, 1) | Opacity |
| Hero copy settle | Load / state change | Hero copy block | Copy block transform settles into place | 700 ms | 0 ms | cubic-bezier(0.77, 0, 0.175, 1) | Transform |
| Sidebar slide and content shift | Click "Open menu" / close | Sidebar, page content, header clusters, menu icon, narrow-screen backdrop | Sidebar slides in from the left while content and header shift right; reverse on close | 520 ms | 0 ms | cubic-bezier(0.55, 0.085, 0.675, 0.19) | Transform, left, margin |
| Menu icon shift | Click | Menu button inner icon | Icon shifts with the sidebar state | 150 ms | 0 ms | ease-out | Transform |
| Enquiry button hover | Hover | Header "Inquire" button and its label | Background colour and corner radii soften; label opacity changes | 120 ms | 0 ms | ease-out | Background colour, border radius, opacity |
| Section title colour | Hover / focus | Section title links | Title colour changes and returns | 220 ms | 0 ms | ease | Colour |
| Stacked card fade | State change | Stacked card layer | Card layer fades between states | 240 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) | Opacity |
| Call-to-action card shadow | Hover / state change | Yellow call-to-action card | Box shadow eases to its hover state and back | 480 ms | 0 ms | cubic-bezier(0.45, 0, 0.55, 1) | Box shadow |
| Showreel panel corners | State change | Showreel panel in the sidebar area | Corner radii ease between states | 450 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) | Border radius |
| Footer clock second-hand sweep | Continuous | Three footer clock second hands | Each hand sweeps one revolution per minute, offset to its city's seconds | 60,000 ms per revolution, repeating | Offset per city | linear | Rotation |
| Footer clock readout | Continuous | Three digital clock readouts | Readout updates to the current second in each city | Every 1,000 ms | not recorded | not recorded | Text update |
| "Moments" tooltip | Hover | Hero word "moments" and its tooltip panel | Tooltip with coloured bars appears to the right; timing was not recorded, so it appears instantly | not recorded | not recorded | not recorded | not recorded |
| View switch | Click | Whole page, Home to Studio and back | Content swaps instantly; no fade timing was recorded | not recorded | not recorded | not recorded | not recorded |
| Scroll reveal of sections and panels | Scroll | Intro, services card, project rows | No distinct scroll-triggered timing was isolated; sections render in their final visible state | not recorded | not recorded | not recorded | not recorded |
| Custom cursor follow | Pointer move | Crosshair cursor | Follows the pointer; no lag or easing value was recorded | not recorded | not recorded | not recorded | not recorded |

Notes on the table: the built timings come from rendered observation at a desktop width of 1,440 by 900 and a phone width of 390 by 844. The 520 ms sidebar slide and content shift, the 220 ms title colour change, the 480 ms card shadow, the 700 ms hero copy settle, and the 60,000 ms clock sweep were recorded at both widths with identical values. The 160 ms and 170 ms hero-row timings, the 520 ms hero line fade, the 120 ms enquiry-button hover, the 150 ms menu icon shift, the 240 ms stacked-card fade, and the 450 ms showreel corner easing were recorded at the desktop width; apply the same values at narrow widths rather than inventing separate ones. The clock hands run with negative offsets so each hand starts mid-revolution at its city's true second; reproduce that by initialising each hand from the city's current seconds, not by delaying the animation. Every "not recorded" row is built without invented timing: instant changes, final visible states, and a cursor that simply follows.

## Responsive

Two widths were exercised in rendered observation, a desktop width of 1,440 by 900 and a phone width of 390 by 844, and the timings recorded at both held identically; no exact breakpoint values are claimed, so choose breakpoints that achieve the following layouts and keep every timing the same across widths. On a wide screen, the header shows the wordmark, the centred menu button, and the blue enquiry button in one row; the hero statement spans three centred lines at full display size; the intro, services card, project rows, and invitation sit in one long centred column with the tilted card breaking the column's edge; the sidebar slides in as a left panel while the content shifts right; the studio view's phase, service, team, and featured rows sit in the same calm column; and the footer holds its three columns side by side with the three clocks in a row. On a narrow, phone-width screen, the header keeps the wordmark, menu button, and enquiry button in one compressed row; the hero statement shrinks but stays very large and centred over its three lines, with the underlined words intact; the services card keeps its tilt and spans nearly the full width; project rows stack above their placeholder panels; the sidebar covers most of the screen width with its backdrop layer moving on the same 520 ms curve; team names and pillar names stack in one column; and the footer columns stack vertically with the clocks one above another, still sweeping and updating every second. The empty white gap above the homepage footer remains empty at both widths, the custom cursor does not appear without a pointer, and nothing gains further animation on the narrow screen.

## What does not exist

- No cookie, consent, privacy, or age banner or prompt, at any width.
- No working destination behind the underlined hero words "hearts", "minds", or "moments", the "Inquire" buttons, the "Join Our Newsletter" button, the social labels, or the legal labels; all are inert.
- No completed version of the services sentence; it ends with its ellipsis exactly as written.
- No content of any kind inside the large white gap above the homepage footer.
- No explanatory text for the six pillars, the three phases, or the three services beyond their names.
- No portraits, roles, or biographies for the eleven team members, and no logos for the clients and partners.
- No project detail pages; the project and featured rows open nothing.
- No contact form, newsletter signup form, search, account area, shop, or booking flow anywhere.
- No video, audio, autoplay media, ticker, marquee, parallax, or looping ambient motion besides the clock hands.
- No scroll-triggered reveal animation; sections render in their final visible state.
- No real photography, logo files, or icon fonts; every image area is a labelled placeholder panel.

## Build

Build a single self-contained page with two switchable views, Home and Studio, sharing one header, one sidebar, one footer, and one custom cursor. Use semantic landmarks: a header for the top bar, a main region whose sections appear in the order specified for each view, an aside for the sidebar, and a footer for the grey band. Keep all copy exactly as written in this prompt, including the unfinished services sentence and its ellipsis. Implement the motion table with CSS transitions and animations using the exact durations and easing curves tabled; initialise each clock hand from its city's current seconds so the 60,000 ms linear sweep is truthful from the first frame, and update the digital readouts every 1,000 ms. The tooltip, the view switch, and every "not recorded" behaviour change instantly. Placeholder panels are flat measured colours or word-described tones with small sans-serif captions. With scripting disabled, both views' content, the sidebar contents, and the footer remain readable in their final states, the clocks show a static readout, and no section is hidden waiting for an animation that will never run. Respect reduced-motion preferences by settling every element instantly while keeping the clocks' readouts updating.

## Verify

- The header shows "Vale & Verity Studio", "Open menu", and the blue "Inquire" button in one row on both views, and the enquiry button softens its background and corners over 120 ms on hover.
- The hero reads exactly "We shape brands, websites and campaigns made to stir hearts, minds and moments." over three centred serif lines, with "hearts", "minds", and "moments" underlined and inert, the rows fading in over 160 ms and sliding from under over 170 ms on load.
- Hovering "moments" shows the tooltip panel with its coloured bars and the word "Moments" instantly, and it vanishes instantly when the pointer leaves.
- The intro heading, hiring line, and both paragraphs appear exactly as specified, centred, with no link or image attached.
- The tilted pale mint-green services card carries only the unfinished sentence ending in its ellipsis, and its shadow eases over 480 ms on state change.
- "What We Work On", its category line, its world line, and the three project rows appear in order with labelled placeholder panels, and section titles change colour over 220 ms on hover.
- "Start a New Project" and "Take the next step" appear above a large empty white gap that contains nothing at any width.
- Clicking "Open menu" slides the sidebar in over 520 ms while the content and header shift right on the same curve; the sidebar holds the two view links, "Live from Vale Radio", "Toronto, CA", the static "d20" tile, and the inert blue and yellow buttons, and the close control reverses the motion.
- The studio view shows the three phases, the three numbered services, the eleven team names, the client line, exactly six pillar names with no added text, and the four featured rows, switching instantly from the homepage.
- The grey footer shows the studio line, the three working cities, the `.example` contact address, three live clocks whose second hands each complete a revolution in 60,000 ms with per-second readouts, the inert social and legal labels, and the copyright line, on both views.
- At 390 by 844 the header compresses, the hero stays large and centred, the card keeps its tilt, rows and footer columns stack, the sidebar covers most of the width, and every recorded timing matches the desktop values.
- No banner, form, video, ticker, parallax, real media, extra colour, or invented copy appears anywhere, and the only hex values in the build are the six measured ones.
