---
title: Velvet Ewe Parade
sourceUrl: https://ponpon-mania.com/
siteType: Art, Culture & Media
author: agot
tags: interactive-comic, webgl-scene, playful-illustration, chapter-reader, night-palette
---

# Velvet Ewe Parade

## Role

You are a front-end developer and interaction designer building a single-screen promotional homepage for a fictional interactive comic. The page is not a scrolling marketing site and it is not a shop. It is a stage: one full-viewport illustrated night scene, a small centred masthead, two navigation words flanking that masthead, and one large pill-shaped call to action near the bottom. Everything else is atmosphere, pointer response, and anticipation for the story behind the button.

## Goal

Recreate the feeling of arriving at the cover of a living picture book. A visitor should understand within three seconds that this is a comic, that its hero is a vain little sheep determined to make a whole town dance, that two named creators made it, and that pressing the single dark pill button begins reading. The scene itself carries the persuasion: moon, stars, fireflies, rooftops, balloons, loudspeakers, and the hero posed like a tiny conductor who has mistaken a quiet street for a stadium.

## Rules

- Build one homepage only. Chapter and about destinations may exist as simple placeholder panels or inert links, but the graded surface is the homepage stage described here.
- Use only fictional names, fictional creators, fictional chapter titles, and original placeholder artwork. Do not reproduce any real logo, character drawing, photograph, or copy.
- Every illustration is a labelled placeholder box or an original vector shape drawn in code. The canvas scene is described as layered placeholder artwork, never as copied imagery.
- No currency symbols, no prices, no telephone numbers, and no real email addresses anywhere. A contact address, if shown at all, uses a reserved example domain in the middle of a sentence.
- Motion is part of the identity, but content must remain reachable with animation disabled, with a keyboard, and on a narrow phone screen.
- The page must not scroll on desktop. It fits exactly one viewport height, with fixed corner controls.
- Keep the interface almost empty. If an element is not named in this specification, leave it out rather than decorating the stage with extra panels, badges, cards, or social rows.

# Replica Specification

## §1 Palette and type

The palette is a warm cream against near-black ink, with one acid yellow used sparingly for musical accents.

- Cream paper: #feece3. This is the light foreground colour on the dark scene, the fill of light buttons, and the colour the header settles into after the intro.
- Ink black: #171717. This is the page background behind the canvas, the fill of the primary call to action, and the initial header colour before the scene brightens.
- Soft charcoal: #292929. Secondary text, quiet borders, and the resting colour of small corner controls.
- Signal yellow: #f7c704. Vinyl label, star glints, the active language marker, and tiny musical notes. Never use it for body text.
- Apricot: #ffcc8e. Warm highlights in the illustrated sky gradient and the hero placeholder artwork.
- Pale grey: #f2f2f2. Hairlines, the progress track of any loading state, and muted legal text.
- Pure white: #ffffff. Consent-style notice surfaces and focus rings on dark areas only.
- Mid grey: #dbdbdb. Disabled or inactive language label at rest.

Typography is a Franklin-style grotesque with Helvetica and Arial fallbacks, in weights from regular to extra bold. The masthead is not typeset text but a chunky hand-drawn style wordmark built from vector paths, roughly 140 pixels wide and 58 pixels tall on a 1920 pixel wide screen, with a small creator credit line beneath it at about 8 to 10 pixels. Navigation words are bold, lowercase, about 15 to 19 pixels depending on viewport, with tight letter spacing. The primary button label is semibold lowercase at 35 pixels on desktop and 20 pixels on small phones. Corner controls are 10 to 13 pixels, semibold, uppercase for the two-letter language labels. Body copy, where it appears in placeholder panels, is 16 to 18 pixels with a line height near 1.5. There is no serif anywhere; the playfulness comes from scale, weight, and the drawn wordmark, not from a display font.

## §2 Overall layout and stage

The homepage is a fixed stage exactly one viewport tall, with a perspective of 1000 pixels applied to the scene container so layered artwork can tilt subtly toward the pointer. The canvas fills the whole viewport behind everything, edge to edge, with no margin, no frame, and no visible scrollbar. Foreground interface elements float above the canvas in three zones: a header band across the top, a call to action anchored near the bottom centre, and small fixed controls in the bottom corners. Two invisible 30 pixel wide edge strips run down the left and right sides; they exist so pointer gestures near the screen edge do not trigger browser navigation while interacting with the scene. The composition is deliberately symmetrical around the vertical centre line: masthead in the middle, one navigation word to its left, one to its right, hero artwork centred below, button centred near the bottom. Nothing sits in a card, nothing has a drop shadow except the button, and no section dividers exist because there are no sections to divide.

