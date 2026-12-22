---
title: Pellwick Studio — Storefronts With a Pulse
sourceUrl: https://www.dashcreative.co/
siteType: Agency & Studio
author: agot
tags: commerce agency, glass cards, webgl hero, case chain, dark portfolio
---
# Pellwick Studio — Storefronts With a Pulse

## Role
You are a senior front-end engineer and motion designer building a single-screen agency homepage. You care about exact timing values, exact colours, and honest fallbacks. You build with semantic HTML, modern CSS, and a small amount of JavaScript. You do not invent extra pages, extra sections, or extra copy beyond this specification.

## Goal
Build a dark, full-viewport homepage for Pellwick Studio, a fictional commerce design studio. The page is one fixed stage, not a long scrolling document: a looping hero film fills the background, a short headline and one supporting sentence sit on the left, a fixed top bar carries the wordmark and four navigation links, and a vertical chain of seven glass case cards is anchored to the lower right. Each card links to a fictional case page. The whole composition must feel like a poster that happens to be interactive: black ground, white type, frosted translucent cards, and motion that is slow, weighted, and precise.

## Rules
- Use only the fictional brand, fictional case names, and fictional copy given here. Never use a real studio name, a real client name, a real city, a real platform name, or a real person.
- Every image and film is a labelled placeholder. Write the placeholder label into the markup as visible text or an accessible name, for example "Placeholder film: studio showreel, abstract product light". Do not hotlink stock media and do not reproduce any real photograph.
- No currency symbols and no currency codes anywhere. If a value ever needs an amount, write the amount in words.
- Contact details, if shown, use the reserved example domain and never end a sentence, for example hello@pellwick.example inside a link whose sentence continues after it.
- Motion values are given in milliseconds with named easings. Implement them as written; do not round them into generic fades.
- Honesty note for the builder: this specification was assembled from rendered-motion capture plus source inspection, with no live interactive browsing session. States that could not be triggered during capture are labelled "untriggered" in the motion table. Build those states from the measured values given, and keep the label in your own notes rather than guessing silently.
- Respect reduced-motion preferences everywhere, as specified per row in the motion table.
- The page must remain fully readable with JavaScript disabled: headline, sentence, navigation, and all seven case names and summaries visible without any script.

# Replica Specification

## §1 Palette and type
Palette, exact values:
- Page ground and film surround: #000000.
- Primary text: #ffffff.
- Glass card fill: #ffffff14, meaning white at roughly eight percent opacity, always paired with a backdrop blur of 15px.
- Dark glass variant, for any deeper panel: #171717.
- Warm dark grey, for hairlines on dark: #292825.
- Mid grey, for secondary borders: #2a2a2a.
- Soft off-white, for quiet surfaces if needed: #f0eee6.
- Accent orange, used sparingly for focus rings and small marks only: #d14424.
- Deep accent orange, hover state of the accent: #9c331b.
- Secondary yellow, reserved, not used on this page except possibly in placeholder artwork: #f8d47a.
- Secondary blue, reserved, not used on this page except possibly in placeholder artwork: #0073e6.
- Text selection: background #ffffff, foreground #000000, exactly inverted.

Type:
- Primary family: a light grotesque sans, weight 300 for body and headline, with Arial and generic sans-serif fallbacks. Use a free grotesque with a true light weight; do not fake the light weight with opacity.
- Secondary family: a light italic serif-leaning display face, used only for emphasised words inside headings. Emphasis inside the headline switches family, never slant. Keep the emphasised word upright in the secondary face.
- Button and navigation family: a semi-bold grotesque, weight 600, size 0.88rem, line height 1.3, letter spacing 0.
- Headline size: fluid between 2.5rem and 3.75rem, line height 1.1, weight 300, letter spacing -0.05em, bottom margin 0.2em. At a 390px wide phone viewport the rendered headline measured 40px.
- Supporting paragraph: 1rem, line height 1.33, weight 300, letter spacing -0.05em.
- Small paragraph, used inside case cards: 0.88rem, line height 1.2, weight 300, letter spacing -0.05em.
- Eyebrow text, if used: fluid between 0.7rem and 0.8rem, weight 500, line height 1.2, letter spacing 0.1em, uppercase.
- Layout constants: twelve-column grid thinking, main gutter gap 14px, medium gap 16px, small gap 4px, container side gutter 8px, button radius 0.5rem, card radius 0.5rem, case-card radius 0.8rem, thumbnail radius 0.5rem.
- Antialiased text rendering on all platforms. Split-word spans use 0.12em block padding with -0.12em block margin so descenders are never clipped during transforms.

