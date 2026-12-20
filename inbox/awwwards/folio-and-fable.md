---
title: Folio & Fable
sourceUrl: https://www.collection.industries/en
siteType: Agency & Studio
author: tole
tags: design-studio, serif-headline, crest-emblem, project-grid, clients-wall
---

# Folio & Fable

## Role

You are a front-end developer building the website of Folio & Fable, a design studio that presents itself with a straight face and a wink. The site has two views in one build. The homepage opens on an almost empty white hero with a small gold crest in the centre and a huge serif headline split across the bottom, then runs through three full-screen featured projects in sequence, a three-column grid of twenty-one project photographs, and a clients section crowned by a huge sign-off line, closing with a thin footer strip. The second view, the About page, inverts everything: a black page carrying very large, very dark serif statement lines, left-aligned and repeated several times, a single city name, and the same footer strip. There is no shop, checkout, account system, blog, or working contact form in the build; the contact and menu overlays that exist behind the scenes are not built, because their contents were never recorded.

## Goal

The site should feel like a printed annual report that learned to move: white ground, black type, one small gold crest doing all the branding work, and enormous elegant serif headlines carrying the personality. The copy is dry and pleased with itself — every project gets a one-line boast in sentence case above its name in spaced capitals, and the grid escalates one joke about making waves eight times in a row without blinking. Motion is restrained and theatrical rather than busy: on load the header settles down, the crest scales up from nothing, and the hero headline rises into place; photographs fade in as they arrive; hovering a grid tile reveals its title over the image behind a soft white glow. Everything else is still, and the About page is deliberately hard to read, dark grey on black, like a whisper in a dark room.

## Rules

- Use only the fictional studio name, client names, project names, city, and copy written in this prompt. Invent no further clients, projects, people, or contact details.
- No measured hex colour values are asserted for this site, so the palette is described in words only. Set colours as named colour words or as black or white at partial opacity; do not add hex values anywhere, including shadows, gradients, borders, and placeholder fills.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state, or change it instantly, with no invented timing.
- The navigation words "Work", "Contact", and "Español" are static, inert labels; their destinations were not recorded, so they lead nowhere. Only "About" does anything: it opens the About view, and the footer strip there returns the visitor to the homepage view.
- The contact overlay and the menu overlay are not built. Their opening and closing motion was recorded, but their contents were never recorded, so no card, form, menu list, or contact detail is invented to fill them. "Let's talk" is an inert label.
- Every project photograph is a labelled placeholder box. No real media is loaded.
- Respect reduced-motion preferences: under reduced motion the header, crest, and hero headline rest settled and fully readable, photographs appear without fading, and the grid title reveal is instant.
- No banner, chat widget, award badge, or consent prompt appears anywhere on either view.

# Replica Specification

## §1 Palette and type

No hex values are asserted: the measured stylesheet pass found no distinct non-grey hex value it could assign with confidence, so every colour below is described in words only and must be set as a named colour word or as black or white at partial opacity.

- White: the homepage ground, from the empty hero through the clients section and footer strip.
- Black: the homepage text — headline, project titles, client names, navigation, and footer.
- Gold or tan: the small crest emblem in the centre of the hero, and the same crest repeated in the centre of the clients section. It is the only warm colour in the interface itself.
- Full colour inside the photographs only: white snow around a dark snow vehicle, black poster grounds with red and yellow poster art, and a wall of festival posters. Placeholder boxes may use flat named-colour fields in muted tones to suggest these, never new hex values.
- Black ground with very dark grey text: the About page, where the large serif statement lines sit barely above the background, hard to read by design.
- A soft white glow or blur behind the revealed title on a hovered grid tile.

Typography by character only, never by name. Two voices carry the whole site. The display voice is a large, elegant, high-contrast serif with wide letter spacing: the hero headline, the featured project titles, the revealed grid titles, the huge sign-off line, and the About page statement. The quiet voice is a small, plain sans-serif: navigation words, the "Clients" label, and the footer strip. Project boasts are set in the serif at a modest size in sentence case, sitting above the project name in spaced capitals. Nothing is set in a monospace face, and italics do not appear in the visible design.

