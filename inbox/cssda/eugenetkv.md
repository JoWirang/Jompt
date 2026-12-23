---
title: Ronan Kestrel — Visual and Interaction Designer, a Dark Gallery in Motion
sourceUrl: https://eugenetkv.com/
siteType: Portfolio
author: agot
tags: dark portfolio gallery, character roll headline, canvas project field, lights toggle, mono labels
---

# Ronan Kestrel — Visual and Interaction Designer, a Dark Gallery in Motion

## Role

You are a senior front-end engineer building a single-viewport portfolio homepage for Ronan Kestrel, a fictional visual and interaction designer. The mood is near-black, quiet, and precise: a fixed mono-spaced header with the designer name, role, availability line, a live clock placeholder, two navigation links, a lights toggle, and a sound toggle; a full-screen canvas project field behind everything; enormous rolling character type that rises letter by letter; small mono index and counter labels in the corners; and a menu overlay with huge links. You care about exact measured motion, honest labelling of which timings were recorded in a rendered browser session and which were read from served code, and never inventing a section, control, or state the reference does not have.

## Goal

Build one self-contained page that recreates the reference homepage structure and behaviour: a fixed header row with an invented designer name at the left, an invented role line, an invented availability line, a clock readout, two invented navigation links, a lights-off toggle, and a sound-off toggle with a small equaliser mark; a full-viewport canvas field carrying invented project plates as labelled placeholder panels that drift and respond to drag; a giant headline whose characters roll upward in a staggered cascade on load; corner mono labels showing an invented project index, a frame counter, and a progress readout; a project-information panel that can open over the field with invented service chips, a description, and previous and next controls; a full-screen menu overlay with three huge invented links, social links, the same lights and sound toggles, and an email action; and a light theme reached through the lights toggle that swaps the near-black ground for a mid-grey paper ground. All copy, names, organisations, projects, and links in your build are invented for Ronan Kestrel. Every project image, plate, and moving surface is a labelled placeholder panel or a locally drawn canvas mock, never a copied or hotlinked asset.

## Rules

- Invent every word of visible copy. Do not reuse any real person name, client name, project name, organisation name, place name, slogan, statistic, or sentence from the reference. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use placeholder boxes with short text labels for every image and project plate. The served homepage contains no image element and no video element, but four canvas elements; the rendered session likewise showed zero images, zero video elements, and four canvases. In your build the project field is a locally drawn canvas of labelled placeholder plates, and any moving thumbnail becomes a labelled silent looping clip placeholder with a locally drawn surface and no real footage. Do not hotlink any media file, and do not imitate any real organisation, product interface, person, or place inside a placeholder.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence; for example, write to hello@ronankestrel.example for a project enquiry. Include no telephone number, no postal address, and no amount of money anywhere on the page. Prices, deal values, and budgets, if mentioned at all, are described in words only.
- Motion values in section 8A are measured, not decorative guesses. Implement them as written, including durations in milliseconds, delays, staggers, scroll triggers, and easing curves. Rows labelled CDP rendered were recorded while a headless browser loaded the page with media blocked, waited, and scrolled in steps, recording the transitions the browser actually started. Rows labelled CSS-measured or JS-literal were read from served code and were not all triggered in that session, so implement them faithfully and label them untriggered in your own notes.
- Honest evidence note for the builder: this specification was assembled from a fetched homepage of about ninety-two kilobytes with about sixty-one kilobytes of inline styles across eight style blocks and no external stylesheet, plus two own script bundles of about seventy-two and one hundred and sixty-eight kilobytes, plus a rendered capture session that navigated with a commit wait, blocked image, media, and font requests so the heavy canvas field could settle, waited nine seconds, and scrolled in four steps. Two earlier capture attempts with a full load wait and with a document-content-loaded wait plus hovering timed out before finishing, which is itself evidence of how heavy the field is; the successful commit-wait session recorded two hundred and eighty-five animation events. Of those, one five-hundred-millisecond linear grain animation and four linear equaliser-bar animations between eight hundred and fourteen hundred milliseconds are decorative texture and sound-mark artefacts and are excluded from the genuine count, leaving two hundred and eighty genuine transition events: two hundred and thirty-nine character-roll transform transitions at eight hundred milliseconds, twenty-two word-rise transforms at seven hundred milliseconds, nine colour transitions at six hundred milliseconds, four opacity fades at nine hundred milliseconds, four at four hundred milliseconds, one at eight hundred milliseconds, and one at five hundred milliseconds. No consent banner, loader spinner, media player, or skeleton produced any counted event. The desktop viewport was nineteen-twenty by one thousand pixels and the page is a single fixed viewport one thousand pixels tall with no document scroll; the rendered body ground was rgb(11, 11, 11), body text rgb(236, 236, 232), and the accessible heading computed at twenty-four pixels in the mono face. The mobile pass at three hundred and ninety by eight-hundred and forty-four pixels reported no horizontal overflow, a heading size of twenty-four pixels, and a body height of eight-hundred and forty-four pixels, again one fixed viewport. No navigation link was followed, the menu overlay was not opened, the project-information panel was not opened, and neither toggle was flipped in the successful session, so those states are specified from served code and labelled untriggered. No live interactive browser observation was available for this specification; every claim comes from fetched code or the headless rendered capture described here.
- The reference declares eleven reduced-motion blocks that collapse transitions, stop the grain and equaliser animations, and force reveal elements to their final states. Reproduce that behaviour exactly: final states immediately, no character roll, no grain drift, no equaliser movement, and every link, toggle, and button still reachable and operable.
- Keep the page self-contained: one HTML document, inline or bundled styles and scripts, no external asset files, no tracking, no analytics, and no network calls at runtime. The canvas field draws invented plates locally, the clock reads local time only, and the sound toggle is a visual state only that plays nothing.

