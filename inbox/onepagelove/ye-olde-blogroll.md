---
title: The Alderpath Index — A Hand-Kept Directory of Personal Sites
sourceUrl: https://blogroll.org/
siteType: Art, Culture & Media
author: agot
tags: directory, personal-web, curated-list, green, minimal
---

# The Alderpath Index — A Hand-Kept Directory of Personal Sites

## Role

You are a front-end developer building a single-page, hand-curated directory of independent personal websites. The page is deliberately quiet: one sticky sidebar column with the title, a short introduction, two small buttons, a topic filter, and a supporter note, beside one very long stacked list of entries. There is no hero image, no navigation bar, no footer, no search box, and no imagery at all — the entire visual identity comes from a pale-green palette, hairline borders, small rounded corners, and one humanist sans typeface. Build it with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for the topic filter. No framework, no animation library, and no icon font are needed; the only graphic is a small inline SVG logo mark.

## Goal

Recreate the measured layout and behaviour of the reference page as a fictional directory called The Alderpath Index. A visitor should land on a calm mint-green page, read in the left column that they are looking at a humanly curated list of a stated number of fine personal and independent sites that are updated regularly, with no algorithms ever, then either scroll the long entry list on the right or narrow it with one topic chip at a time. Every entry is a full-width link card with a bold title and a one-to-three-line description. Some entries carry a narrow vertical tab on the right edge marking a supporter, some carry a vertical tab on the left edge marking an interview guest, and some carry both. One wider appeal card is embedded in the list after roughly the first hundred entries. Filtering hides non-matching entries instantly, recolours the chosen chip, and clicking the same chip again restores the full list.

## Rules

- Use only the fictional brand, fictional entry titles, fictional descriptions, and fictional topic names given in this specification. Invent entry copy in the same register; never copy real site names, real people's names, or real descriptions.
- Every amount is written in words, for example "the one-coin-a-month club". Never use a currency symbol or currency code anywhere.
- The only email-style address allowed, if one is needed at all, uses the reserved example domain and never ends a sentence. Prefer no email address at all.
- No telephone numbers, no postal addresses, no maps, no photographs, and no stock imagery. The logo is a labelled placeholder box or a simple geometric inline SVG mark you draw yourself.
- Motion is limited to the exact hover transitions in the motion table. Do not add entrance animations, scroll reveals, parallax, marquees, carousels, loaders, or skeleton screens; the reference page has none of these.
- The filter is single-select: choosing a chip replaces any previous choice, and re-clicking the active chip clears the filter entirely.
- Keep the page fully usable with JavaScript disabled: the complete entry list is present in the static HTML, and the filter only enhances it.

# Replica Specification

## §1 Palette and type

The palette is a family of pale greens with one warm yellow family reserved for supporter and sponsor elements, plus a deep slate for body text. Measured values:

- Page background: #D5F5D9.
- Entry and panel background: #DEF9E2, with a lighter variant #E7FFEA and a hover variant #EBFBED.
- Hairline border: #C4E8C8.
- Body text: #2C3E50.
- Tagline and strong green title text: #297F34; secondary green text #2b7735; list-marker green #2E943A.
- Filter group title colour: #4a7950; filter chip text: #507554.
- Selected-chip and strong green scheme: background #AFECB8 (a sibling value #AFECB6 is also used), hover #C3F5CA, border and underline #9EE4A8, text and title #3A6B40, darker green #8AE293.
- Light-green scheme used by the entry list: background #DEF9E1, light background #EAFEED, hover background #EDFCEF, alt background #E5FFE8, border and underline #C4E8C7, text #2d5431, secondary text and title #3A6B40.
- Yellow scheme used by the sponsor box and supporter tabs: background #FEE698, light background #FCEAAF, dark background #F8DF91, hover background #ffefb9, border #efd98d, underline #e0c875, text #534B33, secondary text #7A6626, title #594b1e. Sibling yellow values in the same family: #FEE69A, #FEDF7B, #FFEEB9, border #EEC953, title #826E2E, text #957C2F.
- Gradient scheme for entries that are both supporter and interview guest: a left-to-right linear gradient from #AFECB8 to #FEE698, with a hover gradient from #C3F5CA to #ffefb9.
- Soft shadow used on chips, buttons on hover, and small floating labels: rgba(33, 35, 38, 0.1) 0px 10px 10px -10px.
- Pure white #FFFFFF appears only inside form controls on other pages of the same system; the homepage itself needs no white surfaces.