## Header and navigation

A slim header sits at the top of both views, carrying four plain text links in the small sans-serif, in this exact order: "Work", "About", "Contact", "Español". On the homepage the header rests over the white hero so quietly that its on-screen appearance could not be confirmed beyond its presence and order; build it as plain black text links with no bar, border, shadow, or background fill. A small crest mark sits at the centre of the header area. On load at desktop width the header inner settles downward into place over 600 ms, travelling from roughly 36 px above its resting position, with the easing given in the motion table; at mobile width no such header movement was recorded, so the header simply rests in place. Only "About" responds, opening the About view instantly. "Work", "Contact", and "Español" are inert. No dropdown, underline animation, or hover fill was recorded for these links, so none is built.

## Hero

The homepage hero is a full viewport of white with almost nothing in it. In the centre sits the small gold crest emblem, alone. Across the bottom, split over the width of the screen, stands the huge headline in the spaced serif, reading exactly: "THE MAKERS' MAKERS". On load the page opens nearly blank and the composition assembles in a short, confident sequence: the crest scales up from nothing to full size over 800 ms with no delay, and the headline rises into place from about 100 px below its resting position over 600 ms after a 600 ms delay, both with the same easing curve given in the motion table. The whole entrance is finished in a little over a second; there is no slow multi-second drift. After the entrance everything rests perfectly still — no loop, pulse, or idle movement was recorded in the hero. Choosing the centre of the header was recorded to replay this entrance once behind a page wipe, with the crest and headline delays stretched to 1400 ms; that replay is recorded in the motion table but is not built, and the hero entrance plays once on load only.

## Featured projects

Below the hero, three featured projects follow in sequence, each taking over the full screen in turn as the visitor scrolls, with a large photograph and a centred title block: a one-line boast in sentence case above the project name in spaced capitals. In the original the sequence is pinned to the scroll, each project replacing the last as the page moves; that scroll-tied behaviour was observed but its timing was never recorded, so in the build the three projects are stacked as three full-screen sections in final visible state, in this exact order:

1. "We had a lot of fun with it." above "NORTHSLED" — placeholder: a snow vehicle standing in deep white snow.
2. "Laying down the law, in style." above "HARBOUR OPERA" — placeholder: three opera posters side by side on a black ground, in red and yellow.
3. "We went big for small crowds." above "LANTERN FILM FESTIVAL" — placeholder: a wall covered edge to edge with festival posters.

Each photograph fades in from transparent over 300 ms with the easing in the motion table as it arrives. The title block is centred over or beneath the photograph in black serif type. No arrows, counters, progress marks, or captions beyond the boast and name were recorded, so none are built.

## All projects grid

After the featured sequence comes the full archive: a three-column grid of project photographs, twenty-one tiles in all, with no heading above it beyond the grid itself. At rest the tiles show photographs only, no titles. Hovering or focusing a tile reveals that project's boast and name in large serif type over the photograph, with a soft white glow or blur behind the text so it stays readable; the other tiles keep showing no title. The reveal was observed to be fast, under half a second, but its exact timing was not recorded, so in the build the title appears and disappears instantly with no timed transition. Each photograph fades in over 300 ms as it arrives, as in the featured sequence. The twenty-one projects, in this exact order, boast first and name second, each tile a labelled placeholder box describing its photograph:

1. "We had a lot of fun with it." / "NORTHSLED"
2. "We opened an embassy for night owls." / "NIGHTCAP CLUB"
3. "Laying down the law, in style." / "HARBOUR OPERA"
4. "We went big for small crowds." / "LANTERN FILM FESTIVAL"
5. "We made a brand that floats." / "STILLWATER SPA"
6. "We went beyond the screen." / "ORBITAL TV"
7. "We reinvented a 35-year-old brand." / "MERIDIAN ENGINEERING"
8. "We made the office work." / "THE WORKSHOP"
9. "We played with light." / "GLOWWORKS"
10. "We created a new identity." / "KESTREL BUSINESS SCHOOL"
11. "We stitched a new mark." / "MAISON PLUME"
12. "We built a new home." / "THE GLASSHOUSE"
13. "We opened a can of worms." / "GOLDEN REEL AWARDS"
14. "We made waves." / "THE LIDO"
15. "We made bigger waves." / "THE LIDO 2"
16. "We made waves, again." / "THE LIDO 3"
17. "We made waves, again and again." / "THE LIDO 4"
18. "We made waves, again and again and again." / "THE LIDO 5"
19. "We made waves, again and again and again and again." / "THE LIDO 6"
20. "We made waves, again and again and again and again and again." / "THE LIDO 7"
21. "We made waves, again and again and again and again and again and again." / "THE LIDO 8"

