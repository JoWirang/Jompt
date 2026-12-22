---
title: Canvas Meadow Marquees
sourceUrl: https://www.undersky.com.au/
siteType: Landing Page
author: tole
tags: marquee hire, events, weddings, gallery, landing page
---

# Canvas Meadow Marquees

## Role

You are a front-end developer building a single-page marketing site for a fictional event-marquee hire company. Work only from this specification. Every name, place, person, testimonial, address, and contact detail below is invented for the build; do not replace them with real businesses, real locations, or copied marketing copy from anywhere else. Media is represented by clearly labelled placeholder boxes, never by hot-linked photography.

## Goal

Build one elegant, calm, photo-led landing page that persuades couples and event hosts to enquire about hiring a peaked canvas marquee. The page must feel like a printed wedding brochure translated to the web: generous white space, a refined serif display face, warm sand and antique-gold accents, full-bleed celebration photography placeholders, a short services introduction, a rotating testimonial area, a gallery invitation, and a simple contact footer. A visitor should understand within the first viewport what is offered, feel the atmosphere of an outdoor celebration at dusk, and find an obvious path to enquire. The whole experience is a single scrolling page with a fixed-feeling header, a services drop-down on desktop, a slide-in menu on mobile, gentle cross-fades between testimonial slides, soft float-in reveals on small screens, and quiet colour transitions on navigation links. Nothing should feel like a dashboard, a booking engine, or an e-commerce catalogue; there are no prices, no cart, no availability calendar, and no form fields beyond contact links.

## Rules

- Build exactly one page. Navigation items may point to in-page anchors or to placeholder links on the `.example` domain; do not invent extra routed pages.
- Use only the fictional brand, people, places, and copy given in this specification. Contact links must use `.example` addresses, for example `hello@canvasmeadow.example` and `https://canvasmeadow.example/services`.
- Every photograph is a labelled placeholder box with a descriptive caption inside it, such as `[Photo: peaked canvas marquee glowing at dusk]`. Placeholder boxes keep the stated aspect ratios at every viewport width and never collapse to zero height.
- Do not add a cookie banner, consent bar, pop-up, newsletter modal, chat widget, countdown, or promotional ribbon. None of those belong in this build.
- Do not add pricing tables, package cards with dollar figures, a shopping cart, checkout, search, filters, or a booking calendar.
- Motion must follow the measured table in section 8A. Where the table says "not recorded", do not invent a duration; either omit that motion or keep it instantaneous and unobtrusive.
- Respect `prefers-reduced-motion`: when it is set, disable float-in reveals, cross-fades become instant swaps, and smooth scrolling is turned off.
- All interactive elements need visible keyboard focus states and descriptive accessible names. The services drop-down and the mobile menu must be operable by keyboard as well as pointer.
- Keep text contrast readable: body copy is dark charcoal on white or on the pale sand tone; gold is reserved for accents, rules, and large display words, never for small body text on white.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- `#FFFFFF` — page background, header background, text on dark photographic areas.
- `#333333` — primary body text, navigation labels, footer text.
- `#E4D9BC` — pale sand wash behind the services introduction and testimonial band; also the soft tint inside photo placeholder boxes.
- `#CABA95` — muted khaki-gold for hairline rules, placeholder borders, and secondary accents.
- `#AF9453` — antique gold for the wordmark accent, eyebrow labels, active navigation state, and button borders.
- `#756337` — deep bronze-gold for hover states on links and buttons, and for small caps labels on sand.
- `#3A311C` — near-black warm brown for the footer band background and for display headings over light areas when extra weight is needed.

No other hex values should be introduced. Shadows, if used at all, are soft neutral grey derived from opacity over the charcoal tone rather than new colours. Photographic placeholder boxes use the pale sand fill with a khaki-gold dashed inner border and centred bronze caption text, so the layout reads correctly before real photography exists.

