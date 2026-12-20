---
title: Dunecastle Studio
sourceUrl: https://sandcastle.studio/
siteType: Agency & Studio
author: tole
tags: design-studio, floating-nav, tall-imagery, black-band, minimal
---

# Dunecastle Studio

## Role

You are a front-end developer building the website of Dunecastle Studio, a fictional creative design and technology studio. The site has two views. The homepage is the primary build: a floating pill-shaped navigation bar, a centred hero statement on plain white, a vertical stack of very tall full-width project image panels each taller than the viewport with a small label beneath, a full-bleed black band carrying one centred quote, a "Selected Work" list, a "Journal" heading, a final call to action, and a simple single-row footer. The second view is an about page reached from the navigation: a full-bleed photo hero, a large centred headline below the fold, and two large outlined circles side by side labelled "Design" and "Technology", under the same floating navigation. No real photography is loaded anywhere: every image area is a labelled placeholder panel in a flat photographic tone, and no video or audio element exists. A very subtle animated film-grain overlay sits over the whole page.

## Goal

The site should feel like a quiet gallery wall that happens to scroll. White space does most of the talking: the hero is a single centred sentence with generous emptiness around it, and then the work arrives as enormous images, one per screen and then some, so each project gets a long, slow moment before its small grey label appears underneath. The one dramatic gesture is a solid black band in the middle of the page with a single white sentence centred in it, a dark room between bright rooms. Type is clean, medium-weight, and tightly spaced at large sizes, and small and grey at label sizes. Motion is gentle and uniform: the navigation and hero fade in shortly after load, content fades and rises a little as it scrolls into view, and a fine grain shimmers almost imperceptibly over everything. Nothing bounces, spins, or shouts; the restraint is the identity.

## Rules

- Use only the fictional studio name, project name, dates, and copy in this prompt. Invent no further projects, clients, people, prices, or contact details.
- Keep the palette to the measured hex values below. Add no further hex anywhere, including shadows, borders, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- Motion must follow the motion table: rendered timings first, then measured stylesheet values. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing.
- Only one project is named, "Northlight House". The other tall panels are unlabelled placeholder panels; do not invent names for them.
- The "Journal" section is a heading only. Do not invent journal entries.
- "Work", "Contact Us", the "Ask" button, "Get in touch", and the footer links are inert and navigate nowhere. The only working movements are opening the about view from "About Us" and returning home from the studio name in the footer.
- Hovering navigation items and project panels produces no visible change. Build no hover zoom, colour swap, or underline effect.
- No banner, consent prompt, popup, chat widget, video, or audio element appears anywhere.

# Replica Specification

## §1 Palette and type

Only three measured colours were recorded for this site, and they are the only hex values allowed in the build:

- `#0398fa` — a bright sky blue, recorded as a small accent inside project imagery. Use it sparingly, at most as a small accent detail on one placeholder panel; it is not a text, button, or background colour.
- `#090705` — a warm near-black, the colour of the quote band and the deepest text tone.
- `#f0f0f0` — a pale neutral grey, used for quiet panel grounds and the lightest placeholder tones.

Everything else is a colour word, never a further hex value. The page ground is plain white and body text is black. The quote band is the near-black above with white text. Project placeholder panels use flat photographic tones described in words: a pale warm living-room tone, a deep green field tone, and a warm orange-brown interior tone, with the single small blue accent noted above. Labels under panels are grey. The outlined circles on the about view are black outlines on white with black text. The grain overlay is black and white noise at very low opacity. There are no gradients in the interface itself; each field is flat.

Type works in a few quiet voices, described rather than named. The main voice is a clean medium-weight sans-serif with tight letter spacing, used large for the hero statement, the quote, section headings, and the about headline, and small for navigation, labels, and footer text. A serif voice is available for occasional editorial emphasis at large sizes, kept plain and unadorned. A small monospace voice may appear in the tiniest labels. Labels under project panels are small and grey. The hero headline is large but not enormous, centred, and set in tight lines with room to breathe. Corners are rounded on the floating navigation pill and its button, and square on image panels and the black band. Nothing carries a drop shadow except, at most, a very soft separation under the floating pill.

