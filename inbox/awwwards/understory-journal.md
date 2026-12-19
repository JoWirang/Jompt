---
title: Understory Journal
sourceUrl: https://emergencemagazine.org/
siteType: Art, Culture & Media
author: tole
tags: magazine, ecology-culture, photographic-hero, story-grid, pastel-feature
---

# Understory Journal

## Role

You are a front-end developer building a one-page homepage, with a second story-state view presented below it, for Understory Journal, a fictional online magazine about ecology, culture, and contemplative practice. The homepage is a single long scroll: a slim header, a full-bleed photographic hero with a featured-essay caption at the bottom left and a print-volume card at the bottom right, a full-width photographic banner, a wide pale editorial-statement section with a centred text column, a Selected Stories section with a sticky left detail panel beside a three-column grid of nine portrait tiles grouped as Read, Listen, and Watch, a full-width soft pastel gradient feature band, and a plain footer. Below the footer, present the story-state view: the same story-list layout with the detail panel filled for the first Read story, that tile fully vivid, and the other eight tiles washed out pale. Add nothing beyond this specification: no article body, no shop grid, no audio or video player chrome, no contributors section, no events carousel, and no signup form.

## Goal

One self-contained page that feels quiet, photographic, and editorial: warm paper fields, deep ink text, muted natural placeholder panels standing in for photographs, small uppercase letter-spaced labels, and a decorative serif wordmark as the only display voice. Motion is exact where it was measured and otherwise absent: photographs fade in on load, the header and its underline move at their measured timings, the print card image zooms slightly on hover, story thumbnails ease in opacity, and the story overview panel slides with its measured delay. The hero itself stands still — no load fade or scale-in and no scroll-linked zoom is built, because neither was ever measured as a rule. Load nothing external, embed no real photography, video, or audio, and play no sound. Every photograph is a labelled placeholder panel describing the intended image.

## Rules

- Use only the fictional brand name, people, story titles, places, copy, and contact details written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Photographic tones beyond those colours are described in words and mixed from them at partial opacity.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for a hero load fade, a hero scroll zoom, a story row or tile scroll fade-in, or the sibling-tile washout when a story is selected.
- Respect reduced-motion preferences: when reduced motion is requested, show every section settled and fully opaque at once, keep the print card image unzoomed, and make the story-state selection change instantly.
- All links point to in-page anchors or to addresses ending in .example. The contact address is letters@understory-journal.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: pale green-grey woodland photograph with dark vignette edges".
- No banner, popup, modal, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, and no newsletter modal, even though a modal's transition values were measured on the reference page; those values are recorded in the motion table only so the omission is explicit.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Warm paper #f6f5ef: the page ground, editorial-statement field, print-volume card, and footer.
- Deep ink #23282f: body text, labels, the wordmark, and the dark vignette edges of the hero described below.
- Leaf green #00a95d: the hover colour of primary button text only; it appears nowhere at rest.
- Slate #728197: quiet metadata, washed-out tile overlays, and secondary footer text.
- Pale sky #b9d3ea: one stop of the feature-band gradient and cool photographic placeholder tones.
- Pale rose #ebc4c4: one stop of the feature-band gradient and warm photographic placeholder tones.
- Pale cream #ffefcf: one stop of the feature-band gradient and the dry-grass tones of the banner placeholder.

Everything else is described in words and mixed from these seven at partial opacity: the hero's pale green-grey woodland tones and dark vignette, the banner's dry gold grassland with snow, the muted natural tones of the nine story tiles, and the mint and lavender stops of the feature gradient between pale sky, pale rose, and pale cream. Washed-out tiles in the story-state view sit under a slate-tinted veil at partial opacity; the exact washout opacity was not recorded, so choose a clearly pale but still legible level and present it as a stand-in, not a measurement.

Typography by character only, never by name. Labels, navigation, story titles, and captions are small uppercase sans-serif with wide letter-spacing. Body copy is a plain sans-serif at a comfortable reading size with calm line height. The wordmark alone is a decorative serif, larger than the navigation and set with the ease of a masthead. The editorial statement is the largest body text on the page, centred in a narrow column. Corners are square or barely softened; hairline rules in slate at partial opacity separate footer link groups. Nothing is set in a display face besides the wordmark.

## Header

A slim bar sits over the hero. On the left, the wordmark "Understory Journal" in the decorative serif. On the right, the navigation items in order: "Gather", "Print", "Audio", "Shop", a thin vertical divider, and "Stories" set bold. The exact header arrangement beyond these items was not pinned down, so this left-wordmark, right-navigation bar is the build. Navigation links carry an underline marker that transforms at the measured 300 ms ease-out timing, and link text colour shifts at the measured 150 ms and 300 ms timings in the motion table. The header bar itself transitions transform, visibility, and background colour at 300 ms ease-out as the page scrolls, and the wordmark fades at 200 ms linear once the page has scrolled. Destinations were not verified, so every item anchors within the page or rests as a plain label; invent no further destinations.

