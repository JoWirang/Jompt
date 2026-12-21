---
title: Diamond Solstice Weekend
sourceUrl: https://beisbolensaltlake.com
siteType: Games & Sports
author: tole
tags: baseball-event, festival-landing, ticket-cards, bold-illustration, bilingual-celebration
---

# Diamond Solstice Weekend

## Role

You are a front-end developer building the single-page event homepage for Diamond Solstice Weekend, a fictional September baseball celebration in the fictional mountain city of Alder Flats. Two fictional visiting clubs, the Coral Bay Comets and the Sierra Verde Vaqueros, play a two-game weekend series at the fictional Sunspire Ballpark, and the page exists to sell that weekend: a sticky ticket bar, a huge illustrated hero, an introduction to the two clubs, two date ticket cards plus a suite card, an event-details control, a three-column celebration section, dancer artwork, a sponsor grid and a food-themed footer banner. It is one page only. There is no second page, no schedule archive, no roster, no standings, no merchandise shop and no account area.

Add nothing beyond this specification. Every ticket, suite and sponsor control is an inert placeholder link unless this prompt says otherwise; nothing can actually be bought, booked or submitted. All artwork — sun emblem, mountains, skyline, players, dancers, sponsor marks and the food banner — is rendered as labelled placeholder panels, simple drawn shapes and text marks, never as copied illustration or embedded photography.

## Goal

One self-contained page that feels like a festival poster come to life: a bright yellow ground and intro screen, deep purple and navy panels, teal green, hot pink, orange and white, with huge condensed block display type stacked over layered mountain, skyline and player artwork. Supporting text is a rounded, friendly sans-serif. The mood is loud, warm and celebratory, with a bilingual flavour in the headings: English first, then a Spanish echo line. Motion is restrained and honest: ticket controls, cards and sponsor marks respond on hover at one measured timing, while the intro wipe and the artwork parallax carry no recorded timing and therefore render settled and static rather than with invented numbers. Load nothing external, play no audio, and keep the page fully readable with scripting disabled.

## Rules

- Use only the fictional event, city, venue, clubs, sponsors, dates, times, prices and copy written in this prompt. Do not substitute real names, real teams, real venues or real contact details anywhere.
- Keep the palette to the seven measured hex values in the palette section, plus the further colours described in words there. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills.
- Type is described by character only. Do not name or load any proprietary font; use a generic condensed block display stack for headings and a generic rounded sans-serif stack for supporting text.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, suppress every hover lift, scale and brightening transition and show everything settled at once.
- All links point to in-page anchors or to addresses ending in .example. The organiser address is hello@diamond-solstice.example and the group-sales address is groups@diamond-solstice.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: illustrated player cutout mid-swing against a purple sky".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- Counts are fixed: two visiting clubs, two date cards, one suite card, three celebration columns, twelve sponsor marks. Keep them consistent everywhere they repeat.
- The page must stay fully readable with scripting disabled: no intro screen may trap the content behind it, and no hidden dialog may hold information the reader cannot reach another way.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Bright yellow #fec522: the intro screen, the page ground behind the hero edges, ticket-bar accents and sun-emblem rays.
- Hot pink #e31c79: headline accents, the suite card ground, dancer-artwork highlights and call-to-action emphasis.
- Teal #00a1b0: secondary panels, celebration-column accents, flags and sponsor-grid hover companions.
- Orange #fd9805: sun disc, date-card accents, price emphasis and food-banner warmth.
- Deep ink navy #111827: the darkest panel ground, footer ground and primary text on yellow.
- Purple #9b51e0: hero sky band, celebration section ground accents and artwork shading.
- White #fff: primary type on dark and saturated grounds, card grounds and sponsor marks.

Further colours are described in words only and never written as hex: a deep purple-navy used for the largest hero and footer panels, a lime green used sparingly in artwork details and one celebration accent, and soft warm greys for secondary text on light grounds. Placeholder artwork panels use flat fills drawn from the seven measured values and the word-described deep purple-navy and lime, with white or ink labels; do not introduce extra hues for them. Borders are either absent or thick poster-style rules in ink navy or white. Corner rounding is generous on cards and pill-shaped on buttons.

