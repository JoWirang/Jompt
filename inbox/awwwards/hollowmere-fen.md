---
title: Hollowmere Fen — Marsh-Folk Artist Page on an Independent Music Platform
sourceUrl: https://thebreedling.com/
siteType: Music, Film & Entertainment
author: tole
tags: artist page, album grid, dark platform, folk music, press quotes
---

# Hollowmere Fen — Marsh-Folk Artist Page on an Independent Music Platform

## Role

You are a senior front-end engineer and visual designer rebuilding a single artist page for a fictional music act called Hollowmere Fen, as it might appear on a generic independent music platform where artists sell and stream their own records. You work from this specification alone. You do not fetch, copy, or imitate any real artist, band, record, label, platform, marketplace, publication, person, place, logo, wordmark, artwork, photograph, quotation, or legal text. Every name in the build — the artist, the five albums, the town, the publications quoted, and every link destination — is invented for this fictional page or is a generic placeholder. The platform itself is never named: it is simply "the platform", an unnamed service with a black header, a search box, and sign-up and log-in links. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static treatment instead and leave the timing unclaimed.

## Goal

Build one self-contained artist page that feels like a black noticeboard in a village hall after dark: a black page, white text, grey secondary text, bright pink links and highlights, one wide red hand-painted banner carrying the artist name, a row of four plain tabs, a grid of five square album covers, a quiet right-hand about panel with a short bio line and four invented press quotes, and a small contact and help block at the foot. Nothing on the page plays, sells, signs anyone in, or leaves the page. The mood is stark, handmade, and slightly haunted — marsh folklore rendered through the plainest possible platform chrome, with no display type, no gradients, no rounded cards floating on shadows, and almost no motion. The only living things are a small spinning search indicator, a header that can slide and fade, and tabs that flash pink under the pointer. Everything else sits still and lets the red banner and the album squares do the talking.

## Rules

- Fictionalise everything: the artist is Hollowmere Fen, from the invented town of Lowmarsh. Do not name any real artist, album, song, label, platform, marketplace, social network, publication, or town as if it belonged to this page. Generic words such as "music", "merch", "video", "community", "wishlist", "checkout", and "streaming and download help" are fine.
- One page only: the artist's music page. Do not build album detail pages, a merch shop, a video page, a community feed, a checkout, a sign-up flow, a log-in flow, or a working search. Every link and button is an inert placeholder; clicking must not navigate away, play audio, start a purchase, or submit anything.
- No cookie, consent, or privacy banner or dialog of any kind, in any language. No announcement bar. No intro loader, splash screen, percentage counter, age gate, or enter gate: the page loads straight into the platform header and banner.
- No real photography, album artwork, logos, screenshots, or badge artwork. Every image area is a labelled placeholder media box: a flat coloured panel with a short caption describing what would sit there, for example "Placeholder: album cover". Never hotlink an image, never embed an external player, and never include an audio or video element or any playback control that actually plays.
- All links are inert placeholders pointing at example destinations such as `https://hollowmere-fen.example/` paths or `#` anchors within the page. Contact details, if shown, use `.example` domains only, for example `hello@hollowmere-fen.example`.
- Use only the measured hex values listed in §1 for colour. The banner red and the black-and-white side imagery are described in words only, because no measured value for them is recorded; render the banner as a flat red panel and do not invent a brand hex for it. Secondary tones may be derived by opacity over the listed colours.
- Typography is described by character, not by proprietary family name: a plain, neutral system sans-serif throughout, bold for tabs and headings, small for secondary text, with no display face anywhere. The banner lettering is hand-painted artwork, not live text, so render the artist name on the banner panel as text in a rough, hand-lettered style using a generic cursive or handwriting fallback stack, clearly a stand-in.
- Motion timings come only from the Motion Table in §8. Anything marked "not recorded" stays static or changes instantly; do not fabricate millisecond values for it.
- The measured stylesheet contains no reduced-motion rule, but the build must still respect `prefers-reduced-motion`: with it set, the search spinner stops, the header slide and search fade become instant, and all content is simply visible and still.
- Keep the page accessible: semantic landmarks, a logical heading order even though the reference page is heading-poor, visible focus states in the pink accent, sufficient contrast for body text on black, alt-style captions on placeholder boxes, real buttons where a control is a button, and tabs marked up so the active tab is announced.
- The build is a single self-contained HTML file with embedded CSS and, at most, a small amount of vanilla JavaScript for the header show-and-hide behaviour. No frameworks, no external requests, no analytics, no tracking pixels, no web fonts.

# Replica Specification

## §1 Palette and type

