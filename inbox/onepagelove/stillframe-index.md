---
title: Stillframe — Curated Website Inspiration Index
sourceUrl: https://minimal.gallery/
siteType: Art, Culture & Media
author: tole
tags: inspiration-index, curated-websites, dark-ui, filter-grid, newsletter
---

# Stillframe — Curated Website Inspiration Index

## Role

You are a front-end developer rebuilding a single homepage for a fictional curated website-inspiration index called Stillframe. Recreate the layout, hierarchy, copy structure, colour behaviour, and motion described below as closely as possible, using only the fictional brand, entries, and copy given here. The page is a working index first and a marketing page second: a quiet header, one centred statement with an email digest form, a sticky filter row, then a dense grid of website cards with pagination and a plain footer.

## Goal

Produce one long, calm, monochrome scrolling homepage that helps designers browse hand-picked websites, templates, and tools. The visitor should understand the proposition in the first screen, be able to filter by category from the sticky row, scan screenshot cards in a four-column grid, save entries to a collection, and move through numbered pagination. Everything is restrained: black-and-white surfaces, one neutral sans-serif, small text, hairline borders, pill-shaped controls, and short 200–300ms ease transitions. Nothing should feel decorative for its own sake; the screenshots inside the cards provide all of the colour on the page.

## Rules

- Build the homepage only. Do not build entry detail pages, template or tool listings, account pages, or submission flows; those exist only as text links and overlay panels described here.
- Use the fictional brand name Stillframe everywhere. Do not use any real company, product, publication, person, or website names.
- All card media are placeholder boxes with descriptive labels and the aspect ratios given; do not hotlink real screenshots, logos, or photos.
- Links point to in-page anchors or to `https://stillframe.example/...` paths. Never use a real domain.
- Do not add a cookie banner, consent bar, chat widget, exit-intent modal, or promotional popup.
- Motion must match the Motion Table: only the listed durations and easings. Anything not listed is either instant or not recorded — do not invent timings.
- Keep the page fully responsive with the breakpoints described; no horizontal scrolling at any width.
- Respect `prefers-reduced-motion` by removing the filter-row entrance/exit slide and the loading shimmer.
- Support both the dark theme (default presentation) and the light theme from the same layout; switching themes must not move any element.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours, used exactly as listed):

| Role | Value | Where it appears |
| --- | --- | --- |
| Dark page background | `#000000` | Body background in the dark theme, header wash |
| Contrast ink | `#ffffff` | Headings and strong text on dark; page background in the light theme |
| Dark-theme body text | `#b3b3b3` | Ordinary copy, card metadata, quiet links on dark |
| Hairline border | `#242424` | Card and footer dividers, control outlines on dark |
| Raised dark surface | `#181818` | Input fields, modal panels, subtle section fills on dark |
| Light page background | `#f3f3f3` | Body and subtle fills in the light theme |
| Light-theme body text | `#4c4c4c` | Ordinary copy and metadata in the light theme |

Supporting colour behaviour (described, no extra hex values): the design is strictly monochrome. In the dark theme, buttons sit on a translucent white wash that deepens slightly on hover, while the strongest button variant uses a dark grey fill that lightens one step on hover; in the light theme those relationships invert, with pale grey button fills darkening a step on hover and a near-black filled button for the strongest action. Low-contrast helper text is a mid grey between the body text and the border colour in each theme. A single muted red is reserved for form errors and destructive actions in collection dialogs. Card thumbnails rest on a very dark grey placeholder surface in the dark theme and a pale grey one in the light theme, and on hover a soft black gradient rises from the bottom edge of the thumbnail in the dark theme only. The sticky header carries a near-opaque wash of the page background so cards pass underneath it legibly. Modal backdrops are black at high opacity. Shadows are negligible: a soft, wide, low-opacity black shadow under floating panels, and none under ordinary cards.