## Hero

The hero fills the first viewport as one full-bleed photographic panel: a labelled placeholder reading "Placeholder: pale green-grey woodland photograph with dark vignette edges". At the bottom left stands the featured-essay caption in small uppercase letter-spaced lines: "Essay", then "GUARDING THE HOLLOW WHERE THE RIVER REMEMBERS", then "by Mara Ellison". Its exact position beyond appearing with the hero was not pinned down, so bottom left is the build. At the bottom right sits the print-volume card on warm paper: a small cover placeholder labelled "Placeholder: print volume cover, seed heads against pale sky", then "Volume 4: ROOTS AND RETURN", then "$36.00", then an "ORDER NOW" label. The card's image zooms to scale 1.05 on hover at the measured 300 ms ease-out timing, and the card link's opacity transitions at 200 ms linear. "ORDER NOW" carries no checkout; it anchors within the page. The hero image itself does not fade, scale, or zoom: it is present and settled from the start and stays at its initial framing while scrolling, because the reference page's load fade and scroll-linked zoom were never measured as rules.

## Photo banner

Directly below the hero, a full-width photographic banner: a labelled placeholder reading "Placeholder: dry gold grassland with patches of snow, wide crop". No caption, button, or overlay text stands on it. Like every photograph on the page, it fades from transparent to full opacity on load at the measured 600 ms linear timing, and under reduced motion it is simply present.

## Editorial statement

A wide warm-paper section with one centred narrow column. A small uppercase label reads "EDITORIAL STATEMENT". Beneath it, in the largest body text on the page: "We believe it has always been a radical act to share stories during dark times. As the seasons turn faster than our habits, we gather essays, conversations, and films that help us listen to the living world again." Nothing else stands in this section. A fold-out marker and a small button were measured in this area — opacity transitions of 1000 ms and 500 ms linear — but their visible form was not pinned down, so build neither control; the statement stands complete and readable, and those two timings are recorded in the motion table only.

## Selected Stories

A section headed "SELECTED STORIES" in small uppercase letter-spaced type. On the left, a sticky detail panel; on the homepage it shows only the heading, because its default pre-selection content was not recorded, so invent no default story text there. On the right, a three-column grid of nine portrait tiles grouped under three small labels, in this order:

- "Read:" — "After the Burn, the Pines Keep Their Counsel" by June Okafor; "The Last Orchard on the Hill" by Tomas Reyes; "What the Seed Remembers of Us" by Priya Nair.
- "Listen:" — "Roots and Return: A Conversation at the Northfield Assembly Rooms with Elena Voss and Daniel Hart"; "Communion Is a Practice — A Conversation with Ruth Calloway, Miriam Sato, and Daniel Hart"; "A Clearing Is a Kind of Grace — An Interview with Margaret Ellery".
- "Watch:" — "Salting the Winter Squash" by Samir Haddad; "Moving Shorelines Film Series" by Clara Lindqvist and Daniel Hart; "Breathing with the Wetland" by Studio Fernlight.

Each tile is a portrait placeholder panel in muted natural tones — sage, tan, dark khaki, olive, bark brown, slate grey, dim grey, terracotta, and dusty rose, described in words and mixed from the palette — labelled with its intended photograph, with the story title and author in small uppercase letter-spaced type beneath or over it. Tile thumbnails ease to opacity 0.9 on hover, focus, or active at the measured 300 ms ease timing. Selecting a tile makes it fully vivid while its siblings wash out pale and fills the left detail panel with that story's title and description; the washout opacity and its timing were not recorded, so the change is instant or plain, with no invented duration. Rows and tiles do not fade in on scroll in this build, however slow that fade looked on the reference page, because no distinct rule for it was ever measured. The first Read tile anchors to the story-state view below the footer.

## Feature band

A full-width soft pastel gradient band — mint, pale sky, pale cream, pale rose, and lavender described in words and mixed from the palette — with a canvas-like gradient surface that fades in at the measured 600 ms ease timing. Over it, small uppercase lines: "FEATURE", then "36 FIELD MEDITATIONS", then "An Understory Journal Production", then one sentence: "Immerse yourself in this collection of audio practices engaging the inner and outer senses to reawaken attention." Beneath, an "OPEN FEATURE" label anchors within the page; no audio plays and no player appears.

## Footer

