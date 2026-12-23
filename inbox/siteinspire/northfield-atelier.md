---
title: Northfield Atelier
sourceUrl: https://dbco.online/
siteType: Agency & Studio
author: tole
tags: studio, portfolio, dark, editorial, carousel
---

# Northfield Atelier

## Role

You are a senior front-end builder recreating a long, dark, editorial studio homepage as a single self-contained page. Build the layout, typography, colour behaviour, media placeholders, carousels, navigation states and motion exactly as specified below. All names, clients, projects, people and copy in this specification are fictional placeholders for the build; use them as written and do not substitute real brands, real people, real products or real places. Media is represented by clearly labelled placeholder boxes, never by hot-linked imagery, stock photography or generated pictures pretending to be project work.

## Goal

Produce a homepage for a fictional independent studio that pairs identity work with engineering. The page should feel like a printed annual report that happens to move: near-black ground, off-white type, hairline rules, small uppercase-adjacent labels, very large quiet headlines, and a long procession of case studies, each with a wide media carousel, a short essay, discipline tags and a credit line. After the case studies comes a practice statement, a dense grid of small self-initiated experiments, and a footer that mixes contact calls to action, social links, a privacy note, a colophon and a thank-you note. The whole page is one continuous scroll with a fixed-feeling header, smooth scrolling, and colour transitions that make sections feel as if the room lighting changes while you read.

## Rules

- One page only. Navigation items are anchors or inert links to fictional routes; do not build extra pages, a CMS, a shop, a login, a search overlay or a contact form.
- Use only the seven measured hex values listed in section 1. Every other colour must be a mix or opacity step of those values. Do not introduce a new hue for hover, focus, success or error states.
- Type is described by character, not by a named proprietary face. Use a clean grotesque sans with tight apertures for everything, plus a monospace only where a code-like label is specified.
- Every image and film is a labelled placeholder box stating its aspect ratio and subject, for example "[Placeholder 16:9 — archive reading room, wide shot]". Placeholder boxes use the secondary ground colour with a hairline border and centred small label text.
- No consent banner, cookie notice, newsletter pop-up, chat widget, age gate or promotional modal of any kind.
- No invented statistics, awards, client logos or testimonials. The only numbers allowed are the structural ones in this specification: column counts, spacing steps, type sizes, breakpoints and motion timings.
- Contact details use reserved example addresses only, such as hello@northfield.example. Social links point to https://social.example/northfield style addresses.
- Motion timings come only from the motion table in section 8A. Where the table says "not recorded", implement the state change without asserting a duration in comments or copy; a plain instant or browser-default change is acceptable there.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, disable smooth scrolling, carousel auto-advance and transform-based reveals, and shorten colour transitions to an instant change.
- Keyboard focus must always be visible with a two-pixel outline in the foreground colour, offset from the element. Every carousel pause control and media play control needs an accessible label.

# Replica Specification

## §1 Palette and type

The page is dark by default. The primary ground is pure black, #000, and the primary foreground is a warm off-white, #f4f3f3. Pure white, #fff, is reserved for the brightest text on media overlays and for the inverted button face. A pale grey, #cac8c8, carries secondary labels, captions and tag text. A mid grey, #787676, carries tertiary text, disabled states and the quietest footer lines. A deep warm charcoal, #302f2e, is the raised surface for cards, tag chips and placeholder boxes when they sit on black. A very pale lavender-white, #f3f3fd, is the text colour used on the rare inverted accent surface. That is the complete palette: seven values, no others.

Secondary and tertiary surfaces are mixes, not new colours. The secondary ground is the primary ground mixed with twenty percent foreground; the tertiary ground is the primary ground mixed with ten percent foreground. Secondary foreground text is sixty percent foreground mixed into the ground, and tertiary foreground text is thirty percent foreground mixed into the ground. Hairline rules are the foreground at low mix so they read as a breath of light on black rather than a drawn line. Selection colour is the tertiary ground with primary foreground text. Because so much of the design is colour mixing, theme changes and hover states should animate background-color and color together so the whole surface breathes instead of snapping.