## Floating navigation

A pill-shaped navigation bar floats at the top of both views, centred, above the content, on a white or near-white ground with a fine outline. It carries three items in small plain lettering — "Work", "About Us", and "Contact Us" — and, at its right end, a pill-shaped button reading "Ask". The bar stays visible as the page scrolls beneath it; it does not shrink, change colour, or gain extra items. "About Us" is the one working item and switches to the about view. "Work", "Contact Us", and "Ask" are inert: clicking them does nothing and navigates nowhere. Hovering any item, including "About Us", produces no visible change — no colour swap, underline, or background fill is built. There is no logo lockup, search field, language switcher, or secondary row in the bar. On load, the bar fades in from transparent shortly after the page appears, as described in the motion table.

## Hero

The homepage opens on plain white with a centred statement in the large tight sans-serif: "We are Dunecastle, a creative design and technology studio". Beneath it, in smaller plain text, sits the subcopy: "A team of designers, engineers, and makers building meaningful digital experiences." That is the whole hero: no eyebrow label, no button, no image, no scroll indicator, and no client logos. Generous white space surrounds the two lines above and below, so the statement reads like a title card. The headline and subcopy fade in from transparent shortly after load, together with the navigation, over the recorded entrance timing; once settled they rest completely still. Nothing in the hero is a link, and hovering it changes nothing.

## Project panels

Below the hero, project imagery stacks vertically in a single column: one very tall full-width panel per row, each panel taller than the viewport, with a small grey label beneath it. The panels are labelled placeholders in flat photographic tones — for example "Project panel: pale living-room interior in soft daylight", "Project panel: dark green field under an overcast sky", and "Project panel: warm orange-brown living room" — with the placeholder label centred on the panel at partial opacity. One panel carries a small bright blue accent detail in the measured blue. Only one project is named: "Northlight House", set as the small grey label beneath its panel. The remaining panels keep only their placeholder descriptions; no further project names, dates, tags, categories, or client logos appear anywhere. Panels fade and rise slightly as they scroll into view over the recorded reveal timing, then rest fully visible. Hovering a panel, including the "Northlight House" panel, produces no visible change — no zoom, darkening, or caption reveal — and clicking a panel does nothing; no project view opens from here.

## Black quote band

Partway down the page, a full-bleed band in the measured near-black interrupts the white ground. Centred in it, in large white lettering with the same tight spacing as the hero, is a single sentence: "We look for the answers where design meets technology." The band is tall enough to feel like a pause, with generous black space above and below the line, and it contains nothing else — no attribution, no button, no logo, no ornament. The band fades in as it scrolls into view over the recorded reveal timing and then rests static; its text does not slide, stagger word by word, or change on hover, and nothing in the band is clickable.

## Selected Work

Below the black band, back on white, the heading "Selected Work" introduces a short list area. It carries the named project label "Northlight House" with its tall panel treatment, and two further label lines set small and plain: "Dunecastle Studio 2016–2026" and "Work". These lines are rendered exactly as given, without explanation, dates attached to individual projects, category tags, or award badges. The section is otherwise empty: no grid of thumbnails, no filter controls, no "view all" link. Content here fades and rises on scroll like the rest of the page, hovering changes nothing, and clicking does nothing.

## Journal

The next section is the heading "Journal" in the same large tight lettering, on white, with generous space around it. It has no entries, dates, thumbnails, or links beneath it in this build; the heading stands alone as a quiet marker before the closing call to action. Do not invent articles to fill it. It rests fully visible once revealed on scroll, and nothing in it is clickable.

## Final call to action and footer

The homepage closes with a large centred line, "Let's make something great together.", and beneath it a plain button or text link reading "Get in touch". The button is inert and navigates nowhere; hovering it produces no visible change. Below that sits the footer, a simple single row in small plain lettering: the studio name "Dunecastle Studio", then "All rights reserved", "Privacy Policy", "Terms of Service", "Photo Feed", and "Professional Network". The studio name is the one working element and returns the visitor to the homepage view; every other footer item is inert. The contact address "hello@dunecastle.example" may sit quietly in the footer row in the same small lettering. There is no newsletter field, address block, map, social icon row, or back-to-top control. The page ends on white, as plainly as it began.

