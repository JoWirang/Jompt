---
title: Hushnook Reader
sourceUrl: https://alcove.news/
siteType: Tech & SaaS
author: tole
tags: rss-reader, pre-launch, dark-hero, early-access, minimal
---

# Hushnook Reader

## Role

You are a front-end developer building the single-screen pre-launch page for Hushnook, a fictional peaceful feed reader for websites, newsletters, and subscriptions. The whole experience is one centred column on a near-black ground: a small dark rounded tile holding a glowing arch artwork, a large two-line headline whose first line is a bold clean sans-serif and whose second line is an elegant italic serif, one short muted paragraph, a small early-access prompt line, a white pill-shaped signup panel with an email field and a black button, and a tiny footer line with a year and a social handle. Behind the column sit layered decorative background shapes: a soft blue-green gradient glow, a blurred radial glow, faint particle specks, a curved horizon line made from a huge ellipse, side fades, and a dark rounded base tile. There is no navigation bar, no menu, no second page, no pricing, no feature grid, and nothing to scroll to: the page fits exactly one viewport at desktop and phone sizes alike. Every visual asset is a labelled placeholder box or a plain named-colour shape; no real artwork, logo, font file, script, embedded frame, or external asset is loaded, and the signup panel is presentational only — it collects nothing and submits nothing.

## Goal

The page should feel like a quiet room at night: near-black, hushed, and warm in exactly one place. The arch artwork glows amber inside its dark tile, the headline is large and confident in white with its second line softening into italic serif, and everything beneath it steps down in size and brightness — a muted grey paragraph, a smaller prompt line, a bright white pill that is the single high-contrast interactive-looking element, and a barely-there grey footer. Motion is an entrance, not a performance: on load the background glows fade in first in a staggered sequence, then the headline and paragraph arrive word by word, each word starting almost invisible, slightly blurred, and a few pixels low, sharpening and settling into place on a spring curve with a fifty-millisecond stagger between words, so the text seems to condense out of the dark rather than slide in. After that entrance the page is still. The only responses to the visitor are two quiet colour transitions: the signup pill's border darkens slightly on hover or focus over one hundred fifty milliseconds, and the footer social handle warms from muted grey to amber over four hundred milliseconds. Nothing loops for attention, nothing bounces, nothing follows the cursor, and scrolling does nothing because there is nowhere to go.

## Rules

- Use only the fictional product name, handle, year, and copy written in this prompt. Invent no further features, prices, plans, statistics, testimonials, addresses, or contact details.
- Keep the palette to the six measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; every other tone is a named colour word or an opacity mix of the measured colours.
- Motion must follow the motion table. Rendered capture timings take priority, then measured stylesheet values. Where a duration, delay, easing, or visual property is marked not recorded, keep that element settled in its final readable state with no invented timing and no invented visual change.
- The headline's first line uses a clean bold sans-serif character; its second line uses an elegant italic serif character. All other text uses a small plain sans-serif character. No named or proprietary font is specified anywhere.
- The signup panel is a static white pill shape containing a plain email field appearance and a black button. Do not build a working form, a working submission, a success state, or an embedded third-party frame; typing and clicking change nothing beyond the border transition in the motion table.
- The arch artwork is a labelled placeholder box or a plain arch shape in named colours inside the dark rounded tile, captioned for example "Placeholder: glowing amber arch artwork". No real image is loaded.
- The footer handle is inert text or an inert anchor. It navigates nowhere. The only email-style pattern permitted anywhere is a fictional address on the .example domain, such as hello@hushnook.example, and the only links permitted are inert in-page anchors.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page.
- Respect reduced-motion preferences: under reduced motion the background fades, the word-by-word reveal, and both colour transitions are all skipped, and every element rests settled, sharp, and fully opaque from the first frame.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values. The measurements did not verify every colour's exact role, so the roles below are the build assignment, matched to the tones observed on screen — a near-black page, white text, muted grey secondary copy, one warm amber glow, and a faint cool glow in the background:

