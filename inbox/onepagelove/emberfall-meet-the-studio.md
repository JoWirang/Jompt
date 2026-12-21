---
title: Emberfall Studios
sourceUrl: https://meet.plarium.com/en/
siteType: Gaming
author: tole
tags: game-studio, company-page, character-guide, careers, dark-theme
---

# Emberfall Studios

## Role

You are a front-end developer building Emberfall Studios, a fictional game studio's meet-the-company page. Build one dark, character-led showcase page in a single scrolling column: a percentage preloader with a studio mark and a filling progress ring; a hero where an animated-style game character offers to guide the visit, with a speech panel beside the character and a choice bar fixed near the bottom of the hero holding three character tiles the reader can pick as their guide; an about section with a heading, descriptive paragraphs, one very large professional-headcount statistic, office locations, and community facts; a team section with a wide sequence surface and a photograph gallery with round previous and next controls; a community section with counter panels and review cards; an achievement panel built around concentric rings, a central emblem, a title, supporting text, and a play call to action; a bonus-level closing panel; and a small legal footer. Add nothing beyond this specification: no games catalogue, no jobs board, no trailer player, no news feed, no newsletter form, no sign-in, and no second page.

## Goal

One self-contained page that feels like stepping into a game menu rather than reading a corporate brochure: a near-black charcoal ground throughout, white text, vivid orange-red numerals, rings, and accents, muted grey secondary text, bold condensed headlines over a clean sans-serif body, rounded cards, circular rings and avatar frames, and pill-like character choice tiles. The page opens behind a percentage preloader whose progress ring fills on a long measured twenty-second cycle, then settles into the hero where the chosen guide character anchors the first screen. Motion is exact only where it was measured: the preloader fill, the character tiles enlarging on hover, a slow shine rotation on the choice bar, and quiet hover transitions on buttons and footer links. Everything whose timing was not recorded — the hero character's own movement, counter count-ups, and section reveals — rests in its final readable state with no invented timing. Load nothing external, play no audio, and use labelled placeholder panels for every character, photograph, and emblem.

## Rules

- Use only the fictional studio name, character names, city names, statistics, and copy written in this prompt. No real company, game, character, platform, store, or person is named anywhere on the page.
- All links point to in-page anchors or to addresses ending in .example. The contact address, if shown, is hello@emberfall.example.
- Every image is a labelled placeholder panel, for example "Placeholder: guide character portrait", "Placeholder: team photograph", or "Placeholder: achievement emblem". Draw no real logo, character, or artwork, and embed no external media, video, or canvas sequence.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: the preloader shows its completed state immediately, the choice-bar shine rests still, and hover changes apply instantly.
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind, even as a decorative corner card.
- Nothing is submittable: there is no form element on the page, and the play call to action and gallery controls are inert links or buttons pointing at .example addresses or in-page anchors.
- Statistics, headcounts, and player figures are fictional stand-in data written for this page; present them as plain text in their settled state, never as live counters fetching real numbers.

# Replica Specification

## §1 Palette and type

The reference palette was counted in terminal inspection — white, near-black charcoal, and vivid orange-red dominate — but no individual measured hex values were published in the specification, so this build uses the following approximate stand-in values in rgb form, at most seven, for the interface only. Do not present them as measured brand colours and introduce no further colour values beyond muted tints of these for placeholder artwork:

- `rgb(25, 27, 31)` — the deepest near-black charcoal, for the page ground and footer strip.
- `rgb(35, 37, 42)` — the main charcoal panel ground for cards, the speech panel, and counter panels.
- `rgb(52, 55, 61)` — a lighter charcoal for raised tiles, gallery cards, and ring tracks.
- `rgb(255, 255, 255)` — white primary text, headings, and the text on the orange-red call to action.
- `rgb(220, 224, 226)` — pale grey body text on charcoal where pure white would glare.
- `rgb(162, 170, 173)` — muted grey secondary text: captions, location labels, legal links, and meta lines.
- `rgb(242, 70, 24)` — the vivid orange-red accent: statistic numerals, progress ring, achievement rings, active tile outline, and the play call to action. A slightly brighter sibling, `rgb(255, 90, 44)`, may appear only as the hover glow of that call to action and the brightest point of the choice-bar shine; treat the pair as one accent family, not two palette entries.

Placeholder artwork — character portraits, team photographs, review thumbnails — may use soft muted washes derived from the charcoal and orange-red family so the panels read as artwork stand-ins, but the chrome of the page stays charcoal, white, grey, and the one orange-red accent. No blue, green, or purple interface colour appears anywhere.

