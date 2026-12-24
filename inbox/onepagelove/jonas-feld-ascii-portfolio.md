---
title: Jonas Feld ASCII Portfolio
sourceUrl: https://bierman.io/
siteType: Portfolio
author: tole
tags: personal-portfolio, ascii-3d, scroll-story, laptop-showcase, email-marquee
---

# Jonas Feld ASCII Portfolio

## Role

You are a front-end developer building the one-page personal portfolio for Jonas Feld, a fictional experiential developer and senior front-end engineer. The page is a single, tall, scroll-driven scene rather than a conventional document. It opens behind a black loading screen with an enormous percentage counter, reveals a full-viewport hero whose centre is a rotating three-dimensional monogram rendered entirely as tiny monospace characters, then zooms through that hero into a pinned selected-work sequence where a three-dimensional laptop opens, slides from side to side, and shows three project screenshots on its screen while matching project text is revealed beside it, and finally settles on a fixed footer dominated by an endlessly scrolling giant email address.

In order, the experience runs: a loading screen; a fixed hero layer with the first name cropped at the top-left corner, the surname cropped at the bottom-right corner, a small right-aligned role description at the top-right, a small outlined scroll-down pill at the bottom-left, and the character-rendered monogram filling the space between; a scrollable spacer twice the viewport height that drives the hero zoom; a selected-work track seven viewport heights tall with a sticky full-height stage holding the laptop, its screen content, and three project slides; and a footer layer, revealed at the end of the scroll, with a dotted character background, the email marquee, a small logo and copyright line with a beating heart on the left, and three outlined social buttons on the right. A custom cursor replaces the native pointer throughout on non-touch devices.

Add nothing beyond this specification: no navigation bar, no about section, no skills list, no project grid, no case-study pages, no testimonials, no blog, no contact form, no newsletter field, and no second page. Every external link is an inert placeholder to an address ending in .example. Nothing is actually sent, downloaded, or submitted.

## Goal

One self-contained page that feels like a piece of interactive typography. The ground is an off-white that slowly deepens to a light grey as the visitor scrolls through the hero; the ink is near-black; greys are used sparingly for secondary tone; and a single soft red appears exactly once, in the small heart in the footer. There are no gradients, no coloured panels, and no decorative shapes beyond the character monogram, the laptop, and a field of tiny dots behind the footer. Scale does the expressive work: the name, the loading percentage, and the email address are all set at display sizes that crop against the edges of the viewport, while every explanatory sentence is small, quiet, and set in a plain humanist sans-serif.

Motion is continuous and scroll-coupled rather than triggered in bursts. The loading percentage climbs in small steps, the black screen fades away slowly, the monogram tilts gently toward the pointer, scrolling scales the whole hero up enormously while it fades out, the laptop lid opens as the work section arrives, the laptop glides left, centre, and right across the stage as each project is introduced, project screenshots pixelate and dissolve into one another, and the footer email drifts sideways forever until hovered. Where a duration was not recorded, do not invent one: keep that element in its final readable state, or move it plainly in direct proportion to scroll or pointer position with no invented timing. All project screenshots, the laptop, the monogram, logos, and icons are labelled placeholder panels or simple drawn shapes in the measured palette, never copied artwork and never embedded media. Load nothing external.

## Rules

- Use only the fictional person, employer, projects, collaborators, places, and copy written in this prompt. Do not substitute real names, real companies, real products, real social networks, or real contact details anywhere.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, borders, placeholder fills, and drawn shapes; describe any other tone in words.
- Type is described by character only. Do not name or load any proprietary font; use a generic heavy geometric display stack for the giant words, a generic humanist sans-serif stack for body copy, and a generic monospace stack for the character artwork.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element settled or move it plainly with no invented timing.
- The native cursor is hidden on non-touch devices and replaced by the custom cursor described below; on touch devices the small cursor dot is removed entirely. Keep every control reachable and labelled for assistive technology regardless.
- Never add a consent banner, a marketing popup, a chat widget, or an analytics notice. The only overlay is the loading screen and the small hint above the laptop screen.
- The page must remain fully readable with animation disabled: the hero text, all three projects, and the footer email must be present in their final states.