- Near-black #0a0a0a: the page ground and the dark rounded base tile behind the column.
- Black #000: the signup button fill and the deepest shadow tones inside the arch tile.
- White #fff: the headline text and the signup pill field.
- Muted grey #454547: the footer text and the resting colour of the footer handle.
- Warm amber #fecc86: the glow inside the arch artwork and the hover colour of the footer handle.
- Cool blue #09f: the faint blue-green cast of the background gradient glow, used at low opacity so it reads as a haze rather than a blue shape.

Colour beyond these six values is described in words only: the paragraph is a soft mid-grey, the prompt line a slightly brighter grey, the particle specks are near-white pinpoints at low opacity, the horizon line is a hairline of pale blue-grey light, and the side fades melt from the near-black ground into transparency — all built as named colour words or opacity mixes of the measured colours, never as new hex values, and never with rgb, rgba, hsl, or hsla notation anywhere in the build.

Typography is described by character only; no proprietary or named font is specified. The headline is very large, medium-bold, tightly letterspaced, and set on a tight line height, centred: its first line in a clean neutral sans-serif with even, unadorned letterforms, its second line in an elegant italic serif with fine hairlines and a gentle slant, at the same size so the contrast is one of voice rather than scale. The paragraph is small plain sans-serif in muted grey, centred, held to a narrow measure of roughly four hundred thirty pixels so it breaks into three or four short lines. The early-access prompt line is smaller still, plain sans-serif, in a brighter grey, centred on one line. The signup field text and button label are small plain sans-serif, the button label white on black. The footer is tiny plain sans-serif in muted grey. If generic stacks are needed, use a plain sans-serif stack for everything except the headline's second line, which uses a plain serif stack in italic. No script, display, or monospaced face appears anywhere.

## Background layers

Behind the centred column, stacked from back to front, sit the decorative layers that give the page its night-sky depth. The rearmost layer is a soft gradient glow: a faint blue-green haze, strongest low in the frame, built from the cool blue at very low opacity over the near-black ground, rendered as a static named-colour shape rather than a canvas. Over it lies a general softening blur layer, so every background edge is diffuse and nothing in the backdrop has a hard outline. A particle layer scatters a sparse field of tiny near-white specks across the frame, like distant dust or stars, at low opacity; the specks are static in the settled state and carry no twinkle that was recorded. A short linear fade darkens the very top of the frame over roughly the first hundred pixels. A radial glow — a large, heavily blurred ellipse of pale light centred behind the column — lifts the middle of the page so the headline sits in a pool of faint light. The signature shape is the horizon: a huge ellipse, far wider than the viewport, whose top edge crosses the lower portion of the frame as a gentle curved line of pale light, like the limb of a planet or the rim of a bowl, with the area beneath it a shade darker. A dark rounded base tile sits behind the central column, its corners generously rounded, separating the content from the glow. A final fade softens the bottom edge, and two wide side fades melt the left and right edges of the frame into the near-black ground. None of these layers carries text, links, or controls; they are atmosphere only, and in the settled state they are simply present at full opacity. Their entrance timing is specified in the motion table: the radial glow arrives first, then the gradient, then the particles, each fading in on a spring curve.

## Arch artwork tile

At the top of the centred column sits the arch artwork: a container roughly one hundred eighty-seven pixels wide and one hundred fifty pixels tall holding a taller arch image, so the artwork is cropped by the container and reads as a glowing doorway seen close up. In this build the artwork is a labelled placeholder box or a plain arch shape: a rounded-top arch, dark at its edges, with a warm amber glow concentrated inside it as if light were coming through the opening, set inside a dark rounded tile that frames it. The tile's corners are rounded, its fill near-black, and it sits centred above the headline with clear space around it. The artwork carries no text, no caption visible on the page, no link, and no hover behaviour that was recorded; hovering it changes nothing. It is the warmest element on the page and the visual anchor for the amber used again, much more quietly, in the footer handle's hover colour.

## Headline

