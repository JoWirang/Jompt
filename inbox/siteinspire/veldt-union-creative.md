---
title: Veldt Union — A Meeting Place for Ambitious Brands
sourceUrl: https://www.motherfamily.com/
siteType: Agency & Studio
author: tole
tags: creative-company, widget-collage, draggable-windows, playful, group-hub
---

# Veldt Union — A Meeting Place for Ambitious Brands

## Role

You are a front-end developer building a single-screen, playful group-hub homepage for Veldt Union, a fictional independent creative company made of many small studios under one roof. The page is not a conventional scrolling marketing page. It is a desktop-like collage: a tiled backdrop fills the whole viewport, several small draggable "widget windows" float on top of it at scattered positions, a bouncing logo mark drifts around the screen like an old screensaver, and a pill-shaped navigation bar is fixed to the bottom centre. Each widget is a miniature doorway into a part of the group — a news flash, a compatibility quiz, a directory of sister studios, a mission chat, a featured-projects carousel, and a welcome note. Build it as one self-contained page with no external images, no external fonts, and no network calls; every picture is a labelled placeholder box.

## Goal

Recreate the feeling of walking into a busy, slightly chaotic creative studio where everything is happening at once on one screen. Within the first viewport a visitor should understand four things: this is a group of many creative companies, not one agency; the group is independent and proud of it; there is recent work worth looking at; and there are playful ways to interact — take a quiz, start a chat, drag the windows around, follow the bouncing logo. The page should reward poking at it: windows can be dragged by their title bars, the project carousel auto-advances with a thin progress bar, the quiz headline wipes in with a clip-path reveal, navigation icons hop up on hover, and the whole composition stays alive without ever scrolling on desktop.

## Rules

- Fictional content only. The brand is Veldt Union; every studio name, client name, project title, person, place, and line of copy in this specification is invented. Do not substitute real companies or real campaign names.
- One screen, no page scroll on desktop. The composition is sized to the viewport (evidence: page height equalled viewport height at both captured sizes, 1440×900 and 390×844). On small screens the widgets may stack into a single column that can scroll, but the desktop view must fit exactly one viewport.
- No cookie banner, no consent dialog, no newsletter modal, no age gate, no preloader that blocks content. Nothing covers the collage on arrival.
- Media is placeholder only: labelled boxes with a short caption inside, for example "Placeholder — quiz artwork". Never hotlink photographs, logos, or video.
- Links are inert: use "#" hrefs or mailto links ending in .example, such as hello@veldt-union.example. No real domains anywhere.
- Motion must match the measured values in §8A. Where a duration is listed as not recorded, choose a restrained default and do not present it as measured.
- Keep text legible over the tiled backdrop: widgets sit on solid or near-solid panels with a hard offset shadow, never bare text on the pattern.
- Respect prefers-reduced-motion: stop the bouncing logo, the carousel auto-advance, and the ticker, and show all content in its final state.

# Replica Specification

## §1 Palette and type

Measured colours, seven maximum, used as the whole palette:

- Deep ink navy `#162d4e` — primary text colour on light panels, the dark widget backgrounds, and the bottom navigation pill.
- Union violet `#464ea2` — accent for links, active states, the quiz panel tint, and hover fills.
- Bubblegum pink `#fc649c` — the quiz widget background and small playful highlights; use sparingly so it stays a surprise.
- Signal green `#78e968` — the mission widget cover and "start" buttons; the loudest colour on the page.
- Mid grey `#e6e6e6` — panel fills for secondary widgets and hairline dividers on light surfaces.
- Pale grey `#f2f2f2` — the lightest panel fill, behind the welcome note and directory list rows.
- Black `#000000` — hard offset shadows, 1px window borders, and text on the green and pink panels.

White is used as the page's paper colour and for text on navy, violet, and black; treat it as the neutral ground rather than an eighth accent. The backdrop tile is a repeating pattern drawn from the navy and violet at low contrast — a subtle grid of small marks or dots — so the coloured widgets pop against it. Measured theme colour for the browser chrome is black.