Type character: one clean humanist sans-serif throughout, in regular and medium weights only — there is no bold display face and no serif anywhere. Body text is 17px on wide screens and 16px below roughly 1500px, with line-height 1.4 and slight negative letter-spacing. The intro headline is the largest text on the page at a fluid 37–39px on desktop (32–34px on narrower screens), medium weight, line-height about 1.12, tight letter-spacing, centred, and allowed to balance across two lines on small phones. Ordinary page headings, where they appear in panels, run 20–26px medium. Card titles and most interface text sit at body size or 1–3px below it; metadata, counts, and footer links step down to roughly 12–15px. Buttons are sentence case, medium weight, never uppercase, with generous horizontal padding and fully pill-shaped corners. Inputs and image corners use small radii around 5–8px, floating panels around 14px, and circular icon buttons are fully round.

Layout rhythm: the page is full-bleed with a consistent side gutter that also sets the vertical spacing unit. Sections are separated by hairlines and whitespace rather than coloured bands. The card grid is the dominant element and should feel like a contact sheet: even columns, even gutters, identical card structure repeated without variation or featured spans.

## §2 Header

A slim sticky header spans the full width over the page background. It is a three-zone row: on the left, three quiet text links — "Websites", "Templates", "Tools" — with the current section shown in contrast ink and the others in body grey; in the exact centre, the Stillframe wordmark as a simple medium-weight text logo; on the right, a "Search" button with a magnifier glyph, then "About" and "Submit" text links, and a "Bookmarks" link with a small bookmark glyph. Header text is small, items are vertically centred, and every link transitions its colour over 200ms ease on hover, moving from body grey to contrast ink. Once the visitor scrolls about 60px, the header gains its near-opaque background wash and a hairline bottom border; the change is a class toggle, not a slide. On phone widths the left links and secondary right links collapse away: a menu button appears at the left, the wordmark stays centred, and "Search" remains reachable at the right. Opening the menu reveals a full-height overlay panel in the page background with the three section links stacked large, the secondary links below, and a Dark / Light theme toggle in its footer area. No mega-menu, no language switcher, no announcement bar.

## §3 Intro and digest form

Directly under the header, a centred intro block with generous vertical padding — roughly two spacing units above and below on smaller screens. The single headline reads "For the love of beautiful & functional websites", set at the fluid intro size, in contrast ink, centred, on one line on wide screens and balanced over two lines on phones. Beneath it, with a half-unit gap, sits the digest signup: a short centred line "Receive a weekly digest via email", then a pill-shaped form no wider than about 420–626px, containing an email input on the raised surface colour and a compact pill submit button with an arrow glyph. Under the form, one quiet helper line: "Published once per week, unsubscribe anytime". Submitting swaps the form area for a confirmation line, "Thanks, please confirm via email.", and an invalid address shows the muted red error text instead; neither state changes the height of the block abruptly. The intro contains no image, no statistics, no logo row, and no secondary button. Its whole job is the statement plus the email field.

## §4 Filter row

Below the intro, a sticky filter bar that pins under the header once reached. On the left and centre, a single horizontally scrollable row of category pills: "AI", "Portfolio", "Personal", "Startup", "One page", "Agency", "E-commerce", "Branding", "Tools", "Fashion", "SaaS", "Finance", "Type foundry", "Non-profit & charity", "Crypto & web3", "Architecture & interior design", "Animation", "Consulting", "Programming", "Software", "Online showcase", "Directory", "Food & drink", "Museum & culture", "Real estate", "Photography", "Entertainment", "Product", "App", "Music", "Science", "Education", "Healthcare", "Blog", "Production studio", "Research", and "Pricing". Pills are quiet: transparent or faintly filled, hairline outline, body-grey text, fully rounded, with colour and background transitioning over 200ms ease on hover and a filled contrast state for the active category. When the row overflows, soft gradient fades appear at whichever edge still has hidden pills, and the scrollbar itself is hidden. At the right end of the bar, fixed in place while the pills scroll beneath it, is an "All types" button that opens the full filter panel (next section). When the bar first sticks it animates in with the filtersShow motion — fading from transparent while sliding down from a quarter of its height above its resting place over 200ms ease-out — and when it unsticks it leaves with the matching 200ms ease-in rise and fade. On phones the same row scrolls by touch with the "All types" button still pinned right.

