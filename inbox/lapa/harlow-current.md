---
title: Harlow Current
sourceUrl: https://www.baseamerican.com/
siteType: Business & Services
author: tole
tags: interactive-desk-scene, newspaper-gallery, announcement, hotspot-overlays, minimal-cream
---

# Harlow Current

## Role

You are a front-end developer building a single-page announcement site for Harlow Current, a fictional power company introducing itself to the world through one quiet, playful scene rather than a conventional marketing page. There is no header, no navigation bar, no hero headline block, no feature grid, and no footer in the usual sense. The entire first impression is a wide framed picture of a wooden desk, centred on a pale cream page, with a company wordmark below it and one small text link beneath that. Hidden inside the desk picture are four invisible clickable areas — a folded newspaper in the middle, a small insect near the upper right, a pen toward the lower left, and a phone also toward the lower left — and each one opens a different full-screen overlay: a newspaper gallery, a short insect clip panel, an investor letter card, and a video modal. Small floating labels follow the pointer over those areas on desktop so visitors discover that the picture is interactive. Everything named on the page is invented for this build: the company, the partner name, the newspaper, the letter, the film title, and every line of copy. Add nothing beyond this specification: no pricing, no product catalogue, no blog, no login, no chat widget, and no banner of any kind.

## Goal

One self-contained page that feels like a still life you can poke. The ground is a flat pale cream. In the centre sits a wide sixteen-by-nine frame, no wider than about 1070 pixels, showing a warm wooden desk from above at a slight angle: a folded broadsheet newspaper lying open in the middle, a small potted plant, a green glass bottle, a mug, a phone, and a pen arranged around it, all softly lit like a photograph taken beside a window. Below the frame, centred, is the Harlow Current wordmark at about forty pixels tall, and below that a small underlined-on-hover text link inviting people to come and build with the company, with a tiny flag-like mark beside it. That is the whole visible page. The delight is in discovery: hovering the newspaper, the insect, the pen, or the phone summons a small badge that trails the pointer, and clicking each one opens its overlay with a gentle fade. The newspaper path is the centrepiece — a brief page-opening moment, then an eight-page newspaper gallery you can scroll, open in a zoomable lightbox, and page through. The tone is calm, editorial, and confident, like a printed announcement that happens to be alive. All photography and film are labelled placeholder panels; nothing external is loaded, no real brand, person, publication, or place is referenced, and the page stays fully readable even if every overlay is never opened.

## Rules

- Use only the fictional company name, partner name, publication, letter, film title, and copy written in this prompt. Never substitute a real power company, investor, newspaper, city, or person.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills, and overlay backdrops. Warm wood browns, paper whites beyond the listed white, and bottle greens are described in words and mixed from the measured colours at partial opacity, or carried by placeholder label text alone.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, change state plainly or rest in the final readable state with no invented timing. In particular, never invent a loop length for the desk scene, an entrance sequence for the frame, or a travel duration for the pointer-following badges.
- Respect reduced-motion preferences: when reduced motion is requested, the mobile hotspot glow pulse stops entirely, the desk scene rests as a still panel, and overlay fades become plain state changes.
- All links point to in-page anchors or to addresses ending in .example. The careers invitation points to careers@harlowcurrent.example as a plain link target in the build, and any other outbound-looking link uses a harlowcurrent.example address.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: overhead desk scene with folded newspaper, plant, green bottle, mug, phone and pen".
- No banner, popup prompt, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, in any language, and no small floating consent icon either.
- There is no form anywhere on the page: no email input, no application form, no search box.
- The embedded film in the video modal is a labelled placeholder panel with a play-shaped mark drawn from shapes; it does not load, autoplay, or stream anything, and it makes no sound.
- Hotspots must remain keyboard reachable: a focused hotspot can be activated with Enter or Space, Escape closes whichever overlay is open, and focus returns sensibly to the frame afterwards.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Pale cream #f0eeeb: the page ground and the ground of the newspaper, letter, and video overlays, so every layer feels printed on the same stock.
- Warm ink #292826: body text, the wordmark, link text, close-control glyphs, and the darkest outlines inside placeholder artwork.
- Deep forest #102a17: the darkest green, used for hover states on the sticky careers button and for the deepest shadows inside the desk-scene placeholder.
- Bottle green #1e4d2b: the secondary green accent — the bottle and plant tones in the scene, the small flag-like mark beside the careers link, and active or hover fills on buttons.
- Stone grey #7f7d7a: muted secondary text such as the video-modal subtitle and quiet captions under placeholder panels.
- Pale stone #d8d7d5: hairline rules, the edges of newspaper page panels, and soft divider lines inside overlays.
- Paper white #ffffff: newspaper page grounds, the investor letter card, badge grounds, and the lightbox control glyphs on dark.

