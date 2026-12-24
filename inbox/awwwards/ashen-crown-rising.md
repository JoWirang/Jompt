---
title: The Ashen Crown — Rise of the Ember Seer
sourceUrl: https://pendragoncycle.com/
siteType: Music, Film & Entertainment
author: tole
tags: streaming series, cinematic, dark fantasy, trailer, immersive
---

# The Ashen Crown — Rise of the Ember Seer

## Role

You are a front-end developer and interaction designer rebuilding a single-screen streaming-series homepage as a faithful, self-contained replica. Treat the page as a cinematic poster that breathes: a near-black charcoal field, warm bone-white old-style serif type, a full-bleed moving-image backdrop represented by labelled placeholder frames, a sound gate, a fixed header with a full-screen video-backed menu, and a small trailer card anchored to the lower right. Every word, name, place, character, date, and number in this specification is fictional and must be used exactly as written here; do not substitute real-world brands, people, titles, or streaming services.

## Goal

Build one immersive homepage for a fictional seven-part dark-fantasy series called "The Ashen Crown: Rise of the Ember Seer", premiering on the invented streaming service Northlight+ on 14 March. The page is a single viewport tall with no scrolling content below the fold: it opens behind a preloader with a percentage counter and an "Enable sound" gate, then reveals a full-screen atmospheric backdrop, the series title treatment, a circular glyph touch-point at the centre inviting the visitor to "Enter the story", a "Watch Trailer" control, and a footer row with legal links and a "Subscribe" call to action. A "Menu" button opens a full-screen navigation overlay whose seven destinations — Home, The Story, The Map, The Episodes, The People, The Lineages, Subscribe — each carry their own looping backdrop frame. The overall feeling is hushed, ancient, and expensive: parchment tones on charcoal, hairline rules, small-caps-feeling link type, and slow expo-eased motion. Nothing should bounce, flash, or hurry.

## Rules

- One page only. Navigation items may point to in-page anchors or to placeholder destinations using the `.example` domain pattern, for example `https://ashencrown.example/story`. Never use a real domain.
- The only email address allowed is `letters@ashencrown.example`. No telephone number appears anywhere on the page.
- All imagery and moving imagery is represented by labelled placeholder boxes. Each placeholder states its subject in plain words, for example `[Placeholder moving image: mist rolling over a flooded stone causeway at dawn]`, and keeps the aspect ratio and cropping behaviour described for that slot. Do not hotlink photographs or video and do not invent media URLs.
- Use only the measured hex colours listed in §1. Every other colour must be described in words or derived as a transparent tint of those colours.
- Do not name or embed any proprietary typeface. Describe and implement the type character only: an old-style serif with bracketed serifs and gentle stroke contrast for body and title lines, a more inscriptional display serif for large titles, an italic serif for whispered asides, and a small-caps-feeling serif for links and labels.
- Do not add a cookie banner, consent dialog, newsletter pop-up, chat widget, or marketing overlay of any kind.
- Do not add sections, episode listings, cast grids, testimonials, ratings, pricing, awards, or social proof that are not specified here. The destinations named in the menu are links only; their pages do not exist in this build.
- Motion timings must follow §8A exactly. Where §8A says "not recorded", use a restrained default in the same family (a slow expo-eased fade or rise) and do not present an invented duration as measured fact in comments or copy.
- Sound is never required and never autoplays with audio. The sound gate is a visual state only in this replica: choosing "Enable sound" or clicking anywhere dismisses it, and the header audio toggle switches its animated bars between a lively and a subdued state.
- Respect `prefers-reduced-motion`: disable the backdrop drift, split-word rises, menu backdrop cross-fades, cursor ring, and audio-bar pulsing, and show all content in its final state immediately.
- Keep the page fully usable with keyboard alone: visible focus states, a logical tab order, the menu and trailer closable with Escape, and all links and buttons reachable without hover. The custom cursor is decorative and must never hide the native pointer for keyboard or touch users.

# Replica Specification

## §1 Palette and type