## Replica Specification

## §1 Palette and type

Measured palette, seven values only:

- Off-white ground: #fafafa — page, hero, and footer background; light text on black.
- Light grey: #f2f2f2 — the tone the ground deepens toward during the hero zoom.
- Mid grey: #666666 — secondary tone, used sparingly.
- Dark grey: #474747 — deeper secondary tone, used sparingly.
- Near-black ink: #050505 — all primary text, borders, the loading screen, and the laptop screen surround.
- Soft red: #ff6666 — the footer heart only.
- True white: #ffffff — reserved highlights inside placeholder artwork.

Text selection inverts to near-black on off-white. The one shadow in the design, beneath the selected-work stage once the hero zoom completes, is a soft neutral black at low opacity, described in words only.

Type has three voices. Display type is a heavy geometric sans-serif with tight letter-spacing, weight nine hundred for the giant words and seven hundred for project titles, always lowercase. Body type is a regular humanist sans-serif at sixteen pixels with a line-height between one hundred and forty and one hundred and fifty percent. Character artwork uses a monospace face at very small sizes with slightly tightened letter-spacing, so the monogram and the footer dot field read as printed texture. The giant display size is two hundred and fifty pixels on wide screens, one hundred and eighty pixels below a width of eleven hundred and twenty pixels, and twenty percent of the viewport width below eight hundred and sixty pixels. Project titles are fifty-two pixels, stepping down to forty-four and then thirty-six pixels at narrower widths. The email marquee is set at half the giant display size, weight nine hundred, underlined with a very thick rule. Page side padding is forty-eight pixels, stepping down through forty, thirty-six, and twenty-four to sixteen pixels at the narrowest widths.

## §2 Loading screen

A fixed black layer covers the full viewport above everything except the cursor. In its bottom-left corner, cropped by both edges, an enormous percentage counter in the heavy display face counts from zero to one hundred, followed by a percent sign, in off-white. The count reflects four equally weighted loading groups — the monogram model, the laptop model, the fonts, and the project images — and the displayed number climbs in small increments, larger steps when it is far behind the true progress and single steps when close, refreshed at a short measured interval listed in the motion table. Page scrolling is locked while this layer is present. On touch devices, once loading completes, a small centred line of quiet text reading "tap to enter" fades in at half opacity, and the screen waits for a tap, which also enables device-orientation control of the three-dimensional scenes. On non-touch devices the layer simply fades out over the measured duration in the motion table and is then removed from display entirely.

## §3 Hero

The hero is a fixed full-viewport layer on the off-white ground. The word "jonas" sits at the top-left, cropped slightly by the top and left edges; the word "feld" sits at the bottom-right, cropped slightly by the bottom and right edges; both are set at the giant display size, weight nine hundred, tight letter-spacing, lowercase, near-black. Between them, filling the whole hero, is the monogram: a three-dimensional letterform placeholder rendered as a dense field of tiny monospace characters, so it reads as a grey halftone sculpture rather than a solid shape. Label it as a placeholder panel in the build, drawn with characters or a dotted texture in near-black on off-white, and tilt it gently in response to pointer position — a small rotation, damped as scrolling begins, so it feels held rather than spinning. On touch devices it sways slowly on its own, or follows device orientation after the tap-to-enter step.

At the top-right, right-aligned, two short lines of body text on small off-white backing pads read "senior front-end engineer at" followed by an underlined placeholder link labelled "fieldnote systems", and beneath it "based in harbor city". Hovering the link changes the custom cursor to its labelled state. At the bottom-left, a small vertical pill, outlined in near-black with rounded ends, contains a tiny dark scroll wheel that loops through the measured scroll-wheel animation in the motion table: fading in, travelling downward, and fading out. The pill appears a few measured seconds after loading completes if the visitor has not yet scrolled past the first quarter of the hero, and clicking it smooth-scrolls to the end of the hero spacer.

