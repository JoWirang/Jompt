---
title: Hartfell
sourceUrl: https://vitaarchitecture.com/
siteType: Real Estate & Architecture
author: agot
tags: residential, portfolio, serif, slider, minimal
---

# Hartfell

## Role

You are a senior front-end engineer and interaction designer rebuilding the homepage of a fictional boutique residential practice. Reproduce the quiet, gallery-like layout, the oversized serif statements, the project slider behaviour, and the measured motion below, using only the fictional practice name, project names, places, and copy in this specification. Every building photograph is a labelled placeholder panel; never use a real building photograph presented as a real project, and never show a person's photograph.

## Goal

Build one long, pale, unhurried homepage for Hartfell, a small practice designing individual homes, small residential developments, and occasional hospitality interiors. The page opens on a full-height hero with a giant wordmark and a film invitation, settles into a centred serif statement with small images tucked into the text lines, then presents fourteen projects as a large image slider with titles, descriptions, and locations sliding in counterpoint. After the projects come three oversized facts, a journal strip, and a gentle closing invitation with social links. The feeling is calm, crafted, and confident; motion is slow, long, and soft, with expo easing and generous durations rather than snappy micro-interactions.

## Rules

- One page, semantic landmarks: fixed navigation, hero header, main sections for statement, projects, facts, and journal, then footer. The document body in the source is height-locked with an internal scroll wrapper; in the build, prefer normal document scrolling unless the internal wrapper is needed for the slider, and never trap keyboard or touch scrolling.
- Fictional content only. Any email or link uses an .example address placed mid-sentence or inside a link label, never as a bare sentence ending. Social links point to .example addresses.
- Money, if mentioned at all, is written in words with no currency symbol and no currency code. This homepage needs no prices.
- Media are labelled placeholders, for example project image placeholder, statement image placeholder, journal image placeholder, each with a soft colour field and descriptive alt text. No people.
- Motion values in the motion table are exact where measured. The rendered capture for this site was thin, only two animation events, because the page is heavy and much of its motion is script-driven canvas and slider work; rows therefore distinguish CSS measured, script literal, CDP rendered, and not observed honestly. Do not upgrade a script literal into a claimed rendered measurement.
- No reduced-motion stylesheet rules were found in the captured CSS. The build must still add a reduced-motion fallback, specified below, and must not claim the source had one.
- The custom cursor, loader, and curtain must never block content if scripts fail; content is visible and links work without them.

# Replica Specification

## §1 Palette and type

Palette, measured from stylesheet custom properties:

- Page and footer background white #ffffff in effect, with the hero and journal fields in pale grey #eeeeee and the projects field in header grey #fafafa. Light grey panels #f8f8f8.
- Ink black #000000 for text, hairlines, the progress bar, and icon strokes. Secondary grey #b8b8b8 for footer credits, mid grey #c6c6c6 for quiet UI, testimonial grey #eeeeee.
- Accent blue #5e8cff, used sparingly for interactive highlights and split-letter hover colour.
- Beige #d2cabd, light green #dfe6e0, and deep green #5d7b61 as soft project-field tints behind placeholder imagery.
- A full-screen white curtain sits above the page during transitions and can shift its background colour over one thousand milliseconds; a grey curtain state was captured rendered.
- Placeholder project panels may use muted photographic colour fields, stone, timber brown, brick red, pale stone, and greenbelt green, always labelled as placeholders.

Type:

- Display serif for headings, facts, and the giant wordmark: a high-contrast Didone-like serif in regular and light weights, fallback Arial, Helvetica, sans-serif. Heading two size is two point nine six eight seven five rem, about forty-seven and a half pixels, line-height one point three two, regular weight. On mobile it drops to one point eight seven five rem, thirty pixels.
- Sans for body, labels, and navigation: a geometric humanist sans in book, medium, bold, and black weights, fallback Arial, Helvetica, sans-serif.
- Heading three, used for project categories and locations, is one point two five rem, twenty pixels, line-height three point three five, letter-spacing negative one percent, uppercase. Mobile size one rem.
- Paragraph text is one rem, sixteen pixels, line-height one point four, letter-spacing negative one percent.
- Fact numerals are display serif at seven point eight one two five rem, one hundred and twenty-five pixels, mobile four point six eight seven five rem, seventy-five pixels.
- The statement text is centred serif; on mobile it is one point five rem, twenty-four pixels. Split-letter spans in headings transition colour over two hundred milliseconds.

Layout constants:

