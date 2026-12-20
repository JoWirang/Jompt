---
title: Kerbside & Co
sourceUrl: https://andfriends.soccer/
siteType: Games & Sports
author: tole
tags: soccer-archive, community-teams, team-list, photo-strip, pill-navigation
---

# Kerbside & Co

## Role

You are a front-end developer building the website of Kerbside & Co, a digital archive that documents and celebrates the underground and overground soccer scene of the fictional city of Millhaven. The build has two views. The homepage opens with a giant bright-yellow bubble-style logo centred on a pale off-white page and a row of oval slogan pills along the bottom, then a sticky top bar with a small yellow logo and three oval pill buttons, a large serif statement with a red megaphone illustration and tilted photographs, a long list of ten team names in very large condensed capitals where the active name stands at full strength while the others rest faded, and a footer with the yellow logo, a credit line, an email address, and three small partner names. The second view is an about page: the same top bar, a horizontal strip of four photographs, the same large statement with four supporting sentences, a single teams button, and the same footer. There is no shop, checkout, account system, fixture list, league table, ticket booking, or contact form in the build, and no real photography is loaded: every photograph and illustration is a labelled placeholder box.

## Goal

The site should feel like a hand-pasted poster wall for a neighbourhood soccer scene: cheerful, loud in exactly one colour, and otherwise quiet. The ground is pale off-white, the logo is a huge rounded bubble wordmark in bright yellow, the text is black, and small bursts of pink, red, blue, green, and orange live only inside the photograph placeholders, their coloured borders, and one red megaphone. Type does the showing off in three voices: heavy rounded bubble lettering for the logo and pill buttons, a large elegant serif for the statement with four words picked out in italics, and tall condensed bold capitals for the team names, one per line, large enough to fill the width of the screen. Motion is quick and practical rather than decorative. Pill buttons swap their colours in a fast colour transition when hovered, team names fade between a pale resting state and full black strength as the active name changes, and everything else — the slogan pill row, the photograph strip, the sticky bar — rests still. Nothing marquees endlessly, bounces, spins, parallaxes, or loops.

## Rules

- Use only the fictional archive name, city, team names, partner names, email address, and copy written in this prompt. Invent no further teams, partners, venues, sponsors, fixtures, or contact details.
- Keep the palette to the single measured hex value in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, badges, and placeholder fills; every other colour is described in words only and set as a named colour word or as black or white at partial opacity, never as a new hex value.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state, or change it instantly, with no invented timing.
- The slogan pill row along the bottom of the hero and the photograph strip on the about view are static rows. No automatic sideways movement is built, because no such motion was recorded.
- The team photograph card appears and disappears instantly with the active team name. No timed pop, scale, or fade is built for the card itself, because its timing was never recorded; only the team name opacity fade is timed.
- Every photograph and illustration is a labelled placeholder box. No real media is loaded, and no placeholder is given a photographic texture, gradient scene, or invented detail beyond its flat named-colour field and label.
- The working controls are the teams and about pills, which move between the team list and the about view, the team names themselves as focusable items, and, at small widths, the menu button and the overlay it opens. The sign-up pill and every footer and social label are inert, because no destination for them was verified.
- Respect reduced-motion preferences: under reduced motion the pill colour swap and the team name opacity fade change instantly, and every row, card, and overlay rests in its settled state.
- No banner, chat widget, award badge, or consent prompt appears anywhere on either view. The small-screen menu overlay is the only overlay.

# Replica Specification

## §1 Palette and type

Measured colours, and only this one hex value:

- Bright yellow #eaff00: the measured yellow of the giant bubble logo, the small logo in the top bar, the footer logo, and two of the three nav pills. It is a near-fluorescent yellow-green, and it is the only saturated colour used for interface elements.

