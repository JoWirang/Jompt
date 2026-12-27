---
title: Northfield Visual Systems — Full-Viewport Studio Stage
sourceUrl: https://www.area.tech
siteType: Agency & Studio
author: tole
tags: studio, slideshow, minimal, portfolio, fullscreen
---

# Northfield Visual Systems — Full-Viewport Studio Stage

## Role

You are a front-end developer rebuilding a single-screen studio homepage as a self-contained page. The whole experience is one fixed viewport: an oversized wordmark across the top, one large centred work image that cross-fades through a long sequence on its own, a one-line descriptor at the bottom left, and two oversized icon links at the bottom right. Clicking the centred image opens a dark viewer state over the same stage. There is no scrolling homepage, no hero copy block, no cards, no footer, and no marketing sections. Build only this stage and its viewer state, with placeholder media and invented labels throughout.

## Goal

Recreate the measured composition and behaviour faithfully: a white, exactly-one-viewport-tall page; a pale blue-grey geometric wordmark stretched nearly edge to edge at the top; a centred `object-contain` artwork zone occupying the space above an 80px bottom strip; an automatic slideshow that fades the current artwork out over 700ms, swaps it, and fades back in, repeating on a roughly four-second cycle; two large pictogram links (a folder and a circled “i”) anchored bottom-right with tiny uppercase labels and a small black triangle that appears on hover; and a click-to-open viewer that blacks out the background over 300ms, darkens the wordmark, and replaces the bottom strip with the current work title, a row of tiny progress dots, and a Close control. Keyboard arrows step through the sequence, Escape closes the viewer, and touch swipes step forward or back. Everything else is deliberately absent.

## Rules

- English only, with fully fictionalised naming: the studio, every work title, and all copy are invented placeholders. Do not use any real brand, client, product, or project names anywhere in the build.
- Placeholder media only: generate or reference neutral placeholder artwork (abstract geometric renders, gradient studies, simple 3D-looking shapes) served from local generated assets or a `.example` placeholder host. Never hotlink real portfolio imagery. Any example links use the `.example` domain, e.g. `https://northfield.example/projects`.
- No cookie banner, consent dialog, newsletter modal, chat widget, preloader percentage, or announcement bar of any kind.
- Exactly one viewport tall on the homepage: no page scroll, no sections below the fold, no footer.
- Hex discipline: use only the seven measured hex values listed in §1. Do not introduce additional hex colours for shadows, borders, or states; derive any needed tint from opacity over those values.
- Motion discipline: only the transitions and timings in §8A. No parallax, no entrance choreography beyond the measured fades, no hover scaling, no marquee, no cursor follower.
- The wordmark and the two pictograms are inline SVG shapes you draw yourself (blocky geometric letterforms; a folder outline; a circled “i”), not copied artwork and not an icon-font glyph.
- Keep text tiny and uppercase where specified; do not add headlines, paragraphs, buttons, or navigation menus that are not in this specification.
- Respect `prefers-reduced-motion` by pausing the automatic advance while keeping manual stepping available; this is an accessibility addition, not a visual change.

# Replica Specification

## §1 Palette and type

Measured palette — seven hex values, no others:

| Token | Hex | Measured use |
| --- | --- | --- |
| Stage white | `#FFFFFF` | Page background; viewer title, dots (active), and Close text; folder stroke |
| Wordmark slate | `#A1B3C3` | Top wordmark fill; folder and circled-“i” pictogram fills in the resting state |
| Caption slate | `#8696A4` | Bottom-left descriptor and the two icon labels |
| Viewer ink | `#161D23` | Wordmark fill while the dark viewer is open |
| Dot slate | `#8EA4B8` | Inactive progress dots in the viewer (at 50% opacity) |
| Deep graphite | `#262A2C` | Reserved dark neutral for any pressed/active pictogram treatment |
| Pure black | `#000000` | Viewer backdrop layer; the small hover triangle under each icon label |

