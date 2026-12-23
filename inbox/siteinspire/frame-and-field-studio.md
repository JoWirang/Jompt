---
title: Frame and Field Studio
sourceUrl: https://2x4.org/
siteType: Agency & Studio
author: tole
tags: design-studio, portfolio, editorial, typographic, work-index
---

# Frame and Field Studio

## Role

You are a front-end developer building a single-page homepage for a fictional multidisciplinary design studio. Treat this specification as the complete brief: layout, palette, type character, section order, copy, and motion all come from here. Build one self-contained page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for the rotating headline words, the client index, category filtering, and scroll reveals. Do not fetch stock photography, do not hot-link imagery, and do not reproduce any real brand, client, person, place name, or marketing line. Every visual that would normally be a photograph or a moving image becomes a clearly labelled placeholder box with a short caption describing what the picture would show, so the composition, proportions, and rhythm can be judged without real assets.

## Goal

Recreate the feeling of a stark, typography-led studio index rather than a marketing landing page. The page opens with a small header, then an oversized two-word statement whose words keep changing, a dense alphabetical index of client names in columns, a row of quiet category words, and a two-column grid of large work teasers with uppercase titles and grey suffixes. There is no hero photograph, no call-to-action button, no testimonial, and no explanatory paragraph competing with the type. A visitor should understand, in order, that the studio works across branding, strategy, digital, and environments; that its client list is long; that the work can be browsed by sector; and that fourteen recent projects are the substance of the page. The footer closes with two fictional office addresses and a handful of quiet links. White space, hairlines, and opacity changes do all the visual work.

## Rules

- Use only the fictional names, copy, and details given in this specification. Do not invent real-sounding client names, real towns, real partner brands, real prices, or real contact details.
- Contact details, if shown, must use a `.example` address only, for example `hello@frameandfield.example`, and links must point to `#` or to `.example` destinations.
- Media is labelled placeholder boxes only: a flat tinted rectangle, a thin inner border, and a small caption such as “Placeholder — exhibition hall with oversized wall graphics”. No external images, no generated imagery, no video files.
- Do not build any cookie, consent, privacy, or tracking banner, dialog, or settings control of any kind.
- Keep corners square everywhere. There are no pills, no rounded cards, and no drop shadows.
- Hex colours are limited to the seven measured values listed in §1. Do not introduce additional hex values anywhere, including shadows and borders; use opacity of black or white where a softer tone is needed.
- Type is described by character only. Use one neutral grotesque sans throughout, medium weight, tight letter-spacing at large sizes; do not name or load a proprietary typeface.
- Motion must follow the measured timings in §8A. Where a timing is marked “not recorded”, either omit that motion or keep it so subtle that no specific duration is implied; never invent a millisecond value.
- Honour `prefers-reduced-motion: reduce` by stopping the word rotation on the first statement and showing all teasers in their final state immediately.
- The page must remain fully readable with JavaScript disabled: the first headline statement visible, the full client index present, and all fourteen teasers listed in order.

# Replica Specification

## §1 Palette and type

Measured palette, seven distinct values, used exactly as written:

- White `#fff` — page background and light text on dark placeholder scenes.
- Black `#000` — primary text, wordmark, and the darkest placeholder tones, usually softened with opacity.
- Pale grey `#e6e6e6` — banner and placeholder panel fill.
- Blush paper `#ffeeed` — the faintest warm tint, reserved for one quiet band or hover wash.
- Light grey `#f1f1f1` — secondary placeholder fill.
- Mid grey `#999` — captions and the quietest labels.
- Near-white grey `#f3f3f3` — alternating placeholder fill so adjacent panels separate without a border.

Most grey text is not a separate colour at all: it is black at reduced opacity — roughly one-quarter opacity for resting category words and hairlines, one-half for navigation links, client names at rest, and teaser suffixes, and nine-tenths for hovered or active text. Reproduce that system with opacity rather than extra hex values. The overall impression is black ink on white paper with a single blush tint kept almost invisible.

One grotesque sans does everything, at medium weight, with tight tracking that tightens further as size grows. The rotating statement headline is about 82px with a 72px line-height and letter-spacing around -0.025em on wide screens, stepping to about 36px with a 36px line-height on small screens; its words are uppercase. Category words are about 36px over a 28px line-height on desktop and about 20px over 15px on mobile. Client index names are about 24px over a 26px line-height. Teaser titles are about 18px over a 16px line-height, uppercase, letter-spacing around -0.01em, with the client suffix in the same size at half opacity and the project prefix sometimes set lowercase for contrast. Navigation and footer text sit in the 18–22px range. Nothing is bold in the conventional sense; hierarchy comes from size, case, and opacity alone.