The warm wood of the desk, the amber of lamplight, and the near-black of the lightbox backdrop are not carried by measured hex values in this list: render wood and lamplight inside the labelled scene placeholder by mixing bottle green, stone grey, and pale cream at partial opacity, and render the lightbox backdrop as warm ink at high opacity. Never introduce a brown, amber, or extra black hex value. Corners are mostly square: the frame, the overlays, and the newspaper pages have square corners; the sticky careers button is a small rounded rectangle; close controls are small squares with slightly rounded corners, except the lightbox close control, which is round. Shadows are soft and minimal — the page relies on flat cream and hairlines rather than elevation, with only a gentle shadow under the letter card and the lightbox image.

Typography by character only, never by name. Everything is set in one clean geometric sans-serif family with a slightly technical, engineered feel: even stroke weight, open apertures, and tidy numerals. The video-modal heading is the largest text on the page, bold at roughly thirty-two pixels with generous line height. Its subtitle is a quieter medium-weight line at about sixteen pixels in stone grey. The sticky careers button label and badge labels are medium-weight small sans at about sixteen pixels or a little under. The small link beneath the wordmark is tiny — about twelve pixels, medium weight, with compact line height — and reads almost like a colophon line. Body text, where it appears in captions, sits around fourteen pixels. The newspaper pages and the letter card are artwork, so their masthead and headline lettering belongs inside the labelled placeholders: describe a condensed grotesque masthead for the newspaper and a restrained serif-free letterhead for the card, but do not set real publication names. Nothing on the page uses a decorative or handwritten face.

## The frame scene

The page is one viewport tall on desktop and does not scroll. A centred column with generous top and bottom padding holds the frame, the wordmark, and the small link. The frame is sixteen by nine, as wide as the viewport allows up to about 1070 pixels, with square corners and no visible border beyond the edge of the scene itself. Inside it, a labelled placeholder panel stands in for a muted looping film of the desk: warm wood grain, a folded broadsheet newspaper open in the centre with dense columns of unreadable grey text lines and a bold masthead shape, a small leafy plant in a pot, a tall green glass bottle catching the light, a ceramic mug, a dark phone lying face-up, and a slim pen resting diagonally. The scene should feel photographed, not illustrated — soft window light, gentle shadows, nothing cartoonish — but in the build it is a still labelled panel with abstract shapes in the measured colours; it does not play, loop visibly, or show controls, and no loop duration is claimed for it. Over the scene sits an invisible vector layer carrying the four hotspot areas, shaped roughly like the objects they cover: the newspaper in the centre, the insect near the upper right, the pen toward the lower left, and the phone toward the lower left as well, slightly apart from the pen. The hotspots have no visible outline on desktop. Hovering the phone area also fades a small still image in over the phone itself, like the screen waking; render this as a pale panel with a simple play-shaped mark, fading in over the recorded duration in the motion table, and fading back out when the pointer leaves.

## Wordmark and careers link

Directly below the frame, centred, sits the Harlow Current wordmark, about forty pixels tall, in warm ink, set in the geometric sans with tight letter spacing; a small bolt-shaped mark drawn from shapes may precede the words, or the words may stand alone. Below the wordmark, also centred, is the small colophon-style link: a tiny flag-like mark in bottle green and pale cream beside the words "Come build with us". The link rests without an underline and gains a plain underline on hover, with no transition duration — the underline simply appears. It points to a harlowcurrent.example address. This link, the wordmark, and the frame are the only elements visible on load; there is no headline, no paragraph of introduction, and no navigation. The restraint is the message: the scene and the invitation carry the whole announcement. Keep the spacing airy — roughly twenty-four pixels between frame and wordmark, and a smaller gap before the link — so the composition feels like a framed print with a caption beneath it.

## Cursor follower badges

