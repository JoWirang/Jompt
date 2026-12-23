---
title: Northgate Motor Parts — Trade Aftermarket Supplier
sourceUrl: https://eltaeurope.com/
siteType: E-commerce
author: tole
tags: automotive, aftermarket, trade, catalogue, b2b
---

# Northgate Motor Parts — Trade Aftermarket Supplier

## Role

You are a senior front-end developer building a single, polished marketing and catalogue homepage for a fictional automotive aftermarket supplier that sells vehicle parts to motor factors and trade distributors. The audience is professional buyers: parts managers, factor branch staff, and independent garage owners who need to find a product range quickly, trust the supplier's technical depth, and reach a catalogue or a human without hunting. The tone is confident, plain-spoken, and trade-literate — never consumer-retail, never playful for its own sake. Every brand, product line, person, place, figure, and line of copy in this specification is fictional and must stay fictional in the build.

## Goal

Recreate the structure, rhythm, and measured visual character of a long, content-dense trade homepage: a deep-teal header with a large multi-level product navigation, a bold full-width hero, a row of owned-brand tiles, an editorial introduction, a grid of key product groups, a support-services band, latest news, a two-step newsletter signup, a contact call to action, and a dense multi-column footer. The page should feel engineered rather than decorative: strong colour blocks, uppercase monospace labels, generous white space between dense sections, and small, fast hover transitions everywhere instead of scroll theatrics. A visitor should be able to scan the whole offer — brands, ranges, services, news — in one continuous scroll, and every card should read as a doorway into a deeper catalogue that does not need to exist for this build.

## Rules

- Build one homepage only. Links that would leave the homepage point to in-page anchors or to clearly fictional `.example` destinations; never link to a real company, catalogue, or social profile.
- All copy, brand names, product names, prices, statistics, and testimonials are invented for this build. Do not reuse any real supplier, brand, or product wording.
- Media is represented by labelled placeholder boxes that state what the image would show (for example, "Placeholder: warehouse aisle with racked parts bins"). Do not hotlink stock photography and do not generate photorealistic product shots.
- No cookie banner, consent dialog, chat widget, pop-up, or newsletter modal is replicated anywhere in the build, even as decoration.
- Colour is restricted to the measured palette in §1. Do not introduce additional hues for charts, badges, or states; derive tints only by using the listed colours at reduced opacity over white or over the deep teal.
- Type is described by character only. Use a clean humanist sans for body and headings and a monospace for labels, buttons, and eyebrows. Do not load a proprietary or named commercial typeface.
- Motion is limited to the measured transitions in §8A. No scroll-triggered reveals, parallax, marquees, counters, or carousels may be invented; anything not listed there stays still.
- Interactive elements must be real buttons or links with visible focus states, and the navigation must be operable by keyboard. Hover states are enhancements, never the only way to reach content.
- Respect `prefers-reduced-motion` by removing the transitions listed in §8A, matching the measured behaviour of the reference design.
- Email addresses, where shown, use the `.example` suffix only, for example `trade@northgate-parts.example`.

## Replica Specification

The page is a single long scroll, roughly eight to nine desktop viewport heights, alternating white, very pale mint-grey, and deep-teal bands so each major section is legible as its own chapter. Content sits in a centred container with comfortable side gutters; cards use small radii (mostly 4–8px), hairline borders in the deep teal at very low opacity, and almost no shadow at rest. Buttons are compact, uppercase, monospace, and pill-adjacent only in the sense of a 6px radius — this is a trade catalogue, not a consumer app, so nothing is oversized or bubbly. Eyebrow labels above headings are small uppercase monospace with letter-spacing. Arrows appear constantly as a motif: circular yellow arrow chips on cards, small arrow glyphs after text links, and chevrons in the navigation. The overall impression is a well-run parts warehouse translated into a website: ordered, labelled, and quietly confident.

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as listed:

- Deep teal `#003e51` — primary brand colour: header, hero band, headings, buttons, footer groundwork.
- Near-black teal `#001a22` — darkest ground: footer, hero image overlay, body text on light bands where maximum contrast is needed.
- Signal yellow `#f8d530` — primary accent: arrow chips, active states, small highlights, button hover fills.
- Warm amber `#f7a71e` — secondary accent, used sparingly for range badges and secondary highlights so yellow stays dominant.
- Pale mint `#cee2d9` — soft section tint and card hover wash.
- Mist grey-green `#e8efec` — alternating section background and input fills.
- White `#ffffff` — page ground, card ground, and text on teal.

No other hex values are permitted. Borders and shadows are the deep teal or near-black teal at low opacity; disabled and placeholder states are the mist tone with teal text at reduced opacity.

Typography by character: headings and body use a sturdy humanist sans with open apertures and a slightly condensed feel at display sizes, set tight with line-height near 1.05–1.15 for headlines and 1.5–1.6 for body copy. Labels, buttons, eyebrows, navigation items, and card kickers use a monospace face, uppercase, 12–13px, with modest letter-spacing — this monospace labelling is the site's most recognisable typographic trait and must be consistent. Measured size steps to work from: display headline around 60–88px on desktop, section headings around 32–44px, card titles around 20–24px, body 14–16px, small print and labels 12–13px. Weights are restrained: medium for labels and buttons, semibold to bold for headings, regular for body. Headlines are sentence case or full uppercase for the hero only; section headings are sentence case.

Corner radii measured across components: 4px and 6px for cards, buttons, and inputs; 8px and 12px for larger panels; fully round (50%) for arrow chips and carousel-style round buttons. Keep to that scale.

## Header and navigation

A deep-teal header bar, sticky in behaviour but visually simple: fictional wordmark on the left ("NORTHGATE" with a small yellow square or bolt-like mark, set in the sans, white), then a horizontal navigation in uppercase monospace: Products, Brands, Services, Company, Resources, News. At the right end sit two utility actions: a bordered "Catalogue" button with a small catalogue icon, and a solid yellow "Contact us" button with dark text. On desktop, Products opens a wide mega-menu panel listing product families in columns — Automotive Lighting, Braking, Electrical Components, Engine Management, Fuelling, Heating and Cooling, Ignition, Mirror Parts, Warning and Safety, Wiper Blades — each family expanding to a short list of fictional sub-ranges (for example, under Lighting: "All products, Headlamp Bulbs, HID Lamps, Upgrade Bulbs, Retail Packs, Point of Sale"). Brands opens a smaller panel with the five fictional owned brands. Services lists four support services with one-line descriptions. Company and Resources are simple dropdowns. Panels are white with teal text, hairline borders, and a small yellow underline or arrow on hover. The mega-menu is information architecture only: every entry is a dead-end anchor link, and no real catalogue, search, account, or basket exists behind it. On mobile the header collapses to wordmark, catalogue icon, and a hamburger toggle; opening it reveals a full-height teal panel with the same hierarchy as an accordion, where each family expands in place with a "Back" affordance at the top of the sub-list. The mobile panel's appearance is animated as specified in §8A.

## Hero

A full-width deep-teal hero band, roughly one viewport tall on desktop, with a large photographic placeholder occupying the right half or the full background under a teal-to-near-black gradient: "Placeholder: front three-quarter of a car at night, headlamps lit, teal grade". Over it, left-aligned: a small monospace eyebrow such as "TRADE AFTERMARKET SUPPLY", then a very large uppercase headline in white, two or three stacked lines, for example "LEAD THE / AFTERMARKET" with the final word or an underline picked out in signal yellow. Beneath, one sentence of supporting copy in white at reduced opacity: "Trusted replacement vehicle parts for factors and distributors who stock, sell, and fit with confidence." Then two actions: a solid yellow button "View catalogue" and an outlined white button "Be the competition" style secondary link with an arrow glyph. A thin strip at the hero's foot may carry three short trust points in monospace (for example "40,000+ listed references", "Same-day factor delivery", "Technical helpline, six days a week") separated by hairlines — all figures fictional. The hero has no carousel, no video, and no entrance animation; it is simply present on load.

