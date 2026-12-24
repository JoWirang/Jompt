---
title: Salon Reverie — PR and Influence Agency
sourceUrl: https://www.marie-antoinette.fr/
siteType: Agency & Studio
author: tole
tags: agency, pr, influence, campaigns, editorial
---

# Salon Reverie — PR and Influence Agency

## Role

You are a senior front-end developer and interaction designer rebuilding, from scratch, the homepage of a fictional Parisian communications agency called Salon Reverie. The agency sells public relations, digital influence, and live events to lifestyle, culture, and consumer brands. Your job is to reproduce the structure, rhythm, typography, colour discipline, and motion character described below with entirely invented copy, clients, and imagery. Treat this document as the complete specification: if a detail is not described here, choose the quietest option that keeps the page coherent rather than inventing a new feature.

## Goal

Build a single, long, scroll-driven homepage that feels like a sequence of full-screen campaign posters followed by a calm editorial interlude and a black closing act. The visitor should understand three things within seconds: this is an agency, its work is theatrical and image-led, and contacting it is one obvious step away. The page is a portfolio first and a brochure second. Five campaign chapters carry the argument; one agency statement explains the philosophy; a draggable image ribbon proves the studio is alive; the footer converts attention into a brief, a newsletter signup, or a social follow.

Success looks like this: a fixed pill-shaped header floating over everything, an intro wordmark that assembles letter by letter, five viewport-height campaign cards with looping muted video, oversized serif headlines, a horizontal gallery that can be dragged endlessly, and a black footer with a giant question, a newsletter form, and a monumental logo. Motion is slow, confident, and eased with long expo-style curves; nothing bounces, nothing spins for decoration.

## Rules

- Invent every word of copy, every client name, every campaign title, and every person. Do not reuse real brand names, real campaign names, or real slogans anywhere.
- Use only the measured palette in §1. Do not introduce additional hex colours. Photography and video placeholders may be described in words, but UI chrome must stay inside the palette.
- Describe type by character, not by proprietary font names. A high-contrast editorial serif carries headlines and campaign titles; a neutral grotesque sans carries interface text, navigation, and body copy.
- Every image and video is a labelled placeholder box with an aspect ratio and a short description of the intended shot. Never hotlink external media.
- Email addresses and links use the `.example` suffix only, for example `hello@salon-reverie.example`. Never use a real domain for fictional contact details.
- Never build a cookie banner, consent wall, age gate, or marketing popup. The page must be fully usable the moment it loads, apart from the short intro wordmark sequence.
- Respect reduced-motion preferences: when the visitor requests reduced motion, skip the intro, stop video autoplay, and present every reveal in its final state.
- Keep the header reachable at all times, keep focus states visible, and make every interactive element operable by keyboard alone.
- Animation timings in §8A are measured values. Use them as written; where a row says "not recorded", choose a restrained equivalent and do not claim it was measured.

# Replica Specification

## §1 Palette and type

The palette is almost monochrome, which is exactly why the campaign imagery can be loud. Measured custom properties from the reference stylesheet give seven colours, and the build must not exceed them:

- Off-white page ground: `#f3f4f2` — the body background and the text colour on black.
- Pure white: `#fff` — the floating header pill, the dropdown navigation panel, and campaign text over video.
- Pure black: `#000` — the footer ground, primary text, and hairline borders at reduced opacity.
- Deep lacquer red: `#aa0d1b` — a sparing accent for small marks, active states, and one word in a headline at most.
- Signal yellow: `#ffe600` — reserved for tiny highlights such as a marker stroke or a status dot; never a background for large areas.
- Vivid orange: `#f50` — a second micro-accent, used at the same tiny scale as the yellow.
- Fresh green: `#05bb56` — a third micro-accent, for example a confirmation tick after the newsletter form succeeds.

Grey is never a separate hex: secondary text and borders are black or white at low opacity, so the page reads as ink on paper even in its quietest moments. Campaign cards invert the scheme — white serif type centred over full-bleed moving imagery, with a soft dark overlay so the type stays legible over bright frames.

Typography has two voices. The display serif is elegant, high-contrast, and slightly theatrical, with fine hairlines and confident thick strokes; it is used for campaign titles, the agency statement, the footer question, and the giant logo. The interface sans is a clean, tight grotesque with slightly compressed letter-spacing (around −0.04em on large sizes, tight tracking throughout) and a line-height near 120% for body text and 90–100% for headlines. The largest headline size steps from roughly 2.5rem on small screens to 5rem on large screens. Small caps and uppercase are used for client names, category labels, navigation, and buttons, always with generous letter-spacing so they read as labels rather than shouting. Italic serif is the agency's wink: one or two words per headline may lean into italic, never a whole sentence.