Typography: an elegant high-contrast serif for display headings and the wordmark, paired with a light humanist sans-serif for navigation, body copy, and buttons. The serif carries the romantic, editorial tone; the sans stays quiet and letterspaced. Measured size anchors from the reference layout: hero display heading around 60px on desktop, section headings around 30–32px, lead paragraphs around 20–22px, body text 16px, navigation and button labels 14px, and small footer or caption text 12px. Eyebrow labels and navigation items use uppercase with wide letter-spacing. Headings use normal weight, never bold, and tight-to-normal line height; body copy uses a relaxed line height near 1.6. Buttons are uppercase, letterspaced, with generous horizontal padding and a thin gold border; they are rectangular with at most a very small corner radius, never pill-shaped. Cards and image frames are square-cornered. The only fully round elements are small circular slideshow indicator dots and a circular back-to-top button on mobile.

Layout rhythm: a centred content column with wide side margins on desktop, sections separated by tall vertical padding, and full-bleed photographic bands that break the column. The header is a slim white bar. The hero is a tall photographic band. The services introduction sits on white with centred text. The testimonial area is a wide band with a large quotation and slide controls. The gallery invitation pairs a heading with a row of three photographic placeholders. The footer is a dark warm-brown band with centred contact details.

## §2 Header and navigation

A slim white header bar spans the full width at the top of the page and remains visible while scrolling. On the left sits the wordmark "CANVAS MEADOW" in letterspaced uppercase serif, with the word "MEADOW" or a small diamond separator picked out in antique gold. To the right, the desktop navigation lists, in order: Home, Services, Weddings, Private Parties, Corporate Events, About, Gallery, Contact. Services carries a small downward chevron and opens a drop-down panel listing Weddings, Private Parties, and Corporate Events; the same three items also appear as top-level links, matching the reference structure where celebration types are reachable both ways. A final "More" overflow item may appear at the far right on narrower desktop widths, opening a small panel with About, Gallery, and Contact, so the bar never wraps to two lines.

Navigation labels are 14px uppercase sans-serif in charcoal. On hover or keyboard focus, a label's colour eases to antique gold over 400ms with an ease curve; the same 400ms colour transition applies when the pointer leaves. The drop-down panel is white with a hairline khaki border and a soft shadow; its visibility toggles after a short delay rather than animating open with a slide, so the panel simply appears and disappears cleanly. The chevron does not rotate with any recorded timing, so keep it static or swap it instantly. The header has no search icon, no cart icon, and no telephone number; a single understated "Enquire" text link in gold may sit at the far right if space allows, pointing to the contact anchor.

On mobile widths the navigation collapses to the wordmark on the left and a hamburger toggle on the right. Tapping the toggle opens a full-height white menu panel sliding in from the side, listing the same items in large serif type with generous row spacing, plus the contact email at the bottom. The toggle icon morphs between hamburger and close states. Menu rows fade and shift slightly as the panel opens; the measured transform timing for menu elements is 250ms with an ease curve. Closing the menu returns focus to the toggle button. The mobile menu must trap focus while open and close on the Escape key.

## §3 Hero

The hero is a tall, full-bleed photographic band, roughly the height of the viewport minus the header on desktop, showing a labelled placeholder: `[Photo: peaked canvas marquee with festoon lights over long banquet tables at dusk, guests mingling on a lawn]`. A soft dark gradient or translucent warm-brown overlay sits over the lower half of the image so white text stays legible. Centred in the lower third, an eyebrow line in letterspaced uppercase gold reads "MARQUEE HIRE · WATTLE CREEK VALLEY". Beneath it, the main heading in large white serif, around 60px on desktop, reads "Celebrations Beneath Open Skies". A single supporting sentence in 20px white sans follows: "Peaked canvas marquees, timber furniture, and warm lighting for weddings and gatherings across the valley." One outlined button with a white border and white uppercase label, "Explore Services", scrolls to the services section. On hover the button fills with antique gold and its label turns white-to-dark over the standard 400ms colour transition; do not add scaling, shadows that grow, or arrow slides, none of which were recorded.