The palette is a charcoal-and-parchment scheme. The page ground is a deep charcoal `#1a1a1a`, and the deepest fields — the full-screen trailer surround and the darkest scrims — are pure black `#000`. Primary text is a warm taupe-grey `#9c8e7d`, quiet against the dark ground. The bright voice of the page — the title treatment, menu labels, the cursor dot and ring, and text that must sit over imagery — is a warm bone white `#fff5eb`. A pale parchment `#ece6d7` is reserved for the central glyph emblem and fine ornamental linework. Raised panels and the menu backdrop tint use a slightly lifted charcoal `#262626`. A single blood-red accent `#a83042` appears sparingly: the premiere date, the active menu marker, and the hover state of the "Subscribe" call to action. Hairline dividers are the bone white at low opacity; secondary text is the taupe at reduced opacity; scrims over placeholder frames are black fading to transparent. Selection colour is inverted: bone-white ground, charcoal text. No gradients are used except those black scrims and a soft vignette darkening the corners of the backdrop.

Type character: four serif voices, all old-style in spirit. The title voice is an inscriptional display serif with flared, chiselled terminals, set large with tight leading for the series title and menu destinations. The primary voice is a bookish old-style serif with bracketed serifs, used for body lines and the preloader invitation. The italic voice is a flowing calligraphic serif italic reserved for whispered asides such as the premiere line. The link voice is a small-caps-feeling serif, slightly letterspaced, used for navigation, buttons, and footer links, often in uppercase. Micro-labels are small and uppercase; numerals in the preloader counter are tabular so the percentage does not jitter. Underlines are reserved for the animated treatments described in §8A — a short centred tick beneath the Menu button and sweeping rules beneath links — never as static decoration.

Layout character: the page is composed on a wide grid with generous outer padding, everything pinned to the viewport edges — header at the top, preloader invitation anchored low-centre, trailer card at the lower right, footer row along the bottom. Corners are square except for the circular audio toggle, the circular glyph touch-point, and the cursor ring. Shadows are essentially absent; depth comes from scrims, the vignette, and type layered over imagery.

## §2 Preloader and sound gate

On first load the charcoal ground covers the viewport while the backdrop frame loads behind it. Low on the screen, centred, a stacked column appears: a large percentage counter climbing from "00" to "100" in the display serif, beneath it an uppercase invitation in the primary serif reading "Click anywhere to enable sound", and a bordered "Enable sound" button whose first letter is set larger than the rest, like an illuminated initial. The invitation words rise in one by one with a short stagger, as described in §8A. There is no spinner graphic and no progress bar beyond the counting numeral itself.

Choosing "Enable sound", or clicking anywhere on the gate, dismisses the preloader: the counter and invitation fade and sink away, the backdrop brightens from near-black to full exposure, and the header, title treatment, glyph, and trailer card settle into place. If assets are instant, the counter may be skipped entirely rather than flashed, but the sound invitation remains until the visitor acts or a few quiet seconds pass. The gate must never trap keyboard focus — the "Enable sound" button is reachable by tab, Escape dismisses the gate silently — and it disappears completely for reduced-motion users, who land directly on the composed page.

## §3 Header

A fixed header spans the top of the viewport, transparent over the backdrop, with three zones. On the left, a "Menu" button in the link voice, bone white, with a short centred hairline tick beneath the word that stretches on hover. In the centre, the series wordmark "The Ashen Crown" in the display serif at modest size, with the subtitle "Rise of the Ember Seer" in smaller italic beneath or beside it on wide viewports. On the right, a circular audio toggle: a hairline bone-white ring, roughly a finger-width across, containing five thin vertical bars of equal height aligned to a common baseline. While sound is on, the bars pulse in a staggered wave; while muted, they rest at a low, even height. The toggle carries the accessible name "Mute" when sound is on and "Unmute" when it is off, and its hit area extends well beyond the visible ring. The header fades and drops in once the gate clears, and it stays above every other layer except the menu overlay and the full-screen trailer.