Measured palette — use these values and no other hexes:

- Black `#000` — the page background, the platform header bar, and the ground every panel sits on. The page is black edge to edge; there is no lighter content column and no card surface lifting the albums off the background.
- White `#fff` — primary text: the artist name, album titles, tab labels in their resting state, headings, and the bio line.
- Dark grey `#333` — hairline dividers, tab-row edges, input borders, and the quiet seams between the header, banner, tabs, and about panel.
- Light grey `#ccc` — secondary-but-legible text and pale panel edges, used where grey text still needs to be read comfortably on black.
- Mid grey `#666` — muted secondary text: the location line, dates, help text, placeholder captions, and other supporting detail.
- Pale grey `#eee` — the palest neutral, reserved for the tabs-row panel tint and the lightest placeholder surfaces; use it sparingly so the page stays black-dominant.
- Bright pink `#FF3397` — the single accent: links, the active and hovered tab highlight, focus rings, and player-style highlights. It is vivid against black and is used in small doses — a word, an underline, a border — never as a large flat field behind body text.

Described in words only, with no measured hex recorded: the banner is a saturated, hand-painted red, uneven at the edges as if brushed onto board; the artist photograph and any side imagery are black-and-white, film-strip in character, high contrast and grainy. Render the banner as a flat red panel and the photograph as a black-and-white placeholder panel with a caption. Do not assign either a hex value and present it as measured.

Typography by character: one plain, neutral system sans-serif for everything — the kind of unremarkable grotesque a platform ships by default. Tabs and section headings are bold at about fourteen pixels. Body and album-title text sits around thirteen to fourteen pixels. Secondary text — location, dates, help lines, captions — drops to eleven to thirteen pixels in grey. There is no display face, no serif, and no letter-spaced uppercase eyebrow style anywhere in the live text; the only expressive lettering is the painted artist name inside the banner artwork, which the build stands in with a generic hand-lettered fallback. Line height is comfortable but unshowy, roughly one and a half times the font size for the bio and quotes. Links are pink and may underline on hover; resting links rely on colour alone, so the build should keep them clearly distinguishable and add an underline on focus as well as hover.

## §2 Page structure at a glance

From top to bottom, in a single centred column of platform width with a narrower right-hand rail:

1. Platform header — a black bar holding a search box on the left or centre, "sign up" and "log in" links on the right, and a one-line newsletter invitation. Signed-in menu items exist in the reference markup but are not shown to a signed-out visitor; the build shows only the signed-out state.
2. Banner — one wide red hand-painted panel, roughly five and a half times as wide as it is tall, carrying the artist name as painted lettering across its face.
3. Band tabs — a row of four tabs: music, merch, video, community. Music is active. The row sits on a pale grey panel tint with dark hairline edges.
4. Main column and right rail — the music grid occupies the wider left portion; the about panel occupies the narrower right rail. On narrow screens they stack, grid first, about panel below.
5. Music grid — five album items in a grid of square covers, each cover a placeholder panel with the album title as a pink link beneath or overlaid at its foot.
6. About panel — artist name, location line, one short bio line, four short press quotes with invented attributions, a "more" expander shown as inert text, three outbound links, and a follow button.
7. Shopping cart panel — a static panel representing the platform cart drawer: a heading, an empty item list, a subtotal line, a taxes note, and a checkout link. It is shown as a plain panel in the flow, not as a working drawer.
8. Contact and help block — a small heading and four help links. This block ends the page; there is no separate footer element, no footer navigation, and no copyright line beyond what this block carries.

## §3 Platform header

The header is a plain black bar, the same black as the page, separated from the banner only by its own contents and a hairline. On one side sits a search box: a dark input with a grey border, rendered empty with no placeholder text reproduced, and a small search icon button beside it. The search does nothing; typing may be allowed by the input element itself, but no results, suggestions, or navigation follow, and no autocomplete panel is built. Near the search box, a small circular loading indicator exists in the reference and spins continuously in the measured capture even though it is visually suppressed until a search is pending; the build includes the spinner element, hidden at rest, spinning with the measured timing from §8 when shown, and never shows it in response to real searching because there is none.

On the other side of the bar are two plain text links, "sign up" and "log in", in white or pink, inert. The header also carries a short newsletter invitation line — invented copy in the spirit of a weekly recommendations email, for example: "New records worth your Friday, delivered once a week." Keep it to one line, small, grey or white, and do not attach a working email form to it; if an input is shown at all, it is inert and submits nowhere. Menu items that only appear for signed-in users — adding releases, statistics, a feed, a collection, an account menu, a cart icon — are not rendered in the signed-out build; do not invent a signed-in state. Header items carry a measured hover background transition (§8), so hovering a header link or menu item eases its background rather than snapping, even though the destination is inert.

