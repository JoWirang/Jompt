---
title: Kiano Veldt
sourceUrl: https://abhayrohit.com/
siteType: Portfolio
author: tole
tags: portfolio, red, chapters, filmstrip, motion
---

# Kiano Veldt

## Role

You are a front-end developer building a portfolio site for Kiano Veldt, a fictional creative product engineer: a strong red hero with giant cream letters and a curved black filmstrip, a cream chapter section about a fictional health product with an illustrated four-room building, a full-screen cream menu, and a dark about view whose huge headline splits around a portrait. Add nothing that is not specified.

## Goal

One self-contained site that reads like a book of chapters. It opens through a cream loading screen onto the red hero, scrolls through a chapter rail into the health-product chapter with its zoomable illustrated building, and offers a full-screen menu and an about view. A small disc-shaped custom cursor with a trailing ring follows the pointer on desktop. All media is labelled placeholder boxes; load nothing external.

## Rules

- Use only the fictional engineer, products, chapters, and copy written in this prompt.
- Keep the hero on its strong red ground with cream lettering, the chapter and menu on cream, and the about view on dark charcoal.
- Motion must follow the measured values in the motion table. Where a duration is marked not recorded, keep that element settled or use a plain state change with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, skip the loader, show the hero letters settled, stop the cursor trail and blinking motifs, and present the building's four rooms without zooming.
- All links point to in-page anchors, to the about view, or to addresses ending in .example. The one contact address is hello@kiano-veldt.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: project film frame" or "Placeholder: portrait beside a dark car".
- A visible motion toggle lets the visitor pause the heavier animation; honour it everywhere, including the cursor and the chapter zoom.

# Replica Specification

## §1 Palette and type

Use exactly these five measured hex values and describe every other colour in words. Do not invent further hex values.

- Strong red `#de3834`: the hero ground and the closing line's ground.
- Cream `#efeade`: the giant hero letters, the tagline, and the chapter and menu grounds.
- Pale cream `#f4efdf`: the loading screen, the pale pill under the contact button, and light panels.
- Near-black ink `#07090d`: the filmstrip, the contact pill, body text on cream, and the cursor disc.
- Mid grey `#919599`: quiet labels, chapter numbers at rest, and hairlines on cream.
- Dark green, described in words only: the large chapter headline and the active room tab.
- Pale blue-grey, described in words only: the illustrated building's walls and room fills.
- Dark charcoal, described in words only: the about view ground.
- Red-orange, described in words only: links on the about view.

Typography by character only: the name and chapter headlines are a huge, bold, plain sans in tight capitals, with display sizes around eleven to twelve percent of the viewport width. The tagline and chapter asides are an italic serif. Labels, chapter numbers, and room tabs are a small typewriter-style monospace with wide spacing, stepping from roughly ten to twelve pixels. Body copy is a clean neutral sans. Corners range from square on the filmstrip frames to generously rounded pills and cards, with radii stepping through roughly twelve, sixteen, twenty-two, and twenty-eight pixels.

## Loading screen

The visit opens on a pale cream screen with a line drawing of a drinking glass and a percentage counting upward; the glass tilts, fills with red, and gains an ice cube as the count climbs, and a small disc motif spins and vibrates while charging, then hands off to the hero with an expanding confirmation ring. Reloading replays the loader. The total counting time is not recorded, so keep the sequence brief and skippable, never present a fixed total as measured, and show the settled hero immediately under reduced motion or when the motion toggle is off. The disc, ring, and handoff pieces use the measured timings in the table.

## Hero

