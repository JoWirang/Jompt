---
title: Vireo Compare — Finance Product Finder
sourceUrl: https://rbk.money
siteType: Landing Page
author: tole
tags: finance, comparison, marketplace, cards, responsive
---

# Vireo Compare — Finance Product Finder

## Role

You are a front-end developer building a faithful, self-contained recreation of a finance-product comparison homepage. Build a dense, practical directory experience, not a decorative marketing splash page. The fictional service is called Vireo Compare. Every provider, product, rate, count, city, label, and paragraph in the finished page must use the fictional copy supplied in this specification. Do not copy real provider names, real logos, real product names, or real rates from anywhere.

## Goal

Create one responsive homepage that lets a visitor understand, within the first viewport, that they can compare loans, mortgages, deposits, cards, insurance, and business accounts from many fictional providers in one place. The page should feel like a useful public index: a compact header with category navigation, a clear introductory statement, a horizontally browsable strip of category tiles with offer counts, a tabbed set of featured offers, a row of provider logo placeholders, an explanatory text block, a large multi-column product directory, and a restrained footer. Interactions should be quiet and fast: hover shadows, short colour changes, dropdown menus, horizontal carousel controls, tabs, expandable directory groups, and a scroll-to-top control.

## Rules

- Use only the fictional brand Vireo Compare and the fictional providers and products named below.
- Use labelled placeholder boxes for every logo, icon tile, provider mark, and illustration. Do not fetch external images and do not draw a real logo.
- Keep the layout light, white, and information-dense. Avoid gradients, glass effects, oversized hero artwork, decorative blobs, and stock photography.
- Do not add a consent banner, a newsletter pop-up, a chat widget, a login modal, or any overlay that is not described here.
- All links may point to in-page anchors or to fictional addresses ending in `.example`, such as `https://vireo.example/loans` or `hello@vireo.example`. Never use a real domain for a fictional destination.
- Rates, sums, terms, and counts are illustrative fictional values from this specification. Present them exactly as content, without claiming they are live offers.
- Motion must stay within the measured timings in §8A. Do not invent longer entrance choreography, parallax, scroll-jacking, marquees, counters, or page-load reveals.
- Respect keyboard focus, reduced-motion preferences, semantic landmarks, descriptive labels, and readable contrast.
- The build must work as a single page with no account, checkout, application form, or real eligibility check.

# Replica Specification

## §1 Palette and type

### Palette

Use no more than these seven measured colours:

- `#fff` — page background, card background, header background, and text on filled buttons.
- `#292929` — primary headings, body text, navigation text, and strong borders.
- `#f5f5f5` — pale section bands, tile resting surfaces, tab track, and footer separation areas.
- `#20cb70` — primary action buttons, active tab emphasis, positive rate accents, and selected states.
- `#ff7e05` — secondary category accents, small count markers, and one or two category icon placeholders.
- `#ffd438` — warm highlight for a savings or deposit category tile and small attention markers.
- `#db2929` — restrained warning or high-cost accent, used sparingly for a rate range label or an important note.

Greys between the near-black text colour and the pale band colour may be derived only by opacity of `#292929` over `#fff` or `#f5f5f5`; do not introduce additional named palette colours. Shadows are soft neutral shadows based on translucent near-black. Borders are hairlines. Cards sit on white with a subtle outline at rest and a clearer soft shadow on hover. Filled primary buttons use the green with white text. Secondary buttons are white or pale with near-black text and a hairline outline.

A dark appearance was present in measured styles, but this specification asks for the light appearance only. Do not build a theme toggle and do not claim a dark mode exists.

### Type

Use one geometric-humanist sans-serif family throughout, with regular, medium, semibold, and bold weights. Do not name or load a proprietary typeface in the finished copy. The character is clean, compact, and tabular enough for rates and counts: open apertures, even stroke weight, clear numerals, and no condensed display cut.

Measured size steps to follow as a scale are 10/12, 12/16, 14/20, 16/24, 18/24, 24/32, 32/36, 40/48, and a large display step near 70/72 on wide screens. In practice:

- Header navigation and utility text: 14–16 px, medium weight.
- Category tile titles: 16–18 px, semibold.
- Category counts: 12–14 px, regular or medium, visually subordinate.
- Introductory headline: about 40 px on small screens, rising toward 48–70 px on wide screens, bold, tight line height.
- Section headings: 24–32 px, bold, with one word or phrase optionally emphasised by weight rather than colour.
- Offer card titles: 16–18 px, semibold, one line where possible with ellipsis only if unavoidable.
- Offer facts and directory links: 14 px with 20 px line height.
- Footer and legal-style text: 12–14 px.

Spacing follows a measured rhythm that grows with viewport width: small gaps around 8–12 px on phones, 12–16 px on tablets, 16–20 px on laptops, and 20–32 px on wide screens, with larger section spacing in the 36–60 px range. Keep the content column centred with generous side padding on desktop and modest side padding on phones. Corners are softly rounded on cards and buttons, never pill-shaped everywhere; use a consistent modest radius and reserve fully rounded shapes for small count markers or the scroll-to-top button.

## Header and category navigation

Build a white header at the top of the page. It contains three layers of information, compressed gracefully as width decreases.

The first layer is a utility row. On the left, place the fictional wordmark as text: “Vireo” in bold followed by “Compare” in regular weight. On the right, place a city selector labelled “Your city: Northbridge”, a search affordance labelled “Search the site”, and a quiet text link “For providers”. The city selector opens a panel, described below. The search affordance may expand an input in place; submitting it should not navigate to a real service.

The second layer is the main category navigation. Use six top-level items: “Loans”, “Cards”, “Short-term borrowing”, “Deposits”, “For business”, and “More”. Each item has a small downward chevron placeholder. On desktop, hovering or focusing an item opens a dropdown menu beneath it. The menu is a white panel with a hairline outline, soft shadow, and a vertical list of links. It fades and settles downward by a short distance when it opens; see §8A for the measured timing. Only one menu should be open at a time, Escape closes it, and focus must be able to move into and back out of it.

Use these fictional dropdown contents:

- Loans: “Personal loans”, “Car loans”, “Mortgages”, “Refinancing”.
- Cards: “Debit cards”, “Credit cards”, “Instalment cards”.
- Short-term borrowing: “Microloans”, “Loans secured by a vehicle”, “Small short-term loans”.
- Deposits: “Online deposits”, “High-rate deposits”, “Top-up deposits”, “Savings accounts”.
- For business: “Business current accounts”, “Business loans”, “Loans for sole traders”.
- More: “Providers”, “Journal”, “Opinions”, “Promo codes”, “Insurance companies”, “Insurance”.

On mobile, replace the layered header with a compact bar: wordmark on the left, city and search icons as labelled placeholder buttons, and a menu button. The menu opens a full-width panel or sheet containing the same six groups as expandable rows. Each row expands to reveal its links. Expansion animates height and opacity; the measured script timing for expansion panels is recorded in §8A. Do not hide the category tiles or featured offers behind the mobile menu; they remain in the page flow.

## City selector panel

The city selector is a large white panel that appears below the header. It begins with the heading “Your city” and a short line: “Choose a place so local offers can be shown first.” Include a search input with the placeholder “Start typing a city name”. Below it, show fictional city names grouped alphabetically in columns, with letter headings. Use invented or generic place names only, for example: Alderton, Brackenfield, Calverton, Dunmore, Eastvale, Fairhaven, Glenwick, Harrowgate, Ironbridge, Kingsmere, Larkspur, Millbrook, Northbridge, Oakenshield, Portmere, Quarrytown, Ravensworth, Stonefield, Thornbury, Upper Fen, Valebridge, Westmere, Yarcombe, and Zephyr Bay. Selecting a city updates the header label and closes the panel. If no city matches the typed text, show “No matching city in this fictional list.” The panel must be dismissible with Escape and with a clearly labelled close button. Do not request geolocation.

## Introductory section

Directly under the header, build a pale or white introductory section with a strong left-aligned text block. The headline reads “Vireo Compare” with “Vireo” bold and “Compare” regular, followed by a supporting line in large text: “selection and comparison of finance products”. A short paragraph underneath says: “Compare fictional loans, deposits, cards, mortgages, insurance, and business accounts side by side, with rates, terms, and total costs shown before you leave the page.”

