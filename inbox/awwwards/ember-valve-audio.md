---
title: Ember Valve — Horn Loudspeakers and Tube Amplifiers
sourceUrl: https://odishon.com/
siteType: E-commerce
author: tole
tags: audio, loudspeakers, amplifiers, editorial, product
---

# Ember Valve — Horn Loudspeakers and Tube Amplifiers

## Role

You are a senior front-end engineer and interaction designer rebuilding a single-page, high-end audio storefront as a faithful, self-contained web page. Work from this specification alone. Every brand name, product name, person, price, and sentence of copy below is fictional and must be used as written or in the same spirit; do not substitute real-world brands, real product names, or copied marketing text from anywhere else.

## Goal

Build one immersive landing and commerce page for a fictional maker of horn-loaded loudspeakers and low-noise tube amplifiers. The page must feel like a printed manifesto crossed with a product gallery: a gated full-screen introduction, a tiled product index that fills the viewport, long-form editorial argument sections presented in overlay panels, an inquiry form, and a made-to-order checkout configurator. The visitor should understand within seconds that this is expensive, opinionated, hand-built audio equipment, and should be able to explore six products, read the maker's argument, ask a question, join a waiting list for two forthcoming products, and configure a deposit order without leaving the page.

## Rules

- One page, no routing library required; overlay panels and modals handle every secondary view.
- All imagery is a labelled placeholder box: a flat colour field with a short caption naming what the photograph would show, for example "[Placeholder: three-quarter view of a conical horn loudspeaker in dark hardwood]". Never hot-link, embed, or imitate real photography.
- No cookie banner, consent bar, marketing pop-up, discount wheel, or newsletter trap of any kind.
- No invented motion values: use only the durations and easings listed in the motion table. Anything marked "not recorded" must be implemented as an instant state change or a plain opacity change with no specified timing claim.
- Colours come only from the seven measured values in section 1. Do not introduce additional hex colours anywhere, including shadows, borders, and form states; use opacity variations of those seven instead.
- Type is described by character only. Use a clean humanist sans for interface text and a sturdy old-style serif for long-form argument copy; do not name or load a proprietary typeface.
- Email addresses and links in copy use the .example suffix only, for example hello@embervalve.example.
- Prices are fictional deposit figures shown in the configurator; never present them as real offers.
- Keep the page usable with a keyboard: visible focus rings, a skip-to-content link, labelled form fields, and Escape closing every overlay.
- Respect reduced-motion preferences by collapsing the listed transitions to near-instant changes.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Warm paper: #f9f6ee — the dominant light ground, modal ground, and light text on dark sections.
- Near-black ink: #1f1f1d — primary text on paper, dark section ground, icon colour, focus ring on light ground.
- Signal red: #c53716 — accent, link colour, active navigation state, loader ground, scrollbar thumb.
- Deep oxblood: #551209 — link hover colour, secondary accent on light ground, scrollbar on red ground.
- Softer black: #161614 — deepest panels and image placeholder fields behind product tiles.
- Warm grey: #a6a19c — muted captions, disabled states, hairlines at low opacity.
- Pale stone: #dfddd6 — placeholder fields on light ground, divider fills, subtle card grounds.

The site alternates between two themes. The light theme pairs the warm paper ground with near-black ink text and signal-red links that deepen to oxblood on hover. The dark theme inverts ground and text while keeping the same red accent. A theme toggle in the header switches the whole page; the choice is a simple class swap on the root element, with colour and opacity cross-fading at the measured interface timing in the motion table.

Typography: a geometric-humanist sans-serif carries the interface — navigation, product names, buttons, form labels, and the large introductory headline — set in light and regular weights with generous letter spacing on small uppercase labels. A bookish serif with bracketed serifs carries the long editorial argument, set at a comfortable reading size with loose line height and a measure of roughly sixty-five characters. Headlines are large, tight, and left-aligned; small labels are uppercase, tracked out, and often prefixed with a plus or arrow mark. Numerals in prices and specifications are tabular so columns of figures align.