Layout constants: page background white, text black, horizontal overflow clipped, content margins of about 40px on desktop and 20px on mobile, hairlines of 1px black at one-quarter opacity, and square corners with a measured border radius of zero. The page is long and index-like — roughly four to five viewport heights — and reads top to bottom as header, statement, index, categories, work grid, footer.

## §2 Header

A plain header bar spans the top with no background panel and no shadow. Left side holds the wordmark “FRAME&FIELD” in the grotesque sans, uppercase, black, compact enough to read as a stamp rather than a logo lockup. Right side holds the main navigation as quiet text links at half opacity: “Work”, “Ideas”, “About”, “Studio”, “Press”, “Jobs”, and “Newsletter”, plus a search affordance. One navigation item carries a small sub-menu listing “About”, “Press”, “Jobs”, and “Newsletter” again for narrow layouts. Hovering a navigation link deepens it from half opacity to nine-tenths; the current page link rests at nine-tenths and lightens on hover, inverting the usual pattern. On mobile the navigation collapses behind a simple burger mark made of stacked black bars, and opening it locks page scroll while the menu is open. There is no booking button, no phone number, and no coloured accent in the header at any width.

## §3 Rotating statement headline

Directly under the header, inside a block closed by a hairline, sits the page's only headline: a two-word statement in the oversized uppercase grotesque, occupying the full content width. Sixteen fictional statements rotate through the same position, one pair at a time: “Shape brands”, “Map strategy”, “Set priorities”, “Voice values”, “Tell stories”, “Make utility beautiful”, “Wake spaces”, “Stir responses”, “Feed imagination”, “Rework systems”, “Draw attention”, “Grow ideas”, “Gather signals”, “Look closely”, “Build narratives”, and “Hold attention”. Only one statement is visible at a time; the others are stacked in the same space at zero opacity. Each incoming word fades in while the outgoing word fades out, on the short cycle described in §8A, with a slightly longer pause when the sequence wraps back to the start. On mobile each word takes its own line, so the statement becomes a two-line stack. With JavaScript disabled, or with reduced motion requested, the first statement simply stays. No subheading, paragraph, button, or image accompanies the headline; the empty white around the changing words is the design.

## §4 Client index

Beneath the statement, still inside the hairline-closed header block, is a dense alphabetical index of fictional client names set in four columns on desktop. Each name is a single text link at about 24px, resting at half opacity and deepening to nine-tenths on hover or when active, with a hanging indent so wrapped names align. Use forty-eight invented names in alphabetical order, for example: Alder Museum, Amberline Hotels, Arcline Architects, Aster Press, Beacon Retail Group, Birchwood University, Bluefield Festival, Calder Foundation, Cinder Studio, Cobalt Airways, Coral Bay Biennale, Crescent Theatre, Dune Hotels, Eastmere Library, Ember Fashion House, Fable Records, Fernwood Gardens, Fieldstone Bank, Flint Ceramics, Garnet Gallery, Glasshouse Media, Harborlight Port, Hazelwood School, Indigo Textiles, Juniper Health, Kestrel Motors, Larkspur Publishing, Linden Opera, Marble Arch Biennale, Meadowbrook Trust, Northgate Stadium, Ochre Cosmetics, Orchid Pavilion, Pebble Beach Resort, Quarry Arts Centre, Rowan Furniture, Sable Jewellery, Saltmarsh Museum, Signal Radio, Silverpine Ski Club, Stonebridge College, Tern Maritime, Thistledown Bakery, Umber Interiors, Velvet Cinema, Willow Creek Winery, Yellowfin Markets, and Zephyr Instruments. The index is the page's proof of scale; it carries no logos, no sector labels, and no descriptions. On mobile the columns collapse toward a single scrolling list and a close control appears, since the index can cover the screen.

## §5 Category filter row