## §4 Backdrop and title treatment

The hero is the whole viewport. A full-bleed placeholder frame shows `[Placeholder moving image: a flooded causeway crossing black water toward a ruined watchtower, mist drifting left to right, embers rising]`, cropped to cover, with a slow, almost imperceptible drift and scale so the scene feels alive without demanding attention. A vignette darkens the corners and a black scrim deepens the lower third so overlaid type stays legible.

Centred in the upper-middle of the frame sits the title treatment: a small uppercase eyebrow in the link voice reading "Northlight+ Original Series", then the title "The Ashen Crown" in very large display serif, bone white, broken across two deliberate lines — "The Ashen" / "Crown" — with the subtitle "Rise of the Ember Seer" in italic serif beneath it. Below the subtitle, a premiere line in the italic voice reads "The seven-part series premieres 14 March", with the date picked out in the blood-red accent. Each line of the treatment rises into place word by word after the gate clears, following §8A. No buttons or badges sit inside the title block; the invitation to act lives in the glyph and the trailer card.

## §5 The glyph touch-point

At the exact centre of the viewport, overlapping the lower edge of the title block, sits a large circular touch-point, roughly three-quarters of the viewport height across on desktop, drawn as a thin parchment ring with an irregular, hand-cut glyph emblem inside it: `[Placeholder emblem: a ring of nine uneven standing stones around a single ember, drawn in fine parchment linework]`. The emblem is quiet at rest, at low opacity. On hover or keyboard focus it brightens, the ring completes itself with a slow drawing motion, and a caption in the link voice fades in beneath it reading "Enter the story". Activating it follows the story destination, `https://ashencrown.example/story`. On touch devices the caption is always visible, since there is no hover. The glyph is the page's single grand gesture; everything else defers to it.

## §6 Trailer card and full-screen trailer

Anchored to the lower right, above the footer row, sits a trailer card at a 16:9 ratio, no wider than about thirty rem. It shows `[Placeholder moving image: a hooded figure lifting a lantern in a pine forest, snow falling through the light]` with a centred play triangle in bone white and a caption row beneath: "Watch Trailer" in the link voice on the left and "Official Trailer · 2:43" in small taupe type on the right. Hovering the card lifts its exposure slightly and grows the play triangle a touch. The whole card is one button with the accessible name "Watch trailer".

Activating the card opens the full-screen trailer: a black surround fills the viewport, the 16:9 placeholder frame `[Placeholder video: official trailer for The Ashen Crown — Rise of the Ember Seer]` centres itself with letterboxing as needed, and a "Close" control in the link voice sits at the top right. The trailer layer traps focus while open, closes on Escape, and returns focus to the trailer card. No autoplay sound, no scrub bar styling, and no end-screen recommendations are specified; a plain native-feeling control row is enough.

## §7 Full-screen menu

Activating "Menu" opens a full-screen overlay on the lifted charcoal field. Behind the list, a full-bleed placeholder frame shows the currently highlighted destination's scene, cross-fading as the visitor moves down the list. The seven destinations are stacked vertically in large display serif, bone white, each row pairing the destination name with a small taupe numeral:

1. "01 — Home" — `[Placeholder moving image: mist over the flooded causeway]`
2. "02 — The Story" — `[Placeholder moving image: a war-band crossing a frozen river at dusk]`
3. "03 — The Map" — `[Placeholder moving image: a parchment map unrolling under candlelight]`
4. "04 — The Episodes" — `[Placeholder moving image: seven standing stones in a flooded field]`
5. "05 — The People" — `[Placeholder moving image: faces lit by firelight in a timber hall]`
6. "06 — The Lineages" — `[Placeholder moving image: carved family sigils on a stone wall]`
7. "07 — Subscribe" — `[Placeholder moving image: an ember carried through darkness in cupped hands]`