Typography uses one humanist sans family in three weights — regular 400, medium 500, semibold 600 — with a generic sans-serif fallback. Root font size is 15px with a 20px line height, and the layout is built on that 20px rhythm unit: paddings, gaps, radii, and column widths are multiples or simple fractions of it. Measured sizes:

- Site title: 17px, weight 600, line height 20px, colour #2C3E50.
- Tagline directly under the title: 15px, weight 500, line height 20px, colour #297F34.
- Body and entry description text: 15px, weight 400, line height 20px.
- Entry titles: 15px, weight 600.
- Small text (filter chips, floating labels): about 13px (0.87rem of the 15px root), line height one rhythm unit, weight 500 where it labels something.
- Buttons: 13px, weight 500, line height 29px.
- Vertical side tabs: 11px, weight 600, uppercase, line height 25px (1.25 rhythm units).
- Appeal-card title inside the list: 17px, weight 500.
- Fluid type tokens exist in the stylesheet (clamp-based small, base, intro, and three title sizes) but the homepage components above use the fixed sizes listed; do not scale the homepage type with the viewport.

Font rendering is antialiased, with kerning, ligatures, and contextual alternates enabled, and double-tap zoom disabled via touch-action manipulation.

## §2 Page frame and grid

The body is a centred CSS grid. On narrow screens it is a single column with a 40px gap (2 rhythm units) and padding of 60px vertical (3 rhythm units) and 20px horizontal (1 rhythm unit); above 400px viewport width the horizontal padding becomes 35px (1.75 rhythm units). At 700px and wider the grid becomes two columns — a 320px sidebar (16 rhythm units) and a flexible main column — with a 30px gap (1.5 rhythm units). At 960px and wider the columns settle at 340px (17 rhythm units) and 500px (25 rhythm units) with a 40px gap, so the whole composition is a narrow, book-like measure of about 880px plus padding, centred on the pale-green page background. There is no maximum-width wrapper beyond those column sizes, no top bar, and no footer; the list simply ends and the page background continues below it.

The sidebar header is sticky from 700px upward, pinned 20px from the top of the viewport, and 60px from the top at 960px and wider, so the title, filter, and supporter note stay in view while the entry list scrolls past. On a phone the header stacks above the list in normal flow.

## §3 Sidebar header

The header contains, top to bottom: a title block, an introduction paragraph, two buttons, the topic filter group, and a sponsor-and-supporters box.

The title block pairs a small square logo with the title and tagline. The logo is a 30px square (1.5 rhythm units) with a 5px corner radius on small screens, growing to a 40px square (2 rhythm units) at 960px and wider, where the title block becomes a two-column grid: a 40px logo column, a 20px gap, and the title column, vertically centred, with the text nudged down 2px. Below 960px the logo sits above the text. The fictional title reads "The Alderpath Index" and the tagline beneath it reads "Because personal pages are the soul of the web". Render the logo as a simple geometric inline SVG mark of your own design inside the measured square, or as a labelled placeholder box of the same size; do not reproduce any real logo.

The introduction paragraph sits 20px below the title block, uses balanced text wrapping, and reads, in fictional form: "You are viewing a humanly curated list of 1,204 fine personal and independent sites that are updated regularly. No algorithms ever!" The count is part of the sentence, set in the same size and weight as the surrounding text.

Below the introduction, 20px down, a row of two small buttons with a 10px gap: "About the index" and "Submit your site". Each button has a 1px solid #C4E8C8 border, a #DEF9E2 background, a 5px corner radius, padding of 1px top, 15px sides, 0 bottom, a 29px line height, and 13px medium text. On hover the background lightens to the hover green and the soft shadow appears, animated as specified in the motion table.

## §4 Topic filter

Fifty pixels below the buttons sits the filter group: a fieldset-like panel with a 1px solid #C4E8C8 border, a 5px radius, 15px padding, and the panel background. Its legend is a small floating label that overlaps the top border: 13px medium text, line height 25px, padding 1px top and 10px sides, a 5px radius, the alt background #DEF9E2, a 1px border, and the soft shadow. The legend text reads "Filter by topic".