Type is a neutral system sans stack — `ui-sans-serif, system-ui, sans-serif` — with antialiased rendering and no webfont download. Character: plain, grotesque, invisible; the personality comes from scale contrast, not from the typeface. All visible text uses one micro size: 10px with 14px line-height below 768px, stepping to 11px with 15px line-height at 768px and above. Weight is medium (500), transform is uppercase, and letter-spacing is wide (0.025em). That single style covers the descriptor, both icon labels, the viewer work title, and Close. There are no headings, no body copy, and no other text sizes on the homepage. The wordmark is drawn letterforms, not live text, so it never reflows.

Geometry constants measured from the layout: page height `100dvh`; centre stage height `calc(100dvh - 80px)`; top padding 16px on mobile and 24px from 768px; side padding 16px on mobile and 32px from 768px; centre-stage top padding 32px on mobile and 40px from 768px; bottom strip reserved height 80px in the viewer state. Breakpoints that matter are 640px (minor gap/width steps), 768px (the main mobile/desktop switch for padding, icon size, and type size), and larger widths where the composition simply stretches — the wordmark is fluid full-width, so there is no max-width container.

## §2 Overall stage layout

The page is a full-width column exactly `100dvh` tall with a white background. Inside, a relatively positioned stage of at least `100dvh` holds four absolutely positioned layers:

1. A fixed black backdrop layer covering the whole viewport, sitting above the white background but below the wordmark and centre artwork, normally at opacity 0 with pointer events disabled. It only becomes visible in the viewer state.
2. The wordmark bar pinned to the top, full width, with the side and top padding from §1, centred content, above the backdrop.
3. The centre artwork stage, absolutely positioned from the top, full width, height `calc(100dvh - 80px)`, side padding 16px, content centred both axes, above the backdrop. Inside it, a full-size relative flex container with the 32px/40px top padding centres the current artwork.
4. The bottom strip pinned to the bottom, full width, side padding 16px/32px, no bottom padding, content aligned to the bottom edge, above the backdrop.

Nothing scrolls. On a short or narrow viewport the artwork simply contain-fits smaller; the wordmark, descriptor, and icons keep their anchors. Do not add safe-zone marketing copy, scroll hints, or a “scroll” indicator — the measured page has none, because there is nowhere to scroll to.

## §3 Wordmark bar

The wordmark is one inline SVG spanning the full padded width of the bar, height auto, preserving a very wide aspect ratio of roughly 10:1 (a 720 × 72 viewBox proportion). Letterforms are heavy, blocky, geometric capitals with squared counters and flat terminals — draw a fictional five-to-six-letter studio name in that spirit, for example “NORTH” or “FIELD”, using simple rectangular paths rather than a font. Fill is `#A1B3C3` in the resting state. The bar itself transitions all properties over 300ms with an ease-out curve, which is what animates the fill change when the viewer opens: in the viewer state the wordmark fill becomes `#161D23` (nearly black-blue against the black backdrop, so it reads as a faint ghost of itself) and the whole bar becomes clickable with a pointer cursor, hovering to 75% opacity; clicking it closes the viewer. In the resting state the bar is not a link and has no hover treatment. Keep the wordmark as the single largest visual element — at desktop widths it should dominate the top of the screen like a masthead, not sit as a small logo in a corner.

## §4 Centre artwork slideshow

The centre stage shows exactly one artwork at a time from a sequence of 26 placeholder pieces. Each piece is an image (a muted looping video placeholder is an acceptable substitute for a few slots, but still images are sufficient) rendered with `object-contain`, width and height 100% of the stage, max-width capped per piece — most pieces cap between 700px and 2000px, expressed as `min(<cap>px, 100%)`, with max-height 100% — so smaller pieces sit centred with generous white space around them rather than stretching. The artwork container is a pointer cursor, text selection is disabled, and the whole stage is the click target.

Automatic advance: while the viewer is closed, a timer fires every 4000ms. On each tick the current artwork fades to opacity 0 over 700ms with `cubic-bezier(0.4, 0, 0.2, 1)`; at the end of that fade the index advances by one (wrapping from the last piece back to the first), and the new artwork fades back to opacity 1 over the same 700ms curve. There is no slide, scale, blur, or Ken Burns movement — opacity only, and the two fades are sequential (out, swap, in), not a simultaneous cross-dissolve of two stacked images. Preload the next three pieces ahead of the current index so swaps never flash an empty stage; on first load, show the first piece already faded in rather than animating from blank after a long delay.