Typography is a single grotesque sans family with a slightly condensed feel, even stroke weight, and tabular-looking numerals, used at every size from caption to headline. Headlines are set tight, with line-height close to one and letter-spacing slightly negative at large sizes. Body copy is generous, around one and a half line-height, with a measure capped near sixty characters for essays. Small labels and tags sit at eleven pixels, captions at thirteen to fourteen pixels, body at sixteen to nineteen pixels, sub-headlines at twenty-three to twenty-eight pixels, section headlines at thirty-six to forty-four pixels, and the largest display lines scale with viewport width through roughly sixty and seventy-six pixel steps on wide screens. Fluid sizes between breakpoints are welcome; the steps above are the measured anchors, not a rigid scale to force at every width. A monospace face appears only for tiny technical labels such as aspect-ratio readouts inside placeholder boxes.

The spacing system is an eight-point ladder: four, eight, twelve, sixteen, twenty-four, thirty-two, forty-eight, sixty-four, ninety-six, one hundred twenty-eight, one hundred sixty and two hundred pixels. The default corner radius is four pixels, small chips use three to six pixels, media frames use eight to ten pixels, and pill controls use a fully round radius. The layout grid is twelve columns at every breakpoint, with an eight-pixel gutter. Page margins step from sixteen pixels on small phones, to thirty-two pixels at tablet width, forty-eight pixels at laptop width, and sixty-four pixels on desktop and ultrawide screens. Breakpoints to honour are 360, 430, 600, 1024, 1350 and 1920 pixels, with the structural changes concentrated at 600 and 1024.

## §2 Header and navigation

The header is a slim bar over the black ground. On the left sits the studio wordmark in two forms: a full name, "Northfield Atelier", and a short monogram, "NFA", with only one shown at a time depending on width and scroll state. In the middle or right sits a vertical-feeling stack of four navigation links — Work, About, Tools, Contact — set in body-size type with generous line spacing, so the header reads more like a table of contents than a toolbar. The active link is full foreground colour; inactive links sit at secondary foreground and brighten on hover. A skip-to-content link is the first focusable element and appears only on focus.

On narrow screens the link stack collapses behind a round pill trigger at the top right. The trigger is a small capsule in the tertiary ground containing two horizontal lines. Tapping it expands a panel that grows in height and corner radius while its background inverts to the foreground colour and its lines fold into a close mark; the four links then appear large inside the panel. Tapping again, or choosing a link, reverses the motion. The exact timings for this trigger are in the motion table. The header itself does not gain a shadow or a solid backdrop on scroll; separation comes from the hairline rule beneath it when content passes under.

## §3 Hero introduction

The first screen is mostly type. A very large headline repeats the studio name across the width, set in the display size with tight leading, followed lower down by a single paragraph of introduction in the left or centre columns. The fictional introduction reads: "Northfield Atelier is a studio for identity and engineering. We shape brands and build the systems they run on, mostly for teams working at the edge of their field — research groups, toolmakers and cultural institutions who take craft seriously and ship work used by many people." A small round media control sits near the headline, suggesting a showreel that can be played, with a labelled placeholder frame behind or beneath the type. There is no call-to-action button in the hero, no badge, no client logo strip and no scroll arrow; the confidence of the page is that the work begins immediately below.

Whitespace is the hero's main material. The headline block, the paragraph and the first hairline rule are separated by the larger spacing steps, and the paragraph is indented by roughly sixty-four pixels on wide screens, echoing a paragraph indent in a book. On mobile the indent collapses, the headline wraps to two or three lines, and the paragraph follows at body size with the same calm rhythm.

## §4 Case study procession

