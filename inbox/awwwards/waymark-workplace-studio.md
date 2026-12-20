---
title: Waymark Workplace Studio
sourceUrl: https://www.thirdway.com/
siteType: Agency & Studio
author: tole
tags: workplace-design, design-build, oval-wordmark, project-carousel, ticker
---

# Waymark Workplace Studio

## Role

You are a front-end developer building the website of Waymark, a fictional workplace design and build studio. The site has two views. The homepage is the primary build: a slim top bar carrying a static clock reading on the left, a centred pill with the studio name and a hamburger mark, and a "Let's talk" pill on the right; a full-screen hero panel with a large centred oval "WM" monogram, a short serif headline, one sentence of introduction, and a "Scroll to explore" cue with a looping arrow; then wide full-width bands in order — a mission statement, an introduction to the studio, a client-name ticker, a row of team portraits that runs off the right edge of the screen, a project carousel with large panels and a white information card at the bottom left, three journal cards, and a footer dominated by an oversized vertical wordmark with a scroll-distance ruler beside it. The second view is one project page, reached from its card in the carousel: a project introduction, a company band, a delivery summary, and two statement sections, closing with the same footer. No real photography or video is loaded anywhere: every image area is a labelled placeholder box in a flat tone, and no video or audio element exists.

## Goal

The site should feel like a calm, confident studio brochure that happens to scroll. Warm cream grounds carry black text, olive-green and deep teal-green accents do the quiet work, and the photography areas — rendered here as flat labelled panels — supply the colour and scale. Type splits into two voices: a large serif-style display voice with wide, unhurried spacing for headlines and statements, and a plain sans-serif for body copy, with small uppercase labels for kickers, counters, and footer details. The identity mark is an oval: a thin outlined ellipse holding the two letters "WM", seen first alone on a blank cream splash, then large and centred over the hero. Motion is mostly small and courteous: pill-button arrows shift and scale under the pointer, team cards darken and lift their captions on hover, journal cards wash with colour while their panels swell slightly, a client ticker drifts sideways forever and pauses under the pointer, and the little scroll arrow loops without end. Everything else rests settled and fully readable.

## Rules

- Use only the fictional studio name, client names, project names, people, places, and copy in this prompt. Invent no further clients, statistics, prices, dates, awards, or contact details.
- Keep the palette to the seven measured hex values below. Add no further hex anywhere, including shadows, borders, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- Motion must follow the motion table: rendered timings first, then measured stylesheet values. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing. The two disclosed stand-in timings — the intro splash and the carousel slide — are labelled as stand-ins wherever they appear and are never presented as measured.
- On load, a blank cream splash shows only the oval "WM" mark, once per session, for a disclosed stand-in of exactly 3 seconds; then the hero panel appears. No splash timing was measured, and the oval's slow outline draw is not reproduced as a timed effect.
- Headline and section text render in their final visible state. No word-by-word fade or slide-up is built, because its timing was not recorded.
- The top bar clock is a static reading, "09:41 GMT". It never ticks. The hamburger, the "Open menu" label, and the "Let's talk" pill are inert: no menu, panel, or form opens behind any of them.
- The project carousel works with arrow controls, starts on slide "03 / 04", and slides one project at a time with a disclosed stand-in transition of exactly 1 second; its project name, specification line, and quote fade over the recorded 200 ms as slides change.
- The footer scroll-distance counter is live: it counts metres scrolled and updates as the visitor scrolls, using a disclosed stand-in mapping of 400 pixels of scroll per metre.
- The only working movements are the carousel arrows, opening the featured project view from its carousel card, and returning to the homepage via the centred name pill. Social labels and footer links are inert and navigate nowhere.
- No banner, consent prompt, popup, chat widget, video, or audio element appears anywhere.

# Replica Specification

## §1 Palette and type

Seven measured colours carry the identity, and they are the only hex values allowed anywhere in the build:

