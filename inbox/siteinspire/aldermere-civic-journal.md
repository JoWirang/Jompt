---
title: Aldermere Civic Journal
sourceUrl: https://wearemovingthings.com/
siteType: Blog
author: tole
tags: editorial, civic, magazine, slider, sidebar
---

# Aldermere Civic Journal

## Role

You are a front-end developer building a faithful, self-contained recreation of a civic editorial blog homepage. The page is a classic magazine-style journal front page: a slim top navigation bar, a wide masthead banner, an auto-advancing hero story slider, a left sidebar with category promo cards, a main column of article cards, numbered pagination, and a text-heavy footer. Build it as one page with placeholder media boxes instead of real photography, fictional headlines throughout, and the measured motion behaviour described in the motion table. The overall feeling is calm, leafy, and newspaper-like: deep green ink on near-white paper, sage accents, generous white space, and small, quiet transitions rather than showy animation.

## Goal

Recreate the homepage so that a visitor immediately understands it as a small independent journal about civic life, voting reform, climate policy, and public policy in a fictional coastal province. The hero slider cycles three featured stories with captions. Below it, ten article cards in a single main column sit beside a narrow left sidebar containing two illustrated category promo cards. Pagination and a footer with category columns and long explanatory paragraphs close the page. A back-to-top button fades in after scrolling. Every colour, size, radius, and timing in this specification was measured from the rendered page or its own stylesheets; where something could not be observed it is explicitly marked as not recorded rather than invented.

## Rules

- Use only the seven measured hex colours listed in §1. Do not introduce additional hex values anywhere in the build.
- Describe type by character only: a clean, humanist geometric sans-serif for everything, with weight and size doing the hierarchy work. Do not load or name any proprietary typeface.
- All brand names, headlines, people, places, and copy must be fictional, exactly as written in this specification. Do not reuse any real publication name, politician, party, or place name.
- Media must be labelled placeholder boxes (for example "Placeholder — hero image, parliament building at dusk") with the aspect ratios given per section. Do not hotlink real images.
- Any email or link shown in the build must use a `.example` address, such as `editor@aldermere-journal.example`. Never use a real domain for fictional contact details.
- Do not build a cookie banner, consent dialog, newsletter modal, paywall, or login gate. None of these are part of the design.
- Motion must match the §8A Motion Table: measured durations and easings only. Do not add entrance animations, parallax, marquees, or scroll-jacking that are not listed there.
- Respect `prefers-reduced-motion`: disable the slider autoplay advance animation and the sidebar hover transitions for users who request reduced motion.
- Keep the layout honest at both measured viewports: desktop around 1440×900 and mobile around 390×844. Behaviour between those widths follows the breakpoint notes in the Responsive section; anything not observed is labelled as such.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, all taken from the page's own inline and linked styles:

- Deep forest ink `#172b24` — primary text colour, masthead lettering, footer background panels, and the text colour on sage buttons at hover.
- Pine panel `#263d33` — secondary dark green for sidebar card overlays, hover states on dark elements, and footer column headings on light ground.
- Moss `#7e9a74` — mid green used for category labels, link hover colour, and the filled background of sidebar call-to-action buttons on hover.
- Sage `#9dc191` — light green accent for rules, focus outlines, pagination active state, slider control dots at rest, and small decorative borders.
- Pale leaf wash `#eef3e9` — tinted background for the sidebar promo cards, category chips, and alternating footer bands.
- Paper tint `#f9fbf8` — page background behind the article column.
- White `#ffffff` — card surfaces, header bar, slider caption text on imagery, and button text on dark green.

No other hex colours may appear. Shadows, where needed, should be soft and neutral, derived from the deep forest ink at low opacity rather than a new colour.