The body of the page is a procession of about a dozen case studies in a fixed order. Each case study follows the same anatomy, and the repetition is the design. First a hairline rule. Then a headline row: the fictional client name, an em dash, and a short descriptive phrase, for example "Harbourlight Archive — The front door to a public collection". Under the headline, a row of discipline tags as small chips with eleven-pixel text on the tertiary ground, such as "Web", "Brand", "Art Direction", "Ecommerce", "Marketing", "Print" or "Design Systems". Then a two-column essay area: two or three paragraphs of fictional project writing in the wider column, capped near sixty characters measure, and a smaller credit line beginning "Special thanks to…" naming fictional collaborators. Then the media carousel, full grid width, with slides in a wide aspect ratio near sixteen by nine, some slides narrower portrait frames mixed in. A caption line under the carousel describes the current slide in one sentence. A small "Pause carousel" text button sits near the caption, and each film slide carries a small square play or pause control in its corner.

The fictional case studies, in order, are: a public archive website redesign grounded in libraries and reading rooms; a thinking-tool marketing site built around marginal notes; a cloud platform identity built on a dot motif and a sunlight-inspired colour story told in words only; a developer shop identity and storefront; an exhibition of pixel-tapestry visuals for a summer games showcase; a video messaging rebrand; a collaborative coding identity with a custom typeface; a customer-service platform rebrand; a printed book for a developer conference with die cuts and a perforated bookmark; a retail capsule collection with a scented candle named for cancelled meetings; an incubator brand system with a shapeshifting identity; and a cloud infrastructure identity with motion built into the system. Each gets the same anatomy, two to three essay paragraphs, three to six carousel slides with labelled placeholders, one caption per slide, and a thanks line. Do not shorten the procession to three or four items; the length is the point, and the page should feel like a substantial annual.

Carousels auto-advance while in view and pause when the visitor presses the pause control, hovers with intent to read, or prefers reduced motion. Slides crossfade and drift slightly rather than sliding hard sideways. The auto-advance interval is not recorded, so choose a calm interval and do not claim it matches anything. Caption text changes with the slide. Film slides show a still placeholder underlay with a centred play affordance; pressing play swaps the control to a pause glyph and fades the underlay. No real video file is required; the placeholder state machine is the deliverable.

Between case studies there is no divider graphic, no numbered index and no "next project" card. The hairline rule and the headline row are enough. Background colour may shift very subtly from one case study to the next through the mix steps, and that shift animates with the long colour transition so scrolling feels like walking between dimly lit rooms.

## §5 Practice statement

After the last case study, a full-width statement paragraph in sub-headline size summarises the practice. The fictional text reads: "Every project, for clients, for friends, or just for ourselves, comes from the same experimental practice: one that pairs new technologies and methods with time-tested design principles. The practice takes different shapes — visual identities and design systems, open research and tools, custom typefaces, experimental sites and apps. The output changes from project to project. What does not change is the aim: work that is useful and enjoyable for our creative community, for our clients, and for the people they serve." This block is set wider than the essays, with the first line indented, and it is followed by a hairline rule before the experiments grid.

## §6 Experiments grid

Below the statement sits a dense grid of small self-initiated projects, sometimes called snacks. Each cell contains a small media placeholder, a title in body size, and one or two sentences of description with an inline link where relevant. There are roughly a dozen cells: a template system for a presentation tool; a randomness toy that pairs an adjective, a noun and an archival photograph; a collection of radio contact cards gathered as design research; a colour palette tool with hue, saturation and luminance controls; a time visualisation that draws the hour as a living pattern; a merch series for a fictional musician friend; a sky picture redrawn every ten minutes from weather and lunar data; a machine-curated artwork collection; a dark editor theme balancing saturation and readability; a pizza truck identity for a friend; a variable font inspired by embroidered lettering; and a small scroll-detection library used on this very page. Cells sit on the tertiary ground with eight-pixel radius, internal padding at the twelve or sixteen pixel step, and hover raises the surface to the secondary ground. On desktop the grid runs three or four cells across; on mobile it collapses to two, then one, without changing cell content.