Inside, fourteen topic chips wrap in a flex row with a 5px gap. Each chip is a real button element with a 1px solid border, a 5px radius, padding of 1px top and 10px sides, small text at weight 400 with capitalised labels, centred content, the alt background, chip text colour #507554, and a pointer cursor. The fictional topic set, in order, is: Art and Design; Daily Life; Digital Gardens; Directories; Food and Drink; Microblogs; Outdoor Life; Personal; Photography; Pop Culture; Science and Humanities; Society and Economics; Technology; Recently Added. Each chip carries a machine value in kebab-case matching its label.

Hovering a chip lightens its background instantly — there is no transition on chips, so the change is a hard swap. Clicking a chip selects it: the chip takes the strong green scheme (background #AFECB8, border #9EE4A8, text #3A6B40), the entry list enters its filtered state, and every entry whose topic list does not include the chosen value is removed from display instantly, with no fade, slide, or layout animation. The first and last visible entries regain the rounded top and bottom corners of the stack. Clicking a different chip moves the selection and re-filters; clicking the already-selected chip clears the scheme, removes the filtered state, and restores the full list, again instantly. The embedded appeal card is hidden while any filter is active.

## §5 Sponsor and supporters box

Below the filter, 30px down (1.5 rhythm units) in the sidebar, sits the sponsor box in the yellow scheme: a 1px solid #efd98d border, a 5px radius, 20px padding, the yellow background #FEE698, and extra bottom padding of 30px to make room for its floating title. The title, "Sponsor and Supporters", is absolutely positioned so it straddles the bottom border of the box: centred horizontally, translated down by half its own height, with a 1px yellow border, the light yellow background, a 5px radius, 13px medium text on a 27px line height, padding of 1px top and 10px sides, the yellow title colour #594b1e, no wrapping, and the soft shadow.

Inside are two short paragraphs of body text in the yellow text colour, separated by a small gap. The first says the index is sponsored by a fictional service, named as an inline link, described as the easiest way to start a personal site and connect with the open web. The second says it is also supported by the kindness and generosity of the one-coin-a-month members, with that phrase as an inline link. Inline links inside paragraphs anywhere on the page share one style: weight 600, underlined with a 2px underline in the scheme underline colour, coloured with the scheme title colour; on hover the text colour and underline colour swap toward the body text and border colours, animated over 150ms as specified in the motion table.

## §6 The entry list

The main column is a single section containing one continuous stack of entry cards in the light-green scheme, with a 10px corner radius on the stack as a whole. The stack is built from individual articles pulled together with a negative 1px top margin so adjacent hairline borders merge into single rules. Each entry's border effect is drawn with a centred background layer sized to the full width minus 2px over the border colour, giving a crisp 1px frame on every side. The first entry has 10px rounded top corners, the last has 10px rounded bottom corners, and interior entries are square.

Each entry is one large link with 20px padding (1 rhythm unit), the scheme background #DEF9E1, and inherited corner radius. Inside, the entry title is 15px semibold in the scheme title colour #3A6B40, and the description below it is 15px regular in the scheme text colour #2d5431, running one to three lines. Hovering an entry lightens its background to #EDFCEF instantly, with no transition. The whole card is the link and opens in a new tab.

For the fictional build, generate a long list — at least one hundred and twenty entries so the page scrolls and the sticky sidebar proves itself — with invented titles and descriptions in varied registers: a computing-and-mathematics journal, a photography diary, a digital garden of notes, a food notebook, a travel sketchbook, a music-technology log, a personal essay site, a design-obsessions page, a film-photography collection, a science notebook, and so on. Give each entry one to four topic values from the filter set so every chip returns a believable subset, and mark a believable minority as recently added. Descriptions are plain text, occasionally truncated mid-sentence with an ellipsis, exactly as a hand-kept list would look.

## §7 Supporter and interview side tabs

Two kinds of entries carry a narrow vertical tab outside the card edge. A supporter entry uses the yellow scheme for its card and carries a tab on its right edge, offset outward by 25px plus the border, labelled "Supporter" in rotated vertical text. An interview-guest entry carries a tab on its left edge, offset the same distance, rotated 180 degrees so it reads bottom-to-top, labelled "Interview". Both tabs are absolutely positioned to span the full height of the entry, with centred uppercase 11px semibold text on a 25px line height, a 1px border with no left border on the tab itself, the scheme background, and the scheme title colour; hovering a tab lightens its background instantly. The tabs are themselves links — the supporter tab points to a fictional support page, the interview tab to a fictional interview page — and they sit outside the main card link, so they must not be nested inside it.

Where a tab meets the end of the stack, the card corner on that side squares off and the tab takes a 5px radius on its outer corner instead, so the silhouette stays clean. An entry that is both supporter and interview guest uses the gradient scheme — green on the left blending to yellow on the right — with both tabs present, each tab separated from the card by a 1px border. In the reference list roughly one entry in eight is a supporter, roughly one in nine is an interview guest, and a smaller set is both; match those proportions loosely.

## §8 The embedded appeal card

After roughly the first hundred entries, one wider card interrupts the stack. It keeps the entry frame but its inner content has 40px padding and the panel background. It contains a 17px medium title and two or three short paragraphs of body text, with one inline link styled like the paragraph links elsewhere. Fictional copy in the same spirit: a title asking the reader to pause for one second, a note that they have already scrolled through one hundred manually curated entries and clearly enjoy the personal web, and an invitation to become a supporter by joining the one-coin-a-month club, closing with thanks. The card is not a link as a whole. While any topic filter is active, the appeal card is hidden along with the non-matching entries.

## §8A Motion Table

Motion on this page is minimal and entirely hover-driven. A global rule gives every element a transition duration of 150ms, a delay of 0ms, and an ease-out timing function, but sets the transition property to none; only the elements listed below opt specific properties back in. Everything not listed changes instantly. Rendered capture confirmed the declared values exactly: every recorded transition ran 150ms with ease-out and 0ms delay, with no disagreement between the stylesheet and the rendered result. There are no keyframe animations, no scroll-triggered motion, no entrance motion, and no JavaScript-driven animation; the filter script only toggles classes and attributes.

| # | Trigger | Element and property | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Pointer enters or leaves a sidebar button | Button background-color | Panel green #DEF9E2 → hover green #EBFBED, and back on leave | 150ms / 0ms / no stagger | ease-out | None; hover only, works the same while the sidebar is stuck | Plain CSS transition; no library needed, and none should be added | Instant swap; the colour change still signals hover | CDP rendered, confirmed by CSS measured |
| 2 | Pointer enters or leaves a sidebar button | Button box-shadow | No shadow → rgba(33, 35, 38, 0.1) 0px 10px 10px -10px, and back on leave | 150ms / 0ms / no stagger | ease-out | None | Plain CSS transition | Shadow appears instantly | CDP rendered, confirmed by CSS measured |
| 3 | Pointer enters or leaves an inline paragraph link | Link color | Scheme title colour → body text colour of the scheme, and back on leave | 150ms / 0ms / no stagger | ease-out | None | Plain CSS transition | Instant swap | CDP rendered, confirmed by CSS measured |
| 4 | Pointer enters or leaves an inline paragraph link | Link text-decoration-color | Scheme underline colour → scheme border colour, and back on leave | 150ms / 0ms / no stagger | ease-out | None | Plain CSS transition | Instant swap | CDP rendered, confirmed by CSS measured |
| 5 | Pointer enters or leaves an entry card, a filter chip, or a side tab | Background colour of the hovered element | Scheme background → scheme hover background, and back on leave | 0ms — instant, because the transition property remains none for these elements / 0ms / no stagger | Not applicable; no interpolation | None | Plain CSS hover rule | Identical; already instant | CSS measured; capture recorded no transition for these hovers, confirming the instant swap |
| 6 | Click on a topic chip | Entry list membership, chip colour scheme, appeal-card visibility | Full list → matching subset only, chip to strong green scheme, appeal card hidden; re-click restores all | 0ms — instant class toggle / 0ms / no stagger | Not applicable | The page does not scroll or animate to the top on filtering | Vanilla JavaScript class toggling; no library | Identical; already instant | CSS and JS measured; exercised during capture with no animation events produced |

Notes for the builder: the button rule also lists transform among its transitioned properties, but no hover rule changes the button transform, so no transform motion ever occurs — do not invent a lift or press effect. Likewise, do not add transitions to entry cards, chips, or tabs to "smooth" them; the instant swap is the measured behaviour. Under a reduced-motion preference the reference stylesheet defines no special block, which is safe because the only animated properties are two colour fades and a shadow fade at 150ms; if you add a reduced-motion guard, make rows 1 to 4 instant and change nothing else.

## Responsive

- Below 400px: single column, 60px vertical and 20px horizontal body padding, 40px gap between header and list; the header stacks above the entries and is not sticky.
- From 400px to 699px: horizontal padding grows to 35px; still one column, header above list.
- From 700px: two columns, 320px sidebar and flexible list, 30px gap; the header becomes sticky, pinned 20px from the top.
- From 960px: columns settle at 340px and 500px with a 40px gap; the header sticks 60px from the top; the logo grows to 40px and moves beside the title in its own column.
- The entry list, chips, and tabs do not change size at any breakpoint; chips simply wrap to more rows in the narrower sidebar, and the side tabs keep their 25px outward offset, which the body padding accommodates.
- At a 390px phone viewport the page has no horizontal overflow and the site title renders at its fixed 17px. Long entry descriptions wrap; nothing is truncated by CSS.

## What does not exist

- No top navigation bar, menu, hamburger, or breadcrumb.
- No hero section, hero image, banner, or headline larger than the 17px site title.
- No search input, sort control, pagination, or load-more button; the whole list is on the page at once and the topic chips are the only filter.
- No footer of any kind.
- No photographs, avatars, favicons beside entries, thumbnails, or social icons; the only graphic is the small logo mark.
- No dark mode or theme toggle; the pale-green scheme is the only theme.
- No modal, popover, dialog, toast, or cookie banner on the homepage.
- No entrance, scroll-reveal, parallax, marquee, carousel, or looping animation of any kind.
- No per-entry metadata such as dates, author names, topic tags printed on the card, or outbound-domain labels; title and description only, plus the supporter and interview tabs where applicable.
- No counts on the filter chips and no result count after filtering.

## Build

Build one static page: a header element for the sidebar, a main element containing one section for the entry stack, and one small script at the end of the body. Use CSS custom properties for the colour schemes so an entry, the sponsor box, a chip, and a tab can each take a scheme by setting a data attribute, exactly as the palette section describes: light-green for the list, yellow for sponsor and supporter elements, strong green for the selected chip and interview tabs, and the green-to-yellow gradient for entries that are both. Set the global transition defaults (150ms, 0ms delay, ease-out, property none) on the universal selector, then opt properties back in only on buttons and paragraph links.

The script does one job: it collects the chip buttons and the entry list, and on chip click it either clears an existing selection or applies a new one — marking the chip selected with the strong green scheme, adding the filtered state to the list, marking matching entries visible, and marking the first and last visible entries so their outer corners round correctly. Entries carry their topics in a data attribute as a space-separated list, and matching is by whole token. No other behaviour is scripted; there is no analytics-driven UI, no lazy loading, and no client-side rendering of the list.

Entry content is fictional and generated by you in the register described: at least one hundred and twenty entries, varied topics, supporter and interview proportions as specified, one appeal card after about the hundredth entry, and the stated total in the introduction matching the fictional count you claim, whether or not you render every last entry.

## Verify

- At a wide viewport the composition is a centred two-column grid, 340px sidebar and 500px list with a 40px gap, on the #D5F5D9 page background, and the sidebar stays pinned while the list scrolls.
- The site title is 17px semibold, the tagline 15px medium in #297F34, and body text 15px on a 20px line height throughout.
- Hovering either sidebar button fades its background and shadow over exactly 150ms ease-out with no delay, in both directions, with no movement of the button itself.
- Hovering an inline paragraph link fades its colour and underline colour over 150ms ease-out.
- Hovering an entry card, a chip, or a side tab swaps its background instantly, with no fade.
- Clicking a topic chip instantly hides every non-matching entry and the appeal card, turns the chip strong green, and rounds the first and last visible entries; clicking the same chip again restores the full list; clicking a different chip moves the filter.
- Supporter tabs sit outside the right edge, interview tabs outside the left edge rotated to read bottom-to-top, and both-present entries show the green-to-yellow gradient.
- At 390px wide there is no horizontal scrolling, the header stacks above the list, and the title remains 17px.
- With JavaScript disabled the full list, header, and sponsor box render completely; only filtering is absent.
- No currency symbol, real name, real site title, photograph, footer, navigation bar, or animation beyond the motion table appears anywhere in the build.