Add one filled green button labelled “See all services”. It scrolls to the product directory section. On desktop, the introductory text occupies the left portion of the section and the right side may hold a restrained arrangement of labelled placeholder boxes representing product categories, but it must not become a photographic hero. Keep the section compact: the category tile strip should begin soon after, ideally visible or nearly visible in the first desktop viewport. On mobile, stack headline, supporting line, paragraph, and button, with the button full width or nearly full width.

Do not animate the headline in with a long reveal. The measured page behaviour is restrained; any button background change on hover or press uses the short timing in §8A.

## Category tile strip

Below the introduction, place a horizontally browsable strip of ten category tiles. Each tile is a white card with a hairline outline, a small square icon placeholder at the top or left, a title, and a count beneath or beside the title. The icon placeholder is a labelled box such as “Icon: Loans”; give a few tiles restrained accent colours from the palette, but keep most tiles neutral. On desktop, show several tiles at once with previous and next circular buttons at the strip edges. On mobile, allow natural horizontal scrolling with snap points and hide or shrink the arrow buttons.

Use these fictional tiles and counts:

1. “Loans” — 412 offers.
2. “Insurance” — 18 offers.
3. “Deposits and savings” — 1,540 offers.
4. “Short-term borrowing” — 226 offers.
5. “Credit cards” — 128 offers.
6. “Mortgages” — 214 offers.
7. “Debit cards” — 503 offers.
8. “Car loans” — 117 offers.
9. “Business loans” — 139 offers.
10. “Business accounts” — 104 offers.

Hovering a tile raises its shadow over the slower measured timing; the tile itself does not lift, scale, tilt, or change colour dramatically. The carousel arrow buttons fade, scale, and change visibility as they become available or unavailable at the ends of the strip; use the short measured timing. Disabled arrows must be visibly muted and removed from keyboard interaction. Keyboard users must be able to reach every tile without depending on the arrows.

## Featured offers

The next section heading reads “Interesting offers”, with “offers” in bold. Beneath it, place a tab bar with the same ten categories as the tile strip: Loans, Insurance, Deposits and savings, Short-term borrowing, Credit cards, Mortgages, Debit cards, Car loans, Business loans, and Business accounts. The tab bar scrolls horizontally on narrow screens. The selected tab is clearly marked with a stronger background or underline and semibold text; unselected tabs are quiet. Changing tabs replaces the offer cards below without a page reload. A short shadow or background transition on the tab label is acceptable within §8A timings; do not add a sliding indicator with an invented duration.

For the default Loans tab, show five fictional offer cards in a row on desktop, wrapping or scrolling as width decreases. Each card contains a provider logo placeholder box, a title, a definition list of three facts, and a filled green button labelled “Visit provider site”. The button links to a fictional `.example` address. Cards have white backgrounds, hairline outlines, and hover shadows using the slower measured timing. The provider button background changes on hover using the short measured timing.

Use these fictional loan offers:

1. Provider placeholder “Northbridge Mutual”. Title: “Secured by a vehicle”. Facts: “Loan amount: 4,000–420,000 credits”; “Term: 1–7 years”; “Total cost: 18.40%–32.10%”.
2. Provider placeholder “Harbourline Bank”. Title: “Instant decision”. Facts: “Loan amount: 300–500,000 credits”; “Term: 0.5–10 years”; “Rate: from 6.20%–54.00%”.
3. Provider placeholder “Valebridge Finance”. Title: “Loan for any purpose”. Facts: “Loan amount: 500–180,000 credits”; “Term: 0.5–5 years”; “Rate: from 17.90%–34.50%”.
4. Provider placeholder “Cedarpoint Credit”. Title: “Online loan for any purpose”. Facts: “Loan amount: 3,000–2,500,000 credits”; “Term: 0.2–5 years”; “Rate: from 22.40%”.
5. Provider placeholder “Stonefield Union”. Title: “Secured by a vehicle”. Facts: “Loan amount: 12,000–1,200,000 credits”; “Term: 1–5 years”; “Total cost: 14.20%–14.20%”.