The header is also the one part of the page with measured positional motion: in the desktop capture its container transitioned its top offset over the measured duration in §8, sliding as the page scrolled, while the search form faded and toggled visibility on the same cue. The build may reproduce a gentle hide-on-scroll-down, return-on-scroll-up header using exactly those measured timings, or may keep the header static; if it moves, it must use the measured values and must stop moving entirely under reduced motion. It must never cover the banner permanently or trap focus.

## §4 Banner

Directly under the header, spanning the content width, is the banner: a wide, short panel of hand-painted red, its proportions roughly 975 by 180, carrying the words "Hollowmere Fen" as large painted lettering. In the reference this is a single image; in the build it is a flat red placeholder panel with the artist name set as text in a rough hand-lettered fallback, large, white or black against the red, slightly irregular in feel. Add a visually hidden or caption note such as "Placeholder: hand-painted banner" for assistive technology without printing that caption across the artwork. The banner is not a link and does nothing when clicked. It has square corners, no shadow, no gradient, and no border beyond the edge where red meets black. Keep the red flat and saturated; do not texture it with generated noise, photographs, or gradients, and do not assign it a hex value.

## §5 Band tabs

Under the banner sits the tab row on its pale panel: four tabs in a row — "music", "merch", "video", "community" — bold, about fourteen pixels, lowercase as written. "music" is the active tab, marked by the pink highlight: a pink top border or underline and pink or strongly emphasised text, with `aria-current` or an equivalent selected state. The other three tabs rest in dark or white text on the pale tint, depending on contrast, and are inert links to example destinations; they do not switch the page content, because only the music page is built. Hovering any tab turns it bright pink and underlines it, and this change is instant: no transition applies to the tab links in the measured stylesheet, so the build must not ease it. Keyboard focus on a tab shows the same pink treatment plus a visible focus ring. The tabs are evenly spaced along the row, left-aligned as a group rather than stretched full width, with generous horizontal padding so each label sits in its own quiet cell.

## §6 Music grid

The main column is a grid of five album items. Each item is a square cover placeholder panel — flat, muted, labelled "Placeholder: album cover" in small grey caption text — with the album title as a pink link directly beneath the square. There are no prices, no track listings, no play buttons, and no format badges on the grid items; the reference grid carries cover and title only, and the build invents none of the rest. Covers have square corners and no shadow. Hovering a cover or title does nothing measurable: no transition or animation applies to the grid items in the measured stylesheet, so any hover treatment is an instant colour or underline change on the title link only, and the cover panel itself stays still. The five invented albums, in order, are:

1. "The Fenwarden's Ledger, Reimagined" — the newest release, listed first.
2. "The Drowning Bell at Lowmarsh" — the second release, a darker, bell-heavy record.
3. "Hollowmere Fen — Live at the Saltings Hall" — a live recording, titled plainly as live albums are.
4. "Silt and Candlewick" — a short, quiet record.
5. "The Glass Eel" — the earliest of the five.

Keep the titles exactly as invented here, in this order, as the only album names on the page. Do not add release dates to the grid; dates belong to a discography list that is not part of this homepage build. The grid lays out in as many columns as the main column comfortably holds — three across on a wide desktop, wrapping to two, then one — with even gutters, titles left-aligned under their squares, and enough vertical space between rows that long titles can wrap to two lines without colliding. Album links point at example destinations such as `https://hollowmere-fen.example/albums/the-glass-eel` and go nowhere.

## §7 About panel, cart panel, and contact block

The right rail opens with the artist photograph: a black-and-white, film-strip character placeholder panel, portrait or square, captioned "Placeholder: artist photograph". Beneath it, the artist name "Hollowmere Fen" in bold white, then the location line "Lowmarsh, England" in small grey — an invented town, stated plainly. Then the bio line, one short sentence in the spirit of the act, invented for this page, for example: "Fenland folklore, sung through a broken harmonium." Keep it to a single line or two, white, regular weight. A follow button sits in this panel: a small rounded button labelled "Follow Hollowmere Fen", inert, visible in the build even though the reference keeps its equivalent hidden until script reveals it; that visibility is a disclosed stand-in, and the button must not actually follow, subscribe, or open a sign-up dialog. Its tooltip behaviour in the reference requires a state that never occurs on the page, so no tooltip is built and no bounce or fade timing is claimed for it.

