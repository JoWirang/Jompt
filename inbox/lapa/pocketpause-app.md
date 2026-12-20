---
title: PocketPause
sourceUrl: https://detach-app.de/
siteType: App Landing
author: tole
tags: screen-time, digital-wellbeing, phone-mockups, neo-brutalist, review-marquee
---

# PocketPause

## Role

You are a front-end developer building a one-page marketing site for PocketPause, a fictional screen-time app that helps people put firm, friendly fences around the apps that eat their day. The page is a warm, playful, sticker-book landing page: a sticky top bar, a hero with tilted phone mockups and store buttons, a statistics band with oversized figures, five illustrated benefit cards, five numbered how-it-works steps each paired with a phone screen, a three-way comparison of approaches, a horizontally scrolling strip of customer review cards with star ratings and side arrows, a closed FAQ accordion, a final download call-to-action, a footer with a newsletter link and legal links, and — below the landing sections — an about block with a photo-led hero, a founders' story, team portraits, company values, press quotes, and a closing call-to-action. Everything named on the page is invented for this build: the product, the mascot, the people, the reviewers, the statistics, and every line of copy. Add nothing beyond this specification: no pricing table, no blog, no login, no chat widget, and no banner of any kind.

## Goal

One self-contained page that feels like a cheerful paper poster brought to life: a warm cream ground, pale peach, mint, and sky-blue panels, loud amber and teal accents, thick dark outlines around almost every card and button, and hard offset shadows with no blur, so panels look like cut-out stickers pasted slightly askew. Headings are huge, bold, and rounded; body text stays small and plain; a few handwritten-style labels are scribbled in the margins. The only continuous motion is the review-card track gliding sideways on a long linear loop; everything else is calm, with short measured transitions on cards, buttons, and the FAQ arrows where this specification records them, and honest stillness where a duration was not recorded. All photography, illustration, and phone screens are labelled placeholder boxes — nothing external is loaded, no audio plays, and no real brand, person, or product is referenced anywhere.

## Rules

- Use only the fictional product name, mascot, people, reviewers, statistics, and copy written in this prompt. Never substitute a real app, store, company, or person.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. The warm cream ground, the strong red accent, and any other tone not in that list are described in words only and mixed from the measured colours at partial opacity, or carried by label text alone.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for a hero entrance, a scroll reveal, the review arrows, or an accordion answer opening beyond the recorded arrow rotation.
- Respect reduced-motion preferences: when reduced motion is requested, the review track rests still with its cards readable in a scrollable row, and every transition in the motion table is removed.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@pocketpause.example and the newsletter link points to news@pocketpause.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: phone screen showing today's unlock count".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, in any language, and no small floating consent icon either.
- The newsletter entry in the footer is a plain link, never an inline form. There is no form anywhere on the page.
- Store buttons are inert labelled buttons; they do not link to any real store.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Deep aubergine ink #1c083b: the near-black violet used for headings, body text, the thick outlines around cards and buttons, and the hard offset shadows.
- Pale mint #adf7db: the active navigation pill, several benefit-card panels, and quiet highlight fields behind statistics.
- Sky blue #a5e8ff: feature panels, phone-screen placeholder fields, and the comparison column for the product itself.
- Amber #ffb800: the primary download buttons, star ratings, numbered step badges, and loud accent stickers.
- Pale peach #ffcb90: warm panels behind the hero phones and the statistics band.
- Pale lemon #ffee90: handwritten-label highlights, FAQ panels, and small sticker accents.
- Teal #06bab3: secondary buttons, links on light ground, and one benefit-card panel.

The warm cream page ground, the strong red accent, and the mid green seen in illustration areas are not carried by measured hex values in this list: render the ground by mixing pale peach and pale lemon at low opacity over white described in words, and let red or green appear only inside placeholder label text or as opacity mixes of amber and teal. Never introduce a cream, red, or green hex value. Shadows are solid deep aubergine ink, offset down and to one side with zero blur. Outlines are a consistent heavy stroke in the same ink, roughly three pixels, with generously rounded corners on cards and fully rounded pill buttons.