## Owned brands

Immediately below the hero, a white section headed "Our brands" with a short intro line. Five brand tiles in a row on desktop (wrapping to two columns, then one, on smaller screens), each tile a white card with a hairline border containing: a placeholder box for the brand logo ("Placeholder: logo lockup"), the fictional brand name, a one-line descriptor, and a circular yellow arrow chip in a corner. Invent five plausible fictional marques with distinct territories, for example: "Halden Lighting — bulbs and lamps", "VektorPro — engine management", "Caldera — heating and cooling", "Heritage Classic — classic-car electrics", and "Mirra — mirror parts". Tiles are links. On hover the tile's arrow chip fills and shifts, and the logo placeholder scales very slightly, per §8A. No real brand names, logos, or heritage claims may appear.

## Introduction — backing the trade

A two-column editorial section on white or mist background. Left: eyebrow "WHO WE ARE", heading "Backing the independent trade", and three short paragraphs of fictional copy explaining that the company supplies motor factors and trade distributors, owns its brands outright, and backs them with data, technical support, and stocking advice; close with a text link "Discover how we help you grow" with an arrow. Right: a tall placeholder image ("Placeholder: distribution warehouse, racked aisles, forklift in distance") with a smaller overlapping placeholder card or a yellow stat chip (for example "Since 1998 — fictional founding year") anchored to its lower corner. Keep the copy generic and invented; do not borrow phrasing, dates, licence arrangements, or market claims from any real supplier.

## Key product groups

The largest section: heading "Our key product groups", a short intro, then a grid of eight product-group cards (four across on desktop, two on tablet, one on mobile). Each card contains a placeholder image area at the top ("Placeholder: range photograph"), a monospace kicker naming the brand territory, a card title, two or three lines of fictional descriptive copy, and an "Explore …" text link with an arrow. Fictional groups to include: Automotive Bulbs, Engine Management, Heating and Cooling, Spark and Glow Plugs, Electrical Components, Engine Cooling, Wiper Blades, Ignition Components, Mirror Parts, and Braking Accessories — pick eight for the grid and let the navigation carry the full list. Cards are white with hairline borders and a barely-there shadow; on hover the card lifts slightly with a stronger shadow and the image placeholder scales, exactly as timed in §8A. Alternate the kicker accent between signal yellow and warm amber sparingly, always with dark text for contrast. No prices, part numbers, vehicle fitment data, or stock indicators appear on these cards; they are range doorways, not a shop grid.

## Support services

A deep-teal band headed "Support that helps independents win", introducing four fictional services in a row of panels or list rows: "TechDesk — application data and a technical helpline for factors and garages", "StockPlan — tailored stock-pack recommendations built around your budget", "BrandStudio — promotions, point of sale, and own-brand development", and "PartsDesk — sourcing hard-to-find and obsolete references". Each panel has a small icon placeholder, a title, two lines of copy, and a "Learn more" link. On teal, text is white, kickers and arrows are signal yellow, and panels are separated by hairlines in white at low opacity or by slightly lighter teal fills derived from the palette at opacity. Hovering a row shifts its padding and background subtly, per §8A. Keep every claim generic and invented.

## Latest news

A white section with heading "Latest news" and a "See all news" link aligned to the right of the heading row. Three news cards: placeholder image, monospace date-and-category line (fictional dates), a headline, and a circular arrow chip. Invent three trade-flavoured headlines, for example a seasonal promotion, a regulation explainer, and a winter-readiness campaign. Card titles change colour on hover and images scale slightly, per §8A. Articles themselves do not exist; cards link to anchors.

## Newsletter signup