A plain warm-paper footer. First line: "Understory Journal is an initiative of the Hollowbrook Foundation. ©2026 All rights reserved." Then one row of link labels separated by vertical dividers: "Terms & Conditions", "Privacy Policy", "Accessibility", "About", "Pitches & Submissions", "Gather", "Newsletter", with the contact address letters@understory-journal.example beside them. Then two further labels on their own lines: "PHOTO FEED" and "VIDEO CHANNEL". Destinations were not verified, so every label anchors within the page or rests plainly; the Newsletter label opens nothing and no form appears anywhere.

## Story-state view

Below the footer, present the story-state view: the Selected Stories layout again, with the left detail panel filled for the first Read story and the grid beside it. The panel reads, in small uppercase letter-spaced lines: "AFTER THE BURN, THE PINES KEEP THEIR COUNSEL", then "by June Okafor", then "Read:", then one description sentence in plain body type: "Explore what fire-kept pine seeds can teach us about the necessity of disruption in ecological and cultural renewal." The selected tile — a labelled placeholder reading "Placeholder: pine cone against ash-dark ground, portrait crop" — is fully vivid; the other eight tiles are washed out pale under the slate veil described in the palette section, at a stand-in opacity chosen for legibility and not presented as measured. No article body stands in this view; the panel and grid are the whole of it. The change into this state is instant, with no transition, because the selection timing was not recorded. Where the story overview panel itself slides — transform and shadow at 600 ms with a 300 ms delay — that measured motion belongs to the panel's arrival and is listed in the motion table; it does not license an invented washout timing.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. Delays are part of the effect where listed. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it. The rendered capture recorded 96 started animations on desktop at 1440 by 900 over a page roughly 6469 px tall, and 75 started animations on mobile at 390 by 844 over a page roughly 7858 px tall; every one was a stylesheet transition and no keyframe animation or script-driven animation was confirmed beyond a single mobile image fade at 600 ms linear. The headline finding is confirmation, not novelty: the capture rendered the image load fade, the header and underline timings, the print-card zoom, the feature canvas fade, and the story overview slide exactly as earlier stylesheet inspection had recorded them, and it added small colour and border transitions on buttons and link text that inspection had only partly listed. It did not measure the hero load fade, the hero scroll zoom, the story scroll fade-ins, or the sibling washout, so those remain not recorded.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Photograph placeholders as they load | Opacity fades from transparent to full; confirmed rendered on desktop and mobile, including the one script-observed mobile fade | 600 ms | linear |
| Scroll | Header bar | Transform, visibility, and background colour transition as the page scrolls; rendered on mobile | 300 ms | ease-out |
| Scroll | Wordmark in header | Opacity fades in once the page has scrolled; rendered on mobile | 200 ms | linear |
| Hover | Navigation link underline marker | Underline transform draws in; rendered on desktop | 300 ms | ease-out |
| Hover | Navigation and label text spans | Text colour shifts; rendered on desktop and mobile | 150 ms and 300 ms | ease; linear |
| Hover / focus / active | Story tile thumbnail | Opacity eases to 0.9; stylesheet value | 300 ms | ease |
| Click | Story overview panel | Transform slides in with shadow, delay 300 ms; rendered on mobile | 600 ms | ease-in-out transform; linear shadow |
| Click | Story overview container | Transform slides with delay 300 ms; rendered on desktop | 600 ms | ease-in-out |
| Click | Story overview background | Opacity transitions; rendered on desktop | 300 ms | linear |
| Hover | Print-volume card image | Image zooms to scale 1.05; rendered on desktop and mobile | 300 ms | ease-out |
| Hover | Print-volume card link | Opacity transitions; rendered on desktop and mobile | 200 ms | linear |
| Scroll | Selected Stories header | Transform transitions; rendered on desktop | 300 ms | ease-out |
| Load / scroll | Feature gradient surface | Opacity fades in; rendered on desktop and mobile | 600 ms | ease |
| Hover | Buttons | Border colour on all four sides and text colour shift; rendered on desktop and mobile | 300 ms | linear |
| Hover | Primary button text | Text colour shifts toward leaf green; stylesheet value | 600 ms | ease |
| Not pinned down | Editorial statement fold-out marker | Opacity transition measured; control not built | 1000 ms | linear |
| Not pinned down | Editorial statement button | Opacity transition measured; control not built | 500 ms | linear |
| Scroll / timed | Newsletter modal, overlay, and close button | Opacity 500 ms, overlay opacity 1000 ms, close opacity 200 ms, visibility switching after matching delays; rendered in capture but never built | 500 ms; 1000 ms; 200 ms | linear |
| Load | Hero image load fade and scale-in | Observed visually on the reference page; no measured rule | not recorded | not recorded |
| Scroll | Hero image scroll-linked zoom | Observed visually; script-driven, no measured rule; hero stays at initial framing | not recorded | not recorded |
| Scroll | Story rows and tiles | Slow fade-in observed visually; no distinct measured rule; tiles stand fully visible | not recorded | not recorded |
| Hover / click | Selected tile, sibling tiles, detail panel | Selected tile vivid, siblings washed out pale, panel updates; washout opacity and timing unmeasured; change is instant | not recorded | not recorded |

