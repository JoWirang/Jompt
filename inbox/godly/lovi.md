---
title: Veluna — A Cosmetologist in Your Pocket
sourceUrl: https://lovi.care
siteType: Landing Page
author: tole
tags: skin, app, scanner, chat, cards
---

# Veluna — A Cosmetologist in Your Pocket

## Role

You are a front-end developer building a long, bright landing page for a fictional skin-scanning app called Veluna. The page sells one idea from several angles: scan your face, learn what your skin needs, get a tailored routine, check products and ingredients for safety, track change over months, and ask an always-available assistant questions in a chat. It is a product page, not a shop: there is no cart, no checkout, and no pricing table. The conversion action everywhere is downloading the mobile app, shown as two store badges in the header and repeated at the close. The design language is soft and clinical at once — white and pale grey surfaces, black text, rounded cards, phone imagery, small labelled chips, and gentle rise-and-fade motion as each section arrives.

## Goal

Recreate the feeling of a friendly medical instrument. A visitor should leave believing three things: the scan is thorough, the recommendations are personal rather than sponsored, and a knowledgeable assistant is awake at all hours. Every section therefore pairs a short, confident headline with a concrete visual proof — a scanning phone, a row of condition chips, a month-by-month photo strip, product cards with fit percentages, a chat transcript with product answers, star-rated reviews, and a board of medical advisers. The page is long, roughly twelve thousand pixels on desktop, and reads as a sequence of self-contained cards and centred headlines rather than dense marketing copy.

## Rules

- Use fictional copy, fictional people, fictional product names, and placeholder media throughout. Links point to placeholders such as https://veluna.example/ and https://download.example/veluna, never to a real store listing, review site, profile, or brand.
- All photography — faces, products, adviser portraits, before-and-after shots — is represented by labelled placeholder panels with a short caption of what belongs there. Do not hotlink real images or logos; brand names in the logo marquee are invented wordmarks set in the page typeface.
- No cookie banner, consent dialog, newsletter popup, marketing overlay, or chat widget of any kind. The chat shown on the page is a static illustrated transcript inside a card, not a live widget.
- Motion is gentle and one-directional: elements rise a short distance and fade in once when they enter the viewport, the hero assembles on load, a scan line loops over the hero phone, and marquee rows drift sideways forever. Nothing bounces repeatedly, flashes, or follows the cursor.
- Respect reduced-motion preferences: disable smooth scrolling, marquee drift, the scan loop, and reveal offsets, leaving content simply present.
- Keep claims modest and fictional. Fit percentages, star ratings, and exam-style boasts are illustrative numbers inside the design, not statements about a real product.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only: pure black `#000` for headlines, body text, the wordmark, and filled buttons; white `#fff` for the page background and card faces; pale cool grey `#f3f3f6` for pill backgrounds, chips, and quiet card fills; hairline grey `#e8e8e8` for dividers and card borders; warm off-white `#f6f5f4` paired with warm charcoal `#292824` for circular icon buttons and soft neutral panels; and a clear sky blue `#0099ff` reserved for inline text links and small interactive accents. Muted text is black at roughly forty-five to fifty-five percent opacity rather than a separate colour, and hairlines may equivalently be black at about seven percent opacity. Photography placeholders may use soft, desaturated skin-adjacent tones described in words only — warm beige, pale rose, muted sage — kept flat and quiet so the black type stays dominant. Do not add gradients as decoration; the only glow allowed is a soft halo behind the chat card.

Type is a clean humanist grotesque sans at regular and medium weights. Display headlines are large, tight, and sentence case: around 64px on a 60px line-height for section headlines on desktop, letter-spacing pulled in by about one pixel, balanced across two lines, usually centred. The hero headline is larger still and may break into stacked lines with one phrase emphasised. Body copy is 16px on a 22px line-height. Card titles sit around 22px on a 24–26px line-height at medium weight. Chips, labels, and captions run 12–14px. The wordmark is a compact custom logotype roughly 76 by 40px in flat black; recreate it as a simple fictional wordmark in those proportions. Text is antialiased, and numerals in fit percentages and ratings use the same family without tabular tricks.

