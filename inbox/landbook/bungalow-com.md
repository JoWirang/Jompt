---
title: Willow Row Living
sourceUrl: https://bungalow.com/
siteType: Real Estate & Architecture
author: tole
tags: rentals, shared homes, property cards, flexible leases, sunrise gradient
---

# Willow Row Living

## Role

You are a front-end builder recreating, as a single self-contained page, the public homepage of a fictional room-and-home rental platform called Willow Row Living. The page helps a visitor choose between a room in a shared home and an entire home, browse featured listings with prices, understand flexible lease lengths, and start a search. Build the visible homepage only: navigation, hero with search selectors, featured-property carousel, home-type chooser, three benefit trios, partner-perk cards, a resident-voices panel, a closing call to action, and a dark footer. Every brand, person, place, listing, price, partner, and sentence in this specification is invented for the recreation; do not substitute real-world names, real listings, or real contact details. Media are labelled placeholder boxes, never hotlinked photographs or logos.

## Goal

A visitor should grasp the offer within one screen: characterful homes and rooms, in good locations, at several price points, with a lease that can start and end on flexible dates. The primary action, repeated at natural intervals down the page, is "Start Your Search". Secondary actions let the visitor pick a city, pick a home type, view shared homes, view entire homes, log in, or read about renting, owning, investing, and frequently asked questions. The tone is warm, plain-spoken, and practical rather than luxurious: short benefit headlines, concrete details such as tour options, lease lengths in months, furnished shared spaces, app-based rent splitting, and round-the-clock maintenance support. The visual signature is a warm cream ground, near-black serif display headlines, clean sans-serif body copy, white rounded cards with pale borders, and a sunrise pink-to-orange gradient reserved for emphasis words, primary buttons, and small markers.

## Rules

- Fictionalise everything: the brand is Willow Row Living; neighbourhoods, cities, listings, prices, partners, residents, addresses, and licence-style footer lines are invented examples. Use only example links such as https://willowrow.example/search and example email addresses such as hello@willowrow.example where a link or address is needed at all.
- Use only the measured palette in section 1. Do not introduce additional hex colours; derive tints only by opacity of those colours over the cream or white ground.
- Use type by character, not by proprietary name: an elegant, heavy serif for display headlines and a clean neo-grotesque sans-serif for interface and body text.
- Every photograph, illustration, map, logo strip, and portrait is a labelled placeholder box stating what would sit there, for example "[Placeholder: sunlit shared-home living room]". Keep the aspect ratios and corner radii specified so the layout reads correctly without real media.
- Do not replicate any consent or privacy banner, modal, or settings control, even as decoration.
- Motion must follow the measured table in section 8A. Where a timing is marked "not recorded", use a plain instant state change or the nearest measured pattern and do not invent a duration or easing curve.
- Prices on cards show a muted earlier price beside the current monthly price where specified, plus beds, baths, rooms available, and an "Instant" badge on some cards. Keep those data points fictional and internally consistent.
- The page must work with a keyboard: selectors, carousel arrows, cards that act as links, and footer links are focusable, visibly focused, and operable without a pointer. Respect reduced-motion preferences by disabling looping accents and making fades instant.
- No account creation, payment, real search results, map tiles, chat widget, analytics, or external embeds. Search controls are presentational selectors with a small invented option list, plus the city-picker panel described in section 3.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours and no others:

- Warm cream ground: #F6F2ED — page background, hero ground, and the browser theme tint; sections alternate cream and white so cards lift gently rather than with heavy shadows.
- Card white: #FFFFFF — property cards, home-type cards, selector fields, carousel arrow discs, partner cards, and text on the dark footer.
- Near-black ink: #0F0D0D — headlines, body text at full strength, footer ground, map price markers in their hover state, and the wordmark.
- Pale warm border: #E6E3E3 — card outlines, dividers, selector borders, and the resting border that appears on home-type cards on hover.
- Sunrise magenta-pink: #EE0979 — the start of the signature gradient, used on emphasis words in headlines, primary buttons, and round location markers.
- Sunrise orange: #FF6A00 — the end of the signature gradient, always paired with the magenta-pink in a diagonal or left-to-right blend, never as a flat page background.
- Skeleton grey: #F3F3F3 — loading shimmer blocks behind property imagery and placeholder fills while a card image would be arriving.

