---
title: Milo Hartwell
sourceUrl: https://jackmcdade.com/
siteType: Portfolio
author: tole
tags: personal-portfolio, giant-portrait, video-grid, design-course, photo-carousel
---

# Milo Hartwell

## Role

You are a front-end developer building a one-page personal portfolio site for Milo Hartwell, a fictional web designer who has been making websites for decades and is loudly, cheerfully fed up with dull ones. The page is a loud poster of a homepage: a simple top bar with a wordmark and small uppercase navigation, a hero built around an oversized photographic head portrait with handwritten-style annotations scribbled around it, a huge condensed uppercase headline, a short first-person introduction, and two chunky call-to-action buttons. Below the hero sit a grid of six video thumbnail cards, a banner for the designer's own design course, a biography section with two large tilted role cards — one deep teal, one bright yellow — a five-photo carousel with jokey captions and previous/next controls, a contact call-to-action, and a footer with social links and a joke copyright year. Everything named on the page is invented for this build: the designer, the content-management product he founded, the course he teaches, the videos, the photographs, the captions, and every line of copy. Add nothing beyond this specification: no blog index, no pricing table, no login, no newsletter form, no chat widget, and no banner of any kind.

## Goal

One self-contained page that feels like a designer's personality turned up to full volume: a dark teal-green ground, bright yellow, black and white, with hot pink, cyan, lime, amber, and violet accents used sparingly and loudly. Headlines are huge, condensed, bold, and uppercase, set tight enough to feel like poster type; navigation is small and uppercase; body copy is a plain, friendly sans-serif; and a handwritten-style face appears only for the marginal annotations around the portrait and the photo captions, as if scribbled on with a marker. The two role cards rest tilted a degree in opposite directions and straighten, lift, and deepen their shadow on hover or keyboard focus over a rendered-capture-confirmed 300 ms. Almost everything else is calm or honestly still: where no duration was recorded, elements rest in their final readable state or change state plainly, with no invented timing. All photography and video thumbnails are labelled placeholder boxes — nothing external is loaded, no audio or video plays, and no real person, product, course, or company is referenced anywhere.

## Rules

- Use only the fictional designer, product, course, videos, photographs, captions, and copy written in this prompt. Never substitute a real person, content-management system, course, or company.
- Keep the palette to the measured colours listed in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Tones not in that list are described in words only and mixed from the measured colours at partial opacity, or carried by label text alone.
- Motion must follow the values in the motion table, in this trust order: rendered-capture timings first, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for a hero entrance, a scroll reveal, the navigation hover, the mobile menu, or the video cards.
- Respect reduced-motion preferences: when reduced motion is requested, the two role cards rest at their tilted angle with no lift, straightening, or shadow change on hover or focus, and the photo carousel swaps photographs instantly with no delay.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@milo-hartwell.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: oversized photographic head portrait of the designer, grinning".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, in any language, and no small floating consent icon either.
- There is no form anywhere on the page; the contact entry is a plain email link.
- Video cards are still labelled placeholders; they do not play, embed, or link to any real video service.

# Replica Specification

## §1 Palette and type

Measured colours, and only these hex values:

- Deep teal #002f3c: the dark teal-green page ground, the deep role card's panel, headline ink on light panels, and the tint of the role cards' soft shadows, used at partial opacity for those shadows.
- Bright yellow #f7f474: the yellow role card's panel, highlight fields behind headline words, and loud accent stickers.
- Lime #d4ff4c: a sharp acid accent for small highlights, underlines, and annotation marks.
- Hot pink #fd2d78: a sparing loud accent for badges, caption marks, and one or two callout details.
- Cyan #0ff: the navigation hover colour and small electric accents on the dark ground.
- Amber #ffbe59: a warm accent for buttons or badges where yellow would be too pale.
- Violet #9f00fd: a rare, loud accent, used at most once or twice as a sticker or underline.
- Near-black #161719: heavy callout text and outlines on light panels.
- Pale grey #edf2f7: quiet panel fields and placeholder fills on the dark ground.
- Pale cyan-white #effeff: near-white text and panel tint with a faint cyan cast.
- White #fff: body text on the dark ground, card text on the deep teal panel, and placeholder label fields.

No other hex value may appear. Softer or darker tones are made by mixing the colours above at partial opacity over the deep teal ground or over white, described in words; the role cards' shadows are deep teal at partial opacity, soft and widely spread, deepening on hover or focus. Corners are modestly rounded on cards and buttons, with no heavy outlines except where a callout deliberately uses near-black.

