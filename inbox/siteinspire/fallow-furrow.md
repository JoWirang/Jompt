---
title: Fallow Furrow — Premium Names Worth Building On
sourceUrl: https://of.domains/
siteType: Business & Services
author: tole
tags: ascii, scroll-story, marketplace, editorial, minimal
---

# Fallow Furrow — Premium Names Worth Building On

## Role

You are a front-end developer building a single-page marketing and marketplace site for a fictional premium-name leasing studio called Fallow Furrow. The studio holds a small portfolio of short, memorable web names and lets founders lease one while they build, with a buyout path if the venture succeeds and a clean return path if it does not. The page must feel like a printed field journal crossed with a terminal: warm cream paper, black ink, grey ruled lines, one amber highlight, huge slab-serif headlines, and a long scroll-driven ASCII landscape at the very top that the visitor travels through before any sales copy appears.

## Goal

Recreate the homepage as one self-contained page with, in order: a full-viewport sticky ASCII-art scene driven by a tall scroll track; a centred hero with an oversized two-word wordmark and a two-line uppercase tagline; a two-by-two grid of square statement tiles; a large centred statement; a two-column "how it works" section; a second large statement; a two-column "the deal" section with a black call-to-action button; a three-tier price list of eleven fictional names with buyout and monthly lease figures and an apply action per row; a centred subscribe block with an email field; and a footer that repeats the oversized wordmark. An application modal opens from any apply action. Everything is fictionalised: the brand, every listed name, every price pairing, and every contact address are invented for this build, and all links point to `.example` addresses or in-page anchors.

## Rules

- Build one page only. No routing, no extra pages, no account system, no checkout, no search, no filtering, and no sorting of the price list.
- Use only the palette in §1. Do not introduce gradients, shadows (except the single soft shadow on the toast notification described in §8), rounded cards, or photographic imagery anywhere.
- Media is text, not pictures: the opening scene is drawn with ASCII / block characters in a `<pre>` element. Anywhere a picture would normally sit, use a labelled placeholder box instead of an external image. Do not hotlink images, fonts, or scripts.
- Corners are square (radius 0) everywhere except the small exceptions noted in §1: the toast, the checkbox tick box, and the circular loading spinner.
- Uppercase microcopy is set in the single-line display face described in §1; headlines and tile statements are set in the slab serif. Never swap the two roles.
- Do not add a cookie banner, a consent bar, a chat widget, a sticky header, a navigation menu, breadcrumbs, social icons, or a back-to-top button. None of those exist on this page.
- Forms are front-end only: validate locally, show the inline states described in §8, and never send data anywhere. Email addresses shown on the page use the `.example` suffix.
- Motion must match §8A exactly. Where §8A says "not recorded", do not invent a duration; use an instant state change or a plain scroll-linked update as described.
- Keep the layout grid honest: sections sit on a cream background, inner columns sit on a slightly deeper cream panel, and the 8px gutters between panels let the page background show through as hairline rules.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used for everything:

- Page paper: `#F5F3EC` — the background of the page, of every section, and of the footer.
- Panel cream: `#EBEAE3` — the background of each inner grid column and of the application modal.
- Ink: `#000000` — headlines, body ink, borders, hairlines, black buttons, and the ASCII scene characters.
- Muted grey: `#8D8C88` — secondary uppercase labels, prices' row titles, placeholders, resting apply labels, and the "how it works" list text.
- Field grey: `#D7D6CF` — resting background of text inputs, the textarea, and the subscribe email field.
- Amber: `#F4BB40` — the single hover highlight: listing rows, the deal button, and the subscribe button all flood amber with black text on hover.
- White: `#FFFFFF` — text on black buttons, and the focused state background of inputs.

Error and success toasts use plain red and green fills described in words only; do not add extra hex values for them beyond a standard red and a standard green, and keep them confined to the toast and the invalid-field outline.

