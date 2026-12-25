---
title: Signetvault — The Historical Mark Book for Design Teams
sourceUrl: https://www.logo-archive.org
siteType: Art, Culture & Media
author: agot
tags: design-history, mark-library, search, dark-interface, pricing
---

# Signetvault — The Historical Mark Book for Design Teams

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for Signetvault, a fictional subscription library of historical identity marks. The page must feel like a working research tool rather than a brochure: a centred hero with a live-feeling search field and a rotating search term, a very tall pinned scroll story that cycles through four product chapters while mark tiles stream past, a search-methods section, a designer catalogue index with oversized names, a testimonial band, a community submission band on pure black, three pricing tiers with a monthly and annual toggle, and a footer with a tag cloud. Every brand, person, place, price, quotation, and mark in this specification is fictional placeholder content. Reproduce the structure, proportions, palette, and motion exactly, and use labelled placeholder boxes wherever a real mark, portrait, or studio emblem would appear.

## Goal

Build one self-contained page, desktop-first at 1920 by 1000px and fully responsive to 390 by 844px, reading in this order: a 78px header, a hero occupying roughly the first 800px below it, an 8000px pinned scroll-story section starting near y=918px, a 1154px search-methods section, a 1000px designer catalogue section, an 878px testimonial section, a 680px black submission band, a pricing block of three equal columns, and a footer index. Total rendered desktop height is about 15715px; the mobile height is about 13508px with no horizontal overflow. Within ten seconds the visitor should understand that one subscription unlocks thousands of researched historical marks, searchable by keyword, character, and style, saveable into personal collections.

## Rules

- Fictional content only. The brand is Signetvault. Designer names, studio names, countries, mark names, testimonials, and prices in this specification are invented; never substitute real ones.
- No currency symbols anywhere. Write amounts as words, for example "nine credits a month" or "one hundred and sixty credits a month". Never use a symbol or a three-letter currency code.
- Media is labelled placeholder boxes: dark or cream rectangles with a small centred label such as "Mark placeholder", "Portrait placeholder", or "Studio emblem placeholder". No external images, no external video files, no hotlinked assets. There is no video on this page at all; do not add one.
- Links and emails use the reserved example domain, for example hello@signetvault.example, and a sentence never ends directly after that domain.
- Motion values in section 8A are measured, not decorative guesses. Implement the stated duration, delay, stagger, and easing per row. Rows labelled CDP rendered were observed in a headless rendered capture with scripted scrolling, hovering, and clicking, and those values win over stylesheet values. Rows labelled CSS measured or JS literal were measured in code but not triggered in capture; implement them anyway and label them in code comments.
- Honest caveats: this specification was assembled from fetched HTML, CSS, and JavaScript plus headless rendered captures. There was no live human browser session. The served HTML is a near-empty application shell, so most structure comes from the rendered capture and the styled-component templates inside the JavaScript chunks. Logged-in states such as collection dialogs, save toasts, and account menus were measured in code only and are described as untriggered states. The capture recorded a large number of genuine animation events, dominated by hundreds of mark-tile and tag reveals during scripted scrolling; counts per row are stated where they matter.
- Reduced motion is mandatory. The measured code contains reduced-motion blocks that switch several entrance animations off entirely; honour that intent everywhere: entrances resolve instantly to final state, floating tiles and drifting shapes stop, the rotating search term becomes static text, and hover transitions shorten to 0ms.
- Accessibility: visible focus rings in #FDE533 at 2px with 2px offset, semantic landmarks, a real form element for search with a labelled input, buttons are real buttons, the pricing toggle is a pair of pressed-state buttons, and placeholder boxes carry role img with an aria-label.

# Replica Specification

## §1 Palette and type

Palette, measured from stylesheet declarations and rendered computed styles:

