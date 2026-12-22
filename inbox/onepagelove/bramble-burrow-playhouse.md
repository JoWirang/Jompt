---
title: Bramble Burrow Playhouse
sourceUrl: https://thecozyhollow.ca/
siteType: Landing Page
author: tole
tags: children, play-space, nature, booking, family
---

# Bramble Burrow Playhouse — Nature-Inspired Play Space Landing Page

## Role

You are a front-end developer building a single-page marketing and booking site for a fictional nature-inspired, play-based space for young children and their caregivers. Work in plain HTML, CSS, and a small amount of vanilla JavaScript (a light DOM helper library is acceptable if already present). Match the layout, rhythm, colour blocking, typography character, and motion described below as closely as you can without copying any real brand, logo, photography, or wording.

## Goal

Produce one long scrolling page that feels calm, warm, and storybook-like: a full-height illustrated hero with drifting clouds and layered hills, an about section with a rotating stack of instant-photo-style images, a dark booking panel, a mailing-list band, a location section, three pricing cards, an eleven-question FAQ accordion, a founder story with a second photo stack, a house-rules list, and a dark footer. Every call to action should point at booking a play session. The page must work at desktop and phone widths, respect reduced-motion preferences for the photo stacks, and keep all imagery as clearly labelled placeholder boxes or simple inline illustrations you draw yourself.

## Rules

- Use only the fictional brand, people, copy, prices, address, and contact details given in this specification. Do not introduce any real business name, real address, or real email address.
- Email and external links must use the `.example` suffix only, for example `hello@brambleburrow.example`.
- Use only the seven measured hex colours listed in §1. Do not add new hex colours; tints and shades must come from opacity over those colours.
- Describe type by character only: a chunky, rounded, slightly irregular display face for headings and the wordmark, and a friendly humanist sans-serif for body text. Do not name or load any proprietary font; pick freely available equivalents with that character.
- All photography is a labelled placeholder box (for example "Photo: children building with wooden blocks") with a white instant-photo border where specified. Do not hotlink images.
- Do not build a cookie banner, consent dialog, coupon popup, or preloader. None of those belong in the replica.
- Animation timings must follow §8A exactly where a duration is given. Where §8A says "not recorded", use a plain instant state change rather than inventing a duration.
- Keep sessions, prices, and rules fictional and internally consistent with the copy below.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum:

- Pale sky `#e3eef3` — hero background, mobile nav overlay background, light accent panels.
- Warm sand `#f6e8cc` — primary light section background and inverted text on dark sections.
- Deep forest `#141e16` — primary dark section background.
- Burnt ochre `#9e471e` — primary buttons, button borders, small highlights.
- Dark bark `#1d1613` — body text, footer background, icons on light sections.
- White `#ffffff` — cards, photo borders, button text.
- Slate blue `#2f4b59` — links and highlighted words on light backgrounds.

Sections alternate pale sky, warm sand, deep forest, and white cards so the page reads as stacked landscape bands. Text on dark bands is warm sand; text on light bands is dark bark. Highlighted words inside headings switch to slate blue on light bands and to a warm ochre tone (ochre at reduced opacity over the dark band, or plain ochre) on dark bands.

Typography: the root font size is set so that 1rem equals 10px, and the scale below is given in rem on that basis. Headings use the chunky rounded display face, sentence case, tight line-height around 1.1. Heading sizes step through 5.6rem (hero-scale), 4.0rem, 3.0rem, and 2.4rem. Body text uses the humanist sans at 2.0rem for lead paragraphs, 1.6rem for standard copy, 1.4rem for small print, and 1.2rem for the smallest notes. Button and navigation labels are 1.6rem, bold, uppercase, with slight letter spacing. Line-height for body copy is generous, around 1.5–1.6, because the audience is parents reading quickly.

Shape language: buttons and the email input are full pills (100px radius). Cards use large soft corners, roughly 1.6rem–3.2rem radius. Small tags and badges are fully rounded. Photo placeholders have square corners inside a thick white border, like instant prints. The layout container is at most 114rem wide with 3.2rem gutters on desktop, shrinking to full width with 4.8rem side padding at tablet widths and 2.4rem side padding on phones.

## §2 Header and navigation overlay

A fixed header sits over the hero, transparent at first, with 2.4rem vertical and 4.8rem horizontal padding on desktop. On the left is a small circular monogram placeholder (labelled "Logo monogram") about 6.4rem tall. On the right, a horizontal menu lists five anchor links — About, Location, Pricing, FAQ, Our Story — followed by a pill-shaped ochre button labelled "Book Your Visit". Menu links are dark bark, bold, and shift colour on hover (see §8A).