- Header height seven point eight one two five rem, one hundred and twenty-five pixels; mobile five point six two five rem, ninety pixels.
- Outside gutter three point one two five rem, fifty pixels; mobile one point six eight seven five rem, twenty-seven pixels. Grid gutter one point two five rem, grid column two point five rem.
- Project text column width twenty-eight point seven five rem. Project block margin four point nought six two five rem, mobile two point eight one two five rem, small variant three point four three seven five rem.
- The single responsive breakpoint that dominates the stylesheet is one thousand and twenty-three pixels maximum width, with minor steps at one thousand four hundred and thirty-nine and one thousand two hundred and seventy-nine.

## §2 Loader, curtain, cursor, and navigation

On first load a loader mark, about seventy-five pixels wide, sits centred with a negative top margin, spelling the practice initial through rotating letter forms; the exact loader choreography was not captured rendered, so build a restrained version: the word Hartfell letters fade and rotate in, then the white curtain lifts. The curtain is fixed, full viewport, white, pointer-events none, flex-centred, background colour transitioning over one thousand milliseconds; a grey state and a five-hundred-millisecond ease-in opacity transition on the revealed header were the two rendered events captured, so honour those two values exactly. A thin route progress bar, nought point one two five rem tall, black, fixed at the very top, transitions width over one hundred milliseconds and opacity over four hundred milliseconds.

A custom cursor, five point six two five rem square, fixed, pointer-events none, centred on the pointer with negative offsets of two point eight one two five rem, carries a small icon and a scale ring; over project images it invites a click with the word CLICK. The cursor's exact scaling curve was not measured; implement a smooth lerp follow with requestAnimationFrame and a gentle scale-up over interactive areas, labelled in code as an approximation. Never hide the native cursor for keyboard or touch users, and disable the custom cursor on coarse pointers.

The fixed navigation bar is full width, height one hundred and twenty-five pixels, side padding fifty pixels, pointer-events none on the bar itself with pointer events restored on links, initially near-transparent at opacity nought point nought nought one and fading to visible over five hundred milliseconds ease-in once the loader completes. Left: the Hartfell logo as text. Right: four links, Projects, About, Journal, Contact, in sans with colour transitioning over three hundred milliseconds on hover toward accent blue #5e8cff. A small mute button, one point three one two five rem wide, appears when the hero film is playing, fading over four hundred milliseconds ease-out. On mobile the bar is ninety pixels tall with twenty-seven-pixel side padding.

## §3 Hero

The hero is a full-height header block, background pale grey #eeeeee, flex-centred both ways. The practice name appears as an enormous serif wordmark across the middle, lowercase in spirit, letters individually wrapped so they can stagger and colour on hover; a visually hidden heading carries the accessible name Hartfell for screen readers, because the source heading is near-transparent and pointer-events none. Beneath or overlaid is a circular film play invitation with the word CLICK; activating it opens the hero film layer described next. Small project thumbnail placeholders may flank the wordmark. The hero must read as a title card: name, invitation, nothing else competing.

Hero film state: a background film player layer, represented by a labelled placeholder panel reading hero film placeholder, slides up from translateY one hundred pixels to zero over one thousand two hundred milliseconds easeOutExpo while fading from opacity zero to one over four hundred milliseconds easeInSine delayed two hundred milliseconds, centred with translateX negative fifty percent held throughout. Volume, if real film is used, ramps from zero to nought point four over one thousand two hundred milliseconds linear, and back to zero over the same duration on close. A circular close button scales from zero to one over two hundred milliseconds easeOutSine delayed four hundred milliseconds while its icon rotates from negative three hundred and sixty degrees to zero over one thousand milliseconds delayed four hundred milliseconds with a soft expo-style curve; on hover the icon rotates a full turn over one thousand milliseconds, and on leave it rotates to seven hundred and twenty degrees then resets. Closing fades the film out over four hundred milliseconds easeOutSine, hides the close button with a two-hundred-millisecond scale down delayed two hundred milliseconds, and returns the hero images. These values are script literals from the captured bundles; the film itself was not operated live, so treat the sequence as specified behaviour to implement, not as observed playback.

## §4 Statement with inline images

Below the hero, a centred statement section with vertical padding twelve point nine three seven five rem, about two hundred and seven pixels, mobile five point three one two five rem. The serif statement reads, with line breaks and small inline image placeholders tucked into the gaps between phrases: We care about creating beautiful buildings, developing projects that are individual, inspiring, and enhancing the lifestyle of the people who use them. Five inline image wrappers sit in reserved spaces within the text block, each a small rounded placeholder that reveals with a circular clip expanding from fifteen percent to one hundred percent over six hundred milliseconds easeInOutSine, delayed three hundred milliseconds plus one hundred milliseconds per image, while the image translates from an offset of fifty percent or negative fifty percent horizontally and twenty percent vertically to rest over one thousand two hundred milliseconds delayed one hundred milliseconds per image. The exact easing curve object for the translate was a shared script constant not resolved to a named curve in the capture; use easeOutExpo and note the substitution in code. On mobile the section stretches full viewport width, pulled left by the mobile gutter, and statement type is twenty-four pixels.