Beneath the arch tile, the headline is set in two centred lines at the largest size on the page — about sixty pixels on a desktop viewport and about forty pixels on a phone viewport — medium-bold, tightly letterspaced, on a tight line height of about ninety percent. The first line, in the clean sans-serif, reads "A calm corner for" and the second line, in the elegant italic serif at the same size, reads "everything new." The colour is white, and the two lines together form one heading. The headline is the centrepiece of the entrance motion: each word is its own span, and on load every word starts almost fully transparent, blurred by a few pixels, and shifted about ten pixels downward, then sharpens, fades in, and rises into place on a spring curve, staggered word by word as specified in the motion table. In the settled state the headline is simply sharp, white, and still; it carries no link and no hover behaviour.

## Descriptive paragraph

Below the headline, separated by a modest gap, sits one short paragraph in small muted-grey sans-serif, centred, held to a narrow measure of roughly four hundred thirty pixels so it wraps into a few short lines. Its copy, in the fictional voice of this build, reads: "Hushnook is the gentle way to follow the sites, newsletters, and subscriptions you love, without the noise." The paragraph participates in the same word-by-word entrance as the headline: each word begins almost transparent, slightly blurred, and a few pixels low, then condenses into place on the same spring curve, continuing the stagger after the headline's words so the whole text block arrives as one slow wave from the top. Once settled, the paragraph is static; it contains no links, no emphasis, and no interactive element.

## Early-access prompt line

Beneath the paragraph, after a slightly larger gap, sits the early-access prompt line in small plain sans-serif, brighter than the paragraph but still grey, centred on one line. On a desktop viewport it reads "Join the early list. No noise. No nonsense." — a short invitation followed by a two-beat reassurance. On a phone viewport the reassurance is dropped and only the invitation remains: "Join the early list." The line is plain text, not a link and not a button, and it rests settled and readable; no separate entrance timing was recorded for it beyond the general text reveal, so it may share the word-by-word arrival or simply be present, but it must never be left blurred, shifted, or transparent in the settled state.

## Signup panel

Directly beneath the prompt line sits the signup panel: a white pill-shaped field, roughly sixty pixels tall overall, with fully rounded ends, containing an email field appearance on the left and a black pill button on the right carrying the white label "Subscribe". The field's interior is plain white with dark text appearance; no placeholder copy was recorded, so the field rests empty or carries a neutral fictional hint such as "you@hushnook.example" in muted grey. The panel is the brightest object on the page and the only element that looks interactive. Its one recorded response is a border colour transition: the pill's border rests in a light grey and darkens slightly on hover or keyboard focus, the four border sides transitioning together over one hundred fifty milliseconds on a standard ease curve, as specified in the motion table. Hovering the black button itself showed no visible change, so the button rests unchanged on hover beyond ordinary cursor affordance. The panel is presentational: it is built from plain shapes rather than a working form, it submits nothing, validates nothing, shows no success or error state, and loads no embedded third-party frame. A three-dot loading indicator was recorded inside the original signup area during load — three tiny circles pulsing on an eight-hundred-millisecond linear loop, phase-shifted against each other — but its exact visual property and placement were not recorded, so the static build omits it rather than inventing a spinner; if a loading state is ever shown, it follows that timing and then disappears, leaving the settled pill.

## Footer line

At the bottom of the viewport, well below the signup panel, sits the footer line in tiny muted-grey sans-serif, centred: a copyright mark, the year 2026, a dash, and the fictional handle "@HushnookReads". The handle is the page's only link-like element and it is inert in this build, navigating nowhere. Its one behaviour is the warmest small detail on the page: on hover its colour transitions from the resting muted grey to the warm amber of the arch glow over four hundred milliseconds on a smooth symmetric ease curve, and back again when the pointer leaves, exactly as specified in the motion table. Nothing else in the footer moves, expands, or opens; there are no footer columns, no legal links, and no secondary navigation.

## §8A Motion Table

