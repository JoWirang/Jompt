---
title: Hearthswap — Swap Homes, Travel Freely
sourceUrl: https://livekindred.com
siteType: Landing Page
author: tole
tags: home-exchange, travel, community, membership, landing
---

# Hearthswap — Swap Homes, Travel Freely

## Role

You are a senior front-end engineer and product designer building a single-page marketing site for a members-only home-exchange community. You care about warm, editorial, photography-led design: large serif display headlines, generous whitespace, soft warm-neutral surfaces, pill-shaped controls, and calm, trustworthy copy. You build semantic, accessible, responsive markup first, then layer restrained motion on top. Nothing on the page should feel like a hotel booking engine or a discount travel aggregator; it should feel like being welcomed into a friend's home in another city.

## Goal

Recreate the structure, hierarchy, and behaviour of a home-swap landing page for the fictional brand Hearthswap. A visitor should understand within the first viewport that members exchange real homes with each other, that they can stay several nights before hosting anyone, that renters as well as owners are welcome, and that there is no membership fee. Further down, the page must explain the give-a-night, get-a-night credit model, identity and home verification, professional cleaning, damage protection, how hosting is supported, who the community is for, social proof with numbers and member stories, answers to common questions, and a final invitation to apply. Every call to action leads to a fictional application flow. The finished page is one self-contained landing page with a sticky header, a photographic hero, a home-browsing strip with destination filters, press mentions, explanatory sections, testimonial cards, statistics, an FAQ accordion, and a footer.

## Rules

- Use only fictional brand names, people, places, prices, statistics, and copy as specified here. Do not use any real company, publication, city, or person name anywhere.
- All email addresses and outbound links must use the `.example` suffix, for example `hello@hearthswap.example`. Never use a real domain.
- All photography and video are labelled placeholder boxes with a short description of the intended image, its aspect ratio, and its focal point. Do not hotlink or invent image URLs.
- Do not build or imitate any cookie banner, consent dialog, newsletter popup, chat widget, or promotional overlay.
- No membership fee, no cash exchange between members, and no buying credits: keep that model consistent in every section.
- Keep motion restrained and purposeful. Respect `prefers-reduced-motion` by disabling marquee, parallax, and entrance movement.
- Every interactive element must be keyboard reachable, visibly focused, and labelled for assistive technology. Accordions and filter pills must expose their expanded or selected state.
- Do not add sections, pricing tiers, search results, maps, calendars with real availability, or account screens that are not specified below.

## Capture status

Rendered capture completed at desktop (1440x900) and mobile (390x844) viewports. The motion table in §8A lists only timings measured in that capture; anything not measured is marked "not recorded".

# Replica Specification

## §1 Palette and type

The palette is warm and quiet, measured from the reference homepage's own stylesheets. Use at most these seven colours:

- Warm paper background: `#f6f5f3` — the dominant page surface and the fade colour behind photographic sections.
- Soft stone panel: `#ecebe8` — raised cards, filter trays, and quiet section bands.
- Near-black ink: `#141414` — headlines and primary text.
- Pure black: `#000` — the primary button fill and the darkest text on light surfaces.
- White: `#fff` — card surfaces, text on photography, and text on black buttons.
- Warm grey body text: `#4d4c4c` — secondary paragraphs and captions.
- Muted taupe: `#827f7d` — eyebrows, meta labels, placeholders, and disabled states.

Borders and shadows are hairlines and soft, low-opacity shadows derived from the ink colour; do not introduce saturated accent colours. Photography supplies all the colour on the page. Buttons are black pills with white text; secondary buttons are white or stone pills with ink text and a hairline border. Corners are generously rounded on cards and fully rounded on pills, inputs, and chips.

Typography pairs two characters. Display headlines use a warm, slightly old-style serif with soft terminals, set large with tight line-height and sentence case, never all-caps. Body text, navigation, buttons, and labels use a clean humanist sans-serif with a medium weight for emphasis. Eyebrows and small labels are sans-serif, small, and letterspaced. Numbers in the statistics band use the serif display face so they feel editorial rather than dashboard-like. Body copy is left-aligned, comfortably leaded, and capped at a readable measure. Do not name or load any proprietary typeface; describe the two characters and use system serif and sans-serif stacks that approximate them.

## Header and navigation