Typography by character only, never by name. Headings and buttons use a bold, rounded, friendly sans-serif with tight leading and slightly condensed proportions; the largest headings are poster-sized and may break across two or three lines with one word highlighted on a pale lemon or pale mint sticker. Body text is a small, plain, neutral sans-serif at a modest reading size with comfortable line height. A handwritten-style face appears only for a few marginal accent labels — short scribbled asides rotated a few degrees beside headings and cards. Statistics figures use the display heading face at very large sizes. Navigation links are small, bold, and rounded. Nothing is set in a serif face anywhere.

## Header

A sticky top bar sits over the cream ground with a thin ink rule along its bottom edge. On the left is the wordmark "PocketPause" in the bold rounded face, preceded by a small round sticker badge showing a simple otter face drawn with shapes, or a labelled placeholder disc if drawing is impractical. To the right, four navigation links in a row: "Quiet Week Challenge", "About us", "Get involved", and "Download", followed by a small language toggle pill reading "English". The "About us" item, representing the current page in the about block, rests inside a pale mint pill with an ink outline. Hovering the navigation links and the Download button produced no obvious visual change in observation, so keep them visually still on hover; do not invent a hover lift, underline sweep, or colour swap for the header. The bar remains pinned while the page scrolls beneath it. At the captured mobile size the header instead shows a hamburger menu button at the top right; one of its lines carries a measured 200 ms transform transition when toggled. The opened menu's contents were not verified, so render the button and, if it opens anything, a plain stacked list of the same four links plus the language toggle, with no invented panel animation.

## Hero

The hero fills the first screen on the warm cream ground with scattered sticker shapes — stars, squiggles, and dots in amber, teal, and pale lemon, each outlined in ink. The left column carries the headline "Your evenings, back in your hands." with the word "evenings" sitting on a pale lemon highlight sticker, followed by the supporting line "One small app. Fewer rabbit holes. More of the day left over." and a short paragraph explaining, in invented words, that PocketPause lets people decide in advance when distracting apps are simply unavailable, so willpower is never the plan. Below the paragraph sit two store buttons side by side: a solid amber pill with an ink outline and hard shadow reading "Download the app", and a white pill reading "Join the Android waitlist". A small handwritten label rotated beside the buttons reads "free to start!". The right column shows two tilted phone mockups overlapping each other, each a rounded rectangle with a thick ink outline and hard shadow, containing a labelled placeholder screen: one showing a daily overview with a big unlock counter, the other a schedule list with quiet hours. Behind the phones, a pale peach blob panel and a still panel labelled "Placeholder: screen recording of the app locking a social feed at bedtime" stand in for a muted looping product video; the panel does not play, autoplay, or show controls. A small rating sticker near the phones reads "4.6 average from 312 store reviews" in invented figures. No entrance animation timing was recorded for the hero, so every hero element rests in its final position on load.

## Problem and statistics

A pale peach band with ink rules top and bottom opens with the heading "The scroll adds up." and a short paragraph about how an ordinary day quietly hands hours to the phone. Three oversized figures follow in a row, each in the display face with a small caption beneath: "4.8 hours" for the average daily phone time, "2.3 hours" of it spent in social feeds, and "5 weeks" a year lost to scrolling. A closing line in the band states that surveys suggest roughly eight in ten people wish their screen time were lower. The figures are invented for this build and presented as plain data, with no counters, count-up animation, or chart; no timing for any number animation was recorded, so the figures are simply present. Small sticker shapes punctuate the band, and one figure may sit on a pale mint highlight panel.

## Why PocketPause