Typography by character only, never by name. Headlines are a bold condensed sans-serif, tight and uppercase-leaning, sized to dominate their sections: the hero and section headings run large, the achievement title larger still, and statistic numerals are the biggest type on the page, set in the orange-red accent. Body copy is a clean, neutral sans-serif at a comfortable reading size with generous line height, in pale grey on charcoal. The guide's speech panel uses slightly larger body text so it reads as spoken lines. Labels, location names, and legal links are small, quiet, and muted grey, with letter spacing opened a little on eyebrow labels above headings. Nothing is set in a serif, script, or monospace face. Corners are friendly and game-like: cards and panels use medium rounded corners, character tiles are generously rounded pill-like shapes, and rings, dots, avatar frames, and the gallery controls are fully round.

## Preloader

The page opens on a full-screen near-black charcoal preloader. Centred on it sit a placeholder studio mark labelled "Placeholder: Emberfall Studios mark", a percentage readout counting toward one hundred, and a circular progress ring in orange-red around or beneath the mark. The ring fill is the page's one long measured animation: it fills over 20000 ms with an ease-in-out curve. Because twenty seconds is far longer than any reader should wait, the build must treat the preloader as a brief overture, not a gate: show the ring and percentage, let the fill run on its measured timing in the background, but reveal the hero as soon as the page itself is ready, and never block scrolling, keyboard focus, or reading behind the preloader. With scripting disabled, or under reduced-motion preferences, the preloader does not appear at all and the hero is simply the first thing on the page. The percentage readout is decorative stand-in data; if it counts, it counts plainly with no separate recorded timing, and it must never claim the page is loading something real.

## Hero and guide choice

The hero fills the first screen on the charcoal ground. A large placeholder panel for the guide character dominates one side, labelled "Placeholder: animated guide character", rendered as a static panel — the character's own movement was observed on the reference page but no timing for it was recorded, so the panel rests still and no canvas, video, or sprite sequence is built. Beside or overlapping the character sits a rounded speech panel in the lighter charcoal, carrying two or three short fictional lines in the guide's voice, in the spirit of: "Well met, traveller. I will show you around the studio — the people, the places, and the worlds we build. Pick a companion below and we will set off." Above the speech panel, a small orange-red eyebrow label reads "Meet the studio", and the hero headline in bold condensed type reads, in spirit, "Choose your companion" — keep the wording fictional and your own, along those lines.

Fixed near the bottom of the hero is the character choice bar: a wide, pill-like charcoal bar holding three character choice tiles side by side. Each tile pairs a round placeholder portrait with a fictional name and role: "Bram — shield-bearer", "Sora — sky-archer", and "Nix — shadow scout", each portrait labelled "Placeholder: guide portrait". One tile rests in a selected state with an orange-red outline. On hover or keyboard focus, a tile enlarges by scaling up slightly over 500 ms with the default ease curve — this is a measured transition, apply it exactly. A soft shine layer sweeps the bar on a slow rotation: a 6000 ms linear infinite rotation of a highlight layer behind the tiles, measured in the stylesheet though not separately observed moving, so keep it subtle enough that tile text stays readable at every point of the cycle. Selecting a tile updates the selected outline and, at most, swaps the speech panel's lines for that companion's fictional greeting as plain text; no timing for that swap was recorded, so it changes plainly with no invented transition. The bar belongs to the hero only — it does not follow the reader down the page as a sticky footer.

## About the studio

Below the hero, the about section opens with an eyebrow label and a bold condensed heading in the spirit of "About Emberfall". Two or three paragraphs of fictional descriptive copy follow in pale grey, covering what the studio makes, how its teams are organised, and how long it has been building games — written fresh for this page, in the spirit of a studio that crafts strategy and role-playing worlds played on phones and computers around the world. Beside or beneath the paragraphs sits the section's anchor: one very large statistic in orange-red condensed numerals, in the spirit of "1,250+" over a muted label reading "game makers across our studios" — fictional stand-in data, shown settled, with no count-up animation, because no counter timing was recorded. A row of office location items follows, each a small rounded charcoal card or list item pairing a fictional city with a fictional country or region, for example "Northport", "Vale City", "Ember Bay", and "Kestrel Town", each with a one-line note on what that studio does. A strip of community facts closes the section: three or four small fact cards with orange-red numerals and muted labels, in the spirit of years of building games, titles shipped, and languages supported, all fictional figures in their final state.

## Team section and gallery

The team section carries its own eyebrow label and condensed heading in the spirit of "The people behind the worlds", with a short paragraph of fictional copy about artists, engineers, designers, and producers working side by side. A wide placeholder sequence surface spans the content width, labelled "Placeholder: team sequence artwork", rendered as a static panel with no canvas or video. Below it runs a horizontal gallery row of photograph cards: each card is a rounded placeholder labelled "Placeholder: team photograph" with a short fictional caption beneath, such as a team name or a moment from studio life. Round previous and next controls sit at the ends of the row or beneath it, as circular charcoal buttons with simple arrow glyphs. Activating them moves the row by one card as a plain scroll or plain state change — no slide timing was recorded, so invent none. The controls carry the measured all-property 500 ms hover transition with a soft orange-red glow, a stylesheet value recorded on the reference page's gallery buttons; apply it to the hover state only, not to the gallery movement itself. The row must never trap keyboard focus, and every card remains reachable by ordinary scrolling if the controls are ignored.