## §3 Header and masthead

The header is a transparent band across the top, starting about 10 pixels from the top edge, with no background fill and no bottom border. At its centre sits the wordmark placeholder: a bold, rounded, slightly irregular two-line logotype reading as the fictional title, drawn as vector shapes in cream, about 140 by 58 pixels on a large screen, scaling down proportionally on smaller screens but never below about 96 pixels wide. Directly beneath the wordmark, in much smaller type, is a creator credit in the pattern of a byline naming two fictional creators. To the left of the masthead, offset so its right edge sits about 130 pixels left of centre, is the lowercase navigation word for the chapter index. To the right, mirrored at about 130 pixels right of centre, is the lowercase word for the about page. Both words are bold, cream once the intro completes, and each carries a hidden pill outline behind the text: a 1.5 pixel border with a 25 pixel radius, padded about 5 pixels vertically and 20 pixels horizontally, initially transparent and scaled to 0.9, which fades and scales to full size on hover or when that destination is active. The header colour itself animates from ink black to cream shortly after load, because the scene behind it darkens into night; that transition is specified in the motion table. On narrow screens the two navigation words move out of their absolute centre offsets and sit in a simple spaced row, keeping the masthead centred between them.

## §4 Canvas night scene

The centrepiece is a full-viewport canvas scene, rendered with a WebGL layer or, as a free alternative, layered two-dimensional canvas and vector shapes. Describe and build it as stacked placeholder artwork planes, back to front: a deep ink sky with a warm apricot glow near the horizon; a large pale moon disc upper right of centre; scattered four-point stars and drifting firefly dots; a looping sky band that can scroll slowly sideways; a silhouette city skyline of rooftops, chimneys, and lit windows across the lower third; oversized vegetable shapes at the street level for comic scale; two loudspeaker stacks flanking the hero like concert towers; floating balloons with strings; and the hero sheep standing on a small platform at centre, drawn as an original placeholder character with a round wool body, a smug expression, and one hoof raised as if conducting. A second smaller companion figure peeks from behind a rooftop. The hero eyes are a separate layer so they can follow the pointer within a few pixels. Fireflies drift on slow sine paths. Stars twinkle by opacity only. The whole scene parallaxes: layers nearer the viewer shift a few pixels more than distant layers when the pointer moves, and the scene eases back to rest when the pointer leaves. No photograph and no copied illustration may be used; each plane is a flat colour placeholder silhouette with a small caption in the code comments naming what it represents, and the visible result should still read as a charming night street even in flat shapes.

## §5 Vinyl accent

Above and slightly left of the hero, at about one quarter of the viewport height and centred horizontally, floats a vinyl record placeholder: a dark disc with concentric groove rings and a signal yellow centre label, between 140 pixels and 8 percent of viewport width across. It begins scaled to zero and pops in during the intro with an elastic ease, then rotates slowly and continuously, one full turn per loop, around its centre. It is decorative, hidden entirely at viewport widths of 1080 pixels and below, and it must never overlap the masthead. A tiny musical note glyph may orbit it, but keep the accent to the disc alone if space is tight.

## §6 Primary call to action

Near the bottom centre, its container anchored about 11 percent of viewport height from the bottom on desktop and about 30 percent on screens up to 1000 pixels wide, sits the single call to action: a pill button with a 42 pixel radius, ink black fill, cream label, semibold lowercase text at 35 pixels, and padding of roughly 10 pixels top, 25 pixels sides, and 12 pixels bottom. The label is two short words inviting the visitor to start reading now. The button begins scaled to zero and springs in after the scene settles. On hover it grows very slightly and its label letters spread by a hair; on press it compresses to about 0.96 scale. It is a real button element, reachable by keyboard, with a visible cream focus ring offset by 3 pixels. Activating it may open a placeholder first-chapter panel with a labelled artwork box and two paragraphs of fictional story text; it must not navigate to any real external address.

## §7 Corner controls and footer

Two small fixed controls live in the bottom corners. Bottom left, about 20 pixels from each edge, is a fullscreen toggle: a minimal expand icon in cream, transparent background, no border, which slides up into place during the intro and toggles document fullscreen where the browser allows it, hiding itself gracefully where fullscreen is unavailable. Beside or above it sits the language selector: two uppercase two-letter labels separated by a thin divider, the active language in cream and the inactive one in muted grey, brightening on hover. Switching language swaps the few interface words between two fictional language packs; the default pack is English and the second pack is a full translation of the same five or six words, never a mixture. Bottom right, about 19 pixels from the edges, is a small legal link in pale grey at roughly 12 pixels, reading as a legal notice and terms label, which opens a plain placeholder legal panel. A soft gradient strip may fade the very bottom of the scene into ink so these corner labels stay legible over bright artwork. None of these controls may overlap the central button on a 390 pixel wide phone; stack the language selector above the fullscreen icon if needed.

