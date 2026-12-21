---
title: Swatchwell
sourceUrl: https://hexful.com
siteType: SaaS & Tools
author: tole
tags: colour-palettes, palette-grid, design-tool, sidebar, dark-mode
---

# Swatchwell

## Role

You are a front-end developer building Swatchwell, a fictional colour-palette browsing tool presented as a single-page application. The page is an application shell, not a marketing page: a left sidebar carries the brand, two promotional cards, a saved-palettes entry, an eight-item tool navigation, a horizontally scrolling featured-on ticker, and a small footer row with a browser-extension link, a copyright line, social marks, and a light/dark theme toggle. The main column holds a large heading, a rounded search bar, a row of style filter pills with a sort control at its end, and a grid of palette cards, each a tall rounded rectangle divided into horizontal colour bands with save, mixer, copy, and tag affordances that appear on hover or focus. Only the palettes view is built; the other tools exist as navigation labels and open nothing. Add nothing beyond this specification: no hero section, no pricing, no testimonials, no blog, no newsletter block, and no footer columns.

## Goal

One self-contained page that feels like a quiet, utilitarian design tool: a white ground, near-black text, light grey borders and surfaces, fully rounded pills, and all of the saturation coming from the palette cards themselves. The catalogue is runtime product data on the reference page and no real palette values are available to this prompt, so the eighteen cards below are stand-ins built from named colours only, with no colour value printed anywhere on a card. Motion is exact where it was measured in rendered capture: cards fade, rise, and settle from a slight scale with a short stagger; the featured ticker travels continuously; a small online-presence dot pulses and pings; the letters of the search placeholder fade in one by one; card affordances fade in on hover; and switching the theme crossfades the whole interface's colours. Where a duration was not recorded, the element rests in its final readable state or changes plainly. Load nothing external and play no audio.

## Rules

- Use only the fictional product name, sponsor name, featured-on names, palette names, tags, and copy written in this prompt. No real brand, sponsor, directory, or publication name appears anywhere.
- Print no colour value anywhere: no hex code, no rgb or hsl triplet, on cards, in the search bar, or in labels. Palette bands are named colours only, chosen from the lists below.
- Keep the interface palette to the named colours in the palette section; do not introduce hex values for the interface either, including shadows, gradients, borders, and placeholder fills. The reference interface colours were measured as design tokens, but their literal values are not carried into this prompt, so named-colour stand-ins are used throughout and must not be presented as measured values.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for opening the search presets panel, for sorting, for saving a palette, or for loading further cards.
- Respect reduced-motion preferences: when reduced motion is requested, show every card settled and sharp at once, hold the featured ticker still, keep the online dot as a plain static dot, show the search placeholder as static text, and switch themes instantly.
- All links point to in-page anchors or to addresses ending in .example. The sponsor contact address is hello@swatchwell.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: sponsor logo".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, even though one exists on the reference page.

# Replica Specification

## §1 Palette and type

Interface colours, named only, with no hex values anywhere in the build:

- White: the page ground, the sidebar ground, card tag chips, and the small circular icon buttons on cards.
- White smoke: very light grey surfaces — promotional cards, resting filter pills, the search bar fill, and hover fills in the navigation.
- Black: primary text, the active filter pill fill, the active navigation item's text, and primary actions. Read it as near-black in spirit; the named colour is the stand-in.
- Dim grey: secondary and muted text, resting navigation labels, the saved count, and footer text.
- Gainsboro: light grey borders on cards, pills, promotional panels, and hairline dividers.
- Silver: stronger borders and the resting edge of the search bar.
- Dark slate grey: the hover fill for dark controls.
- Royal blue: the link and focus accent, used sparingly.
- Sea green: a small primary accent reserved for the online-presence dot and the saved state.

The dark theme swaps the same roles rather than adding new colours: a near-black ground (black), dark grey elevated surfaces (dark slate grey and dim grey at partial opacity), very light grey text (white smoke), light grey muted text (silver), dark grey borders (dim grey), and a light hover fill (gainsboro). The saturated colour on the page comes only from the palette card bands, which are product data rendered as named colours; interface chrome stays neutral in both themes.