Typography by character: the event title and section headings use a huge condensed block display face — tall, heavy, tightly leaded, stacked in short lines and often uppercase. A second, more decorative display character appears in the bilingual celebration heading, with a hand-painted poster feel. Supporting copy, ticket details and labels use a rounded sans-serif at regular and bold weights with generous line height. Small labels such as dates, first-pitch times and prices are bold, uppercase and widely tracked. Numerals in dates, times and prices align cleanly so the ticket cards read at a glance.

Layout character: a full-bleed poster composition. A sticky ticket bar rides at the top. The hero fills the first screen with stacked display type over layered artwork bands. The introduction sits centred in a narrow measure. Three ticket cards run in a row. The celebration section pairs a bilingual heading with three columns over dancer artwork. A sponsor grid and a food-banner footer close the page. Vertical rhythm is large and sectional, with colour-blocked bands rather than hairline dividers.

## Sticky ticket bar

A bar fixed to the top of the viewport once the page scrolls, and visible from the start above the hero. On the left, the event mark: a small sun disc drawn in orange and yellow beside the stacked words "Diamond Solstice" in condensed display type. In the centre, one line of bold rounded sans-serif naming the fictional venue and weekend: "Sunspire Ballpark · Alder Flats · September 19–20, 2026". On the right, a pill-shaped hot-pink button reading "Get Your Tickets" with a smaller line beside or beneath it: "Starting at $15". The button is an inert placeholder link to tickets@diamond-solstice.example and lifts and scales on hover at the measured timing in the motion table. The bar ground is deep ink navy with white type, so it stays legible over every colour band it crosses. On narrow screens the centre line shortens to the venue and dates only, and the price line moves under the button; the bar never wraps into two rows of controls.

## Hero

A full-screen hero on the bright yellow ground. At the top centre, a sun emblem: a drawn orange disc with short yellow rays and a simple smiling face suggested by two dot eyes and an arc, rendered as shapes, never copied artwork. Beneath it, the event name as the single top heading of the page, stacked in enormous condensed block lines: "DIAMOND" / "SOLSTICE" / "WEEKEND", in deep ink navy with the middle line in hot pink. Under the title, a large statement heading in white on a deep purple-navy band: "Two beloved clubs. One mountain weekend. Every seat singing." Beneath that, a short centred introduction paragraph in ink navy on yellow, in the rounded sans-serif, paraphrasing the invitation: the Coral Bay Comets and the Sierra Verde Vaqueros bring their rivalry, their bands and their best food to Alder Flats for two September evenings, and the whole city is invited to the party around the games.

Behind and below the type, layered artwork bands fill the lower hero: a purple mountain ridge silhouette, a teal city skyline strip with tiny lit windows, and two large player cutout placeholder panels — one labelled "Placeholder: illustrated batter mid-swing, teal and pink uniform" on the left, one labelled "Placeholder: illustrated pitcher in wind-up, orange and purple uniform" on the right — flanking a central ballpark-gate placeholder panel. Small flag pennants in teal, pink and orange dot the skyline. In the live character of the page the player and dancer cutouts shift gently with parallax as the reader scrolls, and a full-screen yellow intro screen with the sun emblem lingers for several seconds on load before wiping away to this hero; neither effect carries a recorded duration, so in the build there is no intro screen at all and the artwork rests static in its final composed positions. The hero must be complete and readable the instant the page opens.

## Ticket cards

Beneath the introduction, three cards in a row on wide screens, each with generous rounding, a thick ink outline and a flat saturated ground.

The first date card, on teal, reads: a small uppercase label "GAME ONE", a huge condensed date "SAT SEP 19", a line "First pitch 6:35 PM", a line naming the pairing "Comets vs Vaqueros", and a white pill button labelled "Purchase". The second date card, on hot pink, mirrors it: "GAME TWO", "SUN SEP 20", "First pitch 1:05 PM", "Vaqueros vs Comets", and a "Purchase" pill. The third card, on deep ink navy with yellow type, is the suite card: a label "BOTH DAYS", a huge heading "Book a Suite", a short line about a shaded suite, a private attendant and room for sixteen friends, and a yellow pill button labelled "Book Now". Each card also carries a small corner call-to-action anchor — a circular arrow badge in the top-right corner — pointing to the same inert .example address as its pill.