Layout rhythm is generous. Sections breathe with large vertical padding, content sits in a wide container with comfortable side margins, and the only persistent chrome is the floating header. Corners are mostly square; the header pill and its dropdown are the notable rounded exceptions, which makes them feel like a physical object hovering over the posters.

## §2 Intro wordmark

On first load the page opens with a short intro: the agency wordmark assembles in the centre of an off-white screen, letter by letter, each letter translating upward into place while a rule or underline expands beneath it. The body is hidden until the intro begins so there is no flash of unstyled content, and the cursor signals progress only during this brief moment. The intro plays once per session; returning visitors, and anyone who has already seen it, go straight to the first campaign card. Scrolling is locked only while the intro runs and is released the moment it ends — the visitor must never feel trapped. A click or keypress during the intro skips it immediately. Under reduced motion, the intro is omitted entirely and the first campaign is simply present.

The wordmark itself is set in the display serif at a large size, two words stacked or side by side depending on viewport width, with the second word offset so the composition feels editorial rather than centred-by-default. Keep the whole sequence under roughly two seconds of perceived time; it is a signature, not a loading screen.

## §3 Floating header and navigation

The header is a fixed white pill, centred horizontally, floating about 1rem below the top of the viewport, capped at a modest width (roughly 22.5rem) with a minimum height around 3.25rem. Inside it, left to right: the agency logo as a compact wordmark, and a menu toggle made of two horizontal lines that morph into a close icon when open. The pill casts a very soft shadow and stays legible over both bright video and the black footer.

Activating the toggle opens a white dropdown panel directly beneath the pill, full pill width, revealing the primary navigation as a vertical list: Campaigns, The Agency, UGC Lab, Clients, Awards, Contact. Below the list sit three social links — LinkedIn, Instagram, YouTube — and a language switch labelled "English version" / "Version française" depending on the current language. Menu items fade and rise in with a short stagger. The panel opens with a clip-path or height reveal over about 420ms using the house easing curve cubic-bezier(0.36, 0.33, 0, 1). Closing reverses the motion. The toggle icon's lines rotate and translate into an × over the same 420ms. Escape closes the panel and returns focus to the toggle; clicking a link closes the panel before navigating.

The header also reacts to scroll: after the visitor scrolls past roughly 40px, it settles into a slightly more compact, more opaque state. This change is subtle — a small shift in shadow or padding, never a jump.

## §4 Campaign chapters

The heart of the homepage is a vertical stack of five full-viewport campaign chapters. Each chapter is a single large link wrapping the whole card, so the entire poster is clickable. Structure per card, top to bottom:

1. A client name in uppercase sans, pinned near the top of the card, small but widely tracked, in white.
2. A centred block containing the campaign title in large display serif (two or three lines maximum), and beneath it a category line in smaller type, for example "Events, Public Relations, Influence".
3. A full-bleed background: a looping, muted, inline video with a still poster frame as fallback. On mobile, the video layer is removed entirely and only the poster image shows, to save data and battery.
4. A mouse-follow badge on desktop: a small circular element with an arrow that trails the cursor while it is over the card, easing behind the pointer with a long, smooth lag (about 1200ms, power4-style ease-out), fading in on entry and out on leave. It never appears on touch devices.

Invent five fictional campaigns in this spirit, for example: a vermouth brand's Italian summer terrace ("La Dolce Notte — an Italian art of living", Events / PR / Influence); a film studio's immersive exam-hall premiere for a fantasy sequel ("The Grand Examination — return to the academy", Events / PR / Influence); a rail-booking app's music festival in a disused station ("Platform Nine Live", Events / PR / Influence); a children's charity stunt shop run by kids ("The Small Shopkeepers", PR stunt); and a shopping destination's public art programme ("Art for Everyone", Events). Each card gets a labelled placeholder: `[Video placeholder 16:9 — slow dolly across a sunlit terrace, guests raising amber glasses]` and a matching poster still.

As each card enters the viewport, its client name splits into characters that rise line by line from behind an overflow mask, the title reveals, and the category line expands from zero width while fading in — the category reveal runs about 1000ms in the reference scripting. Cards already passed should not replay their entrance when scrolling back up quickly; the reveal is a first-impression moment. The video plays only while its card is on screen and pauses when it leaves, both for performance and for calm.

Between cards there is no gap and no divider: one poster hands over directly to the next, so scrolling feels like flipping through a portfolio of covers. A thin progress cue is not required; the changing imagery is the progress cue.

## §5 Agency statement