For the other nine tabs, provide at least three fictional cards each, generated from the same card pattern with invented provider placeholders and plausible fictional facts. Keep titles short, such as “Everyday debit card”, “Travel rewards card”, “Three-month deposit”, “First-home mortgage”, “Cover for home and garden”, “Account for sole traders”, or “Loan for equipment”. Do not reuse a real provider name. If a tab has no detailed copy in this specification, its cards still need a title, three facts, and a provider button; do not leave an empty tab.

Below the cards, centre a quiet text link labelled “All offers”. Its colour and underline offset change on hover using the short measured timing.

## Provider logo strip

After the featured offers, add a section headed “Providers”. Show ten provider logo placeholder cards in a horizontally browsable strip, using the same carousel behaviour as the category tiles. Each card is a white rectangle with a centred labelled placeholder such as “Logo: Northbridge Mutual”, “Logo: Harbourline Bank”, “Logo: Valebridge Finance”, “Logo: Cedarpoint Credit”, “Logo: Stonefield Union”, “Logo: Larkspur Bank”, “Logo: Ironbridge Mutual”, “Logo: Fairhaven Finance”, “Logo: Glenwick Union”, and “Logo: Portmere Bank”. Lazy-loaded logo images fade in by opacity when they appear; in this recreation, placeholder boxes may fade in once using the short measured opacity timing, but they must not repeatedly flash while scrolling. Hover raises the card shadow over the slower timing. No real logo artwork, monogram, or brand colour from a real institution may be imitated.

## About the comparison service

Next, place a two-part explanatory block. On the left, repeat the wordmark as a heading: “Vireo Compare”, followed by the label “Finance product comparison service”. On the right, place two paragraphs of fictional explanatory copy:

“Vireo Compare provides a convenient way to compare terms from different fictional providers online. The service shows detailed information about rates, fees, loan terms, and possible additional costs in one place.”

“When using the comparison service, you can review offers from several providers on a single page and then continue to the provider you choose. Always read the provider’s own terms before applying.”

Keep this block typographic. Do not add statistics, testimonials, star ratings, awards, or trust badges that are not described here.

## Product directory

The largest section is headed “All products”. It is a multi-column directory of category groups. On wide screens, arrange the groups in several columns with clear gaps; on tablets use two columns; on phones stack the groups, optionally as expandable panels. Each group has a bold title and a list of quiet links. Link hover changes underline colour and underline offset over the short measured timing. Some groups show a “Show more” control that reveals additional links and then changes to “Show less”; expansion uses the panel timing in §8A and must not jump the page unexpectedly.

Use these fictional directory groups and links:

- Loans: “Personal loans”, “With guaranteed approval”, “Without income proof”, “For newcomers”, “For self-employed people”, “For service members”, “Up to 500,000 credits”.
- Insurance: “Savings life cover”, “Voluntary health cover”, “Critical illness cover”, “Home and garden cover”, “Pet cover”.
- Deposits and savings: “For 1 month”, “For 2 months”, “For 3 months”, “For 4 months”, “For 5 months”, “For 6 months”, “For 9 months”.
- Short-term borrowing: “From 100 credits”, “From 50 credits”, “From 500 credits”, “Available to everyone”, “Automatic decision”, “After bankruptcy”, “With a poor credit history”.
- Credit cards: “For newcomers”, “Premium cards”, “Instalment cards”, “With a poor credit history”.
- Mortgages: “With guaranteed approval”, “Without a down payment”, “Without income proof”, “Without local registration”, “Regional programme”, “For pensioners”, “For newcomers”.
- Debit cards: “With free servicing”, “Without commission”, “Without visiting a branch”, “For business”, “With cashback”, “With fuel cashback”, “With utilities cashback”.
- Car loans: “Without a down payment”, “For a new car”, “For a used car”, “Without a driving licence”, “Van finance”, “For compact cars”, “For family cars”.
- Business loans: “For sole traders”, “For business equipment”.
- Business accounts: “Free current account for sole traders and companies”, “Fast account opening”, “For small business”, “Account for self-employed people”, “Card payment tariffs”, “Card payments for sole traders”, “Best-value card payments”.

