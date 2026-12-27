---
title: Northlight Studio Project Index
sourceUrl: https://basedesign.com
siteType: Agency & Studio
author: tole
tags: portfolio, project-grid, filter, minimal, studio
---

# Northlight Studio Project Index

## Role

You are a senior front-end builder recreating, as a single self-contained page, the public homepage of a fictional independent creative studio called Northlight Studio. The page is not a marketing landing page with a hero slogan; it is a working project index. The work itself fills the screen from the first viewport, framed by a slim fixed header at the top, a slim fixed control panel at the bottom, and almost nothing else. Every name, client, place, date, and sentence in this specification is invented. Use only the invented content given here; do not substitute real companies, real people, real cities, or real project titles.

## Goal

Build one page that lets a visitor browse a large archive of studio projects in two ways: as a tall-card visual grid, and as a compact text index. The visitor can open a filter panel, narrow the archive by discipline and sector, switch the density of the grid, toggle a light and dark theme, open a search field, and open a full menu overlay with studio links. A persistent bottom panel carries the primary controls so they stay reachable while the grid scrolls underneath. The overall feeling is quiet, precise, and editorial: generous white space, hairline rules, small uppercase labels, large light-weight grotesque type for titles, and colour used sparingly, mostly inside the project artwork placeholders rather than in the interface chrome.

## Rules

- One page only. No routing, no backend, no build step assumptions; plain semantic HTML, CSS, and a small amount of vanilla JavaScript for the toggles, filter, search, theme, and view switch described below.
- All project artwork is represented by labelled placeholder boxes. Each placeholder is a flat muted panel with a centred caption such as "Project artwork placeholder — Harbour Museum identity" and a small index number in a corner. Never hotlink or invent image URLs.
- Every link is a placeholder link using a .example address, for example https://northlight.example/projects/harbour-museum or mailto:hello@northlight.example. Never use a real domain.
- Do not add a cookie notice, consent banner, newsletter popup, chat widget, or promotional modal of any kind. None of those belong on this page.
- Do not add testimonials, pricing, statistics counters, client logo walls, or a hero headline block. The archive grid is the hero.
- Keep the interface monochrome. Colour accents appear only inside placeholder artwork panels and in one small status dot; buttons, text, and rules stay in the neutral palette in section 1.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, disable the marquee and shorten every transition to an instant state change.
- All interactive controls must be real buttons or links with visible focus states and accessible labels, operable by keyboard alone, with Escape closing any open panel or overlay.

# Replica Specification

## §1 Palette and type

Measured palette, at most seven values, used exactly as written:

- Ink, near-black for text and dark surfaces: #121212
- Light grey panel and hairline tone: #e0e0e0
- Mid grey for secondary labels and captions: #9d9d9d
- Dark grey for muted text on light ground: #515151
- Soft grey for captions in dark theme: #757575
- Signal red, reserved for the live status dot and one placeholder accent: #ff090d
- Electric blue, reserved for one placeholder accent panel only: #4542fd

The page ground itself is a clean off-white in the light theme and the ink tone in the dark theme; describe those grounds in words rather than adding further hex values. The dark theme simply inverts the neutral scale: ground becomes ink, text becomes off-white, hairlines become dark grey, and secondary labels shift to the soft grey above. No gradients anywhere in the chrome; placeholder panels may use flat colour fields only.

Typography is a single neo-grotesque sans-serif family throughout, in light and regular weights, with tight letter spacing on large sizes and slightly opened tracking on small uppercase labels. Do not name or load any proprietary typeface; use a system grotesque stack. The scale is restrained: micro labels around 12px uppercase, body and card captions around 15px, card titles around 17px to 24px depending on grid density, panel headings around 32px, menu overlay links around 40px to 60px, and an oversized wordmark treatment reserved for the menu overlay footer. Line height is tight for titles (about 1.05) and comfortable for captions (about 1.4). Numbers in the index view use tabular figures so years and counts align in columns.

Layout constants: page side margins are narrow on small screens (about 0.8rem) and wide on desktop (about 3.2rem). The fixed header height and the fixed bottom panel height match each other, roughly 6rem on small screens and 5.6rem on large screens, so the page feels bookended by two equal bars. Grid gap is about 3.2rem horizontally with a slightly smaller row gap, giving the archive an airy, gallery-like rhythm.

## §2 Fixed header