## §2 Fixed top bar
The top bar is fixed to the top of the viewport, full width, z-index 997, with mix-blend-mode: difference so the white type inverts over bright film frames. Inside, a row with space-between alignment and padding 0.9rem vertical, 1rem horizontal. Left: the Pellwick wordmark as a text or inline vector placeholder, 53px wide, minimum 55px when it is the current page link, linking home. Right: the navigation, minimum width 340px on desktop, holding four links in order: Work, About, Services, Contact. Each link is a block 1rem tall with overflow hidden and a right margin of 2.5rem except where the row ends. Each link label is split into per-character spans for the roll-over hover described in the motion table; the accessible name of the link remains the plain word. The top bar hides on downward scroll and returns on upward scroll, as specified in the motion table. At widths of 767px and below the hide behaviour is disabled and the bar stays visible; the navigation becomes 90 percent wide, maximum 420px, centred, with space-between distribution.

## §3 Hero film stage
The hero occupies the full viewport height, minimum 100vh, position relative, overflow clipped. Behind everything sits a black film layer, absolute inset 0, flex column, centred content. The film itself is a square canvas stage: width 80 percent, maximum 920px, aspect ratio 1 to 1, maximum height 920px, centred. On viewports up to 991px wide it becomes width 100 percent, maximum 560px by 560px. The canvas renders a looping muted placeholder film through a sine-displacement shader: the image ripples around the pointer. Shader constants, exactly: radius 0.41, amplitude 0.082, frequency 13, speed 0.98, momentum 0.11, edge softness 0.185, carry 6, stagger 12, centre power 2, vertical damping power 2.2, direction deadzone 0.0012, direction smoothing 0.12, motion gain 220, fade-in factor 0.3, fade-out factor 0.18, speed decay 0.86. The displacement is a sine wave along the smoothed pointer direction, masked by a soft circular falloff around the smoothed pointer position, damped toward the vertical edges of the mask. When the pointer is still, motion strength decays to zero and the film plays undistorted. A still poster placeholder sits under the canvas and crossfades out over 250ms ease when the film is ready; the film fades in over 350ms ease. If WebGL is unavailable, show the plain looping film placeholder with no displacement and no error message. The film is muted, plays inline, loops, and carries the label "Placeholder film: abstract light moving over product shapes".

## §4 Hero copy block
Above the film, z-index 50, a content wrap: width 80 percent, maximum 1420px, full height, centred horizontally, flex column, justify centre, align start. Inside it, the copy column is maximum 32.7rem wide. The headline reads "Storefronts with a pulse" with the word "pulse" set in the secondary italic-leaning face. Under it, one supporting sentence at paragraph size, maximum 28 characters per line measure where the layout allows: "We partner with singular brands to design shops that attract, resonate, and convert." The headline words and the sentence lines are split for a masked rise on load; before the script runs they are hidden only when scripting is available, and they must never stay hidden if the script fails. At widths up to 1060px the wrap becomes full width, height auto, justify start, align centre, padding top 220px, padding left and right 8px. At small widths the copy column narrows to maximum 22rem.