A slim sticky header sits over the warm paper background. On the left, the wordmark "Hearthswap" in the serif display face. In the centre or right, four text links: "How it works", "Browse", "Pricing", and "FAQ". On the far right, a quiet "Log in" text button and a black pill button "Join Hearthswap". A small badge above or beside the hero headline reads "#1 fastest-growing home-swapping community". On narrow screens the links collapse behind a menu button labelled "Open the menu", which opens a full-width panel listing the same links plus log in; the join button stays visible. The header gains a hairline bottom border and a solid paper background once the page scrolls, so text never collides with photography beneath it.

## Hero

The hero is a full-bleed photographic panel, roughly the height of the viewport, showing a labelled placeholder box: "Placeholder — sunlit apartment interior with a reading chair, plants, and a window seat, 16:9, focal point centre-left". A soft dark gradient rises from the bottom so white text stays legible. Over it, left-aligned, sits the eyebrow badge, then the serif headline "Swap homes and travel freely." in very large type. Beneath it, two short supporting lines: "A members-only home-exchange community. Stay up to five nights before you host." and "Renters and owners welcome." A white pill button "Join Hearthswap" and a quieter underlined link "How it works" follow. The hero copy block should feel like an invitation, not a sales pitch: no price, no countdown, no star rating in the hero. On mobile the headline wraps to three lines, the supporting lines stack, and the button stretches to a comfortable tap width.

## Press strip

Directly under the hero, a quiet strip begins with the small label "As seen in" followed by a slow horizontal marquee of fictional publication wordmarks rendered as styled text, for example "The Morning Ledger", "Harbour Review", "Fieldnotes", "The Slow Traveller", "Casa Quarterly", and "Northlight Post". The marquee loops seamlessly, pauses on hover or focus, and is duplicated content hidden from assistive technology so screen readers hear each name once. Keep the wordmarks in muted taupe so the strip whispers rather than shouts.

## Browse homes

A section headed "Browse 320,000+ homes across two continents" introduces a search-and-filter tray on a stone panel. The tray contains two large pill fields, "Looking to go to — Anywhere" and "When? — Anytime", plus a "Filters" pill with a small sliders glyph. Below the tray, a row of selectable destination pills: "All", "New", "Port Alba", "Kingsmere", "Valdoria", "Santa Loma", "Briarport", "Osthaven", "Lindenfeld", "Cape Marisol", "San Aurelio", "Northbridge", "Palmera", "Westmere", "Montclar", "Alder Bay", "Fort Lumière", and "Cedar Falls". Selecting a pill marks it black with white text and filters the card grid beneath; "All" is selected by default. The grid shows home cards, each with a labelled photographic placeholder ("Placeholder — bright bedroom with linen bedding, 4:3"), a neighbourhood and fictional city name, a short line such as "2 bed · Garden terrace · Cat in residence", and a small "New" tag on some cards. A centred secondary button "See more homes" reveals another row of cards, and a text link "Browse all homes" sits beneath it. A reassurance line reads "Now accepting applications in the Northern Union and the Southern Coast", followed by a link "Browse homes" and a quiet line "Read our member reviews" pointing to a `.example` address. Cards lift very slightly on hover with a softening shadow; they never tilt, flip, or zoom aggressively.

## How it works

A section introduced by the serif heading "A members-only community of travellers sharing their real homes" presents three explanatory blocks, each with a simple line illustration placeholder, a heading, and two sentences:

1. "Give a night, get a night" — "Earn one night of travel for each night you host while you are away. Credits cannot be bought; everyone contributes."
2. "Verified members only" — "Every member verifies their identity and their home before travelling, so you always know whose home you are in and who is in yours."
3. "Cleaning and damage protection included" — "Your home is professionally cleaned before and after each trip, and accidental damage is covered up to $85,000."

A text link "Learn more about how it works" closes the section. Beside or beneath the blocks, a pricing panel states "No membership fee. Just pay cleaning and a service fee per trip." with a link "Learn more on pricing". Include three small member vignettes in this area, each with a portrait placeholder, a first name, a fictional city, a night count, and a fictional total, for example "Mara stayed in Valdoria for 12 nights and spent $430", "June stayed in Kingsmere for 6 nights and spent $510", and "Priya stayed in Port Alba for 5 nights and spent $390". These vignettes make the pricing model concrete without a pricing table.

## Who it is for

