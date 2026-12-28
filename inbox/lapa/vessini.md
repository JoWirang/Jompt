---
title: Rook Vale — Songs Before the Light Goes
sourceUrl: https://www.bessinski.com/
siteType: Music, Film & Entertainment
author: agot
tags: indie musician, condensed display type, song list, red accent, letter stagger
---

# Rook Vale — Songs Before the Light Goes

## Role

You are a senior front-end engineer and motion designer building a single-page artist website for a fictional independent musician. You work with semantic HTML, modern CSS custom properties, and vanilla JavaScript, with a scroll-triggered animation library permitted where this specification names one. You care about oversized condensed typography, per-letter entrance choreography, a working song list with play affordances, and placeholder artwork that never imitates a real album cover or a real person's likeness.

## Goal

Build a one-page site for Rook Vale, a fictional indie-pop and alternative-rock musician who plays melodic guitar and sings with a raw, close voice. The page must feel like a printed poster that learned to move: near-black ink on warm paper, a single signal-red accent, a giant condensed wordmark, a hero backdrop placeholder with a lens-like radial mask, a list of four songs each with a play control and a preview thumbnail, a short biography block, a forthcoming-release announcement, a contact section for the site's fictional creator, and a footer with a back-to-top control. All artwork and photography are labelled placeholder boxes. Every word of copy is fictional English written for this build.

## Rules

- Use only the fictional artist, songs, people, places, and contact details in this specification. Nothing may resemble a real musician, band, studio, city, or social handle.
- All media are labelled placeholder boxes: flat tinted rectangles with a thin inner border and a caption naming the intended subject, for example "Placeholder: portrait against a rehearsal-room wall, guitar in hand". Never hot-link images and never draw a face.
- The only email address is studio@rookvale.example and it must never end a sentence, so trailing punctuation can never be read as part of the address. There is no telephone number anywhere.
- No prices, ticket links, or merchandise. If value must be mentioned, write amounts in words only, never with a currency symbol or code.
- Motion values in section 8A are exact, including per-letter delays. Do not replace the letter choreography with a generic fade.
- Respect prefers-reduced-motion: letters appear in place, the menu opens instantly, previews do not scale, and no element drifts, pulses, or parallaxes.
- The page must remain readable and navigable with JavaScript disabled: songs listed, biography visible, contact address present as text.
- Do not add a cookie banner, newsletter pop-up, chat widget, or consent interface. None exists in this design.

# Replica Specification

## §1 Palette and type

Colour tokens, declared once as custom properties:

- --ink: #080808 — primary text and the deepest background.
- --paper: #f2f0eb — primary light background, warm off-white.
- --stone: #d7d5ce — secondary panels, thumbnail placeholder fill, hairlines on paper.
- --ash: #8f8d85 — muted captions, meta text, disabled states.
- --coal: #171714 — raised dark panels over ink.
- --red: #ff0000 — the single signal accent: hover states, the release square, footer background variant, play indicators. It is a pure, unsoftened red; do not mute it.
- --night-1: #111322, --night-2: #091322, --night-3: #060a12 — a family of blue-blacks used only inside the hero backdrop placeholder treatment and its radial lens mask, never for text.
- --black: #000000 — footer background in its dark variant.
- --white: #ffffff — text on red and on ink where paper would feel too warm.

The footer exists in two colourways driven by custom properties: a dark variant with black background and red foreground, and a red variant with red background and ink foreground. This build uses the red variant for the final footer band and the dark variant for the contact band above it, so the page ends with a hard red edge.

Type system, two families:

- Display condensed: a tall, tight grotesque in the condensed poster tradition, uppercase almost everywhere, letter-spacing slightly negative at large sizes. Fallback stack: Impact, "Arial Narrow Bold", sans-serif. One weight only; hierarchy comes from size.
- Body grotesque: a narrow humanist sans for paragraphs and meta lines. Fallback stack: "Arial Narrow", Arial, Helvetica, sans-serif. Weights 400 and 700.

