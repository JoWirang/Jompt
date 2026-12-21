---
title: Pebble Pod Phone
sourceUrl: https://thetinypod.com
siteType: Shopping & Retail
author: tole
tags: pocket-device, scroll-wheel, product-page, minimal-retail, wearable-case
---

# Pebble Pod Phone

## Role

You are a front-end developer building the product homepage for Pebble Pod, a fictional pocket case that gives a smartwatch a second life away from the wrist. The case is a smooth, rounded, pebble-shaped shell with a small screen window on the front, a ridged scroll wheel near the bottom, and one side button. The watch sits inside it, so its screen, speaker, microphone, sensors and radios keep working while the whole thing rides in a coat pocket, a tote bag or the palm of a hand.

Build one long, single-page product site, in this order: a fixed translucent header with a centred product mark, section links on one side and an order button on the other; a full-screen hero with the white device large in the middle and a big light headline above it; a sequence of feature statements about leaving the big phone at home; a lifestyle section showing the device out in the world; an explanation that the watch inside powers everything; dedicated sections for the scroll wheel, for charging and battery, for tap-to-pay, and for wireless-earbud listening; a lighter model without the wheel; a details and questions list; a reviews section made of placeholder social and video cards with a slowly drifting list track; a purchase configurator with colour, watch-size and model choices and fictional prices; and a spare footer with icon-style links and plain text links.

Add nothing beyond this specification: no account area, no search, no chat widget, no blog, no separate checkout flow and no second page. Section links jump within the page. The configurator is a static, inert arrangement of choices; nothing can be bought, submitted or sent. Every review card is a labelled placeholder panel, never an embedded post, frame or clip.

## Goal

One self-contained page that feels calm, bright and product-led, like a quiet shop window rather than a gadget catalogue. White and very light grey grounds, black text, soft shadows under the device, and two clear accents: a bright sky blue for links, highlights and the order button, and a fresh green used sparingly for small status marks, ticks and the payment section. Headlines are large, light-weight and generously spaced; section headings are medium weight; labels are small and plain. The device itself is drawn with simple shapes and labelled placeholder panels, in porcelain white with a dark screen window and a pale grey wheel, so it reads instantly at any size.

Motion is gentle and springy. The header mark fades in on load. Feature statements and panels reveal as they scroll into view, settling with a soft spring curve. A long list track in the reviews area drifts sideways in a slow endless loop. The hero device is shown settled in a strong three-quarter pose; its scroll-linked turning and repositioning has no measured fixed duration, so do not invent one and do not build a scroll-jacked sequence. Where a duration is marked not recorded, keep that element in its final readable state. Load nothing external and play no audio.

## Rules

- Use only the fictional brand, product names, people, prices, figures and copy written in this prompt. Do not substitute real brands, real watch or earbud models, real reviewers or real contact details anywhere.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, screen contents and placeholder fills. Other tones are described in words and mixed from the measured values at low emphasis.
- Type is described by character only. Do not name or load any proprietary font; use a generic clean geometric sans-serif stack throughout.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled or move it plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, suppress the header fade, the scroll reveals, the drifting list track and the spinner, and show everything settled and fully opaque at once.
- All links point to in-page anchors or to addresses ending in .example. The support address is hello@pebble-pod.example and the press address is press@pebble-pod.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: porcelain device resting beside a house key on a pale table".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- Counts are fixed: four feature statements, three lifestyle panels, six detail questions, eight review cards, four colour choices, two watch-size choices and two models. Keep them consistent everywhere they repeat.
- The page must stay fully readable with scripting disabled: reveals must never leave text hidden, and the configurator choices must remain legible as a static list.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Black #000: primary text, the device screen window, the footer ground accents and the darkest shadows.
- Bright sky blue #09f: links, the order button, selected-choice rings, highlights and small interactive marks.
- White #fff: the main page ground, the porcelain device shell and text on dark or blue surfaces.
- Pale mist grey #f7f8fa: alternating section grounds, card fills and the quiet band behind the configurator.
- Soft silver grey #e0e0e0: hairline borders, the scroll-wheel ridges, unselected choice outlines and placeholder panel fills.
- Near-black #111: headline text where pure black would feel too hard, and the side button of the device.
- Fresh green #0f7: tiny status dots, confirmation ticks, the payment tap mark and one accent word in the battery section.