Once the visitor scrolls past roughly 200px, the header gains a solid warm-sand background. Scrolling down hides the header by sliding it up out of view; scrolling up brings it back. Both the background change and the slide use the 500ms ease-in-out transition in §8A. Anchor links smooth-scroll to their section, stopping about 100px short of the section top so the fixed header never covers the heading; the scroll itself takes 500ms with a swing easing.

On phone widths the menu links disappear. The header shows the monogram, a smaller "Book Your Visit" pill, and a hamburger button of three stacked lines. Tapping the hamburger opens a full-screen pale-sky overlay containing the same five links stacked vertically in large display type, centred, with 3.2rem gaps, plus a close control. The overlay fades and rises into place over 300ms (see §8A); opening it locks page scroll, and closing restores scroll after a 300ms delay. The hamburger lines morph toward an X while the overlay is open, using a 300ms transform transition.

## §3 Hero

The hero is a full-viewport scene, minimum height 84rem, pale-sky background, overflow hidden. Three layered hill silhouettes in progressively deeper greens and earth tones are stacked along the bottom as wide illustrated bands (draw them as inline SVG waves or labelled illustration placeholders: "Illustration: far hills", "Illustration: mid hills with trees", "Illustration: near meadow"). Six soft white cloud illustrations drift across the upper sky at different heights (roughly 100px–180px from the top), sizes, and speeds; their motion is specified in §8A and they must never intercept clicks.

Centred in the upper half is a large wordmark placeholder (labelled "Bramble Burrow Playhouse wordmark with a small fox and tree") — the fictional brand name set in the chunky display face, arched slightly if you can manage it, with a small animal-and-tree motif. Beneath it, one centred tagline in 2.0rem body text: "Where play is unhurried, meaningful, and rooted in nature." There is no button in the hero itself; the header booking button carries the call to action. The bottom hill layer should visually hand off into the next section with a winding path motif: a pale dashed trail curving down from the hero into the about section, suggesting a path into the woods.

## §4 About, with photo stack

The about section sits on warm sand with very generous top padding (the path from the hero lands here). A small eyebrow label reads "About", then a 4.0rem display heading "Bramble Burrow Playhouse", then a lead line "Inside the Burrow". The layout is two columns on desktop: text on the left (about five-twelfths of the width), photo stack on the right.

Body copy, three paragraphs. First: "Bramble Burrow is a child-centred, nature-inspired, play-based space designed for young children and the caregivers who love them. We believe children learn best through open-ended play, creativity, movement, and connection, both indoors and out." Second: "Our space is intentionally calm, warm, and thoughtfully designed to support imaginative play, sensory exploration, creative arts, and social connection. There are no screens, no overstimulation, and no pressure to perform — just time and space for children to be children. Sessions are kept intentionally small, so there is room to explore without the busy, crowded feeling of larger spaces." Third: "We offer two drop-in play sessions a day, Wednesday to Saturday. Spaces are limited and popular times fill quickly, so booking ahead is recommended. Whether you are coming for free play, creative exploration, or simply a cozy place to spend time together, you are welcome here." A pill button under the copy reads "Get Tickets". A small squirrel badge illustration (labelled placeholder) peeks from beside the heading.

The right column is a square photo stack: five instant-photo placeholders ("Photo: toddler pouring water at a wooden trough", "Photo: children painting at a low easel", "Photo: reading nook with cushions", "Photo: block tower on a woven rug", "Photo: caregiver and child planting seedlings"), each filling the square, with a 10px white border and a soft drop shadow. Only one is fully visible at a time; they cycle automatically with the tilt-and-fade motion in §8A, each photo holding for roughly three seconds inside a fifteen-second loop. The stack pauses for nobody — there are no arrows, dots, or captions — but it must stop entirely under reduced-motion settings, leaving the first photo visible and untilted.

## §5 Book your visit

A deep-forest dark band. Left column: a 4.0rem heading "Book your visit" in warm sand with one highlighted word, a paragraph "A calm, cozy space for little ones to play, explore, and connect through open-ended play. Join us for a drop-in session designed for children and the grownups who love them.", then two pill buttons side by side: a solid ochre "Book Now" and an outlined "Sign Our Waiver" whose border and text are warm sand and which fills on hover. Under the buttons, small print: "Help us make check-in smooth by completing your waiver ahead of time. Before signing, please read 'Ways of the Burrow' below." A megaphone badge illustration sits near the heading.