Each destination is a link to its `.example` address, for example `https://ashencrown.example/map`. Rows rise in with a short stagger when the overlay opens; the hovered or focused row brightens to full bone white while its neighbours dim to taupe, and its backdrop frame fades in behind the list. The current page, "Home", carries the blood-red marker. A "Close" control sits at the top right, mirroring the header. The overlay traps focus while open, closes on Escape, returns focus to the Menu button, and the page behind it does not scroll.

## §8 Footer row

Along the bottom edge, a single footer row in small link-voice type sits over the scrim. On the left, two legal links read "Terms of Use" and "Privacy Policy", pointing to `https://ashencrown.example/terms` and `https://ashencrown.example/privacy`. In the centre, a quiet line in taupe reads "© Northlight+ 2026 · The Ashen Crown". On the right, the "Subscribe" call to action is set in bone white with the animated underline, pointing to `https://ashencrown.example/subscribe`, its hover state warming toward the blood-red accent. The footer appears once; do not duplicate it. There is no newsletter field, no social row, and no address block.

## §8A Motion Table

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Audio toggle bars, sound on (both viewports) | Five vertical bars pulse in scale, staggered by 100 ms steps, looping | 1500 ms, infinite | linear with ease keyframes | Rendered capture, desktop and mobile |
| Audio toggle bars, after unmuting (desktop) | Bars switch to a quicker, taller pulse, still staggered by 100 ms | 500 ms, infinite | linear with ease keyframes | Rendered capture, desktop |
| Split-word headline and invitation lines entering | Words rise and fade in sequence, 80 ms stagger between words | 1600 ms per word | Strong ease-out character | Rendered capture, desktop and mobile; stagger from script literal |
| Preloader invitation block entering | Fade and rise as one block | 1400 ms | Long ease-out character | Rendered capture, desktop and mobile |
| Preloader counter numeral | Counts from 00 to 100 while assets load | 1000 ms observed segment | not recorded | Rendered capture, mobile |
| Menu overlay opening (mobile) | Overlay panel and close control fade and settle; backdrop frame cross-fades | 800 ms panel, 300 ms dim layer | Expo ease-out character | Rendered capture, mobile |
| Menu destination rows entering | Rows fade and rise in sequence | 800 ms per row | Expo ease-out character | Rendered capture, mobile |
| Glyph emblem overlay entering (mobile) | Emblem layer fades in over the backdrop | 2000 ms | Slow ease-out character | Rendered capture, mobile |
| Header entering after the gate (mobile) | Header fades and drops into place | 800 ms | Expo ease-out character | Rendered capture, mobile |
| Backdrop and menu scene frames cross-fading | Opacity cross-fade between moving-image frames | 250 ms | Measured stylesheet transition | Rendered capture and measured stylesheet |
| Buttons and links, hover | Colour, border colour, and background cross-fade after a short 120 ms delay; transform settles more slowly | 250 ms colour, 450 ms transform | cubic-bezier(0.87, 0, 0.13, 1) | Measured stylesheet |
| Menu button and icon hover | Filter brightness shift | 300 ms | ease-out | Measured stylesheet |
| Arrow and underline sweeps | Transform sweep of the underline tick and arrow marks | 475 ms / 550 ms | cubic-bezier(0.87, 0, 0.13, 1) | Measured stylesheet |
| Audio bar height settling when muted | Bars ease to resting height | 800 ms | ease-in-out | Measured stylesheet |
| General interface easing tokens | Expo and quint family curves for entrances and exits | not recorded per element | cubic-bezier(0.16, 1, 0.3, 1), cubic-bezier(0.22, 1, 0.36, 1), cubic-bezier(0.76, 0, 0.24, 1) | Measured stylesheet tokens |
| Script-driven entrances generally | Duration literals cluster at 400 ms, 600 ms, 800 ms, 1000 ms, 1400 ms, and 1600 ms, with delays of 125 ms, 200 ms, 250 ms, 400 ms, and 600 ms | as listed | not recorded per element | Script literals, consistent with rendered capture |
| Backdrop drift and scale | Slow continuous drift of the hero frame | not recorded | not recorded | Presence only; exact timing not rendered in capture |
| Custom cursor ring following the pointer | Ring lags behind a small centre dot | not recorded | not recorded | Stylesheet presence only |
| Page transition between destinations | Full-screen wipe or fade on navigation | 800 ms observed | not recorded | Rendered capture, mobile |