Only one hex value was confidently measured, so every other colour is described in words only: pale off-white with a hint of grey for the page background; black for all text, for one of the three nav pills, and for the footer text; white for the hovered state of a yellow pill and for placeholder labels where they need it; pale grey for the resting appearance of inactive team names, achieved in the build by holding black text at low opacity rather than by a separate grey; pink for the small circular badge at the corner of a team photograph card; green, blue, and orange for the borders of particular team photograph cards; red for the megaphone illustration beside the statement; and pink, red, blue, green, and orange again inside the photograph placeholders, where striped shirts, posters, collages, and scarves carry the colour. The overall impression is a pale poster wall, one shout of yellow, black lettering, and small confetti-like colour accents that never spread into the interface. Placeholder boxes use flat named-colour fields in the tones named in their labels, never new hex values.

Typography by character only, never by name. The logo and the pill buttons use a heavy, rounded, bubble-style sans with soft inflated letterforms and no sharp corners; the giant hero logo is the largest element on the site and reads as a single cheerful blob of a word. The statement uses a large, elegant serif at a size closer to a headline than to body copy, with the words "archive", "celebrates", "underground", and "overground" set in italics inside otherwise upright text, and the four supporting sentences continue in the same serif voice at a smaller size. The team names use tall, condensed, bold sans-style capitals, one name per line, set very large so that the longest names nearly span the page width, with tight line spacing so the list reads as one stacked poster. Footer text, partner names, and the social label are small and plain. Nothing else competes with these three voices.

## Homepage hero

The homepage opens on the pale off-white ground with one element in the middle of the first screen: the giant bright-yellow bubble logo, reading exactly "kerbside&co", centred, in the heavy rounded lettering described in the palette section, large enough to dominate the viewport. There is no headline, subheading, paragraph, button, or photograph in the hero; the logo carries the whole first screen on its own. Along the bottom of the hero sits a row of oval slogan pills, repeating three slogans in this exact order:

- "NO OWNERS"
- "NO FUSS"
- "NO GRASS"

The pills are oval, outlined, and set in the same rounded bubble lettering at a small size, repeated across the width of the screen so the row reads as a chant. The row looks as though it might travel sideways, but no automatic movement was recorded, so in the build it is a static row, clipped cleanly at the edges of the screen, with no arrows, dots, or controls. The hero rests settled from the first moment; no entrance animation is built, because none was recorded on load.

## Sticky top bar

Once the visitor scrolls past the hero, a small sticky top bar holds at the top of the screen. On the left sits the small yellow bubble logo, reading exactly "kerbside&co". On the right sit three oval pill buttons in this exact order:

- "TEAMS"
- "ABOUT"
- "SIGN UP"

Two of the pills have a bright-yellow background with black text, and one pill is black with pale text; as a build decision, because the exact assignment was not recorded, "TEAMS" and "SIGN UP" are the yellow pills and "ABOUT" is the black pill. Choosing "TEAMS" moves to the team list on the homepage, and choosing "ABOUT" moves to the about view. The "SIGN UP" pill is inert, because its destination was never verified. Hovering or focusing a pill swaps its colours — a yellow pill becomes white with black text, and the black pill lightens in the same spirit — over the fast colour timing in the motion table, and the colours swap back when the pointer leaves. The bar itself appears on scrolling and then stays; no timed entrance for the bar was recorded, so it is built as a sticky bar resting in its final visible state once the hero has passed. The same top bar, with the same logo and pills, opens the about view.

## Statement

Below the hero, on the pale ground, sits the statement block. The statement is set in the large elegant serif, reading exactly: "kerbside&co is a digital archive that documents and celebrates the teeming underground—and overground—soccer scene in Millhaven." Inside it, the words "archive", "celebrates", "underground", and "overground" are set in italics; every other word is upright. The statement is followed by four sentences in the same serif voice at a smaller size, in this exact order:

1. "In a city of millions, amidst chaotic and divided times, the pitch is where we come together."
2. "From pickup games in the park to organised leagues, there is something for everyone."
3. "We are here to make sure none of it gets lost. Soccer has a history here, and a future."
4. "Let us show the world how Millhaven really plays."

