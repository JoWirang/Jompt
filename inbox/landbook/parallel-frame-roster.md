---
title: Parallel Frame Roster
sourceUrl: https://doubleyoumanagement.net/
siteType: Agency & Studio
author: tole
tags: artist-roster, photography, editorial, portfolio, minimal
---

# Parallel Frame Roster

## Role

Act as a senior front-end designer and developer building a single-page homepage for a fictional artist representation studio. The studio represents photographers, a photographer-director, a director and director of photography, and a set designer. Treat the page as an editorial gallery first and a sales page second: large imagery, restrained type, generous white space, and almost no explanatory copy.

## Goal

Build one polished homepage that opens with a brief full-screen intro, settles into a full-viewport media banner listing seven represented artists, then continues into a long, quiet stream of featured project collections, and closes with a tall pale footer containing a small email form. The finished page must feel calm, expensive, and image-led, with names and disciplines doing nearly all of the verbal work.

## Rules

- Use only fictional names, project titles, and contact details. Every email address and outbound link uses a `.example` address, for instance `studio@parallelframe.example` and `https://parallelframe.example/artists`.
- Represent every photograph and film with a labelled placeholder box. Each placeholder states its role and aspect ratio in small text, for instance `[Placeholder: hero portrait photograph, full-bleed]` or `[Placeholder: project still, 2:3 portrait]`. Never hotlink real photography and never invent a stock-photo URL.
- Keep corners square on imagery, cards, inputs, and buttons. The only rounded shapes are the three thin lines of the mobile menu trigger and small circular indicators if any are added.
- Add no cookie banner, no consent dialog, no chat widget, no pop-up, no pricing, no testimonials, no statistics band, and no marketing claims section.
- Keep copy minimal. Navigation, artist names, disciplines, project titles, one short section heading, form labels, and footer links carry the page.
- Motion stays slow and soft: fades and gentle scale changes only. Nothing bounces, spins, or slides in from far off-screen.
- Respect reduced-motion preferences by removing the intro sequence and shortening fades to near-instant state changes.
- Make every interactive element reachable and visible by keyboard, with a clear focus outline that remains visible over photography.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as listed here and nowhere replaced with invented tints:

- Paper white `#fff` — page background, intro overlay, and the ground behind the project stream.
- Ink black `#000` — primary text, the hero media ground behind loading imagery, and hairline borders.
- Soft black `#333` — secondary dark text where pure black would feel too hard.
- Off-white `#f7f7f7` — text and logo treatment placed over hero photography, plus the palest surface tone.
- Mid grey `#9a9a9a` — inactive artist names in the hero list, form underlines, and quiet footer details.
- Signal green `#aeff52` — reserved for a tiny success or active indicator only; never a background field.
- Signal red `#ff4949` — reserved for form error text only; never decoration.

Imagery supplies all remaining colour. Placeholder boxes therefore use flat neutral fills with a one-pixel hairline edge and a centred label, so the composition reads correctly before real photography exists.

Typography has two voices. The first is a refined book serif with a true italic, used for artist names, project titles, disciplines in italic, and the single section heading. It feels literary rather than corporate: moderate contrast, calm apertures, no display flourishes. The second is a clean neutral grotesque sans for navigation, form labels, buttons, and footer text, set small and often uppercase with slight letter spacing in the footer.

Measured type scale, based on a root size that steps from roughly fourteen pixels on small screens to sixteen pixels on large screens and twenty pixels on very wide screens: navigation and small labels sit near 0.75rem to 0.875rem; body text near 1rem; project and artist names in the stream near 1rem to 1.25rem; the section heading near 1.5rem to 2rem; hero artist names larger, roughly 1.5rem to 2rem depending on viewport. Line height stays near 1.2 for headings and 1.4 for small text. Artist names in the stream are uppercase; disciplines beside them are italic serif in normal case, creating a quiet name-versus-craft contrast on every caption line.

Spacing follows a measured ladder: 0.25rem, 0.5rem, 0.75rem, 1.25rem, 1.5rem, 2rem, 3rem, 4rem, then a dramatic 10rem step used for the large breathing gaps between major blocks. Page side padding is generous on desktop, near 3rem, and tightens on mobile. Content width is fluid with wide margins rather than a narrow centred column; the project stream stretches close to the viewport edges while captions stay aligned to a strict left grid.