The benefits section opens with the heading "Wake your inner otter!" — the otter being the fictional mascot, an animal that holds hands and drifts rather than doomscrolls — above a short line about taking the reins of digital habits back. Five benefit cards follow in a loose grid, each a rounded panel with a thick ink outline, hard offset shadow, a labelled illustration placeholder at the top, a bold card title, and two or three lines of invented description. The five cards, in order, are: "Take your time back", about choosing deliberately how the hours get spent; "Finish what matters", about pointing energy at the project that keeps slipping; "Sleep like it counts", about letting body and brain actually rest overnight; "Clear the mental fog", about giving the brain undivided attention again; and "Be in the room", about real conversations returning when the phone stays face-down. Card panels rotate through pale mint, sky blue, pale lemon, pale peach, and teal-tinted fields. Cards carry a rendered-capture-confirmed transform transition of 250 ms ease-in-out on hover, and the illustration inside a card transitions its transform over the same 250 ms ease-in-out; apply both to a gentle lift of the card with its illustration shifting slightly, and remove them under reduced motion. Do not add icons beyond the labelled illustration placeholders.

## How it works

The steps section opens with the heading "Draw your own lines." above a short line about defining personal digital rules once, in a calm moment, instead of negotiating with yourself at midnight. Five numbered steps follow, alternating text and phone-screen placeholders down the page or arranged as a row of five columns on wide screens. Each step has an amber circular number badge with an ink outline, a bold step title, a short invented description, and a phone placeholder screen. The five steps, in order, are: "Daily overview", a morning summary showing how yesterday actually went; "Schedules", planned quiet stretches for early nights and slow mornings; "Firm limits", caps on chosen apps that cannot be waved away with a single tap; "Unlock budgets", a daily allowance for how many times a feed may be opened; and "Daily goal", a target with a streak counter that keeps motivation visible. The phone placeholders are labelled with what each screen would show. No scroll-triggered reveal timing was recorded for the steps, so they rest in place; do not invent staggered entrances.

## Our secret comparison

A comparison section labelled with a small handwritten tag reading "our secret" carries the heading "The approach that finally sticks" and a short line explaining that the product works because it does not rely on willpower alone. Three columns compare approaches, each a rounded outlined panel with a title and a short invented verdict. The first column, "Built-in phone limits", notes that system limits can be dismissed again in seconds when the urge strikes. The second, "A basic brick phone", notes that giving up maps, music, and the camera is a steep price for quiet. The third column, highlighted on sky blue with a slightly larger hard shadow and an amber "that's us" sticker, is "PocketPause", noting that it keeps everything useful about a smartphone while removing the endless scroll. The losing columns may carry a small ink cross sticker and the winning column a tick sticker, drawn with shapes. No interaction timing was recorded here; the columns are static.

## Reviews

The reviews section opens with the heading "What pausers tell us" above a short line inviting the visitor to join a community that is done with doomscrolling. Below, a horizontal strip of review cards glides continuously sideways: the track carrying the cards translates from its resting position to thirty percent of its width to the left over 20000 ms, linear, repeating infinitely, so cards drift past like a slow conveyor. Each card is a white rounded panel with an ink outline and hard shadow, a row of five amber stars, a short invented review of two or three lines, and a fictional reviewer handle. Six reviews appear, with handles such as "maren_reads", "quietcommuter", "tomas_88", "lena_draws", "brickphonebob", and "sundaywalker", praising in invented words a halved screen time, blockers that cannot be talked around, calmer evenings, a drop from five hours a day to about one, an app that feels made with care, and the shock of seeing a year of scrolling added up. Left and right arrow buttons sit beside the strip; they are rendered as outlined circular buttons with arrow glyphs, but no arrow behaviour or timing was recorded, so they may nudge the strip plainly or rest inert — never invent a measured-sounding slide duration for them. Under reduced motion the track stops and the row becomes manually scrollable. The strip pauses for nobody by default; do not add hover-pause timing claims.

## FAQ