# Replica Specification

## §1 Palette and type

The palette is near-black, warm off-white, mid grey paper for the light theme, and one saturated blue accent, counted from the served inline styles and the rendered session. Use these exact values:

- Dark page ground: #0B0B0B, the rendered body background and the dark theme paper token.
- Primary ink on dark: #ECECE8, the rendered body and heading text colour.
- Light theme paper: #B9B9B9, the light theme ground token used when the lights toggle is flipped.
- Ink on light: #0D0D0D, the near-black text token.
- Muted grey: #8F8F8B and #A0A09E for secondary labels, rules, and ghost type.
- Rule grey: #8C8C8A for hairlines; dot grey #A9A9A9 and ghost grey #A2A2A0 for field marks.
- Blue accent: #133DFB, with deep blue #0626B8 for pressed or deep states and white #FFFFFF on the accent.
- Secondary blue found in the styles: #3A5CFF with #1E3BD6 as its companion; reserve these for small marks only.
- Availability green: #12B851, used sparingly for the available dot.
- Raised dark panels: #2A2B29, #232422, and #2C2D2B for chips and panel grounds on dark.

Type is two voices. The display voice is a grotesque sans stack declared in the styles, falling back through Helvetica-style faces to Arial; in your build use a locally available grotesque stack and never load a font file. The label voice is a mono stack declared as IBM Plex Mono with ui-monospace, SFMono-Regular, and Menlo fallbacks; that mono face is the rendered body font, and the accessible heading computed at twenty-four pixels in it. Header labels, counters, index marks, chips, and toggles are all small mono, uppercase, with wide letter spacing. The giant rolling headline and the menu links use the grotesque voice at viewport scale. Layout tokens from the styles: page margin forty pixels, gutter twenty-four pixels, twelve columns, header top offset seventy-six pixels, and a call-to-action height of sixty-four pixels. Keep those tokens as CSS custom properties with the same values.

## §2 Header

A fixed header row spans the viewport at the top, mono uppercase labels throughout. From the left: the invented designer name as a home link, the invented role line, an invented availability line with the green dot, a clock readout showing hours, minutes, and seconds separated by colons, then two navigation links for invented approach and contact pages, a lights toggle labelled for turning lights off or on, and a sound toggle labelled for turning sound off or on with a tiny equaliser of vertical bars beside it. Navigation links carry a hover state where a small mark fades in before the label; that mark transition is measured in section 8A. The header fades in as one piece on load at nine hundred milliseconds. Nothing in the header wraps; on narrow screens the role and availability lines hide first, then the clock, keeping name, menu access, and toggles.

## §3 Canvas project field

Behind everything sits a full-viewport canvas field of invented project plates. Each plate is a labelled placeholder rectangle with an invented project title, an invented discipline line, and a year, drawn locally on canvas or as absolutely positioned panels if canvas text is impractical, but the visual result must read as a drifting gallery field rather than a grid of cards. The field responds to drag: the served copy includes drag-to-navigate hints, so implement pointer drag panning with inertia, and a tap-to-close hint state for touch. Corner mono labels overlay the field: an index label such as an invented project number over a total, a frame counter, a progress readout out of one hundred, and a playing hint that invites hovering to hold. A film-grain texture sits over the whole viewport at low opacity; in the build draw it as a locally generated noise pattern, never an external image. The field must not scroll the document; the page is one fixed viewport at every size.

