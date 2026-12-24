---
title: Quill and Compass — Atlas of Living Tongues
sourceUrl: https://sites.research.google/languages/language-explorer
siteType: Tech & SaaS
author: tole
tags: interactive map, data explorer, dark interface, search, atlas
---

# Quill and Compass — Atlas of Living Tongues

## Role

You are a front-end developer and interaction designer rebuilding a single-screen interactive atlas as a faithful, self-contained replica. Treat the page as a dark, map-first instrument: a full-viewport world view fills the screen, a slim translucent header floats above it, a large centred invitation fades away once the visitor starts exploring, and search, filtering, alphabetical browsing, and a detail panel all happen as overlays on the map rather than as separate pages. Every name, place, dataset, person, count, and line of copy in this specification is fictional and must be used exactly as written here; do not substitute real-world brands, institutions, datasets, or publications.

## Goal

Build one full-viewport page for a fictional atlas called Quill and Compass, which lets anyone wander a world map dotted with thousands of living tongues. The visitor arrives to a brief loading state, then a dark globe-like map with glowing markers, a centred headline inviting them to explore, a search field, and a hint that they can drag the map or use the navigation buttons at the left edge. From there they can search by tongue, country, or region; narrow results with six filter families; browse an A–Z index; open a detail panel for one tongue; read a short world-overview readout in a corner; and open an about overlay and a questions overlay without leaving the map. The feeling is quiet, nocturnal, and cartographic: near-black ground, soft white type, one clear blue for interactive emphasis, and small warm accents on markers and status chips. Motion is slow and atmospheric on entry, then crisp and short for everyday controls. Nothing should bounce, flash, or hurry the visitor.

## Rules

- One screen only. Overlay destinations may point to in-page anchors or to placeholder destinations using the `.example` domain pattern, for example `https://quillandcompass.example/about`. Never use a real domain.
- The only email address allowed is `hello@quillandcompass.example`. No telephone number appears anywhere.
- All imagery is represented by labelled placeholder boxes or by drawn map geometry. The world map itself is a placeholder surface labelled `[Placeholder map: dark world map with glowing tongue markers]`, keeping the pan, zoom, and marker behaviour described below. Do not hotlink photographs, map tiles, or flag images, and do not invent image URLs.
- Use only the measured hex colours listed in §1. Every other colour must be described in words or derived as a transparent tint of those colours.
- Do not name or embed any proprietary typeface. Describe and implement the type character only: a humanist grotesque sans for interface and display text, with a monospace companion for small data labels, codes, and counts.
- Do not add a cookie banner, consent dialog, newsletter pop-up, chat widget, or marketing overlay of any kind.
- Do not add sections, badges, testimonials, partner logos, pricing, awards, or social proof that are not specified here. The only overlays are About, Questions, the filter panel, the alphabetical index, and the tongue detail panel.
- Motion timings must follow §8A exactly. Where §8A says "not recorded", use a restrained default in the same family (a soft ease-in-out fade) and do not present an invented duration as measured fact in comments or copy.
- Respect `prefers-reduced-motion`: stop the ambient gradient drift and rotating glows, disable the entry scale-and-fade choreography, and show every overlay in its final state immediately.
- Keep the page fully usable with keyboard alone: visible focus states, a logical tab order, every overlay closable with Escape, search and filters reachable without dragging the map, and markers reachable through the alphabetical index as an alternative to pointing at the map.
- Sound is off by default and only ever starts after the visitor explicitly turns it on with the header control.

# Replica Specification

## §1 Palette and type

The palette is a night-map palette. The ground is black `#000`, used for the page field, the header bar at reduced opacity over a blur, the filter sheet, and overlay backdrops. Primary type and marker cores are white `#fff`. A clear cartographic blue `#4285f4` is the single interactive accent: the active navigation underline, hover underlines, focus emphasis, selected filter chips, the search field's active edge, and the brightest map markers. Slate `#3c4043` draws hairline borders, inactive chip outlines, panel dividers, and the dimmest landmass shading. Cool grey `#9aa0a6` carries secondary text, placeholder wording, inactive labels, and quiet metadata. Two warm accents appear only in small doses on the map and in status chips: signal red `#d93025` for the most endangered status and a few marker glows, and lantern yellow `#fcc924` for caution-level status and a few marker glows. Everything else — landmass fills, ocean depth, panel translucency, marker halos — is a transparent tint or a soft gradient between these colours, described in words rather than given new hex values. Gradients are allowed only as slow ambient glows behind the search field, the drag hint, and the call-to-action edge; flat UI surfaces stay flat. Shadows are soft and dark, used sparingly to lift floating panels off the map.