## §5 Filter and search panel

Clicking "Search" or "All types" opens a modal panel over a dark backdrop. The panel is a raised-surface card with roughly 14px corners, a hairline border, and a soft shadow, sized to most of the viewport height with its own internal scroll. At the top is a search input with a magnifier glyph and an "ESC" close button at the corner; below it, three tabs — "Websites", "Templates", "Tools" — switching the lists underneath. The body lists filter groups with small group headings: "Types" first, as a multi-column list where each row is a category name on the left and its entry count in low-contrast grey on the right (for example "Portfolio — 1008", "Personal — 838", "Agency — 795", "Startup — 137", "E-commerce — 147", "Architecture & interior design — 124", "Branding — 107", down to single-figure categories), then "Platforms" with builder names replaced by fictional ones such as "Canvasly", "Siteforge", "Pagewright", "Shopfront", and "Blockpress", each again with a count. Rows highlight on hover with a background transition of 200ms ease, and selected rows show a filled pill state. The panel fades in and out with a 200ms ease opacity transition; the backdrop appears with it. Typing in the search field filters the lists live after a short debounce whose exact timing is not recorded. Closing via the ESC button, the Escape key, or the backdrop returns focus to the button that opened it. There is no separate search results page in this build.

## §6 Card grid

The main body is a uniform grid of website cards: four columns on wide screens, three below roughly 1500px, two below roughly 1080px, and one on phones below roughly 743px, with even gutters throughout. Each card is identical in structure. At the top, a 16:9 thumbnail placeholder box with about 7px corners on the thumbnail surface colour, labelled with a short description of the fictional site's homepage, for example "Placeholder — architecture studio homepage, full-bleed photo hero". In the thumbnail's corner sits a small circular bookmark button, quiet until hover, which toggles a filled state when the entry is saved. Below the thumbnail, a single row: the entry title in contrast ink at body size on the left, and a relative age in low-contrast grey on the right — "today", "2 days ago", "1 week ago", "2 weeks ago". One card in the first rows is a sponsored entry, identical in layout, with "Sponsored" in place of the age. Hovering a card raises the bottom gradient over the thumbnail (dark theme) and transitions the title colour over 200ms ease; the card itself does not lift, scale, or cast a shadow. Use fictional entry titles such as "Harbour & Pine Studio", "Northloop Analytics", "Mara Ellison", "Fieldnotes Press", "Copperline Coffee", "Studio Yannick", "Atlas Type Co.", "Fernway Retreats", "Paperplane Bank", "June Okafor", "Beam & Co.", "Wildflower Weddings", "North Pier Records", "Casa Loma Hotels", "Brightpath Health", "Fable Games", "Orbitmail", "Kestrel Architecture", "Sunroom Ceramics", and "Vantage Legal", with ages descending down the grid. Show twenty cards on the homepage. While further cards load, thumbnail placeholders carry a shimmering sweep — a translucent band translating across the box over 1200ms, looping — which stops as soon as the image is present. No card shows tags, ratings, view counts, or author avatars.

## §7 Pagination

Beneath the grid, a centred pagination row separated from the cards by whitespace: numbered pill links "1", "2", "3", an ellipsis, the final page number "135", and an "Older" link with a rightward arrow. The current page pill is filled in the contrast button style; the others are quiet with hairline outlines, and all transition colour and background over 200ms ease on hover. There is no "Newer" link on the first page, no page-size selector, and no infinite scroll — moving to another page is a full page change in the real product and simply a link here.

## §8 Bookmarks and collections