## About view

Opening "About Us" replaces the homepage with the about view under the same floating navigation pill. The view opens with a full-bleed photo hero, rendered as a labelled placeholder panel in a flat photographic tone, for example "About panel: a desk with a phone showing a social app". Below the fold, a large centred headline in the tight sans-serif reads "We are a design and technology studio". Beneath or beside the headline stand two large outlined circles side by side, thin black outlines on white, one labelled "Design" and the other "Technology" in plain lettering centred inside each circle. The circles are static: they do not rotate, fill, overlap on scroll, or respond to hover, and clicking them does nothing. The view closes with the same single-row footer as the homepage, whose studio name returns home. No team list, statistics, client logos, process steps, or awards appear in this view; the photo panel, the headline, and the two circles are the entire content.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. The desktop rendered capture at 1440 by 900 recorded 439 animation events (224 started) and the mobile capture at 390 by 844 recorded 579 events (294 started), on pages roughly 9,162 and 9,705 pixels tall respectively, with no errors in either capture. The headline findings overturn the older reading, in which every timing was unrecorded. First, an entrance fade: the navigation bar and three hero elements each start a 600 ms fade after a 200 ms delay, easing cubic-bezier(0.27, 0, 0.51, 1), with sampled opacity rising from near zero to full. Second, a uniform reveal: the overwhelming majority of started animations in both captures — 206 on desktop and 276 on mobile — are 400 ms with easing cubic-bezier(0.44, 0, 0.56, 1) and no delay, matching the older observation of content fading and rising fast, under a second, as it scrolls into view; six opacity transitions per capture share exactly that timing. Third, a film-grain loop: one infinitely repeating 500 ms linear animation runs on an overlay element in both captures. A handful of further started animations could not be tied to an identifiable property or visible effect — one 10,000 ms linear animation on the navigation element, one 1,050 ms animation with a sampled spring-like easing curve on an unnamed element, and one zero-duration animation — so none of those is built as a separate effect; the elements concerned rest in their final state. Navigation links also start 400 ms transitions under the pointer, but no visible hover change was recorded, so no visible hover effect is built.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Entrance fade | Load | Floating navigation pill, hero headline, and hero subcopy | Fades from near-transparent to fully opaque, in place, shortly after the page appears | 600 ms | 200 ms | cubic-bezier(0.27, 0, 0.51, 1) | not recorded |
| Scroll reveal | Scroll into viewport | Project panels, labels, section headings, and text blocks | Fades in and rises slightly as each element enters view, then rests fully visible | 400 ms | 0 ms | cubic-bezier(0.44, 0, 0.56, 1) | not recorded |
| Black quote band fade-in | Scroll into viewport | Full-bleed near-black quote band and its centred sentence | Fades in as the band arrives; the sentence does not stagger or slide | 400 ms | 0 ms | cubic-bezier(0.44, 0, 0.56, 1) | not recorded |
| Film-grain overlay | Load, continuous | Fine grain overlay above the whole page | Subtle noise shimmers continuously at very low opacity; never blocks reading or clicking | 500 ms, infinite | 0 ms | linear | not recorded |
| Navigation and panel hover | Hover | Navigation items including "About Us", the "Ask" button, and project panels including "Northlight House" | Transitions start under the pointer but no visible change was recorded; labels and panels rest unchanged | 400 ms | 0 ms | cubic-bezier(0.44, 0, 0.56, 1) | not recorded |
| About circles | Scroll, hover | The two outlined "Design" and "Technology" circles | No motion observed; the circles rest static at all times | not recorded | not recorded | not recorded | not recorded |
| Unidentified long animations | Load | Navigation element and one unnamed element | A 10,000 ms linear animation and a 1,050 ms spring-eased animation were recorded without an identifiable property or visible effect, so nothing is built for them | not recorded | not recorded | not recorded | not recorded |