## §4 Rolling headline

The giant headline is set in the grotesque voice at viewport scale, split into individual character spans inside overflow-hidden word wrappers. On load each character rolls upward into place with an eight-hundred-millisecond transform transition on cubic-bezier(0.16, 1, 0.3, 1), staggered by roughly fourteen milliseconds per character, with delays in the rendered session running from about seven hundred and fifty to about twelve hundred milliseconds across the cascade. Word wrappers rise at seven hundred milliseconds on the same curve with delays stepping by sixteen milliseconds. The headline words themselves fade at nine hundred milliseconds on cubic-bezier(0.25, 1, 0.5, 1). Invent the headline words; two or three short words are enough. After the cascade settles the headline stays still; hovering a rolling label elsewhere on the page rolls its characters again at five hundred milliseconds, which is the small-label version of the same gesture.

## §5 Project information panel

Opening a project plate raises an information panel over the field. The panel carries an invented project title, service chips, an invented description paragraph, a live-link line with an underline that thickens on hover, and previous and next controls with arrow marks. The panel reveal is a clip and opacity choreography measured in the styles: a custom-property sweep at eight hundred milliseconds opening to eleven hundred milliseconds when active, both on cubic-bezier(0.65, 0, 0.35, 1), with inner lines fading and rising at seven hundred and nine hundred milliseconds on cubic-bezier(0.16, 1, 0.3, 1) after a three-hundred-and-fifty-millisecond delay. A close control and an escape-key hint close the panel. This state was not triggered in the rendered session, so build it from these measured values and label it untriggered in your notes. While the panel is open the header, index, and field labels dim to a lower opacity at three hundred and fifty milliseconds.

## §6 Menu overlay

A menu button opens a full-screen overlay clipped in at eight hundred milliseconds on cubic-bezier(0.76, 0, 0.24, 1). Inside, three huge invented links for home, approach, and contact rise as masked lines at nine hundred milliseconds on cubic-bezier(0.16, 1, 0.3, 1), followed by small social links, a footer line, an availability line, and an email call to action, each fading at six hundred milliseconds with delays of five hundred, six hundred, seven hundred, and seven hundred and fifty milliseconds respectively. The overlay repeats the lights and sound toggles and an email action with an arrow disc that fills on hover at three hundred and fifty milliseconds while its arrow slides at five hundred milliseconds. A close control and an escape hint dismiss it. This state was not triggered in the rendered session; build it from the measured values and label it untriggered.

## §7 Lights and sound toggles

The lights toggle swaps the whole theme: body background and colour transition at five hundred milliseconds on cubic-bezier(0.25, 1, 0.5, 1) between the near-black ground #0B0B0B with #ECECE8 ink and the grey paper #B9B9B9 with #0D0D0D ink. Every label, rule, chip, and plate border must remain legible in both themes, and the choice is visual only with nothing stored. The sound toggle flips its label and starts or stops the equaliser bars; the bars animate height with a four-hundred-and-fifty-millisecond transition on cubic-bezier(0.65, 0, 0.35, 1) and idle keyframe loops between eight hundred and fourteen hundred milliseconds linear in the rendered session. No audio ever plays in the build; the toggle is a labelled visual state, and under reduced motion the bars stand still.

## §8A Motion Table

Trust order for every row: Rendered CDP values first, then CSS-measured values from the served inline styles, then JS-literal values from the served bundles. Library column names the approach the reference uses and a free alternative you may use instead; plain CSS transitions and the Web Animations API are always acceptable free alternatives. Reduced-motion column applies to every row: final state immediately, no roll, no drift, no grain, controls still operable.

