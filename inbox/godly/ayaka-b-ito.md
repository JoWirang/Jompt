---
title: Mira Solenne — Type, Books & Graphic Design
sourceUrl: https://ayakaito.com/
siteType: Portfolio
author: tole
tags: portfolio, type-design, books, fullscreen-slider, blur-reveal
---

# Mira Solenne — Type, Books & Graphic Design

## Role

You are a front-end developer building a single-page portfolio homepage for a fictional type, book, and graphic designer called Mira Solenne. The page is a black stage, not a conventional scrolling marketing page. A fixed fullscreen slideshow of forty-nine project visuals crossfades rapidly behind everything else. Over it, pinned to the top of the viewport, sits one quiet row of tiny white type: the designer's name, her disciplines in parentheses, her two fictional home cities, and her email address. Pinned to the bottom of the viewport is a single justified paragraph of equally tiny white type listing fictional selected clients, fictional studios she has worked in, and fictional education, each group introduced by a parenthesised label. Only after scrolling past the stage does the visitor reach a small centred closing block: a follow line, a get-in-touch line, a lone full stop, a lone em dash, and a waitlist signup for first access to typefaces and project updates. Every photograph, book cover, specimen, poster, and identity visual in the slideshow is a labelled placeholder box; you do not fetch, hotlink, or embed real media of any kind, and every person, client, studio, school, city, project, and credit is invented.

## Goal

Recreate the feeling of a designer's proof sheet projected in a dark room. The chrome is almost nothing: pure black ground, pure white type at about eleven pixels, square corners everywhere except one pill-shaped signup button, and no navigation menu, no headline, no logo mark, and no call to action above the fold. All scale, colour, and energy come from the slideshow visuals themselves, which advance on a fast twelve-hundred-millisecond autoplay cadence and rest in a soft twenty-five-pixel blur that sharpens only while the pointer hovers over the gallery. The tiny fixed text behaves like captions printed on the frame of the projection: it never moves, never grows, and stays readable over any slide because the ground behind the frame is black and the type is white. Success means the page feels severe, confident, and slightly withholding — the work is present but blurred until you lean in — with motion that is either very fast (the crossfading slides), very slow (the nine-hundred to twelve-hundred-millisecond blur focus pull), or nearly invisible (an eight-hundred-millisecond linear fade for the bottom credits, and a three-hundred-millisecond squiggle that crawls under hovered links).

## Rules

- Fictional content only. The designer is "Mira Solenne", based in the fictional cities of "VELMARA & OSTEN". Invent every client, studio, school, project, typeface name, and credit. Do not use any real designer, real client, real studio, real school, real publication, or real project name anywhere in the interface, code comments, or placeholder labels.
- All media are labelled placeholder boxes, for example `[IMAGE PLACEHOLDER — fictional book cover with oversized serif letterforms on a pale ground]`, `[IMAGE PLACEHOLDER — fictional type specimen poster, black letters on white]`, `[IMAGE PLACEHOLDER — fictional magazine spread with a floral photograph]`. Placeholder boxes may carry flat colour fields so layout and blur can be judged, but they must remain clearly labelled placeholders, and the label must stay legible when the slide is sharp.
- Any email or link shown must be fictional and use a `.example` address, for example `email@mirasolenne.example` and `https://mirasolenne.example/social`. Never show a real-looking phone number; if a contact line needs one, write `+00 000 000 0000`.
- No cookie banner, consent dialog, privacy notice, chat widget, or tracking prompt of any kind, even as a visual imitation.
- No proprietary font names. Describe and implement type by character only (see §1) using an openly licensed serif-leaning face or a system equivalent.
- Colour is restricted to the measured palette in §1: black, white, one pale yellow accent, and one pale pink selection colour. Saturated colour may exist only inside labelled placeholder artwork, never in chrome, text, or controls.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate; never present an estimate as measured.
- The fixed top row and fixed bottom credits must remain pinned and readable at every viewport size, including a 390px-wide phone. Hover-only effects need tap, focus, and no-hover equivalents; on devices without hover the slides are shown sharp rather than permanently blurred.
- Respect `prefers-reduced-motion`: the blur transition is removed, the squiggle stops crawling, and autoplay must be pausable; content must never depend on animation to become visible.