The directory is an index, not a filter. Clicking a link may go to a fictional `.example` address or an in-page anchor. Do not build separate category pages, calculators, application forms, or comparison tables beyond this homepage.

## Footer

Finish with a restrained footer separated by a hairline. Include the wordmark, a short line “Fictional comparison homepage built for design recreation.”, and columns of quiet links: “About the service”, “Providers”, “Journal”, “Opinions”, “Promo codes”, “Insurance companies”, “Insurance”, “Contact”, and “Privacy notice”. The contact link may use `hello@vireo.example`. Add a small note: “Rates and counts on this page are fictional examples. Check the provider’s own terms before making a decision.” Do not include real company registration details, real addresses, real phone numbers, social icons for real accounts, or app-store badges.

A circular scroll-to-top button appears after the visitor scrolls down. It fades and scales in and out using the short measured timing, is labelled “Back to top”, and returns focus sensibly after activation. It must not cover the footer links on small screens.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Durations below are only those measured or read from measured variables and script literals. Anything not observed is marked “not recorded” rather than estimated.

| Trigger | Element | Effect | Duration | Evidence |
|---|---|---|---|---|
| Hover or focus on a desktop category item | Dropdown menu panel | Opacity, visibility, and a short downward settle from about 16 px offset to rest | 300 ms to open; 150 ms recorded for the closing or reverse state, ease | Rendered capture |
| Hover on a category tile | Category tile card | Box shadow deepens; no lift or scale | 300 ms, ease | Rendered capture |
| Hover on a featured offer card | Offer card | Box shadow deepens | 300 ms, ease | Rendered capture |
| Hover on a provider logo card | Provider logo card | Box shadow deepens | 300 ms, ease | Rendered capture |
| Hover on a top navigation item | Navigation item container | Box shadow changes | 300 ms, ease | Rendered capture |
| Hover on a menu link | Dropdown link | Background colour changes | 150 ms, ease | Rendered capture |
| Hover on an offer provider button | Filled provider button | Background colour changes | 150 ms, ease | Rendered capture |
| Hover or press on the introductory button | Filled introductory button | Background colour changes | 150 ms, ease | Rendered capture on mobile |
| Hover on a directory or footer link | Text link | Underline colour and underline offset change | 150 ms, ease | Rendered capture |
| Hover on “All offers” | Quiet text link | Colour changes | 150 ms, ease | Rendered capture |
| Carousel reaches or leaves an end position | Previous/next carousel button | Transform scale, visibility, and opacity change as the button becomes available or unavailable | 150 ms, ease | Rendered capture |
| Scroll position changes | Scroll-to-top button | Transform scale and opacity change as it appears or disappears | 150 ms, ease | Rendered capture on desktop and mobile |
| Provider logo placeholder loads | Logo image or placeholder | Opacity fades from transparent toward opaque | 150 ms, ease | Rendered capture on mobile |
| Tab selection changes | Tab label | Box shadow changes on the selected label | 150 ms, ease | Rendered capture |
| Expand or collapse a panel | Mobile menu group, directory “Show more” group, or similar expansion panel | Height, opacity, and padding animate between closed and open states | 150 ms for the standard panel timing; 300 ms for the slower panel timing, ease | Measured script literals |
| Generic colour, background, opacity, height, or border change | Links, buttons, inputs, and small controls | The named property transitions using the fast variable | 150 ms | Measured stylesheet variable |
| Generic shadow change | Cards and elevated controls | Box shadow transitions using the slow variable | 300 ms | Measured stylesheet variable |
| Loading indicator, if one is ever shown inside a control | Spinner or sweep indicator | Rotation and clip-path sweep loop | 800 ms rotation and 1000 ms sweep, linear, infinite alternate for the sweep | Measured stylesheet; exclude from page choreography and do not add a page loader |
| Page load | Headline, tiles, and sections | No long entrance sequence was established | not recorded | Do not invent |
| Tab content replacement | Offer cards | No card entrance animation was established | not recorded | Swap content without invented choreography |
| City panel opening | City selector panel | No distinct duration was established | not recorded | Use an immediate or fast-variable appearance only |
| Horizontal carousel scrolling | Tile, offer, and logo strips | Scroll behaviour duration was not established | not recorded | Use native scrolling; do not invent a timed slide |