Below the bio are four short press quotes, each invented, each attributed to an invented publication, praising atmosphere and storytelling. For example: "A record that smells of peat smoke and church candles." — The Marsh Review. "Hollowmere Fen turn local ghost stories into hymns you can hum." — Fenlight Magazine. "Unsettling, tender, and utterly its own." — The Lowmarsh Gazette. "The sound of a landscape remembering itself." — Saltings Quarterly. Set quotes in small white or light grey text with the attribution in mid grey, stacked with modest spacing. A "… more" expander follows as inert text; it does not expand, because the full text is already shown. Three outbound links close the panel, labelled generically — "Link page", "Photos", "Videos" — pointing at example destinations, pink, stacked or inline with separators. Do not name any real social network or link service.

The cart panel represents the platform's shopping cart drawer, shown statically in the flow rather than hidden off-canvas: a "Shopping cart" heading, an empty item list with a quiet line such as "Your cart is empty.", a subtotal line in US dollars showing zero, a small note that taxes are calculated at checkout, and a "Check out" link in pink. All of it is inert; nothing can be added, removed, or purchased, and no prices for albums appear anywhere on the page. Give the panel the same black ground and hairline edges as the rest of the page rather than a floating card treatment.

The page ends with the contact and help block: a "contact / help" heading in bold, then four small links — "Contact Hollowmere Fen", "Streaming and download help", "Redeem code", and "Report this account" — pink or grey, stacked, inert, pointing at example destinations. There is no footer element after this block, no sitemap, no legal line, and no platform branding. The black simply continues to the bottom of the viewport.

## §8 Motion

Motion on this page is minimal and mostly platform chrome. The table below is the complete inventory. Timings marked as captured were measured in a rendered desktop capture of the reference page; the mobile capture started no animations at all, which is recorded honestly rather than filled in. Timings marked as measured in the stylesheet come from the reference CSS for elements present on the page. Anything else is not recorded and must stay static or instant.

### §8A Motion table

| # | Motion | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Search spinner rotation | Page load; runs continuously while present | Small circular search loading indicator in the header | 1000ms | 0ms | linear, infinite iterations | Captured on desktop: started once, still running at final snapshot, rotating a full turn. Visually suppressed until a search is pending; the build keeps it hidden at rest. |
| 2 | Search form fade | Header hide/show cue while scrolling | Header search form | 200ms | 0ms | ease-in for opacity; visibility toggles alongside | Captured on desktop: opacity and visibility transitions started twice, once in each direction. |
| 3 | Header slide | Scroll | Header container top offset | 250ms | 0ms | ease-out | Captured on desktop: top transition started twice alongside the search fade. |
| 4 | Header item hover background | Hover on a header link or menu item | Header links and menu items | 100ms | Not recorded | ease-out | Measured in stylesheet for elements present on the page; not separately captured. |
| 5 | Band tab hover highlight | Hover on a band tab | The four tabs | Not recorded — instant | Not recorded | Not recorded | Observed: tab turns bright pink and underlines. No transition applies to tab links, so the change snaps. |
| 6 | Album cover or title hover | Hover on a grid item | Album covers and title links | Not recorded — static | Not recorded | Not recorded | No transition or animation applies to grid items. Title link may change colour or underline instantly. |
| 7 | Follow button tooltip | Tooltip shown | Follow button | Not recorded | Not recorded | Not recorded | The tooltip state never occurs on the page; no tooltip is built and no timing is claimed. |
| 8 | Cart panel, about panel, contact block | Any | Right rail and cart panel | Not recorded — static | Not recorded | Not recorded | No measured motion; these panels simply sit in the flow. |
| 9 | Page load entrance | Load | Whole page | Not recorded — none | Not recorded | Not recorded | No entrance animation, fade-in, stagger, loader, or gate. Content is simply there. |
| 10 | Mobile motion | Load, scroll, hover equivalents | Whole page at phone width | Not recorded — none captured | Not recorded | Not recorded | The mobile capture started zero animations. The build adds no mobile-only motion. |

### §8B Motion rules

- The spinner is the only looping animation on the page: one full rotation per 1000ms, linear, infinite, and only while its indicator is shown. It is never a page loader and never blocks content.
- The header slide (250ms ease-out) and search fade (200ms ease-in) are a pair: if the build implements hide-on-scroll, both use these values together; if it keeps the header static, neither is needed and nothing else may borrow their timings.
- Tab hover, album hover, and every other hover on the page are instant. Do not add easing to them for polish; the snap is the character of the page.
- No scroll-triggered reveals, parallax, marquee, carousel, accordion animation, or hover lift exists on this page. Scrolling moves the page and, at most, the header.
- Under `prefers-reduced-motion`, the spinner does not rotate, the header does not slide, and the search form does not fade; all state changes become instant and all content remains visible.