# Replica Specification

## §1 Palette and type

Measured palette — four colours; everything else is opacity or placeholder artwork:

| Role | Hex | Usage |
|---|---|---|
| Black | `#000000` | Page ground, stage ground, input and button ground, page-transition ground |
| White | `#ffffff` | All text, links, input text and placeholder, button text and border, hairline under the email field |
| Pale yellow | `#f9f9b1` | Squiggly link underline on hover, waitlist input border on focus, waitlist button text and border on hover |
| Pale pink | `#f5ddeb` | Text selection background only |

The screen is overwhelmingly black. The slideshow visuals are the only large areas of colour, and even they are dimmed and desaturated at rest by the blur treatment in §4. White type sits directly on the black frame and over the dimmed slides; there are no panels, cards, scrims, or shadows behind the fixed text. The pale yellow appears only as a one-pixel animated squiggle under a hovered link and as the focus and hover tint of the waitlist form — it is a whisper, not a brand colour. The pale pink never appears in layout at all; it is visible only while the visitor selects text. Translucent variants, where needed for disabled or secondary states, are white at reduced opacity over black; do not introduce greys as separate palette entries.

Type character, one voice only:

- A refined serif-leaning text face with bracketed serifs, a moderate x-height, and an old-style, bookish feel — the kind of face a type designer would set her own captions in. Use an openly licensed equivalent or a system serif. One regular weight carries almost everything; there is no bold display voice and no italic display voice on the homepage.
- Base size is tiny: about 11px (0.611rem on an 18px root) with about 15px line-height (0.833rem) for the fixed top row, the bottom credits, and the closing block. Nothing in the chrome is larger than about 14px.
- The waitlist email input is the single step up, about 14px (0.778rem); its button returns to about 11px with wide letter-spacing of about 2px (0.111rem) and uppercase text.
- The fixed top row uses wide letter-spacing of about 2px (0.111rem) and uppercase for the name, disciplines, cities, and email. The bottom credits paragraph is justified, tightly tracked, and mixes uppercase group labels and client names with sentence-case role descriptions, so the block reads as one dense justified slab rather than a list.
- Parentheses are a recurring typographic device: disciplines, group labels, and the waitlist heading are all wrapped in parentheses, for example "(TYPE DESIGN, BOOKS & GRAPHIC DESIGN)", "(SELECTED CLIENTS)", "(JOIN THE WAITLIST)".
- Ligatures and discretionary alternates may be enabled where the chosen face supports them; this is a type designer's page and the letterforms should feel considered even at eleven pixels. Do not fake it with letter-spacing tricks beyond the values above.

## §2 The black stage and fixed frame

The page ground is flat black from edge to edge, including header, main, and footer regions; there is no visible header bar, footer bar, border, or divider anywhere. The document scrolls, but the first screen is a stage: a fullscreen slideshow section (see §3) with a fixed identity row pinned to the top of the viewport and a fixed credits paragraph pinned to the bottom (see §5 and §6). The fixed frame sits above the slideshow; the slideshow sits above the black ground; the closing block in §7 lives below the stage in normal flow on the same black ground, so scrolling reveals it while the fixed frame remains pinned over it.

Layout measurements, desktop:

- Outer side padding for fixed text blocks is about 34px (1.889rem). The top row's text blocks carry about 42px (2.333rem) of top padding and about 23px (1.278rem) of bottom padding.
- The bottom credits block carries about 34px side padding and about 20px (1.111rem) bottom padding, sitting flush against the bottom of the viewport.
- The closing section below the stage carries generous bottom padding, about 140px (7.778rem) on desktop, so the waitlist form does not crowd the fixed bottom credits when scrolled into view.
- Corners are square everywhere except the waitlist button, which is a full pill. There are no drop shadows, no rounded cards, and no hairline dividers in the frame; the only hairline on the page is the one-pixel white underline of the email input.