The escalating waves joke is deliberate and must not be tidied, shortened, or varied. Tiles are not links; choosing one does nothing, because no project detail view was recorded.

## Clients

The homepage closes its argument with the clients section. Above it, in the huge spaced serif, stands the sign-off line, reading exactly: "THAT'S A WRAP!" Beneath it sits the small sans-serif label "Clients", and below that the client names in two columns, left and right, with the small gold crest repeated in the centre between them. The fifteen names, in this exact order, distributed across the two columns: "MAISON PLUME", "VELVETINE", "HARBOUR OPERA", "LANTERN FILM FESTIVAL", "ORBITAL TV", "KESTREL BUSINESS SCHOOL", "STILLWATER SPA", "THE GLASSHOUSE", "MERIDIAN ENGINEERING", "THE WORKSHOP", "GLOWWORKS", "GOLDEN REEL AWARDS", "THE LIDO", "NIGHTCAP CLUB", "NORTHSLED". The names are plain text, not logos, and none of them is a link. No counts, testimonials, or logos were recorded, so none are built.

## Footer

A thin footer strip closes the homepage in the small sans-serif, carrying exactly these items: "Let's talk", "Instagram", "Español", "©2026", and "Website by Northlight Studio". "Let's talk" is an inert label; the contact overlay behind it is not built, because its contents were never recorded. "Instagram" and "Español" are likewise inert labels with no recorded destination. Nothing in the footer moves, and no address, email, or telephone number appears anywhere on the site.

## About page

Choosing "About" in the header replaces the homepage with the About view, instantly and with no recorded transition. The page is black from edge to edge. Its heading reads "About us". Below it, very large serif lines in very dark grey, left-aligned and barely legible against the black, repeat the studio statement with growing insistence, in this exact arrangement:

- "We are a design studio based in Kestrel Bay. We are a team of designers, strategists, and makers who believe good design can quietly change the world."
- "We are a team of designers, strategists, and makers who believe good design can quietly change the world. We are a team of designers, strategists, and makers who believe good design can quietly change the world."
- "We are a team of designers, strategists, and makers who believe good design can quietly change the world. We are a team of designers, strategists, and makers who believe good design can quietly change the world. We are a team of designers, strategists, and makers who believe good design can quietly change the world."