Layout system: a narrow site gutter of about 2.2 percent of viewport width on desktop and about 5.1 percent on mobile. Fixed chrome — logo top-left, menu toggle top-right, credit line bottom — floats over full-viewport scenes rather than sitting in a conventional header bar. Product photography placeholders use a 3:2 landscape ratio in tiles and a 2:3 portrait ratio in detail panels.

## §2 Entry gate and introduction

The page opens behind a full-screen entry gate on the signal-red ground. A single word, "Enter", sits near the centre-left as a large text link with a small mark beside it, and a short line of small print states the fictional studio name and city. There is no spinner graphic, no percentage counter, and no logo animation to replicate; the gate is typographic and still. Clicking or pressing Enter on the gate dismisses it: the gate fades and its visibility flips after the measured delay, revealing the introduction scene underneath.

The introduction scene is a full-viewport composition. A large two-line headline in the sans, set in near-black on warm paper (or inverted in the dark theme), reads: "Sound so present the room forgets to be a room." Beneath it, two text buttons sit side by side: the studio wordmark button on the left and an "Explore" button with a plus mark on the right. Both buttons fade in at the measured interface timing. A full-bleed placeholder image of a horn loudspeaker in a dim listening room fills the background at reduced contrast, its filter and transform settling over the measured hero timing as the scene appears. A thin scroll-progress line and a small "scroll" indicator sit at the lower edge; the indicator fades out once exploration begins.

Fixed chrome is present from the start: wordmark top-left, menu toggle top-right, and a footer credit line that slides and fades in with a long delay after entry, using the measured footer timing. The credit reads "Ember Valve is a fictional audio workshop" with the year.

## §3 Product tile index

Pressing Explore moves to the product index: a full-viewport grid of six product tiles. On desktop the tiles form a horizontal band of tall columns; each tile is a placeholder photograph field with the product name and a one-line tagline overlaid at the lower edge, plus small corner marks at the four corners of the frame, like crop marks on a printed proof. Hovering a tile cross-fades a second placeholder image over the first at the measured tile timing and reveals a "view" affordance; the name and tagline shift colour from paper to red. On mobile the tiles stack as full-width rows and the same cross-fade happens on tap focus.

The six fictional products, in order:

1. "Lantern" — two-way conical horn high-efficiency loudspeaker. Placeholder: pale horn flare and dark hardwood cabinet against a stone wall.
2. "Cinder" — lowest-noise integrated tube amplifier. Placeholder: glowing valves behind a perforated steel cover.
3. "Needle" — low-noise precise phono stage. Placeholder: compact slate chassis with a single brass dial.
4. "Ledger" — a companion app for tracking cartridge and valve hours, marked "Coming soon", with a notify-me form instead of a buy button. Placeholder: phone outline over a turntable platter.
5. "Second Bell" — a revival programme for vintage driver motors, marked "Coming 2029", also with a notify-me form. Placeholder: aged cast-metal motor beside a new horn.
6. "Monolith" — the largest conical horn in the range, marked as a codename project with no price. Placeholder: floor-standing horn dwarfing a listening chair.

Tiles for the two forthcoming products carry a "Coming soon" or year badge and open a notify panel rather than a product panel. The app tile additionally shows two small platform buttons labelled "iOS" and "Android" in the product panel, both inert placeholder links to .example addresses.

## §4 Product detail panels

Clicking an available product tile opens a full-screen modal panel over a dimmed ground. The panel has a framed inset border with rounded corners, a close control at the top-right, the product name as a large headline, the tagline beneath it, a portrait placeholder image, and a column of specification copy: driver type, sensitivity, recommended amplifier power, cabinet material, dimensions, and weight, all fictional but internally consistent. A primary call to action, "Configure and reserve", opens the checkout configurator described in section 7. A secondary link, "Ask about this product", opens the inquiry form pre-filled with the product name.

Panel open and close use the measured modal timing: opacity and visibility change together, with visibility delayed on close so the fade completes before the panel leaves the accessibility tree. The close control's icon rotates and changes colour at the measured icon timing on hover and focus.