- Page background, near-black zinc: #18181B. Body text on it: #FFFFFF.
- Signal yellow, primary accent, search button, selection text: #FDE533. Selection background, deep olive: #393305.
- Pure black submission band and header shadow areas: #000000.
- Muted grey for footer links, pricing tier names, and secondary copy: #A8AFB7.
- Mid grey for inactive designer names: #666666, further faded by opacity steps of 0.5, 0.26, 0.12, and 0.05 down the list.
- Cream mark-tile surfaces: #EFEBE2, #E4DFD4, and the deeper border cream #CBC4B4. Pale panel surface: #F4F4F5.
- Raised dark panels inside the scroll story: #2C2C30 with a lighter edge #3A3A3F.

Type is one neutral grotesque sans family throughout, with an italic serif used only for single emphasised words inside headings. Body copy is 16px with 28px line height. The hero headline is 64px with 64px line height, weight 400, centred, in an 880px column. Scroll-story chapter headings are 48px with 48px line height and -0.96px letter spacing. Section headings are 32px with 35.2px line height and -0.32px letter spacing, except the submission band heading at 52px with 52px line height and -1.04px letter spacing. Designer catalogue names are 60px with 67.2px line height and -1.2px letter spacing. Pricing tier names are 28px; prices are large numerals beside a small per-month note; toggle labels and footer links are 14px. Small card headings inside the search-methods section are 15px with 21px line height. Headings frequently break into two lines with the second line indented or carrying the italic serif word at half opacity.

Layout rhythm: content columns sit inside a 1440px measure starting at x=240px on a 1920px viewport. The header is 78px tall. The page shell carries 118px of top padding, being the 78px header plus 40px. Corner radii are generous on tiles, 14px on the 120px floating mark tiles, fully round on the 40px search button, and pill-shaped on calls to action at 48px height.

## §2 Header

A 78px bar on #18181B spanning the full width. Left, at x=36px, a compact 32 by 22px wordmark placeholder labelled "Wordmark placeholder". Right, two actions: a quiet "Log in" link, 84 by 36px, and a filled "Join now" pill, 104 by 36px, white text on a raised dark surface. There is no centre navigation on desktop; the header stays visually empty in the middle so the hero headline owns the first screen. On scroll the bar remains present at the top of the viewport. Hover on either action shifts background colour over 200ms ease-out, measured in CSS.

## §3 Hero and search

The hero is centred text on #18181B with very large vertical breathing room, roughly 6vw above and 10vw below the content, minimum height 80vh. The headline, in fictional copy of the same shape, reads "The only mark book you will ever need. As used by the finest design teams." with the word "mark" optionally set in the italic serif at half opacity. It sits at about y=276px, 880px wide, three lines at 64px.

Below it, a pill search form, about 560px wide, raised #2C2C30 surface, containing the static prefix "Search for" followed by a rotating term that cycles through single nouns such as "sun", "arrow", "heart", "globe", and "wave", each term rising from translateY(60%) and opacity 0 to rest over 400ms ease-out. At the right end of the form sits a 40px fully round #FDE533 button with a dark magnifier glyph. Submitting the form does nothing in the replica beyond a pressed state; it is a visual promise of search, not a working index.

Under the form, two 48px calls to action side by side: a filled pill reading "Get started for only nine credits a month" and a quiet pill reading "See pricing". Beneath them a small muted line: "Special discount for students." Around and behind the hero text, small 120px cream mark tiles with 14px radius drift on long linear loops, described in section 8A, each holding a simple geometric placeholder glyph in dark ink. Two or three large, very faint blurred shapes drift behind everything at 0.5 opacity on 60 second ease-in-out loops. The whole hero entrance is a staggered rise: headline first, then the search form, then the calls to action, each 800ms, delays 100ms, 550ms, and 700ms.

## §4 Pinned scroll story

Immediately below the hero begins the signature section: 1440px wide, 8000px tall, starting near y=918px. A text column of 420px is pinned near x=750px while the visitor scrolls; four chapters crossfade and rise through the same pinned slot as mark tiles, detail cards, and collection panels stream past on either side. The four fictional chapter headings and supporting lines are:

1. "Six thousand marks, hand-picked." — "Every mark is carefully researched and tagged, and new ones are added daily. Browse decades of design history by shape, style, designer, or year."
2. "Dive into every detail." — "See who designed it, when and where, and every tag it carries. Each one is a starting point for finding more."
3. "Go deeper with similar marks." — "Every mark leads you to more like it, so one good reference quickly turns into a whole moodboard."
4. "Save them to your own books." — "Collect your favourites into collections for every project, client, or idea, and come back to them whenever you need a spark."

Chapter headings are 48px, two lines, with the second line carrying the italic serif treatment. Supporting copy is 18px, centred within a maximum 640px measure in the chapter card, muted against the dark ground. Beside the pinned text, the streaming layer shows: rows of cream mark tiles entering as list items; a detail card naming a fictional designer, a fictional year such as 1979, a fictional country, a decade tag, and shape tags such as "Asymmetrical", "Solid", "Dynamic", "Open", and "Single Letters"; an "Add to collection" text action; a dark pill button reading "Discover similar marks", 181 by 35px; and a small toast-style confirmation reading "Saved to Asymmetrical marks". Tiles enter with a 600ms rise on cubic-bezier(0.16, 1, 0.3, 1); tag chips follow at 500ms on the same curve; detail-panel children stagger in at 400ms with 50ms steps. In capture this section alone produced hundreds of tile events and hundreds of tag events during one scripted scroll pass, so the replica must implement the reveal as a reusable intersection-driven pattern, not as a handful of hand-placed animations. A three-dimensional book-like object, built from labelled placeholder planes with a 0.34em depth and 0.03em overhang at 1.35em by 1.75em, tilts gently on a 3000ms ease-in-out alternate loop and follows the pointer with CSS variables for tilt on both axes; it appears in the collections chapter.

## §5 Search methods

A 1440 by 1154px section. Centred heading, 324px wide at 48px: "Search the way you think." with supporting copy "Every mark is meticulously tagged and categorised, so you can find it by keyword, by letter, or by the style you are after." Below, three equal cards, each 408px wide with 80px gutters, headed at 15px:

- "Keyword", illustrated by a single tag chip reading "Solid", copy: "Search by subject, shape, technique, or tag, from circle to negative space."
- "Character", illustrated by two large glyphs, a letter and a numeral, copy: "Pick a letter or number to see every mark built around it."
- "Style", illustrated by four stacked words, "Artful", "Human", "Geometric", "Natural", copy: "Slide between geometric, natural, artful, and human to discover marks by feel."

Cards are raised #2C2C30 panels on the page ground with cream placeholder artwork areas. The style card implies a slider between the four qualities; in the replica the slider is a real range input that crossfades which word is emphasised, with a 150ms ease-in-out transition on all properties, measured in CSS.

## §6 Designer catalogue index

A 1440 by 1000px section. Heading at 32px in a 520px column: "Discover the catalogues of the most prolific mark designers." Below it, a vertical index of ten fictional designer names as real buttons at 60px, each row 67px tall, starting at x=240px: "Marta Ellingsen", "Tomasz Kral", "Ingrid Voss", "Renata Alba", "Felix Marlowe", "Armando Reyes", "Paul Iversen", "Yuki Hamada", "Halloway and Bright", and "A. Lindqvist". The first name is full white #FFFFFF; the rest are #666666, and the last four fade further through opacity 0.5, 0.26, 0.12, and 0.05, suggesting a longer list continuing below the fold of the section. Hovering or focusing a name brings it to full white over 300ms ease-out on colour and opacity, and swaps a large cream mark-tile preview on the right half of the section with a 600ms transform transition on cubic-bezier(0.2, 0.8, 0.2, 1). Clicking a name is inert in the replica. The preview panel is a labelled placeholder reading "Catalogue preview placeholder".

## §7 Testimonial, submission band, and pricing

Testimonial section, 1440 by 878px. Heading at 32px in a 420px column: "Loved by designers at leading studios and brands." One large quotation in fictional copy: "Signetvault is packed with timeless mark gems that fuel my creativity. It is a must-visit for any designer aiming to level up their identity work." Attributed to a fictional "Jamie Hartley, Brand Designer", with a round portrait placeholder. A row of studio emblem placeholders sits beneath, evenly spaced, muted.