| # | Trigger | Element and property, from to | Duration and delay | Easing | Scroll behaviour | Library and free alternative | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Page load | Headline character spans, transform translateY one hundred percent to zero inside masked wrappers | 800ms, delays about 750ms to 1200ms, stagger about 14ms per character, 239 events | cubic-bezier(0.16, 1, 0.3, 1) | Fixed viewport, no scroll | CSS transitions; free alternative Web Animations API | Rendered CDP |
| 2 | Page load | Word wrappers, transform rise into mask | 700ms, delays 0ms to 336ms stepping 16ms, 22 events | cubic-bezier(0.16, 1, 0.3, 1) | Fixed viewport | CSS transitions; free alternative WAAPI | Rendered CDP |
| 3 | Page load | Header, index, info, call to action, headline words, opacity zero to one | 900ms, no delay, 4 events in session | cubic-bezier(0.25, 1, 0.5, 1) | Fixed viewport | CSS transitions; free alternative WAAPI | Rendered CDP |
| 4 | Page load | Corner tag labels, opacity zero to one | 400ms, no delay, 4 events | cubic-bezier(0.25, 1, 0.5, 1) | Fixed viewport | CSS transitions | Rendered CDP |
| 5 | Page load | Marquee or field label colour settle | 600ms, 9 events | cubic-bezier(0.25, 1, 0.5, 1) | Fixed viewport | CSS transitions | Rendered CDP |
| 6 | Page load | Preloader veil, opacity one to zero | 800ms, 1 event | cubic-bezier(0.45, 0, 0.55, 1) | Fixed viewport | CSS transitions | Rendered CDP |
| 7 | Theme or state change | Body background and colour between dark and light themes | 500ms, 1 event in session for opacity companion | cubic-bezier(0.25, 1, 0.5, 1) | Fixed viewport | CSS transitions | Rendered CDP plus CSS-measured |
| 8 | Hover on rolling label | Label characters, transform roll | 500ms | cubic-bezier(0.25, 1, 0.5, 1) | Fixed viewport | CSS transitions | CSS-measured, untriggered |
| 9 | Hover on navigation link | Link colour and leading mark opacity | Colour 250ms, mark 180ms | cubic-bezier(0.25, 1, 0.5, 1) | Fixed viewport | CSS transitions | CSS-measured, untriggered |
| 10 | Hover on call to action | Arrow disc background and border, arrow transform slide | Disc 350ms, arrow 500ms | Disc cubic-bezier(0.25, 1, 0.5, 1), arrow cubic-bezier(0.16, 1, 0.3, 1) | Fixed viewport | CSS transitions | CSS-measured, untriggered |
| 11 | Open project panel | Panel custom-property sweep and opacity | Sweep 800ms to 1100ms active, opacity 450ms delay 300ms, then 900ms delay 350ms | cubic-bezier(0.65, 0, 0.35, 1) | Fixed viewport overlay | CSS transitions with registered custom property; free alternative WAAPI clip-path | CSS-measured, untriggered |
| 12 | Open project panel | Panel inner lines, opacity and transform rise | Opacity 700ms, transform 900ms | cubic-bezier(0.16, 1, 0.3, 1) | Fixed viewport overlay | CSS transitions | CSS-measured, untriggered |
| 13 | Open menu | Overlay clip-path reveal | 800ms | cubic-bezier(0.76, 0, 0.24, 1) | Fixed viewport overlay | CSS transitions | CSS-measured, untriggered |
| 14 | Open menu | Menu big links masked rise; small links, footer, availability, email fade | Rise 900ms; fades 600ms delays 500ms, 600ms, 700ms, 750ms | Rise cubic-bezier(0.16, 1, 0.3, 1) | Fixed viewport overlay | CSS transitions | CSS-measured, untriggered |
| 15 | Pointer move | Custom cursor ring width, height, margin, opacity | Size 350ms, opacity 300ms | cubic-bezier(0.16, 1, 0.3, 1) | Follows pointer, no scroll | CSS transitions plus pointer tracking; free alternative WAAPI | CSS-measured, untriggered |
| 16 | Page transition | Veil clip-path and inner line rise | Clip 800ms, line opacity 500ms delay 250ms, transform 800ms delay 200ms | Clip cubic-bezier(0.76, 0, 0.24, 1), line cubic-bezier(0.16, 1, 0.3, 1) | Fixed viewport | CSS transitions | CSS-measured, untriggered |
| 17 | Sound toggle | Equaliser bar height | 450ms transition; idle loops 800ms to 1400ms linear, excluded from genuine count | cubic-bezier(0.65, 0, 0.35, 1) | Fixed viewport | CSS keyframes | CSS-measured plus rendered artefact |
| 18 | Ambient | Film grain shift | 500ms steps of six, infinite; excluded from genuine count | steps(6, end) | Fixed overlay | CSS keyframes; free alternative canvas noise | CSS-measured plus rendered artefact |
| 19 | Script choreography | Field and panel tweens in the served bundle | Durations 250ms, 500ms, 550ms, 600ms, 800ms, 900ms, 1000ms, 1050ms, 1100ms, 1200ms, 1700ms, 2000ms | power1, power2, power3 and expo families in and out variants | Drag and state driven, no document scroll | GSAP-style tweening in the reference; free alternative WAAPI with matching cubic-bezier approximations | JS-literal, untriggered |
| 20 | Crossfade labels | Label crossfade in and out pair | In 450ms delay 80ms, out 300ms | In cubic-bezier(0.25, 1, 0.5, 1), out cubic-bezier(0.5, 0, 0.75, 0) | Fixed viewport | CSS transitions | CSS-measured, untriggered |