The gradient is the brand accent. Emphasis words inside otherwise near-black serif headlines carry the pink-to-orange blend as clipped text. Primary buttons carry the same blend as their fill with white label text and a fully rounded pill shape. Secondary buttons are white or transparent with a pale border and near-black label. Muted text is near-black at reduced opacity over cream or white; do not add a separate grey hex for it. Success, warning, and error colours are not part of this homepage palette and must not be introduced.

Type by character:

- Display serif: an elegant serif with sturdy, high-contrast strokes and a heavy weight for headlines. Hero headline 72px on a 90px line height at desktop, dropping to 56px on a 62px line height on small screens. Section headlines 48px on 62px, dropping to 36px on 48px. Sub-headlines 32px on 40px, dropping to 30px on 36px. Weight is extra-bold to black; letter spacing stays natural, with no uppercase transformation on headlines.
- Interface sans: a clean neo-grotesque sans-serif with even stroke weight and open apertures for navigation, body copy, card data, buttons, and footer text. Body and card text sit around 15–16px; card titles and benefit headings around 19–21px; small metadata, badges, and footer compliance text around 12–14px; map price labels 13px bold. Buttons use a semibold weight at about 15px.
- The hero supporting sentence is sans-serif, larger than body text, in muted ink, set in two or three short lines under the serif headline.
- Numbers on property cards — prices, beds, baths — are sans-serif, with the current price bold and the earlier price muted.

Layout constants: content container maximum width about 1360px with 32px side padding on wide screens and 20px on small screens; page top padding about 24px; home-type cards have 16px corner radius and 24px padding; property cards and their images have 8px corner radius; loading property blocks use a larger 24px radius; carousel arrows and location markers are full circles; the featured carousel sits inside 40px side gutters on desktop with soft white fade masks at both edges.

## §2 Top navigation

A slim, light navigation bar sits on the cream ground at the very top, without a heavy border or shadow. On the left is the wordmark: a simple house-roof symbol placeholder followed by "Willow Row" in near-black, set as one lockup about 28px tall. The centre-left links, in sans-serif semibold, are "About", "Renters" with a small dropdown chevron, "Homeowners", "Investors", and "FAQ". The "Renters" dropdown, when opened, lists "Rooms" and "Entire Homes". On the right are "Account" and a "Login" link, plus a compact pill button labelled "Find your home" in the sunrise gradient. A secondary arrangement exposes "See Available Cities" as a plain button, which opens the city-picker panel in section 3.

On narrow screens the centre links collapse behind a menu button; the wordmark, login, and menu control remain visible, and the "Find your home" action moves into the hero and into the floating bottom call to action described in section 3. Keep the bar sticky only if it does not cover the hero headline; stickiness is not recorded, so a static bar that scrolls away is acceptable. Dropdown timing beyond the short measured fade in section 8A is not recorded.

## §3 Hero: headline, selectors, and featured homes

The hero is a two-column grid on desktop with a 32px column gap: headline and search controls in the left column, featured property carousel in the right column. Below the wide breakpoint the grid stacks into one column, headline first, properties second.

Left column, top to bottom:

- A serif headline in three short lines, for example "Endlessly / characterful / rentals", with one word — "characterful" — carrying the sunrise gradient. The line breaks are deliberate and should hold at desktop width.
- A muted sans-serif supporting sentence: "One-of-a-kind homes and rooms for rent, in the neighbourhoods people actually want, at every price point."
- A search row: a city selector labelled "Where are you moving?" with invented options such as Larkspur, Millbrook, and Northgate; a home-type selector labelled "What type of home?" with options "A room in a shared home" and "An entire home"; and a gradient pill button "Find a Home". Selector fields are white, pill or softly rounded, about 48px tall, with a pale border and a chevron at the right edge. The city selector is at least 150px and at most 200px wide in its compact form.
- A plain text button under the row: "Start Your Search", for visitors who would rather browse than filter.

City-picker panel: choosing a city can open a full-screen panel listing invented cities as full-width option rows with generous padding and rounded corners. The panel itself fades in over 250ms linear while its sheet slides up over 500ms linear, and its options list settles with a 600ms linear fade-and-drop; hovering or focusing an option row shifts its background colour over 150ms ease. These timings were observed in rendered capture and are listed in section 8A. The panel has a clear close control, traps focus while open, and returns focus to the selector on close. It contains no consent or settings controls of any kind.