- `#444828` — deep olive-green, the principal accent: section accents, label text on cream, and the oval mark's outline where it sits on light grounds.
- `#3d6062` — deep teal-green, the second accent: statement bands, hover states, and deep placeholder tones.
- `#d4cdb7` — warm pale greige, the quiet ground tone behind cards and the resting tint of pale placeholder panels.
- `#a0947d` — warm mid greige, hairlines, ruler marks, secondary labels, and mid-tone placeholder panels.
- `#ffe7a6` — pale butter yellow, a soft wash used sparingly, including one journal-card hover tint family.
- `#8e7000` — deep mustard, a sparing accent for small marks and one placeholder tone.
- `#f12f2f` — signal red, recorded in the palette and used only for a tiny accent moment, never as a ground.

Everything else is a colour word, never a further hex value. The page ground is warm cream, close to off-white. Text on light grounds is black; text over the hero panel and over dark project panels is white. Cards that float over panels are white. Journal-card hover washes are described in words only — cream, soft blue, and pale yellow — one tint per card. Placeholder panels use flat tones drawn from the measured palette and from named warm neutrals, with their labels centred in black or white at partial opacity, whichever reads against the tone. Corners are mostly square or very slightly rounded; pills are fully rounded, and the monogram is a true oval outline.

Type works in two voices. The display voice is a large serif-style face with wide spacing and calm, even weight, used for the hero headline, the mission statement, section headings, project names, and the giant footer wordmark. The working voice is a plain sans-serif: regular weight for body copy and captions, small uppercase with letter-spacing for labels such as the clock, the slide counter, team names, and footer link rows. Headlines are large but never shout; the footer wordmark, set vertically and oversized, is by far the largest type on the page. Body copy stays short — one or two sentences per band — so the cream ground and the panels do most of the talking.

## Header

A slim top bar sits over the top of both views. On the left is a small uppercase clock reading, "09:41 GMT", rendered as static text; it never ticks and nothing about it changes. In the centre is a rounded pill holding the studio name "Waymark" beside a small hamburger mark, with the label "Open menu" associated with it; the pill is the one working header element on the project view, returning the visitor to the homepage, and on the homepage it rests still. The hamburger itself is inert — no menu opens, because what a full menu contains was not verified, and none is invented here. On the right is a second pill reading "Let's talk"; it is inert and opens nothing. Both pills carry a small arrow glyph. Hovering a pill moves and scales its arrow over 400 ms with the easing cubic-bezier(0.66, 0.01, 0.12, 0.98), while the arrow's colour settles over 500 ms; leaving the pill reverses both. The bar's own colours — text, pill grounds, and hairline borders — cross-fade over 500 ms with cubic-bezier(0.4, 0, 0.2, 1) as the page scrolls between dark panels and cream bands, so the bar stays legible over both. Nothing in the header shrinks, sticks, or changes shape beyond that colour change, and there is no search field anywhere in it.

## Hero

The page opens on an intro splash: a blank cream screen carrying nothing but the oval "WM" monogram, centred, its thin outline in deep olive. The splash shows once per session for a disclosed stand-in of exactly 3 seconds — no splash duration was measured — and then gives way to the hero. The hero is a full-screen panel standing in for aerial footage of a brick building, rendered as a labelled placeholder box in a warm brick-and-stone tone, for example "Hero panel: aerial view of a brick building". No video element exists and nothing plays or sounds. Centred over the panel is the same oval "WM" monogram, now large and outlined in white. Below it, the headline reads "Among good company." in the large serif display voice, white against the panel. Under the headline, one sentence in plain white sans-serif: "Waymark is a workplace design and build studio. We make places where people want to come to work." Near the bottom sits the small label "Scroll to explore" with a small downward arrow beside it. The arrow loops forever: a 2800 ms cycle, eased per keyframe with cubic-bezier(0.45, 0, 0.55, 1), dipping and resetting in a smooth, unhurried rhythm whether or not anyone is watching. The label is not a button and clicking it does nothing. The hero text rests fully visible from the moment the splash clears; no fade timing for the hero's arrival was recorded, so none is claimed beyond the splash stand-in itself.

## Our mission

Below the hero, on warm cream, a wide full-width band carries a single statement in the large serif voice, black on cream, set across most of the width with generous air around it: "Our mission: to build a world where companies and the people in them can do their best work." There is no supporting paragraph, no button, and no image; the sentence is the whole section. It rests in its final visible state — no reveal timing was recorded for statement text, so it simply is there when the visitor arrives, and hovering it changes nothing.

## We are Waymark