## §8 Hidden surprise overlay

Buried in the page is a playful surprise: a full-viewport fixed overlay with a half-transparent black backdrop, hidden by default, containing a centred framed placeholder panel with rounded 20 pixel corners, about 80 percent of viewport height tall. When triggered by a discreet keyboard sequence or by clicking the hero three times, the panel scales in from zero and then wobbles continuously with a squash-and-stretch loop, while a small spinning cube placeholder rotates beside it. Clicking the backdrop closes it. This overlay is an easter egg, not a navigation path; it must not appear on load, must not trap keyboard focus when closed, and must respect reduced-motion settings by appearing without the wobble. Its content is a labelled placeholder box only, never embedded third-party media.

## §8A Motion Table

Timing sources are labelled honestly. CDP rendered means the value was recorded from the running page in a browser. CSS measured means the value was read from the stylesheet declarations. JS literal means the value was read from script constants and may describe canvas or timeline motion that a browser animation recorder cannot see. Where a recorded rendered easing differs from the declared easing, both are stated.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---------|----------------------|---------|--------------------------|--------|------------------|------------------------------|----------------|--------|
| 1 | Page load, scene darkens | Header colour | Ink black #171717 to cream #feece3 | 400 ms duration, 600 ms delay | ease | None, fixed stage | Plain CSS transition; no library needed | Colour applies instantly | CDP rendered |
| 2 | Intro completes | Fullscreen button transform | translateY(-50px) to translateY(0) | 400 ms, no delay | ease | None | Plain CSS transition | Button present at rest position | CDP rendered |
| 3 | Hover or active route | Navigation pill outline opacity and transform | opacity 0 and scale 0.9 to opacity 1 and scale 1, centred | 150 ms both properties | ease-in-out for transform, default ease for opacity | None | Plain CSS transition | Outline appears instantly | CSS measured |
| 4 | Hover | Language label opacity | opacity 1 to opacity 0.4 on the hovered inactive label | 100 ms | ease | None | Plain CSS transition | Instant | CSS measured |
| 5 | Leaving the homepage | Whole home container opacity | opacity 1 to opacity 0 | 200 ms | ease-out | None | Plain CSS transition | Instant swap | CSS measured |
| 6 | Intro timeline | Vinyl disc transform | scale 0 to scale 1 at centre | about 900 ms, after scene fade | elastic out with low amplitude, recorded in script as an elastic ease | None | GSAP timeline; free alternative is the Web Animations API with a spring-like cubic bezier | Disc shown at full size, no rotation | JS literal |
| 7 | Continuous after intro | Vinyl disc rotation | rotate 0 degrees to rotate 360 degrees, centred | 2000 ms per turn in the small spinning variant; slower stately turn acceptable for the hero disc | linear, infinite | None | CSS keyframes; free alternative is requestAnimationFrame | No rotation | CSS measured |
| 8 | Intro timeline | Primary button transform | scale 0 to scale 1 | about 500 to 900 ms depending on timeline step | elastic out, stronger overshoot than the disc | None | GSAP timeline; free alternative is Web Animations API | Button at full size immediately | JS literal |
| 9 | Pointer move | Canvas layers transform | Each layer offsets toward the pointer by depth, hero eyes by up to about 6 pixels | Continuous, eased follow around 450 ms | power2 out style damping | None, pointer only | GSAP quickTo or hand-rolled lerp in requestAnimationFrame | Layers static, eyes centred | JS literal |
| 10 | Continuous | Fireflies and stars | Fireflies drift on sine paths; stars opacity 0.35 to 1 and back | 3000 ms class loops, staggered by random offsets up to 1200 ms | ease-in-out, infinite alternate | None | Canvas drawing loop; free alternative is CSS keyframes on vector dots | Static dots at mid opacity | JS literal |
| 11 | Surprise overlay open | Framed panel transform | scale 1 rotate 0, then scale 1.2 by 0.8 rotate 10 degrees, scale 0.8 by 1.2 rotate minus 10 degrees, scale 1.1 by 0.9 rotate 5 degrees, back to rest | 3000 ms loop | ease-in-out, infinite | None | CSS keyframes | Panel static | CSS measured |
| 12 | Surprise overlay open | Spinning cube placeholder transform | rotateY 0 to rotateY 360 degrees | 2000 ms loop | linear, infinite | None | CSS keyframes | Static cube | CSS measured |
| 13 | Language selector entrance | Selector transform | translateY(-50px) to translateY(0) | 400 ms | ease | None | Plain CSS transition | Present at rest | CSS measured |
| 14 | Button hover and press | Primary button transform | scale 1 to 1.03 on hover, 0.96 on press | 100 to 150 ms | cubic-bezier(0.4, 0, 0.2, 1) class curve | None | Plain CSS transition | Instant state change | CSS measured |
| 15 | Chapter or about navigation | Page container transform and opacity | Slide and fade between stage and placeholder panel | 400 to 500 ms, small stagger of panel children near 90 ms | power4 out or expo out class curve | None | GSAP timeline; free alternative is View Transitions or Web Animations API | Instant swap | JS literal |