Manual stepping: left and right arrow keys step backward and forward at any time, wrapping at both ends, and reset the automatic timer. A horizontal touch swipe of more than 50px steps forward (swipe left) or backward (swipe right). Manual steps use the same 700ms opacity fade for the incoming piece. While the viewer is open, automatic advance is paused entirely.

Each placeholder piece needs an invented uppercase title for the viewer state, e.g. “PARABOLIC STUDY”, “ORBITAL BADGE”, “TENNIS SPHERE”, “SIGNAL ICON”, “GEARBOX RENDER”, “SHIELD GRID”, “PARTY CARDS”, “SATELLITE MARK” — generic studio-work names, 26 in total, none of them real projects. Artwork itself should look like polished 3D brand-identity renders on transparent or white grounds: glossy icons, badges, spheres, monograms, abstract chrome shapes. Flat stock photography would break the character; abstract geometric placeholder renders are the right register.

## §5 Bottom strip — descriptor and icon links

In the resting state the bottom strip is a flex row, space-between, aligned to the bottom edge. On the left, a flexible block holds one line of micro uppercase text in `#8696A4`, with 16px bottom padding: an invented descriptor such as “INDEPENDENT STUDIO FOR ADVANCED VISUAL SYSTEMS”. It is a single line that may wrap to two on very narrow screens; it is not a link.

On the right, two icon links sit side by side with a 4px gap on mobile and 12px from 768px. Each link occupies an 80px-wide column on mobile and 96px from 768px, content centred, arranged as a vertical stack: pictogram on top, then a label block below with a 12px gap on mobile and 24px from 768px. The pictograms are large — a 72 × 72 viewBox drawn at a fluid unit size, roughly 72px square at desktop widths, scaling with the layout grid on smaller screens. The first pictogram is a folder: a filled `#A1B3C3` folder silhouette with a tab at the top-left and a white stroke, drawn as two overlapping rounded-rectangle paths so the folder front reads as a separate panel. The second is a circled “i”: a filled `#A1B3C3` lowercase i (round dot over a stem with small top and bottom serifs) inside a thin `#A1B3C3` circular outline. Below each pictogram, centred, is its micro uppercase label in `#8696A4` — “PROJECTS” under the folder and “INFORMATION” under the circled i — and beneath the label a small black triangle (10px wide, 8px tall, built from borders, point up) that is opacity 0 at rest and opacity 1 while the link is hovered, with no transition delay specified beyond the default. The links point to fictional destinations such as `https://northfield.example/projects` and `https://northfield.example/info`. Focus outlines are removed in the measured design; keep a visible focus style of your own for accessibility without changing the resting appearance.

## §6 Dark viewer state

Clicking anywhere on the centre artwork while the viewer is closed opens the viewer: automatic advance stops, all pieces are preloaded, the black backdrop layer fades from opacity 0 to 1 over 300ms ease-out and begins intercepting pointer events, the wordmark fill transitions to `#161D23` over the same 300ms, and the bottom strip is replaced by a fixed viewer bar. The artwork itself stays in place and fully opaque — the effect is the room lights going out around it, not a zoom or a modal card. There is no border, shadow, rounded frame, or caption card around the artwork in either state.

The viewer bar is fixed to the bottom, full width, 80px tall, a centred vertical stack with 8px gaps and 16px vertical padding, fading in with a 300ms ease-out opacity transition. From top to bottom it contains: the current piece title in white micro uppercase text, centred; a row of progress dots; and a “CLOSE” text button in white micro uppercase that hovers to 75% opacity with an opacity transition and a pointer cursor. The dots are 5px circles (`w-1.25 h-1.25` proportion) in a centred row with 4px gaps, one per piece — 26 dots. The active dot is `#FFFFFF` at full opacity; inactive dots are `#8EA4B8` at 50% opacity; dots transition opacity and are clickable, jumping straight to that piece. If the sequence ever exceeded 28 pieces the dots would split into two centred rows; with 26 they stay on one row, which may wrap gracefully on very narrow screens.