Type scale observed across the stylesheet, to be applied as named steps: micro 8px and 10px for markers; caption 12px, 13px, 14px, 15px; body 16px, 17px, 18px; lead 20px, 21px, 22px, 23px, 24px; sub-display 28px, 30px, 32px, 40px; display 48px and 64px; hero wordmark fluid, reaching roughly 172px at a 390px-wide viewport because the wordmark is sized in viewport units and wraps as a poster block rather than shrinking politely. Line-height for display lines is 0.9 to 1.0; body line-height is 1.45. Song titles sit at 48px desktop, 32px mobile. Section eyebrows are 12px uppercase with 0.18em letter-spacing.

Layout constants: gutter 16px on small screens, 20px from 601px, and 4.16667 percent of viewport width on large screens. Breakpoints that matter: 374px, 600px (main mobile switch), 720px, 900px, 1100px, 1199px, 1280px, 1700px, 1800px, plus a max-height 800px adjustment for short viewports. Corner radius is 0 everywhere except circular play buttons and the release square, which is a sharp square. Borders are 1px solid ink on paper, 1px solid paper at 30 percent opacity on ink.

## §2 Skip link, menu trigger, and overlay menu

The first focusable element is a skip link, visually hidden until focused, reading "Skip to content", jumping to the main landmark. Fixed at top-right is the menu trigger: a text button with a rolling label, two stacked copies of "MENU" that swap to "CLOSE" when open, each copy translating vertically over 450ms with easing cubic-bezier(0.76, 0, 0.24, 1) and a visibility step delayed 450ms so the outgoing copy leaves cleanly. The trigger stays above the overlay at all times.

The overlay menu is a full-screen ink panel that unfolds rather than fades: it scales and clips open over 620ms with easing cubic-bezier(0.22, 0.61, 0.36, 1), with companion reveal and shade keyframes. Inside, content blocks rise in sequence: the first block animates 800ms with a 120ms delay, the second 800ms with a 220ms delay, a third 600ms with a 260ms delay, all both-fill, easing cubic-bezier(0.22, 0.61, 0.36, 1) for the first two and the default ease for the third. A shade layer fades in over 650ms ease-out with a 650ms delay. Menu contents: two large navigation links, "HOME" and "ABOUT", at 64px condensed; then the four song titles as smaller links each with a "Play" action; then a creator credit block described in section 7; then social links. Escape closes the menu, focus returns to the trigger, and focus is trapped while open. Body scroll locks while the overlay is open.

## §3 Hero

The hero occupies the first viewport. Its backdrop is a full-bleed placeholder in the blue-black family, labelled "Placeholder: wide shot of the artist letting go of a guitar cable under stage light", treated with a radial lens mask: an ellipse closest-side gradient, white at 55 percent, fading through 70 percent to transparent at 100 percent, so the centre reads sharp and the edges dissolve into ink. The backdrop fades in on load: opacity over 550ms, and the hero container reaches its ready state with a 450ms opacity transition. Four backdrop layers exist for cross-fading between song moods; in this build they are four tinted placeholders, only the first visible, cross-fading at 550ms when a song row is hovered or focused.

Over the backdrop, the wordmark "ROOK VALE" is set as two stacked condensed lines at fluid poster size, paper coloured, each letter its own span. Letters enter with the signature choreography: opacity 850ms, filter blur from 12px to 0 over 1100ms, transform translateY from 0.35em to 0 over 1100ms with easing cubic-bezier(0.22, 0.61, 0.36, 1), each letter delayed by a per-letter custom property so the word assembles left to right with a wave. A secondary title line under the wordmark reads "letting go, in four songs" in body grotesque at 20px, entering with opacity 800ms, filter 1000ms, transform 1000ms, each delayed calc(120ms + var(--letter-delay)).

Bottom-left of the hero: a listen label "Listen to the music" with two text links, "Video Channel" and "Photo Feed", fictional destinations. Bottom-right: the featured song block, a thumbnail placeholder with caption lines and a "new" marker, plus a circular play button. A frame-by-frame strip runs along the hero foot: a sequence of small placeholder frames that advance as the user scrolls, giving a flip-book impression; it is decorative, aria-hidden, and static under reduced motion.