## §2 Header

A slim header spans the top: the wordmark at the left, and at the right two dark store-badge placeholders about 40px tall side by side with a small gap. There is no navigation menu, no pricing link, and no sign-in button — the badges are the only header action. The header sits over the white page with generous side gutters, roughly aligning to a container of about 1104px. On hover, badges and links fade toward half opacity over 200ms with an ease curve; nothing moves or changes colour. The header does not gain a shadow or background on scroll. On mobile the badges shrink and may move below the hero headline as their own centred row, fading and rising in shortly after load.

## §3 Hero: the scan

The hero is centred. A small pale pill label sits above the headline, then the large headline itself, then a stage holding a phone placeholder showing a face-scan interface. The phone is flanked by small floating result cards — a skin-type verdict, a wrinkle score, a focus area — and a tilted scan line sweeps repeatedly across the phone screen. A short sequence of status lines cycles near the phone: scanning in progress, profile ready, tailored routine prepared, with four small product placeholders appearing as the routine. Two tilted product or portrait cards peek from behind the stage at slight angles and drift outward as the visitor begins to scroll. The hero assembles on load rather than appearing all at once; timings are in the motion table. Beneath the stage, a marquee row of invented brand wordmarks drifts sideways in a continuous loop, muted and evenly spaced, as social proof without a heading.

## §4 The promise

A centred statement section follows: two short declarative lines about a comprehensive, in-depth approach to skin health, then a paragraph explaining that the visitor sets goals, builds a best-fit routine, tracks change with the face scanner, and checks cosmetics safety, ending with a line about science-backed answers. Keep this section typographic — no cards, no imagery — with the headline lines large and the paragraph narrow and muted. It acts as a breath between the busy hero and the feature cards.

## §5 Face scan card

The first large feature card presents the face scanner. A headline invites the visitor to see their face in full, a line about examining from all angles, and a wrapping row of small chips naming conditions the scan reports: post-acne spots, wrinkles, inflammatory acne, whiteheads, redness, pigmentation, scars, visible pores, moles, and freckles, each chip with a tiny placeholder icon. A bold statistic line states that more than eleven skin issues are assessed. Scan-result placeholder panels show a forehead and cheek close-up with dotted markers. The card is white or pale grey with a large corner radius, generous padding, and a hairline border. Small ring markers and connector lines may animate in with a springy scale when the card arrives, staggered by a few hundred milliseconds, suggesting measurement points locking onto a face.

## §6 Tracking over time

The next card shows progress tracking: three dated photo placeholders — spring, summer, autumn — above a month ruler running January to December, with the current month emphasised. The headline says the app tracks how skin changes over time. Keep the photos equal in size, aligned in a row on desktop, with small date labels. The ruler is a single line of muted month abbreviations, not an interactive slider; if a marker moves, it does so once on arrival. This card may sit beside or below the scan card in a two-column rhythm, but on mobile everything stacks.

## §7 Better-fit alternatives

A wide card covers product substitution. The headline promises better-fit alternatives, followed by a marquee or row of invented brand wordmarks, then three product recommendation cards labelled by virtue — expert choice, value for money, best rating — each with a product placeholder, invented brand and product name, and a from-price. Beneath, three safety badges state the checks performed, in fictional wording such as non-carcinogenic, non-allergenic, safe to use, each with a small shield or check icon that draws in when revealed. Product cards tilt very slightly, each at a different small angle, and settle with a springy transform when they arrive, staggered by about 80ms.

## §8 Ingredient safety