General motion character: everything moves like something heavy being set down gently — long expo ease-outs, words rising one at a time, frames cross-fading rather than cutting, and only the audio bars looping, quietly, in the corner. Hover states wait a beat before answering, which makes the page feel deliberate rather than eager. Nothing bounces, spins, or pulses for attention except the sound bars, and even they stay small.

## Responsive

Evidence was gathered at a desktop viewport of 1440×900 and a mobile viewport of 390×844; intermediate widths were not directly observed, so the rules below interpolate conservatively between those two states. The page is a single viewport tall at both sizes, with no scrolling. On desktop, the header spreads across three zones, the title treatment centres in the upper-middle frame, the glyph touch-point is large and centred, the trailer card anchors to the lower right, and the footer row spreads across the bottom. On mobile, the header compresses to Menu on the left and the audio toggle on the right with the wordmark centred at reduced size, the title lines scale down while keeping their deliberate break, the glyph shrinks but stays centred with its "Enter the story" caption always visible, the "Watch Trailer" control becomes a full-width row above the footer, and the footer links wrap into two centred lines. The menu overlay list remains a single stacked column at both sizes, with backdrop frames still cross-fading behind it; on touch devices the backdrop follows the tapped row's focus rather than hover. Type never falls below a legible micro-label size, and horizontal scrolling must never occur. Hover-only effects (glyph brightening, trailer lift, menu dimming) are enhancements only; every destination remains reachable by touch and keyboard.

## What does not exist

There is no cookie or consent banner, no pop-up of any kind, no newsletter form, no chat widget, no search field, no episode listing, no cast or character grid, no map graphic beyond the menu's placeholder frame, no ratings or reviews, no pricing table, no social-media row, no blog or news section, no carousel or slider, no dark-mode toggle, and no content below the fold. The menu destinations are links only; their pages are not part of this build. If a component is not described in this specification, it does not exist on the page.

## Build

Build a single self-contained page with semantic landmarks: header, main holding the backdrop, title treatment, glyph, and trailer card, and footer. Use CSS custom properties for the seven measured colours, the duration scale, and the easing curves named in §8A. Implement the preloader counter, sound gate, split-word entrances, menu overlay with backdrop cross-fades, trailer overlay, and audio-bar states with a small animation approach of your choice, provided the timings and easing character match §8A and reduced-motion users receive the final state immediately. Split-word lines use overflow-hidden word wrappers so words rise from behind a mask. Placeholder frames carry the lifted-charcoal ground, a centred caption label stating the subject, the specified aspect ratio, and the scrims where type overlays. The preloader, menu, and trailer are the only stateful behaviours. Keep the document valid, keep focus visible, and give the Menu, Close, audio toggle, glyph, and trailer controls explicit accessible names.

## Verify

Check the finished page against this specification in order: the preloader counter climbs and the sound gate dismisses on click, button, or Escape; the header shows Menu, wordmark, and the circular audio toggle whose bars pulse when sound is on and rest when muted; the backdrop placeholder, eyebrow, two-line title, italic subtitle, and premiere line with its red date appear over the scrim; the glyph emblem centres the page with its "Enter the story" caption; the trailer card sits at the lower right and opens the full-screen trailer, closable with Escape; the menu overlay lists the seven numbered destinations with cross-fading backdrop frames and the red marker on Home; the footer row shows the two legal links, the copyright line, and the Subscribe call to action; only the seven measured hex colours appear in the stylesheet; no real brand, person, title, or domain appears anywhere; every link uses the `.example` pattern and the only email is `letters@ashencrown.example`; motion matches §8A and stops under reduced-motion; and the layout holds at 1440×900 and 390×844 with no scrolling and no horizontal overflow.