Saving an entry from its bookmark button opens a small floating panel anchored near the button: a raised-surface card with 14px corners listing the visitor's collections, an "Add collection" row, and a check state on collections already containing the entry. Creating a collection swaps the panel content to a "New collection" form with a name input and "Cancel" / "Create" actions; editing offers "Edit collection" with "Save" and "Cancel", and deleting asks for confirmation with a red "Delete" action. The panel fades with the same 200ms ease opacity transition as the modal, and its inner content shifts with a 300ms ease transform when moving between list and form states. Keep this as a visual overlay specification only — no real storage, accounts, or sync are required, and the grid must remain fully usable if the panel is never opened.

## §9 Footer

The footer is a hairline-topped block with the same side gutter as the rest of the page. At the top, one quiet sentence in body grey: "Stillframe is a curated source of website design inspiration for creatives. Since 2013." Below it, four link columns with small low-contrast headings: "Site" (About, Submit to the index, Sponsor, Subscribe to digest, Bookmarks, Contact, Legal & privacy), "Resources" (Website design inspiration, Website templates, Tools for creatives, Agency website design, E-commerce design inspiration, Portfolio design inspiration, One page websites), "Social" (three fictional profile links labelled by platform type only, for example "Microblog", "Pinboard", "Photo feed", "Professional network"), and a final column with the copyright line "© Stillframe 2013–2026" and a "A project founded by" credit naming a fictional founder, "P. Hartley". Footer links are small, body grey, and transition to contrast ink over 200ms ease on hover. The Dark / Light theme toggle also lives at the foot of the page on desktop: two quiet text options with the active theme in contrast ink. On phones the columns stack into two, then one, and the toggle remains reachable. No newsletter form repeats in the footer, and there is no back-to-top button.

## §8A Motion Table

Reconciled from rendered observation first, then measured styles, then script literals. Durations are milliseconds; anything not listed is not recorded and must not be invented.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Hover / focus | Header, footer, and card-title links | Text colour from body grey to contrast ink | 200ms | ease |
| Hover | Filter pills, pagination pills, buttons | Colour and background fill change | 200ms | ease |
| Hover | Filter-panel list rows | Background highlight | 200ms | ease |
| Focus | Search and form inputs | Border colour on all four sides | 200ms | ease |
| Open / close | Filter-search modal and backdrop | Opacity fade | 200ms | ease |
| Open / close | Bookmarks collection panel | Opacity fade | 200ms | ease |
| Switch state | Collection panel inner content | Transform shift between list and form | 300ms | ease |
| Bar sticks | Sticky filter row | Fade in while sliding down from −25% of its height | 200ms | ease-out |
| Bar unsticks | Sticky filter row | Fade out while rising to −25% of its height | 200ms | ease-in |
| Hover | Card thumbnail (dark theme) | Bottom gradient fades in | 200ms | ease |
| Loading | Thumbnail placeholder | Translucent band sweeps across, looping until loaded | 1200ms | not recorded |
| Scroll past ~60px | Header | Background wash and hairline appear (class toggle) | not recorded | not recorded |
| Click | Copy / confirmation states | "Copied" state held, then released | 1500ms hold | not recorded |
| Theme toggle | Whole page | Colours swap with transitions suppressed during the swap | instant | — |

Notes: the dominant measured pattern is a 200ms ease transition on colour, background, border, fill, opacity, and transform, with a smaller family at 300ms ease for panel transforms and some button colour/background pairs, and a few 400ms ease opacity/transform pairs on larger overlays. A handful of colour transitions were observed completing in about 82ms when a hover was reversed mid-flight; that is the interrupted remainder of the 200ms transition, not a separate timing. Keyframe definitions for a generic fade, a pulse, and a spinner exist in the styles but were not observed running on the homepage and are excluded — do not add a spinner, pulsing badge, or entrance fade to the build. No scroll-triggered reveal, parallax, marquee, or autoplaying carousel exists on this page; cards are simply present. Search debounce timing, menu overlay timing beyond the 200ms fade family, and video-thumbnail hover behaviour are not recorded.

## Responsive