A fixed bar pinned to the top of the viewport, full width, with a hairline rule along its bottom edge and a translucent ground so project cards slide visibly underneath it while scrolling. Left side: the wordmark "Northlight" in regular weight at about 24px, followed by a small superscript-style registered mark. Centre, on desktop only: two view links, "Projects" and "Index", presented as plain text buttons; the active view is underlined with a 1px rule offset below the text, the inactive view sits in mid grey. Right side, in order: a theme toggle button showing a sun icon in light theme and a moon icon in dark theme, drawn as thin 1px line icons about 36px; a search button with a magnifier line icon; and a hamburger button of three stacked hairlines. On small screens the centre view links move into the bottom panel and the header keeps only wordmark, theme, search, and hamburger. The header never grows, shrinks, or hides on scroll; it is a constant frame.

## §3 Project grid (default view)

Directly under the header, with top padding equal to the header height plus one row gap, sits the archive grid. On desktop it shows three columns by default. Each card is portrait format, noticeably taller than wide, roughly a 9:16 proportion, because the archive is presented like a wall of posters. A card consists of one large placeholder artwork panel filling most of the card, and beneath it a caption block: project title in regular weight, then a second line in mid grey giving discipline and year, for example "Identity, Digital — 2025". Cards have no border, no shadow, and no rounded corners; the artwork panel edge is the card edge. Hovering a card on a pointer device slightly scales the artwork panel content and darkens the caption title from dark grey to ink; the whole card is one link to a .example project address.

Invent eighteen projects so the grid scrolls for several viewports, with invented titles such as: Harbour Museum, Fjord Ferries, Atlas Coffee Roasters, Meadow Bank, Orbit Records, Paperplane Publishing, Summit Outdoor, Lumen Lighting, Casa Verde Hotels, North Pier Theatre, Velvet Radio, Kiln Ceramics, Transit Authority of Alder City, Bloom Skincare, Forge Fitness, Archive Books, Solstice Festival, and Quiet Hotels. Give each a discipline from Identity, Digital, Editorial, Packaging, Wayfinding, Campaign, and Spatial, a sector from Culture, Hospitality, Retail, Finance, Transport, Food and Drink, and Technology, and a year between 2019 and 2026. Placeholder panels cycle through flat muted fields: light grey, ink, signal red, electric blue, and soft grey, each with its caption label centred in small uppercase type and a two-digit index number in the top-left corner.

## §4 Filter panel and bottom control panel

A fixed bottom panel mirrors the header: same height, hairline rule on its top edge, translucent ground. Left side holds a pill-shaped "Filter" button with a small close cross that appears inside the pill when the panel is open. Centre holds a view-density switcher: a plus icon button that decreases the column count (cards grow larger) and a minus icon button that increases it (cards shrink), cycling the desktop grid between two, three, and four columns while keeping the portrait card proportion. Right side holds a pill-shaped "Now" button, described in section 6. On small screens the centre of the bottom panel instead shows the "Projects / Index" view links, and the density switcher is omitted because the grid is a single column.

Activating Filter slides a panel up from above the bottom bar, pushing no content; it overlays the lower part of the grid with a solid ground and a hairline top rule. Inside, filter groups are arranged as columns on desktop and stacked rows on mobile: Discipline, Sector, and Year, each group headed by a small uppercase mid-grey label and listing options as plain text toggle buttons. A selected option is shown in ink with an underline; unselected options sit in mid grey. Selecting options filters the grid live: non-matching cards are removed, matching cards reflow, and a small count line at the panel top reads, for example, "Showing 7 of 18 projects". A "Clear all" text button resets every group. If a combination matches nothing, the grid area shows a centred empty state: a short line "Nothing matches that combination yet." with a "Clear filters" button beneath it. Closing the panel with the Filter pill, its cross, or Escape slides it back down and returns focus to the Filter button.

## §5 Index view

Switching to Index replaces the card grid with a dense text table of the same eighteen projects, still respecting any active filters. Each row is separated by a hairline rule and contains, left to right: a two-digit index number in mid grey, the project title at about 24px, discipline, sector, and year right-aligned in tabular figures. On desktop the columns align to a shared grid so titles, disciplines, and years form clean vertical lines; on mobile each row collapses to title on the first line and discipline plus year in mid grey on the second. Hovering a row shifts the title a few pixels right and brings a small thumbnail placeholder, a miniature flat panel about 64px wide, into view at the right end of the row. Rows are links to the same .example project addresses as the cards. The header view links and the bottom panel remain in place, and switching back to Projects restores the grid at the previously chosen density.