Scrolling through the two-viewport-height spacer zooms the entire hero: it scales up enormously — far more on non-touch devices than on touch — while holding full opacity for roughly the first seventy percent of the journey, then fading to nothing by the end, at which point it stops accepting pointer input. The ground behind it deepens from off-white to light grey in proportion to scroll. The monogram scene stops rendering once the visitor is halfway through the spacer, and the laptop scene takes over from that point. This zoom is scroll-coupled; its duration is not recorded and must not be invented.

## §4 Custom cursor

On non-touch devices the native cursor is hidden everywhere. A sixteen-pixel off-white dot with a difference blend mode follows the pointer, so it inverts against both the off-white ground and the black loading screen. When the pointer hovers something actionable, the dot is joined by a fifty-six-pixel off-white disc with a thick near-black border containing a tiny two-line label in body type. The label names the action: "open link" over external links, "view site" over the laptop when a project is hoverable, "copy email" over the footer email, "scroll down" over the scroll pill, and "scroll to top" over the footer logo. Both elements scale in and out with the measured transition in the motion table; pressing the pointer shrinks the dot slightly and the disc slightly less. On touch devices the dot is hidden and the disc becomes the tap target: a first tap on an actionable element summons the labelled disc, and tapping the disc itself performs the action.

## §5 Selected work

The selected-work track is seven viewport heights tall. Inside it, a sticky stage one viewport tall holds three elements: a three-dimensional laptop placeholder centred on the stage, a screen-content panel of four hundred and sixteen by two hundred and eighty pixels with a near-black surround aligned to the laptop screen, and three project slides, each half the stage width, positioned alternately on the right, the left, and the right. The laptop tilts very slightly toward the pointer. Its lid begins closed and opens in proportion to scroll during the first slide interval, while the screen brightness rises from black to full. The laptop then glides across the stage in a repeating pattern — centre to left, left to centre, centre to right, right to centre, centre to left — one glide per viewport height of scroll, rotating a few degrees around its vertical axis as it travels, with a slight cubic dampening near the end of each glide. As it moves, the matching project text is revealed by a clipping edge that travels with it, so the words appear to be uncovered by the laptop passing. All of this is scroll-coupled; durations are not recorded.

The three projects, in order:

1. "harborlight stages" — "Full-stack development for the redefining rebrand of one of the largest sound stage and facilities operators in the world. Harborlight supports top productions throughout the entertainment industry. Created in collaboration with Studio North." The screen shows a labelled placeholder panel reading "Project screenshot placeholder — harborlight stages".
2. "castline" — "Full-stack development for the illuminating rebrand of the largest casting resource platform in the region. Castline connects performers with roles in theatre, television, and film productions. Created in collaboration with Studio North." The screen shows a labelled placeholder panel reading "Project screenshot placeholder — castline".
3. "the 2024 listening trends report by waveform media" — "Front-end development for an interactive report highlighting the latest trends for podcast listeners, creators, and advertisers. Created in collaboration with Inkling Studio and Fieldwork." The screen shows a labelled placeholder panel reading "Project screenshot placeholder — listening trends report".

Each slide title is set in the display face at the project-title size, weight seven hundred, lowercase, with the description beneath in body type. On desktop there is no visible button on a slide; instead, hovering the laptop itself summons the "view site" cursor disc, and activating it opens the project's placeholder address ending in .example. Above the laptop screen, a small hint reading "click me!" in quiet body type pulses gently between two low opacities with the measured heartbeat timing in the motion table. It appears only after a measured delay once the work section is reached, only if the visitor has not already hovered the laptop several times, and it fades away once the laptop is hovered or when no project is current.

Between projects, the outgoing screenshot pixelates in proportion to scroll — coarse blocks growing from nothing to a large measured maximum — while its opacity eases down, and the incoming screenshot resolves from pixelated to sharp. Where pixelation filters are unavailable, a blur of equivalent strength stands in. Screenshots sit at slightly raised brightness. Arrow keys move between slide positions with smooth scrolling: down advances to the next resting position, up returns to the previous one, and native arrow-key scrolling is suppressed.

