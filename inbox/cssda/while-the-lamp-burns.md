---
title: While the Lamp Burns
sourceUrl: https://enquantodurarafe.com.br/
siteType: Landing Page
author: tole
tags: book, scroll-story, webgl, novel, landing
---

# While the Lamp Burns

## Role

You are a front-end developer and motion designer building a single-page promotional site for a literary novel. The page is not a shop and not a blog: it is a scroll-driven animated scene — a long, pinned, full-viewport stage through which the visitor scrolls for many screens while a camera drifts through illustrated moments from the book, ending in a quiet title card with one buy button. Treat scrolling as the only real input; everything else (header, timeline, hints) is a thin layer of chrome floating over the scene.

## Goal

Recreate the experience of a novel presented as a slow film you advance with your own scroll wheel. A visitor should arrive, see a brief loading veil, understand within seconds that scrolling moves the story forward through the years, travel the full length of the scene without ever meeting a conventional content section, and land on an outro that names the book, its author, and one clear way to buy it. A visitor who prefers reduced motion, or whose device cannot render the scene, must still reach the same ending and the same buy action through a calm static path.

## Rules

- One page only. No routing, no article pages, no catalogue, no cart, no account, no newsletter form, no comment system.
- All copy is fictional and written for this replica: the book, author, characters, town, publisher, prices, and credits below are invented. Do not substitute real names, real cover art, or real retailer links.
- Every illustration, photograph, cover, and icon is a labelled placeholder box with a short description of what belongs there. No external image URLs, no stock photos, no generated artwork.
- Colour comes only from the measured palette in §1. Do not introduce extra hues for decoration; scene artwork inside placeholder boxes may be described in words but the page chrome uses only the listed colours.
- Type is described by character, not by proprietary name: a light, high-contrast literary serif for display lines, a neutral humanist sans for interface text, a monospace for labels and years, and an expressive display face reserved for the wordmark.
- Scroll position is the master clock. Scene progress, header accent, timeline marker, hint fade, and outro reveal all derive from one normalised scroll-progress value between 0 and 1. Do not run independent autoplay timelines that fight the scroll.
- The buy action is a single external-style link styled as a pill. It points to a placeholder address on a `.example` domain. Never wire a real checkout.
- Respect `prefers-reduced-motion`: when it is set, or when the visitor declines motion in the prompt dialog, show the static ending path described below instead of the pinned scene.
- No cookie banner, consent bar, pop-up marketing modal, chat widget, or tracking prompt of any kind.
- Keyboard and touch must work: the page scrolls natively, interactive elements are real links and buttons with visible focus, and nothing essential is hover-only.

# Replica Specification

## §1 Palette and type

Measured colours, and the only colours the chrome may use:

- Deep indigo `#0e1042` — the stage background, the page background behind everything, the motion-prompt dialog fill, and the text colour on the yellow buy pill.
- Warm off-white `#f0f0eb` — primary text over the scene, timeline dots and year labels, dialog body text.
- Signal yellow `#f1ee3c` — the buy pill and the "allow motion" button; it lightens toward pale cream on hover.
- Cobalt `#171db5` — the loading veil that covers the first paint.
- Magenta `#e3146b` — one end of the header accent range, reached late in the scroll.
- Violet `#7026c1` — the middle of the header accent range, reached in the interior scenes.
- Periwinkle `#8e9ad6` — quiet secondary text: the reduced-motion note, the ending caption, the dialog border at low opacity.

Tints and translucent versions of these seven (for example off-white at reduced opacity for secondary labels, indigo at partial opacity for scrims and vignettes) are expected and do not count as new colours. The header accent is not a fixed colour: it is mixed continuously between a blue starting point, the violet, and the magenta as scroll progress advances, so the header slowly changes temperature as the story moves from street to interior to climax.

Type, by character:

- Display serif: a light-weight literary serif with optical sizing, used large and uppercase for the outro title (fluid, roughly 40px on small screens rising to about 84px), and at a similar fluid scale for the static ending statement. Weight stays light; letter-spacing is barely opened; line-height is tight, near 1.02–1.15.
- Interface sans: a neutral humanist sans for the scroll hint sentence (about 17px desktop, 15px mobile), the header buy label (14px, medium), and dialog body copy (15px).
- Monospace: a clean mono for everything that feels like a caption or instrument — kickers, year labels, the scroll instruction, notes, credits — set small (9–12px), uppercase, with letter-spacing between roughly 0.06em and 0.16em. Year labels use tabular numerals.
- Wordmark face: an expressive, slightly condensed display face used only for the book's wordmark in the header, rendered as a masked shape so its colour can follow the header accent.

## §2 Loading veil

On first paint a full-viewport cobalt `#171db5` veil covers everything, centred content stacked vertically with generous gaps: a 70×70px placeholder box labelled "animated tin-lamp loader mark", beneath it a small white label reading "Loading…" with a subtle dark text shadow. The veil is a courtesy, not a gate: once the scene is ready it fades out over 450ms and is removed from interaction; if readiness never arrives, the veil dismisses itself after a long safety delay (the measured behaviour holds it for about 25 seconds before a 450ms fade) so the visitor is never trapped behind it. Under reduced motion the fade is instant. Nothing behind the veil is focusable while it is up, and it never reappears during the visit.

## §3 Header

A floating header bar sits inset from the top and sides of the viewport (about 16px from the top, 18px from each side on desktop; tighter on small screens), above the scene at all times. It is a pale, near-white translucent slab with a small 5px corner radius, roughly 61px tall on desktop, laid out as a row: wordmark on the left, actions on the right.

- Wordmark: a wide, short placeholder shape (aspect ratio roughly 187:16, a few hundred pixels wide at most) labelled "book wordmark". A thin strike line is drawn across one word of the mark: it begins as a 2% sliver and, a few seconds after load, sweeps to full width over 300ms with a soft ease-out curve, as if a word in the title were being crossed out by hand. On later state changes the same line transitions over 300ms.
- Progress hairline: along the bottom edge of the header, a 2.6px line whose visible length is clipped in direct proportion to overall scroll progress, inset about 11px from each end. Its colour follows the same blue-to-violet-to-magenta accent mix as the rest of the header, so the bar quietly reports both how far you have travelled and which act you are in.
- Language menu: a monospace text button (12px, uppercase feel, generous 48px minimum touch height) opening a white dropdown card about 200px wide with 6px radius, listing two fictional language options as full-width rows at least 52px tall, the current one marked; rows tint faintly on hover. Choosing an option only swaps the interface language state in this replica — both options may render the same English copy, but the control must exist and behave like a menu.
- Buy button: a pill (fully rounded, about 34px tall) filled with the current header accent colour, white 14px medium sans label "Buy the book", with a small book glyph placeholder beside the label. Two versions of the glyph exist — a street scene and an interior scene — and cross-fade as the accent mix moves between acts. Hover darkens the pill slightly via a brightness filter over 200ms; focus shows a 2px outline in the accent colour offset by 3px.
- On narrow screens the header becomes transparent and borderless, padding shrinks, and the wordmark, language control, and buy pill simply float over the scene.

## §4 The scroll stage

The body of the page is one enormous scroll track — on the order of thirteen viewport heights tall on desktop, a little over eleven on mobile — with a single sticky stage pinned to the top of the viewport for the whole journey. The stage is exactly one viewport tall, clips its overflow, and paints deep indigo `#0e1042` behind everything. Inside it, back to front:

1. Scene canvas: a full-bleed canvas (placeholder box labelled "scroll-driven illustrated scene: street, doorway, kitchen table, chapel steps") whose camera and composition are functions of scroll progress. In this replica the canvas may be a layered set of placeholder panels that translate, scale, and cross-fade with progress; what matters is that scrolling visibly moves the world and stopping the scroll freezes it mid-gesture. If WebGL or canvas rendering is unavailable, the shell shows a diagonally striped indigo fallback with a small mono-type notice card explaining that the animated scene needs graphics acceleration — the rest of the page, including the ending and buy action, must still work.
2. Intro mask: a top-down indigo gradient scrim, darkest at the top, that fades away over the first sixth of the scroll so the opening frame feels like a title sequence dissolving into the street.
3. Vignette: a soft radial darkening toward the edges, strongest at the corners, whose strength eases off during brief "flash" moments in the scene.
4. Glows: several large, blurred, circular colour washes positioned around the frame (lower corners, right side, upper right), each tinted from the palette's violet/magenta/periwinkle range at low opacity, drifting or intensifying with progress to suggest lamplight, dusk, and interior warmth. They never intercept clicks.
5. Chrome layer: scroll hint, timeline, header, and outro, described in their own sections.