## §5 Editorial argument — origin panel

The menu offers four destinations: Origin, Products, Ledger, and Inquire. Origin opens a long-form editorial panel in the serif, headed "Ember Valve is the audio industry's outlier". The copy is a fictional manifesto in three movements. First, an attack on industry dogma: the claim that conical horns must sound harsh, that professional drivers cannot serve home listening, and that solid hardwood is too unstable for cabinets — each claim dismissed in plain language. Second, the maker's counter-position: only conical horns, only professional drivers, only dense raw materials such as solid hardwood, slate, and steel; physics first, no curated frequency-response tricks, no buzzwords. Third, a closing promise: these are the last components the reader will buy, because after hearing them nothing else will do.

A "Read more" expansion inside the panel reveals a second essay, "The slow decline of audio began in the nineteen-forties", telling a fictionalised history: the invention of the transistor, the era of vacuum tubes, logarithmic loudness and why doubling amplifier power adds only three decibels, horn loading as the efficient answer, distortion defined as an unintentional change to a waveform, the physics of low notes and long wavelengths, poor material choices in modern equipment, and the conclusion that efficiency and clarity were traded away for convenience. The essay ends with an invitation to visit the fictional workshop and hear the products in person. The read-more expansion animates in with the measured read-more timing; collapsing it is not recorded and may be instant.

The editorial panel has its own small navigation showing which essay is active, with the active item in signal red. Text measure stays narrow even on wide screens; on mobile the panel becomes full-bleed with the mobile gutter.

## §6 Notify-me panels

Each forthcoming product opens a notify panel containing a short paragraph, a choice between "Via email" and "Via phone" presented as two toggle chips, one input whose label changes with the choice, a honeypot field that is visually hidden and labelled "Leave this empty", and a submit button labelled "Notify me". A line of small print explains that joining adds the visitor to product updates and, for phone, to text messages at that number. Submitting with an empty or malformed entry shows an inline status message, "Please fill all required fields", in signal red; a valid submission replaces the form with a thank-you line. No data leaves the page; the submission is simulated locally.

## §7 Inquiry form and checkout configurator

The Inquire destination opens a form panel with fields for name, email, phone, an interest selector presented as three chips ("Our products", "Schedule a demo", "Something else"), a free-text area labelled "What can we help with?", a second text field labelled "Tell us when you'll be in town", two opt-in checkboxes for product updates and for limited workshop drops, the hidden honeypot field, and a submit button. Required-field validation mirrors the notify panel. The same form appears in two contexts — from the menu and from a product panel — sharing one implementation.

The checkout configurator is the most complex panel. It collects first and last name, email, phone, street address, optional apartment, city, state, postcode, and country from a select list. Product-specific option groups follow, each a select with a "Help me decide" escape option: climate type (a mix, mostly dry, mostly humid), wood finish, stand and horn finish (black texture, white texture, high polish), top plate finish, and chassis size (standard wide or compact). Optional upgrades are single-select groups with fictional prices: cable upgrade, valve upgrade, power cable upgrade, and an amplifier rack add-on. A totals column lists subtotal, rack, deposit at fifty percent, tax on deposit, total, and due today, updating live as options change. Beneath the totals, three disclaimer paragraphs state that products are made to order over eight to sixteen weeks, that deposits become non-refundable after forty-eight hours, that solid wood grain varies, and that the card statement will show a fictional parent-company name. Two opt-in checkboxes and a "Pay deposit" button complete the panel. Payment is simulated; pressing the button validates the form and shows a confirmation state. No real payment fields for card numbers are collected.

## §8 Navigation, theme, and chrome