All timings below come from rendered capture first and measured stylesheet values second. Spring entrances were captured as sampled easing curves; they are described here as spring curves with their captured durations, and the build may implement them with any spring or sampled-curve equivalent that preserves the duration, delay, and gentle settle. Anything not observed is marked not recorded and rests settled.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
|---|---|---|---|---|---|---|---|
| 1 | Word-by-word text reveal | Page load | Headline and paragraph word spans, each word its own span | 2800ms per word | 500ms for the first words, then staggered in 50ms steps up to 1550ms across the text block | Spring curve, sampled | Each word starts at opacity 0.001, blurred by 4px, shifted 10px downward, and settles sharp, opaque, and in place. Desktop and phone captures agree on the 2800ms duration and the 500–1550ms delay range; the phone shows fewer word spans because the prompt line is shorter. The visible sharpening completes well before the full spring duration elapses; the long tail is the spring settling. |
| 2 | Radial glow fade-in | Page load | Blurred radial glow layer behind the column | 2610ms, with a 2650ms companion animation on the same layer | 300ms | Spring curve, sampled | Fades from opacity 0.001 to full. First of the three background layers to arrive. |
| 3 | Gradient glow fade-in | Page load | Blue-green gradient background layer | 2610ms, with a 2650ms companion animation on the same layer | 500ms | Spring curve, sampled | Fades from opacity 0.001 to full. A separate 10000ms linear one-shot animation was also recorded on this layer's container; its visual property was not recorded, so the build leaves the gradient settled rather than inventing a drift. |
| 4 | Particle layer fade-in | Page load | Particle speck background layer | 2610ms, with a 2650ms companion animation on the same layer | 700ms | Spring curve, sampled | Fades from opacity 0.001 to full. Last of the three background layers to arrive; the specks do not twinkle in the settled state. |
| 5 | Signup pill border colour | Hover or focus on the signup panel | White pill field border, all four sides together | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Border rests light grey and darkens slightly on hover or focus, returning on leave or blur. |
| 6 | Footer handle colour | Hover on the footer handle | Footer handle text | 400ms | 0ms | cubic-bezier(0.44, 0, 0.56, 1) | Colour transitions from muted grey #454547 to warm amber #fecc86 and back. The only hover motion on the page besides the pill border. |
| 7 | Signup loading dots | Signup area loading | Three tiny circles inside the signup area | 800ms per cycle, looping | 0ms, −150ms, and −300ms phase offsets | Linear | Recorded during load only; exact visual property and placement not recorded. The static build omits the dots rather than inventing a spinner. |
| 8 | Subscribe button hover | Hover on the black button | Black pill button | Not recorded | Not recorded | Not recorded | No visible change was observed on hover; the button rests unchanged. |
| 9 | Arch artwork hover | Hover on the arch tile | Arch artwork container | Not recorded | Not recorded | Not recorded | No visible change was observed on hover; the tile rests unchanged. |
| 10 | Scroll behaviour | Scroll attempt | Whole page | Not recorded | Not recorded | Not recorded | The page fits exactly one viewport at both captured sizes; scrolling does nothing and no scroll-linked motion exists. |

## Responsive

Two viewports were captured and are the only sizes claimed: a desktop viewport of 1440 by 900 and a phone viewport of 390 by 844. At both sizes the page is a single centred column that fits exactly one viewport height with no scrolling — the captured page height equals the viewport height in each case. The headline renders at about sixty pixels on desktop and about forty pixels on the phone, keeping its two-line sans-then-italic-serif structure at both sizes. The early-access prompt line carries its full invitation-plus-reassurance copy on desktop and drops the reassurance on the phone, keeping only the invitation. The arch tile, paragraph measure, signup pill, and footer line remain centred and proportionally placed at both sizes, the paragraph wrapping to more, shorter lines on the phone. Measured breakpoints sit at about 810 pixels and about 1200 pixels; between and beyond the two captured sizes the column simply stays centred on the near-black ground with the background layers filling the frame, the horizon ellipse widening with the viewport. The entrance motion is the same at both sizes — the same background fade sequence, the same 2800ms word reveal with delays from 500 to 1550ms, the same pill border and footer handle transitions — with fewer word spans on the phone only because the prompt copy is shorter. No hamburger menu, stacked navigation, or alternative mobile layout exists, because there is no navigation to collapse.