## §5 Projects slider

The projects section has background #fafafa, minimum height thirty-nine point two five rem, vertical padding fifty-five pixels on mobile and more on desktop, overflow hidden, content centred in a column. Fourteen projects rotate through a large central image stage. Each project has a title in large serif, a category label in uppercase heading-three style, a one- or two-sentence description, and a location label. Titles, categories, descriptions, and locations are separate sliding columns that move in counterpoint to the image, so text appears to travel against the picture. Previous and next arrow buttons sit at the sides; each arrow is a drawn line icon that, on change, slides forty pixels in its direction and fades out over one hundred and seventy-five milliseconds linear with opacity over one hundred and twenty-five milliseconds easeOutSine, then re-enters from one hundred pixels on the opposite side over seven hundred milliseconds easeOutExpo with opacity returning over three hundred milliseconds easeInSine delayed to the one-hundred-and-seventy-five-millisecond mark. Hovering an arrow stretches it with a seven-hundred-millisecond expo curve. These arrow values are script literals.

The fourteen fictional projects, in order, are:

1. Harbour Hotel Rooms, hospitality, second phase of a landmark hotel renovation with ninety-three rooms, in the fictional port city of Vesskar.
2. Harbour Hotel Halls, hospitality, conference halls for the same ninety-three-room landmark hotel, Vesskar.
3. Larkspur Gate, residential, an office-to-homes conversion in the centre of the city, in fictional Northmere.
4. Burnt Timber Barns, private houses, a collection of fifteen burnt-timber-clad houses in a historic park, in fictional Tallowmere.
5. Care Buildings, healthcare, a collection of work from the care sector, various fictional towns.
6. Millbridge House, residential, a nine-home development across a green in fictional Sallowford.
7. Pale Stone House, private house, a pale-stone-clad home deep within protected green land, in fictional Wexmere.
8. Atrium House, private house, a low-profile new home grounding itself lightly in surrounding fields, in fictional Alder Vale.
9. Hill House, private house, a bespoke private gym and pool extension, in fictional Westcombe.
10. Garden Rooms, hospitality, a holiday let replacing a dilapidated storage unit on protected land, in fictional Wexmere.
11. Pigmented Concrete House, private house, a four-storey residence cast in pigmented concrete, in fictional Port Sable.
12. Flint Hill, residential, a nine-home red-brick and flint development on a hill, in fictional Whytecombe.
13. Garden Room House, private house, a retirement garden room for tea, books, and watching the garden, in fictional Rowan Vale.
14. Billiard Hall House, private house, a family home inside a former eighteen-seventies billiard hall, in fictional Betchcombe.

Slider motion: changing project translates the image strip by one stage width over nine hundred milliseconds with a shared soft curve; use easeOutExpo. Images enter from translateX equal to the stage width to zero over two thousand milliseconds, staggered fifty milliseconds per image, while fading from opacity nought point nought nought one to one over three hundred milliseconds easeInSine with the same stagger. Hovering the active image scales it to one point two over one thousand two hundred milliseconds; neighbouring images sit at one point nought nine; leaving returns scale to one over one thousand milliseconds. A swipe or drag advances or retreats by direction. The stage also has a canvas layer in the source, with WebGL present in the bundles, suggesting a distortion or displacement effect on image change; its parameters were not captured, so implement a clean crossfade-plus-translate and record the canvas effect as not observed rather than inventing shader values. Project titles are absolutely positioned at vertical centre on desktop and hidden until their slide is active; on mobile, title, description, and location stack beneath the image.

## §6 Facts

A facts section, width sixty-six point two five rem centred, vertical padding twelve point five rem top and six point two five rem bottom, mobile full width with fifty-five-pixel padding. Three facts, each with a top separator hairline, a huge serif numeral, a small sans title, and a bottom separator: two hundred and fourteen, Projects; ten, Countries worked in; two, Office dogs, with the third numeral written as a figure two in the build and the caption kept playful. Numerals are one hundred and twenty-five pixels desktop, seventy-five mobile, with top padding two point one two five rem desktop and one point one eight seven five rem mobile. A quiet link beneath reads learn more about us, with colour transitioning over three hundred milliseconds on hover. Whether the numerals count up on entry was not captured; implement a gentle count-up over one thousand two hundred milliseconds easeOutExpo only if it can be disabled under reduced motion, and label it as a build choice, not a measured behaviour. Safer still: present the final numerals with the standard fade, and note the count-up as optional.