Submission band, full width, 680px tall, pure black #000000. A small eyebrow line reads "New · Community submissions". Heading at 52px in a 560px column: "Submit your best work to join the greatest." Supporting copy: "Share remarkable mark work with designers around the world and contribute to one of the most comprehensive mark platforms online." A 164 by 48px pill button reads "Submit your mark". A caption in the corner of the band, at 0.11em relative size, fades in over 400ms ease-out.

Pricing block below the band: three equal columns, each 396px wide starting at x=274px, 762px, and 1250px. Tier names at 28px in #A8AFB7: "Standard", "Student", and "Studio and Organisation". Prices are written as words in the replica: Standard "nine credits per month, billed annually", Student "five credits per month, billed annually", Studio "one hundred and sixty-five credits per month, billed annually". Each column carries a Monthly and Annually toggle pair, 73 and 74px wide, 25px tall, 14px labels, with a sliding indicator on a spring of stiffness 500 and damping 40, measured in JS. Feature lists, fictionalised: Standard lists access to six thousand marks with more added daily, search by industry, character, and styles, saving marks for research and inspiration, seeing over three hundred marks in original colour, and submitting your own marks. Student lists everything in Standard except submissions, a special student discount, and more than half off. Studio lists everything in Standard, free access for team members or students, unlimited member accounts, and unlimited studio or faculty access. Each column ends with a full-width 48px pill: "Get started", "Get started", and "Learn more". Toggling Monthly swaps each price line to a higher monthly figure written in words, with the numeral rolling over 350ms on cubic-bezier(0.16, 1, 0.3, 1).

## §8 Footer

Above the footer columns, a tag cloud of eleven single words in muted grey: "Heart", "Rotation", "Fruits", "Lines", "Face", "Transition", "Globes", "Arrows", "Mouth", "Reflection", "Sun". Then the closing line at large size: "The only mark book you will ever need." Three link columns at x=808px, 1112px, and 1416px, each 264px wide, 14px labels in #A8AFB7 with 28px row rhythm: first column headed by the brand name with "Pricing", "For institutions", and "Articles"; second headed "Account" with "Sign up" and "Log in"; third headed "Follow" with three social labels written as plain words, "Photo feed", "Short posts", and "Professional network". A contact line reads "Write to hello@signetvault.example, and a human will reply." The final line is a fictional copyright: "Copyright 2026 Signetvault Ltd. All rights reserved."

## §8A Motion Table