## §2 Intro overlay

On first load, a fixed full-viewport white overlay covers the page and the page behind it cannot scroll. Centred in the overlay sits an oversized wordmark placeholder, spanning most of the viewport width, with a square media placeholder overlapping slightly right of centre at roughly forty-two percent of the wordmark width. The sequence is staged: the wordmark fades in, the square media fades in with a slight horizontal settle, then both fade away and the overlay itself fades out, revealing the hero banner already in place. The header stays hidden and non-interactive during the intro. Keep the whole sequence brief and skippable by a click or key press, and skip it entirely under reduced-motion settings. After exit, remove the overlay from the accessibility tree and restore scrolling. Never replay the intro on in-page navigation.

## §3 Header

A fixed header sits at the top with transparent background over the hero. Left side carries the wordmark as a labelled placeholder, roughly nineteen rem wide on desktop, in the off-white treatment while over photography. Right side carries three navigation links in small sans type: Artists, About, Contact. Links are plain text with no pills, underlines, or icons, spaced with a small gap near fourteen pixels. As scrolling moves past the hero into the white stream, the header treatment inverts to dark text on a transparent or paper ground, with a soft colour transition. Near the footer, the header fades away entirely so the closing block stands alone. On narrow screens the three links collapse behind a three-line menu trigger, twenty pixels square, whose lines are two pixels thick with fully rounded ends, offset six pixels above and below centre. Opening the menu drops a full-width white panel from under the header with the three links stacked, centred, and set large near 2rem; the trigger lines rotate into an X and the middle line fades out. Closing reverses the same states.

## §4 Hero media banner

The hero fills the full viewport height, using the small-viewport height unit on mobile so browser chrome never crops the composition, and it sticks briefly while the following white content begins to cover it on scroll. The background is a stack of seven full-bleed media items, one per represented artist: five portrait or landscape photographs and two muted looping film placeholders, each cropped to fill, centred on its subject. Only the active item is visible; inactive items are fully transparent and hidden from interaction. A black ground sits behind the stack so loading never flashes white.

Over the media, content aligns to the bottom in a three-column arrangement on desktop: the artist list on the left, an optional short intro line in the middle column, and a small down-arrow at the right. Side and bottom padding sit near 3rem. The artist list is a vertical stack of seven names with half-rem gaps. Each entry pairs an uppercase serif name with an italic discipline beside or just after it: five photographers, one photographer-director, one director and director of photography, and one set designer, with fictional names throughout, for instance Mara Venn — Photographer; Theo Lark — Photographer and Director; Ines Halden — Photographer; June Park — Photographer; Cleo Marchand — Set Designer; Rowan Ellis — Director and DP; Nils Avery — Photographer.

Inactive names render in mid grey at reduced opacity, and their discipline labels are invisible. The active name turns off-white at full opacity and its discipline fades in. Hovering, focusing, or tapping a name activates the matching media item with a crossfade, so the list behaves as a quiet index to the imagery. The whole media area also advances on a slow automatic cycle when nobody interacts, pausing on hover, focus, or reduced-motion settings; the exact cycle interval is not recorded, so choose a calm interval near five seconds and label the choice as an implementation decision in code comments. The down-arrow is a small sixteen-pixel chevron or arrow glyph at the bottom right that scrolls to the section heading below. Focus on a media item or name shows an inset off-white outline offset inward so it reads over bright photography.

On mobile the three columns collapse: the artist list moves to the lower left with names at reduced opacity except the active entry, the intro line drops away or sits above the list, and the down-arrow shrinks to twelve pixels near the bottom right with safe-area padding respected.

## §5 Section divider

Below the hero, after a large top gap near the 10rem spacing step, a single short heading reads News, set in the serif voice near 1.5rem to 2rem, left-aligned to the page margin. No rule line, no eyebrow label, no paragraph follows it. The heading acts as a hinge between the roster banner and the project stream, and the white space around it does the separating work.

## §6 Single featured collection