## §6 Now panel

The "Now" pill in the bottom panel opens a second overlay panel, similar in construction to the filter panel, summarising what the studio is currently doing. It contains three short invented entries with a small uppercase date label each, for example: "Spring 2026 — Opening a second studio in Alder City", "Winter 2026 — Hiring a senior digital creative", and "Autumn 2025 — Harbour Museum identity shortlisted for a national award". A small signal-red dot pulses beside the panel heading "Now at Northlight" to suggest live status. Only one of the filter panel and the now panel may be open at a time; opening one closes the other. The Now pill shows its close cross while open, and Escape closes the panel.

## §7 Menu overlay, search, and footer strip

The hamburger opens a full-screen menu overlay in the ink tone with off-white text, covering header and grid. Large links, about 40px to 60px in light weight, list: Projects, Index, About, Contact, Press, Jobs. Beneath them, smaller secondary links read Instagram and LinkedIn, pointing to .example addresses, and a contact line gives hello@northlight.example and an invented studio address, "14 Lantern Street, Alder City". A close cross sits at the top right where the hamburger was. Links stagger in with a short fade and rise when the overlay opens. Escape or the close cross dismisses it and restores scroll position.

The search button expands a search field across the header: a single-line input with placeholder "Search projects" and a close cross. Typing filters both grid and index live by title, discipline, and sector; pressing Enter keeps the filter applied and closes the field; clearing the text restores the full archive. If the search matches nothing, the same empty state as the filter panel appears.

Because the archive is the page, there is no conventional multi-column footer. After the last grid row, a simple closing strip sits above the bottom panel: a hairline rule, then one line in mid grey reading "Northlight Studio — Alder City and Port Sable" on the left and "hello@northlight.example" on the right, with generous space below so the final cards are never hidden behind the fixed bottom panel.

## §8A Motion Table

Only measured motion is listed with numbers. Anything not measured is written as not recorded and must be implemented as a plain, instant state change rather than an invented animation.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Load and scroll into view | Project artwork images | Opacity fade-in as each image finishes loading | 150ms | ease-out | CDP-measured, desktop and mobile |
| Hover, focus, press | Buttons, pills, links, toggles | Background-colour and text-colour cross-fade | 150ms | ease-out | CDP-measured, desktop and mobile |
| Open and close | Filter panel | Transform slide of the panel container | 150ms | ease-out | CDP-measured, desktop |
| Open and close | Filter pill close slot | Width and margin-left change as the close cross appears or disappears | 150ms | ease-out | CDP-measured, desktop |
| Open and close | Search field | Width change of the expanding search input wrapper | 150ms | ease-out | CDP-measured, desktop |
| Open and close | Search button icons | Opacity cross-fade between the magnifier and close icons | 150ms | ease-out | CDP-measured, desktop |
| Open and close | Menu overlay | Transform slide of the menu panel; page top padding adjusts with it | 150ms | ease-out | CDP-measured, mobile |
| Open and close | Hamburger button and its lines | Background-colour and text-colour cross-fade; line width, transform, and opacity change | 150ms | ease-out | CDP-measured, mobile |
| Open and close | Mobile view switcher in the navigation | Width change | 150ms | ease-out | CDP-measured, mobile |
| Hover | Project card artwork and caption | Transform and opacity shift on the artwork panel; caption colour deepens | not recorded | not recorded | Not observed in CDP capture; keep subtle or omit |
| Idle, continuous | Marquee strip inside the menu overlay footer | Horizontal scrolling loop of the studio name separated by asterisks | 20000ms | linear | Measured stylesheet animation; not observed in CDP capture |
| Invalid input | Search field when a query matches nothing and Enter is pressed | Short horizontal shake | 700ms | cubic-bezier(.36,.07,.19,.97) | Measured stylesheet animation; not observed in CDP capture |
| Theme toggle | Whole page | Neutral palette inverts between light and dark | not recorded | not recorded | Not measured; implement as instant swap |
| View switch | Grid to index and back | Content replacement | not recorded | not recorded | Not measured; implement as instant swap |
| Menu open | Overlay links | Staggered fade and rise | not recorded | not recorded | Not measured; keep subtle or omit |
| Scroll | Header and bottom panel | No movement; bars stay fixed while content passes beneath | not recorded | not recorded | Observed fixed positioning |
| Empty state | Nothing-found message | Gentle drifting placeholder shapes | not recorded | not recorded | Animation exists in stylesheet; timing not measured |