The frame must never capture pointer events meant for the slideshow except on its actual links and form controls. Text in the frame is selectable, and selection shows the pale pink background from §1.

## §3 Fullscreen crossfade slideshow — forty-nine slides

The hero is a single fullscreen gallery of forty-nine slides. Each slide is one labelled placeholder visual filling the viewport: book covers, type specimens, magazine spreads, identity marks, posters, packaging, and editorial photography, all invented. Slides are mostly landscape in proportion — roughly 7:4 to 3:2 — and are cropped to cover the viewport, centred, with no letterboxing, no caption bar, no slide counter, no arrows, and no pagination dots. The gallery is the entire visual content of the first screen; there is no headline over it and no project title attached to any slide.

Behaviour:

- Autoplay advances the slideshow on a 1200ms cadence, looping infinitely through all forty-nine slides. The change is a crossfade: the incoming slide fades in over the outgoing slide rather than sliding sideways, so the stage feels like a rapid dissolve of proofs rather than a carousel.
- The underlying slide physics are soft: a low attraction value (0.01) and moderate friction (0.28) mean any drag or flick settles slowly and gently rather than snapping. Free scrolling is off; the gallery always settles on exactly one slide.
- There are no visible controls. Dragging or swiping may move between slides, and keyboard arrows should move between slides when the gallery has focus, but nothing on screen advertises this. Hovering does not pause the cadence; hovering sharpens the image instead (see §4).
- Slides lazy-load: only the first slide is present at first paint, the rest stream in behind the crossfade. A slide that has not loaded yet shows the black ground, never a spinner, skeleton, or broken-image icon.
- On small screens the stage height drops to about 30vh at the smallest breakpoint (see Responsive), so the slideshow becomes a wide cinematic band rather than a full screen, while the fixed frame remains pinned to the viewport edges.

Placeholder direction for the forty-nine slides: vary the flat colour fields widely — pale grounds with black letterforms, black grounds with white letterforms, one saturated floral field, one pale pink field, one deep green field — so the crossfade rhythm and the blur treatment can be judged. Each placeholder label names the fictional artefact, for example `[IMAGE PLACEHOLDER — fictional poetry book cover, thin serif title over a grey field]`. No slide may carry a real logo, real book title, or real person's name.

## §4 Blur reveal — the focus pull

At rest, every slide image is blurred: a 25px blur, saturation held at 1.0, brightness reduced to 0.9, and a fixed scale of 1.03 so the blur does not reveal transparent edges. The scale never animates; there is no zoom. The resting stage therefore reads as a soft, dim colour field behind the tiny white frame text — present, but withholding detail.

On hover over the gallery, the current slide sharpens: blur goes to zero, saturation rises to 1.2, and brightness returns to 1.0, over 900ms with an ease-out curve after a 100ms delay. The landing is gentle, like a camera focus pull settling. When the pointer leaves, the slide blurs back over 1200ms with an ease-in curve after a 200ms delay — a slower start and a slightly longer return, so the image melts away rather than snapping out of focus. The asymmetry is the signature interaction of the page and must be preserved exactly: sharpening is faster and ease-out; blurring back is slower and ease-in.

Edge cases:

- On devices with no hover capability, slides are shown sharp by default with saturation raised to 1.3 and no scale, so phone visitors are not locked out of the work.
- Under `prefers-reduced-motion`, the blur transition is removed entirely; the state change, if kept, is instant.
- The blur applies to the slide image only, never to the fixed frame text, the waitlist form, or placeholder labels outside the gallery.
- Because autoplay keeps advancing under the pointer, a sharpened slide may crossfade to the next slide while still sharp; the incoming slide inherits the sharp state while hover continues.