## §4 Song list

Below the hero, on paper, the song section lists four fictional songs as full-width rows separated by 1px ink hairlines. Each row contains: an index numeral in ash at 14px; the song title in condensed uppercase at 48px; a preview thumbnail placeholder at the right, 160px wide, aspect-ratio 16 by 10, stone fill, labelled per song; and a play action, a circular outline button with a triangle glyph and the word "Play" beside it. The four songs, in order: "Letting Go", "Dreaming Costs", "The Sky Weeps Gold", and "Mirror to Mirror". One row carries a "new" tag in red.

Row entrance is letter-based like the hero: title letters animate with a 700ms keyframe, delay calc(120ms + var(--letter-delay)), both fill, easing cubic-bezier(0.22, 0.61, 0.36, 1); meta text follows with a 600ms keyframe at delay calc(260ms + var(--letter-delay)); a variant holds the title for an extra 80ms before release. Hovering or focusing a row: the row pads inward, padding-left and padding-right transitioning over 450ms with easing cubic-bezier(0.22, 0.61, 0.36, 1); the title colour shifts toward red over 300ms; the preview thumbnail scales and unblurs, transform and filter over 300ms and 250ms; an arrow icon translates diagonally over 400ms. In rendered capture these hovers appeared as shortened transitions of roughly 46ms and 212ms because the pointer crossed rows quickly and the transitions were interrupted and reversed; the declared values above are the ones to implement. Pressing play toggles the row into a playing state: the triangle becomes two bars, the title turns red, and a thin progress hairline under the row fills over a fictional track length; no audio file is loaded, and pressing again pauses the hairline. Only one row can be in the playing state at a time.

## §5 Biography and release announcement

A two-column block on paper. Left column, stacked meta lines in condensed uppercase at 24px: "Based in" then "the northern coast" then "available everywhere" then "independent musician" then "guitarist for the fictional band Hollow Parade". Each meta line reveals with transform 650ms, opacity 500ms, filter 650ms, staggered by per-element delays; rendered capture showed these delays landing between 130ms and 660ms in roughly 35ms steps, which is the pattern to reproduce: base delay 130ms, step 35ms, applied in reading order.

Right column: one paragraph at 20px body size: "Rook Vale builds a world between indie pop and alternative rock, carried by melodic guitars and a voice with a raw, close sensitivity. A nostalgic-tinged sound, between softness and energy, telling the doubts and the surges of everyday life." Above it an eyebrow "About". Below the paragraph, the release announcement: a red square, 14px, beside the lines "New track" and "BEFORE THE END OF A WORLD" at 32px condensed, then a date line "/ 13.01.2028" in ash. The announcement block reveals with the same 650ms transform, 500ms opacity, 650ms filter pattern at the tail of the stagger sequence.

## §6 Thumbnails, carousel, and symbols

Between the biography and the contact band sits a thumbnail strip: four placeholder frames in a row, each with a marker line and a caption, representing the four song artworks. Arrow buttons at either end shift the strip by one frame; the shift transitions transform over 550ms with easing cubic-bezier(0.76, 0, 0.24, 1). A decorative symbol row, small geometric glyphs in ink and red, separates sections; symbols are aria-hidden and never carry meaning. The strip is scrollable by touch on mobile with snap points, and the arrows hide below 600px.

## §7 Contact and creator credit

The contact band is ink with paper text. A huge condensed heading, "Want a site this cool?" set across two lines at 64px rising fluidly, reveals with transform 1000ms easing cubic-bezier(0.22, 0.61, 0.36, 1). Beneath it, "Contact me." at 24px, then the email as a large link: the sentence reads "Write to studio@rookvale.example for commissions and collaborations, replies within a week" so the address is always followed by words, never by sentence-ending punctuation. The creator credit block reads "Created by the fictional Northlight Studio" with a small line "Based on the northern coast, available everywhere in the world" and "Guitarist for Hollow Parade" repeated as a credit. The credit fades in with opacity over roughly 105ms as rendered when it crossed the threshold late in capture; implement 300ms ease for a clean reveal and note the rendered value was an interrupted transition. Social links repeat here: "Listen to the music", "Video Channel", "Photo Feed".