Right column: the featured-property carousel described in section 4, aligned so its first card top sits near the headline baseline. Behind the carousel the ground stays cream; there is no full-bleed hero photograph.

Mobile behaviour: the market selector row hides at the mid breakpoint, a full-width "Start Your Search" button appears under the headline, and a floating gradient call-to-action bar, 85 percent of the viewport width and centred 16px above the bottom edge, slides up once the visitor has scrolled past the hero. Its slide uses the measured 700ms transform in section 8A, travelling from 120px below its resting place to rest. The scroll threshold that triggers it is not recorded; choose a threshold just past the hero and keep it consistent.

Entrance motion in the hero is a staggered fade, confirmed in rendered capture on mobile: the hero block and headline fade in over 500ms ease, the supporting sentence fades over 500ms ease after a 200ms delay, the selector row fades and settles over 750ms, and the carousel container fades over 1500ms ease. Card photographs fade in over 500ms ease each as they become ready. Do not add bounce, scale, or slide to these fades beyond the selector row's gentle settle.

## §4 Featured property carousel and cards

The carousel shows a horizontal row of property cards with the active card at full opacity and neighbouring cards dimmed to half opacity. Circular white arrow buttons, 40px across with a soft shadow and a 15px chevron glyph, sit at the left and right edges, vertically centred on the card row. On desktop, 40px white fade masks soften both edges of the track so cards appear to dissolve into the page. The track can be dragged or swiped; moving to a new card translates the track over 300ms ease while slides crossfade opacity over 500ms ease, as observed in rendered capture.

Each property card is white, 8px radius, about 308px wide, with this anatomy top to bottom:

- A photograph placeholder, roughly 200px tall, 8px radius, labelled with the room it represents, for example "[Placeholder: bright corner bedroom with bay window]". Some cards carry a small "Instant" badge over the image corner, white pill, near-black bold text, signalling the home can be booked without a tour.
- A price row: an earlier monthly price in muted text beside the current price in bold, for example "$940" muted and "$815+ /mo" bold. The plus sign indicates prices vary by room.
- A neighbourhood name in bold sans, for example "Larkspur Heights", then a one-line listing title in regular weight, for example "Sunny top-floor flat by the elm-lined tram stop".
- An optional promotion line with a small money-bag glyph, for example "Up to one month free!" or "Up to half a month free!", in gradient or bold ink.
- A details row: "4 Beds • 1.0 Baths", then an availability line: "2 rooms available", "1 room available", or "At least one room available".

Provide ten fictional cards so the carousel has the same depth as the reference. Invented examples, in order: Larkspur Heights, $940 to $815+ per month, 4 beds, 1.0 baths, 2 rooms, promotion; Northgate Quay, $1,080 to $1,020 per month, 4 beds, 2.0 baths, 1 room, Instant; Millbrook Junction, $1,210 to $1,055 per month, 6 beds, 2.0 baths, 1 room, Instant; Old Foundry District, $590 to $525+ per month, 5 beds, 3.0 baths, at least one room; Willow Creek, $810 to $670 per month, 4 beds, 3.0 baths, 1 room, promotion; Capitol Gardens, $825+ per month with no earlier price, 5 beds, 4.5 baths, 2 rooms, promotion, Instant; Brightwater Terrace, $1,120 to $945 per month, 6 beds, 4.5 baths, 1 room; Kingfisher Row, $680 to $600 per month, 6 beds, 3.5 baths, 1 room; Bloomfield Hill, $980 to $855 per month, 5 beds, 2.5 baths, 1 room; Juniper Court, $835 to $755 per month, 4 beds, 4.0 baths, 1 room. Each title should name one concrete feature — a garden, a corner lot, a patio, a view, a station — in a single line.

The final carousel item is a "find more homes" card: white, 8px radius, pale border, about 351px tall, with a 200px placeholder image area, a short line such as "More homes in your city", and a gradient button "Find a home". Hovering any card deepens its shadow over 250ms ease; the card itself does not lift, scale, or tilt. Inactive slides sit at half opacity and return to full opacity over 500ms ease when they become active.