Beneath the sentences sits a single social label, reading exactly "INSTAGRAM", in small plain capitals; it is inert text and opens nothing. With the statement sit two kinds of placeholder: a red megaphone illustration, built as a labelled placeholder box reading "Placeholder: red megaphone illustration", and tilted photograph placeholders, built as labelled boxes reading "Placeholder: tilted photograph of a pickup game" and "Placeholder: tilted photograph of players celebrating", each resting at a slight angle against the text, like prints pinned to a board. The exact number and angle of the tilted photographs were not recorded, so two placeholders at a gentle tilt are a build decision. The statement block rests still; no reveal animation was recorded for it.

## Team list

Below the statement, the homepage carries the team list: ten team names, one per line, in tall condensed bold capitals at very large size, in this exact order:

1. "Northgate Women FC"
2. "FC Eastvale"
3. "Harbour Wolves"
4. "Eastbank"
5. "Tribridge"
6. "Red Quay"
7. "The Neighbours"
8. "The Night Runners"
9. "Market Street Soccer Club"
10. "West End Diner"

At rest, every name sits pale, held at low opacity so the list reads as a faint stacked poster. One name at a time is active — the name nearest the centre of the screen as the list is scrolled, or the name being hovered or focused — and the active name stands at full strength in solid black while the others stay pale. The change between pale and full strength is an opacity fade over the timing in the motion table, in both directions, so scrolling through the list feels like a spotlight travelling down the names. With the active name, a small rectangular photograph card appears over or just above the name, built as a labelled placeholder box reading "Placeholder: team photograph" with a coloured border and a small pink circular badge at one corner. The border colours recorded for particular teams are green for "Northgate Women FC", blue for "Tribridge", and orange for "West End Diner"; the border colours of the remaining seven cards were not recorded, so as a build decision those seven cards carry a black border. The card appears and disappears instantly as the active name changes, with no timed pop or fade of its own, and it vanishes when attention moves away from the list, for example to the top bar. The names are focusable so the same spotlight works from the keyboard, and choosing a name does nothing further; there are no team pages, profiles, or fixtures behind the list.

## Footer

Both views close with the same footer on the pale ground. It carries the yellow bubble logo, reading exactly "kerbside&co", the credit line reading exactly "A Touchline Project ©kerbside&co", the email address reading exactly "hello@kerbsideandco.example", and three small partner names in this exact order:

- "Millhaven Sunday League"
- "Kit Room"
- "Touchline"

The partner names are small plain text labels standing in for small partner logos; they are inert and open nothing, as is the email address, which is shown as text only. There is no newsletter field, address block, legal menu, or social row in the footer beyond these lines.

## About view

The about view opens with the same sticky top bar: the small yellow "kerbside&co" logo on the left and the "TEAMS", "ABOUT", and "SIGN UP" pills on the right, with the same hover colour swap. Below the bar sits a horizontal strip of four photographs, built as labelled placeholder boxes in this exact order:

1. "Placeholder: a person in a teal striped shirt beside a minibus"
2. "Placeholder: a yellow poster being pasted onto railings"
3. "Placeholder: a collage reading Tell us your story, with noodles and a red bus"
4. "Placeholder: kerbside&co scarves laid out on grass"

The strip looks as though it might travel sideways on its own, but no automatic movement was recorded, so in the build it is a static row of four placeholders, clipped cleanly at the edges of the screen, with no arrows, dots, or controls. Below the strip, the about view repeats the statement as its heading, reading exactly: "kerbside&co is a digital archive that documents and celebrates the teeming underground—and overground—soccer scene in Millhaven.", with "archive", "celebrates", "underground", and "overground" in italics, followed by the same four sentences in the same order:

1. "In a city of millions, amidst chaotic and divided times, the pitch is where we come together."
2. "From pickup games in the park to organised leagues, there is something for everyone."
3. "We are here to make sure none of it gets lost. Soccer has a history here, and a future."
4. "Let us show the world how Millhaven really plays."

Below the sentences sits a single oval pill button reading exactly "TEAMS", in the rounded bubble lettering, which returns the visitor to the team list on the homepage and carries the same hover colour swap as the top bar pills. The about view then closes with the same footer as the homepage: the yellow logo, "A Touchline Project ©kerbside&co", "hello@kerbsideandco.example", and the partner names "Millhaven Sunday League", "Kit Room", and "Touchline".