Typography by character only, never by name. Display lettering — the brand name and the main heading — is a clean geometric sans-serif at a semibold weight. Interface text is a grotesque sans-serif at regular to medium weights, small and compact: filter pills and controls sit at about fourteen pixels, pills about thirty-four pixels tall with fully rounded corners, and the search bar about forty pixels tall and roughly three hundred to three hundred and twenty pixels wide. Section titles in the sidebar are small, quiet, and dimmed. Nothing is set in a serif or a display face. Corners: pills and the search bar are fully rounded, palette cards have a moderate radius of about twelve pixels, promotional cards and panels are gently rounded, and icon buttons on cards are perfect circles.

## Application shell

A two-column shell on a white ground, content capped at a wide maximum of about fourteen hundred pixels. The sidebar is a fixed-feeling left column of roughly two hundred and sixty-four pixels — its exact width is set by script on the reference page and is not measurable from the fetched files, so this width is a stand-in — and it stays in place while the main column scrolls. The main column holds the heading row, the search bar, the filter row, and the palette grid, and it scrolls without a reachable footer: on the reference page further cards load endlessly as the visitor scrolls, but in this build the eighteen stand-in cards are the whole catalogue and nothing loads beyond them. A back-to-top button appears once the page has scrolled, fading and sliding in at the measured timing in the motion table. On narrow screens the shell rearranges into a top navigation bar with a menu button, described under Responsive.

## Sidebar

At the top, the brand row pairs a small square logo placeholder, labelled "Placeholder: Swatchwell logo", with the name "Swatchwell" in the geometric display sans. Near the brand sits a small online-presence dot in sea green with a pulsing ring and an expanding ping ring around it, both looping at the measured eighteen-hundred-millisecond timing; it is decorative chrome with an accessible label such as "Designers online now", and it carries no count.

Below the brand stand two promotional cards on white-smoke surfaces with gainsboro borders. The first is a sponsor card: a placeholder panel labelled "Placeholder: sponsor logo" for the fictional sponsor "Moodboard Weekly", one short line saying it is where designers gather interface inspiration, and a "Visit website" link to an address ending in .example. The second card invites sponsors to put their brand in front of the tool's daily designer audience, headed "Become a sponsor" with a "Get in touch" link to hello@swatchwell.example. Neither card carries a real logo, audience figure, or price.

Next, the saved entry: the label "Saved" with a count of zero beside it, quiet and dimmed. Below it, a small section title "Tools" heads the eight-item tool navigation, in this order, the first item active with dark text and a light surface while the rest rest dimmed:

1. "Colour Palettes" — the active item, this view.
2. "Gradients"
3. "Shades"
4. "Combinations"
5. "Palette Maker"
6. "Gradient Maker"
7. "Image Picker"
8. "Contrast Checker"

Items two to eight are plain navigation labels pointing at in-page anchors; their views are not built and selecting one changes nothing beyond, at most, the active styling. Do not invent tool panels behind them.

Near the bottom of the sidebar, a small section title "Featured" heads the featured-on ticker: a horizontally scrolling marquee strip of fictional directory names, each with a small placeholder icon, duplicated into two identical sets so the strip can loop seamlessly by travelling half its own width. The eight fictional names, in order, are "Launch Ledger", "One Page Parade", "Site Safari", "Interface Index", "Minimal Shelf", "The Daily Grid", "Found & Filed", and "Studio Signals". The strip travels continuously at the rendered timing in the motion table, pauses for no one, and must not widen the sidebar or the page; overflow is clipped inside the strip. The names are plain text with placeholder marks, not links to real directories.

The sidebar footer row holds an "Add to browser" link to an address ending in .example, the line "© 2026 Swatchwell", small social placeholder marks, and the light/dark theme toggle. The toggle is a real working control: activating it swaps the whole interface between the light and dark named-colour themes, with colours crossfading at the measured three-hundred-millisecond timing, and it remembers nothing between visits in this build.

## Header, search, and filters

