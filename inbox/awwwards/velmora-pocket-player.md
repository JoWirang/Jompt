---
title: Velmora — A Social Pocket Music Player
sourceUrl: https://daydreamplayer.com
siteType: Product
author: tole
tags: music-player, product-landing, scroll-animation, dark, concept-device
---

# Velmora — A Social Pocket Music Player

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page product landing site for a fictional concept music player. You work from this specification only. Every colour, size, and timing below was measured from the reference; anything marked "not recorded" must stay uninvented — choose a tasteful default and label it as your own choice in code comments, never present it as measured.

## Goal

Build one long, dark, scroll-driven landing page that sells a pocket music player as a social object: a full-viewport hero with a giant wordmark, a manifesto, pinned feature sequences, an album-library marquee inside a device UI mock, a social "currently listening" scene, full-screen feature cards, a colourway gallery, a technical spec table, a rotating product wheel, and a loud red footer. The page should feel like a concept film you scroll through: smooth inertial scrolling, pinned scenes that scrub or step through states, masked line reveals, and almost no conventional chrome — navigation is a small floating pill at the bottom centre of the viewport.

## Rules

- Fictional content only: the brand is "Velmora", the device is the "Velmora Pocket", all people, albums, and copy are invented. Never use any real brand, artist, or album name.
- Media are labelled placeholder boxes (device renders, album covers, portraits, video) with a visible label describing what belongs there; do not hotlink real imagery.
- No cookie or consent banner of any kind.
- Emails and external links use `.example` domains only, e.g. `hello@velmora.example`.
- Use at most the seven measured hex values in §1; every other colour is described in words (white, black, warm grey) and derived from those seven.
- Type is described by character, not by proprietary name: a semi-expanded grotesque for display and a humanist sans for UI text (see §1).
- Motion timings come only from the §8A table. Where a row says "not recorded", do not fabricate a millisecond value in comments or copy.
- The concept-device disclaimer modal (§11) is part of the design; keep it.

# Replica Specification

## §1 Palette and type

Measured palette (seven values, used everywhere):

- Page black: `#080808` — the base background of the manifesto and most dark sections.
- Panel charcoal: `#161616` — raised panels, feature-card stage, footer surround.
- Signal red: `#ee4137` — loader field, footer field, accents, fog gradients.
- Mist grey: `#d9d9d9` — primary text on dark, modal surface.
- Device-screen grey: `#e8e8e8` — text inside the device UI mock.
- Mid grey: `#4f4f4f` — borders, secondary buttons, muted labels.
- Ember rust: `#c25946` — the warm end of the hero's diagonal gradient.

White and pure black appear as words only: white for the wordmark letters, spec text, and card surfaces; black for the wheel section surround and modal overlay. Colourway cards sit on a light warm-grey stage (lighter than mist grey, described not hexed) so the dark page flips to light for one act.

Type character:

- Display: a semi-expanded grotesque sans, regular and semibold weights, tight tracking (about −1% of size), line-height 85–100%. Used for the hero line (61px desktop), manifesto (49px), section headers (61px), spec labels (31px), colourway headline (49px), footer wordmark (viewport-relative, about 15vw tall letters).
- UI/body: a humanist sans, regular to bold, used for nav items (16px, semibold), device UI (about 15px menu items, 24px clock), body copy (20–25px, line-height about 129%), and spec values (31px).
- The wordmark itself is not live text: it is a row of individual letter shapes, each about 9.6vw tall with 1vw gaps, white-filled, so letters can stagger in one by one. Rebuild it as inline SVG letterforms or masked text spans with the same proportions.

Global layout: full-viewport-width sections, overflow hidden horizontally, smooth inertial scrolling (lerp about 0.1), scroll locked during the loader and while the modal is open. Corner radii are generous: 50px pills, 30px cards, 41px buttons, full circles for avatars and icon discs.

## §2 Loader

A fixed full-viewport overlay in signal red `#ee4137`. Top centre sits a small stacked logo mark (placeholder box labelled "stacked logo mark"). Bottom-left, the giant wordmark letters stand in a row, initially invisible, rising/fading in one at a time. A fog gradient at the bottom 30% fades from signal red at 25% to transparent, so the letters emerge from red mist. When loading completes the whole overlay is clipped away with a polygon clip-path wipe (from full rectangle to collapsed), revealing the hero; scroll unlocks at the same moment. The exact loader duration is not recorded; keep it brief and never trap the user — add a hard timeout fallback.

## §3 Floating pill navigation