Below the carousel, a centred stat line in bold sans reads "18 Markets | 1,000+ Properties" with a gradient "Find a home" button beneath it. The numbers are fictional and should match the footer closing claim of homes in eighteen-plus cities.

## §5 Home-type chooser: shared or entire

A centred section headline in serif, with gradient emphasis on the alternatives: "Whether you're moving / with others / or flying solo / we've got you covered". Under it, two large white cards side by side on desktop, stacked on mobile. Each card has 16px radius, 24px padding, a transparent resting border, and centred text on wide screens. On small screens each card becomes a horizontal row: illustration placeholder at the left, text at the right, with the pale border and soft shadow permanently visible.

- Shared Home card: illustration placeholder about 180px tall on desktop, 110px tall and at most 100px wide on mobile, labelled "[Placeholder: housemates cooking together]". Title "Shared Home" at 24px, 18px on mobile. Body: "Moving solo? We take the hassle out of finding a room for rent and match you with housemates to create a community." Gradient pill button "View Shared Homes".
- Entire Home card: illustration placeholder labelled "[Placeholder: friends carrying boxes into a house]". Title "Entire Home". Body: "Have a crew you're moving with already, or want a place all to yourself? Either way, we've got you covered." Gradient pill button "View Entire Homes".

Hovering a card fades in the pale border and a soft shadow over 250ms ease for both properties. The whole card is clickable and behaves as one link; the button inside is the visible affordance, not a separate nested link.

## §6 Flexible living trio

Section headline in serif: "Renting meant to fit your lifestyle", followed by a second line "We call it flexible living" with "flexible living" in the sunrise gradient. Below, three columns on desktop, stacked on mobile, each with an illustration placeholder about 360px tall, 300px on mobile, a heading, and a short paragraph.

- "Sign a lease and move in faster than you thought possible" — "We offer agent-led, self-guided, and virtual tour options to fit every schedule. Book a tour and sign a lease in as little as 24 hours." Placeholder: "[Placeholder: resident signing on a tablet by a front door]".
- "Flexible lease lengths and moving dates" — "Our rooms and homes are here to fit every lifestyle. We offer convenient lease lengths from 4 months to 24 months. Plus, you can start or end your lease on the day of the month that works for you." Placeholder: "[Placeholder: calendar with a circled move-in day]".
- "Seamless rental experience" — "Our platform provides a streamlined, end-to-end rental experience, from managing maintenance requests to making monthly payments — it can all be done in one place." Placeholder: "[Placeholder: phone showing a rent payment confirmed]".

A centred gradient button "Start Your Search" closes the section. The section sits on white or cream with generous vertical padding; on mobile the outer margin collapses to zero and the cards lose their radius so the trio reads as one continuous column.

## §7 Support, shared-home benefits, and partner perks

Support trio. Serif headline: "Support where and when you need it". Three columns, each with a tall illustration placeholder and a heading plus paragraph:

- "Pay your rent, manage your lease, and get chat support all in the app." — "Take care of everything directly on our mobile app. And for shared homes, there's no more playing payment tag with housemates — everyone in the household pays their own share through the app." Placeholder: "[Placeholder: phone with rent-split notifications]".
- "24/7 maintenance phone support for the unexpected." — "Dishwasher suddenly not working? Don't worry. If something in the home isn't right, we're just a message or phone call away, no matter the time." Placeholder: "[Placeholder: resident on the phone in a kitchen]".
- "A responsive team of actual humans here to help when you need us" — "Rest easy knowing our experienced management team and maintenance technicians are always nearby." Placeholder: "[Placeholder: support specialist with a headset, smiling]".

Shared-home benefits trio. Serif headline: "Shared Home: the best way to live with roommates", with "best way" in gradient. Three columns again, same rhythm:

- "Hand-selected homes across major markets" — "Find a home that hits the sweet spot between great quality at an accessible price point and a prime location." Placeholder: "[Placeholder: map pins over a city grid]".
- "Meeting roommates made simpler" — "No more scouring listings boards and group chats. Our Meet and Greet feature makes it easy to find your next housemate. Plus, we prioritise resident safety and pre-screen every housemate, providing you with peace of mind." Placeholder: "[Placeholder: two future housemates shaking hands]".
- "Making moving that much easier" — "We pull out all the stops — common-area furniture and a smart TV, Wi-Fi, and utilities — all set up and ready to go when you move in." Placeholder: "[Placeholder: furnished living room with a checklist]".