A pale mint or mist band with heading "Stay informed. Set the pace." and one line explaining that product news, technical bulletins, and range updates go to subscribers' inboxes. The form is explicitly two-step in presentation: step one is an email field with a "Continue to signup" button and a note that joining completes only after business details are submitted; step two (shown as a static, non-functional panel or revealed on submit in the build's front-end logic only) asks for business name, business type, and town. Nothing is actually submitted anywhere; on submit, show an inline fictional confirmation message. Inputs are white with 6px radius, hairline teal borders, and a focus state that deepens the border and adds a soft teal shadow ring, timed in §8A. Include a fictional privacy line linking to an anchor, and a contact email in `.example` form for questions.

## Contact call to action

A compact band, teal or yellow, with heading "Want to learn more?" and "Get in touch" as the dominant line, plus a single button "Contact us" and, optionally, a fictional phone-style placeholder written as words rather than a real number, for example "Call the trade desk — number shown as placeholder". Keep it short: this is a signpost, not a contact page. No map, no address block with a real place, and no working form here.

## Footer

A near-black teal footer with the wordmark, a one-line descriptor, and four link columns: Products (the ten families), Services (the four support services), Brands (the five fictional marques), and Company/Resources (About, Partners, Quality, Careers, Returns portal, Downloads, News, Technical bulletins). Below, a legal row with fictional copyright line, "Terms and conditions", "Privacy notice", and similar anchor links. Footer links are small, white at reduced opacity, brightening on hover with the colour transition in §8A. No social icons linking anywhere real; if social placeholders are shown, they are labelled placeholder boxes. No consent-management link or banner is reproduced.

## §8A Motion Table

Motion evidence was reconciled in this priority: rendered capture first, then measured stylesheet values, then script literals. No live browser observation was available for this specification, so anything not captured or measured is recorded as not recorded rather than estimated. The dominant measured pattern is a 300ms `ease` transition applied broadly to interactive elements; finer component timings below come from the stylesheet and agree with the rendered events. Interrupted transitions in the capture produced fractional durations; those are artefacts of hover interruption, not separate specifications — the nominal values below are the ones to build.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover / focus | Buttons (background, border, text colour, transform, shadow) | Colour and shadow shift | 220ms | ease |
| Hover / focus | Text links and their arrow glyphs | Colour, stroke, and arrow transform | 220ms | ease |
| Hover | Box-link tiles (background, transform, shadow) and their text/arrows | Fill, lift, arrow stroke shift | 220–300ms | ease |
| Hover | Product-group cards | Transform lift, shadow deepen, border colour | 250ms | ease |
| Hover | News/post card images | Image scale | 450ms | ease |
| Hover | Brand tile logo placeholders | Logo scale | 400ms | ease |
| Hover | Brand tile arrow chips | Background fill and transform | 220–300ms | ease |
| Hover | Product/news card titles | Text colour change | 300ms | ease |
| Hover | Download, job, and related-post rows | Background fill and horizontal padding shift | 200ms | ease |
| Hover / focus | Header navigation items, submenu items, footer links | Background and text colour | 200ms | ease |
| Hover | Category navigation underline | Underline transform | 200ms | ease |
| Hover | Round carousel-style arrow buttons | Background and transform | 200ms | ease |
| Focus | Text inputs, selects, textareas | Border colour, shadow ring, background | 200ms | ease |
| Tap / click | Mobile header toggle and navigation panel | Panel visibility, opacity, header background | 300ms | ease |
| Load / scroll into view | Lazy-loaded images | Opacity fade-in once loaded | 400ms | ease |
| General | Broad interactive elements (catch-all rule) | All-property transition | 300ms | ease |

Not recorded: hero entrance animation, scroll-triggered reveals, carousel autoplay timing, mega-menu open/close timing beyond the link colour transitions above, and any looping or ambient animation. None of these may be invented in the build. A loading spinner animation exists in the underlying platform styles but is a loader artefact and is not part of this design; do not reproduce it. Under `prefers-reduced-motion: reduce`, the button, link, card, image, row, navigation, and input transitions above are removed entirely.