Fixed, bottom 20px, horizontally centred, 300×66px, fully rounded (50px radius), backdrop blur about 16px over a translucent dark fill. Inside, centred with 26px gaps: a 37×37px logo mark (placeholder), then three links — "Main", "Gallery", "About" — in 16px semibold mist grey, letter-spacing −0.16px. Link hover transitions over 250ms (measured `transition: .25s`). The pill can fade out (opacity 0) during pinned full-screen scenes and returns afterwards; it sits above content but below the modal. On the reference the Gallery and About links lead to sibling pages; in this replica they may point to `#gallery` and `#about` anchors or `https://velmora.example/gallery` — do not build extra pages.

## §4 Hero

Full viewport, overflow hidden. Background is a 155deg diagonal gradient from black at 30% to ember rust `#c25946`, over a charcoal base. Layered fog: a bottom gradient rising from mid grey to transparent covering the lower 55%, plus a second fog layer, giving a smoky horizon. A device image (placeholder box labelled "device render, three-quarter view, floating") occupies the top 80vh, object-fit cover. At 75% height, centred, the hero line in 61px display type, mist grey, centred, tight tracking: "A music player built for the now. Seamless, social, and made to move with you." — rewrite in the same spirit for Velmora, e.g. "A pocket player built for right now. Seamless, social, and made to move with you." The giant white wordmark letters anchor the bottom-left, bottom offset 70px, each about 9.56vw tall. An aurora/shader glow layer sits above the image (placeholder: a soft animated gradient glow; exact shader behaviour not recorded). A framing overlay with a huge inset shadow in page black can vignette the edges during the intro; keep it subtle.

Hero entrance: headline lines are masked and rise from 300px below with a 1500ms custom-ease tween, 500ms delay, 200ms stagger between lines (measured in script). Wordmark letters follow the loader stagger.

## §5 Manifesto and teaser

Page-black `#080808` section, top padding 150px, centred column. A text column 833px wide, 49px display type in mist grey, letter-spacing −0.5px, three stacked statements with 50px gaps, each revealed line by line on scroll (lines rise and un-rotate over 1200ms, 100ms stagger, strong ease-out — measured). Copy arc (rewrite, keep the beats): portable players always shaped how we listen → music is no longer just personal, it is social → music is not just heard, it is felt, together. All caps for these statements.

Below, a tall image stage (1170px desktop) with a full-bleed image at 50% opacity (placeholder: "two device colour variants, lifestyle photo"), parallaxing on scroll. Centred over it, a "Watch Teaser" glow button: 285px wide pill, dark inner fill, with two animated light streaks chasing along its top and bottom borders (star-movement keyframes, 10000ms linear, infinite alternate — duration measured in rendered capture). Two short paragraphs flank the stage at 60% height, space-between, each 400px wide, 20px mist grey: one about connecting/sharing/discovering together, one about the device being crafted with precision, minimal and tactile. A muted autoplaying teaser video area with an "Unmute" control may sit in this section (placeholder box labelled "teaser video"); never autoplay sound.

## §6 Feature pin — connect, identity, listen together

A pinned full-viewport scene on panel charcoal `#161616` with side gradient veils (500px wide, mirrored left/right). Centred text block 911px wide cycles through three feature statements as the user scrolls: each has a 39px display header and 25px humanist body (line-height 129%), masked line reveals (1200ms, 100ms stagger, strong ease-out; exit lines drop −100px and rotate 3deg over 300ms with strong ease-in — measured). The three beats (rewrite): connect instantly with nearby listeners; build your music identity; listen together anywhere, with discovery through your circle. Behind/around the text, floating portrait chips (placeholder circles with initials) drift; a row of initial avatars (two-letter monograms, some overlapping, a "+4" overflow chip) illustrates the friend circle. Avatar discs are 30px, white 1px border, overlapping by 8px, initials about 11px semibold, on coloured fills (amber, violet gradient, sky blue, pink gradient, white, dark — described in words, no extra hex).

## §7 Album library marquee inside device UI