Typography has exactly two voices. The first is a sturdy slab serif with bracketed serifs and a fairly even stroke, used at weight 400 only, for the hero wordmark, the footer wordmark, the square-tile statements, the large centred statements, and the small corner titles that label each two-column section. The second is a single-line, hand-drawn-feeling display face with monoline strokes, used at weight 400 for everything else: all uppercase microcopy, buttons, prices, form fields, placeholders, the footer lines, and the ASCII scene itself. If the exact faces are unavailable, substitute a slab serif of similar weight for the first voice and a monoline, slightly irregular display face for the second; do not substitute a geometric sans or a conventional monospace for either.

Type scale, measured: hero and footer wordmarks 160px with line-height 1 (160px / 160px in the hero), letter-spacing about -3px on the footer wordmark; tile statements and large centred statements 40px / 48px with letter-spacing -1.2px; corner titles 32px / 40px with letter-spacing about -1px; all uppercase microcopy, buttons, prices, and fields 18px / 20px with letter-spacing 0; small helper and error text 14px. The ASCII scene is set at 18px on desktop and 12px on small screens, in the single-line face, with tight line-height so the character grid reads as a continuous drawing.

Layout constants: the content container is fluid with no side padding of its own, capped at 540px from 576px viewport width, 720px from 768px, 960px from 992px, 1140px from 1200px, and 1240px from 1400px. Sections have 8px bottom padding. Inner columns have 8px padding (4px top and bottom for the tighter list column in §6). Grid gaps are 8px. There are no drop shadows on panels, no borders around panels, and no rounded corners on panels, buttons, inputs, or listing rows.

## §2 The ASCII scroll scene

The page opens with no header, no logo, and no headline — only a full-viewport character drawing. A `<pre>` element holding the scene is sticky at the top of the viewport, sits behind everything else (negative z-index), and is followed by an empty scroll track 6650px tall on desktop and 3325px tall at or below 768px viewport width. As the visitor scrolls through that track, the drawing is redrawn frame by frame so a camera appears to travel across a rural landscape: sky and clouds at the top, a sun, distant hills and forest bands, fields, a bridge, a train and cars crossing the middle distance, cows and sheep in the foreground pasture, a boat, a balloon, a small plane and a larger airliner, birds, signposts, an island, and — near the end of the journey — a witch on a broom and a spaceship for a deadpan punchline. Sprites are layered back-to-front (sky, horizon, hills, forest, ground, then moving subjects) and each subject drifts at its own parallax rate relative to the camera, so nearer elements cross the frame faster than distant ones.

Implementation guidance for the replica: keep a grid of characters sized from the viewport — columns are roughly viewport width divided by half the scene font size, rows are viewport height plus a small margin divided by the scene font size — and compose each frame by stamping ASCII sprite strings (clouds, hills, cows, train, plane, and so on) into the grid at camera-relative offsets, then writing the joined rows into the `<pre>` as text. Redraw on scroll (passive listener) and on resize; recompute the grid dimensions on resize. The pointer position is tracked and a marker character can appear at the pointer's cell in the grid. When the scene has scrolled fully out of view, stop redrawing. Before the first frame is ready, the `<pre>` shows the plain text "Loading please wait". The scene characters are black on the cream page background; there is no colour inside the drawing, no border, and no caption. The exact sprite artwork is not reproduced here: draw your own simple ASCII sprites for the subjects listed above, in the same spirit — block-shade characters for hills and ground, line characters for the train, bridge, and plane, and small multi-line animals for the cows and sheep. This scene is a labelled placeholder in spirit: it must read as a hand-drawn character landscape, not as a photograph or an illustration file.

## §3 Hero and statement tiles

Immediately after the scroll track, the hero section centres everything on the cream background with 256px of vertical padding. The wordmark "Fallow Furrow" is set in the slab serif at 160px / 160px, weight 400, black, with 25px of space below it. Under it, two lines of uppercase microcopy in the single-line face at 18px / 20px: "We turn premium names" on the first line and "into startup assets" on the second. There is no button, no link, and no image in the hero; the wordmark and tagline are the whole section, and the text is not selectable.