Type character: one humanist grotesque sans throughout the interface, in regular and medium weights, with a monospace companion for codes, counts, coordinates, and tiny data labels. The hero headline is large, sentence-case, tightly leaded, and centred. Navigation labels are small and calm, never uppercase. Filter and chip labels are compact medium-weight text. Metadata rows pair a small grey label with a white value, and numeric values use tabular figures so counts align. The alphabetical index uses single capital letters in the grotesque at a comfortable tap size. Body copy inside overlays is a relaxed reading size with generous leading, set in a narrow column. Italic appears only inside quoted example sentences in the detail panel. Underlines belong to the animated navigation treatment in §8A and to inline links inside overlay copy, never as static decoration elsewhere.

Layout character: the map owns the whole viewport and never scrolls away; everything else floats. The header is a slim bar across the top. The hero invitation sits centred in the upper-middle of the screen. Search and filters gather in a centred column beneath it on desktop and in a bottom sheet on mobile. Map navigation buttons stack along the left edge on desktop. A small world-overview readout anchors the bottom-right corner. Corners are generously rounded on panels, sheets, chips, and the search field — pill shapes for chips and search, large soft radii for sheets — while the header bar itself is square-edged.

## §2 Loading state

On first load a plain black loading screen covers the viewport. Centred on it, a small percentage counter climbs from "0%" toward "100%" beside a quiet wordmark reading "Quill and Compass". There is no spinner graphic, no progress bar beyond the counting numeral, and no imagery. When the map is ready, the loading screen fades away and the hero choreography in §4 begins. If assets are instant, the loading state may be skipped entirely rather than flashed. It must never trap keyboard focus, must not block interaction for more than a moment, and must disappear completely for reduced-motion users. Its fade-out timing is recorded in §8A; the counter's own pacing is not recorded.

## §3 Header and navigation

A slim header bar spans the top of the viewport, black at reduced opacity with a backdrop blur, so the map glows faintly through it. On the left, two wordmarks sit side by side: a small parent mark reading "Quill" and, after a hairline divider, the product name "Atlas of Living Tongues". In the centre-right, three navigation links read "About", "Field notes", and "Questions". Each link carries a short underline, centred beneath the label at eighty percent of the label's width, which fills with the cartographic blue on hover and stays filled on the active item. On the far right, a sound control reads "Sound off" with a small speaker glyph; activating it toggles the label to "Sound on" and only then may any ambient audio play. The header fades in once loading completes and remains visible above the map at all times, including while overlays are open.

On narrow viewports the header compresses: a burger button at the far left opens a full-height navigation panel beneath the bar, the product name shortens to "Living Tongues", and the three links stack vertically in large type with generous spacing. A quiet footer line inside the mobile panel repeats the parent mark and the atlas name. The panel closes with the burger button, with Escape, or by choosing a link, and focus returns to the burger button afterwards.

## §4 Hero invitation and map stage

The stage is the map: a dark world view, ocean near-black, landmasses in deep slate tints, coastlines picked out with faint light edges, and thousands of small glowing markers scattered where tongues are spoken. Markers vary gently in size and warmth — most are blue-white, a few glow yellow, a few red — and each carries a soft halo. The map can be dragged to pan and pinched or scrolled to zoom, with inertia so it glides and settles rather than stopping dead. A subtle vignette darkens the corners so floating text stays legible.

Centred over the map, the hero invitation appears in three beats. First the headline, in large white grotesque across two lines: "Explore the world's" / "living tongues". Then a supporting sentence beneath it: "Quill and Compass is helping bring the world's 7,000+ tongues onto one map, so that every community's words stay findable for everyone." Then the search column described in §5 rises into place, and finally a small drag hint appears: "Drag to explore, or use the navigation buttons on the left of the screen", set on a translucent pill whose background carries the slow drifting gradient described in §8A. The headline and supporting sentence are pointer-transparent — dragging through them still moves the map — and once the visitor drags, zooms, searches, or opens a filter, the invitation fades and shrinks away, leaving the map unobstructed; it returns only on a fresh load.

Along the left edge, a vertical stack of round navigation buttons offers zoom in, zoom out, and reset view, each a translucent dark disc with a white glyph and a hairline slate border. In the bottom-right corner, the world-overview readout shows a tiny monospace summary — total tongues mapped, regions covered, and the currently centred region name — right-aligned, with a small collapse control that tucks it away to a single line. A pill-shaped call to action near the bottom centre on mobile, and bottom-left on desktop, reads "Start exploring"; its edge carries a slowly rotating conic glow, and activating it dismisses the hero invitation and focuses the search field.