A centred "Start Your Search" gradient button follows. Preserve the pattern: headline, three illustrated benefits, one repeated primary action. Do not merge the two trios into six columns; the repetition is the page's rhythm.

Partner perks. Serif headline "Empowering our Residents" with a muted sub-line "Amazing offers from our partners available today." Two white cards side by side, each with a partner logo placeholder about 46px tall, a paragraph, and no button:

- Credit-building partner: logo placeholder "[Placeholder: partner logo, credit reporting]". Text: "We partner with a rent-reporting service to help our residents report on-time rent payments directly to credit bureaus. This can establish and grow credit scores through existing rent payments."
- Deposit-alternative partner: logo placeholder "[Placeholder: partner logo, deposit alternative]". Bold lead-in "No cosigner? No problem!" then "Our partnership with a guarantor service offers an alternative to a cash security deposit and cosigner. If you're short on funds, we've got you covered."

## §8 Resident voices, press strip, and closing call to action

Resident voices. Serif headline across three lines: "What / our residents / have to say", with "residents" in gradient, and a muted line "See what housemates have to say about living in a Willow Row home." The body of this section is one wide placeholder panel, about 680px tall on desktop, labelled "[Placeholder: collage of resident portraits and short quotes with star ratings]". If the builder prefers real structure over one panel, use three quote cards with invented names such as "Priya, Larkspur Heights", "Marcus, Millbrook Junction", and "Elena, Willow Creek", each with a five-star row rendered as glyphs and two sentences about housemates, flexible dates, or maintenance. Do not use real testimonials or real resident names.

Press strip. A "featured in" band: on desktop a single wide placeholder strip about 150px tall labelled "[Placeholder: row of press logos]", on mobile a taller stacked version about 250px. Only one version shows at a time, switching at the small breakpoint. The strip sits with large top margin, about 96px on desktop and 48px on mobile, so it reads as a quiet credibility pause before the close.

Closing call to action. A full-width band with a background placeholder image of a city skyline at dusk, at least 500px tall on desktop and 400px on mobile, with a centred white card at most 800px wide and 300px tall, 360px on mobile. Inside: serif headline "Ready to find your next home?" with "next home" in gradient, a line "We have homes in 18+ cities across the country to choose from!", and a gradient pill button "Start Your Search". The card has soft radius and shadow; the background image does not parallax — any scroll-linked background movement is not recorded.

## §8A Motion Table

Measured rows only, reconciling the homepage's own styles and inline styles with rendered capture evidence, which takes precedence where both exist. Anything not listed here is not recorded and must not be given an invented timing.

| Element and trigger | Property | Duration | Easing | Notes |
| --- | --- | --- | --- | --- |
| Main page shell on load | opacity | 100ms | ease | Brief fade as the page mounts |
| Hero block and headline on load | opacity 0 to 1 | 500ms | ease | No slide or scale |
| Hero supporting sentence on load | opacity 0 to 1 | 500ms, after 200ms delay | ease | Second step of the hero stagger |
| Hero selector row on load | opacity and transform settle | 750ms | not recorded | Transform ends at its natural position |
| Featured carousel container on load | opacity 0 to 1 | 1500ms | ease | Slowest fade on the page; sets the hero tempo |
| Property card photograph when ready | opacity 0 to 1 | 500ms | ease | Per-image fade over the skeleton grey |
| Carousel track moving to a new card | transform translation | 300ms | ease | Arrow, drag release, or swipe |
| Carousel slide becoming active or inactive | opacity between 0.5 and 1 | 500ms | ease | Neighbours rest at half opacity |
| Property card and find-more card on hover | box-shadow deepening | 250ms | ease | No lift, scale, or tilt |
| Home-type card on hover | box-shadow and border colour | 250ms | ease | Border fades from transparent to pale |
| City-picker panel opening | opacity | 250ms | linear | Full-screen panel fade |
| City-picker sheet opening | transform slide up | 500ms | linear | Sheet rises into place |
| City-picker options list opening | opacity and downward settle | 600ms | linear | List fades as it drops into place |
| City option row on hover or focus | background colour | 150ms | ease | Full-width rows highlight |
| Map price marker on hover | colour and background swap | 200ms | ease | Marker inverts to near-black with white text; pointer triangle follows at 200ms ease |
| Mobile floating call to action on scroll past hero | transform translateY 120px to 0 | 700ms | not recorded | Bar is 85 percent width, 16px above the bottom edge |
| Fade enter and leave for swapped panels | opacity | 100ms | ease | Short crossfade for dropdown or panel swaps |
| Buttons and form controls on hover, focus, active | colour, background, border, shadow | 150ms | ease-in-out | Standard control feedback across the page |
| Gentle bobbing accent, where used | transform translateY −15px to 15px and back | 2000ms | ease | Infinite loop; disable under reduced motion |
| Soft pulse accent, where used | opacity 0.2 to 1 to 0.2 | 1500ms | ease | Infinite loop; disable under reduced motion |
| Property block loading shimmer | background position sweep | 3000ms | linear | Infinite while loading only; not a content animation |

