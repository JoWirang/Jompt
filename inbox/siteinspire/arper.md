---
title: Vela Living
sourceUrl: https://arper.com
siteType: E-commerce
author: tole
tags: furniture-brand, mega-menu, collection-slider, planning-ideas, editorial-homepage
---

# Vela Living

## Role

You are a front-end developer building the one-page homepage of Vela Living, a fictional Italian-style furniture house that designs chairs, lounge seating, tables, panels and accessories for homes, workplaces, hotels and restaurants. The page is a long, calm editorial catalogue: a slim white header with a wordmark, four top-level menu entries (Products, Collections, Spaces and inspirations, About us) and quiet utility links; a full-bleed muted looping hero film; then a procession of collection sliders, feature stories, planning-idea cards, sustainability essays, catalogue downloads and news cards, ending in a newsletter band and a dense, orderly footer. Nothing on the page shouts. Photography does the talking, headlines are short and uppercase or sentence-case, and every section offers exactly one understated "Discover more" style link. Build this single homepage only. Every link is an in-page anchor or an address ending in .example and goes nowhere; there is no cart, no checkout, no working search and no second page.

## Goal

One self-contained page that feels like a printed furniture catalogue that happens to scroll: white ground, near-black ink, hairline grey rules, warm stone and linen panels, and one deep green reserved for a single sustainability accent. Type is a neutral grotesque sans throughout, with a geometric sans character for display headlines. Motion is restrained and measured: the header quietly gains its shadow and solid ground as you scroll, the hero overlay settles in over about a second, slider arrows fade, card photographs scale very slowly on hover, and menus fade rather than slide. Every timing in §8A was measured on the live page or in its stylesheets; anything not recorded there rests settled. All photography and film are labelled placeholder panels. Load nothing external and play no audio.

## Rules

- Use only the fictional brand, collection names, designer names, project names, places and copy in this prompt. No real company, collection, designer, client or product name appears anywhere.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, borders, icons and placeholder fills.
- Type is described by character only. Do not name or load any proprietary font; use a generic neutral grotesque sans stack for text and a generic geometric sans stack for display headlines.
- Motion must follow §8A exactly. Anything not listed is not recorded and must rest settled — no invented fades, parallax, Ken Burns drift or scroll reveals.
- Respect reduced-motion preferences: pause the hero film on its poster panel, remove the card photograph scaling, and make menus, sliders and the header shadow change instant.
- All links point to in-page anchors or addresses ending in .example. The contact address is hello@velaliving.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: lounge chair beside a window, full bleed".
- No banner, popup, award badge or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind, and no newsletter popup — the newsletter exists only as the quiet band near the footer.
- Sliders are local and inert beyond moving between the fictional slides listed in this prompt; they fetch nothing and submit nowhere.
- Keep collection names, designer credits and years identical wherever they repeat — menu, sliders and news cards alike.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #ffffff: page ground, header ground, slider arrow discs, and light text over photography.
- Ink #0a0a0a: primary text, headlines, wordmark, icons and solid pill buttons.
- Stone grey #666666: secondary text, designer credits, captions, footer small print and form labels.
- Hairline #d1d1d1: 1 px dividers, card borders, input underlines and the vertical rule beside the search icon.
- Linen #e6e4da: warm off-white panel ground behind the collection-family list and catalogue bands.
- Taupe #b4afa6: deeper warm panel ground behind the hero-adjacent feature block and placeholder fills.
- Deep green #496a66: the single accent, used sparingly for the sustainability section eyebrow and its link underline.

Type character: body text is a neutral grotesque sans at a small, even size with generous line height and almost no letter-spacing; navigation and buttons use the same voice at a slightly larger size. Display headlines switch to a geometric sans character — clean circles, even strokes — set large, tight and often in full capitals for section titles such as "INSPIRATIONS" and "A CLOSER LOOK". Eyebrow labels are small capitals in stone grey. Designer credits sit under collection names in regular sentence case, never italic. Nothing is serif, nothing is condensed, and weights stay within regular and medium; bold appears only in the wordmark and footer column heads.

## §2 Header and mega menu