The FAQ section opens with the heading "Questions, answered" above an accordion of four items on pale lemon-tinted panels with ink outlines. The questions, in invented words, ask how PocketPause differs from other screen-time apps, why the mascot is an otter, how soon results typically show, and whether an Android version exists. Each item shows its question in bold with a small arrow at the right edge; the arrow carries a measured transform transition of 200 ms, recorded from the stylesheet, rotating when the item opens. Answers are short invented paragraphs; the accordion starts fully closed, and opening an answer changes state plainly — no answer-height or fade duration was recorded, so do not invent one. Only the arrow rotation uses the recorded 200 ms.

## Final call-to-action

A closing band on pale mint with scattered sticker shapes carries a short invented invitation to start a quieter week, a large amber pill button reading "Download the app" with ink outline and hard shadow, and a handwritten label reading "your future self says thanks". The button is inert. Primary and secondary buttons across the page carry rendered-capture-confirmed transitions of transform and colour over 300 ms with the default ease; because hovering the header download button showed no obvious visual change in observation, keep any button hover change extremely subtle — at most a two-pixel shadow shift with a slight colour deepening — or none at all, and never claim a larger effect. Remove the transition under reduced motion.

## Footer

The footer sits on the cream ground under an ink rule. On the left, the wordmark and otter badge repeat with a one-line invented tagline. A newsletter entry appears as a plain text link reading "Subscribe to the quiet letter", pointing to news@pocketpause.example; it is a link, never a form, and there is no email input anywhere. Legal and utility links follow in a row: "FAQ", "Imprint", "Terms", "Privacy notice", "Privacy policy", and "Cookie settings" as inert in-page anchors, plus two social links labelled "LinkedIn" and "Instagram" pointing to .example addresses. A small print line carries an invented copyright notice for the fictional company. No consent banner, floating consent icon, or settings popup is built, whatever the footer link labels say.

## About block

Below the footer of the landing sections — or, if the page is split, as the linked about view — an about block opens with a large photo-led hero: a wide labelled placeholder photograph of a small team laughing around a table with phones stacked face-down in the middle, overlaid or followed by a mission line stating, in invented words, that people should be in charge of their devices rather than the other way around. A founders' story follows in two short paragraphs: the team spent years fighting its own phone habits, founded the fictional company recently, and brings several years of experience designing and building digital products. Five team portraits follow as labelled placeholder photographs with fictional names and roles: "Maren Voss — Founder, Product and Management", "Jonas Feld — Founder, Business and Finance", "Priya Anand — Founder, Product and Development", "Deniz Kaya — Mobile Developer", and "Biscuit — Chief Happiness Officer", the last being the office dog. A values row lists short invented values as sticker cards, including "No dark patterns", "Calm by default", and "Honest numbers". Two press quotes appear as large outlined quote cards with invented outlet names and paraphrased praise. The block closes with the same final call-to-action pattern: a short invitation line and an inert amber download button. No motion timing was recorded for the about block; it rests static.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Delay | Easing | Keyframes / notes | Status |
|---|---|---|---|---|---|---|---|
| Continuous | Review-card track | Cards translate horizontally from rest to −30% of track width, looping | 20000 ms | 0 ms | linear, infinite | Measured stylesheet keyframes; the strip and its side arrows were observed | Measured |
| Hover | Benefit cards and their illustrations | Transform transition; gentle card lift with illustration shifting slightly | 250 ms | 0 ms | ease-in-out | Confirmed repeatedly in rendered capture at the mobile size | Rendered |
| Hover | Primary and secondary buttons | Transform and colour transition | 300 ms | 0 ms | ease | Confirmed in rendered capture; header button hover showed no obvious change, so effect stays subtle | Rendered, effect restrained |
| Click | Mobile hamburger menu button line | One line transforms as the menu toggles | 200 ms | 0 ms | ease | Confirmed in rendered capture at the mobile size; opened menu contents not verified | Rendered |
| Click | FAQ item arrow | Arrow rotates as the item opens | 200 ms | not recorded | not recorded | Measured stylesheet transform transition | Measured |
| Click | FAQ answer panel | Answer appears | not recorded | not recorded | not recorded | Change state plainly; invent no height or fade timing | Not recorded |
| Click | Review strip arrows | Strip nudges or rests inert | not recorded | not recorded | not recorded | Arrows observed, behaviour not tested | Not recorded |
| Load | Hero, headings, statistics, steps | Rest in final position | not recorded | not recorded | not recorded | No intro, loader, or reveal timing recorded | Not recorded |
| Hover | Header navigation links | No visible change | not recorded | not recorded | not recorded | Hovered twice in observation with no obvious change | Observed still |
| Continuous | Hero product video panel | Still labelled placeholder; nothing plays | not recorded | not recorded | not recorded | A muted looping screen recording exists on the reference page but was not observed playing | Not built as video |