The menu toggle at the top-right opens a full-screen navigation overlay listing Origin, Products, Ledger, and Inquire as large text links, each with a plus mark that changes colour on hover at the measured mark timing. The header navigation bar itself fades and slides at the measured header timing when the scene changes. A theme toggle icon beside the menu switches light and dark themes; its icon transforms at the measured icon timing. The footer credit line and a secondary footer navigation appear after entry with the long-delayed footer timing and remain fixed at the lower edge, small and quiet. A skip-to-content link is the first focusable element and becomes visible on focus, changing colour at the measured link timing. Scroll progress is shown as a thin red line whose width tracks progress through the current scene; its show and hide use the measured progress timing, while the width tracking itself is not recorded and may update instantly with scroll position.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations below are the values actually observed; anything else is "not recorded" and must not be given an invented number.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Entry gate dismissed | Gate overlay | Opacity fade, visibility flip after delay | 180 ms, visibility delay 180 ms | ease / linear for visibility |
| Introduction appears | Wordmark and Explore buttons | Opacity fade in | 180 ms | cubic-bezier(0.77, 0, 0.175, 0.3) |
| Introduction appears | Hero placeholder image | Filter and transform settle | 450 ms | cubic-bezier(0.77, 0, 0.175, 0.3) |
| After entry | Footer credit line | Transform slide and opacity fade, long delay | 450 ms transform with 900 ms delay; 360 ms opacity; 225 ms visibility | cubic-bezier(0.25, 1, 0.5, 1) for transform; ease for opacity |
| Scene change | Header navigation bar | Opacity fade and transform slide | 360 ms opacity; 450 ms transform | ease; cubic-bezier(0.25, 1, 0.5, 1) |
| Hover / focus on call to action | Plus mark beside label | Opacity, colour, and transform change | 252 ms | cubic-bezier(0.77, 0, 0.175, 0.3) |
| Hover / focus on call to action | Label underline | Background-size sweep | 135 ms | cubic-bezier(0.77, 0, 0.175, 0.3) |
| Hover on product tile | Second tile image | Opacity cross-fade in | 630 ms | cubic-bezier(0.77, 0, 0.175, 0.3) |
| Hover on link or menu item | Link text and plus mark | Colour change | 180 ms | cubic-bezier(0.77, 0, 0.175, 0.3) |
| Theme toggle | Theme icon | Transform | 180 ms | cubic-bezier(0.77, 0, 0.175, 0.3) |
| Modal open / close | Product, inquiry, notify panels | Opacity fade with delayed visibility | 180 ms, visibility delay 180 ms | cubic-bezier(0.77, 0, 0.175, 0.3) / ease |
| Modal close control hover | Close icon | Transform, colour, opacity | 180 ms | ease and cubic-bezier(0.77, 0, 0.175, 0.3) |
| Lightbox open / close | Lightbox overlay | Opacity fade, visibility flip | 180 ms, visibility delay 180 ms | ease / linear |
| Scroll indicator show / hide | Progress line container | Opacity and visibility | 180 ms, visibility delay 180 ms | cubic-bezier(0.77, 0, 0.175, 0.3) / ease |
| List item reveal | Fading list items | Opacity and max-width expansion | 270 ms | ease |
| Small span nudge | Inline marks in headline area | Transform | 99.9 ms | ease-out |
| Read-more expansion | Editorial continuation | Fade and rise in | 405 ms | ease (root easing variable) |
| Product tile loading shimmer | Loading bar inside tile frame | Sliding highlight loop | 990 ms, infinite | linear — decorative loading state only; exclude from genuine motion claims |
| Page scroll between scenes | Scene container | not recorded | not recorded | not recorded |
| Form validation message | Status line | not recorded | not recorded | not recorded |
| Totals recalculation | Checkout totals column | not recorded | not recorded | not recorded |
| Menu overlay link stagger | Navigation links | not recorded | not recorded | not recorded |

General interface transitions in the stylesheet cluster at 180 ms for colour and opacity, 252 ms for call-to-action marks, 315 ms for panel-adjacent fades, and 450 ms for larger transforms, most using the root easing cubic-bezier(0.77, 0, 0.175, 0.3), with cubic-bezier(0.25, 1, 0.5, 1) reserved for sliding chrome. Script-driven animation exists in the original implementation, but its per-element durations were not isolated in capture, so no script timing is claimed here beyond the rendered values above.