On desktop only, hovering any of the four hotspots summons a small badge that follows the pointer at a slight offset, roughly sixteen to eighteen pixels from the cursor, trailing it smoothly as it moves within the hotspot and disappearing when the pointer leaves. The newspaper badge is a small pill carrying the words "Open the paper". The insect, pen, and phone badges are icon-only shapes — a tiny winged dot, a pen nib, and a play triangle respectively — drawn with simple shapes inside small rounded grounds in paper white or bottle green with warm ink or pale cream glyphs. The badges fade in and out over the short recorded durations in the motion table; their following movement itself is continuous pointer tracking with no fixed travel duration, so do not assign them an easing curve or a lag value. Badges never appear on touch devices, never block the click beneath them, and never appear anywhere except over their own hotspot. They are the only hint that the still life is interactive, so keep them small, crisp, and quick.

## Newspaper opening and gallery overlay

Clicking the newspaper hotspot begins the centrepiece sequence. First, a full-frame overlay fades in over the desk scene carrying a labelled placeholder for a short page-opening film — the broadsheet unfolding toward the viewer — fading in over the longest recorded duration in the motion table. When that moment finishes, the gallery overlay takes over: a full-screen pale cream layer that fades in, the wordmark at its top fading out as the pages arrive, and then a centred scrolling column of eight newspaper page panels fading in together with a sticky careers button. Each page panel is a tall broadsheet proportion, no wider than about 600 pixels, on paper white with pale stone edges, carrying a labelled placeholder describing that page: a front page with a huge condensed masthead reading "The Harlow Current" and a bold invented headline about a new factory and a fresh round of funding, followed by inside pages of dense columns, a large photograph placeholder of a turbine hall, charts drawn as simple bars, a letters page, and a back page with a colophon. All newspaper wording is invented for this build and mostly rendered as unreadable grey column texture; only the masthead and one or two invented headlines are legible. The column scrolls vertically within the overlay with generous padding that shrinks on narrow screens. A sticky button labelled "Come build with us" stays pinned near the bottom of the overlay while pages scroll beneath it, its ground deepening from bottle green to deep forest on hover over the recorded colour transition. A small close control sits in a corner; closing the overlay stops any placeholder sequence, resets the gallery to its initial state, and returns to the desk scene. Clicking any page panel opens the lightbox on desktop.

## Lightbox

The lightbox is a fixed full-screen layer over everything, its backdrop warm ink at high opacity, holding one newspaper page at a time, centred and as large as the viewport allows. It fades in over the shortest overlay duration in the motion table. Controls are minimal: a round close button, and previous and next buttons at the sides, each with a clear accessible label — "Close", "Previous", "Next" — and simple glyphs in paper white. Previous and next move through the eight pages and wrap around at both ends; arrow keys do the same, and Escape closes. On desktop the page can be zoomed up to four times with the wheel or a pinch gesture and panned by dragging, so visitors can read the invented columns; keep the zoom bounded and the pan clamped so the page never gets lost. No zoom or pan timing is recorded, so apply those transforms directly with no invented easing. The lightbox is disabled entirely on touch devices and narrow screens: tapping a gallery page there does nothing, and the scrolling column is the reading experience. Closing the lightbox returns to the gallery at the same scroll position.

## Insect overlay

Clicking the insect hotspot opens a full-screen overlay that fades in over its recorded duration, carrying a labelled placeholder panel for a short film of the small insect — a moth-like creature with patterned wings — wandering across the desk and pausing on the newspaper's edge. The overlay ground is the same pale cream, the panel is centred and wide, and a small close control sits in a corner, its ground shifting on hover over the recorded colour transition. There is no caption, no headline, and no copy in this overlay; it is a moment of pure whimsy, a mascot cameo. In the build the panel is still, labelled, and silent; nothing plays and no duration is claimed for the film itself. Escape or the close control returns to the desk scene.

## Letter overlay

Clicking the pen hotspot opens the letter overlay: a full-screen pale cream layer fading in over its recorded duration, holding a single centred investor letter card. The card is a paper white rectangle with a gentle shadow and pale stone edge, carrying a labelled placeholder for a printed letter: the Harlow Current letterhead at the top, a date line, several paragraphs of invented letter text rendered as readable but fictional prose about building steadier power for the region, a signature shape, and a small line inviting the reader to join the team. The whole card is a link to a harlowcurrent.example address. A small close control sits in a corner with the same hover colour shift as the other overlays. Keep the card proportion like a sheet of letter paper, narrower than the newspaper pages, and let it sit in generous cream space so it feels like a letter laid on a table. No form, no reply field, and no additional copy accompany it.

## Video modal