## §7 Journal

A journal section on testimonial grey #eeeeee, column flex, centred, padding three point one two five rem top and seven point one eight seven five rem bottom, overflow hidden, mobile padding three point one two five rem vertical. A small uppercase label reads Journal, then a two-line serif heading: Our latest news, set very large with tight leading. Below, a row or rail of journal image placeholders with captions such as Planning a garden room, Brick and flint details, Daylight in deep plans, and Working with protected land, each linking to a journal address at hartfell.example mid-sentence in any surrounding prose. Hovering a journal image scales it from one to one point nought eight over one thousand milliseconds easeOutExpo; this hover value is a build choice in the spirit of the project hover, not a measured value, and must be labelled as such in code. Next and previous text buttons, lowercase, sit near the rail, matching the source's quiet next and prev labels.

## §8 Footer

The footer is white, column flex, centred, padding eight point seven five rem top and four point six eight seven five rem bottom, position relative. A contact call to action, three centred serif lines, reads: Let's create beautiful spaces together, followed by a smaller sans line, Get in touch, linking to hello@hartfell.example inside the link label so the address never ends a sentence. The call to action has a bottom margin of six point eight seven five rem on desktop and none on mobile, with a slight negative left offset on desktop for optical centring. Beneath, a navigation row repeats Projects, About, Journal, Contact. A social row lists Twitter, LinkedIn, Instagram, and Facebook as text links to .example addresses. A credits line in grey #b8b8b8 carries the year two thousand and twenty-six, the practice name, and a privacy link; credit links transition colour over two hundred milliseconds on hover. No address, no telephone number, and no real social profile appears anywhere.

## §8A Motion Table

| Trigger | Element and property | From to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|
| Page load | Curtain background colour | white to grey state | 1000ms, delay 0ms | ease | CDP rendered |
| Loader complete | Fixed navigation opacity | 0.001 to 1 | 500ms | ease-in | CDP rendered and CSS measured |
| Route change | Progress bar width and opacity | 0 to full, then fade | 100ms width, 400ms opacity | ease | CSS measured |
| Hover | Navigation and text links colour | black to accent blue #5e8cff | 300ms | ease | CSS measured |
| Hover | Split-letter heading spans colour | black to accent | 200ms | ease | CSS measured |
| Film playing | Mute button opacity | 0.001 to 1 | 400ms | ease-out | CSS measured |
| Click play | Hero film layer translateY and opacity | 100px and 0 to 0 and 1, translateX negative 50 percent held | 1200ms rise, 400ms fade delayed 200ms | easeOutExpo and easeInSine | JS literal, film not operated live |
| Click play and close | Film volume value | 0 to 0.4 and back to 0 | 1200ms each way | linear | JS literal |
| Film opens | Close button scale and icon rotate | 0 to 1, negative 360deg to 0 | 200ms scale, 1000ms rotate, both delayed 400ms | easeOutSine and shared soft curve | JS literal |
| Hover close icon | Icon rotate | 0 to 360deg, leave to 720deg then reset | 1000ms | shared soft curve | JS literal |
| Click close | Hero film opacity, close button scale | 1 to 0, 1 to 0 delayed 200ms | 400ms, 200ms | easeOutSine | JS literal |
| Statement entry | Inline image clip-path circle | 15 percent to 100 percent | 600ms, delay 300ms plus 100ms per image | easeInOutSine | JS literal |
| Statement entry | Inline image translate | 50 percent or negative 50 percent across, 20 percent down, to rest | 1200ms, delay 100ms per image | shared curve, build uses easeOutExpo | JS literal, curve unresolved |
| Project change | Image strip translateX | current stage to next stage width | 900ms | shared soft curve, build uses easeOutExpo | JS literal |
| Project images enter | Image translateX and opacity | stage width and 0.001 to 0 and 1 | 2000ms translate, 300ms fade, stagger 50ms per image | shared curve and easeInSine | JS literal |
| Hover project image | Image scale | active 1 to 1.2, neighbours 1.09, leave to 1 | 1200ms in, 1000ms out | shared soft curve | JS literal |
| Project change | Arrow translateX and opacity out | 0 to 40px in direction, opacity to 0.001 | 175ms move, 125ms fade | linear and easeOutSine | JS literal |
| Project change | Arrow translateX and opacity in | 100px opposite side to 0, opacity to 1 | 700ms move, 300ms fade, starting at 175ms | easeOutExpo and easeInSine | JS literal |
| Hover arrow | Arrow stretch translateX | rest to extended | 700ms | shared soft curve | JS literal |
| Hover footer credits | Credit link colour | #b8b8b8 to black | 200ms | ease | CSS measured |
| Not observed | Canvas or WebGL image distortion on project change | not recorded | not recorded | not recorded | Not observed, clean crossfade fallback |
| Not observed | Loader letter choreography and curtain lift timing | not recorded beyond curtain colour | not recorded | not recorded | Not observed, restrained build version |
| Not observed | Custom cursor scale curve and lerp factor | not recorded | not recorded | not recorded | Not observed, approximation labelled in code |
| Not observed | Fact numeral count-up | not recorded | not recorded | not recorded | Not observed, optional build choice |