Caveats, stated plainly: the successful rendered session blocked image, media, and font requests and used a commit wait because two fuller attempts timed out, so canvas plate imagery was not rendered in that session and plate appearance is specified from served code and class structure only. Hover, menu, panel, and toggle states were not triggered in the successful session; their rows are CSS-measured or JS-literal and must be labelled untriggered in your notes. The character-roll delay range and stagger are read from the recorded delays, which vary slightly per character, so implement a steady fourteen-millisecond stagger rather than copying individual delays. Grain and equaliser loops are decorative artefacts excluded from the genuine event count of two hundred and eighty.

## Responsive

At three hundred and ninety by eight-hundred and forty-four pixels the reference remains one fixed viewport with no horizontal overflow and no document scroll, the accessible heading still twenty-four pixels. Keep the header to name, menu access, and toggles; hide role, availability, and clock lines; shrink the rolling headline to fit the width while keeping the same eight-hundred-millisecond cascade; keep corner counters inside a sixteen-pixel margin; make the project panel and menu overlay full-screen with the same measured timings; and let drag panning work with touch, with the tap-to-close hint replacing the drag hint. Tap targets for toggles, close controls, and previous and next buttons stay at least forty-four pixels. Under reduced motion at any size, every cascade and overlay lands in its final state immediately.

## What does not exist

- No scrolling document, no sections below the fold, and no footer page; the homepage is one fixed viewport.
- No image element and no video element in the served homepage or the rendered session; project imagery lives on canvas plates, which become labelled placeholders in the build.
- No prices, no shop, no checkout, no booking form, and no newsletter field.
- No blog, no article list, no testimonials, and no client logo wall.
- No cookie consent banner produced any event in the rendered session; do not add one.
- No real audio; the sound toggle is a visual state only.
- No account, login, search, or language switcher.

## Build

Build one self-contained HTML document with inline styles and scripts. Structure: a canvas field layer, a grain overlay, a fixed header, corner counter labels, the rolling headline, a project-information panel, a menu overlay, and a custom cursor ring that hides on touch devices. Define the palette and layout tokens as custom properties with the exact values in section 1, including the forty-pixel margin, twenty-four-pixel gutter, twelve columns, seventy-six-pixel header offset, and sixty-four-pixel call-to-action height. Split the headline into character spans in script so the cascade stagger stays even. Implement drag panning on the field with pointer events and simple inertia, plate click to open the panel, previous and next cycling through invented projects, escape to close overlays, and the lights toggle swapping a theme class on the root element. Use plain CSS transitions for every row in section 8A and the Web Animations API only where a registered custom-property sweep is impractical. No external fonts, images, scripts, analytics, or network calls. Every link uses the reserved example domain written mid-sentence, and the email action follows the same rule.

## Verify

- Header of this specification carries the fictional title, the exact sourceUrl, one allowed site type, the author, and five tags on one line; the built page contains none of the reference names, copy, or address.
- Load the page and confirm the character cascade runs at eight hundred milliseconds with a visible per-character stagger, word wrappers at seven hundred milliseconds, and header and counters fading at nine hundred and four hundred milliseconds.
- Flip the lights toggle and confirm the ground moves between #0B0B0B and #B9B9B9 over five hundred milliseconds with legible ink in both themes.
- Open the menu and the project panel and confirm the eight-hundred-millisecond clip reveals and the staggered fades; close both with the close control and the escape key.
- Drag the field with mouse and touch and confirm panning with inertia and no document scroll at desktop and at three hundred and ninety by eight-hundred and forty-four pixels, with no horizontal overflow.
- Enable reduced motion and confirm final states immediately, no roll, no grain movement, no equaliser movement, and all controls operable by keyboard.
- Confirm zero external requests, zero hotlinked media, placeholder labels on every plate, and no telephone number, postal address, or amount of money anywhere.