Right column: a white notice card with large rounded corners. Its header reads "Have a Pass, Punch Card or Membership?" followed by "Ready to play? Book below using your prepaid pass." and an underlined slate-blue link "Book with your prepaid pass here". A divider, then a subheading "Important Booking Note" and three short paragraphs: "This booking guarantees entry for your family group."; "Your reservation includes prepaid admission for one child and one adult, securing your family's entry for the selected session."; "Additional children and adults from your group can be added in person on arrival for an additional fee. Please enter the total number of adults and children attending in the booking form, along with anything we should know before or during your visit."

## §6 Mailing list

A narrower band, warm sand, with a winding-path illustration running through it. Heading "Join Our Mailing List" and one line: "Stay in the loop with everything happening at Bramble Burrow." Below, an email form: a full-pill white input with placeholder "Your email address" and an attached pill submit button labelled "Subscribe" in ochre. The input is 6.4rem tall. On submit, show either a success line "Thanks for subscribing!" or an error line "Something went wrong. Please try again." — both states exist in the design; wire the success state to a valid-looking address and the error state to anything else, with no network call. A small fox badge illustration decorates the band. No timing was recorded for the success/error swap; make it instant.

## §7 Location

Pale-sky or white band headed "Find the Burrow". Intro copy: "Bramble Burrow is tucked into the village of Willow Creek, close to green space and forested trails. Like a burrow under the brambles, we are a little hidden away — our entrance can be easy to miss if you do not know where to look, so read the directions before you arrive. Think of it as the first small part of the adventure. Once you spot the 'Burrow This Way' sign, you have arrived!" A link reads "Visit the FAQs for more information".

Below, a location grid: a signpost-style tag graphic (a rounded tag with a small arrow, labelled "Signpost illustration") and three contact rows with small icons — address "128 Maplewood Lane, Unit 4, Willow Creek", email `hello@brambleburrow.example`, and social handle `@brambleburrowplay`. Closing line: "Questions about sessions, accessibility, or programming? Reach out — we are happy to help." Contact rows change colour on hover over 300ms.

## §8 Pricing

Warm-sand band headed "Pricing", with three white cards in a row on desktop (3.1rem gaps), each with large rounded corners, a display-face card title, session times, price lines, and a pill button at the bottom.

Card one, "Wednesday–Friday": "9:30–11:45am or 1:30–3:45pm (2 hours 15 minutes)". Price "$21 plus tax (1 adult / 1 child)", then "Additional child $10 plus tax" and "Additional adult $6 plus tax". Button "Book Your Visit".

Card two, "Saturday": same session times. Price "$25 plus tax (1 adult / 1 child)", additional child $10, additional adult $6. Button "Book Your Visit".

Card three, "Play More, Save More": "Planning to visit often? Explore punch cards, passes, and memberships that make coming back easier — and make more room for play, creativity, and cozy moments together." Button "Explore Passes & Memberships".

Under the cards, centred small print: "Infants under one year are free with a paid sibling admission. All guests, including infants, require a signed waiver." Card buttons invert on hover — background and text swap — over 300ms ease-in-out.

## §8A Motion Table

All durations below are measured values, in milliseconds. Anything not listed here was not observed and must be treated as "not recorded": implement it as an instant change.

| Trigger | Element | Effect | Duration | Easing | Notes |
|---|---|---|---|---|---|
| Page load, continuous | Six hero clouds | Drift horizontally from off-screen right (translateX 100vw) to off-screen left (translateX -200px), looping forever | 40000, 60000, 65000, 70000, 75000, 90000 (one per cloud) | linear | Negative delays of -5000 to -45000 so clouds are already spread across the sky at load; clouds sit 100px–180px from the top |
| Page load, continuous | About photo stack, 5 slides | Each slide fades/tilts in from opacity 0, rotate 9deg, scale 0.85, translateY 18px; settles flat and opaque; exits to opacity 0, rotate -9deg, scale 0.85, translateY -18px | 15000 loop | ease-in-out | Slides offset by -3000 steps (0, -3000, -6000, -9000, -12000); visible window roughly 2.4%–17% of the loop |
| Page load, continuous | Story photo stack, 4 slides | Same tilt-and-fade cycle as the about stack | 12000 loop | ease-in-out | Slides offset by -3000 steps; visible window roughly 3%–21.25% of the loop |
| Reduced motion | Both photo stacks | Animation removed; first slide shown flat and opaque | not recorded | — | Honour `prefers-reduced-motion: reduce` |
| Scroll past ~200px | Fixed header | Gains solid warm-sand background | 500 | ease-in-out | Background and position transition together |
| Scroll down / up | Fixed header | Slides up out of view on scroll down, returns on scroll up | 500 | ease-in-out | Top and background-color both transition |
| Click anchor link | Page | Smooth-scrolls to section, stopping 100px above it | 500 | swing | Applies to nav links and in-page booking links |
| Hover | Nav links, contact rows, inline links | Text colour shift | 300 | ease-in-out | |
| Hover | Pill buttons (solid, outlined, pricing, subscribe) | Background, text, and border colours swap/invert | 300 | ease-in-out | All four border sides transition on the outlined button |
| Tap hamburger (phone) | Nav overlay | Fades in while rising from translateY -1rem to 0 | 300 | ease | Overlay becomes visible after a 10ms delay; page scroll locks |
| Tap close (phone) | Nav overlay | Fades/rises out; scroll unlocks after a 300ms delay | 300 | ease | |
| Tap hamburger (phone) | Hamburger lines | Transform toward an X | 300 | ease-in-out | |
| Click FAQ question | Accordion panel | Slides open; any other open panel slides closed | 300 | not recorded | Only one panel open at a time; the plus/minus icon rotates, timing not recorded |
| Submit mailing-list form | Success/error line | Swap message | not recorded | — | Instant |
| Load, scroll, hover elsewhere | Headings, cards, badges, hills | No entrance or parallax animation observed | not recorded | — | Do not add scroll-reveal effects |