Inspection-only values that must not be built: a one-second linear infinite spin belonging to a loading spinner that does not appear on the page, and a cluster of small 100–200 ms transitions on form and interface controls that were never tested. Do not add a spinner, and do not borrow those values for any element above.

## Responsive

Only two viewport sizes were captured for this specification: a desktop size of 1440 by 900 and a mobile size of 390 by 844. Claim nothing beyond those two. At the desktop size the layout is as described: multi-column hero, three statistics in a row, benefit cards in a loose grid, comparison in three columns, review strip full width. At the mobile size, stack every multi-column region into a single column, keep the sticky header with a hamburger menu button at the top right (one line transitioning its transform over 200 ms when toggled; opened contents unverified, so a plain stacked link list at most), let the phone mockups sit below the hero text at reduced width, keep the review strip horizontally scrollable with its loop intact or resting under reduced motion, and keep tap targets comfortably large. No intermediate breakpoints or tablet layout were verified, and the opened mobile menu's contents were not verified, so do not present any as observed; simple fluid stacking between the two captured sizes is a build convenience, not a claim.

## What does not exist

- No consent or cookie banner, popup, or floating consent icon, in any language.
- No newsletter form, email input, or any form at all; the newsletter entry is a plain link.
- No pricing table, plan comparison, checkout, login, account area, or app-store listing page.
- No blog, news section, careers page, or press kit beyond the two quote cards in the about block.
- No autoplaying video, audio, loader, intro sequence, or scroll-jacking.
- No real brand names, store names, company names, reviewer handles, team members, statistics, or copy from any existing product; everything is fictional and written for this build.
- No chat widget, award badge, countdown timer, or exit-intent prompt.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no scripts loaded from elsewhere, and no network calls of any kind. Use generic font stacks chosen by character — a rounded bold sans for headings and buttons, a plain sans for body, a handwriting-style generic for the marginal labels. Draw sticker shapes, stars, arrows, badges, and the otter mark with inline shapes or labelled placeholder discs. Every photograph, illustration, and phone screen is a labelled placeholder box using only the seven measured colours at full or partial opacity. The review track loop, the card transition, the button transition, and the FAQ arrow rotation use exactly the durations in the motion table; everything marked not recorded changes state plainly or rests still. Links point only to in-page anchors or .example addresses. The page must remain fully readable with motion disabled and with the review strip resting still.

## Verify

- Check that the only hex values anywhere in the build are the seven listed in the palette section.
- Check that the review track translates to −30% over exactly 20000 ms, linear and infinite, and rests still under reduced motion.
- Check that benefit cards transition over 250 ms ease-in-out, buttons over 300 ms, and FAQ arrows over 200 ms, with no other invented durations anywhere.
- Check that no banner, popup, form, video, audio, loader, or chat widget exists in the build.
- Check that every name, handle, statistic, and line of copy is the fictional one written in this prompt, and that the only email addresses end in .example.
- Check the layout at 1440 by 900 and at 390 by 844, and make no claim about any other size.
- Check that all placeholder boxes carry descriptive labels and that the page reads coherently with placeholders unfilled.