## §8 Footer

The final band is red with ink text. Left: footer navigation, "HOME" and "ABOUT" at 24px condensed with rolling labels. Centre: the wordmark repeated at 48px. Right: a "Back to top" button with an upward arrow that smooth-scrolls to the hero over roughly 900ms with an ease-in-out curve, instant under reduced motion. Bottom row in 12px: "All songs fictional" left, the year and "Rook Vale" centre, "Site by Northlight Studio, fictional" right. Footer links shift padding and colour on hover: color 300ms and padding 450ms in one variant, padding 400ms and color 400ms in another; use the 400ms pairing in the footer and the 300/450 pairing in the menu.

## §8A Motion Table

Trust order used when compiling this table: rendered browser capture first, then measured stylesheet values, then script literals. Rendered and declared easing are both recorded where they differ. No consent, loader, spinner, skeleton, or player artefacts were present in the capture; the genuine rendered event count is 247, all content transitions, gathered with the standard variant: load, wait, stepped scroll to the foot, hover sweep across links and song rows, then a mobile pass at 390 by 844. A scroll-triggered animation library is present in the bundles alongside the stylesheet choreography; its script literals were sparse, with isolated duration values of 650, 420, 320, 1, and 0.2 in mixed units that could not be mapped to elements with confidence, so they are recorded here as unmapped and the stylesheet values govern.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---------|--------------------|---------|----------------------------|--------|------------------|------------------------------|-------------------------|--------|
| 1 | Page load | Hero backdrop layers, opacity | 0 to 1 | 550ms, no delay, two instances rendered | Rendered ease; declared default ease | None | CSS transition; free alternative identical | Backdrop shown immediately | Rendered capture, genuine |
| 2 | Page load | Hero ready state, opacity | 0 to 1 | 450ms | ease | None | CSS transition | Shown immediately | Rendered capture, genuine |
| 3 | Page load | Wordmark letters, opacity, filter blur, transform | Opacity 0, blur 12px, translateY 0.35em to rest | Opacity 850ms, filter 1100ms, transform 1100ms, per-letter delay via custom property | Transform cubic-bezier(0.22, 0.61, 0.36, 1); opacity and filter ease | None | CSS transitions with per-letter custom property; free alternative GSAP stagger | Letters in place, no blur | Rendered capture, genuine, 15 letters per property |
| 4 | Page load | Secondary title letters, opacity, filter, transform | Blurred and offset to rest | Opacity 800ms, filter 1000ms, transform 1000ms, delay calc(120ms + var(--letter-delay)) | cubic-bezier(0.22, 0.61, 0.36, 1) for transform | None | CSS transitions | Shown in place | Stylesheet measured |
| 5 | Section enters viewport | Biography meta lines and release block, transform, opacity, filter | Offset, transparent, blurred to rest | Transform 650ms, opacity 500ms, filter 650ms, delays 130ms to 660ms in roughly 35ms steps | Transform cubic-bezier(0.22, 0.61, 0.36, 1); opacity and filter ease | IntersectionObserver threshold, once | CSS transitions; free alternative GSAP ScrollTrigger | Shown in place | Rendered capture, genuine |
| 6 | Section enters viewport | Song row titles, letter keyframe | Offset and transparent to rest, both fill | 700ms, delay calc(120ms + var(--letter-delay)), 80ms hold variant | cubic-bezier(0.22, 0.61, 0.36, 1) | Once per row | CSS keyframes | Titles shown | Stylesheet measured |
| 7 | Section enters viewport | Song row meta, keyframe | Transparent to rest, both fill | 600ms, delay calc(260ms + var(--letter-delay)); variant 650ms delay 260ms | cubic-bezier(0.22, 0.61, 0.36, 1) | Once per row | CSS keyframes | Meta shown | Stylesheet measured |
| 8 | Row enters viewport | Song row container, transform, opacity, filter | Offset to rest | Transform 500ms, opacity 400ms, filter 500ms, delays 520ms to 660ms rendered | Transform cubic-bezier(0.22, 0.61, 0.36, 1); others ease | Once | CSS transitions | Shown in place | Rendered capture, genuine, 31 transform instances |
| 9 | Hover or focus on song row | Row padding-left and padding-right | Rest to inset by 16px each side | 450ms declared; rendered interrupted at roughly 46ms and 212ms | cubic-bezier(0.22, 0.61, 0.36, 1) | None | CSS transition | Colour change only, no padding shift | Rendered capture plus stylesheet |
| 10 | Hover or focus on song row | Title colour, preview transform, opacity, filter, arrow transform | Ink to red; preview scale 0.96 blur 4px to scale 1 blur 0; arrow diagonal shift | Colour 300ms; preview transform 300ms, filter 250ms; arrow 400ms declared, rendered interrupted near 46ms and 215ms | cubic-bezier(0.22, 0.61, 0.36, 1) for transforms, ease for colour and filter | None | CSS transitions | Colour change only | Rendered capture plus stylesheet |
| 11 | Menu opens | Overlay panel unfold keyframe | Clipped and scaled to full screen | 620ms | cubic-bezier(0.22, 0.61, 0.36, 1) | Scroll locked | CSS keyframes | Panel appears instantly | Stylesheet measured |
| 12 | Menu opens | Overlay content blocks, rise keyframe | Offset and transparent to rest, both fill | 800ms delay 120ms; 800ms delay 220ms; 600ms delay 260ms | cubic-bezier(0.22, 0.61, 0.36, 1), third block default ease | Scroll locked | CSS keyframes | Content shown | Stylesheet measured |
| 13 | Menu opens | Shade layer fade-in keyframe | Transparent to shaded, both fill | 650ms, delay 650ms | ease-out | Scroll locked | CSS keyframes | No shade animation | Stylesheet measured |
| 14 | Menu toggle | Rolling MENU and CLOSE labels, transform and visibility | Stacked copies swap vertically | Transform 450ms, visibility step at 450ms | cubic-bezier(0.76, 0, 0.24, 1) | None | CSS transition | Label swaps instantly | Stylesheet measured |
| 15 | Hover on navigation link | Rolling label and link transform | Copy swap; slight horizontal shift | 400ms transform variants; 550ms with cubic-bezier(0.76, 0, 0.24, 1) for large links; 1150ms cubic-bezier(0.65, 0, 0.35, 1) for the slowest underline variant | As listed per variant | None | CSS transitions | Colour change only | Stylesheet measured |
| 16 | Contact band enters | Contact heading, transform | Offset to rest | 1000ms, two instances rendered | cubic-bezier(0.22, 0.61, 0.36, 1) | Once | CSS transition | Shown in place | Rendered capture, genuine |
| 17 | Contact band enters | Creator credit, opacity | 0 to 1 | Rendered roughly 105ms interrupted; implement 300ms | ease | Once | CSS transition | Shown | Rendered capture, genuine |
| 18 | Carousel arrow | Thumbnail strip, transform translateX | One frame width per activation | 550ms | cubic-bezier(0.76, 0, 0.24, 1) | None, touch scroll on mobile | CSS transition; free alternative scroll-snap alone | Instant shift | Stylesheet measured |
| 19 | Song row hover | Hero backdrop cross-fade, opacity | Current layer to hovered song layer | 550ms; red-fade variant 650ms | ease; variant cubic-bezier(0.42, 0, 0.58, 1) | None | CSS transition | Instant swap or none | Stylesheet measured |
| 20 | Scroll through hero | Frame-by-frame strip, frame advance | Frame index proportional to scroll | Scroll-linked, no fixed duration | Linear against scroll | Continuous in hero | Scroll listener; free alternative GSAP ScrollTrigger scrub | Static first frame | Bundle component present |
| 21 | Back to top | Page scroll position | Footer to hero | Roughly 900ms | ease-in-out | Smooth scroll | Native smooth scrolling; free alternative identical | Instant jump | Behaviour specified |