The hero fills the first viewport on the strong red ground. Two lines of giant cream capitals spell "KIANO" over "VELDT", the first line rising into place letter by letter and the second falling in from above, each letter slightly rotated at the start and settling straight, with the second line beginning after the first. At the top right, an italic serif tagline reads "Curious mind. Engineer by craft." A role label reads "Creative Product Engineer" and a status label reads "Open to new work", both in small monospace. Across the middle runs a curved black filmstrip of project frames, each frame a labelled placeholder such as "Placeholder: project film frame", the whole strip settling in from the left on load. Scrolling at first stays on the hero while the filmstrip slides sideways and the giant letters drift at a different speed; that scroll-linked slide has no fixed duration and is marked not recorded. At the bottom left, a short introduction paragraph in cream, for example "I design and build digital products that feel playful on the surface and exact underneath", with an "Email Kiano" link beneath it pointing to hello@kiano-veldt.example. At the top right, a dark "Contact Me" pill sits beside a "Menu" control; hovering or focusing the pill reveals a small pale pill with an arrow beneath it, changing colour at the measured timing. A chapter rail along one edge lists chapters 01 to 07, arriving on load and showing the current chapter as the visitor scrolls.

## Chapter 02: Mendly Health

Below the hero, a cream chapter section numbered 02 presents Mendly Health, a fictional care platform. A large dark-green headline in bold capitals, for example "CARE, ROOM BY ROOM", sits above two short lines: "Sole front-end engineer at Mendly Health." and "Where care begins." The centrepiece is an illustrated four-room building in pale blue-grey, drawn as a labelled placeholder panel, "Placeholder: illustrated four-room building", with four rooms named Member Portal, Care Team, Public Site, and Operations, and a row of room tabs beneath it. Scrolling zooms and pans into the rooms one by one; the active tab switches and its caption changes as each room fills the view, using the measured glide and feedback timings. The building must also read clearly at rest with all four rooms visible, and with reduced motion the tabs simply switch the caption and highlight the chosen room with no zoom. Further chapters exist on the rail beyond chapter 02, but their content is not specified here: represent chapters 03 to 07 only as quiet numbered rail entries and labelled placeholder panels, "Placeholder: later chapter", without inventing their stories.

## Menu

Choosing "Menu" opens a full-screen cream overlay listing Work, About, After Hours, and Contact in large type, with a column of selected fictional projects beside them, a caption that reveals line by line, and a signature-style name whose letters draw in one by one. The overlay's own appearance timing is not recorded, so open it as a plain state change while its caption and signature use the measured timings. Choosing About closes the menu through a diagonal zipper graphic that unzips across the screen before the about view appears, held for the measured duration. The menu is fully keyboard operable, traps focus while open, and closes with the escape key.

## Closing line

After the chapter sections, a closing band on the strong red ground carries one large cream line: "Let's make it work." Its exact placement in the scroll order beyond following the chapters is not recorded; keep it as the final band before the about view is offered.

## About view

The about view is dark charcoal. A huge cream headline in bold capitals splits around a portrait placeholder, "Placeholder: portrait beside a dark car under trees", for example "SERIOUS" on one side of the portrait and "ABOUT PLAY" on the other, with a small monospace eyebrow above it and red-orange links below. The headline words glide in from below with a slight rotation, the portrait rises while its window unclips, and on scroll the headline departs diagonally while project images drift inside their frames at a slight scale. Lower about sections for practice areas, career history, recognition, and contact are not specified here; end the view after the hero block and its links rather than inventing them.

## Custom cursor