## §5 Fixed identity row

Pinned to the top of the viewport, above the slideshow, is a single row of four text blocks spread across the width, all in the tiny uppercase voice from §1, all white, all on transparent ground:

1. Left: the designer's name, "MIRA SOLENNE".
2. Centre-left: her disciplines in parentheses, "(TYPE DESIGN, BOOKS & GRAPHIC DESIGN)".
3. Centre-right: her fictional cities, "VELMARA & OSTEN".
4. Right: her fictional email, "EMAIL@MIRASOLENNE.EXAMPLE", as a mail link.

The row is one line on desktop. It is not a navigation menu: there are no links to work, about, or contact pages, no hamburger, and no logo. The email is the only actionable element in the row. On hover, the email link gains the animated pale-yellow squiggle underline described in §8; its colour does not change. The row's blocks carry the padding described in §2, so the text floats roughly 42px below the top edge and 34px from the sides, aligned like captions on a printed sheet.

On narrower screens the four blocks compress and eventually stack (see Responsive), but they remain pinned to the top and remain eleven-pixel uppercase type; the identity row never becomes a conventional header bar with a background fill.

## §6 Fixed bottom credits

Pinned to the bottom of the viewport is one justified paragraph of tiny white type, about 11px with about 16px line-height (0.889rem), tightly tracked, filling the width between the 34px side paddings. It is a single slab of text with three groups, each introduced by a parenthesised label, separated by commas and generous word spacing rather than line breaks or columns:

- "(SELECTED CLIENTS)" followed by about fifteen fictional client names in a comma-separated run, mixing uppercase and title case, for example publishing houses, fashion labels, a fragrance house, a hotel group, and a book club — all invented.
- "(STUDIOS)" followed by three fictional roles in sentence case with uppercase studio names, for example "Design Director at" a fictional studio, "ART DIRECTOR AT" a second, "SENIOR DESIGNER AT" a third.
- "(EDUCATION)" followed by three fictional credentials with years, for example a fictional type programme and graduation years in the past and near future.

The paragraph is justified so both edges align, producing the dense, even block of a colophon. It fades in once, from opacity 0 to 1 over 800ms with a linear curve, when it first enters view on load; it does not move, slide, or stagger. After that it is static: scrolling does not dismiss it, and it remains pinned over the closing block as well. It contains no links. On small screens the same slab wraps to more lines and its bottom padding grows so it clears the viewport edge; the type size does not increase.

## §7 Closing block — follow, contact, waitlist

Below the stage, in normal flow on the black ground, is a centred closing block in the same tiny white voice. From top to bottom:

1. A follow line: the words "Follow on" above or beside a social link labelled with the fictional platform name, pointing to a `.example` address. The link carries the squiggle underline on hover.
2. A get-in-touch line: "Get in touch" with the fictional email address repeated as a mail link, centred, uppercase, widely tracked.
3. A lone full stop on its own line, centred — a typographic full stop to the portfolio proper.
4. A lone em dash on its own line, centred, as a separator before the signup.
5. The waitlist block: the heading "(JOIN THE WAITLIST)" in uppercase, one sentence of invitation in sentence case — first access to typefaces and updates on the latest projects — and the signup form.

The form is a single centred row: an email input about 220px wide (12.222rem) with transparent black ground, white 14px text, a white placeholder reading "E-mail Address", no box border, and a one-pixel white bottom hairline; then, about 10px to its right, a pill button about 110px wide (6.111rem) with transparent ground, a one-pixel white border, full pill radius (about 142px), uppercase 11px text with about 2px letter-spacing reading "SIGN UP", and about 10px of vertical padding. On focus, the input's bottom hairline turns pale yellow. On hover, the button's text and border turn pale yellow. Neither change animates with a recorded duration; treat them as instant or near-instant (see §8A). Submitting with an empty or invalid address must not navigate away; show a quiet inline message in the same tiny voice. A successful submit replaces the form with a one-line thank-you in the same voice. No modal, no toast, no confetti.