Translucent blue-grey washes, warm skin tones in lifestyle panels and the soft shadow beneath the device are described in words only and never written as hex; mix them from the measured values above at low emphasis. Corner rounding is generous: the device shell is a deep pebble curve, cards and panels use large soft radii, and buttons and choice chips are full pills. Shadows are broad, pale and diffuse, never hard-edged.

Typography by character: headlines use a clean geometric sans-serif at a light weight, set very large in the hero with tight leading and slightly tight letter-spacing. Section headings use the same family at a medium weight, noticeably smaller, with a short supporting paragraph beneath in regular weight and generous line height. Eyebrow labels are small, medium weight, sentence case, in sky blue or mid grey. Prices and size figures use tabular numerals so the configurator rows align. Buttons are medium weight, sentence case, never shouty capitals.

Layout character: a long single column of full-bleed sections, each taking most of a screen, alternating centred statements with wide device panels. Text measures stay narrow and centred for statements, while lifestyle and review content spreads into loose grids. The configurator centres the device beside a stacked column of choices. The footer spreads its links along one line on wide screens and stacks on narrow ones.

## Header

A fixed header floats over the first screen and stays pinned while scrolling: a translucent white bar with a backdrop blur and a hairline bottom border in soft silver grey. In the exact centre sits the product mark: a small drawn pebble outline with a wheel dot, beside the word "Pebble Pod" in medium-weight near-black type. On the left, plain section links read "The idea", "In practice" and "Why Pebble". On the right, a link reading "Clips" and a pill-shaped order button in bright sky blue with white text reading "Order". The header mark fades in on load at the measured timing in the motion table. Link emphasis on hover is subtle; its exact timing is not recorded, so apply a plain colour change toward sky blue with no invented duration. On narrow screens the left links hide, the mark stays centred, and only the order button remains visible on the right. There is no burger menu and no drawer.

## Hero

A full-screen hero on white. Near the top, a small sky-blue eyebrow reads "A pocket home for your watch". Beneath it, a huge light-weight headline over two lines reads "Meet Pebble Pod." with the word "Pebble" in near-black and the rest in a softer grey described in words. Centred below the headline, the device stands large: a porcelain-white pebble shell with a dark rounded screen window showing a simple drawn clock face and three small notification dots, a pale ridged scroll wheel near the bottom, and a slim side button. A broad pale shadow pools beneath it. The hero panel behind the device is a labelled placeholder: "Placeholder: soft studio photograph of the porcelain device, front three-quarter view, on white". Under the device, one centred supporting line in mid grey reads "Calls, messages, music and payments, carried in a shell the size of a smooth stone, while the big phone stays home." Two pill buttons follow: a sky-blue "Order yours" and a quiet outlined "See how it works", both inert anchors to sections below. The device rests settled in its hero pose; no entrance spin, bounce or zoom is built, because the scroll-linked device movement carries no measured fixed duration.

## Feature statements

Four full-height statement blocks follow, alternating white and pale mist grey grounds. Each block centres a short eyebrow, a large light headline, one supporting paragraph and a wide placeholder panel. The four fictional statements, in order:

1. Eyebrow "Leave it behind", headline "The big phone can stay on the dresser", copy explaining that walks, school runs and coffee trips no longer need a glowing slab in the pocket, with a placeholder panel labelled "Placeholder: device beside a front-door key bowl, morning light".
2. Eyebrow "Still reachable", headline "The people who matter can still get through", copy explaining that calls and messages from a chosen circle arrive on the small screen while everything else waits quietly, with a placeholder panel labelled "Placeholder: small screen window showing one incoming call card".
3. Eyebrow "Less to scroll", headline "A screen too small for doomscrolling", copy explaining that the little window shows the time, the next thing and nothing endless, with a placeholder panel labelled "Placeholder: close view of the clock face and three notification dots".
4. Eyebrow "In your hand", headline "Made to be held, not stared at", copy explaining that the pebble curve and wheel invite a thumb rather than two hands, with a placeholder panel labelled "Placeholder: device resting in an open palm against a pale background".

Each statement reveals as it scrolls into view at the measured reveal timings in the motion table, ending fully opaque. Nothing counts up, types out or parallaxes.