Clicking the phone hotspot opens the video modal: a full-screen pale cream layer fading in over its recorded duration, holding a centred heading, a subtitle line, and a wide film placeholder panel. The heading reads "Raising a New Kind of Power Company" in the bold geometric sans at roughly thirty-two pixels, centred. Beneath it, the subtitle reads "Harlow Current & Fieldnotes" in medium-weight stone grey at about sixteen pixels — Fieldnotes being a fictional film partner invented for this build. Below the text sits a sixteen-by-nine labelled placeholder panel for the film itself, with a simple play-shaped mark at its centre; in the build it never loads, streams, autoplays, or makes sound, and clicking it does nothing beyond perhaps a plain state change with no invented timing. A small close control sits in a corner, fading and shifting colour on hover over the recorded durations, and Escape closes the modal. A careers link in the modal area repeats the "Come build with us" invitation pointing to a harlowcurrent.example address. The modal is the most conventional element on the page — heading, subtitle, film — and its plainness contrasts deliberately with the playful desk scene that led to it.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Delay | Easing | Keyframes / notes | Status |
|---|---|---|---|---|---|---|---|
| Load | Desk scene panel | Rests as a still labelled panel; no visible loop claimed | not recorded | not recorded | not recorded | A muted looping film exists in the reference but its length was not published or observed | Not recorded |
| Click newspaper hotspot | Page-opening overlay | Fades in over the frame | 1000 ms | 0 ms | ease | Longest fade on the page; sequence then hands over to the gallery | Measured |
| After opening moment | Newspaper gallery overlay | Fades in full-screen | 350 ms | 0 ms | ease | Wordmark and page column follow in the same sequence | Measured |
| Gallery sequence | Gallery wordmark | Fades out as pages arrive | 600 ms | 0 ms | ease | Paired with the page column fade-in | Measured |
| Gallery sequence | Newspaper page column | Fades in | 600 ms | 0 ms | ease | Eight page panels arrive together; confirmed in rendered capture at both sizes | Rendered |
| Gallery sequence | Sticky careers button wrapper | Fades in | 1000 ms | 0 ms | ease | Slowest element in the gallery sequence; confirmed in rendered capture at both sizes | Rendered |
| Click insect hotspot | Insect overlay | Fades in full-screen | 600 ms | 0 ms | ease | Still labelled panel in the build | Measured |
| Click pen hotspot | Letter overlay | Fades in full-screen | 400 ms | 0 ms | ease | Letter card centred on cream; confirmed in rendered capture at both sizes | Rendered |
| Click phone hotspot | Video modal | Fades in full-screen | 400 ms | 0 ms | ease | Heading, subtitle, film placeholder; confirmed in rendered capture at both sizes | Rendered |
| Click gallery page | Lightbox | Fades in over the gallery | 250 ms | 0 ms | ease | Desktop only in use; fade confirmed in rendered capture | Rendered |
| Hover hotspot | Newspaper badge | Fades in and follows pointer at about 18 px offset | 120 ms | 0 ms | ease | Visibility flips with a matching 120 ms delay on exit; following itself has no fixed duration; confirmed repeatedly in rendered desktop capture | Rendered |
| Hover hotspot | Insect, pen, and phone badges | Fade in and follow pointer at about 16 px offset | 150 ms | 0 ms | ease | Icon-only badges; matching visibility delay on exit; confirmed in rendered capture | Rendered |
| Hover phone hotspot | Still image over the phone | Fades in like a waking screen | 800 ms | 0 ms | ease | Mobile variant fades over 600 ms from measured stylesheet; desktop 800 ms confirmed in rendered capture | Rendered |
| Hover | Close controls and careers buttons | Background colour deepens | 250 ms | 0 ms | ease | Colour only; no movement or scale | Measured |
| Overlay open/close | Close controls | Fade with their overlay | 600 ms | 0 ms | ease | Confirmed in rendered capture at both sizes | Rendered |
| Hover | Small careers link under wordmark | Underline appears | not recorded | not recorded | not recorded | Observed underline with no transition declared; appears plainly | Observed, no duration |
| Narrow touch viewport | Mobile hotspot outlines | Glow pulse, stroke opacity rising and falling | 4500 ms | 0 ms | ease-in-out, infinite | A three-second glow with a one-and-a-half-second pause inside each cycle; stops under reduced motion; four outlines confirmed running in rendered mobile capture, per-keyframe ease-in-out | Rendered |
| Click / keys | Lightbox zoom, pan, page change | Transforms apply directly | not recorded | not recorded | not recorded | Zoom bounded at four times; invent no easing | Not recorded |
| Load | Frame, wordmark, link | Rest in final position | not recorded | not recorded | not recorded | No entrance or reveal timing recorded | Not recorded |