## Responsive

Measured breakpoints cluster at 991px, 767px, and 576px, with smaller adjustments near 480px and 375px and container steps near 1170px, 1280px, and 1400px. Build mobile-first around those points. Above 991px: full horizontal navigation with mega-menu, five brand tiles across, four product cards across, four service panels across, three news cards across. Between 768px and 991px: navigation may compress or switch to the toggle earlier if labels crowd; brand tiles wrap to three then two across; product cards two across; services two across; news cards two across with the third wrapping. At and below 767px: hamburger navigation with accordion sub-lists, hero headline steps down toward the 40–48px range, introduction stacks with image below copy, product and news cards go single-column or stay two-up only where titles remain legible, services stack, newsletter form fields go full width, and footer columns collapse to two, then one. At and below 576px: single-column cards throughout, full-width buttons in the hero and signup, and reduced section padding. Both desktop (1440×900) and mobile (390×844) renderings were captured for this specification, so the stacked mobile layout, toggle behaviour, and long single-column scroll are verified in outline; exact per-component spacing at intermediate widths is not verified live and should follow the breakpoint logic above rather than invented pixel values.

## What does not exist

No real catalogue, search, vehicle-lookup, account login, basket, checkout, pricing, or stock system. No real brands, logos, part numbers, fitment data, or product photography. No cookie or consent banner, chat widget, pop-up, or exit modal. No working newsletter submission, contact form delivery, or email sending. No news article pages, service detail pages, or brand landing pages — the homepage is the entire build, and every link is an anchor or a fictional `.example` destination. No carousel, video, parallax, scroll-triggered reveal, animated counter, or ambient loop. No map and no real address, phone number, or social profile.

## Build

Build a single self-contained page with semantic landmarks: header with nav, main with one section per chapter above, and footer. Use CSS custom properties for the seven palette colours and the radius scale so the palette constraint is mechanically enforced. Implement the mega-menu and mobile accordion with buttons, `aria-expanded`, and focus management; panels must open on click and keyboard activation, not hover alone. Cards are single links with a clear accessible name. Placeholder media are `div` elements with a dashed hairline border, mist background, centred monospace label describing the intended image, and an aspect ratio matching their slot (wide for hero and news, squarer for product cards, logo-shaped for brand tiles). The newsletter two-step presentation is front-end only: validate the email shape, reveal step two, and show a fictional confirmation without any network request. Keep JavaScript minimal: navigation toggles, accordion behaviour, and the signup step logic. Everything else is CSS, including all hover motion from §8A and the reduced-motion override.

## Verify

Check the finished page against this list before calling it done. Palette: search the stylesheet and confirm only the seven listed hex values appear. Type: monospace uppercase labels on every button, eyebrow, and nav item; sans elsewhere; no named commercial font loaded. Structure: header, hero, brands, introduction, product groups, services, news, signup, contact band, and footer all present in order, each reachable by scrolling, with no extra sections invented. Motion: hover a button, a text link, a product card, a news card, a brand tile, and a service row, and confirm each transition matches its §8A duration and `ease` timing; confirm nothing animates on scroll and nothing loops; enable reduced-motion and confirm transitions disappear. Responsive: at 1440px, 991px, 767px, 576px, and 390px widths confirm the column counts, navigation mode, and hero sizing follow the Responsive section with no horizontal scrolling or overlapping text. Content: every brand, product, figure, date, and email is fictional, emails end in `.example`, and no real company or product name appears anywhere. Absence: no consent banner, chat widget, pop-up, carousel, or working form submission exists in the build. Accessibility: full keyboard traversal with visible focus, accordion and menu operable without a pointer, and colour contrast of yellow-on-teal and white-on-teal text checked at label sizes.