## §5 Case chain
Anchored to the lower right of the stage, z-index 800: a column, justify end, align stretch, width 100 percent, maximum 420px, height calc(100 percent minus 50px), padding 4px, position absolute, right 0, bottom 0. Inside, a list column, justify end, holding seven case cards. On desktop widths of 992px and above the chain scrolls internally with the scrollbar hidden; below that it flows with the page. Each card: height 104px, margin bottom 2px, radius 0.8rem, overflow hidden, position relative, flex column justify end. The card surface is the glass fill #ffffff14 with backdrop blur 15px. Inside each card, a row, align centre, full height: an 85px by 85px thumbnail block, minimum 85px square, radius 0.5rem, overflow hidden, holding a still placeholder image with a muted looping placeholder film layered above it at opacity 0; then the text column with the case name in semi-bold at small size and a one-line summary in small paragraph, maximum 30 characters measure. At the card top right, an 18px wide icon track, margin top 5px, right offset 10px, holding two 12px by 12px arrow placeholders with 2.5px side margins, arranged for a slide swap on hover. The seven fictional cases, in order:
1. Ember Cup — "Redesign and rebuild for a modern coffee collective."
2. Flaxmere — "Bespoke redesign for a heritage linen maker."
3. Soma Field — "Identity and store creation for a next-generation wellness label."
4. Thistledown House — "Redesign and rebuild for a luxury wellbeing retreat."
5. Low Tide Brewing — "Award-style relaunch for an alcohol-free drinks brand."
6. Stillwater Skin — "Brand-centred redesign for an independent body-care label."
7. Bareform — "Design elevation and platform upgrade for an underwear label."
Each card is one link covering the whole card. Thumbnail films start only when the card is near the viewport, with a 200px root margin, and on desktop they play on pointer enter and pause and rewind on pointer leave; on touch widths they play when visible. The still placeholder fades to opacity 0 over 350ms ease as the film fades to opacity 1 over the same 350ms ease.

## §6 Scroll behaviour of the stage
The document itself is short: on a 390px by 844px phone the rendered page height measured about 1248px, with no horizontal overflow. Smooth scrolling is applied on non-touch, non-Safari desktop browsers with a lerp of 0.1, smooth wheel on, smooth touch off, and it is disabled at widths of 768px and below. The case chain has its own internal scroll on desktop. As cards pass the top and bottom edges of the viewport on widths up to 1160px, each card inner is faded and scaled by proximity: within a 30px zone beyond a 20px inset from each edge, opacity goes from 1 down to 0.15 and scale from 1 down to 0.96, transform origin centre, updated on scroll through a single animation frame throttle. A card counts as fully visible when its proximity factor exceeds 0.98. There is no footer section on this page; the stage, the top bar, and the chain are the entire page.

## §7 Small print and hidden machinery
A live local-time readout may exist in the markup for other pages of the fictional site, formatted as hour, colon, two-digit minute, lowercase am or pm, updated each second and resynchronised every five minutes; on this homepage it is not required to be visible. A count-up digit component exists in the design system: inline-flex baseline, digit columns overflow hidden, a vertical digit stack, and the digit one clipped to a 30px column; it is not used on this homepage. Keep both out of the visible page. Focus-visible state for cards: outline 2px solid #d14424, offset 2px. Links have no underline; navigation underline effects do not exist here because the character roll is the hover language.

## §8A Motion Table
Source labels: CDP means measured in rendered-motion capture, CSS means measured in the stylesheet, JS means measured in script literals. Trust order is CDP first, then CSS, then JS. Every row names trigger, element and property, from-to values, duration, delay, stagger, easing, scroll behaviour, library plus a free alternative, and the reduced-motion fallback.