Next, the tile section: a two-column grid with 8px gaps, holding four square panels. Each panel is a panel-cream column whose height equals its width (a 1:1 box), with a single slab-serif statement centred both ways at 40px / 48px, letter-spacing -1.2px, constrained to about 79% of the panel width and centre-aligned. The four statements, in reading order, are: "Not every field fits every seed", "Not every seed grows alone", "A good name holds potential", and "A founder brings intent" (the last breaking after "brings"). The panels have square corners, no borders, no numbers, no icons, and no hover state.

## §4 Large centred statements

Between the tile grid and the process section sits the first large statement block: a panel-cream wrap with 256px vertical padding, centring a column no wider than 80% of the container. Two slab-serif lines at 40px / 48px, letter-spacing -1.2px, centre-aligned: "Together, they can grow something real" and, 64px below it, "And we make it happen". A second statement block of identical construction appears after the process section, carrying a single line: "No cold emails. No upfront costs. Just a clean contract and a good name to build on". These blocks have no buttons, no rules, and no decoration; the generous vertical padding is the design.

## §5 How it works

A two-column grid with 8px gaps. The left column is a panel-cream cell holding only the corner title "How it works" in the slab serif at 32px / 40px, top-left, with 8px padding. The right column is a panel-cream cell in uppercase single-line type at 18px / 20px, muted grey by default. At its top, a three-row list, each row separated by a 1px black bottom hairline with 2px vertical padding: "Pick a name", "Subscribe", "Build". Below the list, two side-by-side mini-columns separated by a 1px black right border on the left one. The left mini-column is headed "If success" in black, followed by "You buy out the name" and "and own it" in grey. The right mini-column is headed "If failure" in black, followed by "The name returns" and "to the platform" in grey. Headings inside the mini-columns have 2px top padding. Nothing in this section is clickable.

## §6 The deal

Another two-column grid with 8px gaps and rows sized to content; the left corner-title cell spans both rows. The left cell holds only the corner title "The deal" in the slab serif at 32px / 40px. The right column's first cell holds two uppercase paragraphs at 18px / 20px in black, each with 16px bottom margin and a maximum width of about 98%: "If you're starting something new, raising money, or running a business — but your name isn't right — this is for you. You get the name. You build." followed by "If it's a match, you get the name. You build." Below the paragraphs, a black button with white uppercase text, 8px padding, square corners, labelled "See available names". Clicking it smooth-scrolls the page to the price list in §7 (the list carries an 80px scroll margin at the top). The right column's second cell is a tighter panel (4px vertical padding) holding three hairline-separated uppercase rows with 2px vertical padding and a 1px black bottom border on all but the last: "Clean legal structure", "Time-bound or milestone-based subscription", and "No hidden terms".

## §7 The price list

The list is three stacked two-column grids (8px gaps, 8px bottom margin each), one per tier. In each grid the left cell is a panel-cream column holding the tier's corner title in the slab serif at 32px / 40px — "Top Tier", then "Mid Tier", then "Low Tier" — and the right cell is a panel-cream column with 4px vertical and 8px horizontal padding holding that tier's listings. Each listing has two parts. The top row is a flex row, space-between, vertically centred, with 1px black top and bottom hairlines (the first listing in a tier has no top hairline), 4px top padding and 1px bottom padding: on the left, the fictional name as an uppercase 18px / 20px black link to a `.example` address; on the right, an "Apply now" text button in muted grey uppercase, no background, no border. On hover or active, the whole top row floods amber, gains 8px left padding, and the apply label turns black. The bottom part is a two-column grid with a 16px gap, 1px top padding and 4px bottom padding, split by a hairline vertical rule at its centre. The left cell has two rows: "Buyout" in muted grey with a "Contact us" mail link (to a `.example` address) in grey on the right, then the buyout price in black. The right cell has two rows: "Subscription (first year)" in muted grey, then the monthly price in black. All listing text is uppercase single-line type at 18px / 20px; only the prices and the name link are black, everything else rests in muted grey, and the contact link turns black on hover. Each listing block has 16px bottom padding except the last in its tier, which has none.