Library note: the script bundles use an anime-style tween API with targets, duration, delay functions, and named easings such as easeOutExpo, easeInSine, easeOutSine, and easeInOutSine, plus timeline sequencing for the arrows. No GSAP, scroll-trigger, smooth-scroll, or slider library name was verified in the bundles, so do not claim one. A free alternative is the anime.js library itself, or native Web Animations with equivalent cubic-bezier approximations, provided durations, delays, and staggers match the table. Canvas and WebGL code is present in the bundles, but its visual parameters were not captured.

Reduced-motion fallback, added by the build because none was found in the source CSS: skip the loader animation and curtain transition, show navigation immediately, disable the custom cursor, present the hero film layer without rise or fade, show statement images fully clipped-in at rest, change projects instantly with no strip travel or hover scale, keep arrows static, and present fact numerals at final values. All content remains reachable and readable.

## Responsive

The dominant breakpoint is one thousand and twenty-three pixels maximum width, with thirty-two rules beneath it, plus minor steps at one thousand two hundred and seventy-nine and one thousand four hundred and thirty-nine. Below the main breakpoint: header height ninety pixels, outside gutter twenty-seven pixels, heading two thirty pixels, heading three sixteen pixels, statement text twenty-four pixels with the section pulled full-width, projects padding fifty-five pixels vertical, facts full width with seventy-five-pixel numerals, journal padding fifty pixels vertical, footer call-to-action bottom margin removed. The captured mobile heading size was thirty-two pixels with no horizontal overflow at three hundred and ninety by eight hundred and forty-four; the build must match that with no sideways scroll. Project title, description, and location stack under the image on mobile instead of floating at vertical centre. The custom cursor and hover scales are disabled on coarse pointers. Touch swipe on the project stage advances and retreats, and arrow buttons remain at least forty-four-pixel targets.

## What does not exist

- No pricing, no fees table, no booking or consultation form on the homepage; contact is a link only.
- No testimonial carousel despite the testimonial grey token, no client logo strip, no awards marquee, and no newsletter signup.
- No dark mode, no theme toggle, and no language switcher in the captured document.
- No video in the fetched homepage markup; the hero film is a script-driven player layer, so the build uses a labelled placeholder unless real fictional film is supplied.
- No real project names, real places, real social profiles, or real contact details; everything is fictional.
- About, projects index, journal index, and contact pages are out of scope; build the homepage only.

## Build

Build a single static page with semantic HTML, one stylesheet using the custom properties in the palette section, and a small script for the loader and curtain, navigation reveal, hero film placeholder state, statement image reveals, project slider with arrows and swipe, and the custom cursor on fine pointers. Use an anime-style tween helper or native Web Animations matching the table exactly. Keep the fourteen projects as data in the script so title, category, description, location, and placeholder tint change together. Ensure the page is complete with scripts disabled: navigation visible, statement readable, first project shown with its text, facts and journal present, footer links working. Write copy exactly as specified, with fictional names throughout.

## Verify

- Header fences present, fictional title, real source address only in the header, valid site type, at most five tags on one comma-separated line.
- Search the finished page for every real practice, project, place, and person name from the source and confirm zero hits outside the source address, including uppercase and lowercase address forms.
- Confirm no currency symbol, no currency code, and no bare sentence ending in an .example address.
- Measure the curtain colour transition at one thousand milliseconds and navigation fade at five hundred milliseconds in a rendered capture; check slider, arrow, and statement timings against the script-literal values in the table.
- Check three hundred and ninety by eight hundred and forty-four for a thirty-two-pixel heading and zero horizontal overflow.
- Toggle reduced motion and confirm instant project changes, no cursor, no curtain delay, and fully visible content.
- Tab through the page: navigation links, play invitation, project arrows, journal links, and footer links all reachable with visible focus.