Not recorded, and therefore built as instant state changes or with the nearest measured pattern above: carousel auto-advance interval, dropdown timing beyond the 100ms fade, navigation stickiness and any shadow change on scroll, scroll-reveal timing for sections below the hero, map pan and zoom timing, city-picker closing timing, and the exact scroll threshold for the floating call to action. Scrolling itself is native; no scroll-jacking, pinned sequence, or parallax is specified. Desktop rendered capture recorded no animation starts, while mobile capture confirmed the hero fades, carousel movement, and city-picker timings above; build the same motion at both widths rather than treating desktop as motionless.

## §9 Footer

The footer ground is near-black with white text, left-aligned on desktop and centred on small screens. Top area: the house symbol placeholder in white at the left, the invented address "1200 Willow Row, Suite 700, Larkspur" beneath it, and link columns in bold white sans:

- Company: "Sell your property management company", "Homeowners", "Community", "Reviews".
- About: "About", "Investors", "Articles", "Press", "Refer", "Careers", "API Docs".
- Legal and help: "Privacy Policy", "Terms of Use", "Regional Privacy", "Contact Us", "FAQ".
- A fourth column may repeat the primary actions: "Rooms", "Entire Homes", "Find your home", "Login".

All footer links point to example destinations such as https://willowrow.example/about. Below the columns, a centred compliance paragraph in small muted white text, invented for the recreation: a sentence stating that the fictional company's subsidiaries hold real-estate brokerage licences in multiple regions with a link labelled "here", followed by two invented notice lines and three invented licence lines with clearly fictional numbers. Keep the tone of small print without copying any real licence number, regulator name, or document title.

Bottom row: left, "© 2026 Willow Row Living, Inc. All rights reserved." with the year rendered dynamically if convenient; right, four social icon placeholders labelled for screen readers in generic form, or as simple glyphs with example links. Social icons are white line glyphs, evenly spaced, with the standard 150ms ease-in-out opacity feedback on hover.

## Responsive

Measured breakpoints: a small breakpoint at 599px, a mid breakpoint at 964–965px where the hero grid stacks and the floating call to action appears, and framework steps at 576px, 768px, 992px, and 1200px for container and column behaviour. Honour the two custom breakpoints exactly, because they carry the visible changes:

- At or below 964px: hero grid becomes one column, headline then properties; the market selector row hides; the mobile "Start Your Search" button and the floating bottom bar appear; the featured carousel loses its 40px side gutters and its edge fade masks, and its height is about 450px.
- At or below 599px: hero headline 56px on 62px; section headlines 36px on 48px; sub-headlines 30px on 36px; supporting text 19px on 28px; home-type cards become horizontal rows with 110px illustrations; benefit illustrations 300px tall; press strip switches to its tall mobile version; closing band 400px tall with a 360px card; container side padding 20px; benefit section outer margin collapses.
- Between 600px and 964px the page is a single column with desktop type sizes; this in-between state is inferred from the two measured breakpoints, and exact card widths there are not recorded.
- Desktop verification width is 1440px and mobile verification width is 390px. Behaviour beyond the 1360px container and below 360px is not recorded; keep the container centred and allow cards to shrink without horizontal scrolling.
- Touch targets for arrows, selectors, and buttons stay at least 40px; the carousel supports swipe as well as arrow and keyboard operation.