On devices with a fine pointer, a small dark disc cursor with a motif, an inscription ring, and a trailing ring follows the pointer. The disc, its content, the motif, and the trail each settle at their own measured timings, and hovering interactive elements changes the disc's border, shadow, and content colours. The cursor never replaces the visible focus state, and touch devices use no custom cursor.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. Delays and staggers are part of the effect where listed. Scroll-linked rows have no fixed total and must be scrubbed with scroll position.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Loader disc | Disc spins through five full turns while charging, with a small vibration | 1350 ms | cubic-bezier(0.55, 0, 0.85, 0.5) spin, linear vibration |
| Load | Loader wire | Wire fades between two opacities | 600 ms | not recorded |
| Release | Loader confirmation ring | Ring expands and fades, after a 1000 ms delay on release | 700 ms | cubic-bezier(0.2, 0.65, 0.3, 1) |
| Release | Loader graphic and button | Graphic fades and shrinks as the button takes its place | 550 ms | not recorded |
| Load | Loader percentage and glass | Percentage counts while the glass tilts and fills | not recorded | not recorded |
| Load | Hero first line letters | Letters rise from below a mask, rotating straight, delays 280 ms to 620 ms in 85 ms steps | 1150 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Load | Hero second line letters | Letters fall from above a mask, rotating straight, delays 640 ms to 980 ms in 85 ms steps | 1150 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Load | Hero tagline and status copy | Copy fades and slides up 12 px, delays 800 ms and 1300 ms | 800 ms | not recorded |
| Load | Hero introduction paragraph | Copy fades and slides up 12 px after a 1100 ms delay | 1000 ms | not recorded |
| Load | Hero fallback copy | Copy fades and slides up after a 2200 ms delay | 500 ms | not recorded |
| Load | Filmstrip plate | Strip settles in from 28 px to the left | 850 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Load | Chapter rail | Rail fades in from 16 px to the side | 850 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Load | Annulus motif | Ring turns a full circle, held paused at rest | 15000 ms loop, paused | linear |
| Scroll | Hero filmstrip and giant letters | Strip slides sideways while letters drift at a different speed | not recorded, scroll-linked | not recorded |
| Hover or focus | Contact pill and pale arrow pill | Background and text colour change as the pale pill appears | 300 ms | ease |
| Hover | Menu control | Background and text colour change | 300 ms | ease |
| Pointer move | Cursor disc | Disc transform settles; border, shadow, and background colours change | 380 ms transform, 280 ms colours | cubic-bezier(0.2, 0.8, 0.2, 1) transform, ease colours |
| Pointer move | Cursor content and inscription | Content shifts and fades; inscription letters animate in | 280 ms to 300 ms transform, 90 ms to 180 ms opacity, 180 ms inscription | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Pointer move | Cursor trail ring and motif | Trail opacity fades; motif colour and opacity change | 160 ms trail, 250 ms motif | linear trail, ease motif |
| Scroll | Chapter rail cards | Cards shift, fade, and toggle visibility; scroll reveals stagger delays of 0 ms, 22 ms, and 110 ms | 420 ms transform and visibility, 180 ms opacity; 600 ms transform and 260 ms opacity on scroll reveal | cubic-bezier(0.22, 1, 0.36, 1) transform, ease opacity |
| Hover | Chapter rail card image | Image transform and filter change | 850 ms transform, 350 ms filter | cubic-bezier(0.22, 1, 0.36, 1) transform, ease filter |
| Hover | Chapter rail row arrow and link | Arrow shifts and fades; link colour changes | 400 ms arrow transform, 300 ms arrow opacity, 280 ms link colour | cubic-bezier(0.22, 1, 0.36, 1) arrow, ease colour |
| Scroll | Chapter drawer and panel | Drawer surface shifts and fades on desktop; panel does the same on mobile | 420 ms desktop, 500 ms mobile transform and visibility, 180 ms opacity | cubic-bezier(0.22, 1, 0.36, 1) transform, ease opacity |
| Scroll | Reveal lines in later chapters | Lines rise into place with delays staggered from 95 ms to 170 ms | 650 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Scroll | Chapter progress marks | Marks transform while their background colour fills | 850 ms transform, 650 ms background | cubic-bezier(0.76, 0, 0.24, 1) transform, ease background |
| Scroll | Mendly Health building viewport | View glides between rooms, opacity dipping at the edges | 1000 ms | linear |
| Scroll | Room tab feedback and caption | Feedback rises 5 px and fades in as the caption changes | 540 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Click | Menu overlay | Full-screen cream overlay appears | not recorded | not recorded |
| Open | Menu caption | Caption lines reveal from below a mask | 800 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Open | Menu signature letters | Letters draw in one by one as the menu settles | 1800 ms | linear |
| Click | Zipper transition to about | Zipper graphic unzips diagonally and holds before the about view | 1800 ms | linear |
| Route change | About view | View fades in and out | 360 ms | not recorded |
| Route change | Editorial pages and media | Page slides and fades with a 60 ms delay in; media fades with an 80 ms delay in | 640 ms page in, 240 ms page out, 440 ms media in, 360 ms media out | cubic-bezier(0.16, 1, 0.3, 1) in, cubic-bezier(0.4, 0, 1, 1) out |
| Load | About headline words | Words glide up from below a mask, rotating straight | 1050 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Load | About portrait and its window | Portrait rises 26 px while the image window unclips from a 10 percent inset | 1200 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Load | About eyebrow | Eyebrow fades and rises 20 px after a 60 ms delay | 850 ms | not recorded |
| Scroll | About headline | Headline departs diagonally by 28 px and 30 px | not recorded, scroll-linked | linear |
| Scroll | About project images | Images drift vertically inside their frames at 1.06 scale | not recorded, scroll-linked | linear |
| Scroll | Cover sheet axis and copy | Axis turns from minus 25 degrees to 25 degrees, scaling 0.94 to 1.06; copy glides 22 px each way | not recorded, scroll-linked | linear |
| Load | Chapter type glyphs | Glyphs arrive rising, tilting in three dimensions, and rotating straight | 850 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Load | Reader headline type | Type slides up from below a mask | 850 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Load | Captions | Captions fade and rise 4 px | 250 ms | not recorded |
| Auto | Sleep meter motif | Meter blinks and pulses its ring, with a short shake repeated three times | 2698 ms blink and pulse loop, 600 ms shake | ease-in-out |