## Lifestyle

A section headed "Out in the world" with a sky-blue eyebrow reading "Everyday carry". A lead paragraph describes the device riding along on ordinary days. Beneath it, three lifestyle placeholder panels in a loose row on wide screens, stacking on narrow ones: "Placeholder: device clipped inside a canvas tote beside a paperback", "Placeholder: device on a cafe table next to a flat white", and "Placeholder: device in a jacket pocket, wheel peeking out, on a train platform". Each panel carries a one-line caption in mid grey: "Tote-bag days", "Slow coffee, no feed" and "The commute, minus the scroll". Panels have large soft radii and no captions burned into the imagery itself.

## How it works

A section with the eyebrow "In practice" and the headline "Your watch is the engine". The copy explains, in plain fictional terms, that the watch slides into the shell, its screen becomes the little window, and its radios, speaker and microphone keep working through openings in the case; the shell itself adds the wheel, the side button, a bigger battery and a louder speaker. A wide placeholder panel shows the idea: "Placeholder: exploded view, watch face lifting out of the pebble shell on a pale ground". Beneath the panel, three short numbered steps in a row: "1. Pop the watch in", "2. Click the shell shut", "3. Pocket it and go", each with one supporting sentence. Compatibility is described generically as "recent round and square watch models from the last few years"; no real model names, series numbers or storage figures appear anywhere.

## Scroll wheel

A section with the eyebrow "The wheel" and the headline "Roll, click, done". Copy explains that rolling the ridged wheel moves through notifications, playlists and settings, and pressing it selects, so most tasks take one thumb and no looking. A large placeholder panel shows a close view: "Placeholder: macro view of the pale ridged scroll wheel and a thumb resting on it". Three small feature rows sit beside or beneath the panel: "Roll to browse" with a line about moving through lists, "Press to choose" with a line about confirming without the screen, and "Hold to hush" with a line about silencing the device for an hour. The wheel in the build is drawn and still; it does not spin on hover, because no such timing was recorded.

## Charging and battery

A section on pale mist grey with the eyebrow "Power" and the headline "Days, not hours", with the word "Days" picked out in fresh green. Copy explains that the shell carries its own cell that tops the watch up through the day, and that the whole thing charges on a small magnetic puck or a common oval-port cable, described generically with no connector brand names. A placeholder panel shows "Placeholder: device resting on a round charging puck, small green status dot lit". Two plain fictional figures sit beneath in large light type: "Up to 4 days between charges" and "About 40 minutes to a full top-up". These figures are invented for this fictional product and stay static; nothing counts up and no charging animation is built beyond the small green status dot resting lit.

## Payments and earbuds

Two side-by-side panels on wide screens, stacking on narrow ones. The first carries the eyebrow "Payments", the headline "Tap and go", and copy explaining that holding the device near a card reader pays for coffee, tickets and groceries, with a fresh-green tap mark drawn as simple arcs and a placeholder panel labelled "Placeholder: device held near a cafe card reader, green tap arcs". The second carries the eyebrow "Listening", the headline "Earbuds welcome", and copy explaining that ordinary wireless earbuds pair with the watch inside, so music and podcasts play while the phone is elsewhere, with a placeholder panel labelled "Placeholder: device beside a pair of plain white earbuds in an open case". No payment network, wallet, earbud brand or streaming service is named. Both panels are inert; nothing pairs, pays or plays.

## Lighter model

A section introducing the second model with the eyebrow "Also available" and the headline "Pebble Pod Air, the lighter one". Copy explains that the Air model drops the scroll wheel and the bigger battery for a slimmer shell that suits short trips and small pockets, keeping the screen window, side button and tap-to-pay. A placeholder panel shows both models side by side: "Placeholder: slim wheelless shell beside the standard shell, same porcelain finish". A short comparison list beneath reads, in plain rows: "Wheel: standard yes, Air no", "Battery: standard up to 4 days, Air up to 2 days", "Weight: standard 68 grams, Air 44 grams". All figures are fictional and static.

## Details and questions