The eleven fictional listings, in order, with buyout and first-year monthly figures:

Top Tier:
- harborclinic.example — buyout $300.000, subscription $3.600/month
- lanternshows.example — buyout $100.000, subscription $1.300/month
- ledgeraccount.example — buyout $100.000, subscription $1.300/month

Mid Tier:
- amberbeads.example — buyout $70.000, subscription $950/month
- velvetsmug.example — buyout $50.000, subscription $750/month
- northpublisher.example — buyout $40.000, subscription $650/month

Low Tier:
- meadowairways.example — buyout $30.000, subscription $550/month
- summitwomensport.example — buyout $30.000, subscription $550/month
- broadadvert.example — buyout $30.000, subscription $550/month
- fieldpublication.example — buyout $10.000, subscription $250/month
- bramblepet.example — buyout $10.000, subscription $250/month

Clicking any "Apply now" button opens the application modal in §8, remembering which listing was chosen. Clicking a name link itself does nothing beyond its `.example` destination; do not build landing pages for the listings.

## §8 Subscribe, footer, and the application modal

The subscribe block reuses the large-statement construction: panel-cream wrap, 256px vertical padding, centred column up to 80% wide. The headline is slab serif 40px / 48px: "Didn't find the right name?" with 8px below it the uppercase grey subtitle "Subscribe to get new names first" at 18px / 20px. Sixty-four pixels below the subtitle sits the form: a grid of one flexible column and one auto column. The email input is 264px wide and 36px tall in total (8px padding, 18px / 20px uppercase single-line type), field-grey background, no border, square corners, muted grey text and placeholder ("Your email", uppercase), with 8px right margin. On focus the background turns white, the text turns black, and the placeholder disappears. The submit button is black with white uppercase text, 8px padding, 36px tall, at most 124px wide, square corners, labelled "Subscribe"; on hover it floods amber with black text. Submitting a valid address shows a centred grey uppercase success line under the form ("Thank you for subscribing!"); submitting an empty or invalid address shakes the input (see §8A) and shows a centred error line instead. No data leaves the page.

The footer sits on the page cream with 8px bottom padding and a wrap padded 256px vertically, everything centred. First the wordmark "Fallow Furrow" again in the slab serif at 160px with line-height 1 and letter-spacing about -3px, 4px bottom margin. Then two uppercase lines at 18px / 20px, "We turn premium names" and "into startup assets", the second with 64px bottom margin. Then three stacked uppercase links, each on its own line: "Terms and conditions" and "Privacy policy" (both pointing to `.example` addresses, the privacy link with 32px bottom margin), and the contact address "hello@fallowfurrow.example" as a mail link with 32px bottom margin. Finally a copyright line: the current year rendered by script, followed by ", Fallow Furrow Names, Inc", all uppercase. There are no social links, no address block, and no sitemap.

The application modal is hidden by default. When an apply button is clicked, a fixed full-viewport overlay in black at 50% opacity appears (z-index above everything), with a centred panel-cream dialog: minimum width 568px, maximum height 80% of the viewport, 20px padding, square corners, internally scrollable with the scrollbar hidden. At the top right of the dialog a sticky "Close" label in uppercase 18px / 20px single-line type sits on the panel cream with 4px by 8px padding; clicking it closes the modal. Inside, the form column is at most 368px wide, centred, with 100px top and bottom margins. It contains three required fields, each full width with 8px padding, field-grey background, no border, square corners, uppercase 18px / 20px single-line type, muted grey placeholder, and a black asterisk pinned 8px from the right edge: "Full name" (text), "Email address" (email), and "Short description of idea" (a textarea 185px tall, not resizable, asterisk near the top). Focused fields turn white with black text and a hidden placeholder; filled-but-unfocused fields keep black text. Below the fields, a block with 4px padding holds four checkbox rows, each a 16px-ish square box with a 3px muted-grey border and 3px radius that fills black when checked, beside uppercase grey label text that turns black on hover and when checked: "I intend to buy if successful", "I understand this name may include owner-specific usage rules", "I agree to Fallow Furrow's terms and conditions" (the last phrase a link to a `.example` address), and "I consent to Fallow Furrow processing my data as described in the privacy policy" (likewise linked). The submit row is left-aligned with 20px top margin and holds a black square-cornered button 63px wide and 36px tall, white uppercase text "Apply", which lightens slightly on hover. Invalid submission marks the offending fields with a red outline and pale red fill and shows small 14px error text under them; a toast notification can appear fixed at the top right (20px from each edge, at most 400px wide, 16px by 20px padding, 8px radius, soft shadow, white text on green for success or red for error, with a 4px darker left border) and slides in from the right. While submitting, the button shows a circular spinner and ignores further clicks. All of this is front-end simulation only.