While the viewer is open, clicking the left half of the artwork steps to the previous piece and clicking the right half steps to the next piece, both wrapping. Arrow keys do the same. Escape, the Close button, or clicking the wordmark bar closes the viewer: the backdrop fades back to opacity 0 over 300ms, the wordmark returns to `#A1B3C3`, the resting bottom strip returns, and automatic advance resumes. Body scroll is locked while the viewer is open (the page does not scroll anyway, but the lock prevents any overscroll movement).

## §7 Layering and states summary

Resting state: white stage, slate wordmark, one artwork fading through the sequence every four seconds, descriptor bottom-left, folder and information icons bottom-right with hover triangles. Viewer state: black backdrop over everything except the wordmark, artwork, and viewer bar; ghost-dark wordmark; title, dots, and Close in an 80px bottom bar; manual stepping only. No other states exist: no menu open state, no search, no filter, no grid view on this homepage, no loading skeleton beyond the first artwork appearing, and no error state visible to the visitor. If an artwork fails to load, the stage simply shows white and the sequence continues — do not add error banners or retry buttons.

## §8A Motion Table

Rendered evidence first: in a real browser capture at desktop (1440 × 900) and mobile (390 × 844), the only animations that fired were opacity transitions on the centre artwork image — 700ms, `cubic-bezier(0.4, 0, 0.2, 1)`, repeating as the slideshow advanced, with successive starts measured about 4000ms apart on both viewports. The sampled computed opacity of the artwork travelled the full 0 → 1 range with no transform at any point. No other element animated during load, hover, or scroll attempts (the page height equals the viewport height, so there is nothing to scroll). The remaining rows are measured from the page's own styles and scripts and are labelled as such.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Automatic timer, every 4000ms | Centre artwork image | Opacity 1 → 0, index swaps, opacity 0 → 1 (sequential fades, no transform) | 700ms each fade | `cubic-bezier(0.4, 0, 0.2, 1)` | Rendered capture, desktop and mobile; starts ≈4000ms apart |
| 2 | Arrow key, swipe > 50px, or dot click | Centre artwork image | Incoming piece fades opacity 0 → 1; timer resets | 700ms | `cubic-bezier(0.4, 0, 0.2, 1)` | Same rendered transition; triggers from page script |
| 3 | Click centre artwork (viewer closed) | Black backdrop layer | Opacity 0 → 1, pointer events on | 300ms | ease-out | Page styles/scripts; not fired in capture |
| 4 | Viewer opens or closes | Wordmark bar and fill | Fill `#A1B3C3` ↔ `#161D23`; bar hover opacity to 75% while open | 300ms | ease-out | Page styles/scripts; not fired in capture |
| 5 | Viewer opens | Viewer bottom bar (title, dots, Close) | Replaces resting strip, opacity fade in | 300ms | ease-out | Page styles/scripts; not fired in capture |
| 6 | Hover folder / information link | Small triangle under label | Opacity 0 → 1 | Not recorded | Not recorded | Page styles; no duration measured |
| 7 | Hover Close (viewer) | Close text button | Opacity to 75% | Not recorded | Not recorded | Page styles; no duration measured |
| 8 | Any | Everything else | No animation: no keyframe animations exist in the stylesheet, no entrance motion, no scroll motion | — | — | Rendered capture plus stylesheet inspection |

Unobserved behaviour is not recorded: if a timing is not in this table, do not invent one. In particular, do not add a fade-in for the wordmark, descriptor, or icons on load — they are simply present.

## Responsive