## What does not exist

- No navigation bar, menu, logo lockup, or header of any kind.
- No second page: no about, features, pricing, blog, login, or account view.
- No feature grid, screenshot gallery, testimonial, statistic, pricing table, or FAQ.
- No working signup: no form submission, validation, success message, error state, or embedded third-party frame.
- No real artwork, photograph, logo, icon font, or external asset of any kind; the arch is a placeholder shape.
- No video, carousel, slider, accordion, tab set, modal, drawer, or tooltip.
- No cursor follower, parallax, scroll-linked animation, or infinite decorative loop in the settled state.
- No banner, popup, chat widget, award badge, or consent prompt.
- No social feed, share buttons, or external profile link that navigates anywhere; the footer handle is inert.
- No footer columns, legal links, or secondary navigation.

## Build

Build one self-contained page with no external requests. Structure it as a full-viewport near-black stage holding the background layers as absolutely positioned named-colour shapes — gradient haze, softening blur, particle specks, top fade, radial glow, horizon ellipse, dark rounded base tile, bottom fade, and side fades — followed by the centred column: arch placeholder tile, two-line headline with each word wrapped in its own span, descriptive paragraph with each word wrapped in its own span, early-access prompt line, white signup pill with a black button, and the footer line pinned toward the bottom of the viewport. Use only the six measured hex values from the palette section; every other tone is a named colour word or an opacity mix of those colours, with no rgb, rgba, hsl, or hsla notation. Type is set by character: clean sans-serif for the headline's first line and all small text, elegant italic serif for the headline's second line, using generic stacks only. Implement the entrance exactly as the motion table specifies: radial glow fading in from 300ms, gradient from 500ms, particles from 700ms, each over 2610ms on a spring curve; headline and paragraph words revealing over 2800ms each on a spring curve with delays staggered in 50ms steps from 500ms to 1550ms, each word starting at opacity 0.001, blurred 4px, and shifted 10px down. Implement the two hover responses: the signup pill border darkening over 150ms on cubic-bezier(0.4, 0, 0.2, 1), and the footer handle warming from #454547 to #fecc86 over 400ms on cubic-bezier(0.44, 0, 0.56, 1). Everything else rests settled. Honour reduced-motion preferences by skipping all entrance and hover motion and presenting the final sharp state immediately. The page must fit one viewport without scrolling at desktop and phone sizes, with the headline at about sixty pixels on desktop and about forty on the phone and the prompt line dropping its reassurance on narrow screens.

## Verify

- The page fits exactly one viewport at 1440 by 900 and at 390 by 844, with no scrollbar and no content below the fold.
- On load, the radial glow, gradient, and particles fade in in that order from delays of 300, 500, and 700 milliseconds, and the headline and paragraph words condense in word by word, each over 2800 milliseconds with delays staggered from 500 to 1550 milliseconds, ending sharp, opaque, and unshifted.
- The headline's first line is clean sans-serif and its second line is italic serif at the same size, about sixty pixels on desktop and about forty on the phone.
- The prompt line shows its reassurance on desktop and only the invitation on the phone.
- Hovering or focusing the signup pill darkens its border over 150 milliseconds; hovering the black button changes nothing; clicking either submits nothing.
- Hovering the footer handle warms it from muted grey to amber over 400 milliseconds and back on leave; clicking it navigates nowhere.
- Only the six measured hex values appear anywhere in the build, with no rgb, rgba, hsl, or hsla notation and no named or proprietary font.
- No banner, popup, chat widget, badge, or consent prompt appears, and no external asset, image, frame, or script is loaded.
- Under reduced motion, the page presents its final settled state immediately with no entrance or hover motion.
- The arch artwork is a labelled placeholder shape, the handle and copy are the fictional ones from this prompt, and the only email-style pattern anywhere, if present, uses the .example domain.