| # | Trigger | Element / property | From → To | Duration / delay / stagger (ms) | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Pointer enter on a navigation link | Each character span, transform translateY | 0 percent → -100 percent, duplicate character waiting at top 100 percent | 550 / delay 25 per character index / stagger 25 | cubic-bezier(0.76, 0, 0.24, 1) | None; fixed bar | Plain CSS transition; no library needed | No roll; instant swap or plain underline | CDP |
| 2 | Pointer leave on a navigation link | Each character span, transform translateY | -100 percent → 0 percent | 550 / delay 25 per character index / stagger 25 | cubic-bezier(0.76, 0, 0.24, 1) | None | Plain CSS transition | Instant return | CDP |
| 3 | Page load, script ready | Headline split words and sentence split lines, transform and opacity, masked | Hidden, translated down → visible at rest. Exact travel was not captured because the entrance runs on an animation frame loop rather than a browser animation; build a masked rise of 110 percent to 0 | Not captured; use 900 as a labelled build value / stagger 60 per word | Use cubic-bezier(0.19, 1, 0.22, 1) as a labelled build value | None; runs once on load | GSAP with SplitText; free alternative is hand-split spans plus CSS transitions | Words visible immediately, no travel | JS, untriggered values labelled |
| 4 | Page load | Case chain list items, visibility and rise | Hidden → visible in place, only when reduced motion is not preferred | Not captured; use 800 as a labelled build value / stagger 70 per card | Use cubic-bezier(0.22, 1, 0.36, 1) as a labelled build value | Chain internal scroll unaffected | GSAP; free alternative is an IntersectionObserver adding a class with CSS transitions | Cards visible immediately | CSS gate, values untriggered |
| 5 | Scroll down past a 6px threshold, desktop only | Fixed top bar, transform translateY percent | 0 → -100 | 350 / delay 0 / no stagger | power3.out, equivalent cubic-bezier(0.215, 0.61, 0.355, 1) as an approximation | Direction-aware: down hides, up shows, always shown within 2px of the top, disabled at 767px and below | GSAP quickTo; free alternative is a scroll listener toggling a class with a 350ms CSS transition | Bar stays visible at all times | JS |
| 6 | Scroll, a floating tag block leaving the top | Tag block, transform translateY percent and opacity, scrubbed | 0 percent and opacity 1 → -100 percent and opacity 0 between scroll offsets top plus 20px and top plus 160px | Scrub 500 smoothing, scroll-linked, no fixed duration | Linear, easing none | Scroll-scrubbed | GSAP ScrollTrigger; free alternative is a scroll listener computing progress | Block simply scrolls away, no fade | JS |
| 7 | Pointer move over the hero stage | Film canvas shader displacement strength and direction | Strength 0 at rest → up to 1 with fast pointer movement, sine ripple radius 0.41, amplitude 0.082 | Continuous; fade-in factor 0.3 per frame step, fade-out 0.18, speed decay 0.86 per frame | Smoothed, momentum 0.11, direction smoothing 0.12 | None; pointer only | WebGL fragment shader; free alternative is a static film with a CSS transform parallax | No displacement; film plays plain or shows poster | JS |
| 8 | Film ready to play | Hero film opacity, poster opacity | Film 0 → 1; poster 1 → 0 | 350 / 0 / none; poster 250 | ease | None | Plain CSS transition | Poster stays, or instant swap | JS |
| 9 | Pointer enter on a case card, desktop | Thumbnail film opacity and still opacity | Film 0 → 1; still 1 → 0 | 350 / 0 / none | ease | None | Plain CSS transition plus play and pause calls | Still image only, no film | JS |
| 10 | Pointer leave on a case card, desktop | Thumbnail film | Playing → paused and rewound to time 0; opacity handled on next enter | 0, immediate | None | None | Plain script | Not applicable | JS |
| 11 | Card approaches viewport within 200px | Thumbnail film loading | Not loaded → loading and, on touch widths, playing | Load timeout 2500 on desktop browsers, 4000 to 5000 on mobile Safari-class browsers, then fallback to still | None | Intersection-driven, root margin 200px | IntersectionObserver; no library needed | Still image only | JS |
| 12 | Scroll on widths up to 1160px | Case card inner, opacity and scale | Opacity 0.15 and scale 0.96 at the edge zone → opacity 1 and scale 1 when fully inside; 20px inset, 30px zone | Continuous, scroll-linked, one animation frame throttle | Linear mapping of proximity | Scroll-linked, both page scroll and chain scroll | GSAP set; free alternative is direct style writes in a scroll listener | No fade or scale; cards at full opacity | JS |
| 13 | Hover on generic buttons and inputs in the design system | Background colour, border colour, colour, transform, shadow | Rest → hover values | 300 / 0 / none | cubic-bezier(0.165, 0.84, 0.44, 1) | None | Plain CSS transition | Instant change | CSS |
| 14 | Loading spinner in the design system, not visible on this page | Rotation | 0deg → 360deg, infinite | 800 per revolution, linear, infinite | linear | None | Plain CSS keyframes | No spin; static mark | CSS |
| 15 | Whole page, desktop non-touch | Smooth scrolling | Native wheel steps → lerped scroll, lerp 0.1 | Continuous | Exponential smoothing | Smooth wheel on, smooth touch off, disabled at 768px and below and on Safari-class browsers | Lenis; free alternative is native scrolling | Native scrolling only | JS |