All three cards, both corner badges and the ticket-bar buttons lift slightly and scale up on hover at the single measured timing in the motion table. The purchase and booking controls are inert placeholder links: "Purchase" points to tickets@diamond-solstice.example and "Book Now" to groups@diamond-solstice.example. No seat map, quantity picker, price table or checkout exists anywhere; the only price on the page is the "Starting at $15" line in the ticket bars.

## Event details control

Centred beneath the ticket cards, a single wide pill button on white with an ink outline and bold ink label: "Event Details". In the live character of the page this control opens a bilingual information panel covering the two clubs, the weekend schedule and a children's clinic; that expansion was not reliably observed and carries no recorded timing, so in the build the button is static and inert and no hidden dialog is reproduced. Instead, the information it would hold appears openly further down the page inside the celebration columns, so nothing a reader needs is locked behind the control. The button does not change colour, expand or move on hover in the build.

## Celebration section

A deep purple-navy band with white type. At the top, a bilingual heading pair in the decorative display character: a large line "Let's Go Celebrate" and directly beneath it, in hot pink, its Spanish echo "Vamos A Celebrar". A short centred paragraph follows, paraphrasing the invitation: the weekend is as much street fair as ballgame, with music between innings, food from both clubs' home towns and a plaza that stays open after the final out.

Beneath, three columns, each with a small drawn icon disc, a one-word heading in condensed display type and two or three lines of rounded sans-serif:

- "Culture" — plaza stages, roaming brass bands and dancers between innings, plus a morning clinic where kids learn the clubs' favourite drills from visiting coaches.
- "Connection" — shared tables in the outfield plaza, a bilingual host crew, and fan zones where both colours sit side by side rather than apart.
- "Pride" — pennant walls, a home-run derby under the lights on Saturday night, and a Sunday send-off parade around the warning track.

The columns sit over the upper edge of the dancer artwork described next, with the text kept on the solid band so it stays legible. Nothing in this section moves, counts up or reveals on scroll.

## Dancer artwork

A full-bleed artwork band beneath the celebration columns: a wide placeholder panel labelled "Placeholder: illustrated dancers with guitars and roses, pink and teal costumes against a yellow ground", drawn as flat silhouetted figures with guitar shapes and rose discs in the measured palette if shapes are used at all. A narrower wall-art transition strip — a repeating pennant-and-rose pattern band in teal, pink and orange — separates the celebration band from the sponsor grid. In the live character of the page these cutouts share the hero's scroll parallax; with no recorded timing, they rest static in the build.

## Sponsor grid

A white band headed by a small uppercase ink label, "Presented with our neighbours", above a grid of twelve fictional sponsor marks, each a plain text wordmark in the rounded sans-serif or condensed display character, never a copied logo: "Alder Flats Bakery", "Sunspire Credit Union", "Comet Cola", "Vaquero Hot Sauce", "Mountain Milk Co.", "Plaza Radio 98.1", "Golden Hour Grocers", "Rosa's Taqueria", "North Ridge Outfitters", "Fiesta Party Rentals", "Alder Flats Gazette" and "Solstice Solar". The grid runs four across on wide screens. Each mark is an inert placeholder link to a .example address and rests at three-quarter opacity, brightening to full opacity on hover at the measured timing in the motion table; on narrow screens the marks rest at full opacity and the grid steps to two columns. No sponsor tier, description or real brand appears anywhere.

## Footer