After the fifth campaign, the page exhales. On the off-white ground, a small parenthetical label in sans — "( creativity )" — sits above a large serif statement set across several lines with mixed roman and italic, for example: "For us, creativity goes hand in hand with freedom." Words reveal line by line as the section scrolls into view, rising from behind masks with a soft fade. Beneath the statement, a single understated link with an arrow, "Discover the agency", invites the visitor deeper. The link's arrow and underline animate on hover over about 480ms: the arrow slides, the underline draws, the text shifts a few pixels.

This section is deliberately sparse. No image, no statistics, no logo wall — just type, space, and confidence. It should occupy roughly a full viewport of calm between the campaign stack and the gallery.

## §6 Draggable gallery ribbon

Next comes a horizontal ribbon of studio-life images: twelve items in the reference, built from six unique photographs duplicated once so the loop is seamless. Each item is a placeholder box with a consistent height and varying widths, labelled with a candid description such as `[Photo placeholder — team pinning printed layouts to a cork wall]` or `[Photo placeholder — rooftop shoot at golden hour, reflector in frame]`. Captions, if shown, are tiny sans labels under each frame; most frames need none.

The ribbon is draggable with pointer and touch. Dragging moves the strip with a smoothed follow (about 1000ms power4-style ease-out on the catch-up), and the strip wraps infinitely: dragging past either end continues seamlessly from the other side, because the content is duplicated and the offset wraps within one half-width. When idle, the ribbon may drift very slowly on its own; the drift pauses while the visitor drags, hovers, or has reduced motion enabled. The cursor changes to a grab hand over the ribbon and to a grabbing hand while dragging. Keyboard users can focus the ribbon and move it with arrow keys.

## §7 Footer — question, newsletter, colophon

The footer is a black closing act in off-white type, with generous top padding. It opens with a contact block: a giant serif question across three or four lines, for example "And you — when was your last big idea?" with one phrase in italic, followed by a clear "Contact us" link or button with an arrow. This is the page's main conversion moment and should feel like a poster, not a form.

Below, a two-column row on desktop (stacked on mobile). One column holds the newsletter block: a parenthetical label "( Newsletter — FREE SPIRIT )", a short line such as "Behind the scenes, agency news, and small attentions for our insiders.", an email input with a submit button, and a one-sentence consent line linking to the privacy policy. Submitting validates the address in place, then swaps the form for a confirmation message with the green accent tick; errors are announced politely and the input keeps its value. The other column holds footer navigation (Culture & FAQ, Free Spirit, Privacy, Legal notice, Cookies), social links (LinkedIn, Instagram, YouTube), and the language switch again.

The very bottom carries a copyright line ("© 2026 Salon Reverie"), the contact email `hello@salon-reverie.example`, and a monumental agency logo spanning the full width in the display serif, cropped slightly by the page edge if needed for drama. A small sound toggle ("Sound off / on") may appear for campaign videos with audio, defaulting to off and never autoplaying sound. The footer headline block sticks briefly while the rest of the footer scrolls beneath it on desktop, a quiet parallax that makes the ending feel staged; this effect is disabled on mobile and under reduced motion.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations below are the measured ones; anything unobserved is marked "not recorded" and must not be presented as measured. The house easing for CSS transitions is cubic-bezier(0.36, 0.33, 0, 1); scripted tweens favour expo and power4 curves.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Intro wordmark letters | Letters translate up into place, visibility toggles | 820–840ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture, both viewports |
| Page load | Intro title rule | Width expands from 0 to 15rem after 800ms delay | 1200ms | cubic-bezier(0.19, 1, 0.22, 1) | Measured stylesheet keyframes |
| Page load | Intro supporting text | Opacity 0 to 1 after 900ms delay | 800ms | cubic-bezier(0.19, 1, 0.22, 1) | Measured stylesheet keyframes |
| Menu toggle click | Header dropdown panel | Clip/height reveal, visibility | 420ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture + stylesheet |
| Menu toggle click | Toggle icon lines and close icon | Rotate/translate into ×, fade | 420ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture |
| Menu open | Menu items | Opacity fade with stagger | 420ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture |
| Scroll into view | Campaign client name characters | Rise from masked lines | not recorded | expo-style (script literal) | Script structure; exact ms not recorded |
| Scroll into view | Campaign category line | Width expands from 0, fade in | 1000ms | expo-style (script literal) | Script literal |
| Pointer move over card | Mouse-follow arrow badge | Trails cursor with lag | 1200ms | power4 ease-out | Script literal |
| Hover | Text links with arrow | Arrow width/opacity, text visibility shift | 480ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture |
| Hover | Social icons | Pseudo-element scale/translate, visibility | 640ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture |
| Hover | Buttons with icon | Icon visibility, margin shift | 420ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture |
| Media loaded | Campaign visual layer | Opacity fade-in once loaded | 640ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture |
| Drag | Gallery ribbon | Smoothed follow, infinite wrap | 1000ms | power4 ease-out | Script literal |
| Scroll | Agency statement lines | Masked line rise | not recorded | expo-style (script literal) | Script structure; exact ms not recorded |
| Scroll | Footer headline block | Sticky offset drift, linear with scroll | scroll-linked | none (linear) | Script literal |
| Video state change | Play/pause icons | Fade and scale swap | 420ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture |
| Overlay open/close | Full-screen overlay | Opacity fade | 420ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture, desktop |