Typography by character only, never by name. Headlines use a huge, condensed, bold, uppercase sans-serif with tight leading, poster-sized, breaking across two or three lines and allowed to dwarf everything around them. Navigation and button labels use a small, bold, uppercase sans-serif with slight letter spacing. Body copy is a regular, plain, neutral sans-serif at a comfortable reading size. Heavy callouts — the biography heading, the carousel heading, the contact invitation — use the condensed display face at large sizes. A handwritten-style face appears only for the annotations scribbled around the hero portrait, the photo captions, and the occasional marginal aside, rotated a few degrees. A monospace-style face may appear for tiny technical labels if needed, and nowhere else. Nothing is set in a serif face anywhere.

## Header

A top bar sits over the deep teal ground, tall and unhurried, with the wordmark "Milo Hartwell" on the left in the bold condensed face, white on the dark ground. To the right, five small uppercase navigation links in a row — "Videos", "Interviews", "Articles", "Design Work", and "Connect" — followed by an "Email" link pointing to hello@milo-hartwell.example. Hovering a navigation link changes its colour to cyan; no transition duration was recorded for that change, so the colour swaps plainly with no invented timing, and no underline sweep, lift, or background pill is added. The bar is not required to stick; it simply heads the page. At the captured mobile size the five links and the email link are replaced by a single hamburger menu button at the top right; activating it in rendered capture produced no recorded animation, so if it opens anything, render a plain stacked list of the same links with no invented panel animation, and never claim a measured menu timing. A menu overlay state with a jokey dismiss label exists in the reference page's markup but was never opened in observation, so do not build an overlay; the plain stacked list is the most that may appear.

## Hero

The hero fills the first screen on the deep teal ground and is dominated by a giant photographic head portrait of the designer — head and shoulders, cropped large enough to feel like he is leaning into the room. Render it as a labelled placeholder panel reading "Placeholder: oversized photographic head portrait of the designer, grinning, cut out against the dark teal ground". The portrait is itself a link in the reference page; in this build it may rest as a still panel or link to an in-page anchor, with no hover effect claimed. Around the portrait sit two or three handwritten-style annotations in pale cyan-white or bright yellow, rotated slightly, with small hand-drawn arrows pointing at the portrait: one near the top reading "That's me!", one beside the hair joking that the hairstyle exists to draw attention away from a receding hairline, and one lower down joking that he almost never wears collars because they get in the way. Write these asides in invented words in that spirit; they are marginalia, not headings. Below or beside the portrait, the headline in huge condensed uppercase reads "I'm done with dull websites." — with one word, "dull", highlighted on a bright yellow field with deep teal ink. A short first-person introduction follows in invented words: the designer built this site himself, by hand, because the web has grown timid and templated, and making something with a pulse again made him happy. Two chunky buttons sit beneath: a bright yellow button with deep teal uppercase text reading "Take the course", and an outlined pale button reading "Watch the videos", both inert in-page anchors. No entrance animation timing was recorded for the hero, so the portrait, annotations, headline, introduction, and buttons all rest in their final positions on load; build no loader, intro sequence, or staggered reveal.

## Featured videos

A section labelled "Videos" in the condensed display face carries a grid of six video thumbnail cards, three across on wide screens and stacking on narrow ones. Each card is a rounded placeholder panel labelled "Placeholder: video thumbnail, designer talking to camera in a bright studio" with a small play-triangle mark drawn with shapes, and beneath it a short invented video title in bold, a one-line invented description, and small muted metadata in invented figures — a duration such as "12:04" and a view count such as "48K views". Invent six plausible design-talk titles in the designer's voice, about topics such as killing boring hero sections, type that shouts politely, colour with a pulse, layouts that break the grid on purpose, designing in the browser, and why templates make everything taste the same. The cards are still: no video plays, embeds, or previews on hover, and no hover timing was recorded for them, so they rest unchanged under the pointer. Do not add a channel subscribe button, a view-all link to a real service, or any real video title, duration, or count.

## Course banner

A wide banner panel — bright yellow or hot pink against the dark ground, with deep teal or white condensed uppercase text — promotes the designer's course. A small handwritten-style tag reads "my course", the banner heading reads "The Unruly Design Course", and a short invented pitch explains that the course teaches designers to find a personal style, build sites people actually remember, and stand out in a crowded world of imitations and dull templates. A chunky button reading "Take a look at the course" sits beneath the pitch as an inert in-page anchor. The banner is a single loud interruption in the page, not a pricing block: no price, curriculum list, testimonial, countdown, or enrolment form appears here or anywhere else on the page. No motion timing was recorded for the banner; it rests static.

## About and role cards