A slim white header, roughly 72 px tall on desktop, sticks to the top of the viewport. Left: the wordmark "VELA" in bold geometric capitals. Centre-left: four text entries — Products, Collections, Spaces and inspirations, About us. Right: three quiet utility links (Resources, Find us, Login) and a search icon separated from its neighbour by a 1 px hairline vertical rule. At first load, over the hero film, the header is transparent with white text and a white search icon; once the visitor scrolls, it settles to a solid white ground with ink text and a soft shadow. That settle is a 300 ms ease-out transition of background colour and shadow together (see §8A).

Hovering or focusing a top-level entry opens a full-width white mega panel beneath the header. Products lists six categories: Chairs and Stools; Sofas and Lounge; Benches; Tables and Low Tables; Panels and Storage; Accessories. Collections lists six named collections — Ondine, Bruma, Selva 46, Selva Carta, Alto 02, Vela Soft — plus a "Show All" link. Spaces and inspirations lists Planning Ideas, Spaces, Inspirations, Stories and Podcast. About us lists Find us, Our brand, Redefining Beauty, Culture, People, Press and Designers. Each panel pairs its link column with one or two labelled placeholder photographs on the right, each captioned with the link it illustrates. Sub-headings inside a panel carry a small chevron that rotates as the group opens. The panel fades in and out; it does not slide, scale or stagger its links. On narrow screens the four entries collapse behind a single "Menu" button that opens a full-height white drawer with the same groups stacked as accordions, utility links at the foot, and a close control at the top right.

## §3 Hero film

Directly under the header, a full-bleed film panel fills the first viewport: a slow, silent, looping interior scene — morning light across a lounge chair, a table, a window. It autoplays muted, loops forever, shows no controls, no progress bar and no caption, and a separate taller crop serves narrow screens. A translucent overlay and the small centred headline "The project of living well" settle in over the film shortly after load; the overlay fades over 1000 ms and the headline block over 750 ms, both on the same soft cubic-bezier curve (see §8A). There is no button in the hero and no scroll indicator. Below the film, a single quiet strip invites the visitor to stay updated with product news, events and stories, with one email field and a solid ink pill button; it is part of the page flow, never a popup.

## §4 Discover by Collection slider

A section headed "Discover by Collection" with a "Discover all" link at the right of the heading row. Beneath it, a horizontal slider shows one large collection photograph at a time on desktop — two partial neighbours peek at the edges on very wide screens — with the collection name and credit beneath the active slide: "Ondine — Design by Elena Marchetti, 2026", "Bruma — Design by Studio Norr, 2026", "Selva 46 — Design by Casa Ferri, 2004, updated 2026". Each slide carries a "Discover more" text link. Round white arrow discs, 48 px across, sit at the slider's upper right; the previous arrow starts disabled at the first slide and the next arrow disables at the last — the slider does not loop. Arrows fade their opacity over 300 ms when their state changes. There are no dots, no counter and no autoplay. Dragging or swiping moves one slide at a time, and the title under the slider updates to the newly active collection. The slide change itself has no recorded duration, so it must feel like a plain, settled cut with at most the measured 400 ms opacity-and-scale easing on the slide frame (see §8A); do not add a long glide.

## §5 Collection family and feature stories

Next, a linen panel lists one chair family as a quiet index: "Selva Collections" as the heading, then Selva Up, Selva Sensit, Selva Bench, Selva 53, Selva 46, Selva Carta, Selva 80 and Selva 60 as plain rows separated by hairlines, closing with an "Explore the collection" link. Beside or below it, a full-width feature block in capitals — "SELVA 46" — invites the visitor to discover the renewed collection over a labelled placeholder photograph of the chair in a bright room.

Then a two-column feature, "A CLOSER LOOK AT ONDINE": a large placeholder photograph of a soft, organic lounge chair on one side, and on the other a short paragraph about shapes borrowed from nature and a chair that moves easily between indoors and outdoors, with a "Discover more" link. Two smaller cards follow side by side: "Upholstered combinations", about suggested fabric pairings and colour matching for two collections, and "New outdoor catalog", offering a dedicated outdoor catalogue download. A wide project story card follows — "Casa Lume Nature and Wellness" — a hotel interior placeholder with a "Discover more" link and a small caption naming the chair used in the room and its category, "Ondine chair — Sofas and Lounge".

## §6 Inspirations, bespoke and planning ideas