The hero has no video, no carousel, no scroll indicator arrow, and no statistics row. On mobile the hero remains a tall band with the heading stepping down in size, the supporting sentence wrapping to three or four lines, and the button full-width within comfortable side margins. The placeholder caption stays visible inside the image area in small bronze text on a translucent sand chip in one corner, so reviewers can tell it is a placeholder without breaking the composition.

## §4 Services introduction

Below the hero, a white section with tall padding introduces the offering. A centred eyebrow in gold uppercase reads "What We Do". The section heading in serif, around 32px, reads "Our Services". A sub-heading line in italic serif reads "Everything Handled, Nothing Fussed Over". Two short centred paragraphs in 16–18px charcoal explain, in invented copy, that the fictional team delivers, installs, and removes peaked canvas marquees with timber poles, clear or canvas walls, festoon and pendant lighting, dance floors, and trestle furniture, and that they handle site visits, floor plans, and weather contingencies so hosts can relax. Keep the column narrow, roughly 680px maximum, so lines stay short and editorial.

Beneath the paragraphs, three service columns sit side by side on desktop: "Weddings", "Private Parties", and "Corporate Events". Each column has a small photographic placeholder in a 3:2 ratio (`[Photo: ceremony aisle beneath canvas peaks]`, `[Photo: birthday long-table dinner under festoon lights]`, `[Photo: company garden party with standing tables]`), a serif title around 22px, two sentences of invented description, and a text link "Learn More" in bronze with an underline offset. The columns have no card borders, no shadows, and no background fill; separation comes from white space alone. Hovering a column title or link eases its colour to antique gold over 400ms. The photographic placeholders do not zoom, lift, or reveal overlays on hover, because no such motion was recorded. On tablet widths the three columns become one column of three stacked blocks, or a two-plus-one arrangement if space is tight; on mobile they stack full-width with the placeholder above each title. A centred outlined button under the columns, "Learn More About Services", links to `https://canvasmeadow.example/services`.

## §5 Testimonials

A wide band with a pale sand background (`#E4D9BC`) holds rotating testimonials. A centred eyebrow reads "Kind Words". The band contains a slideshow of three invented quotations, one visible at a time, set in large italic serif around 28–30px in warm brown, with the speaker attribution beneath in letterspaced uppercase sans at 14px: for example, "The marquee glowed like a lantern and our guests danced until the stars came out." — Priya and Daniel, married at Fern Gully Farm; "Setup was invisible, the lighting was perfect, and pack-down happened while we slept." — Marcus T., fortieth birthday at Larkspur Hall; "Our end-of-year party finally felt like a celebration instead of a conference." — Events team, Northbridge Studio. All names and venues are fictional.

Slides cross-fade: the outgoing slide's opacity animates over 1300ms with a `cubic-bezier(0.64, 0, 0.78, 0)` curve while the incoming slide's opacity animates over 1300ms with a `cubic-bezier(0.22, 1, 0.36, 1)` curve, producing a slow, soft dissolve with no sliding, scaling, or parallax. Previous and next arrow buttons sit at the left and right edges of the band on desktop and beneath the quotation on mobile. Circular indicator dots under the quotation show position; the active dot is antique gold, inactive dots are khaki outline. Auto-advance, if implemented, must pause on hover, focus, and touch, and must be disabled under reduced-motion; the advance interval itself was not recorded, so choose a calm interval and document it in code comments rather than presenting it as measured. A short centred paragraph above the slideshow invites visitors to browse reviews and notes that the team has helped create weddings, parties, and corporate gatherings across the fictional valley, ending with an invitation to make lasting memories. Keep that paragraph in plain body text, not in a card.

## §6 Gallery invitation