General scripted tween durations in the reference cluster around 300–1600ms with expo-out and power4-out easings, staggers of roughly 20–150ms, and delays up to about 500ms; use these ranges for any reveal not itemised above. Smooth scrolling with a gentle lerp is present in spirit — implement it only if it does not fight native keyboard or find-in-page behaviour, and disable it under reduced motion.

## Responsive

Two rendered viewports were verified: desktop at 1440×900 and mobile at 390×844, both completing with genuine animation events and no page errors. Breakpoints in the stylesheet cluster at 40rem, 48rem, 64rem, 80rem, and 96rem, with 48rem (768px) doing most of the work and 64rem (1024px) handling large-screen type and the footer two-column row.

On mobile: campaign cards remain full-viewport posters but the video layer is removed in favour of poster stills; the mouse-follow badge never appears; the header pill shrinks to fit with margins; headline sizes step down (largest around 2.5rem); the footer columns stack with the newsletter before the navigation; the gallery ribbon keeps its drag behaviour with touch; and the sticky footer-headline effect is disabled. Page height is roughly 7150px on desktop and 6920px on mobile in the reference, so expect a long, poster-led scroll on both. Touch targets must stay at least 44px, and the menu panel must be fully usable one-handed.

Tablet widths between 768px and 1024px were not separately rendered; apply the desktop composition with the smaller headline step and verify the header pill and campaign type do not collide. Landscape phones were not verified either — ensure campaign cards use small-viewport-height units so browser chrome does not crop the client name.

## What does not exist

- No cookie banner, consent modal, or tracking prompt of any kind.
- No hero section separate from the campaign stack; the first campaign is the hero.
- No statistics band, client logo wall, testimonial carousel, pricing table, or blog grid on the homepage.
- No search field, account login, shopping cart, or language modal — language is a simple text switch.
- No autoplaying sound, no popups, no chat widget, no back-to-top button.
- No dark-mode toggle; the black footer is the only dark act, by design.
- No page-transition curtain between homepage sections; scrolling is continuous.

## Build

Build as a single static page with semantic landmarks: header, main, one section per campaign chapter (or article elements inside a campaigns section), the agency statement section, the gallery section, and the footer. Use CSS custom properties for the seven palette colours and the two type voices. Campaign media are placeholder boxes with `role="img"` and descriptive labels until real assets exist; video placeholders note "muted, looping, inline" in their label. Implement reveals with an intersection observer plus CSS transitions using the §8A timings; implement the gallery drag with pointer events and a wrap-around offset; implement the mouse-follow badge with a lerped animation frame loop that stops when the pointer leaves. Keep JavaScript progressive: with scripting disabled, all copy, posters, navigation links, and the newsletter form must still be present and usable, with the menu panel expanded or reachable by anchor. No external fonts, trackers, or third-party embeds are required; use local system serif and sans stacks chosen for the character described in §1.

## Verify

- Load the page fresh: intro plays once, letters land in 820–840ms, scroll unlocks, first campaign fills the viewport.
- Reload in the same session: intro is skipped and the first campaign is immediately present.
- Open and close the menu by mouse, touch, and keyboard; panel motion is about 420ms, Escape closes it, focus returns to the toggle.
- Scroll through all five campaigns: each reveals once, videos play only on screen, mobile shows posters instead of video.
- Hover a campaign card on desktop: the arrow badge trails smoothly and disappears on leave; hover links and socials to confirm 480ms and 640ms transitions.
- Drag the gallery both directions past its ends: the loop is seamless, with no jump or blank gap.
- Submit the newsletter form with a bad address, then a good one: inline error first, green-tick confirmation second, no page reload.
- Resize from 1440×900 to 390×844: header pill, headline steps, stacked footer, and touch targets all hold; no horizontal scrolling anywhere.
- Enable reduced motion: no intro, no autoplay, no drift, every reveal in final state, page fully readable.
- Audit the build: only the seven palette hex values appear in UI code, all contact details end in `.example`, all copy is invented, and no consent or popup UI exists.