## §5 Search and filters

The search column is a centred stack. At its top, a wide pill-shaped field with a magnifier glyph carries the placeholder "Search for a country, region or tongue". Typing filters a suggestion list that drops beneath the field: each suggestion pairs a tongue or place name in white with a small grey qualifier such as its region or speaker count, and the matched characters are emphasised in blue. A clear control appears inside the field once text is present. Choosing a suggestion flies the map to that place, highlights its marker, and opens the detail panel in §7. Pressing Enter with no suggestion chosen centres the map on the best match. An empty result shows one quiet line: "No tongues match that search yet. Try a neighbouring region."

Beneath the field, a filter toggle labelled "Narrow by filters" opens the filter panel. On desktop the panel is a translucent dark card under the search column; on mobile it is a bottom sheet with a rounded top edge and a drag handle. Six filter families are presented as labelled dropdown rows, each opening a checklist of options with counts in monospace:

1. Tongue — a searchable list of tongue names.
2. Country / Region — invented example entries include "Aldermere", "Port Saffron", "the Kestrel Isles", and "Vardania".
3. Continent / Sub-continent — "Northern Reach", "Southern Reach", "Eastern Littoral", "Western Littoral", "the Island Belt".
4. Number of speakers — "Under 1,000", "1,000 – 10,000", "10,000 – 100,000", "100,000 – 1,000,000", "Over 1,000,000".
5. Endangerment status — "Stable", "Watchful", "Fragile", "Critical", "Resting", with red reserved for Critical and yellow for Fragile.
6. Scripts — "Latin letters", "Syllabary", "Abugida", "Logographs", "Unwritten tradition".

Each dropdown row shows its family name on the left and, once options are chosen, a small blue count badge. The dropdown backgrounds carry the same slow drifting gradient as the drag hint, very subtly. Active filters appear as removable chips above the panel, each chip a pill with the option name and a small close glyph; a "Clear all" text button appears when at least one chip exists. Applying filters dims non-matching markers on the map and brightens matching ones, and the world-overview readout updates its counts. A close control at the panel's corner dismisses it without clearing chosen filters. Filter state survives opening and closing the panel, the alphabetical index, and the detail panel.

## §6 Alphabetical index

A secondary browse mode lists tongues alphabetically. A row of twenty-six letter buttons, A through Z, sits beneath the search column on desktop and at the top of the bottom sheet on mobile. Choosing a letter highlights it in blue and opens a scrollable list of tongue names beginning with that letter, each row pairing the name with its region in grey and its speaker count in monospace. Invented example rows under "K" read: "Kestrel Cant — the Kestrel Isles — 48,200", "Korvani — Vardania — 312,000", and "Kittiwake Sign — Northern Reach — 9,750". Letters with no entries are dimmed and inert. Choosing a row behaves exactly like choosing a search suggestion: the map flies there, the marker highlights, and the detail panel opens. The index and the filter panel are mutually exclusive; opening one closes the other with the fade timings in §8A.

## §7 Tongue detail panel

Selecting a tongue opens a detail panel: a floating card on the right side of the desktop screen, and a bottom sheet on mobile that can be dragged between half and full height. The panel header shows the tongue's name in large grotesque, its region beneath in grey, and a status chip coloured by endangerment level. A close control sits at the panel's top corner. The body is a stack of metadata rows, each a small grey label above or beside a white value:

- Speakers — for example "48,200".
- Country / Region — for example "the Kestrel Isles".
- Continent / Sub-continent — for example "the Island Belt".
- Scripts — for example "Latin letters, Syllabary".
- Status — for example "Watchful".
- Archive code — a monospace code such as "QAC-0417".
- Family — for example "Kestrelic, Harbour branch".
- Also known as — for example "Cant of the Quays".

Beneath the rows, a short paragraph describes the tongue in two or three sentences, followed by one example sentence in italic with a plain translation beneath it. A small placeholder frame labelled `[Placeholder image: harbour town where Kestrel Cant is spoken]` may sit above the paragraph. At the panel's foot, two text links read "Report a correction" and "Cite this entry", pointing to `https://quillandcompass.example/corrections` and `https://quillandcompass.example/cite`. While the panel is open, the selected marker pulses gently and the map stays pannable behind the panel on desktop. Closing the panel returns focus to the control that opened it and leaves the map where it is.

## §8 About and Questions overlays