Immediately after the divider, one featured project stands alone, centred, at large scale. Its media placeholder keeps a portrait ratio near 2:3 and is height-limited to the viewport minus the header and caption space, using contain fitting so the whole frame shows without cropping. Beneath it, a caption row pairs the project title, for instance Sisters in Winter Light, with the artist name in uppercase and the discipline in italic, baseline-aligned with a generous gap on desktop and stacked on mobile. The media, title, and artist name are all links to the same fictional project address on the `.example` domain. This single large moment sets the rhythm before the denser grid begins, so keep it uncrowded: no border, no shadow, no background panel.

## §7 Project collection stream

The main body is a repeating series of collection blocks, seven in total, each a wrapping flex row with a wide column gap near 4rem and row gaps near 2.5rem. Within each block, project items take one of three widths on desktop: standard items at roughly one quarter of the row, wide items at roughly one half, and occasional empty whitespace cells that hold the grid open without content, creating deliberate pauses and an asymmetric editorial rhythm. Whitespace cells are invisible on smaller screens. Between collection blocks, vertical gaps reach the 10rem spacing step, so each block reads as its own spread.

Fifteen projects appear across the stream. Each project item contains a media placeholder, then a caption: project title first, then a row with the artist name uppercase and discipline italic. Titles stay short and evocative, for instance Orchard Static, The Quiet Wardrobe, Paper Monument, False Confessions, Trailhead Study, Glass Meridian, Contrapposto in Blue, Desert Atelier, Market Hours, Alpine Shell, Denim Field Notes, Clockwork Coast, Salt and Cedar, Summit Kit, and The Long Table. Assign each title to one of the seven fictional artists and keep disciplines consistent with the hero list. Most placeholders use portrait ratios between 4:5 and 2:3; wide items use landscape or square ratios. Media fills its cell width completely with square corners and no border.

Hovering a project slightly dims its neighbours within the same block while the hovered item stays full strength, and the placeholder image scales gently to about 1.05 inside its frame without changing the frame size. Captions never move. The whole item is one link with an accessible name combining title and artist. A second single featured collection, identical in construction to the first, interrupts the stream after several blocks, resetting the pace before the final collection blocks and footer.

## §8 Footer and email form

The footer is a tall pale block, at least four hundred pixels high on mobile and roughly five hundred twenty pixels on desktop, with a very light grey wash over paper white. Inside, content spreads between top and bottom with uppercase small sans text near 0.75rem. The top row holds a compact email form on one side and link lists on the other. The form has a single email field with a visible Email label, a required marker, an underline-style input with a mid-grey bottom border, and a plain Submit button; a bottom hairline separates the form area from what follows. Submitting with an empty or malformed address shows error text in the signal red; a valid submission shows a short confirmation with the signal green used only as a tiny indicator. No password field, no name field, no checkbox cluster.

Footer links include Instagram, Site Credits, Privacy Policy, and Back to top, all pointing at `.example` addresses except Back to top, which smooth-scrolls to the hero. A large wordmark placeholder anchors the lower footer, echoing the intro. The bottom row repeats the small link treatment with generous spacing. Keep the footer quiet: no address block, no phone number, no social icon row, no newsletter headline beyond the form label itself.

## §8A Motion Table

Durations below come from measured style values and rendered capture evidence reconciled in that order; anything unobserved is marked not recorded rather than estimated.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Intro wordmark | Opacity 0 to 1 | 1100 ms | ease |
| Page load, staged | Intro square media and its frame | Opacity 0 to 1 with slight horizontal settle | 1400 ms | ease |
| Intro exit | Intro overlay | Opacity 1 to 0, then removed | 900 ms | ease |
| Intro exit | Page content beneath overlay | Opacity 0 to 1 with a small upward settle | 800 ms | ease |
| Hero activation change | Hero media items | Crossfade, outgoing hidden after fade | 300 ms | ease |
| Hero activation change | Artist name colour and opacity | Grey to off-white, reduced to full opacity | 240 ms | ease |
| Hero activation change | Discipline label | Opacity 0 to 1 | 240 ms | ease |
| Header scroll state | Header background, text colour, opacity | Colour inversion over white stream | 250 ms | ease |
| Menu trigger toggle | Trigger lines | Rotate to X, middle line fades | 250 ms | ease |
| Menu panel open | Mobile menu panel | Clip reveal from top edge | not recorded | not recorded |
| Project hover, desktop | Placeholder media | Scale 1 to 1.05 inside frame | 1000 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Project hover | Sibling project items | Opacity dims while hovered item stays full | 180 ms | ease |
| Scroll into view | Fade-in blocks | Opacity 0 to 1 | 1000 ms | ease-in-out |
| Scroll into view, short variant | Fade-in blocks | Opacity 0 to 1 | 300 ms | ease-in-out |
| Slide-down entrance | Entering banner elements | Translate from 3rem above to rest | 1000 ms | ease-in-out |
| Wipe reveal | Clipped media frames | Clip path opens from bottom edge | 700 ms | cubic-bezier(0.33, 1, 0.7, 1) |
| Artist index hover preview | Preview media | Opacity 0 to 1 | 300 ms | ease-out |
| Link and button hover | Text links | Opacity or colour softening | 160 ms to 200 ms | ease-out |
| Hero automatic cycle interval | Hero media stack | Advance to next artist | not recorded | not applicable |
| Footer approach | Header | Opacity 1 to 0, pointer events off | not recorded | not recorded |
| Back to top activation | Page scroll | Smooth scroll to hero | not recorded | not recorded |