Type character: one humanist geometric sans-serif family throughout, in weights from regular to extra-bold. Headlines are bold to extra-bold with tight line-height (roughly 1.15–1.25) and slight negative letter spacing at large sizes. Body text sits around 16–17px with a comfortable 1.6 line-height. Article card titles are around 20–24px bold. Category labels and navigation items are small, around 13–15px, medium to semibold, sometimes uppercase with modest letter spacing. Captions inside the hero slider are large, around 28px and up on desktop, white, bold, sitting over a darkened lower portion of the image. Footer body text is smaller, around 14–15px, in a muted treatment of the ink colour. Buttons are semibold, around 14–15px, with rounded corners.

Shape language: cards and images use a consistent corner radius of about 10px. Small chips and buttons use roughly 6–8px radius. Slider dots and the back-to-top button are fully round. Borders are hairlines in the pale leaf wash or sage at low emphasis. The page is wide and airy: a centred content column with comfortable side gutters on desktop, collapsing to a single stacked column on mobile.

## §2 Top navigation bar

A slim horizontal bar at the very top of the page, white background, hairline bottom border in the pale leaf wash. On the left, a simple text wordmark or small home link reading "Aldermere Civic Journal" in deep forest ink, semibold, around 15–17px. In the centre or left-of-centre, four navigation links in a row: "Home", "Civic Life", "Voting Reform", "Climate Policy", and "Public Policy" — five items in total including Home. Links are deep forest ink at rest and transition their colour to moss on hover over 300ms with an ease curve. On the right end of the bar sits a magnifying-glass search icon button, plain, no fill, which opens a simple search field treatment; the exact expanded search behaviour was only partially observed, so keep it minimal: clicking toggles a full-width search input row beneath the bar with a submit button, and no further behaviour is specified. Skip links for accessibility ("Skip to content", "Skip to sidebar", "Skip to footer") exist for keyboard users and are visually hidden until focused. On mobile the navigation collapses: the wordmark stays left, a menu/search affordance sits right, and the category links move into a stacked menu panel. The precise mobile menu animation was not recorded; use a simple show/hide without invented timing, or reuse the measured 300ms ease colour transition only.

## §3 Masthead banner

Directly below the navigation bar, a wide banner area containing the journal's masthead artwork: a broad, short placeholder box with an aspect ratio of roughly 949×208 (about 4.5:1), labelled "Placeholder — masthead banner artwork, hand-lettered journal name over a coastal landscape". On desktop it spans most of the content width, centred, with white or paper-tint ground around it and modest vertical padding above and below. The artwork itself is the visual identity of the page, so the placeholder should feel like a nameplate: large, confident lettering in deep forest ink with sage and moss landscape shapes beneath. On mobile the banner scales down to full width while keeping its aspect ratio, and the navigation remains above it. No animation is attached to the masthead; it is static.

## §4 Hero story slider

Below the masthead sits the featured-story slider, the page's main moving element. It shows one large story image at a time from a set of three, each image a placeholder box with an aspect ratio of about 700×300 (roughly 7:3) on desktop, labelled respectively "Placeholder — hero image, pollinators over a wildflower meadow", "Placeholder — hero image, provincial budget documents on a desk", and "Placeholder — hero image, neighbours sharing a community hall meal". Each slide carries a caption block anchored to the lower part of the image: a bold white headline of around 28px or larger over a darkened gradient or deep-green scrim so the text stays legible. The three fictional headlines are:

1. "Why Protecting Pollinators Matters as Much as Cutting Emissions"
2. "Imagining a Fairer Provincial Budget, Line by Line"
3. "Caring for One Another: Health, Housing, and Community Strength"

Slider behaviour, measured: the track translates horizontally between slides over 600ms with an ease curve. The caption block of the incoming slide also translates (a gentle settle into place) over 500ms with an ease curve. Small round control dots beneath or overlaid on the slider indicate position; the active dot fills while inactive dots rest in sage, and the dot background colour transitions over 200ms ease-in-out when the active slide changes. Previous and next arrow controls sit at the sides of the slider; clicking them moves one slide in that direction with the same 600ms track transition. The slider auto-advances on a timer — configuration values of 3000ms and 5000ms were both present in the page's scripts for different slider instances, and repeated automatic advances were observed in the rendered capture, so use a 5000ms interval for this hero slider and note the 3000ms value as an alternate measured configuration. Autoplay pauses while the pointer hovers over the slider. A small slide-control element also shifts its top position over 200ms ease when the slider initialises or changes state. On mobile the slider remains full-width, captions shrink to fit, dots and arrows stay reachable, and the same 600ms/500ms/200ms timings apply; the page is considerably taller on mobile because everything stacks.