The closing block's side padding matches the frame at about 34px on desktop and collapses to zero on small screens, where the block instead gains top padding of about 60px (3.333rem) so it clears the shrunken stage. The section's bottom padding is about 140px on desktop and about 260px (14.444rem) on the smallest screens, keeping the form clear of the fixed bottom credits.

## §8 Links, squiggle underline, and page behaviour

Links have no underline at rest and no colour change on hover. Instead, hovering any link paints an animated squiggly underline beneath it: a one-pixel pale-yellow wave, three pixels tall, repeating horizontally, positioned near the bottom of the text, whose wave pattern crawls sideways in a 300ms linear infinite loop, shifting by one full wave period (20px) per cycle so the motion is seamless. The squiggle appears and disappears instantly with hover; only the crawl animates. Keyboard focus must show an equivalent visible state — the same squiggle, plus a clear focus outline — since hover alone is not accessible.

There is no internal navigation on the homepage: the only links are the email address (twice), the social link, and the form. A small back-to-top control exists in the page furniture; if implemented, it is a quiet text or arrow affordance that smooth-scrolls to the top and never competes with the fixed frame. Page-to-page transitions, menu overlays, and language toggles do not exist on this homepage and must not be invented. The document title and metadata describe a type, books, and graphic designer based in two cities; the visible page, however, says almost nothing beyond the frame and the credits — that restraint is the design.

## §8A Motion Table

Evidence priority: rendered animation events first, then measured stylesheet values, then script literals and gallery configuration. Durations are milliseconds. "Not recorded" means the value was not observed; do not invent a measured claim for it. Loading, font-swap, and consent-machinery transitions observed during capture are artifacts and are excluded from the genuine motion counts and from this specification; no consent UI is replicated.

| # | Trigger | Element | Effect | Duration | Delay / stagger | Easing | Source |
|---|---|---|---|---|---|---|---|
| 1 | Autoplay timer | Slideshow | Advance to next slide, crossfade dissolve, infinite loop | 1200 cadence; fade length not recorded | 0 | not recorded | Gallery configuration literal |
| 2 | Drag / flick release | Slideshow | Settle onto one slide, attraction 0.01, friction 0.28 | not recorded | 0 | physics settle, not recorded | Gallery configuration literal |
| 3 | Hover enter | Current slide image | Blur 25px → 0, saturation 1.0 → 1.2, brightness 0.9 → 1.0, scale fixed 1.03 | 900 | 100 | ease-out | Rendered desktop + stylesheet measured |
| 4 | Hover leave | Current slide image | Blur 0 → 25px, saturation 1.2 → 1.0, brightness 1.0 → 0.9 | 1200 nominal; about 1031 when reversed mid-flight | 200 | ease-in | Rendered desktop + stylesheet measured |
| 5 | Load / first in view | Bottom credits paragraph | Opacity 0 → 1, no movement | 800 | 0 | linear | Script literal |
| 6 | Link hover | Squiggle underline | Wave pattern crawls one 20px period, repeating | 300 per cycle, infinite | 0 | linear | Stylesheet measured |
| 7 | Link hover enter / leave | Squiggle underline | Appears / disappears | instant, not recorded | 0 | none | Stylesheet measured |
| 8 | Waitlist input focus | Input bottom hairline | White → pale yellow | not recorded | 0 | not recorded | Stylesheet measured |
| 9 | Waitlist button hover | Button text and border | White → pale yellow | not recorded | 0 | not recorded | Stylesheet measured |
| 10 | No-hover device | Slide images | Shown sharp, saturation 1.3, no scale | instant | 0 | none | Stylesheet measured |
| 11 | Reduced motion | Slide images | Blur transition removed | instant | 0 | none | Stylesheet measured |
| 12 | Scroll | Fixed identity row and bottom credits | No movement; pinned to viewport edges | — | — | — | Observed structure |
| 13 | Back-to-top hover | Arrow icon | Transform and colour shift | 200 | 0 | ease-out | Rendered mobile |
| 14 | Back-to-top activation | Document | Scroll to top | not recorded | 0 | not recorded | Observed affordance only |