A pinned scene presenting the device's library screen: a 772×290px UI panel centred slightly above middle, perspective 1000px. Top row: a bold 24px clock ("11:27" style, invent your own time), status glyphs, and a menu row — "Discover", "Library · Albums" (selected, bold), "Friends", "Live Sessions" — 15px device-screen grey, unselected at 65% opacity. Behind/below the panel, a horizontal marquee of album cards scrolls endlessly: each card 184×184px, cover placeholder with 15px radius, title and artist in small text, and a cluster of listener avatar discs in a corner. The marquee track is max-content width, 8px gaps, translating −1728px over 30000ms linear infinite (measured keyframes), duplicated for a seamless loop; on small screens the travel is −1395px. Cards tilt in 3D on hover (rotateX/rotateY from pointer position, perspective 1000px, 200ms tween, scale about 1.02–1.05, drop shadow — measured). Section header above: "Plays all your favourites," continuing "access millions of tracks instantly, or use Velmora Link to load your personal library onto the device. No Wi-Fi? No problem." (rewrite the second half in your own words). The whole UI fades/scales in on enter and out on leave with 150ms opacity tweens (measured).

## §8 Social scene — currently listening

A scene built around presence: giant outlined/filled words "SHARE CONNECT DISCOVER" as a backdrop marquee or stacked display text, a device card showing "Currently Listening" with a fictional track title and featured artist, a listener portrait (placeholder) with a fictional name, and copy beat "Connect with who you love" (rewrite). Portrait circles of friends orbit or float with slow individual float loops (opacity pulse to 0.1 over 1000ms, yoyo, repeat infinite, delay staggered by index × 500ms — measured for the pulsing dots). An expanded pill card animates open on scroll: scale from 0 to 1 over 400ms with a back-out ease (overshoot 1.1), then width expands to 460px over 200ms; it collapses in reverse (measured). Glow-button border streaks (same star-movement treatment as §5) may frame the call to action. Exact orbit paths are not recorded; keep movement slow and ambient.

## §9 Full-screen feature cards

A pinned stack of full-viewport cards on panel charcoal. Each card: 80px circular icon disc in dark grey at top (margin-top 50px, glyph about 36px), and a text block bottom-left (margin-bottom 150px): 39px display header, 25px body at 666px width. Cards start translated 100vh down and slide up over each other as scroll progresses, with slight 3D rotation (rotateX 3deg, rotateY ±5deg, scale 0.9, x offset ±50px) in a scrubbed timeline of 333ms steps (measured). A giant 92px gradient headline ("And that's not all" beat — rewrite) sits at 20% height behind the stack. Card beats (rewrite): premium DAC with USB-C / 3.5mm / 6.35mm outputs and "crisp sound out of every connection"; private mode; an always-online assistant with built-in eSIM, no Wi-Fi needed. Keep three to four cards.

## §10 Colourways

The page flips light. First a full-viewport stage on light warm grey with a huge device image anchored to the bottom (120% height, object-fit contain, placeholder labelled "device front view, hero colourway"), headline at left centre: "Coloured like no other" in 49px display type, dark grey text, words staggered in on scroll (150ms duration, 80ms stagger — measured). Then a variants act: six large cards, each 80vh square, 30px radius, 1px light border, pale grey fill, arranged in a horizontal row starting offset 600px from the left with 16px gaps, scrubbed sideways as the user scrolls (exact scrub distance not recorded). Card anatomy: header row padded 33px, space-between — left, a two-line text block (small semibold grey descriptor over the colourway name, both about 2.5vh); right, a colour disc 5vh with the name beside it. Device image centred at 90% width. The six fictional colourways (names invented, keep the arc): "Starter" (the one that started it all), "Stealth Black" (truly stealthy), "Electric Violet" (old translucent tech), "Snow White" (pure, futuristic), "Aqua Blue" (a breath of clarity), "Retro" (classic tones, modern twist), plus optionally "Vista" (window to new horizons) if you want seven. Wait — that is seven with Vista; the reference lists Starter, Stealth Black, Electric Purple, Snow White, Aqua Blue, Retro, Vista. Use six or seven, but keep names fictionalised as above.

## §11 Specs and concept modal

"Let's get technical" — 61px white display header, centred, margin-bottom 100px. Spec rows full width: each row is a flex line, space-between, padding 20px vertical and 20vw horizontal, label left (31px display, white, mix-blend-mode difference), value right (31px humanist, white, difference blend). On hover, a white background panel slides up from below the row (top 100% → 0) over 250ms, and the difference blend inverts the text (measured). Rows (values measured, keep or adjust consistently): Height 66mm, Width 130mm, Depth 18mm, Weight 213g, Display (invent: 3.4-inch OLED), Firmware "VelmoraOS", Battery 2800mAh, Connectivity (invent: Wi-Fi 6, Bluetooth 5.3, eSIM), Box Contents (device, plastic carry case, cable). Behind the table, a huge circular outline (1289px) with a blurred rotating blob (200% × 30%, rotate 35deg, blur 100px) and a device outline image; a small glowing dot travels a diagonal path (left 0→100%, top 100%→−50px) over 5000ms linear infinite (measured keyframes).