A white section invites visitors into the gallery. The heading in serif reads "Gallery", with an italic sub-heading "Moments Worth Keeping". A row of three photographic placeholders in portrait-leaning ratios shows celebration scenes: `[Photo: bride and groom exiting the marquee between rows of guests]`, `[Photo: detail of timber poles, canvas peaks, and hanging pendants]`, `[Photo: night exterior of the glowing marquee across a dark lawn]`. The row spans wider than the text column, with narrow gutters, and each placeholder carries its caption chip. There is no lightbox, no filter bar, no masonry grid, and no hover zoom recorded for these images, so clicking a placeholder does nothing beyond following the section's main button if the whole tile is wrapped in a link; simpler and safer is to leave tiles non-interactive.

Beneath the row, a centred outlined button labelled "View Gallery" links to `https://canvasmeadow.example/gallery`. On mobile the three placeholders stack vertically or become a horizontally swipeable strip with visible partial next tile; stacking is preferred for simplicity and accessibility. Section padding is tall above and below, matching the services section, so the page breathes evenly.

## §7 Contact footer

The footer is a dark warm-brown band (`#3A311C`) with white and sand text, centred. At the top, the wordmark "CANVAS MEADOW" appears again in letterspaced serif with the gold accent. Beneath it, a location line in 16px sans reads "Wattle Creek Valley" — a fictional place, with no street address, postcode, or map. The contact email appears as a mail link, `hello@canvasmeadow.example`, in sand with a gold hover colour over 400ms. A row of small circular social placeholder icons follows, each a simple outlined circle with a generic glyph and an accessible label such as "Instagram (placeholder)", linking to `https://canvasmeadow.example/instagram`; do not draw real brand logos. A prominent outlined button in gold with white uppercase label reads "Get In Touch Now" and links to `https://canvasmeadow.example/contact`. The very bottom line carries a small copyright notice with the fictional brand and the current year, plus placeholder links labelled Privacy and Terms pointing at `.example` addresses. There is no newsletter signup, no sitemap columns, and no embedded map.

A circular back-to-top button appears at the lower-right corner after the visitor scrolls, most noticeably on mobile. Its opacity transitions over 500ms with an ease curve as it appears and disappears, and its position transform transitions over 250ms with an ease curve. The button contains an upward chevron, has an accessible label "Back to top", and scrolls smoothly to the header when activated, instantly under reduced-motion. It must never overlap the footer button on small screens; add bottom padding to the footer if needed.

## §8A Motion Table

Measured motion only. Durations and easings below come from rendered animation capture first, then measured stylesheet values. Anything not listed here was not recorded and must not be invented.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Hover / focus on desktop navigation label | Nav link text | Colour change to antique gold and back | 400ms | ease |
| Hover on service column title or "Learn More" link | Title / link text | Colour change to antique gold and back | 400ms | ease |
| Hover on footer email link | Email text | Colour change to gold and back | 400ms | ease |
| Testimonial slide change | Outgoing slide | Opacity fade out | 1300ms | cubic-bezier(0.64, 0, 0.78, 0) |
| Testimonial slide change | Incoming slide | Opacity fade in | 1300ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Page load / scroll into view on mobile | Content columns and slideshow block | Float-in reveal (rise and fade) | 1200ms | linear |
| Scroll position change | Back-to-top button | Opacity show / hide | 500ms | ease |
| Scroll position change / menu interaction | Back-to-top button and mobile menu elements | Transform shift | 250ms | ease |
| Services drop-down open / close | Drop-down panel | Visibility toggle after a delay, no slide | 0ms with 200ms delay | ease |
| Mobile panel visibility toggle | Menu / overlay elements | Visibility toggle after a delay, no slide | 0ms with 500ms delay | ease |