"About" opens a centred overlay card over a dimmed map. It carries the heading "About the Atlas", three short paragraphs explaining that the atlas gathers metadata on the world's living tongues from the fictional Tessell Archive, a harmonised collection citing nineteen sources, and two links: "Read the field notes" and "Visit the archive", pointing to `https://quillandcompass.example/field-notes` and `https://quillandcompass.example/archive`. "Field notes" in the header opens the same overlay scrolled to a short list of three dated notes with invented titles such as "How we count a speaker" and "Mapping the Island Belt".

"Questions" opens a taller overlay with the heading "Questions" and an accordion of entries. Each entry is a summary row with the question in medium grotesque and a chevron, expanding to reveal the answer. The fictional entries are:

1. "What is the Atlas of Living Tongues?" — an interactive map where anyone can explore the diversity of the world's tongues through search, filters, and detail pages drawn from the Tessell Archive.
2. "What is the Tessell Archive?" — a harmonised, openly licensed dataset of tongue metadata, collated from nineteen sources, that powers every marker and panel on the map.
3. "Who is the atlas for?" — linguists, students, community members documenting their own tongue, and builders of language technology who need reliable metadata.
4. "Where does the data come from?" — entirely from the Tessell Archive; each entry names its sources in the detail panel's citation link.
5. "How often is it updated?" — whenever the archive publishes a new edition; the map follows within one release cycle.
6. "How do I search for a specific tongue?" — by name, country, or region in the search field, through the six filter families, through the A–Z index, or by tapping a marker on the map.
7. "How should I cite what I find here?" — cite the Tessell Archive edition and note that it was accessed through the Atlas of Living Tongues.
8. "What if I find an error?" — use "Report a correction" on the tongue's detail panel, with sources where possible.
9. "Can I download the whole dataset?" — yes, the full versioned archive is available from `https://quillandcompass.example/archive`.
10. "Can I contribute?" — contributions are welcome through the archive's contributor guide at the same address.
11. "I can't find my tongue." — the atlas covers living, spoken tongues; ancient, historical, constructed, and signed tongues, and tongue families as entries in their own right, are out of scope for now, while macrolanguages and tongues with small surviving communities are included.

Only one accordion entry is open at a time. Both overlays close with their corner control, with Escape, or by tapping the dimmed map behind them, and the map state underneath is preserved exactly.

## §8A Motion Table

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Hero headline entering on load | Scales down from 1.2 to 1 while fading in | 1400 ms transform, 1200 ms opacity | ease-out transform, cubic-bezier(0.6, 0, 0.05, 1) opacity | Rendered capture, mobile; measured stylesheet |
| Hero supporting sentence entering | Scales down from 1.2 to 1 while fading in, delayed behind the headline | 1200 ms, 400 ms delay | ease-out transform, cubic-bezier(0.6, 0, 0.05, 1) opacity | Rendered capture, mobile; measured stylesheet |
| Search column entering | Clip-path wipe from the left with a fade and a small downward settle, delayed behind the sentence | 1200 ms clip and transform, 1000 ms opacity, 600 ms delay | ease-out, cubic-bezier(0.6, 0, 0.05, 1) opacity | Rendered capture, mobile; measured stylesheet |
| Drag-hint and dropdown background gradient | Background gradient slides continuously | 8000 ms, infinite | linear | Rendered capture, desktop and mobile |
| Call-to-action edge glow | Conic glow rotates continuously around the pill edge | 5000 ms, infinite | linear | Rendered capture, desktop and mobile |
| Marker-cluster glow | Soft glow rotates continuously behind marker clusters | 12500 ms, infinite | linear | Rendered capture, desktop |
| Filter panel and index showing / hiding | Opacity fade in on open, fade out on close | 600 ms in, 300 ms out | ease-in-out | Rendered capture, mobile and desktop |
| Filter sheet height change | Max-height expands and collapses | 600 ms | ease-in-out | Rendered capture, mobile; measured stylesheet |
| World-overview readout appearing | Opacity fade | 600 ms | ease-in-out | Rendered capture, mobile; measured stylesheet |
| Navigation underline, hover and active | Underline background colour fills with the accent | 300 ms | ease-in-out | Rendered capture, desktop; measured stylesheet |
| Header and mobile navigation showing | Opacity fade; mobile panel also transitions display discretely | 300 ms | ease-in-out header, ease mobile panel | Rendered capture, mobile; measured stylesheet |
| Sound control label change | Label opacity cross-fade | 300 ms | ease-in-out | Rendered capture, desktop; measured stylesheet family |
| Questions accordion expand / collapse | Height and border transition on the details element | 600 ms | ease | Measured stylesheet |
| General interface transitions (colour, opacity, transform, stroke, background, border) | Colour, opacity, transform, stroke, background, and border changes on chips, buttons, markers, and labels | 300 ms | ease-in-out | Measured stylesheet, the dominant transition in the page |
| Slower opacity fades on panels and notices | Opacity fade | 600 ms | ease-in-out | Measured stylesheet |
| Loading screen exit | Opacity fade | 300 ms | ease-in-out | Rendered capture, desktop; measured stylesheet |
| Map pan inertia, zoom glide, and fly-to on selection | Inertial glide and eased camera move | not recorded | not recorded | Behaviour present in the page; camera timings were not rendered in capture |
| Marker pulse on selection, suggestion list opening, detail panel slide | Gentle pulse, list reveal, panel entrance | not recorded | not recorded | Not rendered in capture; use the 300–600 ms ease-in-out family |