Additional declared values worth preserving: a height transition of 650ms cubic-bezier(0.22, 0.61, 0.36, 1) for expanding panels; opacity 200ms for small fades; opacity 150ms with filter 150ms and transform 150ms for micro-interactions; transform 350ms and 450ms and 500ms and 550ms and 650ms variants of the signature curve cubic-bezier(0.22, 0.61, 0.36, 1), which is the house easing and should be the default for every transform not otherwise specified. Thirteen reduced-motion blocks exist in the stylesheet, an unusually thorough set; they remove transitions and animations across menu, letters, rows, and strip, and this build matches that coverage. Zero-duration rendered transitions, fifteen each for transform and filter, are the reduced-motion and initial-state resets firing during capture, not content motion, and are excluded from the genuine interpretation while remaining part of the raw count.

## Responsive

At 390 by 844 the page has no horizontal overflow; document scroll width equals viewport width, body scroll height measured roughly 4835px, and the first heading renders at roughly 172px because the wordmark is viewport-sized poster type. Below 600px: gutter 16px; song rows stack title above a full-width preview, play action stays right-aligned; biography columns stack meta first, paragraph second; thumbnail strip becomes touch-scrollable with snap and arrows hidden; menu links drop to 48px; contact heading drops to 40px; footer columns stack with back-to-top last. At 374px and below, song titles drop to 28px and meta lines to 20px. From 601px the gutter is 20px; from 900px two-column biography applies; from 1100px the song preview widens; from 1700px and 1800px display sizes step up and the gutter becomes 4.16667 percent. Short viewports at max-height 800px compress hero vertical padding so the listen label and featured block never collide with the wordmark. Touch targets are at least 44px; hover effects have focus equivalents with a 2px red focus ring offset by 3px on paper and a paper ring on ink and red.