## §9 Responsive behaviour

Honest account: the reference stylesheet carries many breakpoints, including narrow-width rules around 740, 768, 640, 600, and 480 pixels, a phone search bar for narrow widths, and wider rules around 1029, 1182, 1200, and 1424 pixels, but no mobile layout was visually verified beyond a rendered capture at phone width, in which the page simply grew taller and started no animations. The build therefore makes a structural choice rather than claiming a verified reproduction: the centred content column narrows with the viewport; the music grid reduces its column count as space tightens; below roughly tablet width the right rail stacks beneath the grid, about panel first, then cart, then contact; the banner keeps its wide proportions and scales down; the tab row wraps or scrolls horizontally without shrinking labels below legibility; and the header search box narrows, with the newsletter line wrapping beneath it if needed. Text sizes stay as specified in §1 at every width — this platform page does not grow display type on desktop or shrink body text on phones. Nothing is hidden on mobile that is visible on desktop, apart from the already-hidden spinner and signed-in menu items, which are hidden everywhere.

## §10 Content inventory

Everything on the page, and nothing else:

- Header: search box (empty, inert), search icon button, hidden spinning indicator, "sign up" link, "log in" link, one invented newsletter line.
- Banner: red placeholder panel carrying "Hollowmere Fen" as painted-style text.
- Tabs: music (active), merch, video, community — all inert.
- Music grid: five square cover placeholders with the five invented album titles from §6 as pink links. No prices, tracks, or play buttons.
- About panel: black-and-white photograph placeholder, artist name, "Lowmarsh, England", one invented bio line, visible inert follow button, four invented press quotes with invented attributions, inert "… more" text, three generic outbound links.
- Cart panel: "Shopping cart" heading, empty-cart line, zero subtotal in US dollars, taxes note, inert "Check out" link.
- Contact block: "contact / help" heading and four inert help links. No footer element.
- Absent by design: audio or video playback, prices, track listings, sign-up or log-in flows, working search, working cart, cookie or privacy dialogs, platform branding, real names of any kind, external images, external fonts, analytics.

## §11 Accessibility and semantics

Use a header landmark for the platform bar, a main landmark for the grid and rail, and labelled sections for the about, cart, and contact blocks. The artist name on the banner is the page's top heading, visually painted but semantically an `h1`; album titles may be headings or plain links, but the order must read sensibly to a screen reader: banner, tabs, albums, about, cart, contact. Tabs use a navigation landmark with the active tab marked current. Every placeholder panel carries a text caption or aria-label describing what would sit there, and decorative panels are hidden from assistive technology where a caption would only repeat nearby text. Pink links on black and grey secondary text on black must meet contrast guidance for their sizes; where mid grey would fail for small text, step up to light grey. Focus is always visible: a pink outline or underline on links, tabs, the search input, and the follow button, never removed. The search input has a proper label, visually hidden if necessary. The spinner, when present, is decorative and hidden from assistive technology, since no real search ever runs. Touch targets for tabs and links are at least comfortably tappable, and the page works fully with a keyboard in visual order.

## §12 Build notes and honest limitations

- Single self-contained HTML file, embedded CSS, minimal vanilla JavaScript only if the header hide-on-scroll behaviour is implemented; the page must be complete and correct with JavaScript disabled, header static and spinner hidden.
- No external requests of any kind: no fonts, images, scripts, stylesheets, embeds, or trackers. Placeholder panels are flat colour and text.
- The banner red and the black-and-white imagery have no measured hex values; render them in words-described colour only and do not present any chosen value as measured. The seven hexes in §1 are the complete measured palette for the build.
- The follow button is shown visibly as a disclosed stand-in; the reference hides its equivalent until script runs. The cart is shown as a static panel; the reference keeps it in a hidden drawer. The newsletter line, bio line, press quotes, album titles, town, and publication names are invented for Hollowmere Fen and must stay invented — do not substitute real ones.
- Motion honesty: the spinner, header slide, and search fade timings were captured on desktop; the mobile capture started nothing, and tab and album hovers are instant with no recorded duration. Do not add entrance animations, scroll reveals, or eased hovers to make the page feel richer; its stillness is the design.
- Responsive honesty: breakpoints exist in the reference stylesheet, but the stacked narrow layout in §9 is a structural choice, not a verified reproduction of a checked mobile design.
- If anything in this specification conflicts with the rules at the top, the rules win: fictional names only, inert controls, no playback, no consent dialog, no external requests, measured values only where given.