Type is set in three voices, described by character only. Headlines use a bold, slightly condensed grotesque sans with tight letter-spacing (around −0.02em) and a very tight line-height near 0.9, always uppercase for widget headlines. Body and UI text use a neutral humanist sans at 14–16px. Labels, counters, window titles, and navigation captions use a monospace at 10–12px, uppercase, with generous letter-spacing. Type scales fluidly with viewport width between a mobile floor and a desktop ceiling, in the manner of a clamp() that grows from the small size to roughly 1.4× at very wide screens. The quiz headline is measured at 40px on desktop. Featured-project titles sit near 24–28px. The welcome statement is the largest running text on the page, around 24px, set as a short paragraph rather than a display headline. Buttons are 14px, medium weight, sentence case, inside fully rounded pills (border-radius 100px) with a hard offset shadow that collapses on press. Widget windows have modest corners (6–10px radius), a 1px solid border, and the same hard offset shadow as the buttons, giving the whole collage a sticker-book, cut-paper feel. Spacing is loose and irregular by design: widgets are placed at scattered coordinates with deliberate overlaps, not aligned to a strict grid, though each widget internally uses tidy 16–24px padding.

## Backdrop and bouncing logo

The full viewport is covered by a repeating tile pattern in deep navy and violet, centred and repeating in both axes, fixed in place. On top of it, a large wordmark or logo glyph — rendered as a labelled placeholder outline, roughly 200×47px — drifts continuously around the screen like a DVD screensaver: it travels horizontally across the full viewport width over 13000ms, linear, alternating direction forever, while independently travelling vertically across the full viewport height over 7000ms, linear, alternating forever. Because the two periods differ, the path never quite repeats and the mark occasionally kisses a corner. The mark is semi-transparent or outlined so widgets remain readable when it passes beneath them; it sits behind the widgets and above the tile. It must never capture pointer events. On mobile the bouncing mark may be hidden or reduced; evidence at 390×844 showed the tile and navigation but the drifting mark was not among the running animations, so hiding it on small screens is faithful.

## Bottom navigation pill

Fixed to the bottom centre, offset slightly from the edge, is a horizontal pill bar in deep navy containing six items: Home, Work, Info, Praise, News, Contact. Each item pairs a small icon placeholder (about 30px tall) with a monospace label. On hover, the icon hops upward by 9px and its label fades in, both over 300ms with a standard ease curve; on mouse-leave they settle back over the same 300ms. The bar itself slides up into place on load. The pill has a fully rounded radius, a hard offset shadow, and stays above every widget. On mobile the same pill remains fixed at the bottom, centred, with the six items compressed; labels may shrink but all six destinations stay visible and tappable. A "Skip to content" link exists for keyboard users and is visually hidden until focused.

## News flash widget

A small window, about 265px wide, styled like a breaking-news card. Its title bar carries a monospace label such as "Veldt Wire" and a drag handle. The body shows a bold uppercase headline in the spirit of "Breaking news. So fresh, it's still moving", a short line of supporting copy, a "Tell me more" pill button, and a small counter or index number. The headline area cycles through two or three invented news items — a new studio joining the union, an award shortlist, an office opening in a fictional city — cross-fading between them. The cross-fade duration is not recorded; use a gentle 400ms fade and label it as a default in code comments. The widget background is pale grey with navy text, or inverted navy with white text; either is acceptable as long as it contrasts with its neighbours.

## Compatibility quiz widget

The loudest widget on the page, about 330px wide, on the bubblegum pink background. It asks a two-part flirtatious question in huge uppercase type, stacked in short lines, for example "Do you / love / Veldt?" followed by "Does / Veldt / love you?". Beneath, a monospace kicker reads "Compatibility Quiz" and a large pill button says "Take the Quiz". The headline performs a clip-path wipe reveal: over 2000ms, linear, the text is uncovered from one side, repeating as the two question halves alternate. This wipe was the single most frequent genuine animation in capture, firing again and again as the halves swap, so implement it as a looping two-state reveal rather than a one-off entrance. Clicking the button may flip the widget to a first quiz question with two answer pills; when an answer changes, the answer card flips with a measured keyframe: 1000ms, easing cubic-bezier(0.895, 0.03, 0.685, 0.22), holding still for the first 20%, then translating and rotating 180 degrees with a squash to half height at 95%, settling flipped at 100%. A blinking caret or dot (1000ms ease-in-out, infinite, opacity 1→0→1) may accompany the question text. Keep the quiz to a playful dead end: three invented questions, then a verdict line such as "92% compatible. The other 8% is taste." No form submission, no data leaves the page.