## §5 Sidebar category promo cards

The main content area is a two-column layout on desktop: a narrow left sidebar and a wider article column to its right. The sidebar contains two stacked category promo cards, each a tall illustrated panel with a pale leaf wash background, 10px radius, an image placeholder occupying the upper portion, a bold title, a one-sentence description, and a call-to-action button. The first card is titled "Voting Reform" with the description "Explore voting systems and the debate on democratic reform." and a button reading "Explore voting reform". The second is titled "Climate Policy" with the description "Read about climate action and sustainable policy choices." and a button reading "Explore climate policy". Placeholder labels: "Placeholder — sidebar illustration, ballot box and wildflowers" and "Placeholder — sidebar illustration, wind turbines over green hills", each roughly square. Hover behaviour, measured from the page's own inline styles: the card image fades to 85% opacity on hover or keyboard focus, and the call-to-action button fills with moss `#7e9a74` while its text turns deep forest ink `#172b24`; both changes transition over 200ms ease (opacity for the image, background-color and colour for the button). A visible focus outline in sage, 2px with a 3px offset, appears when the card link receives keyboard focus. Under `prefers-reduced-motion`, these transitions are removed entirely. On mobile the sidebar drops below the article column (sidebar-below behaviour at small widths) and the two cards stack full-width.

## §6 Article card column

The main column lists ten article cards in a single vertical stack on desktop, each card a white surface with 10px radius on the paper-tint page background. Each card contains: a large image placeholder at the top (aspect ratio roughly 890×664, about 4:3, labelled per story), one or two small category labels in moss (for example "Voting Reform", "Civic Life", "Climate Policy", "Public Policy") sitting above or below the image, and a bold headline around 20–24px in deep forest ink. Headline links transition colour over 300ms ease on hover, shifting toward moss. The ten fictional headlines, in order, with their category labels:

1. Voting Reform, Civic Life — "Is True Democracy Possible in a First-Past-the-Post Country?"
2. Civic Life — "Building a Stronger Economy with Sustainable Growth and New Jobs"
3. Voting Reform, Civic Life — "A Narrow Win in the Capital Highlights the Flaws of the Current System"
4. Civic Life — "The Case for Amalgamation Talks in the Capital Region"
5. Voting Reform — "Reading the Fine Print: What a Ballot Question Really Asks"
6. Voting Reform — "When the Count Runs Long: Inside a Recount Night"
7. Civic Life — "How Community Newsletters Keep Small Towns Informed"
8. Voting Reform — "A Beginner's Guide to Ranked Ballots, With Worked Examples"
9. Civic Life — "The Quiet Economics of Local Food Co-operatives"
10. Civic Life — "Planning a Winter of Public Meetings That People Actually Attend"

Cards have generous internal padding, clear separation between entries, and no visible author byline or date treatment is required beyond the category labels; if a meta line is included, keep it small and muted. Images are decorative placeholders only — do not attempt to source real photography. There is no infinite scroll; the list ends and pagination follows.

## §7 Pagination

Beneath the article column, a simple numbered pagination row: page numbers 1, 2, 3, 4, followed by a ">" next link, under a visually subtle "Posts pagination" heading for assistive technology. The current page (1) is emphasised — filled sage or bold deep-green treatment — while other numbers are plain deep-green links on white or paper tint, each in a small rounded box of roughly 6–8px radius. Hover colour transitions reuse the measured 300ms ease link treatment. Clicking a number is a normal navigation in the real page; in this recreation the links may point to `#` placeholders or `.example` addresses, but the visual states must be present. On mobile the pagination row stays centred under the stacked cards and remains fully tappable.

## §8 Footer