The next band introduces the studio. The heading "We are Waymark" stands in the serif display voice, and beneath it one sentence in plain sans-serif: "We design and build workplaces for some of the most forward-looking companies in the world." The band is wide and quiet, cream ground, black text, with the deep olive accent used at most for a small label or rule. Nothing here is a link, and nothing moves on hover or scroll beyond the header's colour cross-fade passing overhead.

## Trusted by the best

The heading "Trusted by the best" introduces the client band. Fourteen fictional client names run in a single horizontal ticker line that drifts sideways continuously: "Northbeam / Pellbrook / Fernway Foods / Maison Lumière / Hartwell Group / Alder & Finch / Kestrel Capital / Brightpath / The National Archive / Ashgrove / Denholm Media / Corvid Partners / Sable & Row / Brindle & Co". The ticker loops over 32000 ms, linear, forever, with the name sequence repeated so the line never shows a gap; hovering the ticker pauses the drift, and moving the pointer away resumes it. The names are plain text in the working sans-serif, evenly spaced, with no logos, no links, and no hover change beyond the pause. Under reduced motion the ticker rests still and the full list remains readable.

## Our Teams

The heading "Our Teams" opens the people section. Five team names are listed as small uppercase labels: "Design / Build / Operations / Workplace / Sustainability". Below them, team portraits run in a horizontal row that deliberately runs off the right edge of the screen, the last portrait cropped by the viewport, inviting a sideways scroll or swipe that the row itself supports. Each portrait is a labelled placeholder panel in a warm flat tone, for example "Portrait panel: studio team member", with a first name attached: "Rowan", "Imogen", "Felix", "Priya", "Marcus", and "Elena", in that order. Arrow buttons beside the row step it sideways; a disabled arrow at either end fades to half strength, its opacity settling over 300 ms with cubic-bezier(0.66, 0.01, 0.12, 0.98). Hovering a portrait on a wide screen darkens it with a black overlay at partial opacity and lifts a caption block up from below the panel's lower edge — caption text rising, fading in, and its container expanding — all over 300 ms with cubic-bezier(0.54, 0.01, 0.31, 0.99); leaving the portrait reverses the three together. The caption repeats the person's first name and team in small text; no surnames, job titles beyond the team names, or biographies are invented. On narrow screens there is no hover, so portraits rest plain with their names visible.

## Our work

The heading "Our work" opens the project carousel: one large project panel at a time, full-bleed within its band, rendered as a labelled placeholder in a deep flat tone, for example "Project panel: office interior, wide view". A white information card floats at the panel's bottom left carrying the project name in the serif voice, a specification line in small uppercase text, and, on wide screens, a short quote. A slide counter reads "03 / 04" on the opening slide, and arrow controls advance or retreat one project at a time. The carousel starts on the third of its four projects. In order, the four projects are:

- "Hartwell Group — City — Full fit-out — Design & Build"
- "Kestrel Capital — City — Full fit-out — Design & Build"
- "Northgate University, Dockside Campus — Dockside — Full fit-out — Tailored", with the quote "The Waymark team genuinely cares. You can feel the difference." attributed to "Maren Ellison, Director of Estates".
- "Pellbrook — City — Full fit-out — Design & Build"

Clicking an arrow slides the carousel one project sideways with a disclosed stand-in transition of exactly 1 second — the slide timing itself was not recorded — while the project name, specification line, and quote fade over a recorded 200 ms with cubic-bezier(0.4, 0, 0.2, 1) as the slide changes, and the counter updates to match. Hovering the white information card washes its ground toward cream over 400 ms. On wide screens a small pointer label in white, blended against whatever sits beneath it, fades in and out over 150 ms as the pointer crosses interactive areas of the page; it carries no text that matters and never appears on narrow screens. Only one card is a door: the "Pellbrook" project opens the project view described below. The other three projects are inert beyond the carousel's own movement, and no project carries a date, tag chip, or award badge.

## Our Journal

The heading "Our Journal" introduces three article cards in a row on the cream ground. Each card is a pale, barely-tinted block with slightly rounded corners, holding a placeholder image panel at the top and a title in plain text beneath. The three titles, in order, are:

- "Designing a workplace that is worth the journey in"
- "A guide to workplace design for technology companies"
- "Is it time to rethink your office? Five signs you have outgrown your space"