Beneath the statement stands the single word "Kestrel Bay". The footer strip on this view carries "Contact", "Let's talk", "Instagram", "Español", "©2026", and "Website by Northlight Studio", and choosing "Contact" or the header returns the visitor to the homepage view. Whether the dark text fades in on arrival could not be verified — it appeared very dark and low-contrast — so in the build the text rests in its final visible state from the start. The low contrast is part of the design and must not be "fixed" into readable white text. No photograph, portrait, team list, or address appears on this view.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling through the full page, hovering visible links, buttons, and cards at each scroll step, and choosing the non-anchor buttons. On desktop, 115 animations were recorded as started and 43 as cancelled; on mobile, 58 were recorded as started and 6 as cancelled. The homepage measured 10190 px tall on desktop and 4273 px tall on mobile. The headline findings against the earlier stylesheet-only table are fourfold. First, the hero entrance is short and fully measured, not the slow multi-second rise the earlier observation suggested: the crest scales up over 800 ms, the headline rises over 600 ms after a 600 ms delay, and the header settles over 600 ms on desktop — the earlier pooled and unresolved stylesheet values resolve into these per-element timings, all sharing one easing curve. Second, photograph fade-ins are real and assigned: image opacity transitions of 300 ms fired 17 times on desktop and 45 times on mobile. Third, the contact overlay, previously only a stylesheet entry, was actually opened and closed on desktop: its card translates and flips in and out over 1000 ms each, the page behind it blurs over 600 ms, and its overlay wipes over 600 ms — but its contents remain unrecorded, so it is still not built. Fourth, the menu overlay opened on mobile, confirming the 2000 ms linear logo rotation from the stylesheet pass, alongside a 600 ms panel movement; its contents are likewise unrecorded and unbuilt. The pinned featured-project scroll sequence and the grid hover reveal produced no distinct timed animation in either capture, so both stay not recorded. The pooled 150 ms and 500 ms stylesheet values never fired in either capture and are assigned to nothing. Counts include repeated firings during scrolling and hovering; timings are identical at both sizes unless stated.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Header settle | Load, desktop only | Header inner | Settles downward into place, sampled travelling from about 36 px above rest to rest | 600 ms | 0 ms | cubic-bezier(0.645, 0.045, 0.355, 1) | Transform only; one iteration | Measured in rendered capture on desktop; not recorded on mobile; built on desktop widths |
| Crest scale-in | Load | Small gold crest in the hero centre | Scales up from nothing to full size; sampling caught the scale travelling from 0 to 1 | 800 ms | 0 ms | cubic-bezier(0.645, 0.045, 0.355, 1) | Transform only; one iteration | Measured in rendered capture on both viewports; built |
| Hero headline rise | Load | Huge headline "THE MAKERS' MAKERS" | Rises into place from about 100 px below its resting position | 600 ms | 600 ms | cubic-bezier(0.645, 0.045, 0.355, 1) | Transform only; one iteration | Measured in rendered capture on both viewports; built |
| Hero entrance replay | Choosing the centre of the header | Crest and hero headline behind a page wipe | Entrance replays with stretched delays: crest 800 ms after 1400 ms, headline 600 ms after 1400 ms; interrupted re-triggers were also recorded as cancelled | 800 ms and 600 ms | 1400 ms | cubic-bezier(0.645, 0.045, 0.355, 1) | Transform only; one iteration | Measured in rendered capture on both viewports; not built, entrance plays once on load |
| Page wipe | Choosing the centre of the header | Full-page transition layer | A wipe position sweeps across the page during the replay | 600 ms | 0 ms | linear | Wipe position only; one iteration | Measured in rendered capture on both viewports; not built |
| Photograph fade-in | Load and scroll arrival | Featured and grid project photographs | Opacity fades from transparent to full; fired 17 times on desktop and 45 times on mobile | 300 ms | 0 ms | cubic-bezier(0.645, 0.045, 0.355, 1) | Opacity only; one iteration | Measured in rendered capture on both viewports; built |
| Grid title reveal | Hover or focus on a grid tile | That tile's boast and name over the photograph | Title appears in large serif type with a soft white glow behind it; other tiles show no title; observed fast, under half a second | Not recorded | Not recorded | Not recorded | Not recorded | Observed, timing not recorded; built as an instant reveal |
| Featured pinned sequence | Scroll | Hero headline and the three featured projects | Each featured project takes over the full screen in turn, tied to scrolling; each change looked slow, roughly a second or more | Not recorded | Not recorded | Not recorded | Not recorded | Observed, timing not recorded; built as a stacked full-screen sequence |
| Unidentified pseudo-element movement | Not recorded | An unnamed pseudo-element, desktop only | Transform movement recorded three times at 300 ms; the element could not be identified | 300 ms | 0 ms | cubic-bezier(0.645, 0.045, 0.355, 1) | Transform only; one iteration | Measured in rendered capture on desktop; not built, element unidentified |
| Contact card entrance | Choosing the contact control, desktop | Contact overlay card and its inner face | Card translates in while its inner face flips in, the flip passing through a quarter point | 1000 ms each | 0 ms | cubic-bezier(0.645, 0.045, 0.355, 1) per keyframe segment inside a linear wrapper | Translate and flip; one iteration each, held at the end state | Measured in rendered capture on desktop; overlay contents not recorded, so not built |
| Contact overlay and page blur | Choosing the contact control, desktop | Contact overlay layer and the page behind it | Overlay wipes in over 600 ms and fades over 300 ms while the page behind blurs over 600 ms; the contact button itself moves over 300 ms after a 300 ms delay | 600 ms, 300 ms, 600 ms | 0 ms, 0 ms, 0 ms | linear | Wipe position, opacity, and filter; one iteration each | Measured in rendered capture on desktop; not built with the overlay |
| Contact overlay opacity drift | Scrolling while the contact overlay stood open, desktop | Contact overlay layer | Repeated short opacity transitions of roughly 83 to 283 ms, sampled between about 0.85 and 0.9 opacity, fired 33 times alongside 41 full 300 ms fades | Roughly 83–283 ms | 0 ms | linear | Opacity only; repeated | Measured in rendered capture on desktop; not built, a side effect of scrolling with the overlay open |
| Contact card exit | Closing the contact overlay, desktop | Contact overlay card and its inner face | Card translates out while its inner face flips out, the flip passing through a three-quarter point; the page blur lifts over 600 ms after a 200 ms delay and the overlay hides after 1000 ms | 1000 ms each | 0 ms | cubic-bezier(0.645, 0.045, 0.355, 1) per keyframe segment inside a linear wrapper | Translate and flip; one iteration each | Measured in rendered capture on desktop; not built with the overlay |
| Menu overlay entrance | Choosing the menu control, mobile | Menu overlay panel, its overlay layer, and its logo icon | Panel moves in over 600 ms, overlay fades over 300 ms, visibility changes over 600 ms, and the logo icon rotates over 2000 ms | 600 ms, 300 ms, 600 ms, 2000 ms | 0 ms | linear for the rotation; the rest not recorded beyond the recorded values | Transform, opacity, visibility, and rotation; one iteration each | Measured in rendered capture on mobile; overlay contents not recorded, so not built |
| About text arrival | Opening the About view | Large dark serif statement lines | Could not be verified; the text appeared very dark and low-contrast, and the About view was not part of the rendered capture | Not recorded | Not recorded | Not recorded | Not recorded | Not verified; built in final visible state |