## Studio directory widget

The largest window, about 500px wide, titled with a monospace kicker like "Explore the Union". It lists the fictional sister companies as rows, each row a name plus a one-line boast, for example: "Veldt North — the eldest of the union", "Veldt Harbor — the best slice of culture in town", "Veldt Palm — as recommended by nobody official", "Veldt East — standing out in a city of millions", "Veldt Mitte — the new kid on the block", "Veldt Design — designing the future", "Media by Veldt — a mainline to culture", "The Quiet Little Studio — a sibling from elsewhere", "Veldt Made — making making happen", "Superbloom — content that stops the scroll", "Hearthside — making and baking brands", "The Or Else — there's another way to do it", "Veldt Ventures — dressed to invest", "Veldt Goods — goods that do good". Rows highlight on hover with a violet wash and the row's arrow or thumbnail placeholder scales up slightly; image placeholders in rows fade and scale over 300ms with the standard ease curve, and a group-hover scale to 1.2 was measured on thumbnail elements. Each row is a link with an inert href. The list may scroll internally if it exceeds the window height, with a thin styled scrollbar. On mobile this widget becomes a full-width stacked card and the rows remain tappable.

## Mission chat widget

A window about 450px wide whose cover is signal green with deep navy text, titled "Our Mission". The cover invites the visitor to interrogate the company's beliefs through a mock chat with a fictional character, for example "Mission check with Tomorrow Child", with a "Start Chat" pill button. Beneath or beside the cover are three preset question buttons, in the spirit of "Tell me, what does Veldt believe?", "Why is Veldt an independent company?", and "Corporate philosophy bores me." The question buttons have a translucent dark hover fill with a white border, transitioning background, border, and colour over 300ms ease-in-out. Clicking a question appends it to a small chat transcript inside the widget and types out a short invented answer about independence, big ideas, and not adding garbage to public consciousness. The cover itself flashes when idle or on hover: a measured keyframe alternates colour and background between navy-on-green and white-on-black over 200ms ease-in-out, twice. Use that flash sparingly — on hover or on first view — never as a constant strobe, and disable it under prefers-reduced-motion. The chat is entirely scripted and local; there is no real assistant behind it.

## Featured projects carousel widget

A window about 450px wide titled "Featured Projects" in monospace. It shows one project at a time: a large image placeholder box, the client name in bold (invented clients only, for example "Northwind Audio", "Petal & Post", "Stackhaus", "Orbital Tea", "Ridewell"), a campaign title in sentence case such as "Time and a Place" or "Find the thing you never knew you needed", and a light "View" pill button. Five invented projects rotate automatically. A thin progress bar at the top or bottom of the image fills from 0 to 100% width over 4000ms linear while a slide is shown, then empties over 300ms ease-in as the next slide takes over; on mobile the cycle was also observed at 6000ms, so a slower cycle on small screens is faithful. Slide changes cross-fade the image placeholder's opacity over 300ms with the standard ease curve, with the incoming image slightly translated and settling into place. Hovering the widget pauses the progress bar. Clicking "View" is inert. Small index dots or a "1 / 5" counter in monospace may sit in a corner.

## Welcome note widget

A calmer window, about 330px wide, on pale grey. It carries a large wordmark placeholder, the heading "Welcome to Veldt." and one short paragraph in the spirit of: "Veldt Union is an independent creative company with big ideas that tries not to throw garbage into the ether of public consciousness." A "Find out more" pill button and an "About us" link sit beneath. This widget is the still point of the collage: no looping animation, only the standard 300ms hover transitions on its button and link. It should be placed where the eye lands early — upper left or centre left — so the manifesto is read before the toys are played with.

## Dragging and window behaviour