Hovering a card washes its ground with colour — cream on the first, soft blue on the second, pale yellow on the third, all named in words only — while its image panel scales up very slightly, to about 1.02 of its size; both changes run over 700 ms with cubic-bezier(0.25, 0.46, 0.45, 0.94), and leaving the card settles both back. The cards are inert: clicking one opens no article, and no dates, authors, or reading times are shown or invented.

## Footer

The footer closes both views on the cream ground. Its dominant feature is the wordmark "Waymark" set vertically, oversized, in the serif display voice, running down the footer's edge like a spine. Beside it sits the scroll-distance ruler: a vertical scale with tick marks and a live counter reading, in its resting form, "You've scrolled 2m" followed by "That's the length of Northbeam's breakfast bar.", with a small thumbnail placeholder panel beside the text. The counter is live — the metre figure updates as the visitor scrolls, using a disclosed stand-in mapping of 400 pixels of scroll per metre — and the thumbnail fades over 250 ms as it arrives in view. The exact mapping behind the comparison was not verified beyond the resting reading, so the stand-in mapping is disclosed here rather than presented as measured.

The footer's working details sit in small plain text: the link "Let's talk" (inert, opening nothing), the email "hello@waymark.example", and the office line "Office: 14–16 Lantern Yard, London". Three social labels follow in a row — "Photo Feed", "Professional Network", and "Video Channel" — all inert. A link row reads "Privacy / Terms / Careers / Sitemap", likewise inert, and heavy footer links draw an underline that grows in width over 250 ms ease-out on hover. The copyright line reads "© 2026 Waymark. All rights reserved." The footer has no newsletter field and no map; it ends the page the way the hero began it, with one enormous piece of type and everything else kept small.

## Pellbrook project intro

Opening the "Pellbrook" card replaces the homepage with the project view, keeping the same top bar, cream ground, and footer. The view opens with the project heading in the serif display voice: "Pellbrook — City — Full fit-out — Design & Build — 10,000 sq ft". Beneath it, one sentence in plain sans-serif: "A flagship home for one of the country's best-loved finance brands". A large placeholder panel in a deep teal-green tone stands in for the project photography, labelled in plain words, for example "Project panel: flagship office interior". The heading, sentence, and panel rest fully visible; no arrival timing was recorded for this view, so nothing fades, rises, or slides in.

## In good company band

A wide band follows, headed "Among good company", with one sentence beneath: "We designed and built Pellbrook's flagship office". The band keeps the homepage's styling — cream ground, black serif heading, plain sans-serif sentence — and carries no image, statistic, or button. It is a statement, not a summary, and it rests still.

## What we delivered

The next band is headed "What we delivered" and answers itself in a single short line: "Full fit-out". No scope list, floor plan, programme, or cost figure follows; none was recorded and none is invented. The brevity is deliberate — the band is a label with its answer, set in the same quiet type as the bands around it.

## Two statement sections