The main column opens with the heading "Colour Palettes" in large bold geometric lettering. Beside and below it sits the rounded search bar: a bare text input, not wrapped in a form element, about forty pixels tall, with a small search icon button at its end. Its placeholder invites searching by colour, in the spirit of "Try a colour", and the placeholder's letters fade in one by one at the measured one-hundred-and-twenty-millisecond timing, cycling as a quiet ambient loop; the exact placeholder wording beyond that invitation was not recorded, so keep it to the invitation and print no colour value in it. The search was not used during observation and renders static in this build: typing filters nothing, and submitting does nothing. A presets affordance beside the search opens a small panel of style and hue shortcuts headed "Presets"; its opening was not timed, so show and hide it plainly with no invented duration, and its shortcuts are inert labels. A "Saved" button sits in the header actions as a quiet secondary control; it opens nothing in this build.

Below the heading row, the filter row is a horizontally scrollable strip of fully rounded pills naming palette styles, the first active with a dark fill and light text, the rest resting on white-smoke surfaces with dimmed text that darkens on hover at the measured one-hundred-and-fifty-millisecond timing. The ten pills, in order: "All", "Warm", "Cool", "Pastel", "Vibrant", "Muted", "Earth", "Dark", "Neon", "Neutral". Selecting a pill moves the active styling to it and may narrow the stand-in grid to cards carrying that style tag; no result count is shown and no loading state is invented. At the end of the row sits a sort control offering three orderings — "Recent", "Popular", and "Oldest" — as a plain select or small menu; changing it reorders the stand-in cards plainly, with no recorded timing, and the default order is the order listed below.

## Palette grid

Cards sit in a grid with even gaps of about one rem: four columns at the observed desktop width, stepping through the column counts described under Responsive. Each card is a tall rounded rectangle at roughly a four-to-five aspect ratio with a minimum height near two hundred and eighty pixels, divided into five horizontal colour bands of unequal height, the largest band first and the bands narrowing down the card. There is no title, value, or caption printed on a card at rest; the bands are the whole card. Hovering or focusing a card fades in its affordances at the measured two-hundred-millisecond timing: a save icon and a mixer icon as small white circles near the top of the card, a copy affordance, and a tags overlay at the top left listing the card's style tags as small chips. The card itself does not lift, scale, or cast a growing shadow on hover — no such mechanism was measured — so only the affordances move. The affordances are labelled buttons for assistive technology, but in this build they perform no saving, mixing, or copying, and no confirmation toast appears; any state change they show is plain and untimed.

Cards enter by fading in while rising about twenty-two pixels and settling from a slight ninety-six-percent scale, at the measured seven-hundred-and-twenty-millisecond timing with a short stagger between neighbours. Eighteen cards were caught entering in each rendered capture, with stagger delays stepping by forty milliseconds up to about three hundred and twenty; build all eighteen below and play the entrance once on load. On the reference page the same entrance serves cards appended by endless scrolling; here nothing appends, so the entrance never replays on scroll.

The eighteen stand-in palettes, in default order. Each lists its five named-colour bands from largest to smallest, then its style tags. These are illustrative stand-ins, not the reference catalogue, and no value is printed for any band:

1. "Harbour Dusk" — midnight blue, steel blue, cadet blue, powder blue, alice blue. Tags: Cool, Muted.
2. "Orchard Morning" — dark olive green, olive drab, yellow green, pale goldenrod, cornsilk. Tags: Earth, Warm.
3. "Paper Lantern" — firebrick, indian red, light coral, misty rose, seashell. Tags: Warm, Pastel.
4. "Static Bloom" — medium violet red, deep pink, hot pink, light pink, lavender blush. Tags: Vibrant, Neon.
5. "Slate Quarry" — dark slate gray, slate gray, light slate gray, silver, white smoke. Tags: Neutral, Dark.
6. "Citrus Stall" — dark orange, orange, gold, khaki, lemon chiffon. Tags: Warm, Vibrant.
7. "Fern Hollow" — dark green, forest green, sea green, medium aquamarine, honeydew. Tags: Earth, Cool.
8. "Velvet Hour" — indigo, dark slate blue, slate blue, medium purple, lavender. Tags: Dark, Cool.
9. "Sandstone Steps" — saddle brown, sienna, peru, burlywood, antiquewhite. Tags: Earth, Muted.
10. "Glacier Milk" — teal, dark cyan, light sea green, pale turquoise, azure. Tags: Cool, Pastel.
11. "Ember Signal" — maroon, brown, chocolate, sandy brown, peach puff. Tags: Warm, Dark.
12. "Meadow Static" — lime green, medium sea green, spring green, pale green, mint cream. Tags: Neon, Vibrant.
13. "Rosewood Desk" — dark red, rosy brown, tan, wheat, linen. Tags: Muted, Earth.
14. "Night Market" — navy, medium blue, dodger blue, sky blue, light cyan. Tags: Dark, Vibrant.
15. "Butter Paper" — goldenrod, dark khaki, pale goldenrod, beige, ivory. Tags: Pastel, Neutral.
16. "Plum Orchard" — purple, dark orchid, medium orchid, plum, thistle. Tags: Cool, Muted.
17. "Brick Kiln" — dark salmon, salmon, light salmon, bisque, floral white. Tags: Warm, Pastel.
18. "Graphite Rain" — black, dim gray, gray, dark gray, gainsboro. Tags: Neutral, Dark.