## Small-screen menu

At small widths the three top bar pills give way to a menu button at the top right, beside the small yellow logo. The button was present and was chosen during the small-screen capture, but no timing and no overlay copy were recorded for it, so as a build decision the button is a small oval pill reading "Menu" in the rounded bubble lettering, and choosing it opens a plain overlay on the pale ground carrying the same three pills — "TEAMS", "ABOUT", and "SIGN UP" — stacked in order, with "TEAMS" and "ABOUT" working as they do in the top bar and "SIGN UP" inert. The overlay opens and closes instantly, with no timed entrance, because none was recorded. At desktop width there is no menu button and no overlay; the three pills are always visible in the top bar.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling through the homepage, hovering links and controls at each scroll step, and choosing the non-anchor buttons. On desktop, 482 animations were recorded as started and 24 as cancelled; on mobile, 14 were recorded as started and 14 as cancelled. The desktop page measured 8059 px tall and the mobile page 3253 px tall. No capture errors and no navigation timeouts occurred at either size, and no scripted animations were present after load, after scrolling, or at the end of either pass: every recorded animation was a stylesheet transition, and no keyframe animation fired at either size. The headline findings against the earlier stylesheet-only table, in which every cell was not recorded because the measured durations were pooled framework utilities, are threefold. First, the nav pill hover colour swap is now assigned: colour, background-colour, and border-colour transitions of 150 ms with cubic-bezier(0.4, 0, 0.2, 1) fired again and again on the pill buttons during the hover pass, with the background-colour transition recorded 82 times and the colour and border transitions 55 times each; the handful of much shorter recordings, around 5 ms, are those same transitions interrupted as the pointer left early, not separate timings. Second, the team list spotlight is now assigned and explained: team names fade in opacity over 200 ms with cubic-bezier(0, 0, 0.2, 1), recorded 53 times at full length on desktop and 14 times on mobile, and sampling showed the names resting at an opacity of 0.2 and rising to full opacity when active, so the pale resting state is faded black rather than a separate grey. The shorter opacity recordings between about 53 ms and about 199 ms are the same fade interrupted or reversed mid-travel, and the cancellations at both sizes are mostly those interruptions. Third, several things still produced no animation events and remain not recorded: the slogan pill row and the about photograph strip never moved on their own, the team photograph card produced no timed animation, the sticky top bar produced no entrance timing, the small-screen menu button was chosen on mobile but no overlay timing was recorded, and no load animation fired. The pooled 300 ms utility duration found in the stylesheet never fired in either capture, so it is not built as live motion. The about view itself was not captured rendered at either size, so its strip and statement timings rest on the earlier observation alone.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Nav pill colour swap | Hover or focus | The "TEAMS", "ABOUT", and "SIGN UP" pills, and the about view "TEAMS" button | Colour, background-colour, and border-colour swap together; a yellow pill becomes white with black text and swaps back when the pointer leaves; background-colour recorded 82 times, colour and border colours 55 times each, with interrupted swaps of about 5 ms | 150 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Colour properties only; one iteration | Measured in rendered capture on desktop; built |
| Team name spotlight fade | Scroll position, hover, or focus | Each team name in the list | Opacity rises from a resting 0.2 to full opacity for the active name and falls back for the others; recorded 53 times at full length on desktop and 14 times on mobile, with interrupted fades between about 53 ms and about 199 ms | 200 ms | 0 ms | cubic-bezier(0, 0, 0.2, 1) | Opacity only; one iteration | Measured in rendered capture on both viewports; built |
| Team photograph card | Active team name changing | The small rectangular card with a coloured border and a pink circular badge | The card appears over or above the active name and disappears when attention moves away; it was observed to come and go fast, under half a second | Not recorded | Not recorded | Not recorded | Not recorded | Observed earlier, no animation events recorded; built appearing and disappearing instantly with the active name |
| Slogan pill row motion | Automatic, on load or scroll | The oval slogan pill row along the bottom of the hero | The row looks like a sideways-travelling strip, but no movement and no keyframe animation were recorded | Not recorded | Not recorded | Not recorded | Not recorded | Not verified; built as a static row |
| About photograph strip motion | Automatic, on load or scroll | The horizontal photograph strip on the about view | The strip looks like a sideways-travelling strip, but no movement was observed and the about view was not captured rendered | Not recorded | Not recorded | Not recorded | Not recorded | Not verified; built as a static row |
| Sticky top bar appearance | Scroll | The small sticky top bar with logo and pills | The bar appears once the hero is scrolled past and then stays | Not recorded | Not recorded | Not recorded | Not recorded | Observed; built as a sticky bar in its final visible state |
| Small-screen menu overlay | Choosing the menu button, small widths only | The menu overlay carrying the three pills | The button was present and chosen during the mobile capture, but no overlay timing or copy was recorded | Not recorded | Not recorded | Not recorded | Not recorded | Button observed on mobile; built opening and closing instantly, copy repeated from the top bar as a build decision |
| Load entrance | Load or reload | The whole homepage | No scripted animation was present after load and no load animation fired; the page rests settled | Not recorded | Not recorded | Not recorded | Not recorded | Nothing recorded; built settled and visible |
| Pooled utility duration | Unknown | Unknown | A 300 ms transition duration exists among the stylesheet utilities but never fired in either capture | 300 ms | Not recorded | Not recorded | Not recorded | Measured stylesheet value, never recorded live; not built |