A section with the eyebrow "Good to know" and the headline "Details and questions". Beneath it, a static closed list of six fictional questions, each shown as a row with the question in medium-weight near-black type and a small plus marker at the right; the rows do not open, because the overlay behaviour carries no measured timing and is rendered as a settled list. The six questions: "Which watches fit inside?", "Does it work without a phone nearby?", "Can I answer calls on it?", "What happens if it gets wet?", "How do I charge it?" and "What if I change my mind?". Under the list, one quiet line reads "Still curious? Write to hello@pebble-pod.example and a human will reply." The address is fictional and the line is plain text, not a working form.

## Reviews and clips

A section with the eyebrow "Clips" and the headline "Reviews and clips". A lead line notes that early owners have been filming their first phone-free weekends. Beneath it, a loose grid of eight review placeholder cards in mixed portrait and landscape proportions, each labelled with its subject, for example "Placeholder: vertical clip still, owner rolling the wheel on a park bench", "Placeholder: photo post, device beside a paper map and a thermos", "Placeholder: vertical clip still, paying for a train ticket with a tap", and five further invented subjects in the same voice. Each card carries a fictional first name and a one-line invented verdict in mid grey, such as "Mara: I forgot my phone existed by lunch." No real platform, account, handle, view count or embedded post appears; there are no frames, players or play buttons that do anything. Above or below the grid, a long list track of short verdict phrases separated by sky-blue dots drifts sideways in a slow endless loop at the measured timings in the motion table, duplicated so the loop has no visible seam. The phrases are invented, for example "pocket-sized calm", "one thumb, no feed", "the wheel is the whole point" and "weekends feel longer".

## Configurator

A section on pale mist grey with the eyebrow "Order" and the headline "Choose yours". The device placeholder panel sits on one side, labelled "Placeholder: porcelain device, front view, colour changing with the choices beside it", and a stacked column of inert choices sits on the other. Colour choices, four pill chips with drawn swatches: "Porcelain" (white), "Slate" (near-black), "Meadow" (fresh green) and "Sky" (bright sky blue), with Porcelain shown selected by a sky-blue ring. Watch-size choices, two pill chips: "Small watch" and "Large watch", with Small watch shown selected. Model choices, two larger rows: "Pebble Pod, with wheel — $79" shown selected, and "Pebble Pod Air, lighter — $59". Beneath the choices, a summary line reads "Porcelain, small watch, with wheel — $79" and a sky-blue pill button reads "Add to bag". Everything is static and inert: selecting does nothing, the summary never changes, and no bag, checkout or payment step exists. Prices are fictional.

## Footer

A spare footer on white with a hairline top border in soft silver grey. On the left, the pebble mark and the line "Pebble Pod — carry less, notice more." In the middle, plain text links reading "The idea", "In practice", "Why Pebble", "Clips" and "Order", all inert anchors. On the right, three simple drawn icon-style links, a circle, a square and a triangle in outline form, pointing to addresses ending in .example, with no real platform names or copied glyphs. A bottom row carries the copyright line "© 2026 Pebble Pod. A fictional product." on the left and "Privacy" and "Terms" links on the right, both inert. The support address hello@pebble-pod.example appears once in small mid-grey type. Footer link emphasis on hover is a plain colour change with no invented timing.

## §8A Motion Table