## §8A Motion Table

Reconcile motion in this order of trust: rendered behaviour first, then measured stylesheet values, then script literals, then general observation. Anything not observed is "not recorded" — never invent a millisecond figure for it.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Scroll through the 6650px track (3325px on small screens) | Sticky ASCII `<pre>` scene | Camera travels across the character landscape; layered sprites parallax at different rates; frame redrawn on scroll and resize | not recorded (scroll-linked, no fixed duration) | not recorded | Script literals + measured CSS |
| Pointer move over the scene | Character grid | Pointer cell can be marked in the grid | not recorded | not recorded | Script literals |
| Hover / active | Listing top row | Background floods amber, left padding grows to 8px, apply label turns black | 300ms | ease | Rendered capture, both viewports |
| Hover / active | "See available names" button | Background black to amber, text white to black | 200ms | ease | Rendered capture, both viewports |
| Hover | Subscribe button | Background black to amber, text white to black | 300ms | ease | Rendered capture (small viewport) + measured CSS |
| Hover | Listing "Contact us" link | Text muted grey to black | not recorded | not recorded | Measured CSS (no transition declared) |
| Focus | Text inputs, textarea, subscribe email field | Background field grey to white, text grey to black, placeholder fades out | 300ms | ease | Measured CSS |
| Hover / checked | Checkbox and radio labels | Label text muted grey to black | 300ms | ease | Measured CSS |
| Hover | Apply submit button | Background black lightens | 300ms | ease | Measured CSS |
| Click "See available names" | Page scroll | Smooth scroll to the price list | not recorded | not recorded (native smooth behaviour) | Script literals |
| Invalid subscribe submit | Email input | Horizontal shake, ±4px, five oscillations | 600ms | ease-in-out | Measured CSS |
| Error message appears | Inline error text | Fades in while rising 5px | 300ms | ease-out | Measured CSS |
| Toast appears | Notification panel | Slides in from the right edge while fading in | 300ms | ease-out | Measured CSS |
| Form submitting | Submit button spinner | Circular spinner rotates continuously | 1000ms per revolution, infinite | linear | Measured CSS |
| Open / close | Application modal | Appears and disappears with no transition | not recorded | not recorded | Measured CSS (display toggle) |
| Page load | Hero, tiles, statements, list | No entrance animation observed | not recorded | not recorded | Observation |

No scroll-triggered reveal animations, no marquee, no carousel, no parallax on the content sections, and no hover zoom or lift on tiles or panels exist on this page. The only continuous motion is the scroll-driven ASCII scene and the loading spinner.

## Responsive