A footer on deep ink navy. Across its top, a food banner: a wide placeholder panel labelled "Placeholder: illustrated street-food banner, tacos, elote and paletas in pink, orange and teal", with a bold white line over it reading "Come hungry. Leave singing." Beneath, the organiser mark — the sun disc beside the words "Diamond Solstice Weekend" — and a short line naming the fictional organiser, "A neighbourhood production of the Alder Flats Diamond Society", with the contact address hello@diamond-solstice.example. At the very bottom, the ticket bar repeats in static form: venue and dates on the left, the hot-pink "Get Your Tickets" pill and "Starting at $15" line on the right, lifting and scaling on hover at the same measured timing as the sticky bar. A final small line carries the copyright: "© 2026 Diamond Solstice Weekend. All pennants reserved." There are no social icons, no newsletter field and no link columns.

## §8A Motion Table

Motion is specified exactly where it was measured, and honestly marked not recorded where it was not. Rendered capture timings take priority, then measured stylesheet values, then script literals. A rendered capture at both viewports recorded 41 started animations on desktop and 34 on mobile, every one a 300 ms cubic-bezier(.4, 0, .2, 1) hover transition (transform, opacity, text-shadow, colour and background), confirming the two measured stylesheet hover values below at exact timing. No keyframe animation started in either capture, so the intro wipe, the artwork parallax and the event-details expansion still carry no measured timing anywhere and render settled, static or inert.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Yellow intro screen lingers, then wipes to the hero | Page load | Full-screen intro with sun emblem | not recorded | not recorded | not recorded | The intro was observed lingering for several seconds before wiping away, but no CSS animation, keyframe or script timing for it was measured. The build has no intro screen; the hero is present at once, including with scripting disabled. |
| 2 | Player and dancer cutouts shift with parallax | Scroll | Hero and celebration artwork cutouts | not recorded | not recorded | not recorded | The cutouts were seen shifting on scroll and the artwork carries scroll-range attributes, but no duration or easing was measured. The build renders all artwork static in its composed position. |
| 3 | Ticket buttons and cards lift and scale | Hover | Two ticket-bar buttons, two date cards, suite card and two corner call-to-action badges | 300 ms | not recorded | cubic-bezier(.4, 0, .2, 1) | Measured stylesheet transform transition with a 300 ms duration override on seven elements, all scaling up slightly on hover and the three cards also lifting. Built at exact timing. |
| 4 | Sponsor marks brighten | Hover | Twelve sponsor marks in the grid | 300 ms | not recorded | cubic-bezier(.4, 0, .2, 1) | Measured stylesheet opacity transition with a 300 ms duration override, marks resting at three-quarter opacity and rising to full on hover, applying only above the wide breakpoint. Built at exact timing. |
| 5 | Event details expands the information panel | Activating the Event Details control | Event Details button and information panel | not recorded | not recorded | not recorded | The control could not be reliably activated in observation and no expansion timing was measured. The build renders the button static and inert and prints the information openly in the celebration columns instead. |

No other motion exists. There are no keyframe animations, no scroll reveals, no marquee, no counting numbers, no carousel, no page-transition effect and no cursor follower. A colour transition on the inert Event Details button and a text-shadow hover on call-to-action labels were measured in the stylesheet at the same 300 ms timing but were not separately observed, so neither is built. Anything not listed above rests in its final state from the moment the page loads, and reduced-motion preferences suppress rows 3 and 4 entirely.

## Responsive

Rendered capture measured the page at about 6658 px tall at 1440 by 900 and about 5252 px tall at 390 by 844; intermediate widths were not separately rendered. The measured stylesheet steps at a single wide breakpoint of 900 px, with the wide-screen sponsor opacity transition applying only above it. The stacking rules below are the build instruction for narrow widths, not a verified description of any rendered layout.

At desktop width: the sticky ticket bar holds mark, venue line and ticket button on one row; the hero title stacks in three enormous lines over the mountain, skyline and player bands with the cutouts flanking the centre; the introduction sits in a narrow centred measure; the three ticket cards run in a row; the celebration columns sit three across; the sponsor grid runs four across with marks at three-quarter opacity until hover; the footer banner spans the full width with the repeated ticket bar beneath it.