The story the scene tells, in fictional terms: a young travelling salesman, Elias Vane, carries a case of hymnals and songbooks from door to door in the river town of Corvina, while his mother keeps a tin lamp lit in their kitchen window and a secret she has carried for thirty years. Early scroll frames are street scenes — doorsteps, shutters, a chapel bell; middle frames move indoors — the kitchen table, the lamp, a photograph turned face down; late frames return outside at dusk as the timeline reaches the present day. Copy inside the scene is minimal: the opening frame carries one short serif line, "Some keep the faith. Some sell it. And then there is Elias." No paragraphs ever sit on the canvas.

## §5 Scroll hint

Bottom-left of the stage, inset about 24px from the bottom and a fluid 20–48px from the left, a hint block no wider than 340px: a 17px sans sentence in off-white with a soft indigo text shadow ("A novel told at walking pace, one doorstep at a time."), and beneath it a 10px uppercase mono instruction, "Scroll to begin", followed by a small downward arrow glyph. The whole block fades out as soon as scrolling begins — fully gone within roughly the first three-quarters of the first screen of travel on desktop, faster on mobile — and it never returns. It is decorative guidance, not a button; clicking it does nothing.

## §6 Timeline

Bottom-right of the stage, a quiet instrument: a 180px-wide, 1px translucent off-white track with a row of small 8px off-white dots marking story years, one dot per chapter stop, each labelled above with its year in 11px tabular mono (fictional years, for example 1962, 1974, 1989, 2003, 2019). A marker travels along the track in step with scroll progress; when it arrives at a new year, the marker glides to the new position over 750ms with a smooth in-out curve and the dot pulses once — scaling up to about 1.6× while a soft ring expands and fades over 450ms ease-out. The year label for the current stop is fully opaque; neighbours are dimmer. The timeline fades out entirely as the outro arrives. On mobile it becomes a wider, centred strip near the bottom safe-area, appearing only after the first quarter of the scroll, with the track sliding sideways so the current year stays centred. It is read-only: dots are not links, and the whole instrument ignores pointer events and text selection.

## §7 Outro

When scroll progress reaches the end, an outro layer fades in over the final scene frame across 1400ms: a radial indigo scrim, darkest at the centre, with a centred column no wider than 640px that rises the last 10px into place over 1600ms with a gentle ease-out. Contents, top to bottom:

- Kicker: 12px uppercase mono, letter-spacing about 0.16em, off-white at reduced opacity — "A novel by Marta Ilsen".
- Title: the book title in the light display serif, uppercase, fluid from about 40px to 84px, white, with a soft indigo text shadow, tight leading: "While the Lamp Burns".
- Buy pill: signal yellow `#f1ee3c`, indigo mono uppercase label at 11px, letter-spacing 0.06em, padding roughly 10px by 16px, fully rounded, linking to `https://buy.whilethelampburns.example/`. Hover lightens the yellow toward pale cream over 200ms; focus shows a 2px white outline offset by 4px.
- Note: 10px uppercase mono under the pill — "Hardcover · 312 pages · Corvina Press" (fictional edition details; a fictional price such as "£18.99" may sit beside it).
- Credit line: 10px mono at low opacity, two short lines naming fictional collaborators ("Scene illustration — placeholder credit" / "Site — placeholder credit"), with any links underlined and brightening on hover.
- Award badge: a circular 90px placeholder badge pinned to the bottom-right corner of the stage, labelled "design award badge", linking to `https://awards.example/` with a white focus outline. It belongs to the stage corner, not the centred column, and must not overlap the buy pill on small screens.

The outro is inert until shown: while hidden it ignores pointer events and its links are not reachable; once shown it captures interaction so the visitor can act on it. Scrolling back up fades it away again and returns control to the scene.