## §6 Footer

The footer is a fixed layer at the bottom of the viewport, revealed as the selected-work track scrolls away, on the off-white ground. Behind everything in it is a field of tiny monospace full stops at ten pixels, filling the footer and spilling above its top edge, in near-black, like a halftone shadow. The dominant element is the email marquee: the address "jonas@jonasfeld.example" set at half the giant display size, weight nine hundred, lowercase, underlined with a rule about ten pixels thick, repeated in two identical full-width slides on a track that translates leftward by one full slide width in the measured linear loop in the motion table, so the address drifts endlessly. Hovering the address pauses the track and shifts the address slightly left with the measured ease-out transition, and the cursor disc reads "copy email"; activating it copies the address on desktop, or opens a mail placeholder on touch. Leaving resumes the drift.

Below the marquee, a row spaced between the page paddings holds, on the left, a small drawn logo mark about thirty-two pixels tall — activating it smooth-scrolls back to the top, with the cursor reading "scroll to top" — followed by a copyright line reading "© 2024, made with" in twenty-pixel body type and a small soft-red heart, about fifteen pixels tall, beating with the measured heartbeat timing in the motion table: two quick swells to one hundred and twenty percent scale within each cycle. On the right, three outlined buttons with eight-pixel corner radius, near-black borders, and off-white fill contain simple drawn social placeholder icons, each with a screen-reader label, each summoning the "open link" cursor, and each pointing to a placeholder address ending in .example. Buttons are padded sixteen by forty pixels with twenty-pixel icons.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Loading progress | Percentage counter | Climbs in small steps toward true progress | 50 ms refresh interval | not recorded | script literal |
| Loading complete, touch | "tap to enter" line | Fades in to half opacity after a wait | 750 ms wait, then 1000 ms fade | ease | script literal; rendered |
| Loading complete | Black loading screen | Fades to transparent, then removed | 2000 ms | ease-in | rendered |
| After loading, if not scrolled | Scroll-down pill | Appears after a delay, rising into place | 3000 ms delay; 1000 ms opacity and transform | ease | script literal; rendered |
| Idle | Scroll wheel inside pill | Fades in, travels down about sixteen pixels, fades out, loops | 2000 ms, infinite | ease-in-out per keyframe | rendered |
| Pointer hover over action | Cursor dot and labelled disc | Scale in and out | 300 ms | ease | rendered |
| Pointer press | Cursor dot and disc | Shrink slightly while pressed | 300 ms | ease | rendered |
| Pointer move | Character monogram | Tilts gently toward pointer, damped by scroll | not recorded | not recorded | script literal, scroll/pointer-coupled |
| Idle, touch | Character monogram | Slow autonomous sway | not recorded | not recorded | script literal |
| Scroll through hero spacer | Whole hero layer | Scales up enormously, fades out in final stretch, ground deepens to light grey | not recorded | not recorded | script literal, scroll-coupled |
| Scroll into work section | Laptop lid and screen | Lid opens, screen brightness rises from black | not recorded | not recorded | script literal, scroll-coupled |
| Scroll, per slide interval | Laptop and screen panel | Glides left/centre/right with slight vertical-axis rotation and end dampening | not recorded | not recorded | script literal, scroll-coupled |
| Scroll, per slide interval | Project text slides | Revealed or covered by travelling clip edge | not recorded | not recorded | script literal, scroll-coupled |
| Scroll between projects | Project screenshots | Pixelate and fade out; next resolves from pixelated | not recorded | not recorded | script literal, scroll-coupled |
| Work section reached, no laptop hover yet | "click me!" hint | Appears after a delay, then pulses between low opacities | 10000 ms delay; 1400 ms pulse, infinite | ease per keyframe | script literal; rendered |
| Laptop hover state changes | Hint container | Fades in or out | 1000 ms | ease | rendered |
| Idle | Footer email track | Translates left by one slide width, loops | 10000 ms, infinite | linear | rendered |
| Hover email address | Email track and address | Track pauses; address shifts left about forty pixels | 830 ms | ease-out | rendered |
| Idle | Footer heart | Two swells to 120% scale per cycle | 1400 ms, infinite | ease per keyframe | rendered |
| Click scroll pill, footer logo, or arrow keys | Page scroll position | Smooth-scrolls to the target slide position | not recorded | not recorded | script literal |