Interrupted transitions may report shorter remaining durations in a capture; build the full stated durations above and let the browser interrupt them naturally. Respect `prefers-reduced-motion` by removing non-essential transitions while keeping state changes visible.

## Responsive

Build mobile-first with measured breakpoints at 440 px, 768 px, 1024 px, and 1280 px, plus hover-capable styling only where hover is actually available.

- Below 440 px: single column, compact header with menu button, stacked introduction, horizontally scrolling category tiles, horizontally scrolling tabs, offer cards stacked or in a swipeable row with one card mostly visible, provider logos in a swipeable row, directory groups stacked, and footer links in one or two columns. Tap targets must be at least 44 px high.
- From 440 px: slightly larger side padding and tile widths; offer cards may show one and a fraction across to signal horizontal scrolling.
- From 768 px: spacing steps up, introductory type grows, category tiles show more across, offer cards form a two- or three-column arrangement or a controlled carousel, and the directory uses two columns. The full desktop navigation may still be compressed if space is tight.
- From 1024 px: show the layered header and hover dropdowns, wider content column, more category tiles across, five offer cards across where space allows, and a multi-column directory.
- From 1280 px: use the largest spacing rhythm and display type step, keep line lengths controlled, and prevent the directory columns from becoming sparse or overly wide.

Both a desktop viewport and a mobile viewport were observed for motion. Layout details between those widths are inferred from measured breakpoints, so verify the intermediate widths rather than assuming every intermediate arrangement was directly seen. Text must not overlap at any width, counts must stay attached to their tiles, tab labels must not wrap into unreadable fragments, and horizontal strips must not cause whole-page horizontal scrolling.

## What does not exist

- No real provider, real logo, real rate, real city list, or real application destination.
- No account creation, login, personal dashboard, saved offers, or eligibility checker.
- No loan calculator, deposit calculator, mortgage calculator, or affordability tool on this homepage.
- No checkout, payment flow, card ordering flow, or document upload.
- No testimonials, reviews, star ratings, awards, press mentions, or partner badges beyond labelled logo placeholders.
- No blog article grid, news feed, video section, podcast section, or social feed.
- No map, branch locator, geolocation prompt, or live chat.
- No consent banner, newsletter pop-up, promotional modal, or exit-intent overlay.
- No dark-mode toggle in this recreation, even though measured styles contained a dark appearance.
- No parallax, scroll-jacking, marquee, animated counter, cursor follower, or long page-load reveal.

## Build

Build one self-contained responsive homepage using semantic HTML, modern CSS, and a small amount of JavaScript for dropdowns, the city panel, tabs, carousel buttons, expandable groups, search expansion, and the scroll-to-top button. Use CSS custom properties for the seven palette colours, spacing steps, type steps, and the two motion durations of 150 ms and 300 ms. Use buttons for controls, links for navigation, a real tab pattern for featured offers, and disclosure patterns for menus and expandable groups. Placeholder boxes should have visible labels and stable aspect ratios so the layout does not shift. Keep all fictional destinations on `.example` addresses or in-page anchors. The finished page should be usable with JavaScript disabled for reading the introduction, tiles, default offers, provider placeholders, directory, and footer, even if tabs and menus then remain in their default state.

## Verify

Before finishing, check the page at a wide desktop width and at a narrow phone width. Confirm the header, introduction, category tiles, featured offers, provider strip, explanatory block, directory, and footer all appear in order. Open every dropdown, the city panel, every featured-offer tab, every “Show more” group, and the mobile menu. Confirm carousel arrows enable and disable correctly at strip ends, the scroll-to-top button appears only after scrolling, and no horizontal page scrolling occurs. Hover tiles, offer cards, logo cards, buttons, and directory links and confirm the motion matches §8A without extra lift, scale, or delay. Tab through the page with a keyboard, confirm visible focus and Escape behaviour, and test with reduced motion enabled. Search the finished copy for any real brand name, real domain, or non-fictional provider, and remove it. Confirm every logo and icon is a labelled placeholder and every fictional destination ends in `.example` or points to an in-page anchor.