## Community section

The community section opens with an eyebrow label and condensed heading in the spirit of "A community of players", followed by a short fictional paragraph about the people who play the studio's games. A grid of counter panels follows: rounded charcoal panels each holding a large orange-red numeral over a muted label, in the spirit of total players, community members, and events hosted — fictional stand-in figures, settled and static, with no count-up, because counter animation timing was not recorded. Beneath the counters, a grid of review cards presents short fictional player reviews: each card holds a small round placeholder avatar labelled "Placeholder: player avatar", a fictional player name, a row of star glyphs in orange-red, and two or three sentences of invented praise written for this page. No real review, store name, platform name, or player identity appears. Cards rest flat on the charcoal ground; no lift, tilt, or growing shadow on hover was measured, so none is built.

## Achievement panel

The achievement panel is the page's ceremonial centrepiece, centred on the charcoal ground. Concentric rings in orange-red and lighter charcoal circle a central placeholder emblem labelled "Placeholder: achievement emblem", the rings fully round and evenly spaced so the composition reads as a medal or a target. Beneath the rings sit a small eyebrow label, a large condensed title in the spirit of "A landmark reached", and a paragraph of fictional text celebrating a studio milestone — a player milestone, an anniversary, or an award the fictional studio has earned, described without naming any real award body. A single pill-shaped play call to action in orange-red with white text, reading "Play now" or simply "Play", closes the panel and points at a .example address. Its hover state glows brighter over the measured all-property 500 ms transition recorded for the reference page's call to action. The rings, emblem, title, and text all rest in their final state: ring-scaling and rise-in animations exist in the reference stylesheet behind a runtime scroll trigger that was never observed firing on visible elements, so no entrance timing is built and nothing starts hidden, scaled down, or transparent waiting for a trigger.

## Bonus-level closing panel

After the achievement panel, a bonus-level closing panel gives the page a playful send-off: a wide rounded charcoal panel, perhaps edged or dotted in orange-red, with a condensed heading in the spirit of "Bonus level unlocked", a line or two of fictional copy inviting the reader to keep exploring the studio's world, and a quiet secondary link or button pointing at a .example address, in the spirit of "See open roles" or "Explore our worlds". A small placeholder panel labelled "Placeholder: bonus-level artwork" may sit inside it. The panel is a closing gesture, not a jobs board: no role listings, no application form, and no external careers link appear. It rests static; no reveal timing was recorded for it.

## Footer

A small legal footer closes the page on the deepest charcoal strip. It spreads a handful of quiet muted-grey links — in the spirit of "User agreement", "Privacy policy", and "Contact" — across one row, with a copyright line carrying a fictional year and the fictional studio name, in the spirit of "© 2026 Emberfall Studios. All rights reserved." Every link points at a .example address or an in-page anchor. Footer links gain an underline that transforms in over 300 ms, the measured underline transition recorded on the reference page's footer links; their colour change on hover is instant, with no colour transition declared. No social icons, newsletter field, language picker, or footer columns are built — the footer stays a single quiet legal strip.

## §8A Motion Table

Rendered capture timings take priority, then measured stylesheet values. Rendered capture recorded 270 started animations on desktop and 153 on mobile. The preloader progress cycle rendered at 20000 ms linear at both viewports, the choice-bar shine layer at 6000 ms linear infinite, character-tile and call-to-action transitions at 500 ms ease, section fade-ins at 600 ms linear, and scroll-triggered transform transitions at 300 ms ease throughout the page. The hero character's movement and counter count-ups still carry no measured timing mapped to observed elements and rest settled. Anything marked not recorded must stay in its final state or change plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Preloader progress ring | Ring fills while the percentage counts; rendered at both viewports, and the hero must not wait for it | 20000 ms | linear (rendered) |
| Continuous | Choice-bar shine layer | Highlight layer rotates slowly behind the three character tiles; measured stylesheet value, not separately observed, keep it subtle | 6000 ms | linear, infinite |
| Hover / focus | Three character choice tiles | Tile scales up slightly; measured transform transition | 500 ms | ease (default) |
| Hover | Play call to action | Background glows brighter; measured all-property stylesheet transition | 500 ms | ease (default) |
| Hover | Gallery previous / next buttons | Soft orange-red glow; measured all-property stylesheet transition | 500 ms | ease (default) |
| Hover | Footer legal links | Underline transforms in; colour change itself is instant with no colour transition | 300 ms | ease (default) |
| Load | Hero guide character | Character movement was observed on the reference page but no timing maps to it; the placeholder panel rests static | not recorded | not recorded |
| Click | Character choice tiles | Selected outline moves and speech lines may swap as plain text; no swap timing recorded | not recorded | not recorded |
| Scroll | Statistic and community counters | Count-up behaviour was observed but no timing maps to it; figures rest settled | not recorded | not recorded |
| Scroll | Content sections and achievement rings | Sections fade in and transform into place on scroll, rendered throughout both captures | 600 ms fade-in, 300 ms transform | linear fade, ease transform |
| Click | Gallery previous / next controls | Gallery row moves by one card as a plain scroll or state change; no slide timing recorded | not recorded | not recorded |
| Scroll | Whole page | No sideways timeline travel is built; the page scrolls vertically in one column | not recorded | not recorded |