At mobile width: the ticket bar keeps one row with a shortened centre line; the hero title steps down so each stacked line fits the column and the player cutouts crop to the column width rather than overflowing; the ticket cards stack in one column in date order with the suite card last; the celebration columns stack; the dancer artwork crops to the column; sponsor marks rest at full opacity in two columns; the footer ticket repeat stacks its venue line above its button. Nothing scrolls horizontally at either captured size, and tap targets stay comfortably large.

## What does not exist

- No consent or cookie banner of any kind, and no popup, modal promotion, toast or newsletter prompt.
- No second page, schedule archive, roster, standings, seat map, checkout, account, login or search.
- No working form, file input or submit button; every ticket, suite and sponsor control is an inert placeholder link.
- No hidden information dialog; the Event Details button is static and inert and its information is printed openly.
- No embedded video, audio, map or social feed; all artwork is labelled placeholder panels, drawn shapes and text marks, and no sound ever plays.
- No intro screen in the build, no parallax, no scroll reveals, no marquee and no counting-up statistics.
- No real event, team, venue, sponsor, organiser or contact details anywhere; every name, date and address is the fictional one given in this prompt, and every address ends in .example.
- No price table beyond the single "Starting at $15" line, and no sponsor tiers or descriptions.

## Build

Build one self-contained page with embedded styles and, at most, a small amount of embedded script; the page needs no script at all if the sticky bar and hover transitions are done in styles alone. Load no external fonts, images, scripts or stylesheets. Use a generic condensed block display stack for the title and headings, a generic decorative display stack for the bilingual celebration heading, and a generic rounded sans-serif stack for supporting text. Use only the seven measured hex values plus the deep purple-navy, lime green and soft warm greys described in words; never write those companions as hex. Render the sun emblem, mountains, skyline, players, dancers, sponsor marks and food banner as labelled placeholder panels, simple drawn shapes and text marks in the specified colours. Keep all copy, counts, dates, times and addresses exactly as written in this prompt, including the two clubs, two date cards, one suite card, three celebration columns and twelve sponsor marks. Implement motion rows 3 and 4 at their exact measured 300 ms duration and easing; where a value is not recorded, do not invent one — no intro screen, no parallax, no expansion. Honour reduced-motion preferences by settling everything immediately. Make sure the page is fully readable and correctly laid out with scripting disabled.

## Verify

Check the finished page against this list before calling it done:

- The sticky ticket bar shows the sun mark, "Sunspire Ballpark · Alder Flats · September 19–20, 2026", the "Get Your Tickets" pill and "Starting at $15", and stays legible over every band.
- The hero opens immediately with no intro screen: sun emblem, the stacked "DIAMOND / SOLSTICE / WEEKEND" title, the statement band, the introduction naming the Coral Bay Comets and the Sierra Verde Vaqueros, and the mountain, skyline and player artwork resting static.
- Two date cards read "SAT SEP 19 · First pitch 6:35 PM" and "SUN SEP 20 · First pitch 1:05 PM" with "Purchase" pills, beside the navy suite card reading "Book a Suite" with a "Book Now" pill; cards, corner badges and ticket buttons lift and scale over 300 ms on hover.
- The "Event Details" button sits centred beneath the cards, static and inert, with no dialog behind it.
- The celebration band shows "Let's Go Celebrate" over "Vamos A Celebrar" and the Culture, Connection and Pride columns, followed by the dancer artwork band and pennant transition strip.
- Twelve fictional sponsor marks rest at three-quarter opacity on wide screens and brighten to full over 300 ms on hover, resting at full opacity in two columns on narrow screens.
- The footer shows the food banner with "Come hungry. Leave singing.", the organiser mark and address, the repeated ticket bar and the copyright line.
- No intro wipe, parallax, reveal, marquee or other unlisted motion exists, and reduced-motion preferences settle everything at once.
- At wide and narrow widths the layout follows the responsive section's stacking rules, with cards and columns stacking on narrow screens and no horizontal scrolling; matching the captured desktop and phone page heights.
- No banner, popup, chat widget, working form, hidden dialog, embedded media or external request exists anywhere on the page, and every address ends in .example.