No other motion exists in the build: no marquee, no carousel autoplay, no parallax, no counter animation, no hover lift or shadow on the pills or cards, and no endless loop of any kind. The kinetic character is a poster wall that mostly rests still, with pill colours swapping quickly under the pointer and a spotlight of full-strength black travelling down a pale list of team names as the visitor scrolls.

## Responsive

The homepage was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile, while the earlier observation covered one desktop viewport only and the about view was not captured at either size, so small-screen arrangement beyond the recorded facts below is a build decision. Recorded facts: the page measured 8059 px tall on desktop and 3253 px tall on mobile; the team name opacity fade of 200 ms with cubic-bezier(0, 0, 0.2, 1) runs at both sizes, with names resting at an opacity of 0.2; at mobile width a menu button sits at the top right in place of the three pills and was chosen during the capture, though no overlay timing was recorded; and the 150 ms pill colour swap was recorded on desktop only, where hovering applies. Build decisions for narrow screens: keep the giant yellow logo centred and scaled to fit the width without wrapping, with the slogan pill row static along the bottom of the hero and clipped at the edges; keep the small logo at the top left of the sticky bar and the "Menu" button at the top right, opening the instant overlay with the three pills stacked; let the statement and its four sentences stack in one column with the megaphone and tilted photograph placeholders resting below the text rather than beside it; keep the ten team names one per line at a size where the longest name still fits the width, with the photograph card appearing above the active name and never pushing the list sideways; on the about view, let the four photograph placeholders rest in a static row that can be scrolled sideways by hand, then the statement, sentences, and "TEAMS" button stacked in one column; and keep every timing recorded at mobile width identical, with the pill colour swap applying on focus and tap states. Nothing scrolls horizontally except the about photograph strip when moved by hand.

## What does not exist

- No automatic sideways movement of the slogan pill row or the about photograph strip; both are static rows with no arrows, dots, or controls.
- No timed pop, scale, or fade for the team photograph card; it appears and disappears instantly with the active name.
- No team pages, profiles, fixtures, league tables, results, or player information behind the team list.
- No destination behind the "SIGN UP" pill; it is inert, and no sign-up form exists anywhere in the build.
- No working external links; the social label, partner names, and email address are inert text, and the only address is an example address.
- No load entrance, hero reveal, or statement reveal animation; both views render settled and visible.
- No marquee, carousel autoplay, parallax, counter animation, or endless loop anywhere.
- No shop, checkout, account, ticket booking, newsletter field, or comment system.
- No real photography or illustration; every image is a labelled placeholder box with a flat named-colour field.
- No banner, chat widget, award badge, or consent prompt; the small-screen menu overlay is the only overlay.
- No second saturated interface colour; bright yellow is the only accent outside the placeholders and card borders.