Concept modal: triggered from the footer credits / buy-style button. Fixed full-viewport, black overlay at 60% opacity, centred card 776×599px, mist-grey fill, generous radius. Title 36px semibold: "Thank you for your interest, but Velmora is only a concept." Subtext 20px. Two contact columns (fictional designer and developer names with roles), square 95px link tiles in mid-light grey with 25px radius, and a 284×72px outline pill button "Close" (41px radius, mid-grey border and text). Modal fades in over 100ms; the card clip-reveals upward over 500ms with a power2-out ease and 500ms delay (measured). Scroll locks while open.

## §12 Rotating wheel and red footer

Wheel section: black surround, inner panel light grey (`#d9d9d9` family, measured panel is a near-white grey — use mist grey), inset by 20px sides / 25px top-bottom, 30px radius, height 845px, overflow hidden. Top centre: small logo (42px tall), then a 39px semibold charcoal headline about 390px wide ("Built to be as bold as the people who use it" beat — rewrite), then the 284×72px outline pill button. Below, the signature move: a giant wheel 6000×6000px, translated down 3000px so only its top arc enters the panel, rotating one full turn over 120000ms linear infinite (measured). Device images (676×333px placeholders) are placed around the rim every 15 degrees, each rotated to its angle and pushed out 3000px, so devices slowly parade across the arc like a ferris wheel. Smaller breakpoints use 4000px/2000px and 3000px/1500px wheel geometry (measured keyframes).

Footer: 720px tall, signal-red field `#ee4137` over charcoal. Top-left, a vertical nav list (display semibold header, then 25px-tall overflow-hidden link rows whose text slides up on hover, duplicate line stacked above). Bottom-right, right-aligned 24px disclaimer text and a semibold 20px "Credits" button that opens the §11 modal. Bottom-left, the giant wordmark again, letters about 15vw tall in near-black, 1vw gaps. Top-right, a huge 700×700px logo outline watermark, red fill with charcoal stroke, partially cropped. A hand-drawn path (SVG stroke) draws itself over 2000ms ease-in-out forwards (stroke-dashoffset 2000 → 0, measured) as a signature flourish. Footer copy includes the concept disclaimer and `hello@velmora.example`.

## §8A Motion Table

| Element / trigger | Effect | Duration | Easing | Source |
|---|---|---|---|---|
| Loader wordmark letters | fade/rise in, staggered | not recorded | not recorded | script structure |
| Loader exit | clip-path polygon wipe, scroll unlock | not recorded | not recorded | CSS + script |
| Nav link hover | colour/opacity transition | 250ms | default | measured CSS |
| Pill nav show/hide | opacity transition | 200ms | ease | rendered capture |
| Footer nav link hover | text slide-up (top) | 250ms | ease | rendered capture |
| Hero headline lines | rise from y 300px, masked, 200ms stagger, 500ms delay | 1500ms | custom ease | measured script |
| Manifesto lines on enter | rise + un-rotate, 100ms stagger | 1200ms | power4.out | measured script |
| Feature text lines on enter | rise + un-rotate, 100ms stagger | 1200ms | power4.out | measured script |
| Feature text lines on leave | drop −100px, rotate 3deg, 100ms stagger | 300ms | power4.in | measured script |
| Glow button border streaks | light streak translate ±100%, fade, alternate | 10000ms | linear | rendered capture + CSS keyframes |
| Album marquee | translateX 0 → −1728px, loop | 30000ms | linear | measured CSS keyframes |
| Album marquee, small screens | translateX 0 → −1395px, loop | 30000ms | linear | measured CSS keyframes |
| Album card hover tilt | rotateX/rotateY, scale 1.02–1.05, shadow | 200ms | default | measured script |
| Device UI enter/leave | opacity fade | 150ms | default | measured script |
| Presence dots pulse | opacity to 0.1, yoyo, infinite, delay index×500ms | 1000ms | default | measured script |
| Expanded pill open | scale 0→1, then width to 460px | 400ms, then 200ms | back.out(1.1) | measured script |
| Full-screen cards stack | slide up, rotateX 3deg, rotateY ±5deg, scale 0.9, scrubbed steps | 333ms per step | scrubbed | measured script |
| Colourway headline words | opacity in, 80ms stagger | 150ms | default | measured script |
| Colourway cards row | horizontal scrub | not recorded | scrubbed | script structure |
| Spec row hover | white panel top 100% → 0 | 250ms | default | measured script |
| Spec background dot | diagonal travel left 0→100%, top 100%→−50px, loop | 5000ms | linear | measured CSS keyframes |
| Wheel rotation | rotate 0 → 1turn, loop | 120000ms | linear | measured CSS keyframes |
| Footer signature path | stroke-dashoffset 2000 → 0 | 2000ms | ease-in-out | measured CSS keyframes |
| Modal overlay fade | opacity in | 100ms | default | measured script |
| Modal card reveal | clip-path polygon rise, 500ms delay | 500ms | power2.out | measured script |
| Page transition (sibling pages) | view-transition slide/rotate | 800ms | cubic-bezier(0.76, 0, 0.24, 1) in / cubic-bezier(0.22, 1, 0.36, 1) out | measured script |
| Smooth scrolling | inertial lerp about 0.1 | continuous | — | measured script |
| Aurora/shader glow | animated gradient glow | not recorded | not recorded | structure only |
| 3D device model rotation | scroll-scrubbed rotation/scale in one pinned scene | not recorded | scrubbed | script structure |