A section titled "INSPIRATIONS" in large geometric capitals introduces three editorial blocks. First, "Bespoke Projects": a paragraph about the house atelier that builds custom pieces for specific project needs, with a "Discover more" link and a workshop placeholder photograph. Second, "Evolving Selva 46": a large pull-quote — "We are starting to think about furniture as something that evolves rather than gets replaced." — attributed to the fictional design studio Casa Ferri, with a "Read more" link. Third, "Explore our Planning Ideas": a slider or grid of room-setting cards, each a labelled placeholder interior with a small eyebrow reading "Planning Ideas" and a title such as "Bar and Cafeteria 09", "Executive Office 03", "Waiting Area 04", "Outdoor Eating 09", "Outdoor Lounging 01", "Training Area 04", "Restaurant 09", "Individual Workspace 04" and "Lounge Area 02". Cards are plain rectangles with hairline borders; on hover the photograph inside scales very slowly (800 ms, see §8A) while the card itself stays still. Arrows behave exactly as in §4.

## §7 Hospitality, novelties, sustainability and stories

A wide hospitality block pairs a warm hotel-lounge placeholder with the heading "Vela for Hospitality" and one sentence about hospitality shaping itself around the need to feel at home anywhere, plus an "Explore the brochure" link. Next, "2026 Novelties" lists the four newest collections — Ondine, Bruma, Selva 46, Selva Carta — as four image cards in a row with an "Explore our news catalog" link beneath.

The sustainability section is the one place the deep green accent appears: an eyebrow in green, the heading "Sustainable practices", a short paragraph asking how design can build a more responsible business, and a "Discover more" link. It is followed by a circular-design feature in capitals, "SELVA CARTA: A CIRCULAR DESIGN", describing a chair shell of layered paper bonded with natural resin that stores carbon across its life, again with one quiet link. A stories block, "VELA DESIGN STORIES", presents a podcast episode card about circular solutions and the renewed chair in recycled plastic, with a play-shaped placeholder panel that does nothing. Two catalogue bands follow on linen: "Browse our catalogues", inviting the visitor into an interactive catalogue of projects, and "Domestic Program", offering a downloadable programme of pieces available on a six-week lead time. Each band has exactly one download-style link.

Finally, a "Stories" news grid of three cards with small category eyebrows — Events, Events, Corporate — fictional headlines about a studio anniversary abroad, a sustainability conference, and a chair entering a national gallery collection, each with a two-line summary and a placeholder photograph. Card photographs use the same slow 800 ms hover scale as §6.

## §8 Newsletter band and footer

A calm newsletter band repeats the invitation from §3: heading "Stay Updated", one sentence about product, event and store news, an email field with a floating label, and a solid ink pill button reading "Subscribe". The label shrinks and lifts when the field is focused; that change is a 200 ms visibility-and-position settle, not a bounce. Beside it, a "Need information?" block offers a contact link for availability and pricing questions.

The footer is white, dense and orderly, in four columns. About us: Who We Are, Sustainability, Find us, People, Sitemap. Highlights: The Project of Living Well, Spaces and Solutions, Selva Carta, Finishes, Soft Tech, Design Week, 2026 News Catalog. Professionals: Resources, Contract Tools, Press, Care Instructions. Policies: Privacy Policy, Cookie Policy, Cookie Settings, Terms and Conditions, Corporate Governance. Beneath the columns, one small-print line gives a fictional copyright span, the company name "Vela Living Inc.", a fictional street address in a fictional city, and a telephone number in the 555 range. Footer links are stone grey and darken to ink on hover with the standard 300 ms background-and-colour settle; there are no social icons larger than the text and no badge row.

## §8A Motion Table