Two further statement bands close the project view before the footer. The first is headed "An office as intuitive as the product" and the second "A space built for the way people actually work". Each stands as a large serif statement on cream with generous space around it and no supporting copy, image, or link. Both rest in their final visible state, and the shared footer — vertical wordmark, live scroll ruler, details, and copyright — follows exactly as on the homepage. The centred "Waymark" pill in the top bar returns the visitor to the homepage view; nothing else on this view navigates anywhere.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. The desktop rendered capture at 1440 by 900 recorded 364 started animations and the mobile capture at 390 by 844 recorded 45, on pages roughly 9,228 and 8,714 pixels tall respectively, with no errors. The headline findings confirm the older reading of the looping scroll arrow and resolve two of its silences: the arrow's easing is cubic-bezier(0.45, 0, 0.55, 1) per keyframe, and the client ticker — previously an unresolved value — runs at 32000 ms linear and pauses on hover. They also add a rich hover layer the older reading missed: pill-button arrows shifting over 400 ms, team-card captions lifting over 300 ms, journal cards washing and swelling over 700 ms, and the header cross-fading its colours over 500 ms as it passes between dark and cream grounds. Fractional durations in the raw capture are interrupted transitions caught mid-flight; the nominal values below are the build values. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it. The intro splash and carousel slide carry disclosed stand-in timings, labelled as such, because the effects themselves were observed but their durations were not measured.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Scroll arrow loop | Load, continuous | "Scroll to explore" arrow below the hero text | Arrow dips and resets in an endless smooth loop | 2800 ms | 0 ms | cubic-bezier(0.45, 0, 0.55, 1) per keyframe | scroll-arrow |
| Client ticker drift | Load, continuous | Client-name ticker line | Names drift sideways in an endless loop, pausing while hovered | 32000 ms | 0 ms | linear | ticker |
| Pill-button arrow shift | Hover | Arrow glyph inside the header and call-to-action pills | Arrow moves and scales under the pointer, reversing on leave | 400 ms | 0 ms | cubic-bezier(0.66, 0.01, 0.12, 0.98) | not recorded |
| Pill-button arrow colour | Hover | Arrow glyph inside the pills | Arrow colour settles alongside the shift | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Header colour cross-fade | Scroll | Top bar text, pill grounds, and hairline borders | Colours cross-fade as the bar passes between dark panels and cream bands | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Team-card caption lift | Hover | Caption block on a team portrait | Caption rises from below the panel edge while fading in and its container expands | 300 ms | 0 ms | cubic-bezier(0.54, 0.01, 0.31, 0.99) | not recorded |
| Team-card darkening | Hover | Overlay on a team portrait | Black overlay at partial opacity fades in over the portrait | 300 ms | 0 ms | cubic-bezier(0.54, 0.01, 0.31, 0.99) | not recorded |
| Team-row arrow state | Scroll or click | Arrow buttons beside the portrait row | Disabled arrow at either end fades to half strength | 300 ms | 0 ms | cubic-bezier(0.66, 0.01, 0.12, 0.98) | not recorded |
| Journal-card wash | Hover | Journal card ground | Ground washes toward cream, soft blue, or pale yellow, one tint per card | 700 ms | 0 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | not recorded |
| Journal-panel swell | Hover | Image panel inside a journal card | Panel scales up very slightly, to about 1.02, and settles back on leave | 700 ms | 0 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | not recorded |
| Carousel text fade | Click | Project name, specification line, and quote | Text fades as the slide changes | 200 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Project card wash | Hover | White information card on the carousel panel | Card ground washes toward cream under the pointer | 400 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Pointer label fade | Hover | Small blended pointer label, wide screens only | Label fades in and out as the pointer crosses interactive areas | 150 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Thumbnail arrival | Scroll | Small thumbnail beside the footer ruler, and small image panels | Panel fades in as it arrives, then rests fully visible | 250 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Footer link underline | Hover | Heavy footer links | Underline grows in width under the link text | 250 ms | 0 ms | ease-out | not recorded |
| Intro splash | Load | Oval "WM" mark on a blank cream screen | Splash shows once per session, then the hero appears; disclosed stand-in timing, not measured | 3000 ms stand-in | 0 ms | not recorded | not recorded |
| Carousel slide | Click | Project carousel | Slides one project at a time; disclosed stand-in timing, not measured | 1000 ms stand-in | 0 ms | not recorded | not recorded |
| Word-by-word text reveal | Scroll | Headline and section text | Observed as a fast word-by-word fade and rise; timing not recorded, so text renders in its final visible state and no reveal is built | not recorded | not recorded | not recorded | not recorded |
| Scroll-distance counter | Scroll | Footer ruler counter | Metre figure updates as the visitor scrolls; no duration applies, mapping is a disclosed stand-in | not recorded | not recorded | not recorded | not recorded |
| Menu opening | Click | Hamburger and "Open menu" label | Menu contents were not verified; the control renders inert and nothing opens | not recorded | not recorded | not recorded | not recorded |

Under reduced motion, the scroll arrow and ticker rest still, the splash is skipped in favour of the hero in its final state, hover washes and lifts become instant state changes, and the carousel changes slides without sliding.

## Responsive