Exclusions, stated honestly: zero-duration visibility toggles are listed above only so implementers reproduce the delay behaviour; they are not counted as genuine animation. Page-transition pseudo-element animations, brief background-media initialisation animations, and any loader or spinner artefacts are excluded from the genuine motion set and must not be replicated. Hero entrance animation timing, button hover scaling, image hover zoom, parallax scrolling, sticky-header shrink behaviour, accordion motion, and the testimonial auto-advance interval were not recorded; do not invent millisecond values for them. If a hero reveal is desired, reuse the measured 1200ms float-in on mobile only, and leave desktop hero content static on load.

## Responsive

Two viewport behaviours were verified by capture: a desktop layout at 1440×900 with a page height around 3599px, and a mobile layout at 390×844 with a page height around 2828px. Desktop shows the full horizontal navigation with drop-down, three service columns, edge-positioned testimonial arrows, and a three-across gallery row. Mobile shows the hamburger toggle and slide-in menu, stacked service blocks, testimonial controls beneath the quotation, stacked gallery placeholders, float-in reveals on content columns, and the circular back-to-top button. Intermediate tablet widths were not directly verified; implement a sensible single breakpoint range where navigation collapses before labels crowd, service columns stack, and the gallery row wraps, and treat exact intermediate behaviour as implementer's judgement rather than measured fact. Type scales down on mobile: hero heading roughly 36–40px, section headings roughly 26px, testimonial quotation roughly 22px, body text stays 16px. Tap targets are at least 44px tall. Placeholder boxes keep their aspect ratios at all widths, and no horizontal scrolling may occur at 320px width. The header remains visible while scrolling at both sizes; whether it shrinks or gains a shadow on scroll was not recorded, so keep it visually constant.

## What does not exist

There is no pricing, no package comparison table, no availability calendar, no booking form, no cart or checkout, no search, no blog, no news section, no team-member profiles, no frequently-asked-questions accordion, no newsletter form, no pop-up or modal, no cookie or consent banner, no chat widget, no video background, no parallax scrolling, no statistics counters, no client-logo strip, and no map embed. Separate Services, About, Gallery, and Contact pages are navigation destinations only; this specification builds the single landing page and points those links at `.example` placeholders or in-page anchors. Do not invent additional sections to fill space; the page is intentionally short, calm, and brochure-like.

## Build

Build a single static page with semantic landmarks: header with navigation, main containing hero, services, testimonials, and gallery sections, and a footer. Use one stylesheet with custom properties for the seven palette values and the type scale. Implement the services drop-down with a button controlling a panel, opening on hover for pointer users and on click or Enter for keyboard users, closing on Escape and on focus leaving the group. Implement the mobile menu as a dialog-like panel with focus trapping. Implement the testimonial slideshow with the measured 1300ms cross-fade curves, arrow buttons, indicator dots, pause on interaction, and reduced-motion support. Implement float-in reveals on mobile using an intersection observer and the measured 1200ms timing, ensuring content is visible if scripting fails. Implement the back-to-top button with the measured 500ms opacity and 250ms transform transitions. All imagery is placeholder boxes with caption chips and correct aspect ratios. All links use `.example` addresses or in-page anchors. No external fonts, trackers, or third-party embeds are required; use local serif and sans-serif stacks that approximate the measured pairing.

## Verify

Check the finished page at 1440×900 and 390×844. Confirm the header shows the wordmark and, on desktop, all eight navigation items plus the services drop-down, and on mobile only the wordmark and hamburger toggle. Hover each navigation label and confirm the colour eases to gold over about 400ms. Open and close the drop-down by pointer and keyboard. Advance the testimonial slideshow and confirm a slow roughly 1300ms cross-fade with no sliding. On mobile, reload and scroll, confirming content columns float in over about 1200ms and the back-to-top button fades in over about 500ms after scrolling. Confirm every photograph is a labelled placeholder, every link uses an `.example` address or an anchor, no cookie banner or pop-up appears, no prices or forms exist, text never overlaps placeholders, and there is no horizontal scroll at 320px. Enable reduced-motion and confirm reveals and cross-fades become instant. Tab through the whole page and confirm visible focus on every interactive element in a logical order.