## What does not exist

No streaming embeds, no real audio, no ticket sales, no tour dates list, no merchandise shop, no newsletter form, no account system, no comments, no lyrics pages, no discography archive beyond the four songs, no press kit download, no language switcher, no dark-mode toggle, no cookie or consent banner, no pop-up, no map, no telephone number, and no real photography or album artwork. Social destinations are fictional text links. The about destination is a section of this page, not a separate route. Nothing collects or transmits personal data; the play state is a visual fiction with a progress hairline and no sound.

## Build

Build as a single page with semantic landmarks: skip link, header with menu trigger, overlay navigation as a dialog, main with hero, song list, biography, thumbnail strip, and contact sections, then the footer. Split display words into per-letter spans in markup or with a tiny script that preserves accessible names via aria-label on the parent and aria-hidden on the spans. Declare palette, type steps, gutter, and the house easing as custom properties. Drive entrances with one IntersectionObserver adding a revealed class; per-letter and per-line delays come from inline custom properties so the stagger pattern in rows 3, 5, and 8 is data, not code. The menu is a dialog element or an equivalent focus-trapped overlay. Placeholder boxes are figure elements with figcaption captions and role img. Keep JavaScript dependency-free if possible; a scroll-trigger library is acceptable only where rows name it, and rendered timings must still match the table.

## Verify

Check each item before considering the build done. One: hero backdrop fades at 550ms and wordmark letters assemble with 850ms opacity, 1100ms blur, and 1100ms transform on the signature curve. Two: menu unfolds over 620ms, content blocks rise at 120ms, 220ms, and 260ms delays, shade lands at 650ms delay, Escape closes and returns focus. Three: four song rows enter with letter titles at 700ms and meta at 600ms, hover insets padding over 450ms and reddens the title over 300ms. Four: biography meta lines reveal across the 130ms to 660ms stagger in roughly 35ms steps. Five: contact heading rises over 1000ms. Six: thumbnail strip shifts one frame over 550ms with the in-out curve and scroll-snaps on mobile. Seven: at 390 by 844 there is no horizontal overflow, the wordmark renders near 172px, and touch targets reach 44px. Eight: every media area is a labelled placeholder, the only email is the fictional example address and never ends a sentence, no telephone number or currency symbol appears, all copy is fictional English, and reduced-motion mode presents the complete page statically with no blur, drift, or stagger.