The main switch is 768px. Below it: side padding 16px, wordmark top padding 16px, centre-stage top padding 32px, micro text 10px/14px, icon columns 80px wide with 4px gap between links and 12px between pictogram and label, and artwork served at a smaller width. At 768px and above: side padding 32px, wordmark top padding 24px, centre-stage top padding 40px, micro text 11px/15px, icon columns 96px with 12px link gap and 24px pictogram-to-label gap. The wordmark SVG is fluid full-width at every size, so on a 390px phone it is a wide shallow masthead and on a 1440px desktop it is a huge banner; its height follows the 10:1 proportion. The centre stage always reserves the bottom 80px, so the artwork never collides with the descriptor or icons, and the descriptor block flexes to whatever width the two icon columns leave. The viewer bar, dots, and Close behave identically at both sizes. Verified viewports are 1440 × 900 and 390 × 844, where the page height equalled the viewport height exactly with no scroll; intermediate widths follow the same fluid rules but were not separately verified, and very short landscape viewports were not verified — contain-fitting should keep the composition intact, but do not claim otherwise.

## What does not exist

No navigation bar, menu, hamburger, or logo-in-corner header. No headline, subheading, paragraph, call-to-action button, or services list. No project grid, cards, thumbnails, filters, or case-study links on the homepage — the folder icon is the only route to work, and it leaves this page. No footer, social links, contact details, address, or credits line. No search, language switcher, theme toggle, or sound. No scrollable content, scroll indicator, or back-to-top control. No preloader, progress bar, percentage counter, or intro animation. No cookie or consent banner, modal, toast, or chat bubble. No custom cursor, magnetic hover, parallax, marquee, or background video. No borders, dividers, shadows, or rounded cards anywhere in the resting composition. If it is not named in §§2–6, it is not on the page.

## Build

Build a single self-contained page (one HTML file with inline CSS and JS, or a small component app) implementing: the `100dvh` white stage with the four layers from §2; a hand-drawn inline-SVG fictional wordmark at 10:1 proportion in `#A1B3C3`; a 26-piece placeholder slideshow with per-piece max-width caps between 700px and 2000px, `object-contain` fitting, next-three preloading, a 4000ms auto-advance timer, and sequential 700ms `cubic-bezier(0.4, 0, 0.2, 1)` opacity fades; arrow-key, swipe (> 50px), and dot-click stepping with wrap-around and timer reset; the bottom strip with the invented descriptor and the two 72-unit pictogram links (folder, circled i) with labels and hover triangles; and the dark viewer state with the 300ms black backdrop, `#161D23` wordmark, 80px title/dots/Close bar, half-stage click stepping, Escape/Close/wordmark dismissal, paused auto-advance, and scroll lock. Use only the seven hex values from §1, the system sans stack, and the 10px/11px micro uppercase type style. Placeholder artwork comes from a placeholder host or generated local assets; outbound links use `.example` domains. No external fonts, no analytics, no consent tooling.

## Verify

Check the finished page against this list before calling it done:

1. At 1440 × 900 and 390 × 844 the page is exactly one viewport tall with no scrollbar and no content below the fold.
2. The wordmark spans the padded width at the top in `#A1B3C3`, roughly 10:1, and is the largest element on screen.
3. One artwork is centred in the stage above the bottom 80px, contain-fitted, never cropped, never overlapping the descriptor or icons.
4. Left alone, the artwork fades out over 700ms, swaps, and fades in, repeating on a ~4000ms cycle through all 26 pieces and wrapping to the first; no transform or slide occurs.
5. Arrow keys and > 50px swipes step with wrap-around and reset the timer.
6. Descriptor bottom-left and folder/information icons bottom-right use the 10px/11px uppercase style in `#8696A4`; hovering an icon reveals the small black triangle under its label.
7. Clicking the artwork opens the viewer: backdrop fades to black over 300ms, wordmark darkens to `#161D23`, auto-advance stops, and the 80px bar shows the invented title, 26 dots (active white, inactive `#8EA4B8` at 50%), and Close.
8. In the viewer, left/right half clicks, arrow keys, and dot clicks step correctly; Escape, Close, and wordmark click all restore the resting state and resume auto-advance.
9. Only the seven §1 hex values appear anywhere in the code; no real names, no real imagery, no cookie banner, and no elements from the “What does not exist” list are present.
10. Below 768px the tighter paddings, 80px icon columns, and 10px type apply; at and above 768px the roomier values apply, with no layout jump in the artwork stage height beyond the specified padding change.