Two honest caveats belong in any build review. First, the canvas intro is driven by a script timeline and a WebGL render loop, so a browser animation recorder sees only the surrounding interface transitions; rows 6, 8, 9, 10, and 15 are therefore labelled as script values rather than rendered recordings. Second, a consent-style notice, if the build includes one, slides up over 500 ms with a declared ease that a recorder may report as linear; that notice is an artefact of compliance furniture, not part of the design motion, and it is excluded from the table above.

## Responsive

At 1920 by 1000 the stage is symmetrical and airy: masthead centred at top, navigation words flanking it at the 130 pixel offsets, vinyl disc visible, button at 35 pixel type near the bottom. At widths up to 1080 pixels the vinyl disc disappears so the hero artwork keeps breathing room. At widths up to 1000 pixels the button container rises to about 30 percent from the bottom, because the illustrated street occupies more of the frame. At widths up to 700 pixels the button label drops to 20 pixels and the navigation words shrink to about 19 pixels with tighter pill padding. On a 390 by 844 phone the page still fits one screen with no horizontal overflow and no vertical scroll: masthead centred and smaller, navigation words in a spaced row beneath or beside it, hero placeholder centred, button full of confidence but not full width, language selector and fullscreen icon stacked in the bottom left, legal link bottom right. Touch targets stay at least 40 pixels tall. The canvas resizes to the device pixel ratio capped at 2, and parallax follows device tilt only if permission is granted, otherwise it rests.

## What does not exist

There is no scrolling homepage, no hero headline paragraph, no feature list, no pricing, no testimonial, no newsletter form, no social icon row, no search box, no cart, and no account menu. There is no video element and no autoplaying sound. There is no light mode toggle; night is the only mood. There is no visible scrollbar, no back-to-top control, and no cookie wall blocking the stage, at most a small dismissible notice in a corner. Chapter content itself is out of scope for the homepage build beyond a placeholder panel. If a builder feels tempted to add a section below the fold, that temptation is the signal to stop: the emptiness around the stage is the design.

## Build

Build a single page with semantic landmarks: a header containing the masthead and navigation, a primary region containing the canvas stage and the call to action, and a footer region for the legal link and corner controls. Draw the wordmark and all character artwork as original vector shapes or labelled placeholder boxes. Implement the scene with a WebGL library such as Three.js if available, otherwise layered canvas planes with the same back-to-front order; texture planes may use flat colour and simple gradients. Drive the intro with one timeline: scene fade, header colour change at 600 ms delay over 400 ms, vinyl pop, button spring, corner controls sliding up. Keep pointer parallax in a single animation frame loop with lerped values, and pause that loop when the tab is hidden. Provide the two language packs as a small dictionary object. Ensure the button, navigation words, language labels, fullscreen toggle, and legal link are all real focusable elements with visible focus states and descriptive labels for assistive technology. The canvas carries an accessible description summarising the scene, and the hidden heading text names the fictional comic for screen readers even though the visible masthead is artwork.

## Verify

Check the build at 1920 by 1000 and at 390 by 844. Confirm the page does not scroll, the masthead is centred with one navigation word on each side, the button sits near the bottom centre, and corner controls do not collide. Confirm the header colour transitions from ink to cream with the recorded timing, the fullscreen button slides up over 400 ms, navigation pills fade and scale over 150 ms on hover, and the vinyl disc is absent at 1080 pixels wide and below. Confirm keyboard tab order reaches navigation, button, language, fullscreen, and legal link in a sensible sequence with visible focus. Enable reduced motion and confirm the stage is fully legible and static, with the button present at full size and no rotation, drift, or wobble. Switch language and confirm every interface word changes and nothing remains half translated. Finally, search the finished page text for any real brand name, real creator name, currency symbol, or external address; there must be none.