The biography section opens with the heavy condensed heading "Often copied, never quite duplicated: Milo Hartwell." Above or beside it, a labelled placeholder photograph shows the designer at a desk covered in sketches. Two or three short invented paragraphs tell the story: making websites since the mid-nineties, from early personal pages and plug-in-era animation tools through every wave of new frameworks since, still adapting now that automated tools can generate a competent page in seconds — and still insisting that competent is not the same as memorable. The tone is first-person, wry, and confident without arrogance. Below the biography sit the two large role cards side by side, the visual centrepiece of the section. The first card is deep teal with white text, resting tilted one degree anticlockwise; it carries a small uppercase eyebrow reading "Founder and CEO", a bold heading naming the fictional content-management product "Fernstack", a short invented paragraph about building a content platform for people who care how their site feels, and a link reading "Explore Fernstack" pointing to a .example address. The second card is bright yellow with deep teal text, resting tilted one degree clockwise; its eyebrow reads "Creator and teacher", its heading names "The Unruly Design Course", its paragraph invites designers to grow a style of their own, and its link reads "Take a look at the course" as an in-page anchor. Both cards have generously rounded corners, roomy padding, and a soft, wide, deep-teal-tinted shadow. On hover or keyboard focus, each card lifts by a small step, straightens to zero rotation, and its shadow deepens and spreads; the lift, straightening, and shadow change together transition over 300 ms with an ease-out curve, confirmed repeatedly in rendered capture at the desktop size. Under reduced motion the cards rest tilted and still. At the captured mobile size no card transition was recorded, so the cards simply stack, tilted or straight, with no timing claimed.

## Photo carousel

A section headed "There's more to me." in the condensed display face holds a photo carousel: one large photograph panel at a time, with previous and next controls as small round buttons at its lower right, and keyboard arrow support. Five photographs rotate through it, each a labelled placeholder with a handwritten-style caption beneath or overlaid, the captions being quirky one-line jokes written in invented words on these topics: a fishing trip that produced more stories than fish, a costume party taken far too seriously, a photograph from the nineteen-nineties with the hair to prove it, an impression of a beloved television character, and a film quote delivered to an unimpressed dog. The carousel's switching behaviour follows a measured script pattern: on switching, the current photograph hides, a 220 ms pause passes, the next photograph swaps in and shows, and a 350 ms switching lock clears before another switch is accepted; when reduced motion is preferred, the photograph swaps instantly with no delay and no lock. This timing comes from the reference page's script rather than from rendered capture — the controls were present and hoverable in capture but no switch was rendered — so build exactly that hide, pause, swap, show pattern and claim nothing smoother: no crossfade, slide, or scale beyond it. The previous and next buttons carry arrow glyphs and accessible labels; no button hover timing was recorded, so they rest still under the pointer. A small counter or dot row may indicate position among the five photographs, kept plain and unanimated.

## Contact call-to-action

A closing block on the deep teal ground invites the reader to get in touch, with a heavy condensed heading in invented words along the lines of "Say hello. I read everything." and one short paragraph saying that questions about the course, the product, or a website that needs a pulse are all welcome. A single chunky bright yellow button or large email link reading "hello@milo-hartwell.example" is the only action; there is no contact form, no booking widget, and no social-proof strip. A handwritten-style aside may sit beside the button, rotated slightly, reading "no boring pitches, please". No motion timing was recorded here; the block rests static.

## Footer

The footer sits on the deep teal ground under a faint rule mixed from white at partial opacity. On the left, the wordmark "Milo Hartwell" repeats in the condensed face with a one-line invented tagline about making the web less dull, one loud page at a time. A row of social links follows — "Short posts", "Photos", "Videos", and "Email" — pointing to .example addresses or the contact email, rendered as plain text links with the same plain cyan hover swap as the header and no recorded timing. A small-print copyright line carries an invented joke year far in the past, in the spirit of "© 1984 Milo Hartwell. All rights reserved, some of them imaginary." No consent banner, floating consent icon, settings popup, or newsletter form is built, whatever the link labels say.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Delay | Easing | Keyframes / notes | Status |
|---|---|---|---|---|---|---|---|
| Hover / keyboard focus | The two role cards (deep teal and bright yellow) | Card lifts a small step, straightens from its one-degree resting tilt to zero rotation, and its soft shadow deepens and spreads | 300 ms | 0 ms | ease-out | Confirmed repeatedly in rendered capture at the desktop size, on both cards, for the lift, rotation, and shadow together; no card transition recorded at the mobile size | Rendered |
| Click / keyboard arrows | Photo carousel (five photographs, previous/next controls) | Current photograph hides, pause, next photograph swaps in and shows; switching lock clears after the swap | 220 ms hide-to-swap pause; 350 ms lock | 0 ms | not recorded | Measured script pattern; the switch itself was not rendered in capture, so claim no crossfade or slide beyond hide, pause, swap, show; instant swap under reduced motion | Script literal |
| Hover | Header and footer navigation links | Link colour changes to cyan | not recorded | not recorded | not recorded | Colour change observed; no transition duration recorded, so swap plainly | Observed, timing not recorded |
| Click | Mobile hamburger menu button | Menu toggles | not recorded | not recorded | not recorded | Button present and activated at the mobile size with no animation recorded; plain stacked link list at most | Not recorded |
| Scroll | Page sections | Sections appear as scrolled into view | not recorded | not recorded | not recorded | No reveal duration recorded; sections rest in final position | Not recorded |
| Load | Hero portrait, annotations, headline, introduction, buttons | Rest in final position | not recorded | not recorded | not recorded | No loader, intro, or entrance timing recorded | Not recorded |
| Hover | Video thumbnail cards | Rest still; no preview plays | not recorded | not recorded | not recorded | No hover effect or timing recorded | Not recorded |
| Hover | Hero portrait and its annotations | Rest still | not recorded | not recorded | not recorded | Portrait is a link in the reference page; no hover effect recorded | Not recorded |