An ingredients card pairs the headline about seeing the safety of ingredients with three ingredient rows — for example a vitamin-A derivative, a plant-derived emollient, and a vitamin-B3 form — each with a round placeholder swatch, the ingredient name in medium weight, and a one-line plain-language explanation. Rows are separated by hairlines. The tone is educational, not alarming: no red warnings, no scores in alarm colours. A wide soft image placeholder may anchor the bottom or side of this card.

## §9 The assistant chat

The centrepiece is a chat card with a soft glow behind it, headlined as a cosmetologist in your pocket, available around the clock. Inside, a transcript alternates assistant and visitor bubbles: a greeting, a question about how the visitor's skin feels, a cheerful reply with a sun-protection reminder, a visitor asking how to improve an evening routine, and an assistant answer citing the visitor's skin profile and routine, followed by three product recommendation rows each showing a fit percentage in the high eighties or low nineties, an invented product name, and a price. Below the transcript, a line asks what else the assistant can do, three suggestion chips offer example questions, and a claim block states the assistant passed a medical-licensing-style exam benchmark, with small source labels. Chat rows rise and fade in sequence as the card scrolls into view, slightly scaled down at first, like messages arriving. Up and down chevron buttons at the card edge hint at scrolling the transcript; they fade in with the card. The transcript is illustrative and static — no input field that actually sends anything, though a disabled-looking composer bar may be drawn for realism.

## §10 Reviews

A testimonials section headlined for beginners and enthusiasts alike presents a grid or masonry of review cards. Each card carries a five-star row, a verified label, a short bold title, two or three sentences of fictional praise, a first name, and a date; some cards note the source in fictional terms such as an app-store review or a research diary. One card may include a before-and-after placeholder pair. Stars pop in one by one with a 90ms stagger when the section arrives. Keep the cards white with hairline borders and varied heights so the grid feels collected rather than templated. No aggregate score banner, no logos of review platforms.

## §11 Medical board

A section headlined as medically backed by professionals shows five adviser cards: portrait placeholder, fictional name, and credentials line such as medical director and cosmetic chemist, dermatologist, or aesthetic-products developer. Cards are equal width in a row on desktop, wrapping on smaller screens. Portraits are neutral placeholder panels with initials, never real faces. The section is quiet and credential-led; no biography paragraphs, no social links beyond a small placeholder link icon.

## §12 Closing, FAQ, and footer

A closing section asks a direct question about whether the visitor loves the current state of their skin, large and centred, with the store badges repeated beneath. Then an FAQ card lists four questions — what the app is, whether it is safe and secure, whether it is brand-affiliated, and how it is science-backed — each expanding smoothly to a short answer, with a rotating chevron. Only the height animates; text does not fade, avoiding a visible snap. The footer is minimal: the wordmark, a closing line about skin health feeling like self-ritual in fictional wording, small legal placeholder links, and the badges once more if space allows. The footer fades in as a whole when reached.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load | Hero headline block | Fades in while scaling from 0.95 to 1 | 1000ms | linear | CDP |
| Page load, 300ms delay | Hero phone image | Fades in, scales from 0.9, rises 32px | 450ms | linear | CDP |
| Page load, 500ms delay | Hero stage | Fades in while rising 56px | 700ms | linear | CDP |
| Page load, 500ms delay | Store badges (mobile) | Fade in while rising 16px | 500ms | linear | CDP |
| Loop | Scan line on phone | Sweeps diagonally across the screen and fades | 1900ms | linear, infinite | CDP |
| Loop | Brand marquee tracks | Continuous sideways drift; several tracks at different speeds | 10100–441000ms depending on track and viewport | linear, infinite | CDP |
| Scroll into view | Section cards and headlines | Rise about 10px (15px mobile) into place | 400ms | cubic-bezier(0.2, 0.6, 0.35, 1) | CDP |
| Scroll into view | Chat rows and bubbles | Fade in, scale from 0.96, rise 10px | 400ms | ease-out | CDP |
| Scroll into view | Tilted side cards | Slide outward, rotate slightly, fade | 800ms transform, 350ms opacity, up to 100ms delay | cubic-bezier(0.16, 1, 0.3, 1) / ease-out | CDP |
| Scroll into view | Product cards | Settle from a slight tilt with overshoot, staggered 0/80/160ms | 600ms | cubic-bezier(0.3, 1.3, 0.5, 1) | CDP |
| Scroll into view | Scan markers and rings | Scale in with overshoot, delays about 800–1350ms | 400–450ms | cubic-bezier(0.3, 1.7, 0.5, 1) / cubic-bezier(0.3, 1.35, 0.5, 1) | CDP |
| Scroll into view | Safety check icons | Clip-path draw-in, staggered about 950–1150ms | 300ms | ease-out | CDP |
| Scroll into view | Review stars | Pop in one by one, 90ms stagger | 700ms | linear | CDP |
| Scroll into view | Chat chevron buttons | Fade and rise | 350ms | ease | CDP |
| Hover | Links and store badges | Fade toward half opacity | 200ms | ease | CDP |
| Hover | Hero pill label | Fade toward half opacity | 150ms | ease-out | CDP |
| Click | FAQ question | Answer height expands or collapses; chevron rotates | 300ms scaled by distance, minimum 40 percent | ease | Script literal |
| Wheel scroll | Page | Smoothed scrolling, interpolation about 0.2; touch native | not recorded | not recorded | Script literal |
| Reduced motion | Page | Smooth scroll, loops, and reveal offsets disabled | not recorded | not recorded | Script literal |