The page was rendered at a wide desktop size and a narrow phone size, and the layout held at both; exact breakpoint values were not recorded, so none are claimed. On narrow screens the bands stack in the same reading order, the hero headline and oval mark scale down while keeping their centred composition, the client ticker keeps drifting, the team portrait row still runs off the right edge and steps sideways, the journal cards stack in a single column, and the footer's vertical wordmark and ruler shrink to fit while the details and link rows stack. Two wide-screen-only details disappear on narrow screens: the project quote inside the carousel's information card, which is shown only on wide screens, and the small blended pointer label, which never appears without a pointer. Team portraits rest plain with names visible, since there is no hover to lift their captions. The top bar keeps its three parts — static clock, centred name pill, "Let's talk" pill — at both sizes. Nothing else is hidden on narrow screens, and no element changes its copy between sizes.

## What does not exist

- No cookie banner, consent prompt, popup, or chat widget anywhere.
- No video or audio element; the hero and every image area are still labelled placeholder panels.
- No live clock; "09:41 GMT" is static text and never ticks.
- No menu behind the hamburger or "Open menu" label, and no panel or form behind "Let's talk"; all three are inert.
- No word-by-word text reveal; headline and section text render in their final visible state.
- No measured splash or carousel-slide timing; both use disclosed stand-ins, 3 seconds once per session and 1 second per slide, and neither is presented as measured.
- No navigation behind the social labels, footer link row, journal cards, or the three non-featured projects; only the Pellbrook card and the centred name pill switch views.
- No client logos, statistics, prices, dates, awards, or testimonials beyond the one carousel quote given above.
- No surnames or biographies for the team portraits, and no scope list, plan, or cost figure on the project view.
- No further hex colours beyond the seven measured values, and no proprietary typeface names.

## Build

Build two views in one page: the homepage and the Pellbrook project view, switching between them when the Pellbrook carousel card or the centred name pill is activated. Use the seven measured hex values exactly as given and colour words for everything else, with warm cream grounds, black text on light, and white text over dark panels. Set headlines, statements, project names, and the vertical footer wordmark in a large serif-style display voice with wide spacing, body copy in a plain sans-serif, and labels, counters, and link rows in small uppercase sans-serif. Render every image area as a labelled placeholder box in a flat tone with its label centred at partial opacity, and the monogram as a thin oval outline holding "WM". Implement the recorded motion exactly: the 2800 ms scroll-arrow loop eased per keyframe, the 32000 ms linear ticker pausing on hover, 400 ms pill-arrow shifts with 500 ms arrow colour, the 500 ms header colour cross-fade on scroll, 300 ms team-card caption lifts and darkening, 700 ms journal washes and panel swell, the 200 ms carousel text fade, the 400 ms project-card wash, the 150 ms pointer-label fade on wide screens, 250 ms thumbnail arrival, and 250 ms footer underline growth. Add the two disclosed stand-ins — the 3-second once-per-session splash and the 1-second carousel slide starting on "03 / 04" — and the live footer counter at 400 pixels per metre. Keep every other element settled, and honour reduced motion by resting everything in its final state.

## Verify

Check that the cream splash shows only the oval "WM" mark once per session for the disclosed 3-second stand-in, then the hero panel with its large oval mark, "Among good company.", the introduction sentence, and the looping 2800 ms scroll arrow; that the top bar shows the static "09:41 GMT", the centred "Waymark" pill, and the inert "Let's talk" pill, with pill arrows shifting over 400 ms on hover and the bar cross-fading its colours over 500 ms on scroll; that the mission, studio introduction, and 32000 ms pausing client ticker follow in order; that the team row runs off the right edge with six named portraits whose captions lift and darken over 300 ms on hover; that the carousel starts on "03 / 04" with the Northgate University project and its quote, slides one project at a time on the disclosed 1-second stand-in with text fading over 200 ms, and only Pellbrook opens the project view; that three journal cards wash cream, soft blue, and pale yellow over 700 ms while their panels swell; and that the footer carries the vertical wordmark, the live scroll-distance ruler with its 250 ms thumbnail, the example email, fictional office line, inert social and link rows with 250 ms underline growth, and the copyright. On the project view, check the Pellbrook heading and sentence, the "Among good company" band, "What we delivered — Full fit-out", the two statement headings, and the shared footer, with the name pill returning home. Confirm no banner, video, audio, live clock, menu, extra hex colour, or invented copy appears anywhere, and that on narrow screens the quote and pointer label are absent while everything else remains in reading order.