Inspection-only values that must not be built: a sub-second linear infinite spin belonging to a stock lightbox spinner that never appears on the page, a half-second transform tilt on a newspaper class that no element carries, and small stock slider and lightbox-control transitions with no matching elements. Do not add a spinner, a tilting newspaper, or slider dots, and do not borrow those values for any element above. Script housekeeping timers — a short delay clearing the lightbox image after close and a resize debounce — are not motion and must not be presented as animation.

## Responsive

Only two viewport sizes were captured for this specification: a desktop size of 1440 by 900 and a mobile size of 390 by 844. Claim nothing beyond those two. At the desktop size the layout is as described: one viewport-tall cream page, the sixteen-by-nine frame centred at up to about 1070 pixels wide, wordmark and small link beneath, cursor badges on hover, and the zoomable lightbox available. At the mobile size the frame becomes taller in proportion — roughly a 3018-by-2160 ratio — so the desk scene crops closer, the mobile hotspot outlines glow on the recorded 4500 ms ease-in-out infinite pulse to advertise their tappability, cursor badges disappear entirely, the lightbox is disabled so gallery pages simply scroll, and the gallery column padding tightens from generous to about sixteen pixels. The wordmark and small link remain centred beneath the frame, and every overlay remains full-screen with its close control reachable by thumb. No intermediate breakpoints or tablet layout were verified, so do not present any as observed; simple fluid scaling of the frame between the two captured sizes is a build convenience, not a claim. Under reduced motion the glow pulse stops at both sizes.

## What does not exist

- No consent or cookie banner, popup, or floating consent icon, in any language.
- No header, navigation bar, menu, breadcrumb, or footer link farm; the wordmark and one small link are the whole chrome.
- No hero headline, introduction paragraph, feature list, pricing, product catalogue, or testimonials.
- No form of any kind: no email input, no application form, no search box, no newsletter signup.
- No autoplaying sound, streaming film, or external embed; every film is a still labelled placeholder.
- No blog, news index, careers listing page, or press kit beyond the newspaper gallery itself.
- No real company, investor, newspaper, film partner, city, or person; everything is fictional and written for this build.
- No chat widget, award badge, countdown timer, exit-intent prompt, or social feed.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no scripts loaded from elsewhere, and no network calls of any kind. Use a generic geometric sans-serif stack chosen by character for all text. Draw the desk scene, newspaper pages, letter card, badges, flag-like mark, bolt mark, and play shapes with inline shapes and labelled placeholder panels using only the seven measured colours at full or partial opacity. Implement the four hotspots as real focusable controls over the scene panel, the four overlays as full-screen layers that fade with exactly the durations in the motion table, the gallery as a scrolling column of eight page panels with a sticky careers button, and the desktop lightbox with bounded zoom, clamped pan, wrapping previous and next, and keyboard support. Everything marked not recorded changes state plainly or rests still. Links point only to in-page anchors or harlowcurrent.example addresses. The page must remain fully readable with motion disabled, with every overlay closed, and with placeholders unfilled.

## Verify

- Check that the only hex values anywhere in the build are the seven listed in the palette section.
- Check that overlay fades use exactly 1000 ms, 600 ms, 400 ms, 350 ms, and 250 ms as assigned in the motion table, badges fade over 120 ms and 150 ms, the phone image over 800 ms, and hover colour shifts over 250 ms, with no other invented durations anywhere.
- Check that the mobile hotspot glow pulses over 4500 ms ease-in-out infinitely and stops under reduced motion, and that no spinner, tilting newspaper, or slider dots exist.
- Check that the frame, wordmark, and small link are the only elements visible on load, that the link underlines plainly on hover, and that no banner, form, header, navigation, or footer exists.
- Check that all four hotspots open their overlays by click, tap, Enter, and Space; that Escape closes any overlay; and that the lightbox wraps through eight pages on desktop and stays disabled on touch.
- Check that every name, headline, and line of copy is the fictional one written in this prompt, and that every outbound-looking link ends in .example.
- Check the layout at 1440 by 900 and at 390 by 844, and make no claim about any other size.
- Check that all placeholder panels carry descriptive labels and that the page reads coherently with placeholders unfilled.