## Responsive

Rendered capture measured the page at about 29835 px tall at 1440 by 900 and about 17644 px tall at 390 by 844, a much shorter phone column; intermediate widths were not separately rendered, so build defensively between the captured sizes: the single column stacks in the same order at every width; the hero character panel and speech panel stack vertically on narrow screens with the speech panel below the character; the choice bar wraps or scrolls its three tiles without crushing their labels, and never covers the speech text; the about statistic, location cards, community counters, and review cards collapse from rows and grids to fewer columns and finally one column; the gallery row scrolls horizontally within its own bounds; the achievement rings shrink proportionally and stay centred; and the footer links wrap above the copyright line. Headline type steps down at narrow widths so nothing clips, statistic numerals scale with their panels, and nothing may scroll horizontally at phone width. Every tile, button, and link stays keyboard reachable with a visible focus outline, and tile enlargement on focus matches hover exactly.

## What does not exist

- No consent or cookie banner, popup, newsletter prompt, award badge, or chat widget anywhere.
- No games catalogue, trailer player, jobs board, role listings, application form, news feed, or second page of any kind.
- No real company, game, character, platform, store, award body, or person named anywhere; fictional names and labelled placeholders only.
- No canvas sequence, video, sprite animation, or external media of any kind; the guide character and team sequence are static placeholder panels.
- No live counters, count-ups, scroll-triggered reveals, ring entrances, parallax, or sideways timeline; unrecorded motion rests settled.
- No form, account creation, sign-in, search, or navigation menu.
- No audio, autoplay, or sound toggle.
- No sticky choice bar following the reader past the hero.

## Build

One self-contained page with semantic landmarks: a header or hero region holding the guide character placeholder, speech panel, and choice bar; a main region holding the about, team, community, achievement, and bonus-level sections in order; and a footer with the legal links and copyright line. Custom properties for the stand-in palette values, transform and opacity for movement, and the measured durations from the motion table applied exactly: the preloader ring fill at 20000 ms ease-in-out without ever gating the hero, the choice-bar shine rotation at 6000 ms linear infinite kept subtle, character tiles scaling on hover and focus at 500 ms, the play call to action and gallery buttons glowing at 500 ms, and footer underlines transforming at 300 ms with instant colour change. Everything marked not recorded is present in its final state in the markup, so the page is fully readable with scripting disabled: the preloader is absent or already dismissed, counters show their settled fictional figures, rings and emblem are fully drawn, and the only scripting the page needs is tile selection and gallery stepping, both plain state changes. Every placeholder carries a text alternative naming what belongs there, decorative shine and ring layers are hidden from assistive technology, and reduced-motion preferences still the shine, dismiss the preloader instantly, and make hover changes immediate.

## Verify

Check the finished page against this prompt: a preloader with studio-mark placeholder, percentage, and orange-red progress ring filling at 20000 ms linear that never blocks the hero and vanishes under reduced motion or without scripting; a hero with a static guide-character placeholder, speech panel, and a pill choice bar holding three fictional character tiles that scale up on hover and focus at 500 ms over a subtle 6000 ms linear shine rotation; an about section with heading, fictional paragraphs, one huge orange-red headcount statistic, fictional office locations, and community fact cards, all settled with no count-up; a team section with a static sequence placeholder and a photograph gallery row whose round previous and next buttons glow at 500 ms and step the row plainly; a community section with static counter panels and fictional review cards with placeholder avatars and star glyphs; an achievement panel of concentric orange-red rings around a placeholder emblem with title, milestone text, and an orange-red play call to action glowing at 500 ms, everything resting in its final state; a bonus-level closing panel with no jobs listings; a quiet legal footer whose links underline at 300 ms with instant colour change; a single stacking column with no horizontal scroll at phone width, responsive behaviour honestly unverified beyond that defensive stacking; and no real brand, game, character, or person named anywhere, no addresses other than .example, no consent banner, no canvas or video, no form, and no invented motion timing anywhere the table says not recorded.