## Responsive
- 1375px and below: any floating top tag block is display none.
- 1160px and below: the case-card proximity fade and scale of row 12 becomes active.
- 1060px and below: hero copy wrap full width, padding top 220px, side padding 8px, align centre; case chain justify start, align stretch, maximum width 525px, height auto, minimum height 90 percent, margin top 80px, position static, so the chain flows under the copy instead of overlaying the stage.
- 992px and above: case chain internal scroll with hidden scrollbar. 991px and below: chain overflow visible, normal page scroll, scrollbar restored; hero film stage maximum 560px square; hero film layer fixed, height 100vh, maximum height 1000px, padding top 4rem, justify start.
- 767px and below: top bar padding 1rem vertical; navigation 90 percent wide, maximum 420px, centred; hero copy maximum 22rem; navigation label margins removed; top-bar auto-hide disabled.
- 479px and below: smallest type steps apply; headline renders at 40px on a 390px phone; page height about 1248px at 390 by 844; no horizontal overflow at any width.
- Touch devices: thumbnail films play when visible rather than on hover; smooth scrolling off; the character roll still works on tap focus but must not block the link.

## What does not exist
- No footer, no newsletter form, no pricing, no testimonials, no logo wall, no services grid, no about section, and no contact form on this homepage. It is a single stage.
- No hamburger menu; the four navigation links are always visible.
- No cookie banner, no modal, no lightbox, no cursor follower, no preloader percentage.
- No underline hover on navigation; the character roll replaces it.
- No real photography, no real client work, no real names, and no platform logos anywhere.
- No currency amounts, no statistics, and no awards claims in the visible copy.

## Build
Build one self-contained page. Structure: fixed header with wordmark and navigation; main stage section containing the film layer with canvas and poster placeholder, the copy wrap with headline and sentence, and the case chain aside with an ordered list of seven linked cards. Split navigation labels and headline words with script, preserving accessible names. Implement the shader exactly with the constants in section 3, guarding WebGL failure with the plain film fallback. Lazy-load thumbnail films with an IntersectionObserver at 200px root margin, play on pointer enter on hover-capable devices, pause and rewind on leave, and fall back to the still on any load failure after the timeouts in row 11. Implement top-bar hide and show with the 6px direction threshold, 2px top guard, and 767px disable. Implement the proximity fade and scale at widths up to 1160px with the 20px inset and 30px zone. Use GSAP plus ScrollTrigger for rows 3 to 6 and 12, or the free alternatives named per row; either is acceptable if timings match. Keep every placeholder labelled. Keep the page readable with scripting disabled.

## Verify
- At 1920 by 1000: headline left, chain lower right, seven cards each 104px tall, thumbnails 85px square, glass blur visible over the film.
- Hover each navigation link: characters roll up one by one, 550ms each, 25ms stagger, cubic-bezier(0.76, 0, 0.24, 1), and roll back on leave.
- Move the pointer quickly across the film: a sine ripple follows with soft edges and decays to stillness; stop moving and the film is undistorted.
- Scroll down on desktop: the top bar slides away over 350ms; scroll up and it returns; at the very top it is always present.
- Hover a case card: the thumbnail film fades in over 350ms and plays; leave and it pauses and rewinds.
- Resize to 390 by 844: headline 40px, no horizontal overflow, chain flows below the copy, navigation centred at 90 percent width, top bar never hides.
- Enable reduced motion: no character roll, no ripple, no proximity fade, all copy and cards visible immediately, stills instead of films.
- Disable JavaScript: headline, sentence, navigation, and all seven case names and summaries are readable; nothing is stuck hidden.
- Search the finished page for real names, real places, currency symbols, and unlabelled media; there must be none.