One main breakpoint governs the page: at or below 768px viewport width, every two-column grid (tiles, how it works, the deal, each price-list tier) collapses to a single column; the left corner-title cell of the how, deal, and list sections becomes a 192px-tall block so the title still sits in its own panel; the tile statements drop to 32px / 40px with letter-spacing -0.96px and may use 82% of the panel width; the large statements drop to 32px / 40px inside a 74%-wide column with 160px vertical padding (the subscribe headline stays 40px / 48px inside a 90%-wide column); the hero keeps 256px bottom padding but its top padding drops to 96px and the wordmark drops to 120px / 120px with 12px bottom margin; the footer wrap padding drops to 128px vertically and its wordmark to 120px / 120px with 16px bottom margin and an 80px gap after the tagline; uppercase microcopy keeps 18px size but its line-height becomes 22px in the how, deal, list, subscribe, and footer sections; the subscribe form keeps its two-column shape with the input capped at 200px wide, the button capped at 96px, and 32px top margin; the modal dialog becomes a full-viewport sheet (100vw by 100vh, no centring transform, 20px padding) with the close label sticky at the top; the toast stretches between 10px side margins; and the ASCII scroll track halves to 3325px with the scene type at 12px. Above 768px, the container caps in §1 (540 / 720 / 960 / 1140 / 1240px) are the only other width rules. Honest limits: intermediate widths between 769px and the container caps, landscape phones, and very tall or very short viewports were not separately verified; the two-column grids and the 160px wordmarks are simply expected to scale with the container, and the ASCII grid recomputes from the live viewport size on resize.

## What does not exist

There is no header, navigation bar, menu, logo lockup beyond the two wordmarks, search box, filter, sort control, category tab, pagination, breadcrumb, sidebar, hero image, photograph, illustration file, icon set, avatar, testimonial, client logo strip, statistics band, FAQ accordion, blog or news section, team section, pricing toggle, currency switcher, language switcher, dark mode, cookie or consent banner, chat widget, newsletter pop-up, exit-intent overlay, social media links, map, or contact form outside the application modal and the subscribe field. The listed names have no detail pages. Prices have no strikethrough, no discount badge, and no per-month / per-year toggle. Nothing on the page auto-plays, loops, or moves on its own except the scroll-driven ASCII scene and the form spinner.

## Build

Build a single HTML page with embedded styles and script, or a small static bundle with the same structure; either is acceptable as long as the result is one page with no external requests. Structure it as: the sticky ASCII `<pre>` plus its scroll-track spacer; then a content wrapper containing, in order, the hero section, the tile grid, the first statement block, the how-it-works grid, the second statement block, the deal grid, the three tier grids of the price list, the subscribe block, and the footer; then the hidden modal and a toast container. Implement the ASCII scene as a character-grid renderer: define sprite strings for sky, clouds, sun, hills, forest, ground, bridge, train, cars, cows, sheep, boat, balloon, birds, plane, airliner, signposts, island, witch, and spaceship; stamp them back-to-front at camera-relative offsets derived from scroll progress through the track; write the frame into the `<pre>` as text on scroll and resize; show "Loading please wait" until the first frame renders. Wire the "See available names" button to smooth-scroll to the list, each apply button to open the modal with its listing remembered, the close label and overlay to dismiss it, the subscribe form to validate and show its success or shake-plus-error state, and the modal form to validate required fields and checkboxes with inline errors and a toast. Render the footer year from the current date. Use semantic landmarks (header-less main, sections with headings where the corner titles and wordmark serve as headings, footer), real buttons for apply and submit actions, labels tied to every field, and visible focus states that match the white-background focus treatment. Keep every colour within §1, every duration within §8A, and every link on a `.example` address or an in-page anchor.

## Verify

Check the finished page against this list before calling it done: the ASCII scene fills the first viewport, stays sticky while the 6650px track scrolls (3325px at or below 768px), and visibly travels through the landscape with parallax; the hero wordmark is 160px slab serif centred over two uppercase lines with 256px vertical padding; four square tiles in a two-by-two grid carry the four seed-and-field statements at 40px / 48px; both statement blocks centre their lines with 256px padding; the how-it-works and deal sections use the corner-title-left, content-right grid with hairline rows; the price list shows three tiers with three, three, and five listings, each with buyout and monthly figures, an amber hover flood on the top row, and a working apply button; the subscribe form validates, shakes on error, and confirms on success; the footer repeats the 160px wordmark with terms, privacy, contact, and a script-rendered year; the modal opens from any apply button, closes from its label, and validates its three required fields and four checkboxes; at 390px wide every grid is single-column, wordmarks are 120px, and the modal is a full-screen sheet; no colour outside §1 appears, no duration outside §8A is used, no cookie banner or header exists, and no link leaves the `.example` suffix or the page itself.