Notes: the motion vocabulary is deliberately narrow. One fast mechanical rhythm (the 1200ms crossfade cadence) runs constantly underneath; one slow optical gesture (the 900ms sharpen and 1200ms blur-back, with opposite easings and different delays) responds to the pointer; and everything else is either a single linear fade, a tiny crawling squiggle, or instant. There is no entrance choreography for the identity row, no scroll-triggered reveals in the closing block, no parallax, and no hover movement on text. Do not add any.

## Responsive

Measured breakpoints follow a five-step ladder: 1170px and wider, 992–1169.98px, 768–991.98px, 544–767.98px, and below 543.98px, plus hover-capability and reduced-motion queries. The design does not gain or lose elements across the ladder; it compresses.

- **768px and wider**: the stage is fullscreen (100vh), the identity row is one line of four blocks, the bottom credits slab sits with about 34px side padding and about 20px bottom padding, and the closing block keeps its 34px side padding. Type stays about 11px; it does not scale up with the viewport.
- **544–767.98px**: the stage remains fullscreen height, identity-row top padding drops to about 30px (1.667rem) and then about 2px (0.111rem) for the later blocks, side padding on the closing block collapses to zero, and the credits slab gains bottom padding of about 30px (1.667rem). The waitlist row stays on one line; the input keeps its width.
- **Below 543.98px**: the stage height drops to about 30vh, so the slideshow is a cinematic band at the top rather than a full screen, and it is pulled up by a negative top margin of about 40px (2.222rem). Identity blocks stack with about 40px top padding on the first and about 2px on the rest. The credits slab wraps to many lines with about 28px (1.556rem) top and bottom padding. The closing block gains about 60px top padding, the section bottom padding grows to about 260px, the email input narrows to about 180px (10rem), and the pill button keeps its size with a slightly larger radius. Type remains about 11px throughout — density does not relax on phones.
- **Tablet widths (768–991.98px)**: the waitlist input narrows to about 100px (5.556rem) and the button gains side padding; identity and credits padding step down as above. There is no separate tablet design.
- **No-hover devices**: slides render sharp at saturation 1.3 with no blur and no scale, at any width. Tap must not be required to see the work.
- **Reduced motion**: the blur transition is removed. Autoplay should pause or slow drastically under reduced motion in the rebuild, and the squiggle crawl must stop; the credits fade may become instant.
- Honest limits: the capture traversed the page at desktop and phone widths and scrolled the full document height, but intermediate widths, landscape phones, foldables, and very short desktop windows were not separately verified. The exact crossfade length inside the 1200ms cadence, the drag-settle duration, and the back-to-top scroll duration were not recorded. Behaviour when the tab is hidden (whether autoplay pauses) was not verified.

## What does not exist

- No cookie or consent banner, no privacy notice, no chat widget, no tracking prompt, no newsletter modal. The waitlist form is inline and quiet.
- No navigation menu, hamburger, logo, search field, language toggle, or footer sitemap. The identity row and credits slab are the whole frame.
- No headline, hero copy, eyebrow, call-to-action button, scroll indicator, or project titles over the slideshow.
- No slideshow arrows, pagination dots, slide counter, thumbnails, or captions.
- No coloured chrome: no accent colour in layout, no gradients, no shadows, no cards, no chips. The only pill shape on the page is the signup button.
- No about section, services list, project grid, case-study links, testimonial, or blog feed on the homepage. The forty-nine slides are unlabelled by project and lead nowhere.
- No real photography, real logos, real client or studio names, or real contact details — labelled placeholders and fictional copy only.
- No autoplay sound, no video with audio, no music.
- No dark mode toggle; black is the only theme.
- No hover movement on text, no magnetic buttons, no custom cursor, no parallax, and no scroll-triggered reveal animations beyond the single credits fade.