## Responsive

Both a wide desktop layout and a narrow mobile layout were captured successfully, so the following is observed rather than guessed. Below eight hundred and sixty pixels the giant display size becomes twenty percent of viewport width, the cropped name and loading percentage scale with it, and the email underline thins proportionally. Below seven hundred and sixty-eight pixels the project slides change character: each becomes full width, occupying the lower half of the stage with page padding, its text fading and rising in proportion to scroll instead of being clip-revealed, the laptop shifts upward by up to a fifth of the viewport height, and each slide gains a visible outlined button with an external-link icon, since there is no hover cursor to summon. The footer personal-info row stacks in reverse column order with the social buttons above the logo and copyright. Below four hundred and fifty pixels, buttons stretch, the three social buttons form an equal three-column grid, footer padding and gaps shrink, and the copyright text steps down to eighteen pixels. The hero description moves lower on narrow screens so it clears the cropped first name, and the scroll pill sits closer to the bottom edge. On touch devices at any width, the loading screen waits for a tap, the cursor dot is removed, the labelled disc becomes a two-tap target, the monogram sways or follows device orientation, and the hero zoom scale is reduced for performance.

## What does not exist

There is no navigation bar, no menu, no about or biography section, no portrait photograph, no skills or services list, no client logo strip, no project grid or index, no case-study detail pages, no testimonials, no awards list, no blog, no contact form, no newsletter signup, no search, no account area, no language switcher, no theme toggle, no consent banner, no marketing popup, and no second page. The only text content is the name, the two-line role description, three project titles with one paragraph each, the hint above the laptop, the email address, and the copyright line. If an element is not named in this specification, do not add it.

## Build

Build one self-contained page with three stacked layers — the fixed hero, the fixed footer beneath it, and the scrollable spacer and selected-work track above the footer — plus the loading screen and custom cursor above all. Drive every scroll-coupled effect from a single scroll handler reading the visitor's progress through the hero spacer and through each slide interval of the work track, applying transforms, clip paths, opacity, brightness, and pixelation in direct proportion to that progress. Render the monogram and laptop as labelled placeholder constructions in the measured palette: a dense monospace character field for the monogram, and a simple drawn laptop outline whose screen panel stays aligned with the screen-content panel as both glide together. Use the measured palette and type character from the palette section, the exact fictional copy given above, and placeholder addresses ending in .example for every link, including the email address jonas@jonasfeld.example. Keep the loading counter honest: it should reflect the four equally weighted groups and climb in the stepped manner described. Respect reduced-motion preferences by presenting the hero, projects, and footer in their final readable states without the zoom, glide, marquee, or pulsing effects.

## Verify

Check that the loading counter climbs to one hundred and the black screen fades over the measured duration; that on a touch viewport the "tap to enter" line appears and waits; that the hero name crops at opposite corners and the monogram tilts with the pointer; that the scroll pill appears after its delay, loops its wheel animation, and smooth-scrolls when activated; that scrolling zooms and fades the hero while the ground deepens; that the laptop lid opens, the laptop glides left, centre, and right across the seven-viewport track, project text is clip-revealed beside it, and screenshots pixelate between projects; that hovering the laptop summons the "view site" disc and dismisses the pulsing hint; that the email marquee loops at the measured speed, pauses and shifts on hover, and copies on activation; that the heart beats at the measured tempo; that arrow keys step between slide positions; and that at a narrow mobile width the slides stack below the laptop with visible buttons and the footer rearranges as described. Confirm no extra sections, banners, or popups exist, and that every link ends in .example.