Below the index, a single row of large quiet category words acts as the work filter: “Corporate”, “Culture”, “Design”, “Education”, “Fashion”, “Hospitality”, “Media”, and “Retail”. They are set at the category size from §1, resting at one-quarter opacity, deepening to nine-tenths on hover, with the active category held at nine-tenths. The row wraps onto two lines when space runs out, with modest column and row gaps, and it sits above the work grid with a small margin beneath. Selecting a category filters or reorders the teasers below without leaving the page; the exact filtering behaviour beyond the opacity states is not recorded, so keep it simple, instant, and reversible, with an obvious way back to the full list. There are no checkboxes, dropdowns, counts, or search fields attached to the filter.

## §6 Work teaser grid

The body of the page is a two-column grid of fourteen work teasers on desktop, each column half the content width with 20px side padding, rows separated by roughly 38px of vertical space, and the first item of each row clearing the float so rows align. Every teaser is one large link containing a media placeholder and a title line. The media box keeps a fixed landscape ratio by reserving about two-thirds of its width as height, with the placeholder caption centred inside: alternate captions such as “Placeholder — museum atrium with hanging banners”, “Placeholder — fashion campaign wall, studio light”, “Placeholder — wayfinding totems in a marble hall”, “Placeholder — book covers fanned on a table”, “Placeholder — retail facade at dusk”, and “Placeholder — exhibition graphics wrapping a stairwell”. Some teasers are marked as moving-image pieces; their placeholder caption says so, for example “Placeholder — looping identity animation, still frame”, but no video file is loaded. Hovering a teaser washes a white overlay at low opacity across the media box and deepens the title suffix from half to nine-tenths opacity.

The fourteen fictional teasers, title prefix first and client suffix second, are: “Endless Loop” for Sable Jewellery; “Reinvention” for Calder Foundation; “Artisan Now” for Flint Ceramics; “Sphere Two” for Ember Fashion House; “Brand in Place” for Signal Radio Workplace; “A World Drawn Closer” for Aster Press; “Material Instinct” for Marble Arch Biennale; “Stage Presence” for Velvet Cinema; “Scaffolding Skin” for Ember Facade; “Desert Museum of Modern Art” for Saltmarsh Museum; “Inscribed Identity” for Stonebridge College; “Culture Park” for Harborlight Port; “Woven Perspectives” for Indigo Textiles; and “Outside the Box” for Garnet Gallery. Titles are uppercase with the suffix greyed; a prefix may drop to lowercase where the rhythm needs contrast. Teasers fade in as they enter the viewport, once only, on the timing in §8A. On mobile the grid becomes a single column, teasers stack full width, and the page grows noticeably taller.

## §7 Footer

The footer is plain white with black text, separated from the grid by generous top spacing rather than a panel or rule. It carries a copyright line for the fictional studio, quiet links labelled “Instagram” and “Newsletter” pointing to `#`, and a short column of policy links: “General Privacy Notice”, “Privacy Schedule”, “Cookie Policy”, and “Terms and Conditions” — text links only, with no banner or dialog attached to them. Two office blocks follow: “Northport — 14 Foundry Lane, Fourth Floor, Northport” with `hello@frameandfield.example`, and “Eastvale — Unit 9, Lantern Yard, Eastvale” with `eastvale@frameandfield.example`. No map, no form, no newsletter input, and no social icons appear; the footer reads as the last page of an index, not as a conversion block.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Rows marked “not recorded” were not observed with a trustworthy duration and must not be given invented timings.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Autoplay cycle | Statement words | Opacity crossfade, one word pair shown at a time | 167ms | ease-in-out | Rendered capture + measured stylesheet |
| Autoplay cycle | Statement sequence | Advance to next statement; longer pause when the sequence wraps | 500ms step, 833ms at wrap | not recorded | Script literal |
| Scroll into view | Work teasers | Opacity fade-in, once only | 300ms | ease-in-out | Rendered capture + measured stylesheet |
| Hover | Teaser title and client suffix | Colour deepens from half to nine-tenths opacity | 300ms | ease | Rendered capture + measured stylesheet |
| Hover | Teaser media box | White overlay wash rises to low opacity | 300ms | ease-in-out | Rendered capture + measured stylesheet |
| Hover | Navigation, category, and index links | Colour deepens toward nine-tenths opacity | 300ms | ease | Measured stylesheet |
| Open / close | Client index container | Height expands or collapses | 300ms | ease-in-out | Measured stylesheet |
| Resting drift | Client index links | Very slow colour settle | 3000ms | ease-in-out | Measured stylesheet |
| Open menu (mobile) | Navigation panel | Panel appears; page scroll locks | not recorded | not recorded | Measured stylesheet state only |
| Click | Category filter | Grid filters to the chosen sector | not recorded | not recorded | Not observed with a trustworthy duration |
| — | Cookie or consent controls | Never animated, never built | not recorded | not recorded | Rule |