A band of five audience cards, each a vertical photographic or video placeholder with a label at the bottom: "Solo travellers", "Retirees", "Remote workers", "Pet owners", and "Families". The cards sit in a horizontal row that scrolls or wraps gracefully; the active card is wider than its neighbours, and selecting a label expands that card while the others narrow. Placeholder descriptions should name the scene, for example "Placeholder video still — remote worker at a kitchen table with a laptop and coffee, 3:4". Keep the labels as real buttons with pressed states. The point of the section is breadth: the community is not only for one kind of traveller.

## Hosting support

A two-column section headed "Full-service support, tailored to first-time hosts" lists four reassurances with small check or line icons: "Approve every request to book your home", "We coordinate cleanings before and after each guest", "Round-the-clock concierge support before and during your trip", and "Up to $85,000 in damage protection with a hassle-free reimbursement process". A link "Learn more about hosting" follows. The opposite column is a large labelled placeholder of a host preparing a guest room. Underneath, a wide stone panel announces "Book up to five nights before you host" with the explanation "New members start with five credits, so you can book travel first and earn more credits when you host." and a black pill button "Join Hearthswap".

## Community statistics and stories

A section headed "Join the world's fastest-growing community travel network" shows four statistics in a row, each a large serif number over a small label: "420K+ total nights booked", "320K+ members and homes", "170+ cities", and "$5.8M+ saved on travel". Below, a carousel or stacked list of member stories. Each story card contains a photographic placeholder with a caption such as "Family lunch with a view" and a fictional handle like `@mara.wanders`, a serif pull-quote headline, a short first-person paragraph of three to five sentences about trust, generosity, and small kindnesses between members, and an attribution line such as "R. J. — swapped 96 nights". Write four distinct fictional stories: a returned house key sent by tracked post, meeting a host who became a friend, a large family finding a home already set up with twin cots, and a solo traveller preserving an activity budget. Previous and next arrow buttons move the carousel; dots or a counter show position. Stories must never name real people, real cities, or real platforms.

## FAQ

A section headed "Questions? We're here to help" contains an accordion of five questions, each expanding to a short, plain answer:

1. "Can I use Hearthswap if I rent rather than own?" — Yes; because no cash changes hands, it is closer to a friend staying while you are away, but check your rental contract or ask your landlord if in doubt.
2. "Is there a membership commitment?" — No minimum hosting requirement and no membership fee; when, where, and with whom you swap is up to you, and new members can book five nights first.
3. "Can I buy credits?" — No. The model is strictly give-to-get, so everyone contributes equally; credits come from hosting and from referring friends.
4. "Is hosting the only way to earn credits?" — Hosting earns one credit per night, referrals earn rewards, and a simultaneous one-to-one swap needs no credits at all because they cancel out.
5. "How does pricing work, and is hosting free?" — Guests pay a cleaning fee and a service fee per trip; hosting is free, with cleanings and logistics coordinated for the host.

Only one answer needs to be open at a time, the first may start open, and a link "More questions and answers" sits beneath the accordion.

## Final invitation and footer

A closing band over a photographic placeholder carries the serif line "Travel meaningfully." and a white pill button "Apply now". The footer returns to the paper background: the wordmark, the line "Get the whole experience" with a "Download the app" link, then columns headed "Social" (fictional handles for photo, short-video, and professional networks, all pointing to `.example` addresses), "Company" (Blog, Resources, Careers, Support, Creators, Press), and a legal row with a fictional copyright line, "Terms and Privacy", "FAQ", "Destinations", and "Site index". A language selector lists English, Deutsch, Español, Français, Italiano, and Português as a simple menu. Contact links use `.example` email addresses such as `support@hearthswap.example`.

## §8A Motion Table