Source labels: CDP rendered means observed in the headless capture; CSS measured means read from styled-component templates or the inline style block; JS literal means read from animation-library calls in the chunks. CDP values win where both exist. The standard capture recorded 1365 genuine animation events and the interact capture 457; consent, loader, and spinner artefacts were excluded, and none were present. One zero-duration WAAPI event with a linear easing was treated as an artefact and is not listed.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Page load | Page shell, all properties, transform-origin top centre | Settled shell state | 1200ms, delay 150ms | cubic-bezier(0.08, 0.82, 0.17, 1) | CSS measured |
| 2 | Page load | Hero headline, opacity and translateY | Opacity 0, translateY(16px) to opacity 1, translateY(0) | 800ms, delay 100ms | cubic-bezier(0.2, 0.8, 0.2, 1) in CSS; capture reported the keyframe easing as linear | CDP rendered, 1 event |
| 3 | Page load | Search form, opacity and translateY | Same rise as headline | 800ms, delay 550ms | cubic-bezier(0.2, 0.8, 0.2, 1) in CSS | CDP rendered, 1 event |
| 4 | Page load | Hero calls to action row, opacity and translateY | Same rise | 800ms, delay 700ms | cubic-bezier(0.2, 0.8, 0.2, 1) in CSS | CDP rendered, 1 event |
| 5 | Rotating term change, repeating | Search term word, opacity and translateY | Opacity 0, translateY(60%) to opacity 1, translateY(0) | 400ms per word | ease-out in CSS; capture reported linear | CDP rendered, 45 events |
| 6 | Page load | Hero accent span, scale | Scale pulse through 1.4 at 65% back to 1 | 1200ms, delay 450ms | CSS keyframes; capture reported linear | CDP rendered, 1 event |
| 7 | Continuous | Small hero status span, opacity | Blinking loop | 1000ms, infinite | linear | CDP rendered, 1 event |
| 8 | Continuous | Floating 120px mark tiles, transform along a long path | Looping drift, tiles offset by per-tile delay variable | 14000ms, delays 840ms, about 5507ms, and about 10173ms across tile groups, infinite | linear | CDP rendered, about 90 events |
| 9 | Continuous | Blurred background shapes, translate3d | 0,0 to an offset point at 50% and back, opacity 0.5 | 60000ms main loop; child shapes 8000ms and 12000ms alternate | ease-in-out | CSS measured |
| 10 | Continuous | Book object in collections chapter, rotate and tilt variables | Gentle alternate tilt, pointer-follow tilt on both axes | 3000ms, infinite alternate | ease-in-out in CSS; capture reported linear | CDP rendered, 3 events |
| 11 | Scroll into view | Mark tile list items, opacity and transform | Rise into place | 600ms, no stagger delay recorded per item | cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered, 792 events in standard capture, 180 in interact |
| 12 | Scroll into view | Tag chips, opacity and transform | Rise into place | 500ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered, 388 events standard, 92 interact |
| 13 | Scroll into view | Detail panel children, opacity and transform | Staggered rise | 400ms, delays 0ms, 50ms, 100ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered, 6 events |
| 14 | Panel state change | Detail panel container, opacity | Fade out or settle | 150ms | ease-out | CDP rendered, 6 events |
| 15 | Pricing toggle | Price numeral span, transform and opacity | Roll to new figure | 350ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered, 4 events |
| 16 | Hover or focus | Catalogue preview and similar-marks spans, transform | Slide and settle | 600ms | cubic-bezier(0.2, 0.8, 0.2, 1) | CDP rendered, 38 events in interact capture |
| 17 | Hover or focus | Designer name buttons, colour and opacity | #666666 and faded opacity to #FFFFFF at opacity 1 | 300ms | ease-out | CDP rendered |
| 18 | Hover | Overlay caption span, opacity | Opacity 0 to 1 | 400ms | ease-out | CDP rendered, 2 events |
| 19 | Hover | Buttons and links, background-color | Surface shift | 200ms and 300ms variants | ease-out | CSS measured |
| 20 | Hover | Icon glyphs, fill | Fill colour shift | 300ms | ease-out | CSS measured |
| 21 | Hover | Cards and slider emphasis, all properties | Emphasis swap | 150ms | ease-in-out | CSS measured |
| 22 | Hover | Mark tile artwork, transform | Slow zoom or settle | 600ms | cubic-bezier(0.2, 0.8, 0.2, 1) as rendered in row 16 | CSS measured |
| 23 | Unlock list entrance, untriggered | Locked mark rows, opacity and transform | Staggered rise, delay grows 60ms per row | 450ms, stagger 60ms | easeOut | JS literal |
| 24 | Collection dialog open, untriggered | Dialog panel, scale and opacity | Spring pop | 400ms spring, bounce 0.2; a 360ms spring variant at bounce 0.2 | spring | JS literal |
| 25 | Toast enter and exit, untriggered | Toast, opacity and translateY | Enter from translateY(-8px), exit back | 200ms enter, 120ms exit | easeOut family | JS literal |
| 26 | Save confirmation, untriggered | Saved-state pill, layout | Spring settle, stiffness 500, damping 40 | Spring, no fixed duration | spring | JS literal |
| 27 | Hero wordmark lockup, untriggered | Lockup children, opacity and translateY | Staggered rise, delay 60ms per child, hover scale 1.01 on first child | 350ms, stagger 60ms | easeOut | JS literal |
| 28 | Section intro, untriggered | Intro block, opacity and translateY | Rise after a pause | 700ms, delay 300ms | easeOut | JS literal |
| 29 | Mark detail image, untriggered | Detail artwork, keyframed states at 0, 20, 50, 75, and 100 percent | Multi-state settle | 600ms | easeOut | JS literal |
| 30 | Small controls, untriggered | Icon buttons, background-color | Near-instant press feedback | 50ms | ease | CSS measured |