## Responsive

Both a desktop viewport (1440 by 900) and a mobile viewport (390 by 844) were captured, and the same genuine motion set appeared in both, with the tile cross-fade and headline mark nudge occurring fewer times on mobile because hover does not apply. The stylesheet breakpoints observed are: small phones up to 330 px and 375 px, mobile up to 540 px, portrait tablets between 541 px and 1366 px, portrait from 769 px, a content breakpoint at 860 px, large screens from 1600 px, and very large screens from 2200 px, plus landscape rules for short viewports up to 500 px tall and a reduced-motion query.

Behaviour by size: below 541 px the product tiles stack vertically, the gutter widens to about 5.1 percent of viewport width, the logo is capped at thirty percent of viewport width, modal panels go full-bleed, and the checkout form becomes a single column with totals below the options. In portrait tablet sizes the tile band wraps to two columns and editorial measure widens slightly. From 1600 px upward, type and gutters scale up proportionally rather than the layout gaining new columns; from 2200 px the same scaling continues. In short landscape viewports, chrome compresses and headline size steps down so the introduction still fits without scrolling. Touch targets for menu, close, and form controls stay at least forty-four pixels tall on mobile. Anything beyond these observed breakpoints — for example exact tile column counts at intermediate widths — is not verified and should follow the nearest described behaviour.

## What does not exist

- No cookie or consent banner, and no marketing pop-up, exit-intent overlay, or discount prompt.
- No shopping cart, account system, login, search, or wishlist.
- No blog, news section, press page, dealer locator, or support forum.
- No video, audio player, or sound-on autoplay of any kind.
- No social feed embeds, review widgets, star ratings, or testimonial carousel.
- No prices on product tiles; money appears only inside the configurator as fictional deposit figures.
- No real photography, real brand marks, or real contact details; placeholders and .example addresses only.
- No multi-page routing: every destination is a scene or overlay on the single page.
- No chat widget, accessibility overlay widget, or third-party tracker visible in the interface.

## Build

Build a single self-contained page with semantic landmarks: a skip link, a header with wordmark, theme toggle, and menu toggle, a main region containing the entry gate, introduction scene, and product index scene, overlay sections for product detail, editorial, notify, inquiry, and checkout, and a footer credit. Use CSS custom properties for the seven palette values and for the two themes, switching themes by toggling a data attribute on the root element. Implement scenes as stacked full-viewport sections toggled with hidden state and the measured fades; implement overlays as modal dialogs with focus trapping, Escape to close, and return of focus to the opener. Product data lives in one array of six fictional products driving both tiles and detail panels. The configurator totals recompute on every option change with plain arithmetic and tabular numerals. Placeholder imagery is a labelled box component taking a caption and an aspect ratio. Keep all copy fictional and in English. No external fonts, images, or scripts are required; system font stacks matching the described character are acceptable.

## Verify

- Entry gate dismisses on click and keyboard, revealing the introduction with headline, both buttons, and delayed footer credit.
- Explore reaches six product tiles; hovering or focusing a tile cross-fades its second placeholder at 630 ms; forthcoming products open notify panels, available products open detail panels.
- Origin panel shows both essays; read-more expands at 405 ms; active essay indicator is red.
- Inquiry and notify forms validate required fields, respect the hidden honeypot, and show status messages without navigating away.
- Configurator options update subtotal, deposit, tax, and due-today figures consistently; pay-deposit validates before confirming; no card fields exist.
- Theme toggle inverts ground and text while keeping the red accent; focus rings remain visible in both themes.
- Every duration and easing in the implementation appears in the motion table; nothing marked "not recorded" carries an invented timing claim.
- Only the seven palette hex values appear in the stylesheet; no other hex colour is present.
- At 390 by 844 the tiles stack, panels go full-bleed, and controls remain tappable; at 1440 by 900 the tile band and fixed chrome match the description; reduced-motion collapses transitions.
- No consent banner, pop-up, cart, login, search, video, or real brand name appears anywhere on the page.