Evidence priority: rendered behaviour measured on the live page first, then measured stylesheet values, then script literals. Anything not listed is not recorded and must rest settled.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Scroll away from top | Header panel | Background colour settles from transparent to white and soft shadow appears | 300 ms | ease-out | Rendered |
| Page load | Hero film overlay | Opacity fades in | 1000 ms | cubic-bezier(0.25, 0.1, 0.25, 1) | Rendered |
| Page load | Hero headline block and email field | Opacity fades in | 750 ms | cubic-bezier(0.25, 0.1, 0.25, 1) | Rendered |
| Slider reaches first/last slide | Round arrow discs | Opacity fades as the arrow disables or enables | 300 ms | ease | Rendered |
| Focus / blur | Newsletter floating label | Visibility and position settle | 200 ms | ease | Rendered |
| Hover or focus a top-level entry | Mega menu panel | Opacity fades in and out, no slide | 300 ms | ease-out | Stylesheet |
| Hover a card | Card photograph inside planning-idea, category and news cards | Transform scales up very slowly | 800 ms | ease | Stylesheet |
| Slide becomes active | Slider slide frame | Opacity and scale settle | 400 ms | ease | Stylesheet |
| Hover a button or footer link | Pill buttons and links | Background colour settles | 300 ms | ease-out | Stylesheet |
| Open a menu sub-group | Small chevron beside the sub-heading | Transform rotates | 300 ms | ease | Stylesheet |
| Hover a banner-style link | Feature block link | Opacity settles | 500 ms | ease | Stylesheet |
| Slider arrow click or swipe | Slider track movement | not recorded | not recorded | not recorded | No script literal found |
| Scroll through sections | Section headings and cards | No reveal recorded; content rests settled | not recorded | not recorded | Rendered |
| Hero film | Film playback | Muted loop, no controls; loop length not recorded | not recorded | not recorded | Rendered |

## Responsive

Both a desktop width (1440 px) and a phone width (390 px) were examined, and the stylesheet carries breakpoints at 1024 px and 768 px. Above 1024 px the header shows its four entries inline, sliders show one large slide with neighbours peeking, feature blocks sit in two columns, and the novelties row holds four cards. Between 768 px and 1024 px sliders show two slides with a modest gap, feature columns narrow but stay side by side, and the footer columns wrap two by two. At and below 768 px the header collapses to wordmark, Menu button and search icon; the hero uses its taller crop; sliders show one slide with the next card peeking from the right edge and a small gap; every two-column feature stacks with the photograph first; planning-idea and news cards stack in one column; and the footer becomes a single stacked list. Nothing is hidden on small screens except the inline menu entries, which move into the drawer. Touch targets for arrows and menu rows stay at least 48 px tall.

## What does not exist

No cart, basket, price, currency or checkout anywhere, even though the house sells furniture. No working search results, account dashboard or login form beyond the quiet Login link. No consent or cookie banner, no newsletter popup, no exit-intent overlay, no chat widget, no award badge and no social feed. No dots, counters or progress bars on any slider, and no autoplay on sliders. No parallax, scroll-triggered reveals, counters, marquees or animated headlines. No second page: every collection, story and catalogue link is an in-page anchor or an .example address. No real brand, collection, designer, hotel, gallery or city name appears anywhere in the build.

## Build

Build one self-contained page with inline styles and a small amount of inline script for the header settle, mega menu, drawer, two sliders and floating label. Use semantic landmarks: header, nav, main, section, footer. Placeholder panels are plain rectangles in taupe or linen with a centred stone-grey label naming the missing photograph or film; the hero film panel is a taupe rectangle labelled as the looping interior film, with the headline over it. Icons (search, chevrons, arrows, close) are simple inline line drawings in ink or white, never emoji and never an icon font. Keep the seven hex values from §1 as the only colours in the file. Sliders move one slide at a time, disable their arrows at the ends, update the active title, and support keyboard focus and arrow keys. The mega menu opens on hover and on keyboard focus, closes on Escape, and never traps focus. Forms prevent submission and show no success state beyond the label settle.

## Verify

Check that the header is transparent over the hero at load and settles to white with shadow within 300 ms of scrolling, and reverses at the top. Check the hero overlay and headline fade once, over 1000 ms and 750 ms, and never replay. Open each mega menu entry by hover and by keyboard; confirm the panel only fades, the chevron rotates over 300 ms, and Escape closes it. Move each slider to both ends; confirm arrows disable, fade over 300 ms, the title updates, and nothing loops or autoplays. Hover a planning-idea card and confirm only the photograph scales, slowly, over 800 ms. Resize through 1024 px and 768 px and confirm the drawer menu, stacked features and peeking slider card appear as specified, with no horizontal scroll at 390 px. Search the file for hex values and confirm only the seven from §1 appear, and search for real-world brand, collection and designer names and confirm none appear. Enable reduced motion and confirm the film panel is still, scaling is gone, and menus change instantly.