## §8 Motion prompt and the static path

Some visitors arrive with reduced-motion preferences, and some devices cannot run the scene. The page handles both honestly:

- A modal dialog, centred, at most 420px wide, deep indigo fill, 18px radius, a hairline periwinkle border, and a deep soft shadow over a dimmed indigo backdrop. Heading in the light serif at 26px ("This story moves as you scroll"), one 15px paragraph explaining that the page is a scroll-driven animation and asking whether to enable it, then two pill buttons: a yellow "Allow motion" and an outlined "Keep it still", both mono uppercase at 12px with 44px minimum height. The dialog appears only when motion is not already permitted by preference; it is a real modal with focus contained and Escape behaving as "Keep it still".
- If motion is declined or reduced-motion is preferred: the scroll track collapses to a single viewport, the stage becomes a static frame, the timeline and scroll hint disappear, a small 9px uppercase mono note at the bottom explains that motion is off and offers a way to enable it, and a static ending section follows — a full-height indigo panel with one large light-serif statement (fluid 36–66px, "Some keep the faith. Some sell it. And then there is Elias."), a periwinkle mono caption beneath it, and the same yellow buy pill centred below. The header remains, its progress hairline shown complete.
- The static path is a first-class ending, not an error page: same title, same author credit, same buy action.

## §8A Motion Table

Durations below are the measured values for this replica; anything driven directly by scroll position has no fixed duration and is listed as scroll-linked. Unobserved timings are marked "not recorded" rather than estimated.

| Element / trigger | Effect | Duration | Easing |
| --- | --- | --- | --- |
| Loading veil, scene ready | Opacity fade to hidden, then removed | 450ms | ease |
| Loading veil, readiness never arrives | Safety self-dismiss fade after a long hold | 450ms after ~25000ms delay | linear |
| Wordmark strike line, shortly after load | ScaleX from 0.02 to 1 across one word | 300ms, starting ~3000ms after load | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Wordmark strike line, later state changes | ScaleX transition | 300ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Header progress hairline | Visible length clipped by scroll progress | scroll-linked | — |
| Header accent colour | Mixed blue → violet → magenta by scroll progress | scroll-linked | — |
| Header buy pill, hover | Brightness filter darkens | 200ms | ease |
| Language menu rows, hover | Background tint | not recorded | — |
| Scene canvas camera and composition | Translate / scale / cross-fade with scroll | scroll-linked | — |
| Intro mask | Gradient scrim opacity to 0 over first ~1/6 of scroll | scroll-linked | — |
| Vignette | Edge darkening eases during scene flashes | scroll-linked | — |
| Glow washes | Position / intensity drift with progress | scroll-linked | — |
| Scroll hint | Opacity to 0 as scrolling begins | scroll-linked | — |
| Timeline marker, arriving at a year | Glide along track to new stop | 750ms | cubic-bezier(0.6, 0, 0.25, 1) |
| Timeline dot, arrival pulse | Scale to ~1.6× with expanding fading ring | 450ms | ease-out |
| Timeline, outro arrival | Whole instrument fades out | scroll-linked | — |
| Outro layer, end of scroll | Scrim and column fade in | 1400ms | ease |
| Outro column, end of scroll | Rises final 10px into place | 1600ms | cubic-bezier(0.2, 0.7, 0.2, 1) |
| Outro buy pill, hover | Yellow lightens toward pale cream | 200ms | ease |
| Motion dialog, open / close | Native modal appearance | not recorded | — |
| Static ending reveal (reduced motion) | No animation; present on load | — | — |

Rendered capture confirmed the loading veil fade (450ms), the header buy hover filter transition (200ms), and the long safety-dismiss animation on the veil; the scroll-linked rows above are specified from the measured styles rather than from timed playback, because a scroll-driven scene has no wall-clock duration to record.

## Responsive