Every transition observed in the rendered capture, on both desktop and mobile, used the same 150ms ease-out timing; no other duration or easing was observed in that pass. A secondary easing curve, cubic-bezier(.61,1,.88,1), is present in the measured stylesheet, but it was not observed in the rendered capture, so do not substitute it for the measured ease-out panel movement. No parallax, no scroll-jacking, and no entrance animations on cards beyond the artwork fade-in above.

## Responsive

Desktop at 1440px wide: three-column portrait grid by default, density switcher offering two to four columns, centre view links in the header, filter groups in columns, index view as an aligned multi-column table. Tablet widths keep two columns and move the view links toward the bottom panel. Mobile at 390px wide: single-column grid of full-width portrait cards with narrow side margins, header reduced to wordmark plus three icon buttons, bottom panel carrying Filter, the Projects/Index links, and Now, filter groups stacked, index rows collapsed to two lines, and menu links at the smaller end of their size range. The fixed header and bottom panel heights stay matched at every width, and content padding top and bottom must always clear both bars. Touch targets for pills and icon buttons are at least 44px tall. Honest limit: the mobile layout above is specified from the measured stylesheet breakpoints and column rules; any behaviour that could not be confirmed at the small viewport is described conservatively and should be treated as an approximation rather than a pixel claim.

Capture note: rendered-motion verification was completed in a later capture pass at desktop (1440x900) and mobile (390x844) sizes. That pass recorded genuine started transitions in both viewports, all at 150ms ease-out, covering artwork fade-in, button and link colour changes, the filter panel slide, the expanding search field and its icons, and on mobile the menu overlay and hamburger lines. Rows marked as stylesheet-measured only were not observed in that pass and are labelled as such. The responsive description rests on measured stylesheet breakpoints together with the two captured viewports.

## What does not exist

There is no hero headline, no introductory paragraph, no services list, no team section, no testimonial, no pricing table, no newsletter form, no blog feed, and no map on this page. There are no rounded card corners, no drop shadows, no gradients in the interface, and no colour in the chrome beyond the single red status dot. There is no cookie or consent banner and no popup of any kind. Project detail pages, about and contact pages, and press and jobs pages are linked but are not part of this build; every such link points to a .example address. Real client names, real project titles, real photography, and real studio locations do not appear anywhere; all content is the invented material in this specification.

## Build

Build a single page with semantic landmarks: a header element for the fixed top bar, a main element containing the grid section, the index section, and the closing strip, a nav element for the menu overlay, and a footer element repurposed as the fixed bottom control panel. Represent the eighteen projects once, as a data list in JavaScript, and render both the grid cards and the index rows from that single list so filtering, searching, and view switching always stay in agreement. Keep state in four variables: active view, column density, selected filters, and search text; re-render on any change and update the showing-count line. Persist the theme choice and density choice in local storage so a returning visitor keeps their preference, defaulting to light theme and three columns. Placeholder artwork panels are divs with role img and an aria-label naming the invented project. Ensure the page works with JavaScript disabled to the extent that the grid of eighteen cards is present in the initial markup or rendered on load without waiting for interaction. Use no external fonts, no external images, no libraries, and no network requests of any kind.

## Verify

Check the finished page against this list before calling it done. The header and bottom panel are fixed, equal in height, and content scrolls beneath both without being hidden at the top or bottom. The grid shows eighteen portrait cards in three columns on desktop, and the density switcher cycles two, three, and four columns without breaking card proportions. Filter selections narrow the grid and the index together, the count line updates, clear-all restores eighteen, and an impossible combination shows the empty state. Search narrows by title, discipline, and sector, and clearing it restores the archive. The index view lists the same projects with aligned year figures. The Now panel and filter panel never open simultaneously. The menu overlay covers the screen, lists the six large links, and closes with Escape. The theme toggle inverts the neutral palette and persists after reload. At 390px wide there is no horizontal scrolling, cards are single column, and every control remains reachable in the header or bottom panel. Motion matches the table: 150ms ease-out micro transitions, a 20s linear marquee loop, a 700ms shake on a fruitless search, and no invented animation elsewhere. Finally, confirm no real brand, person, place, or domain appears anywhere, every link uses a .example address, and no consent banner or popup exists.