Palette names are for this specification and for accessible labels only; they are not printed on the cards at rest, matching the reference cards, which show bands alone until hovered.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 2,575 started animations on a page 1,676 pixels tall, and the mobile capture at 390 by 844 recorded 393 started animations on a page 4,358 pixels tall, with no errors in either capture. The headline findings refine the older static reading of this page: the card entrance genuinely staggers in forty-millisecond steps; the featured ticker's rendered travel runs at sixty seconds on desktop even though its stylesheet animation is forty-eight; the online dot's pulse and ping are real looping animations, not static chrome; the search placeholder's letters fade individually; the mobile menu items rise with a measured stagger; and activating the theme toggle crossfades colours across the whole interface, which accounts for the great majority of desktop events. Consent controls were never clicked in either capture and no consent element is built. A scatter of very short fractional opacity durations was also recorded during hover passes; these read as interrupted transitions reversing mid-flight, their phases were not pinned down, and no separate effect is built for them. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load / scroll-append | Palette cards | Card fades in while rising about 22 px and settling from 0.96 scale; eighteen cards caught in each capture, stagger delays stepping 40 ms from 0 to about 320 ms | 720 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Continuous | Featured ticker track | Track travels horizontally by half its width and loops, two identical name sets; rendered desktop travel measured at 60000 ms, stylesheet animation at 48000 ms — build the rendered 60000 ms | 60000 ms | linear |
| Continuous | Online-presence dot, pulse ring | Ring pulses around the dot, looping indefinitely | 1800 ms | cubic-bezier(0.45, 0, 0.22, 1) |
| Continuous | Online-presence dot, ping ring | Ring expands and fades around the dot, looping indefinitely | 1800 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Ambient | Search placeholder letters | Placeholder letters fade in one by one, cycling; 49 letter fades caught on desktop, 84 on mobile | 120 ms | ease-out |
| Hover / focus | Palette card affordances | Save and mixer icon circles, copy affordance, and tags overlay fade in; the card itself does not lift or scale | 200 ms | ease |
| Hover | Style filter pills | Pill background, text, and border colours shift, text darkening; stylesheet value, consistent with capture | 150 ms | ease |
| Click | Theme toggle | Whole interface swaps light and dark themes; text, background, border, and icon colours crossfade across the page | 300 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Click | Mobile menu items | Menu items rise and fade in with stagger delays from 24 ms stepping by 32 ms to 280 ms; mobile capture only | 580 ms | cubic-bezier(0.22, 0.61, 0.36, 1) |
| Click | Mobile menu toggle lines | Toggle lines transform between menu and close states; mobile capture only | 220 ms | ease |
| Click | Promotional card popover | Small promotional card fades and shifts in beside its trigger in the header | 160 ms | ease |
| Scroll | Back-to-top button | Button fades, slides, and becomes visible once the page has scrolled, and reverses near the top | 200 ms | ease |
| Click | Search presets panel | Panel of style and hue shortcuts shows and hides; no timed rule recorded | not recorded | not recorded |
| Click | Sort control | Cards reorder between recent, popular, and oldest; no timing recorded | not recorded | not recorded |
| Click | Save, mixer, and copy affordances | No saving, mixing, copying, or toast recorded in this build; buttons rest labelled and inert | not recorded | not recorded |
| Scroll | Endless loading | Further cards load endlessly on the reference page; this build's eighteen cards are the whole catalogue and nothing appends | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured. On desktop the sidebar stands at the left, the main column scrolls beside it, and the grid shows four columns. The grid steps down from five columns at very wide widths through four and three to two and finally one across a wide range of breakpoints; the exact breakpoint widths beyond that progression must not be presented as measured, so choose conservative steps that keep four columns at desktop width, two columns at phone width, and one column only on the narrowest screens. Cards keep their four-to-five proportion and band structure at every column count, and the affordances must be reachable by focus and touch, never by hover alone.