## §7 Footer

The footer opens with a large invitation line, "Let us create something meaningful together", followed by two prominent pill buttons: a primary inverted button labelled "Contact us" and a secondary button labelled "About us". Below, a multi-column area holds four short blocks. The social block lists three links with small labels: "Follow us on" beside a photo-sharing link, "Add us on" beside a professional-network link, and "Tweet at us on" beside a short-post link, all pointing at reserved example addresses. The privacy block is headed "Privacy" and explains in two sentences that the studio does not use invasive tracking, fingerprinting or data selling, and uses a cookie-free analytics approach that collects no personal data. The colophon block is headed "Colophon" and notes that the typeface is a custom grotesque drawn for the studio, described by character only, and that the front-end code is open. The thank-you block is headed "Thank you" and closes with a sentence about the web being a big place and thanks for visiting this small corner of it. A final line carries a fictional copyright range and the studio name. Footer text is secondary foreground, headings are primary, and links brighten on hover with the long colour transition.

## §8A Motion Table

Evidence priority used here: rendered animation events first, then measured stylesheet transitions, then script literals, then impression. Anything not observed is marked not recorded and must not be given an invented duration. The dominant easing is a strong ease-out curve, cubic-bezier(0.22, 1, 0.44, 1), used for almost every colour and surface change. Two base durations govern the page: a long eight hundred millisecond transition for colour, background and border changes, and a fast two hundred fifty millisecond transition for tags, chips and small controls.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Scroll into view / theme shift | Case-study content, rules, tags | color, background-color and border colours crossfade between mix steps | 800 ms | cubic-bezier(0.22, 1, 0.44, 1) | Rendered events, both viewports |
| Hover / state change | Tag chips and small labels | background-color shifts one mix step | 250 ms | cubic-bezier(0.22, 1, 0.44, 1) | Rendered events, both viewports |
| Hover | Navigation and footer links | color brightens from secondary to primary foreground | 800 ms | cubic-bezier(0.22, 1, 0.44, 1) | Rendered events, both viewports |
| Hover | Carousel pause text button | color brightens | 250 ms | cubic-bezier(0.22, 1, 0.44, 1) | Rendered events, both viewports |
| Media ready / play toggle | Film frame and underlay | opacity fade in and out | 250 ms | ease | Rendered events, both viewports |
| Media ready | Film frame, slower fade variant | opacity fade | 1000 ms | ease | Rendered events, desktop stronger than mobile |
| Carousel slide change | Slide frame | transform drift during crossfade | 433 ms | ease-out | Rendered events, both viewports |
| Hover / press | Small square media control | transform nudge | 150 ms | ease | Rendered events, both viewports |
| Page or section enter | Content wrapper | opacity fade with a short delay | 300 ms, delay 300 ms | cubic-bezier(0.22, 1, 0.44, 1) | Rendered events, both viewports |
| Mobile menu open | Trigger panel | height grows, corner radius morphs, background inverts | 400 ms, delay 200 ms on radius and height | cubic-bezier(0.22, 1, 0.44, 1) | Rendered events mobile; stylesheet agrees |
| Mobile menu open | Trigger lines | transform into close mark | 400 ms | cubic-bezier(0.22, 1, 0.44, 1) | Rendered events mobile |
| Press | Mobile trigger surface | background-color darkens quickly | 100 ms | cubic-bezier(0.22, 1, 0.44, 1) | Rendered events mobile |
| Hover | Primary and secondary pill buttons | background and colour invert, faster than base | 200 ms | cubic-bezier(0.22, 1, 0.44, 1) | Rendered events mobile; stylesheet hover rule agrees |
| Icon swap | Small inline icons | opacity fade between glyphs | 150 ms | ease | Stylesheet transition |
| Tooltip appear | External-link tooltip | opacity and transform rise | 300 ms opacity, 200 ms transform | ease-out | Stylesheet transition |
| Image hover | Media frame | filter and opacity soften | 400 ms | ease-in-out | Stylesheet transition |
| Carousel auto-advance interval | Carousel | time between automatic slide changes | not recorded | not recorded | Not observed as a timed value |
| Smooth scroll physics | Whole page | eased scrolling with inertia | not recorded | not recorded | Behaviour observed, parameters not measured |
| Hero showreel loop | Hero media placeholder | looping film content | not recorded | not recorded | Placeholder only in this build |