## Responsive

Measured breakpoints: 1324px, 1000px, 970px, 924px, 820px, 800px, 724px, 500px, plus height-based queries at 840px, 650px, and 570px. At 1324px and below, type and stage sizes step down (hero/manifesto headers shrink, spec row padding narrows). At 724px and below the layout switches to dedicated mobile variants: the album marquee uses the −1395px travel, social and feature scenes swap to mobile compositions, colourway cards stack in a column with 120px top margin and 20px gaps, the wheel uses the 3000px/1500px geometry, and the footer wordmark scales with viewport width. The floating pill nav persists at the bottom on mobile. Height queries compress pinned scenes on short viewports. Verify at 1440×900 and 390×844; intermediate widths follow the breakpoints above. Honest limit: exact per-breakpoint pixel values beyond those listed were not all recorded — interpolate sensibly between the measured desktop and mobile states.

## What does not exist

- No real product, price, cart, checkout, or pre-order flow — the device is a concept and the modal says so.
- No account system, login, or real social graph; avatars and listeners are fictional placeholders.
- No working music playback; the device UI is a visual mock and the teaser is a placeholder.
- No blog, press kit, support centre, or legal pages beyond the footer disclaimer.
- No cookie/consent banner, newsletter form, or analytics UI.
- No light-mode toggle; the single light act is the colourway section.
- Gallery and About are sibling pages on the reference and are out of scope here.

## Build

Single-page build, framework of your choice. Structure: loader overlay, floating pill nav, hero, manifesto/teaser, pinned feature scene, album marquee scene, social scene, full-screen cards, colourways, specs, wheel, footer, concept modal. Use a scroll-animation library with pinning and scrubbing plus smooth inertial scrolling (lerp about 0.1); masked line reveals via overflow-hidden line wrappers. The wheel is pure CSS keyframes on a 6000px disc. The marquee is duplicated content with the measured keyframe travel. Placeholder boxes carry visible labels and the section's aspect ratios. Keep the seven hex values as CSS custom properties; derive everything else from them or from white/black. Respect `prefers-reduced-motion` by disabling pinning, marquee, and wheel rotation. Ensure the loader always dismisses (timeout fallback) and the modal is keyboard-dismissible with focus trapped while open.

## Verify

- Loader dismisses and scroll unlocks; wordmark letters stagger; no trapped overlay.
- Pill nav stays bottom-centred, blurs content behind it, links hover in 250ms.
- Hero gradient, fog, 61px headline, and 9.6vw wordmark match §4 at 1440×900.
- Manifesto and feature lines reveal at 1200ms/100ms stagger; exits at 300ms.
- Marquee loops seamlessly at 30000ms linear; cards tilt on hover in 200ms.
- Spec rows invert via difference blend with the 250ms white panel; values match §11.
- Wheel rotates one turn per 120000ms; devices parade on the arc at desktop and mobile geometry.
- Footer is signal red with 15vw wordmark, slide-up nav links, and the 2000ms signature draw.
- Modal opens from Credits, clip-reveals in 500ms, closes via button and Escape, scroll locks.
- Only the seven §1 hex values appear in the stylesheet; no real brand/artist/album names anywhere; all links use `.example`.
- At 390×844: mobile marquee travel, stacked colourway cards, pill nav intact, no horizontal scroll.