Below the tablet steps the sidebar gives way to a top navigation bar: the brand at the left, a promotional trigger and the search affordance in the bar, and a menu button at the right whose lines transform at the measured two-hundred-and-twenty-millisecond timing. Opening the menu reveals the tool navigation, saved entry, featured names, and footer controls as a list whose items rise in at the measured five-hundred-and-eighty-millisecond timing with the recorded stagger. The heading, search bar, and filter pill strip stack above the grid; the pill strip scrolls sideways within itself with its sort control reachable at its end, and it never widens the page. The featured ticker, where shown on narrow screens, keeps its travel clipped inside its strip. The theme toggle remains reachable in both layouts. Nothing may scroll horizontally at 390 pixels wide, and every control stays keyboard reachable with a visible focus outline in both themes.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere.
- No real palette catalogue, colour values, or printed codes of any kind; eighteen named-colour stand-in cards only.
- No endless loading, pagination, or load-more control; the eighteen cards are the whole grid.
- No working search, presets filtering, saving, mixing, copying, or confirmation toast; those controls rest labelled and inert.
- No gradients, shades, combinations, maker, image-picker, or contrast-checker views behind the navigation labels.
- No card lift, scale, or shadow growth on hover; only the affordances fade.
- No real sponsor, directory, publication, logo, or social account; fictional names and placeholder marks only.
- No pricing, testimonials, blog, team, about section, contact form, or footer columns.
- No audio, video, canvas artwork, or external media of any kind.

## Build

One self-contained page with semantic landmarks: an aside for the sidebar holding the brand, promotional cards, saved entry, tool navigation, featured ticker, and footer row; a main region holding the heading, search bar, filter row, and palette grid; and a top navigation bar that replaces the sidebar on narrow screens. Custom properties for the named interface colours in both themes, transform and opacity for movement, and the measured durations from the motion table applied exactly. The theme toggle swaps the custom properties so the whole interface crossfades at 300 ms. Cards enter once on load at 720 ms with the forty-millisecond stagger, affordances fade at 200 ms on hover and focus, pills shift at 150 ms, the ticker travels at the rendered 60000 ms linear, the online dot pulses and pings at 1800 ms, placeholder letters fade at 120 ms, and the mobile menu items rise at 580 ms with their stagger. Every placeholder panel and card carries a text alternative naming its palette, every control is keyboard reachable, and the page remains fully readable with scripting disabled because the sidebar, heading, pills, and all eighteen cards are present in their final state.

## Verify

Check the finished page against this prompt: a two-column shell with a sidebar of brand, two fictional promotional cards, saved entry at zero, eight tool labels with the first active, a featured ticker of eight fictional names duplicated for looping, and a footer row with extension link, copyright, and a working theme toggle; a main column with the "Colour Palettes" heading, a rounded search bar whose placeholder letters fade at 120 ms, ten filter pills with the first active and darkening on hover at 150 ms, and a sort control offering recent, popular, and oldest; eighteen palette cards in the listed order, four columns at desktop width and two at phone width, each five named-colour bands with no value printed, entering at 720 ms with a forty-millisecond stagger and revealing save, mixer, copy, and tag affordances at 200 ms with no card lift; the ticker travelling at 60000 ms linear and clipped inside its strip; the online dot pulsing and pinging at 1800 ms; the theme toggle crossfading the whole interface at 300 ms between the named-colour light and dark themes; on narrow screens a top bar with a menu button whose lines transform at 220 ms and menu items rising at 580 ms with delays from 24 to 280 ms; a back-to-top button fading in at 200 ms on scroll; no hex value or colour code anywhere, no real brand or directory name, no addresses other than .example, no consent banner, no endless loading, and reduced-motion mode showing everything settled with a still ticker, a static dot, and instant theme switching.