Honest limits: only the homepage was specified. Search results, listing detail pages, login, account, homeowner, investor, and FAQ pages are out of scope and their layouts are not recorded here. Exact muted-text opacity, exact gradient angle on buttons, and exact shadow values beyond the home-type hover shadow are not recorded; choose values consistent with the palette and keep them subtle.

## What does not exist

- No consent or privacy banner, modal, or settings control anywhere on the page.
- No real listings, real prices, real neighbourhoods, real partners, real press logos, real testimonials, or real licence numbers; every such detail above is invented.
- No live map with tiles, pins that open real properties, or geolocation prompt; the map idea appears only as a placeholder illustration and as price-marker styling in the motion table.
- No chat widget, support bubble, newsletter form, email capture, or app-store badges.
- No video, autoplay media, sound, or animated hero background; motion is limited to the fades, hovers, panel, loops, and floating bar in section 8A.
- No pricing table, mortgage calculator, tour-booking calendar, or application form on this homepage.
- No dark-mode toggle, language switcher, or currency switcher.
- No account dashboard, saved homes, or notification centre; "Account" and "Login" are plain links.

## Build

Build one self-contained page with semantic landmarks: header navigation, main with one section per numbered part above, and footer. Use the palette variables from section 1 as the only colour tokens, the serif for display headlines and the sans for everything else, and placeholder boxes with visible labels and correct aspect ratios for all media. Implement the carousel as a horizontally translating track with active-slide opacity, arrow buttons, drag and swipe support, and keyboard focus that scrolls the focused card into view. Implement selectors as native select elements styled to match, or as button-plus-listbox controls with full keyboard support; the city selector may open the full-screen city-picker panel with the timings in section 8A. Wire every "Start Your Search", "Find a Home", and "Find a home" action to the same example search destination, "View Shared Homes" and "View Entire Homes" to their example destinations, and footer links to their example paths. Add the floating mobile call to action with an intersection observer on the hero, using the 700ms transform. Gate looping accents and fades behind a reduced-motion media query. Keep the page free of external requests: no webfont downloads are required if system serif and sans stacks match the described character, and no image, script, or stylesheet should be fetched from a real service.

Suggested component order in code: tokens and type scale; navigation; hero grid; city-picker panel; property card; carousel; stat line; home-type cards; benefit trio (reused three times with different content); partner cards; resident voices; press strip; closing band; footer; floating call to action; motion utilities matching section 8A.

## Verify

- Header check: title, source, site type, author, and at most five tags are present; the only real address anywhere in the build is the source address in the file header, and every in-page link uses an example destination.
- Palette check: search the built styles for hex colours and confirm only the seven measured values appear.
- Type check: hero headline measures 72px on desktop and 56px at 390px wide; section headlines 48px and 36px respectively; body text is the sans at about 15–16px.
- Hero check at 1440px: two columns, gradient word in the headline, both selectors and the gradient button visible, carousel in the right column with dimmed neighbours and circular arrows. At 390px: single column, selector row hidden, full-width search button visible, floating bar appears after scrolling past the hero and slides over 700ms.
- Carousel check: ten property cards plus the find-more card; each card shows price pair or single price, neighbourhood, title, beds and baths, and availability; Instant badges and promotion lines appear only where specified; arrows move the track over 300ms ease and slides crossfade over 500ms ease.
- City-picker check: panel fades 250ms linear, sheet slides up 500ms linear, options settle 600ms linear, option rows highlight over 150ms ease, focus is trapped and returned on close.
- Card hover check: property and home-type cards deepen shadow over 250ms ease with no lift or scale.
- Section check: home-type chooser, flexible-living trio, support trio, shared-home trio, partner pair, resident voices, press strip, closing band, and dark footer all appear in order.
- Motion check: hero fades run 500ms ease, 500ms ease after 200ms, 750ms for the selector row, and 1500ms ease for the carousel container; no animation exists that is not in section 8A; reduced-motion mode disables loops and fades.
- Accessibility check: full keyboard traversal with visible focus, carousel operable by keyboard, placeholder boxes have text alternatives, and no consent banner exists to trap focus.
- Responsive check at 599px, 964px, and 965px boundaries: type sizes, card orientation, press-strip version, and floating bar switch exactly at the measured breakpoints without horizontal scrolling.