Every widget window can be dragged by its title bar or drag handle, following the pointer with no lag and no rotation, and brought to the front on grab (z-index increments). While dragging, the window's shadow may deepen slightly; on release it stays where dropped. Dragging must not trigger when interacting with buttons, links, or the directory list inside the window. Windows are clamped so at least their title bar remains inside the viewport. Entrance: on load, widgets fade and rise into place with staggered delays — measured entrance transitions run 600ms with the standard ease curve, some elements offset by a per-item delay variable, and a few rendered durations between roughly 465ms and 552ms were observed mid-stagger. A page-transition overlay in black was present in the stylesheet; if used, it should wipe away quickly on load and never block interaction — its exact timing is not recorded. A transform transition of 1000ms with easing cubic-bezier(0.77, 0, 0.175, 1) was repeatedly observed on elements without a resolved class, consistent with a large panel or overlay sliding; apply it to the entrance of the largest widget or the overlay wipe. One hover zoom was measured at 2000ms with easing cubic-bezier(0, 0.7, 0.56, 1), scaling an element from about 0.83 to 1.0 — use it for a slow, luxurious zoom on the directory widget's featured thumbnail or the welcome wordmark.

## §8A Motion Table

Evidence hierarchy: rendered capture first, then measured stylesheet values, then script literals. Live browser observation was not available to the author of this specification; timings below come from rendered animation events and the site's own stylesheet. "Not recorded" means the motion exists or is implied but no trustworthy duration was measured — never invent a number for it.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Idle, always | Bouncing logo mark | Translate X across viewport width, alternate, infinite | 13000ms | linear | Rendered + stylesheet |
| 2 | Idle, always | Bouncing logo mark | Translate Y across viewport height, alternate, infinite | 7000ms | linear | Rendered + stylesheet |
| 3 | Idle loop | Quiz headline halves | Clip-path wipe reveal, alternating | 2000ms | linear | Rendered, most frequent event |
| 4 | Auto-advance | Carousel progress bar | Width 0→100% | 4000ms desktop, 6000ms mobile | linear | Rendered both viewports |
| 5 | Slide change | Carousel progress bar | Width 100%→0% | 300ms | ease-in | Rendered + stylesheet |
| 6 | Slide change | Project image placeholder | Opacity cross-fade, slight settle | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered |
| 7 | Hover | Directory thumbnail | Scale to 1.2, opacity shift | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered |
| 8 | Hover | Nav icon + label | Rise 9px, label fades in | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered |
| 9 | Hover | Mission question buttons | Background, border, colour shift | 300ms | ease-in-out | Rendered + stylesheet |
| 10 | Load | Widget windows | Fade + rise, staggered delays | 600ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered |
| 11 | Load / panel move | Large panel or overlay | Transform slide | 1000ms | cubic-bezier(0.77, 0, 0.175, 1) | Rendered, element unresolved |
| 12 | Hover | Featured thumbnail / wordmark | Slow zoom 0.83→1.0 | 2000ms | cubic-bezier(0, 0.7, 0.56, 1) | Rendered once |
| 13 | Answer change | Quiz answer card | Flip 180°, squash at 95% | 1000ms | cubic-bezier(0.895, 0.03, 0.685, 0.22) | Stylesheet keyframes |
| 14 | Idle / hover | Mission cover | Colour flash green↔black, twice | 200ms ×2 | ease-in-out | Stylesheet keyframes |
| 15 | Idle | Quiz caret / dot | Blink opacity 1→0→1, infinite | 1000ms | ease-in-out | Stylesheet keyframes |
| 16 | General UI | Buttons, links, rows | Colour / background / border transitions | 300ms | ease-in-out | Stylesheet variable |
| 17 | General UI | Emphasis transitions | Transform with house curve | 650ms | cubic-bezier(0.44, 0.24, 0.16, 1) | Stylesheet variables |
| 18 | Drag | Widget window | Follows pointer, z-index raise | not recorded | — | Implied by drag handles |
| 19 | News cycle | News headline | Cross-fade between items | not recorded | — | Implied by counter |
| 20 | Chat reply | Mission transcript | Typed-out answer | not recorded | — | Implied by chat UI |

Stylesheet timing variables measured: a standard speed of 650ms, a medium speed of 300ms, a slow speed of 600ms, and a house easing of cubic-bezier(0.44, 0.24, 0.16, 1). A secondary easing cubic-bezier(0.785, 0.135, 0.15, 0.86) appears on transform transitions. Spinner, loader-bar, and audio-player keyframes exist in the stylesheet but belong to widgets not prominent on this homepage; do not reproduce them as page furniture.

## Responsive