Measured values for sections that do not exist on this homepage — an events carousel, contributor biographies, a glass cursor label, a social dropdown, and audio or video player chrome — are deliberately omitted from the table and from the build; nothing in the capture licenses adding those sections.

## Responsive

The layout was rendered at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, and the timings above were confirmed at both sizes, including the header bar and wordmark behaviour on mobile and the story overview slide on both. Exact breakpoint widths, the precise stacking of the story grid and footer links, and the detail panel's behaviour at small widths were not recorded and must not be presented as measured. Make conservative choices that preserve the hierarchy: wordmark and navigation on one line without overlap, shrinking or wrapping navigation before it collides with the wordmark; the hero caption and print card stacked without covering each other; the banner full width; the statement column padded and centred; the detail panel above the grid instead of sticky beside it; story tiles in two columns, then one, keeping portrait crops; the feature band text padded inside the gradient; footer links wrapping; and the story-state view following the same stacking. Keep every tile and label comfortably tappable at 390 px wide, and keep all copy legible without relying on hover.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, modal, newsletter prompt or form, award badge, or chat widget anywhere.
- No real photography, video, audio, logos, or external media; labelled placeholder panels and text labels only.
- No hero load fade or scale-in, and no hero scroll-linked zoom; the hero stands at its initial framing.
- No story row or tile scroll fade-in motion; tiles stand fully visible.
- No invented timing or opacity for the sibling-tile washout; the selection change is instant and the washout level is a disclosed stand-in.
- No article body in the story-state view or anywhere else.
- No editorial fold-out control or statement button, despite their measured opacity timings.
- No events carousel, contributors section, glass cursor label, social dropdown, or audio or video player chrome.
- No checkout, login, signup, search, or comment system.
- No destinations beyond in-page anchors and the .example contact address.

## Build

One self-contained page with semantic landmarks: a header holding the wordmark and navigation, a main region holding the hero, banner, editorial statement, Selected Stories, and feature band in the order specified, the footer, and the story-state view as its own section below the footer. Custom properties for the seven measured colours, fluid sizing for the hero and statement text, and transform and opacity for all animation. Photograph placeholders fade in at 600 ms linear as they are revealed; the header bar, underline markers, print-card zoom, and Selected Stories header use their 300 ms ease-out timings; the wordmark fades at 200 ms linear after scrolling; tile thumbnails ease to opacity 0.9 at 300 ms ease; the feature gradient fades at 600 ms ease; and the story overview panel slides at 600 ms ease-in-out after a 300 ms delay with its shadow at 600 ms linear. Selecting a tile updates the detail panel and the vivid-versus-washed-out states instantly, with the first Read tile anchoring to the story-state view. Every placeholder carries a text alternative, every control is keyboard reachable with a visible focus outline, tiles respond to focus as they do to hover, and the page remains fully readable with scripting disabled because all copy is present in its final state.

## Verify

Check the finished page against this prompt: header with decorative-serif wordmark, Gather, Print, Audio, Shop, divider, and bold Stories; full-bleed hero placeholder with the featured-essay caption bottom left and the Volume 4 print card bottom right at $36.00 with its image zooming to scale 1.05 at 300 ms ease-out on hover; full-width grassland banner; centred editorial statement complete as written, with no fold-out control; Selected Stories with sticky detail panel showing only the heading, and nine portrait tiles in Read, Listen, Watch order with the fictional titles and authors exactly as listed, thumbnails easing to opacity 0.9 at 300 ms ease; pastel gradient feature band with 36 Field Meditations fading in at 600 ms ease; plain footer with the Hollowbrook Foundation line, divider-separated links, the .example contact address, and Photo Feed and Video Channel labels; story-state view with the filled detail panel, the vivid pine-cone tile, and eight washed-out tiles changing instantly with no invented timing; photographs fading in at 600 ms linear, header and underline at 300 ms ease-out, wordmark at 200 ms linear, story overview sliding at 600 ms after a 300 ms delay; only the seven measured hex values anywhere; no external media, no real brand, person, place, or story names, no addresses other than .example; no modal, banner, or form of any kind; reduced-motion mode showing everything settled with no fades or zoom; and a conservative 390 px layout with no horizontal scrolling and no claim of measured breakpoint fidelity.