Verified behaviour at desktop and phone widths, with measured breakpoints at roughly 1500px, 1080px, 991px, 767px, 743px, 550px, and 520px. Above 1500px: four card columns, 17px body text, full three-zone header. Between 1080px and 1500px: three columns and 16px body text. Between 743px and 1080px: two columns, header secondary links begin to collapse, intro padding grows. Below 743px: one column of full-width 16:9 cards, menu button replaces the left header links, the wordmark stays centred, and "Search" stays at the right. Below 550px the intro headline balances over two lines and the digest form stacks its button inside the pill without wrapping text. The filter row scrolls horizontally at every width where the pills overflow, with edge fades indicating more content; the "All types" button never scrolls away. The filter-search panel becomes near-full-screen on phones with a single-column list. Footer columns go four, then two, then one. Exact behaviour between the listed breakpoints, and on very large displays beyond the widest check, is not verified — interpolate using the same column and type steps rather than inventing new layouts. No horizontal page scrolling at any width; only the filter row scrolls sideways, inside its own bar.

## What does not exist

- No cookie banner, consent bar, or privacy popup of any kind.
- No hero image, hero video, carousel, or rotating showcase; the intro is text and a form only.
- No featured or double-width cards; every grid card is the same size and structure.
- No tags, ratings, like counts, view counts, or comment counts on cards.
- No sidebar, no right rail, and no advertising units beyond the one sponsored card in the grid.
- No infinite scroll; pagination is numbered with an "Older" link.
- No account avatar, notification bell, or messaging UI in the header.
- No chat widget, support bubble, or back-to-top button.
- No entrance animations, scroll reveals, parallax, marquees, or autoplaying motion on load.
- No serif or display typeface, and no brand colour beyond the monochrome palette and the error red.
- No pricing table, testimonial section, or logo wall anywhere on the homepage.

## Build

Build a single static homepage with semantic landmarks: header, main containing the intro, filter bar, card grid, and pagination, then footer. Implement the dark theme as the default and the light theme as a class on the root element swapping the palette variables, with transitions suppressed during the swap so the page does not cross-fade. Make the header sticky with its scrolled state after about 60px of scroll, and the filter bar sticky beneath it with the stick/unstick slide-and-fade. The filter row must scroll horizontally with hidden scrollbar and edge fades that appear only on the side with hidden pills. Render twenty identical-structure cards from a small data list of fictional titles, ages, and placeholder labels, one of them sponsored. The search/filter panel and the bookmarks panel are overlays with focus trapping, Escape-to-close, and backdrop dismissal; their contents are static lists with counts. All links point to in-page anchors or `https://stillframe.example/...` paths. Placeholder thumbnails are labelled boxes at 16:9 with the loading shimmer available as a class. Keep every interactive element keyboard reachable with a visible focus state in contrast ink.

## Verify

- Header shows three section links left, centred wordmark, and Search / About / Submit / Bookmarks right on desktop; menu button, centred wordmark, and Search on phones.
- Intro headline and digest form are centred, the form is pill-shaped, and the helper line sits beneath it.
- Filter row sticks under the header with the 200ms slide-fade, scrolls sideways with edge fades, and keeps "All types" pinned right.
- Grid is four columns wide, three under ~1500px, two under ~1080px, one under ~743px; twenty cards, one sponsored, each with 16:9 placeholder, bookmark button, title, and age.
- Pagination shows 1, 2, 3, ellipsis, 135, and Older, with page 1 filled.
- Search and All types open the same panel with tabs, Types and Platforms lists, and counts; Escape and backdrop close it.
- Bookmark button opens the collection panel; create, edit, and delete states match the specification.
- Dark and light themes both render the full page with no layout shift, and the toggle is reachable on desktop and phone.
- Every hover, focus, fade, and panel motion matches the Motion Table durations and easings; no spinner, pulse, entrance fade, or invented timing appears.
- No cookie banner, chat widget, real brand name, real domain, or hotlinked media anywhere in the build.
- No horizontal page scrolling at phone, tablet, or desktop widths.