- Desktop (above roughly 1024px): header is the pale slab inset 18px from the sides; scroll track is about thirteen viewport heights; timeline is the 180px bottom-right instrument; scroll hint sits bottom-left at full 17px; outro title reaches its 84px ceiling on wide screens.
- Tablet (roughly 600–1023px): inferred from the measured breakpoints rather than directly observed — header padding and gaps tighten, the wordmark shrinks, the timeline and hint keep their corners with reduced insets, and fluid type scales down through its clamp ranges. The stage remains pinned and full-viewport.
- Mobile (below roughly 600px, with further tightening below 680px, 380px, and 340px): scroll track shortens to a little over eleven viewport heights; header turns transparent with floating wordmark and actions; scroll hint narrows to about 290px with 15px sentence and 8px instruction, fading faster; timeline becomes a centred bottom strip above the safe-area inset, hidden until the first quarter of the scroll, sliding sideways to keep the current year centred; outro padding tightens and the award badge shrinks clear of the buy pill; a landscape phone with a short viewport gets compact header spacing so the scene keeps the screen.
- Rendered motion was confirmed on desktop only; the mobile layout above is derived from the measured breakpoints, not from a completed mobile render.
- Touch: native scrolling drives everything; no swipe gestures, pinch handling, or tap targets smaller than about 44px for real controls. Hover effects are enhancements only and are disabled where hover is unavailable.
- Reduced motion at any size switches to the static path in §8; this is a layout change, not merely slower animation.

## What does not exist

- No navigation menu, sitemap, or secondary pages; the language menu and buy pill are the header's only controls.
- No synopsis section, chapter list, reviews, press quotes, author biography, or events listing — the scene and outro carry the whole pitch.
- No price table, format picker, quantity selector, cart, or checkout; one pill, one destination.
- No newsletter signup, contact form, social feed, share buttons, or comment area.
- No audio, autoplay video, or sound toggle.
- No cookie banner or consent interface of any kind.
- No footer beyond the outro credit line and the corner badge.
- No search, filtering, sorting, or pagination — there is nothing to browse.

## Build

Build a single static page with one scroll track, one sticky stage, and a small script that maps scroll position to a normalised progress value and writes it to CSS custom properties on the stage root; every scroll-linked effect reads those properties so the whole page stays in sync from one source of truth. The scene canvas can be a 2D canvas or layered placeholder panels transformed by progress — a full WebGL pipeline is not required, but the fallback notice for unavailable graphics is. Implement the header accent as a colour mix driven by two progress-derived weights (interior and climax), the progress hairline as a clip-path inset, the timeline marker as a positioned element with the measured 750ms glide and 450ms dot pulse, and the outro as an opacity/transform transition pair (1400ms / 1600ms) toggled by a shown state near the end of the track. The loading veil must dismiss on readiness and also on its own long safety timer. The motion dialog uses the native dialog element; declining it, or a reduced-motion preference, swaps the page to the static path by collapsing the track and revealing the ending section. All placeholder boxes carry visible labels; all links use `.example` addresses; focus outlines are never removed.

## Verify

- Load the page: cobalt veil with labelled loader mark appears first, then fades within about half a second of readiness; header, hint, and opening scene frame are visible; the wordmark strike sweeps across a few seconds in.
- Scroll slowly through the whole track: the scene moves only while you scroll and freezes when you stop; the header hairline grows and its accent shifts blue → violet → magenta; the hint is gone early; timeline years advance with a glide and a dot pulse at each stop; the outro fades and rises in at the end with title, author kicker, yellow buy pill, edition note, credits, and corner badge.
- Scroll back to the top: outro and timeline states reverse cleanly, no element is stuck visible or clickable while hidden.
- Hover and keyboard-focus every control: header buy darkens, outro buy lightens, language menu opens and closes, focus outlines are visible on all links and buttons, and the hidden outro's links cannot be tabbed to.
- Enable reduced motion (or choose "Keep it still"): no pinned scene, no timeline, static ending with the serif statement and buy pill, header present with a complete progress line.
- Resize through desktop, tablet, and phone widths, including a short landscape phone: header, hint, timeline, and outro adapt as specified, nothing overlaps the buy pill, and the stage always fills exactly one viewport.
- Disable canvas/WebGL: striped fallback with the explanatory notice appears and the ending and buy action still work.
- Confirm there is no cookie banner, no form, no audio, and no link leaving the `.example` placeholder domains.