The motion vocabulary is deliberately tiny: opacity and colour transitions at 300ms ease-in-out or plain ease, one faster 167ms word crossfade driven by a 500ms script step with an 833ms pause at the wrap, and one unusually slow 3000ms colour settle on the index links. No keyframe animations were measured in the stylesheet at all — no marquee, no rotation, no bounce, no parallax — so none may be added. A small number of interrupted transitions rendered at a few milliseconds during rapid hovering; those are artefacts of interruption, not design timings, and must not be reproduced as values.

## Responsive

One breakpoint dominates the measured stylesheet: at 769px and above the desktop layout applies, and at 768px and below the mobile layout takes over, with a secondary step at 993px for a few components. Above the breakpoint, content margins are about 40px, the statement headline is about 82px, category words are about 36px, the client index runs in four columns, and teasers sit two to a row. Below it, margins tighten to about 20px, the headline drops to about 36px with each word on its own line, category words drop to about 20px and wrap, the index collapses toward a single list with a close control, navigation hides behind a burger mark, and teasers stack in one column. Honest limits: this specification is based on the homepage at desktop and mobile widths; behaviour between 769px and 993px is inferred from the breakpoint rules rather than separately observed, the exact mobile menu panel animation is not recorded, and category filtering on touch devices is not recorded. Nothing may overflow horizontally at 390px width, and tap targets for navigation, categories, and index names must remain comfortably tall despite the tight line-heights.

## What does not exist

There is no hero photograph, video background, call-to-action button, pricing, services list with icons, testimonial, client logo wall, award badge, statistics band, team portrait grid, map embed, chat widget, pop-up, exit-intent modal, or cookie/consent banner anywhere in this design. There are no cards with shadows, no rounded corners, no gradient washes, no coloured accent, and no sticky booking bar. The only imagery is the labelled placeholder boxes inside the teasers, and the only form-like element is none at all — even the newsletter is a plain text link. If a builder feels a section needs one of these elements, the correct response is more white space and larger type, not another component.

## Build

Build one HTML file with embedded CSS and a small script, or a small static project with the same structure. Use semantic landmarks: header with navigation, main containing the statement headline, client index, category filter, and work grid in that order, then footer. Placeholder boxes are `figure` elements with a tinted background from the §1 greys or blush, a 1px inner border in black at one-quarter opacity, centred caption text in mid grey at 14–18px, and the landscape ratio described in §6. Implement the word rotation by stacking all sixteen statements in one positioned container and toggling a visible class on a 500ms step with an 833ms pause at the wrap, crossfading opacity over 167ms ease-in-out; pause the cycle when the tab is hidden and stop it entirely under reduced motion. Implement teaser reveals with IntersectionObserver adding a visible class once, fading opacity over 300ms ease-in-out, with elements visible by default when JavaScript is absent. Implement the category filter as buttons that toggle teaser visibility instantly and mark the active word at nine-tenths opacity. Keep the seven palette values in custom properties, express all greys of text as black at one-quarter, one-half, or nine-tenths opacity, and do not load external fonts, images, or libraries.

## Verify

Check the finished page at 1440×900 and 390×844. Confirm the statement headline rotates through all sixteen pairs with a 167ms crossfade and a longer pause at the wrap, that only one statement is readable at a time, and that the first statement shows with JavaScript disabled. Confirm the client index holds forty-eight names in four desktop columns, the eight category words rest at one-quarter opacity with the active one deepened, and the grid shows fourteen teasers two to a row with grey suffixes that deepen on hover. Scroll the full page slowly and confirm each teaser fades in once over 300ms and no horizontal scrollbar appears. Search the built files to confirm no real brand, client, or place names appear, no hex values beyond the seven in §1 exist, every contact uses a `.example` address, and no consent or cookie component exists. Enable reduced motion and confirm the rotation stops and teasers appear immediately. Finally, resize through 993, 769, 768, and 390px widths and confirm the headline, index columns, navigation, and grid switch cleanly at the breakpoint without overlap.