## Build

Build one self-contained page with two views and no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic heavy rounded sans stack for the logo and pills, a generic elegant serif stack for the statement and its sentences, and a generic tall condensed bold sans stack for the team names. Use the single measured hex value for the yellow logo and yellow pills, and describe pale off-white, black, white, pink, red, blue, green, and orange in words. Lay out the homepage in exact order: the hero with the giant centred yellow "kerbside&co" logo and the static oval slogan pill row along the bottom repeating "NO OWNERS", "NO FUSS", and "NO GRASS"; the sticky top bar with the small yellow logo and the "TEAMS", "ABOUT", and "SIGN UP" pills, two yellow and one black, swapping colours on hover or focus over 150 ms with cubic-bezier(0.4, 0, 0.2, 1); the statement "kerbside&co is a digital archive that documents and celebrates the teeming underground—and overground—soccer scene in Millhaven." in large serif with "archive", "celebrates", "underground", and "overground" in italics, the four sentences exactly as specified, the inert "INSTAGRAM" label, the red megaphone placeholder, and the two tilted photograph placeholders; the team list of ten names in exact order — "Northgate Women FC", "FC Eastvale", "Harbour Wolves", "Eastbank", "Tribridge", "Red Quay", "The Neighbours", "The Night Runners", "Market Street Soccer Club", "West End Diner" — resting at an opacity of 0.2, with the active name fading to full opacity over 200 ms with cubic-bezier(0, 0, 0.2, 1) and its photograph card, coloured border, and pink circular badge appearing instantly above it, green-bordered for "Northgate Women FC", blue for "Tribridge", orange for "West End Diner", and black for the rest; and the footer with the yellow logo, "A Touchline Project ©kerbside&co", "hello@kerbsideandco.example", and the partner names "Millhaven Sunday League", "Kit Room", and "Touchline" as inert labels. Choosing "ABOUT" moves to the about view: the same top bar, the static strip of four photograph placeholders exactly as labelled, the same statement and four sentences, the oval "TEAMS" button returning to the team list with the same 150 ms colour swap, and the same footer. At small widths, replace the three pills with the "Menu" button opening an instant overlay with the three pills stacked. Under reduced motion, swap pill colours and team name opacity instantly and rest every row, card, and overlay settled.

## Verify

- The homepage opens at 1440 by 900 and at 390 by 844 with the giant centred yellow "kerbside&co" logo and the static slogan pill row repeating "NO OWNERS", "NO FUSS", and "NO GRASS" along the bottom, with no movement in the row.
- Scrolling past the hero brings in the sticky top bar with the small yellow logo and the "TEAMS", "ABOUT", and "SIGN UP" pills, and hovering or focusing a pill swaps its colours over 150 ms and swaps them back on leaving.
- The statement reads exactly as specified in large serif with "archive", "celebrates", "underground", and "overground" in italics, followed by the four sentences, the inert "INSTAGRAM" label, the red megaphone placeholder, and the tilted photograph placeholders.
- The ten team names appear one per line in exact order, resting pale at an opacity of 0.2, and scrolling, hovering, or focusing brings one name at a time to full black over a 200 ms opacity fade while the others stay pale.
- The active name carries its photograph card instantly above it, with a pink circular badge and a green border for "Northgate Women FC", blue for "Tribridge", orange for "West End Diner", and black for the remaining teams, and the card vanishes when attention moves to the top bar.
- Choosing "ABOUT" shows the about view with the same top bar, the static strip of four labelled photograph placeholders in exact order, the same statement and sentences, and the "TEAMS" button returning to the team list.
- Both footers show the yellow logo, "A Touchline Project ©kerbside&co", "hello@kerbsideandco.example", and the three partner names as inert labels, and the "SIGN UP" pill does nothing anywhere.
- At 390 by 844 the "Menu" button opens the overlay instantly with the three pills stacked, and closing it is instant.
- No marquee movement, load entrance, timed card pop, banner, consent prompt, working external link, or real photograph appears anywhere.
- Under reduced motion, pill colours and team name opacity change instantly and every row, card, and overlay rests settled.