Shared timing tokens: a standard duration of 300 ms and a signature easing curve of cubic-bezier(0.22, 1, 0.36, 1) recur across the interface, so define both once and reuse them. Keyframe vocabulary is limited to fade-in, slide-down, a small shake reserved for form errors, a marquee translation kept unused on this page, and the artist preview fade. Reduced-motion settings collapse every duration in the table to a near-instant state change and remove the intro and automatic hero cycle.

## Responsive

Measured breakpoints cluster at 640, 768, 1024, 1200, 1400, 1600, and 2100 pixels, with the decisive shifts at 640 and 1024. Below 640 pixels: the header shows the menu trigger instead of inline links; the hero artist list sits lower-left with smaller type and safe-area bottom padding; project items stack full width; whitespace cells disappear; captions stack name over discipline; the footer form and links stack vertically. Between 640 and 1023 pixels: project items sit two per row, wide items span the full row, the hero keeps its bottom-aligned list, and the menu remains behind the trigger. At 1024 pixels and wider: inline navigation appears, the hero uses its three-column bottom arrangement, standard projects sit four per row, wide items take half the row, and side padding reaches its full measure. Root type steps up at the largest widths so the composition scales rather than stretching. The single featured collections cap media height against the viewport at every size. Honest limits: exact behaviour between 1600 and 2100 pixels and the precise hero cycle timing were not verified live, so keep those ranges fluid and free of fixed heights that could crop captions.

## What does not exist

No hero headline, subheading, or call-to-action button. No about paragraph, services list, client logo wall, pricing, statistics, testimonials, team grid, blog cards, search field, filter bar, or pagination on this homepage. No sidebar, no breadcrumbs, no sticky purchase bar. No rounded cards, drop shadows, gradients, or decorative blobs. No cookie or consent banner of any kind. The page is header, intro, hero roster banner, one-word divider, featured singles, project stream, and footer — nothing else.

## Build

Build a single static page with semantic landmarks: header, main, section elements for the banner, divider, featured singles, and each collection block, and footer. Use a small script only for the intro sequence, hero activation and cycle, header scroll state, mobile menu, and form validation messages. Define the palette, spacing ladder, standard duration, and signature easing as custom properties. Placeholder media are figure elements with labelled boxes preserving aspect ratio, so swapping in real photography later changes no geometry. Artist data lives in one list driving both the hero names and caption consistency. Ensure the page works with scripting disabled: hero shows the first artist, all names and projects remain readable, and the intro overlay never blocks content.

## Verify

Check the intro plays once, exits cleanly, and never traps scrolling. Activate every hero name by pointer, touch, and keyboard and confirm the matching media crossfades and the discipline appears. Scroll the full stream and confirm header inversion, footer fade, four-across desktop rows, two-across tablet rows, and single-column mobile stacking with no horizontal overflow at 390 and 1440 pixel widths. Hover projects to confirm sibling dimming and gentle media scale. Submit the form empty, malformed, and valid to confirm red error and green confirmation treatments. Confirm every link and email uses a `.example` address, every media slot is a labelled placeholder, corners stay square, and reduced-motion settings remove the intro and cycle. Finally, confirm no extra sections, banners, or marketing blocks were added beyond this specification.