Evidence: rendered CDP capture at 1440x900 and 390x844 (load, scroll, hover, and click passes). Only measured timings are listed; anything not observed is marked "not recorded" and no duration is invented. Loading-skeleton pulse and any consent/popup/banner entrance are excluded and must not be replicated.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Continuous | Press wordmark strip | Seamless horizontal marquee loop | 20000 ms, infinite | linear | CDP-measured (mobile) |
| Media change / load | Hero and section media layers | Crossfade in | 2000 ms | ease | CDP-measured fadeIn |
| Media change / load | Hero and section media layers | Crossfade out | 2000 ms | ease | CDP-measured fadeOut |
| Load | Video media layer | Fade in | 800 ms | ease | CDP-measured fadeIn |
| Load | Image media layer | Fade out | 500 ms | ease | CDP-measured fadeOut |
| Click | Dialog overlay | Fade in / out | 300 ms | ease-in | CDP-measured fadeIn/fadeOut |
| Click | Dialog panel | Zoom in with slight overshoot, and zoom out | 600 ms | Spring-like overshoot curve (measured keyframe easing) | CDP-measured modalZoomIn/modalZoomOut |
| Hover / focus | Link underline pseudo-element | Scale transition | 220 ms | cubic-bezier(0.2, 0.75, 0.3, 1) | CDP-measured (desktop) |
| Hover / state change | Buttons, pills, header, links | Opacity, colour, and background-colour transitions | 300 ms | cubic-bezier(0, 0, 0.2, 1) | CDP-measured |
| Hover / state change | Buttons and links (variant) | Colour and background-colour transitions | 150 ms | ease | CDP-measured |
| Scroll / state change | Wide horizontal track | Transform transition | 600 ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP-measured |
| State change | Stacked content block | Transform transition | 900 ms | cubic-bezier(0.65, 0, 0.35, 1) | CDP-measured |
| Entrance | Content block | Delayed opacity transition | 600 ms after a 600 ms delay | linear | CDP-measured |
| Entrance | Reveal block | Reveal downward into place | 500 ms | cubic-bezier(0.33, 1, 0.68, 1) | CDP-measured (desktop) |
| Click | FAQ accordion item | Answer panel expands | 500 ms | ease | CDP-measured accordion-in |
| Scroll into view | Photographic panel | Parallax drift tied to scroll position | not recorded (scroll-driven, automatic duration) | linear | CDP-measured view-parallax |
| Menu open/close on mobile | Navigation panel | Clip-path and opacity reveal | 300 ms | ease | CDP-measured (mobile) |
| Click | Audience card | Selected card widens, neighbours narrow | not recorded | not recorded | Not recorded in capture |
| Click | Destination pill | Selected state swaps and grid filters | not recorded | not recorded | Not recorded in capture |
| Carousel arrows | Member story cards | Card change | not recorded | not recorded | Not recorded in capture |

## Responsive

At desktop width (around 1440 px) the header is a single row, the hero headline is very large, destination pills wrap over two lines, home cards form a multi-column grid, the how-it-works blocks sit side by side, hosting support is two columns, and statistics form a row of four. At tablet width the grid drops to two columns, audience cards scroll horizontally, and statistics wrap to two by two. At mobile width (around 390 px) navigation collapses behind the menu button, the hero headline wraps to about three lines, filter fields stack full-width, destination pills scroll in a single swipeable row, home cards stack in one column, explanatory blocks and hosting support stack, statistics become two by two or a single column, story cards take the full width with arrows below, and footer columns stack with the language selector last. Tap targets stay at least 44 px tall, text never sits directly on busy photography without a gradient, and no horizontal page scrolling occurs at any width.

## What does not exist

There is no pricing table, no per-night rate, no buy-credits checkout, no map, no calendar with real availability, no property detail page, no messaging inbox, no account dashboard, no blog index, and no app-store badge artwork on this page. There are no star ratings, review scores, countdown timers, discount banners, or newsletter signup forms. No cookie banner, consent dialog, chat bubble, or promotional popup is part of the design. If a feature is not described in this specification, do not invent it.

## Build

Build one self-contained page with semantic landmarks: header, main, sections with labelled headings, and footer. Use CSS custom properties for the seven palette colours, fluid type sizes with clamp, and grid and flex layouts that collapse as described. Implement the destination filter, audience card selection, FAQ accordion, mobile menu, story carousel, and language menu with small, dependency-free scripts that manage aria-expanded, aria-pressed, and aria-selected correctly. Render every image and video as a labelled placeholder box with the specified aspect ratio, a stone background, a dashed hairline border, and centred caption text. Honour reduced-motion preferences, keep focus visible, and ensure the page works with scripts disabled for reading, with accordions degrading to open answers.

## Verify

Check that the hero promise, five-nights-before-hosting message, and renters-welcome line are visible without scrolling on desktop and mobile. Confirm every destination pill filters the grid and shows its selected state, the audience cards expand one at a time, the FAQ opens and closes with correct aria states, the mobile menu opens and closes, and the story carousel advances and returns. Confirm no real brand, person, publication, or city name appears anywhere, every link and email uses `.example`, every image is a labelled placeholder, and no consent or popup element exists. Confirm motion matches the §8A table, unrecorded timings have not been invented, reduced-motion disables marquee and parallax, and the layout holds at 1440 px and 390 px widths without overlap or horizontal scrolling.