No spinner, preloader, or consent-related motion belongs in the replica, and none is specified above. A generic animation utility stylesheet may exist in the original stack, but none of its named effects were observed on the page, so do not implement bounce, flash, pulse, or similar library effects.

## §9 FAQ

A band with a winding-path illustration and heading "FAQs", eyebrow "A Few Trail Markers", and an owl badge illustration. Eleven accordion rows, each a full-width button with a bold question on the left and a plus/minus icon on the right, separated by hairline dividers. Opening one closes the others (300ms slide, §8A). Questions and fictional answers:

1. "Where can I park, and where is the entrance?" — "We are at 128 Maplewood Lane, Unit 4, Willow Creek. The entrance is at the corner of Maplewood Lane and Fern Street. A few free spots sit beside the door, with more parking across Fern Street. Our doorway is slightly below street level, so expect a gentle slope down — mind your step on the small staircase from Maplewood Lane."
2. "What is Bramble Burrow?" — "A nature-inspired, play-based space where children ages one to nine explore, create, and learn through hands-on play, sparking curiosity and a love of the outdoors, even indoors."
3. "Who can come?" — "Drop-in sessions are curated for ages one to nine. Caregivers can relax, join in, or enjoy a quiet coffee while supervising. Non-walking infants with older siblings are welcome within arm's reach of their caregiver."
4. "When are you open?" — "Wednesday to Saturday, two sessions a day: 9:30–11:45am and 1:30–3:45pm, with a break between for cleaning and resetting the space."
5. "Do I need to register?" — "We strongly recommend booking online before coming. Sessions reach capacity quickly, and booking guarantees your child's spot."
6. "What should my child wear?" — "Comfortable clothes that can get messy. Shoes come off in the play space and socks are required; borrow a pair free or buy a pair to keep for $1."
7. "Can my child eat here?" — "Yes — bring snacks and drinks, enjoyed in the designated snack area rather than the play areas. Caregivers get a complimentary welcome coffee. Please, no nuts or nut-containing foods."
8. "Is it safe?" — "The space is designed for curious, safe exploration. Caregivers supervise their own children while staff oversee the space and keep areas clean and sanitary."
9. "How can I stay in the loop?" — "Join the mailing list above, email `hello@brambleburrow.example`, or follow `@brambleburrowplay` for updates and play ideas."
10. "Where is the washroom?" — "Down the hall and to the right, with individual stalls and a change table in the accessible stall."
11. "What payments are accepted?" — "Pre-book online, or pay by debit, credit, or cash on site."

Under the accordion, a line "Have more questions?" with a pill button "Send us an Email" linking to the `.example` address. The first answer includes a small parking-map placeholder ("Illustration: parking map with P1 beside the entrance and P2 across the street").

## §10 Our story and house rules

A deep-forest or sand band, eyebrow "The Story of", heading "Bramble Burrow". Two columns: text and the second photo stack (four instant-photo placeholders: "Photo: founder reading to a circle of children", "Photo: mud kitchen outdoors", "Photo: wooden train set", "Photo: children under a willow arch"), cycling on the twelve-second loop in §8A.

Copy: "Bramble Burrow was created as a place where childhood can unfold slowly, thoughtfully, and with care — rooted in curiosity, creativity, and connection to nature, and in the belief that children learn best through unhurried, meaningful play." Then: "Behind the Burrow is June Hartley, a registered early-childhood educator with over fifteen years in early-learning settings and a trained forest-school practitioner. She is also a parent of two young children who inspire the work daily." Then: "June brings professional knowledge and hands-on experience together to design spaces where children feel safe to explore, imagine, and follow their curiosity at their own pace."