## Build

Single-page build with three layers: a fixed identity row (four text blocks, email as mail link), a fixed bottom credits paragraph (one justified slab, three parenthesised groups), and a scrolling document containing a fullscreen crossfade gallery of forty-nine labelled placeholder slides followed by a centred closing block (follow line, get-in-touch line, full stop, em dash, waitlist heading, invitation sentence, email form). The gallery and frame are independent: the frame never re-renders when slides change.

Implementation notes: drive the slideshow with a 1200ms interval advancing an index through forty-nine slides, crossfading opacity between the outgoing and incoming slide; keep the fade length an estimate marked as such in code, since only the cadence was measured. Support drag and swipe with a soft settle (attraction 0.01, friction 0.28 as starting physics values) and arrow keys when focused; pause nothing on hover. Implement the blur reveal as a filter transition on the slide image — resting `blur(25px) saturate(1) brightness(0.9)` at scale 1.03, hover `blur(0) saturate(1.2) brightness(1)`, sharpening 900ms ease-out after 100ms, blurring back 1200ms ease-in after 200ms — gated by hover capability, with sharp saturated slides on no-hover devices and no transition under reduced motion. Fade the credits slab from opacity 0 to 1 over 800ms linear on first view. Implement the squiggle as a repeating inline SVG wave background under hovered and focused links, crawling one 20px period per 300ms linear infinite loop, in pale yellow. Palette restricted to the four measured colours plus opacity. Type: one openly licensed serif-leaning face, about 11px chrome with about 15px line-height, uppercase widely tracked identity row, justified tightly tracked credits, 14px waitlist input, pill signup button. Breakpoints at 1170, 992, 768, and 544px with the stage dropping to 30vh below 544px. All copy fictional; all links and emails `.example`; all media labelled placeholders; the form validates inline without navigation.

## Verify

1. Load: black stage, first slide visible blurred and dimmed, identity row pinned at the top in eleven-pixel uppercase white type, credits slab pinned at the bottom fading in over 800ms linear; no menu, headline, or controls anywhere.
2. Slideshow: slides crossfade to the next every 1200ms, loop through forty-nine placeholders, never show arrows, dots, counters, captions, or spinners; drag or swipe settles softly onto one slide.
3. Blur reveal: hovering the gallery sharpens the current slide over 900ms ease-out after a 100ms delay; leaving blurs it back over 1200ms ease-in after a 200ms delay; scale never changes; on a no-hover device slides are sharp and saturated by default.
4. Frame: identity row and credits slab stay pinned and readable while scrolling to the closing block and back; selection background is pale pink; frame text never blurs.
5. Links: hovering the email or social link shows the pale-yellow squiggle crawling in a 300ms linear loop; keyboard focus shows the squiggle plus a visible outline; no link changes colour.
6. Closing block: follow line, get-in-touch line, lone full stop, lone em dash, "(JOIN THE WAITLIST)" heading, invitation sentence, and one-row form with hairline input and pill button; focus turns the hairline pale yellow, button hover turns text and border pale yellow, invalid submit stays on the page with a quiet message, valid submit shows a one-line thank-you.
7. Responsive: at 390px the stage is about 30vh, identity blocks stack, credits wrap to many lines, the form row still fits, and type remains about 11px; at 1440px the stage is fullscreen with a one-line identity row; intermediate widths compress without gaining or losing elements.
8. Reduced motion: blur transition removed, squiggle crawl stopped, autoplay paused or slowed, credits fade instant or removed; all content visible without animation.
9. Content audit: palette contains only black, white, pale yellow, and pale pink plus opacity; no real designer, client, studio, school, or project names anywhere; every email and link is `.example`; every slide is a labelled placeholder; no consent, chat, or tracking UI exists.