Inspection-only values that must not be built: a 20000 ms stepped infinite left-to-right walking animation, 1000 ms and 3000 ms stepped infinite blink animations, and a 330 ms forwards slide-in on hover all exist in the reference stylesheet, but their selectors match no element on the page, so none of them is built and none of their durations may be borrowed for any element above. Likewise, no general-purpose transition exists elsewhere in the measured stylesheet, so no other element gains an invented duration.

## Responsive

Only two viewport sizes were captured for this specification: a desktop size of 1440 by 900 and a mobile size of 390 by 844. Claim nothing beyond those two. At the desktop size the layout is as described: full navigation row, giant portrait hero, six video cards in a multi-column grid, the two role cards side by side with their opposite one-degree tilts and 300 ms hover and focus transition, and the carousel photograph large with its controls at the lower right. At the mobile size, stack every multi-column region into a single column, replace the navigation row with a hamburger menu button at the top right (no menu animation recorded; a plain stacked link list at most), let the portrait sit above the headline at reduced width with its annotations kept legible or simplified, stack the video cards and the two role cards vertically with no card transition timing claimed, keep the carousel controls comfortably tappable, and keep tap targets large. No intermediate breakpoints or tablet layout were verified, so do not present any as observed; simple fluid stacking between the two captured sizes is a build convenience, not a claim.

## What does not exist

- No consent or cookie banner, popup, or floating consent icon, in any language.
- No contact form, newsletter form, email input, or any form at all; contact is a plain email link.
- No pricing table, course curriculum, enrolment flow, checkout, login, or account area.
- No blog index, article page, interview page, or design-work gallery beyond the sections described.
- No playing or embedded video, audio, loader, intro sequence, menu overlay, or scroll-jacking.
- No walking, blinking, or slide-in animation of any kind; those stylesheet values match no element and are not built.
- No real person, product, course, company, video, photograph, caption, or line of copy from any existing site; everything is fictional and written for this build.
- No chat widget, award badge, countdown timer, or exit-intent prompt.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no scripts loaded from elsewhere, and no network calls of any kind. Use generic font stacks chosen by character — a condensed bold uppercase sans for headlines, a plain sans for body and navigation, a handwriting-style generic for annotations and captions. Draw play triangles, arrows, highlight fields, and annotation arrows with inline shapes. Every photograph and video thumbnail is a labelled placeholder box using only the measured colours at full or partial opacity. The role-card transition uses exactly 300 ms ease-out at the desktop size, the carousel follows exactly the 220 ms pause and 350 ms lock script pattern with an instant swap under reduced motion, and everything marked not recorded changes state plainly or rests still. Links point only to in-page anchors or .example addresses. The page must remain fully readable with motion disabled, with the role cards resting tilted and the carousel swapping instantly.

## Verify

- Check that the only hex values anywhere in the build are the eleven listed in the palette section.
- Check that both role cards rest tilted one degree in opposite directions and lift, straighten, and deepen their shadow over exactly 300 ms ease-out on hover and keyboard focus at the desktop size, and rest still under reduced motion.
- Check that the carousel hides, pauses 220 ms, swaps, and shows, with a 350 ms switching lock, swaps instantly under reduced motion, and has no crossfade or slide beyond that pattern.
- Check that no other invented duration appears anywhere: navigation hover, mobile menu, scroll appearance, hero, and video cards carry no timing claims.
- Check that no banner, popup, form, playing video, audio, loader, menu overlay, walking animation, blink animation, or chat widget exists in the build.
- Check that every name, product, course, video title, caption, statistic, and line of copy is the fictional one written in this prompt, and that the only email address ends in .example.
- Check the layout at 1440 by 900 and at 390 by 844, and make no claim about any other size.
- Check that all placeholder boxes carry descriptive labels and that the page reads coherently with placeholders unfilled.