No other motion exists in the build: no parallax beyond the stacked featured sections, no carousel, marquee, counter animation, image zoom, or idle loop. The kinetic character is one short entrance, photographs fading in, titles appearing under the pointer, and stillness everywhere else.

## Responsive

The homepage was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile, while the earlier observation covered one desktop viewport only and the About view was not captured at either size, so small-screen arrangement beyond the recorded facts below is a build decision. Recorded facts: the page measured 10190 px tall on desktop and 4273 px tall on mobile, so it stays a long scrolling page at both sizes rather than a fixed frame; the crest scale-in of 800 ms, the headline rise of 600 ms after a 600 ms delay, the replay delays of 1400 ms, the 600 ms page wipe, and the 300 ms photograph fade-ins are identical at both sizes; the header settle of 600 ms was recorded on desktop only, so at mobile width the header rests in place with no entrance movement; the contact overlay motion fired on desktop and the menu overlay motion on mobile, and neither overlay is built at any size. Build decisions for narrow screens: keep the header links in the same order in the small sans-serif, allowing them to sit closer together rather than wrapping; keep the crest centred in the hero and let the huge headline wrap across the bottom at a size that still dominates the screen; stack each featured project as a full-screen section with its photograph and centred title block; reduce the all-projects grid from three columns to two, keeping all twenty-one tiles in the same order with the same instant title reveal on tap or focus; keep the sign-off line huge above the clients label, with the fifteen names in two columns and the crest between them, shrinking the type before dropping to one column; let the footer items wrap to a second line in the same order; and keep the About view black with the same dark statement lines at a large size, left-aligned, with the same footer strip. Nothing scrolls horizontally at either size, and every built timing is identical at both sizes.

## What does not exist