## Responsive

Below roughly 810px the page becomes a single column with 16px gutters. Section headlines drop to about 36px on a 36px line-height. The hero stacks: pill, headline, badges row, then the phone stage, with floating result cards tucked closer to the phone and tilted side cards sliding less far. Marquee tracks keep drifting at mobile speeds. Feature cards stack full-width; the month ruler may compress or scroll horizontally within its card; product recommendation cards stack; chat bubbles widen to most of the card; review and adviser cards stack one per row. Reveal offsets grow slightly to about 15px. Nothing essential is hidden on mobile — every section present on desktop appears in the same order, and the page remains long, roughly twelve thousand pixels. Between 810px and 1200px the desktop arrangement holds with tighter gutters; two-column card rhythms may collapse to one column before the headline size drops.

## What does not exist

There is no navigation menu, hamburger, search, pricing table, subscription toggle, cart, checkout, sign-in form, email capture, newsletter, blog index, language switcher, dark-mode toggle, cookie banner, consent dialog, marketing popup, announcement bar, live chat widget, video player, audio, map, or loading screen. There are no real brand logos, real product photographs, real faces, real review-platform marks, or real adviser identities. If an element is not named above, it should not be built.

## Build

Build one static page with semantic landmarks: header, main with one section per feature, and footer. Use custom properties for the seven measured colours. Lay out with a centred container around 1104px, cards with large radii and hairline borders, and CSS grid for review and adviser collections. Implement reveals with an intersection observer adding a class that transitions transform and opacity at the measured durations; hero assembly, scan loop, and marquees are CSS keyframe animations at the measured timings. The FAQ uses native disclosure elements enhanced by a small script animating height over 300ms. A small script may add smoothed wheel scrolling with interpolation about 0.2, guarded by reduced-motion checks. All imagery is inline placeholder panels with captions; no external assets, fonts, or scripts from real services. Placeholder addresses use the reserved example domain only.

## Verify

Check desktop and phone widths. Confirm the header has only wordmark and badges; the hero assembles in sequence with a looping scan line; marquees drift continuously; each card rises once on arrival and never re-hides; chat rows arrive in order with fit percentages; stars stagger in; the FAQ expands smoothly without text fading; hover only fades links and badges; reduced-motion settings still the page; keyboard focus is visible; and mobile stacks every section with no horizontal scrolling. Confirm no banner, popup, form, cart, or real brand, face, or product appears anywhere, and every link is a placeholder.