Script literals corroborate the same family of timings: short tweens around two hundred to seven hundred milliseconds with expo-out and power-style ease-out curves for reveals, and no script timing contradicts the rendered table. Where a script literal and a rendered event disagree, the rendered event wins.

## Responsive

The grid stays twelve columns at every width; what changes is margin, column span and stacking. At 360 and 430 pixel widths, margins are sixteen pixels, headlines wrap tightly, essays run full width, carousel slides keep their wide ratio, and the experiments grid is one to two cells across. At 600 pixels, margins grow to thirty-two pixels, the navigation stack becomes visible without the pill trigger, and essay columns begin to split. At 1024 pixels, margins reach forty-eight pixels, case-study essays settle into the wide-plus-credit arrangement, captions sit beside the pause control, and the experiments grid reaches three cells across. At 1350 and 1920 pixels, margins are sixty-four pixels, display type takes its largest fluid steps, and content spans narrow relative to the page so lines stay readable on ultrawide screens. Height-based queries at eight hundred and nine hundred pixels slightly increase hero spacing on tall screens. Pointer-fine devices get hover brightening; pointer-coarse devices rely on tap states and the same colour transitions without hover dependency.

Observation covered two viewports, a desktop size and a phone size, plus stylesheet breakpoints for the widths between and beyond. Intermediate widths were not rendered individually, so treat the breakpoint behaviour above as stylesheet-derived rather than visually verified at every step.

## What does not exist

There is no pricing table, no services list with deliverable bullets, no team grid with portraits, no awards shelf, no testimonial carousel, no blog index, no newsletter form, no search, no language switcher, no light-mode toggle, no chat bubble, no cookie or consent banner, and no pop-up of any kind. There are no real client logos, no real project screenshots and no real film footage; every visual is a labelled placeholder. There is no contact form; contact is a button and an example email address. Nothing on the page asks the visitor to create an account, subscribe, or dismiss anything before reading.

## Build

Build a single page with semantic landmarks: header with navigation, main containing the hero, the case-study procession as a series of articles, the practice statement, the experiments grid as a list, and a footer. Define the seven palette values and the spacing ladder as custom properties, derive secondary and tertiary surfaces with colour mixing, and set the two base transitions, eight hundred and two hundred fifty milliseconds with the specified ease-out curve, as shared tokens so every surface change stays in family. Implement carousels as a small state machine per case study: current index, paused flag, caption text from the active slide, crossfade with the four hundred thirty-three millisecond transform drift, and a pause button that toggles auto-advance and updates its label. Implement the mobile menu as a button controlling an expanding panel with the four hundred millisecond height and radius morph. Smooth scrolling should be gentle and must yield to reduced-motion preferences. All placeholder boxes carry their aspect ratio through CSS and a centred label naming the ratio and subject.

## Verify

Check that the page contains exactly the seven specified hex values and no others, that every media area is a labelled placeholder, that no real brand, person, product or place name appears, and that contact and social addresses use reserved example domains. Scroll the full page on desktop and phone widths and confirm colour transitions run at the long and fast base durations with the specified easing, carousels crossfade with the recorded drift, pause controls stop and resume auto-advance, the mobile menu morphs open and closed, and focus outlines are always visible. Enable reduced motion and confirm smooth scrolling and auto-advance stop. Finally, confirm the page reads in order with a keyboard alone: skip link, navigation, hero control, each case study with its pause control, experiments links, then footer links.