- No contact overlay, contact card, or contact form; its motion was recorded but its contents were not, so "Let's talk" and "Contact" render inert.
- No menu overlay or menu list; its motion was recorded on mobile but its contents were not.
- No working "Work" or "Español" destination; those words render inert, and there is no second-language version of the site in the build.
- No project detail views; grid tiles and featured projects lead nowhere.
- No pinned scroll sequence; the three featured projects are stacked full-screen sections, because the scroll-tied timing was not recorded.
- No hero entrance replay and no page wipe; the entrance plays once on load.
- No timed grid title reveal; the title appears and disappears instantly, because its timing was not recorded.
- No real photography or artwork; every image is a labelled placeholder box, and the crest is a simple gold emblem shape, not a reproduced logo.
- No hex colour values anywhere; the palette is named colour words and black or white at partial opacity only.
- No email address, telephone number, postal address, team list, testimonial, or client logo anywhere on either view.
- No banner, chat widget, badge, or consent prompt on either view.
- No readable white text on the About view; the dark grey on black is deliberate and stays.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, and no libraries. Use a generic elegant high-contrast serif stack with wide letter spacing for the display voice and a generic plain sans stack for navigation, labels, and footer, with colours set only as named colour words or black and white at partial opacity — white ground, black text, gold crest, dark grey statement text on a black About view. Lay out the homepage in exact order: the slim header with "Work", "About", "Contact", "Español" and the centred crest mark, settling down over 600 ms at desktop widths; the white hero with the small gold crest scaling up over 800 ms in the centre and "THE MAKERS' MAKERS" rising over 600 ms after a 600 ms delay across the bottom; the three featured projects as stacked full-screen sections — "We had a lot of fun with it." over "NORTHSLED", "Laying down the law, in style." over "HARBOUR OPERA", "We went big for small crowds." over "LANTERN FILM FESTIVAL" — each a labelled placeholder photograph fading in over 300 ms with its centred title block; the three-column all-projects grid of all twenty-one tiles in the exact order and wording given, photographs fading in over 300 ms, titles revealed instantly on hover or focus behind a soft white glow; the clients section with "THAT'S A WRAP!" huge above the "Clients" label, the fifteen names in two columns with the crest between them; and the footer strip with "Let's talk", "Instagram", "Español", "©2026", and "Website by Northlight Studio", all inert. Choosing "About" swaps instantly to the black About view: "About us", the three repeated dark serif statement blocks in their exact wording, "Kestrel Bay", and the footer strip with "Contact" leading back. At mobile widths keep every timing, drop the header settle, reduce the grid to two columns, and let the footer wrap. Under reduced motion, rest the header, crest, and headline settled, show photographs without fading, and keep the title reveal instant.

## Verify

- On load, the crest scales up from nothing over 800 ms and "THE MAKERS' MAKERS" rises into place over 600 ms after a 600 ms delay, finishing in a little over a second, with the header settling over 600 ms at desktop width and resting still at mobile width.
- The header reads "Work", "About", "Contact", "Español" in order, and only "About" responds.
- The three featured projects appear as stacked full-screen sections in order — NORTHSLED, HARBOUR OPERA, LANTERN FILM FESTIVAL — each with its exact boast, a labelled placeholder photograph fading in over 300 ms, and a centred title block.
- The all-projects grid holds twenty-one tiles in the exact order and wording given, including the eight escalating waves entries, with titles hidden at rest and revealed instantly on hover or focus behind a soft white glow.
- The clients section shows "THAT'S A WRAP!" above the "Clients" label, the fifteen names in two columns, and the gold crest between them.
- The footer reads "Let's talk", "Instagram", "Español", "©2026", and "Website by Northlight Studio", and none of it opens anything.
- Choosing "About" shows the black About view instantly: "About us", the three repeated dark grey statement blocks in exact wording, "Kestrel Bay", and the footer strip leading back — with the text deliberately dark on black.
- No contact overlay, menu overlay, banner, consent prompt, working external link, real photograph, or hex colour value appears anywhere, and under reduced motion every entrance rests settled and readable.