The footer is a wide, text-heavy closing region. It repeats category navigation in columns — at minimum the same four categories (Civic Life, Voting Reform, Climate Policy, Public Policy) as link lists — followed by several long paragraphs of small explanatory text (around 14–15px, muted ink, comfortable line-height) describing the journal's coverage areas in generic terms: how voting systems shape representation, how climate policy choices affect coastal communities, how public budgets are read and debated, and how readers can follow ongoing coverage. Write this footer copy fresh and fictional; four to six short paragraphs are enough to reproduce the dense, archive-like feel. A bottom line carries the journal name, a fictional copyright line, and a contact address using a `.example` domain, for example `editor@aldermere-journal.example`. Footer links use the same 300ms ease colour hover as the rest of the page. A circular back-to-top button with an upward arrow appears fixed at the lower corner once the visitor has scrolled; it fades and slides into place — opacity and bottom position both transition over 300ms ease — and clicking it returns to the top of the page. The exact scroll threshold for its appearance was not recorded; a conventional threshold after roughly one viewport of scrolling is acceptable and should be noted as an approximation.

## §8A Motion Table

All timings below are reconciled from rendered capture first, then the page's own measured styles, then script literals. Anything not observed is marked "not recorded" and must not be invented. Consent, loader, and spinner artefacts are excluded; none were part of this page's genuine motion.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Autoplay timer / arrow click / dot click | Hero slider track | Horizontal translate between slides | 600ms | ease | Rendered capture, both viewports; repeated cycles observed |
| 2 | Slide change | Hero caption block | Translate settle into place | 500ms | ease | Rendered capture, both viewports |
| 3 | Slide change | Slider control dots | Background colour fills on active dot | 200ms | ease-in-out | Rendered capture, both viewports |
| 4 | Autoplay | Hero slider | Advance interval (pause on hover) | 5000ms interval; 3000ms also present in script configuration | n/a | Script literals; repeated automatic advances rendered |
| 5 | Slider initialisation / state change | Slide-control element | Top position shift | 200ms | ease | Rendered capture, both viewports |
| 6 | Hover | Navigation, headline, footer, and pagination links | Colour shift toward moss | 300ms | ease | Rendered capture (desktop hover pass); stylesheet transition `color 0.3s ease` dominant |
| 7 | Hover / focus | Sidebar promo card image | Opacity fades to 0.85 | 200ms | ease | Inline measured styles |
| 8 | Hover / focus | Sidebar promo call-to-action | Background fills moss, text turns deep forest | 200ms | ease | Inline measured styles |
| 9 | Scroll past threshold | Back-to-top button | Opacity fade plus bottom slide into place | 300ms | ease | Rendered capture, both viewports |
| 10 | Hover (interrupted) | Links | Colour transition cut short by pointer leaving | shortened reversals observed; full duration is row 6 | ease | Rendered capture; do not implement separate short timings |
| 11 | Page load | Whole page | Entrance or reveal animation | not recorded | not recorded | No load animation observed in capture |
| 12 | Scroll | Article cards | Scroll-triggered reveal | not recorded | not recorded | None observed during full-page scroll capture |
| 13 | Click | Search icon | Search field expansion animation | not recorded | not recorded | Toggle exists; animation timing not isolated |
| 14 | Tap | Mobile menu | Menu open/close animation | not recorded | not recorded | Not isolated in mobile capture |
| 15 | Reduced motion preference | Sidebar cards, slider | Transitions removed; autoplay advance animation disabled | n/a | n/a | Inline measured media query for sidebar; apply same respect to slider |

General stylesheet character, for reference when implementing hovers not individually listed: the page's own styles are dominated by 300ms ease transitions (colour and all-property), with 400ms and 500ms ease used for larger panel movements, and ease-out as the secondary curve. Border radius centres on 10px for cards and media, 50% for round controls. Breakpoints measured in the page's styles cluster around 479px, 600px, 767–768px, 1023–1024px, and 1279–1280px.

## Responsive