Breakpoints measured in the stylesheet cluster at 640px, 768px, 1024px, 1280px, and 1536px, with a mobile query below 768px and an extra-wide adjustment near 1900px. Evidence covers exactly two rendered viewports — 1440×900 desktop and 390×844 mobile — so behaviour between and beyond those sizes is inferred from the breakpoint list, not directly observed; say so in code comments rather than pretending otherwise. At desktop size the collage fits one screen with scattered, overlapping windows and the bouncing logo running. At mobile size the page height still equalled the viewport in capture, the navigation pill remained fixed at the bottom, the carousel kept auto-advancing at the slower 6000ms cycle, and the bouncing logo and quiz wipe were not among the running animations — suggesting a simplified composition where fewer widgets show at once, possibly swipeable or stacked behind the carousel. For this replica: below 768px, stack the widgets in a single column in reading order — welcome, carousel, quiz, directory, mission, news — allow vertical scrolling, keep the bottom pill fixed, disable dragging, hide the bouncing logo, and keep the carousel auto-advance with its progress bar. Between 768px and 1024px, a two-column arrangement of windows without overlap is acceptable. Above 1536px, cap the collage width and let the tile pattern fill the margins; type continues its fluid growth to the measured ceiling.

## What does not exist

- No scrolling hero, no full-bleed video background, no parallax sections stacked down a long page.
- No conventional top header with logo left and menu right; navigation lives in the bottom pill only.
- No footer with sitemap columns, social icons row, or legal links on this homepage.
- No cookie or consent banner, no newsletter popup, no chat widget from a third party, no analytics-driven personalisation.
- No real photography, real client logos, or real campaign artwork; placeholders only.
- No pricing, no services grid with icons, no team headshots, no testimonials carousel beyond the playful "Praise" destination in the nav.
- No search box, no language switcher, no dark-mode toggle.
- No form fields anywhere; the quiz and chat are button-driven toys with scripted outcomes.

## Build

Build a single HTML page with embedded CSS and vanilla JavaScript; a framework is unnecessary. Structure: a fixed tile backdrop layer, the bouncing logo layer, a main stage containing seven absolutely positioned widget windows on desktop (news, quiz, directory, mission, carousel, welcome, plus one spare small window if balance requires it), and the fixed bottom navigation pill. Each widget is a section with a title bar (monospace label plus drag handle), a body, and the hard offset shadow. Implement dragging with pointer events on title bars, raising z-index on grab and clamping to the viewport. Implement the carousel with a timer driving both the slide index and the progress bar width, pausing on hover and under reduced motion. Implement the quiz headline wipe with a clip-path keyframe animation alternating between the two question halves, and the answer flip with the measured keyframe. Implement the mission chat as a scripted transcript: three preset questions, canned answers, typed out character by character. Use CSS custom properties for the seven palette colours and the three timing speeds (300ms, 600ms, 650ms) so the motion system stays consistent. All links inert, all media labelled placeholder boxes with dashed inner borders and monospace captions. Contact email, if shown, is hello@veldt-union.example.

## Verify

- Open at 1440×900: the whole collage fits one screen with no scrollbar, the tile backdrop covers the viewport, the logo mark drifts on both axes at visibly different periods, and the bottom pill shows all six destinations.
- Watch the quiz widget for ten seconds: the headline halves wipe in and out on a 2000ms linear cycle without layout shift.
- Watch the carousel: the progress bar fills over about four seconds, empties quickly, and the project changes with a 300ms cross-fade; hovering pauses it.
- Drag every widget by its title bar; each comes to the front, follows the pointer, and cannot be lost off-screen. Buttons and links inside widgets still work and do not start drags.
- Hover the navigation: icons hop 9px and labels fade in over 300ms. Hover directory rows and mission questions: colour shifts complete in about 300ms.
- Click through the quiz to a verdict and the mission chat through all three questions; nothing navigates away and no network requests fire.
- Resize to 390×844: widgets stack in reading order, the pill stays fixed and tappable, the carousel cycles more slowly, and there is no horizontal scrolling.
- Enable prefers-reduced-motion: bouncing, wiping, blinking, flashing, and auto-advance all stop, with all content visible in its final state.
- Search the source: no real brand names, no real domains, no external asset URLs, and no more than the seven palette hex values.