Implementation library: use a WAAPI-capable animation helper for rows 11 to 15, for example the free Motion library or plain element.animate calls with the exact cubic-bezier values; CSS keyframes cover rows 2 to 10; springs in rows 24 and 26 can be approximated with a small spring solver or the same free library. Scroll behaviour: rows 11 to 13 fire once per element on intersection at roughly half visibility, and the pinned chapter text crossfades as scroll progress crosses each quarter of the 8000px section. Reduced-motion fallback: rows 5, 7, 8, 9, and 10 stop entirely; rows 2 to 4, 11 to 15, and 23 to 29 resolve instantly to final state; hover rows shorten to 0ms.

## Responsive

Breakpoints measured in CSS: max-width 1440px, 1024px, 900px, 800px, 768px, 680px, 440px, and 430px, plus a hover-capable media query guarding hover-only states. At 390 by 844px the rendered capture shows no horizontal overflow, hero headline at 36px, and total height about 13508px. The 1440px content measure becomes full width with 20px side padding below 1024px. The pinned scroll story keeps its pin on mobile but the chapter text column widens to the padded measure and tiles stream in a single column; floating hero tiles shrink from 120px with -60px offsets to smaller tiles with -28px offsets at 768px and below. Search-method cards stack vertically below 800px. Designer names step down from 60px toward 36px and the preview panel moves below the index. Pricing columns stack below 900px, each full width, toggle pairs staying inline. Footer columns wrap two per row, then one per row below 440px. The header keeps log-in and join actions visible at all widths; the wordmark placeholder remains at left.

## What does not exist

- No video element, no audio, and no canvas scene anywhere on the page.
- No cookie banner, consent wall, or newsletter pop-up in the captured state.
- No working search index, account system, checkout, or submission upload; the form, toggles, and buttons are visual and stateful only within the page.
- No centre header navigation and no hamburger menu on desktop.
- No light theme; the page is dark from header to footer, with cream used only inside mark tiles.
- No real marks, portraits, studio emblems, or designer names; every such element is a labelled placeholder or a fictional name from this specification.
- No horizontal scroll at any measured width.

## Build

Build a single page with semantic landmarks: header, main with hero, scroll story, search methods, catalogue, testimonial, submission band, and pricing sections, then footer. Use CSS custom properties for the palette in section 1. Implement the pinned scroll story with position sticky for the chapter text inside the 8000px section and an intersection observer for tile and tag reveals. The rotating search term cycles on a timer, pausing under reduced motion and when the tab is hidden. The pricing toggle swaps price lines written in words and rolls numerals per row 15. The designer index swaps the preview placeholder per row 16 and is fully keyboard operable. All placeholder boxes are divs with role img, an aria-label, and a visible centred label. No external requests of any kind: no fonts, images, scripts, or stylesheets from a network. System font stack only, described by character in section 1.

## Verify

- Header fences carry the fictional title, the exact sourceUrl, a valid siteType, author agot, and five comma-separated tags on one line.
- The fictional brand and every person, place, price, and quotation differ from any real ones; amounts are words with no currency symbols or codes.
- Desktop height is near 15715px and mobile near 13508px with no horizontal overflow at 390px.
- Hero entrance delays read 100ms, 550ms, and 700ms at 800ms duration; the rotating term rises over 400ms.
- Tile reveals run 600ms and tag reveals 500ms, both on cubic-bezier(0.16, 1, 0.3, 1), firing once per element on scroll.
- Floating tiles loop at 14000ms linear with the three recorded delay groups.
- Designer names start at #666666 with the recorded opacity fade steps and reach #FFFFFF on hover and focus over 300ms.
- Pricing toggle indicator uses the stiffness 500, damping 40 spring and price numerals roll over 350ms.
- Reduced motion stops loops and resolves entrances instantly.
- Every media area is a labelled placeholder and the page makes zero external requests.