Under reduced motion, the entrance fade and scroll reveals are skipped and everything renders immediately in its final visible state, and the grain overlay rests static or is omitted entirely.

## Responsive

Responsive behaviour was verified only at the two captured sizes, 1440 by 900 and 390 by 844, so no breakpoint values are claimed. The build keeps the same single-column flow at narrow widths: the floating pill stays centred at the top with its three items and the "Ask" button still fitting on one line in smaller lettering; the hero statement scales down while staying centred and tight; the tall project panels remain full-width and taller than the viewport, one per row, with their small labels beneath; the black quote band stays full-bleed with its sentence centred; the "Selected Work", "Journal", and closing sections stack in reading order; the footer's single row wraps into stacked lines; and on the about view the photo panel stays full-bleed while the two outlined circles shrink and sit side by side or stack if space runs out, keeping their "Design" and "Technology" labels centred. The same motion applies at both sizes: the 600 ms entrance fade after a 200 ms delay, the 400 ms scroll reveals, and the 500 ms grain loop were all recorded on mobile as well as desktop. Nothing is hidden on narrow screens, and no content exists at one size that is absent at the other.

## What does not exist

- No cookie banner, consent prompt, popup, or chat widget anywhere.
- No video or audio element; all photography is still labelled placeholder panels.
- No project beyond "Northlight House" by name, and no invented project names, dates, tags, or client logos.
- No journal entries; the "Journal" section is a heading only.
- No work page, contact page, or destination behind "Work", "Contact Us", "Ask", "Get in touch", "Privacy Policy", "Terms of Service", "Photo Feed", or "Professional Network"; they are inert.
- No visible hover effect anywhere: navigation items, the "Ask" button, project panels, and footer items rest unchanged under the pointer.
- No parallax, pinned sections, horizontal scrolling, marquee, count-up, or page transition; the about view replaces the homepage instantly.
- No team list, statistics, process steps, awards, prices, newsletter field, map, or contact form.
- No further hex colours beyond the three measured values, and no proprietary typeface names.

## Build

Build two views in one page: the homepage and the about view, switching between them when "About Us" or the footer studio name is activated, instantly, with no page transition. Use the three measured hex values exactly as given — the bright blue only as a small accent inside one placeholder panel, the near-black for the quote band and deepest text, the pale grey for quiet panel grounds — and colour words for everything else. Set headlines, the quote, and section headings in a clean medium-weight sans-serif with tight spacing, labels and footer text small and plain with panel labels in grey, and keep a serif voice available for large editorial emphasis. Render every image area as a labelled placeholder panel in a flat photographic tone with its label centred at partial opacity, each homepage project panel taller than the viewport. Implement only the recorded motion: the 600 ms entrance fade with a 200 ms delay and cubic-bezier(0.27, 0, 0.51, 1) on the navigation and hero; 400 ms cubic-bezier(0.44, 0, 0.56, 1) fade-and-rise reveals as panels, headings, and the black band scroll into view; and the infinitely looping 500 ms linear grain overlay at very low opacity, pointer-transparent. Keep hover visually unchanged, the about circles static, and honour reduced motion by rendering everything settled with no grain movement.

## Verify

Check that the floating pill carries "Work", "About Us", "Contact Us", and one "Ask" button and stays visible on scroll; that the hero shows the centred Dunecastle statement and subcopy on white with nothing else; that the tall placeholder panels stack one per row, taller than the viewport, with only "Northlight House" named; that the near-black band centres its single white sentence; that "Selected Work" carries its two label lines, "Journal" is a heading only, and the closing line, inert "Get in touch", and single-row footer end the homepage. On the about view, check the full-bleed placeholder panel, the centred headline, and the two static outlined "Design" and "Technology" circles, with the footer studio name returning home. Confirm the entrance fade runs 600 ms after a 200 ms delay, scroll reveals run 400 ms, and the grain loops at 500 ms, at both wide and narrow widths. Confirm no banner, video, audio, extra hex colour, visible hover effect, invented project, journal entry, or working destination behind the inert items appears anywhere.