Motion is specified exactly where it was measured, and honestly marked not recorded where it was not. Rendered timings take priority, then measured stylesheet values. The hero device's scroll-linked turning, zooming and repositioning is a scroll-driven sequence with no fixed duration, so it is listed as not recorded and the device rests settled. Media panels never play, so no playback duration exists anywhere.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Header mark fades in | Page load | Centred header mark and wordmark | 700 ms | 0 ms | cubic-bezier(0, 0, 1, 1) | Measured at both captured viewports, fading from near-transparent to fully opaque. The mark ends settled and never fades again. |
| 2 | Long header-container animation | Page load | Same header-mark container | 10000 ms | 0 ms | linear | Measured at both viewports alongside the fade. Its visible property was not separately recorded, so build no visible movement for it; the header simply rests in place. |
| 3 | Scroll reveal, desktop | Scrolling into view | Feature statements, headings, panels and cards | 650 ms | 0 ms | sampled spring curve, fast start and long soft settle | The dominant desktop reveal, measured many times across the long page. Elements fade and rise a short distance into place and end fully opaque. |
| 4 | Scroll reveal, mobile short | Scrolling into view | Statement blocks and panels at narrow width | 300 ms | 0 ms | cubic-bezier(0.12, 0.23, 0.5, 1) | Measured repeatedly at the mobile viewport. Same fade-and-rise character, quicker than desktop. |
| 5 | Scroll reveal, mobile medium | Scrolling into view | Larger panels at narrow width | 400 ms | 0 ms | cubic-bezier(0, 0.32, 0.15, 0.99) | Measured at the mobile viewport on a smaller set of panels. |
| 6 | Scroll reveal, mobile single | Scrolling into view | One panel at narrow width | 450 ms | 0 ms | sampled spring curve | Measured once at the mobile viewport; treat as a reveal variant, not a separate effect. |
| 7 | Scroll reveal, mobile standard | Scrolling into view | Statements and cards at narrow width | 650 ms | 0 ms | sampled spring curve, fast start and long soft settle | Measured at the mobile viewport as well as desktop, matching row 3. |
| 8 | Scroll reveal, mobile slow | Scrolling into view | Wide panels at narrow width | 1100 ms | 0 ms | sampled spring curve, gentler settle | Measured repeatedly at the mobile viewport on larger elements. |
| 9 | Link and button emphasis | Hover | Anchor-style links and call-to-action pills | 1750 ms | 0 ms | sampled spring curve | Measured on anchor elements during the desktop hover pass. The exact property was not separately recorded; apply a gentle colour and emphasis settle on this timing, never a jump. |
| 10 | Drifting verdict track, desktop | Automatic, repeating | Long list track in the reviews section | 91400 ms | 0 ms | linear | Measured as an endless loop at the desktop viewport. The track is duplicated for a seamless loop and drifts sideways slowly. |
| 11 | Drifting verdict track, mobile | Automatic, repeating | Long list track in the reviews section | 52450 ms | 0 ms | linear | The same endless loop measured at the mobile viewport, completing sooner on the narrower track. |
| 12 | Loading spinner | Panel loading | Small spinner inside media placeholder panels | 800 ms | 0 ms | linear | Measured twice at the desktop viewport as an endless cycle. In the build, a simple drawn spinner may turn on this cycle inside placeholder panels, or rest still under reduced motion. |
| 13 | Vector fill change | Hover or state change | Small drawn vector shapes, such as icon outlines | 100 ms | 0 ms | cubic-bezier(0.4, 0, 1, 1) | Measured on vector paths at the mobile viewport and in measured stylesheet values. Fill and fill-opacity settle quickly; nothing else moves. |
| 14 | Instant artwork appearance | Scrolling into view | One scroll-sequence artwork part | 0 ms | 0 ms | linear | Measured as an instant appearance with no travel. The part is simply present; build no fade for it. |
| 15 | Device zooms, turns and repositions | Scroll | Hero device artwork | not recorded | not recorded | not recorded | Observed as a long scroll-driven sequence with no fixed duration. The device rests settled in its hero pose; do not scroll-jack and do not invent a duration. |
| 16 | Navigation hover emphasis | Hover | Header section links | not recorded | not recorded | not recorded | A subtle emphasis was observed with no measured timing mapping to the header links. Apply a plain colour change only. |
| 17 | Details overlay opens | Activating the details entry | Details and questions list | not recorded | not recorded | not recorded | No measured timing maps to the overlay. The list renders static and closed, exactly as specified. |
| 18 | Colour, size and model selection | Activating a configurator choice | Configurator chips and rows | not recorded | not recorded | not recorded | No selection timing was recorded and the configurator is inert in the build; selected states are shown settled from load. |

No other motion exists. There is no parallax, no counting-up statistics, no typewriter effect, no cursor follower, no page-transition effect and no autoplaying media. Anything not listed above rests in its final state from the moment the page loads.

## Responsive

The layout is verified at two captured viewports: a desktop viewport of 1440 × 900 and a mobile viewport of 390 × 844. Only behaviour at those sizes is claimed as captured; between them, fluid type and spacing carry the layout, and the served narrow and tablet variants govern the switch points.