General motion character: entry is slow and cinematic — a scale-and-fade headline, a delayed sentence, then a clip-wipe search column — while everyday interaction is brisk, dominated by 300 ms ease-in-out colour and opacity changes, with 600 ms ease-in-out for panel-scale fades and height changes. Three ambient loops run continuously and quietly: the 8000 ms drifting gradient, the 5000 ms rotating call-to-action glow, and the 12500 ms marker-cluster glow, all linear. Nothing bounces or overshoots. Under reduced motion, the entry choreography and all three ambient loops stop and content appears in its final state.

## Responsive

Evidence was gathered at a desktop viewport of 1440×900 and a mobile viewport of 390×844; intermediate widths were not directly observed, so the rules below interpolate conservatively between those two states. The page is a fixed full-viewport stage at both sizes and does not scroll as a document; only overlay bodies, the alphabetical list, and the detail panel scroll internally. On desktop, the header shows both wordmarks, the three links, and the sound control in one bar; the hero headline, supporting sentence, and search column centre in the upper-middle of the map; map navigation buttons stack along the left edge; the world-overview readout anchors bottom-right; the filter panel is a card beneath the search column; and the detail panel floats at the right. On mobile, the header compresses to burger, shortened name, and sound control; the navigation becomes a full-height panel; the hero text scales down and centres higher; search and filters move into a bottom sheet with a rounded top edge; the alphabetical row sits at the sheet's top; the detail panel becomes a draggable bottom sheet; the call to action centres near the bottom; and the world-overview readout centres above the sheet or tucks to one line. Tap targets stay generous, type never falls below a legible metadata size, and horizontal scrolling must never occur. Hover treatments (underline fill, chip brightening, marker halo growth) are enhancements only; every destination and all content remain reachable by touch and keyboard.

## What does not exist

There is no cookie or consent banner, no pop-up of any kind, no chat widget, no newsletter form, no account or sign-in, no pricing, no testimonial, no partner-logo strip, no awards list, no blog index beyond the three field notes inside the About overlay, no video player, no street-level imagery, no route planning, no dark-mode toggle (the page is always nocturnal), and no footer page beneath the map. Sound never starts on its own. If a component is not described in this specification, it does not exist on the page.

## Build

Build a single self-contained page with semantic landmarks: a header, a main stage region containing the map placeholder surface and its floating controls, and overlay regions with dialog semantics for About, Questions, filters, index, and detail. Use CSS custom properties for the seven measured colours, the 300 ms and 600 ms duration steps, the entry durations, and the easing curves named in §8A. The map may be drawn with canvas, SVG landmass shapes, or a labelled placeholder surface, provided pan, zoom, marker dimming under filters, and fly-to selection behave as described; marker data can be a small fictional dataset seeded to look dense. Implement the hero choreography with class-driven transitions matching §8A, the ambient loops with CSS keyframes, and the accordion with native details elements or an equivalent single-open pattern. Keep the document valid, keep focus visible, label the search input and every icon button, trap focus inside open overlays, return focus on close, and honour reduced motion throughout.

## Verify

Check the finished page against this specification in order: the loading state appears briefly and clears; the header shows both wordmarks, the three links with blue underline treatment, and the "Sound off" control; the hero headline, supporting sentence, search column, and drag hint enter with the §8A choreography over the dark marker map; dragging and zooming move the map and dismiss the invitation; search suggestions, the six filter families with removable chips, and the A–Z index all narrow the markers and update the overview readout; selecting a tongue opens the detail panel with the specified metadata rows, example sentence, and correction and citation links; About and Questions open as overlays with the specified fictional copy and single-open accordion; only the seven measured hex colours appear in the stylesheet; no real brand, institution, dataset, person, or domain appears anywhere; every link uses the `.example` pattern and the only email is `hello@quillandcompass.example`; motion matches §8A and stops under reduced-motion; and the layout holds at 1440×900 and 390×844 with no document scrolling and no horizontal overflow.