Below, a full-width panel headed "Ways of the Burrow" with a two-column list of fourteen house rules, each with a small leaf or check marker: check in at the desk and complete your waiver first; be kind and gentle with words and hands; adults stay present and supervise at all times; food only in the snack area, no nuts, hot drinks in lidded cups; treat materials with care and return them; shoes off, socks on, pause when needed; everyone in the play space wears socks; care for the space, rough play may be paused; tidy-up begins together five minutes before the session ends; beach rocks are for imaginative play, no throwing; materials stay in their own play area; walking feet indoors; stay home when unwell and visit another day; tread lightly and walk quietly in shared hallways.

## §11 Footer

Dark-bark footer with generous vertical padding. Left: a footer wordmark placeholder in warm sand. Centre or right: social icon placeholders labelled "Instagram" and "Facebook" linking to `.example` addresses, and a legal row — "Terms of Service", "Privacy Policy", "Accessibility" — as plain links. Bottom line in small sand text: "© 2026 Bramble Burrow Playhouse. All rights reserved." Legal links shift colour on hover over 300ms.

## Responsive

Breakpoints are measured from the stylesheet: phone up to 600px, tablet portrait 601px–800px, tablet landscape 801px–1140px, desktop from 1141px, with an additional adjustment at 1200px. Desktop and phone layouts were directly observed; tablet behaviour is inferred from those breakpoints and the column rules, not separately captured, so treat tablet specifics as best-effort.

Desktop (1141px and up): container capped at 114rem, two-column about/story/booking layouts, three pricing cards in a row, full nav menu visible, hero at full viewport height with all six clouds.

Tablet landscape (801px–1140px): container becomes full width with 4.8rem side padding; pricing cards may drop to two-plus-one; two-column sections keep their split with narrower gutters. Tablet portrait (601px–800px): side padding 2.4rem, columns stack, pricing cards go single column, heading sizes step down one notch (5.6rem becomes 4.0rem, 4.0rem becomes 3.0rem, 3.0rem becomes 2.4rem).

Phone (600px and down, observed at 390px wide): single column everywhere, header shows monogram, compact booking pill, and hamburger with the full-screen overlay menu; hero wordmark and tagline scale down but clouds keep drifting; photo stacks stay square and full width; pricing cards stack; the email input and subscribe button stack or shrink to fit; FAQ rows remain full-width tap targets; footer centres its contents. Page height roughly grows by forty percent versus desktop because of stacking — that is expected.

## What does not exist

- No cookie or consent banner, and no consent dialog of any kind.
- No coupon or discount popup, despite a first-visit offer being a common pattern; do not add one.
- No preloader, spinner, or page-transition overlay.
- No online shop, cart, checkout, or account login; booking buttons are links only.
- No blog, news feed, events calendar, or gallery page; this is one page with anchor sections.
- No chat widget, map embed, video, or audio. The parking map is a static labelled placeholder.
- No scroll-triggered reveal animations, parallax hills, or hover zoom on photos; motion is limited to §8A.
- No second language, currency switcher, or dark-mode toggle.

## Build

Build a single HTML file with embedded or linked CSS and a small script for: header solid/hide-on-scroll behaviour, smooth anchor scrolling with the 100px offset, the phone nav overlay with scroll lock, the FAQ accordion (one open at a time), and the mailing-list success/error swap. Clouds and photo stacks are pure CSS keyframe animations using the durations, delays, and easings in §8A. Hills, path, badges, and signpost are inline SVG or labelled placeholder boxes. Keep semantic landmarks: header, nav, main, section per band with aria-labelledby headings, footer. Accordion buttons need `aria-expanded` and panels need matching ids. The hamburger needs an accessible label. Placeholder boxes should carry their labels as visible text so the layout reads correctly without any real imagery.

## Verify

Check the finished page at 1440×900 and 390×844. Confirm: six clouds are mid-sky at load and drift left at visibly different speeds; both photo stacks cycle with the tilt-and-fade and stop under reduced motion; the header turns solid after scrolling, hides on scroll down, returns on scroll up; anchor links land clear of the header; buttons and links shift colour on hover in about a third of a second; the phone overlay opens, locks scroll, and closes cleanly; only one FAQ panel is open at a time; pricing shows three cards on desktop and a stack on phone; no cookie banner, popup, or preloader appears; every email and external link uses `.example`; and no colour outside the seven in §1 is used.