At desktop width: the fixed header shows left links, the centred mark and the clips link with the order button on one line; the hero headline sits above the large centred device; feature statements centre their text over wide panels; lifestyle panels sit three across; the three how-it-works steps sit in a row; payments and earbuds panels sit side by side; the review grid spreads across the column with the verdict track drifting full-bleed; the configurator places the device beside the stacked choices; the footer spreads along one line. The page is very long, many screens of scrolling, with each statement taking most of a screen.

At mobile width: the header keeps only the centred mark and the order button; display type steps down so headlines wrap without overflowing; the device stays centred and large; statements, lifestyle panels, steps, payment and earbud panels, review cards and configurator choices all stack in one column; the verdict track keeps drifting at its faster mobile loop; the footer stacks with the mark first. Reveal timings at this width follow the mobile rows of the motion table. Nothing scrolls horizontally except the drifting verdict track, and tap targets stay comfortably large.

## What does not exist

- No consent or cookie banner of any kind, and no popup, modal promotion, toast or newsletter prompt.
- No account, login, search, bag, checkout or payment interface; the configurator is static and inert.
- No working form, file input or submit button; every call to action is an inert anchor.
- No embedded video, audio, map, social post or frame; all media are labelled placeholder panels and no sound ever plays.
- No real brand names, watch or earbud models, payment networks, reviewers, handles or contact details anywhere; every name, figure and address is the fictional one given in this prompt, and every address ends in .example.
- No parallax, scroll-jacking, counting-up numbers, cursor follower or page-transition effect.
- No dark mode; the page is white and pale grey at all times, with black reserved for text and the screen window.
- No second page beyond this homepage, and no article, support or checkout pages behind the links.

## Build

Build one self-contained page with embedded styles and a small amount of embedded script for the header fade, the scroll reveals and the drifting verdict track. Load no external fonts, images, scripts or stylesheets. Use a generic clean geometric sans-serif stack throughout. Use only the seven measured hex values; never write any other tone as hex. Draw the device, wheel, mark, tap arcs and icon-style links as simple shapes in the specified colours, and render every photograph, clip still and lifestyle scene as a labelled placeholder panel. Keep all copy, counts, prices and addresses exactly as written in this prompt, including the four feature statements, three lifestyle panels, six questions, eight review cards, four colours, two sizes and two models. Implement the motion table at its exact measured durations and delays; where a value is not recorded, do not invent one. Honour reduced-motion preferences by settling everything immediately. Make sure the page is fully readable and correctly laid out even with scripting disabled: reveals must never leave content hidden and the header mark must be visible.

## Verify

Check the finished page against this list before calling it done:

- The header is fixed and translucent with left links, the centred mark fading in over 700 ms, and the clips link with the sky-blue order button on the right; narrow screens keep only the mark and the order button.
- The hero is full-screen on white with the sky-blue eyebrow, the two-line light headline, the large porcelain device with dark screen window and pale wheel resting settled, the supporting line and both pill buttons.
- Four feature statements appear in order with their exact fictional eyebrows and headlines, each revealing on scroll at the measured desktop and mobile timings and ending fully opaque.
- The lifestyle section shows three labelled panels with their captions; the how-it-works section shows the exploded-view placeholder and the three numbered steps, with compatibility described only generically.
- The scroll-wheel, charging and battery, payments and earbuds, and lighter-model sections appear in order with their exact fictional headlines, figures and placeholder labels, and no real model, network or service is named.
- The details list shows six static closed questions with plus markers and the fictional support line; nothing opens.
- The reviews section shows eight labelled placeholder cards with fictional names and verdicts, no embedded posts or frames, and the verdict track drifting on the 91400 ms desktop and 52450 ms mobile linear loops.
- The configurator shows four colours, two sizes and two models with the fictional prices, Porcelain, small watch and the wheel model shown selected, the summary line reading exactly as specified, and nothing that can be submitted or bought.
- The footer shows the mark and tagline, the five text links, the three drawn icon-style links to .example addresses, the support address and the copyright bar.
- Link emphasis settles over 1750 ms, vector fills change over 100 ms, the spinner cycles over 800 ms where used, and nothing else moves; reduced-motion preferences settle everything at once.
- At 1440 × 900 and at 390 × 844 the layout matches the responsive section, with no unintended horizontal scrolling beyond the drifting verdict track.
- No banner, popup, chat widget, working form, embedded media or external request exists anywhere on the page, and every address ends in .example.