Desktop (measured around 1440×900): navigation bar horizontal with five links and search icon; masthead banner wide and centred; hero slider full content width with large captions, side arrows, and dots; two-column body with narrow left sidebar (two promo cards) and wider article column; pagination under the article column; multi-column footer; total page height roughly 4020px in capture. Mobile (measured around 390×844): everything stacks into one column — navigation collapses to wordmark plus menu/search affordance, masthead scales to full width, hero slider stays full-width with smaller captions and the same 600ms/500ms/200ms motion, article cards stack full-width, sidebar promo cards move below the article column, pagination centres, footer columns stack; total page height roughly 6720px in capture. Intermediate widths between these two measured viewports were not directly observed; interpolate using the measured breakpoint cluster (479px, 600px, 767–768px, 1023–1024px, 1279–1280px), collapsing the sidebar below the article column at the small end and keeping the two-column layout at the large end. Do not claim pixel-perfect behaviour at unmeasured widths.

## What does not exist

- No cookie banner, consent dialog, or privacy pop-up of any kind.
- No newsletter modal, paywall, subscription gate, or login form.
- No e-commerce elements: no prices, carts, product grids, or checkout.
- No video player, audio player, podcast embed, or live stream on the homepage.
- No comment counts, like buttons, share counters, or social feed embeds in the article cards.
- No dark-mode toggle; the page is a single light scheme.
- No parallax scrolling, scroll-jacking, pinned hero, or full-screen takeover sections.
- No author avatars, byline photos, or contributor directory on the homepage.
- No real photography: every image is a labelled placeholder box.
- No search results page specification; only the search toggle in the navigation bar.

## Build

Build a single self-contained page (semantic HTML with embedded or accompanying CSS and a small amount of JavaScript for the slider, search toggle, and back-to-top button). Structure: header navigation, masthead, hero slider section, main region containing the sidebar and article column, pagination nav, and footer. Use the seven measured colours only, the humanist geometric sans character described in §1, 10px card radius, and the exact motion timings from §8A. The slider must auto-advance every 5000ms, pause on hover and on keyboard focus within it, support previous/next arrows and dot navigation, and translate the track over 600ms ease with captions settling over 500ms ease and dots filling over 200ms ease-in-out. Sidebar cards implement the 200ms hover/focus treatments and the sage focus outline. Links transition colour over 300ms ease. The back-to-top button transitions opacity and bottom over 300ms ease. Honour `prefers-reduced-motion` as specified. All copy is the fictional copy given in this specification; all contact links use `.example` addresses; all media are labelled placeholder boxes with the stated aspect ratios and labels.

## Verify

- Palette check: search the built files for hex values; only `#172b24`, `#263d33`, `#7e9a74`, `#9dc191`, `#eef3e9`, `#f9fbf8`, and `#ffffff` may appear, seven distinct values maximum.
- Copy check: no real publication, party, politician, or place names anywhere; headlines match the fictional lists in §4 and §6; contact addresses end in `.example`.
- Slider check: three slides auto-advance on a 5000ms interval, pause on hover, arrows and dots work, track moves in 600ms ease, captions settle in 500ms ease, dots fill in 200ms ease-in-out.
- Hover check: nav, headline, footer, and pagination links shift colour in 300ms ease; sidebar image fades to 0.85 opacity and its button fills moss in 200ms ease; keyboard focus shows the 2px sage outline with 3px offset.
- Layout check at 1440×900: horizontal nav, wide masthead, hero slider, left sidebar beside article column, pagination, multi-column footer. At 390×844: single stacked column, sidebar below articles, full-width slider and cards, centred pagination.
- Back-to-top check: button appears after scrolling with a 300ms ease fade/slide and returns to the top when activated.
- Absence check: no cookie banner, modal, paywall, cart, video player, or dark-mode toggle exists in the build.
- Reduced-motion check: with `prefers-reduced-motion` enabled, sidebar transitions are removed and slider autoplay animation is disabled.
- Honesty check: anything marked "not recorded" in §8A has not been given an invented duration in the build.