## Responsive

The design was rendered and measured at a desktop viewport of 1440 by 900 and at a mobile viewport of 390 by 844, and the page ran to a very long scroll at both sizes, confirming the chapter structure. The hero letter entrance, copy entrances, contact and menu colour changes, chapter progress marks, and rail behaviour were all observed in rendered form on mobile as well as desktop, so those behaviours must exist on small screens, with hover treated as a tap or focus state and the custom cursor omitted. On mobile the chapter panel uses the 500 ms variant in the table and the motion toggle and menu control stay reachable at the edges. Measured stylesheet variants cover coarse pointers, hover-capable and hover-less devices, and short landscape heights near 500 px and 540 px. Below desktop widths, keep the giant letters cropped rather than small, let the filmstrip run edge to edge, stack the introduction under the strip, and keep the four room tabs in one scrollable row. Exact mobile spacing, rail placement, and building zoom framing beyond those observations were not verified; make conservative choices that preserve the order and hierarchy above, and do not claim pixel-level mobile fidelity.

## What does not exist

- No detailed content for chapters 03 to 07; they appear only as rail entries and labelled placeholder panels.
- No lower about sections beyond the hero block and its links.
- No light theme for the about view and no theme switch.
- No shop, pricing table, booking flow, or account area.
- No real photography, video, logos, or external media; labelled placeholders only.
- No invented timings for the loader total, the hero scroll slide, the menu overlay appearance, or the scroll-linked rows.
- No additional chapters, rooms, or menu items beyond the fictional sets above.

## Build

One self-contained site with semantic landmarks and sections in the stated order. Custom properties for the five measured hex values and the described colours, fluid display type, and transform and opacity for all animation. Hero letters as masked spans with the stated delays; filmstrip and building zoom as scroll-driven state with a settled fallback; menu as a focus-trapped overlay; zipper as a diagonal graphic held for the measured duration; cursor disc only for fine pointers; a working motion toggle and reduced-motion support throughout; visible focus states and real labels on every control.

## Verify

Check the finished site against this prompt: red hero with the two letter lines rising and falling at 1150 ms with the stated delay ranges; curved black filmstrip settling in 850 ms; contact pill changing colour in 300 ms with its pale arrow pill; cream chapter 02 with the four-room building, room tabs, 1000 ms glide, and 540 ms caption feedback; menu caption revealing in 800 ms and signature letters drawing over 1800 ms; zipper holding 1800 ms into the dark about view; cursor disc settling at the measured timings on desktop and absent on touch; loader skippable and absent under reduced motion; no external media, no real names, and no addresses other than .example; and a 390 px wide layout with no horizontal scrolling and every section still reachable in order.
