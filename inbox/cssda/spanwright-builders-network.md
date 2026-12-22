---
title: Spanwright Builders Network
sourceUrl: https://citadelgroup.org
siteType: Landing Page
author: tole
tags: construction, network, map, carousel, corporate
---

# Spanwright Builders Network

## Role

You are a front-end builder recreating a single long-form corporate homepage for a fictional alliance of seven independently owned regional construction firms. Build the page as one self-contained, responsive document with semantic sections, canvas-driven hero and map moments, a partner marquee, a case-study carousel with a detail overlay, a leadership roster, a partner finder, and a large dark footer. Every brand, firm, person, project, place, figure, and line of copy in this specification is fictional; use exactly the fictional content given here and invent no real-world names, logos, photographs, or external assets.

## Goal

The page must persuade a client with building programmes in several regions that one phone call can coordinate trusted local builders everywhere. The argument unfolds in a fixed order: a cinematic hero that resolves into three proof metrics, an about statement, a moving strip of the seven member firms, eight project case studies, an interactive national map, seven named leaders, a partner directory, and a closing brand statement. The visual character is confident and architectural: black and white fields, one warm orange accent, very large tight headings, small bold labels, generous whitespace, full-bleed imagery represented by labelled placeholder boxes, and motion that is mostly short ease transitions plus a few long, deliberate canvas and marquee movements.

## Rules

- One page only. Do not add routes, a shop, a blog index, pricing tables, testimonials, a newsletter form, or a contact form; none of those exist on this homepage.
- No cookie or consent banner of any kind.
- All imagery is a labelled placeholder box (for example `[Placeholder image: tower crane over a half-built hospital wing at dusk]`) with the aspect ratio and crop behaviour specified. Never hotlink photographs, logos, maps, or video.
- The only links are in-page anchors, the fictional directory links written as `https://spanwright.example/partners`, and the fictional email `hello@spanwright.example`.
- Respect `prefers-reduced-motion`: the marquee becomes static, canvas sequences settle on their final frame, and transitions are removed.
- Keep every interactive control keyboard reachable with a visible focus ring, give the carousel and map proper button labels, and make the case-study overlay closable with Escape, a close button, and a backdrop click.
- Numbers count up only in the hero metrics; everywhere else figures are static text.
- Do not add a preloader, a custom cursor, scroll-jacking beyond the hero sequence described below, or parallax anywhere except the footer brand field.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Ink black `#000000` — primary text, dark sections, footer field.
- Paper white `#ffffff` — light sections, text on dark, map pins.
- Signal orange `#f7953e` — calls to action, active states, metric accents, map highlights.
- Deep orange `#f87000` — secondary accent for large graphic moments and the hero overlay wash.
- Burnt orange `#e17e00` — hover state of orange buttons only.
- Pale grey `#e3e3e4` — light section wash, hairlines on dark, footer text.
- Mid grey `#818486` — secondary text, inactive labels, partner names at rest.

No other colours. Photographic placeholders may be described in words (warm concrete, blue-grey glass, dusk sky) but their boxes are filled only from the palette above, with the label set in mid grey. Shadows are soft black at low opacity; never coloured.

Type is a geometric-humanist sans-serif throughout: clean, slightly wide letterforms, even stroke, friendly but engineered. Headings use the same family at heavy weight with tight letter-spacing and line-height near 1.0, often in sentence case with a full stop. A second, condensed, tall sans-serif in all caps is reserved for oversized graphic words and metric numerals, giving a poster-like verticality. Body copy is the primary sans at regular weight, line-height about 1.45, left-aligned, maximum measure roughly 62 characters. Labels and eyebrows are small, bold, uppercase or italic-bold, tightly tracked. Fluid sizes step up at each breakpoint: body text runs about 14–18px, card titles 16–20px, section headings clamp from roughly 32px on phones to 64px and beyond on wide screens, and the hero heading is the largest text on the page, wrapping to two lines. Corner radius is restrained: about 4px on buttons and cards, 8px on larger panels, and fully pill-shaped only for small dots and pins.

## Header and navigation

A fixed header sits over the hero and later gains a solid surface as sections change beneath it. Left: a compact wordmark placeholder box labelled `[Placeholder logo: SPANWRIGHT wordmark]`; the mark is drawn, not an image, and subtly redraws itself on load (timing not recorded — keep it under a second and non-looping). Centre-right on desktop: four text links — About, Case Studies, Map, Principals — each anchoring to its section. A thin orange indicator bar slides and stretches beneath the active link as the reader scrolls, and the active link turns orange. Far right: a solid orange pill button, black text, reading "Find a Partner", anchoring to the directory. On phones the header compresses to the wordmark, the orange button, and a compact horizontal nav row beneath; the nav surface fades between transparent and white depending on the section behind it. Header link colour transitions are short; the button background and text colour ease together. There is no dropdown menu, no search, and no language switcher.

## Hero — canvas sequence and metrics

The hero fills the first viewport and is a scroll-driven canvas sequence, not a static banner. Opening state: a centred two-line heading, "National reach." then "Local expertise.", with a short paragraph beneath: "Spanwright brings seven established regional builders into one coordinated network, so multi-region programmes get national resources with local accountability." Behind the text, a full-bleed placeholder scene is masked inside the outline of a large national landmass shape; as the reader scrolls through an extended hero track (the sequence is mapped to roughly 800 units of scroll travel), the mask scales and opens, an orange wash sweeps through, and the opening text crossfades to the closing statement, "Local strength." then "National scale.", with the supporting line "Our partners coordinate execution across regions to one consistent standard, led by people who know their ground." The closing heading arrives letter by letter: each letter fades in quickly while rising a short distance, staggered across the line. The canvas holds its final frame when the sequence completes; it never loops and never autoplays with sound. Exact canvas frame timing is not recorded, so map progress directly to scroll position with a gentle ease on the mask scale and no added duration.

Once the closing statement lands, three metrics count up in a row beneath it, staggered one after another: "18k+ projects delivered across the network", "$9Bn combined project value this year", and "2.1K people employed by member firms". The count-up for each metric runs a little over a second with a short stagger between metrics; numerals are set in the tall condensed face, the unit suffix in orange. On phones the metrics stack or wrap to two-plus-one, left-aligned, and the hero text aligns left rather than centred. A small scroll cue may sit at the bottom edge; if used, keep it static text ("Scroll") with no bouncing animation, because no such animation was recorded.

## About — serving national clients

A light section headed "Serving clients with national needs". Two short paragraphs explain the model: seven separately owned firms, founded as an alliance in 2001, sharing estimating, safety, and scheduling practice while each keeps its own local relationships; working with the network means one agreement and one standard, delivered by the firm that already knows the permitting office, the trades, and the weather. Beside or below the copy is a swipeable gallery of three placeholder images — `[Placeholder image: site team reviewing drawings on a scaffold deck]`, `[Placeholder image: steel frame rising against a clear sky]`, `[Placeholder image: finished atrium with people crossing a bridge]` — with previous and next arrow buttons. The gallery loops, aligns slides to the start, and moves with a smooth glide; its precise rendered duration is not recorded, so use a comfortable sub-second ease and never autoplay it. A small caption under the gallery reads "A united national network since 2001." The section background is paper white with ink text and one orange rule above the heading.

## Partners marquee

Directly after About, a dark band carries the heading "Seven firms. One connected building network." and an endless horizontal marquee of the seven member-firm nameplates, each a labelled placeholder box: Alder & Voss Builders, Bramwell Construction, Corvid Peak Builders, Dunmore & Hale, Ellery Contracting, Fenwick Group Builders, and Garrick Stone Construction. The strip travels leftwards continuously, translating from its start position to negative fifty percent of its doubled width over thirty seconds, linear, looping seamlessly; it runs only while the band is in view and pauses off-screen. Nameplates are pale grey at rest; the plate nearest the centre, or the one hovered or focused, brightens to white with its accent detail in orange. On reduced-motion settings the strip is static and wraps into a simple grid. There are no links in the marquee itself; the directory lower down is the place to act.

## Case studies carousel and detail overlay

A full-bleed section over a darkened placeholder backdrop (`[Placeholder image: aerial view of a construction site at golden hour]`) headed simply "Case Studies", with previous and next arrows and a row of progress dots. Eight project cards sit in a looping horizontal carousel, the focused card centred with neighbours peeking symmetrically on both sides; dragging is free-form on touch but snaps to a card on release, and the carousel never autoplays. Each card shows a placeholder image, a title, a two-to-three-line summary, an italic sector label, the delivering firm's nameplate placeholder, and an orange "View Project" button. The eight fictional projects are:

1. "Harbourline Bank Headquarters" — a 92,000-square-foot workplace renovation across two towers, delivered in phases while 300 staff kept working; sector: Corporate; firm: Fenwick Group Builders.
2. "Northgate General Hospital Expansion" — a 118,000-square-foot addition and renovation with a new bed tower, delivered without closing the emergency department; sector: Healthcare; firm: Bramwell Construction.
3. "Juniper Yards Mixed-Use District" — 310 homes over ground-floor retail around a shared pedestrian street; sector: Mixed-Use; firm: Alder & Voss Builders.
4. "Westfield Valley College, Building One" — a three-storey academic block with 24 classrooms and a redesigned central quad; sector: Education; firm: Corvid Peak Builders.
5. "418 Meridian Street Core and Shell" — a 34-storey office tower frame and envelope on a tight downtown lot; sector: Corporate; firm: Ellery Contracting.
6. "Lakeside Rehabilitation Centre" — a single-storey outpatient therapy centre with clerestory glazing; sector: Medical; firm: Garrick Stone Construction.
7. "Copperfield Foods Campus" — test kitchens, training restaurants, and a childcare wing across a growing corporate campus; sector: Corporate; firm: Fenwick Group Builders.
8. "High Plains Exhibition Hall" — a four-storey headquarters and gallery building in weathered steel and local stone; sector: Civic; firm: Dunmore & Hale.

Selecting "View Project" opens a detail overlay: a dimmed backdrop, a centred panel with the project image placeholder at top, the full fictional description in three or four paragraphs, the sector label, and a close button in the top corner labelled for assistive technology as "Close case study details". The panel copy for each project expands its card summary with invented but plausible specifics — floor counts, phasing, a sustainability note, and a closing sentence about the result — always fictional. Only one overlay exists at a time; closing returns focus to the button that opened it. The backdrop behind the carousel crossfades to match the focused project. On phones cards take most of the viewport width, summary text is clipped to a shorter height, and dots replace arrows as the primary cue, though arrows remain tappable.

## Interactive national map

The map section is headed "Local expertise wherever your projects take place." and presents a large stylised landmass outline on a dark field, drawn on canvas, with white ringed pins for each firm's home city and smaller pins for satellite offices. Seven partner buttons — one per firm, each showing its nameplate placeholder — sit in a row or wrap beneath the map header. The introduction sequence plays once when the section first enters view: a soft gradient fades in behind the landmass, pins pop in one after another with a slight overshoot, and a pair of expanding ripple rings pulses from the first pin. Selecting a partner button, or tapping a pin, highlights that firm's territory in orange, enlarges its home pin, and opens a small card with the firm name, its home city (fictional: Alder & Voss in Port Ellison; Bramwell in Caldera Falls; Corvid Peak in Santerra; Dunmore & Hale in Brackenridge; Ellery in Millhaven; Fenwick in Ashgrove; Garrick Stone in North Quarry), a one-line specialty, and a "Visit Partner" link to `https://spanwright.example/partners`. Hitpoints fade and scale in with a staggered delay that grows with their index, capped so the last pin never waits long. On phones the map fills the viewport height, the partner buttons become a horizontally scrollable row, and the detail card slides up from the bottom after a short delay. The map is decorative-plus-functional: every action available on the canvas is also available from the partner buttons, so nothing is canvas-only.

## Leadership — meet the principals

A light section headed "Meet the Leadership" lists seven people, one per firm, in a grid that is three or four across on desktop and single-column rows on phones. Each entry has a portrait placeholder box (`[Placeholder portrait: head-and-shoulders studio portrait, neutral background]`), a name in bold, a role line, the firm name, and a "Read about … ↗" text link pointing to `https://spanwright.example/partners`. The fictional roster: Mara Ellison, Chief Executive, Garrick Stone Construction; Tomas Bramwell, President and CEO, Bramwell Construction; Priya Nandakumar, Chief Executive, Alder & Voss Builders; Jonas Feld, President and CEO, Dunmore & Hale; Ruth Calloway, Chief Executive, Ellery Contracting; Henry Okafor, President and CEO, Fenwick Group Builders; and Lena Vogt, Chief Executive, Corvid Peak Builders. Portraits are greyscale at rest and gain colour on hover where the device supports hover; that transition timing is not recorded, so keep it gentle and instant on touch. There are no biography pages, modals, or social links in this section.

## Partner finder directory

A white section headed "Connect with a Spanwright partner" with one supporting sentence: "Explore the firms behind the network and connect with the local builder best suited to your region, market, and project." Below, seven directory rows or cards, each with the firm nameplate placeholder, firm name, home city, and an orange "Visit Partner" button linking to `https://spanwright.example/partners`. Rows are separated by pale-grey hairlines; hovering a row warms its background and slides the button's arrow a few pixels. The order matches the map: Bramwell Construction (Caldera Falls), Alder & Voss Builders (Port Ellison), Corvid Peak Builders (Santerra), Ellery Contracting (Millhaven), Dunmore & Hale (Brackenridge), Fenwick Group Builders (Ashgrove), Garrick Stone Construction (North Quarry). There is no search box, filter, or form — the directory is a simple, scannable list, and the general contact route is the email `hello@spanwright.example` shown once beneath the list.

## Footer

The footer opens with a dark brand field: an oversized "SPANWRIGHT" wordmark rendered as a canvas headline with a slow orange-to-black gradient drifting behind the letterforms as the reader scrolls, giving a restrained parallax shimmer; exact gradient timing is not recorded, so tie it to scroll position rather than a clock. Beneath it, columns of small links: "We Are Spanwright" (About, Case Studies, Map, Principals), "Partners" (the seven firm names with home cities), and "Social" (a single text link, "LinkedIn", pointing to `https://spanwright.example/partners`). The legal line reads "© 2026 Spanwright Builders Network" and a credit line "Site by Studio Northlight", both fictional. Footer text is pale grey on ink black, links brighten to white on hover, and there is no newsletter signup, no address block, and no back-to-top button.

## §8A Motion Table

Rendered observation is the authority; where a value comes from measured styles or script literals it is stated as such. Anything not listed here was not recorded and must not be invented — in particular there is no recorded preloader, cursor follower, or page-transition animation, and no spinner, skeleton pulse, or consent-banner animation exists to reproduce.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Scroll into view | Partner marquee strip | Translate X from 0 to -50% of doubled width, looping | 30000ms | Linear, infinite; pauses off-screen; static under reduced motion |
| Hero sequence resolves | Closing heading, per letter | Opacity in | 100ms | Linear |
| Hero sequence resolves | Closing heading, per letter | Rise into place (transform) | 160ms | Ease-out, staggered across letters |
| Scroll (hero track) | Hero canvas mask and overlay | Mask scales open, orange wash sweeps, text crossfades | Not recorded — scroll-mapped over roughly 800 units of travel | Gentle ease on mask scale; holds final frame |
| Hero metrics land | Three metric numerals | Count up, staggered by 340ms between metrics | 1280ms each | Script-measured; numerals only, suffix static |
| Scroll (section change) | Nav indicator bar | Slide and stretch (transform and width) | 260ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Scroll (section change) | Nav link / indicator colour | Background and colour change | 220ms | Ease |
| Scroll (section change) | Nav container | Opacity settle | 180ms | Ease |
| Hover / focus | Header "Find a Partner" button | Background colour and text colour | 220ms | Ease; hover fill is the burnt orange |
| Hover / focus | Nav link | Colour | 180ms | Ease |
| Map enters view | Map stage and header | Rise into place (transform) | 1040ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Map enters view | Map stage and header | Opacity in | 920ms | Ease |
| Map enters view | Map controls | Rise (transform) / fade (opacity) | 680ms / 640ms | cubic-bezier(0.22, 1, 0.36, 1) / ease; on phones the rise is 420ms |
| Map introduction | Gradient behind landmass | Fade in after a 1500ms delay | 760ms | Script-measured; steps advance every 240ms, pins hold 140ms |
| Map introduction | Pins | Pop in with overshoot, staggered | 240ms each, 72ms stagger | Script-measured; resting pins repopulate over 1200ms |
| Map introduction | Ripple rings | Two rings expand and fade, staggered | 1000ms each, 100ms stagger | Ease-out quad, script-measured |
| Partner selected | Map hitpoints | Opacity in | 360ms | Ease, delay grows 90ms per index up to a 900ms cap |
| Partner selected | Map hitpoints | Scale / settle (transform) | 360ms | cubic-bezier(0.22, 1, 0.36, 1), same stagger |
| Partner selected | Map hitpoints | Shadow deepen | 300ms | Ease |
| Hover / select | Map partner buttons | Lift (transform) and fade | 180ms | Ease |
| Hover / select | Map partner buttons | Background and shadow | 220ms | Ease |
| Case study changes | Carousel backdrop layer | Crossfade (opacity) | 600ms | Ease |
| Carousel moves | Progress dot | Width grows for the active dot | 220ms | Ease; colour and border ease at 180ms |
| Carousel / gallery moves | Slides | Glide to centred or start-aligned position, looping | Not recorded as rendered milliseconds | A script parameter of 20 governs glide feel; never autoplay |
| Overlay opens / closes | Case-study panel and backdrop | Fade and settle | 240ms | Ease |
| Scroll (footer) | Footer brand gradient | Gradient drifts behind oversized wordmark | Not recorded — scroll-tied | No clock-based loop |
| Load | Header wordmark | Draws itself in | Not recorded | Once only, under a second |

Short colour and opacity transitions of 120–220ms with plain ease are the page's default micro-interaction; the long cubic-bezier(0.22, 1, 0.36, 1) rises are reserved for the map's entrance. Nothing bounces except the map pins' slight pop, and nothing rotates.

## Responsive

Breakpoints measured in the styles are approximately 499px, 600px, 767/768px, 1139/1140px, 1280px, and 1536px, with hover-only rules gated behind a fine-pointer check at desktop widths. Rendered observation covered a 1440×900 desktop viewport and a 390×844 phone viewport; tablet behaviour between those widths is breakpoint-inferred from the measured styles, not directly observed, and should follow the same rules: two-column about layout collapsing to one, leadership grid stepping from four to two to one, carousel neighbours peeking less as width shrinks. On phones specifically: the header stacks its nav row under the wordmark and button; hero text left-aligns and metrics wrap; the map section takes the full viewport height with a bottom-sheet detail card; case-study cards widen to near full-bleed with clipped summaries; directory rows stack name over button. Type scales fluidly between breakpoints rather than jumping, containers gain side padding on wide screens, and no horizontal scrolling occurs at any width — the marquee and carousels clip their overflow.

## What does not exist

There is no pricing, no services catalogue beyond the narrative sections, no testimonial slider, no client-logo wall other than the seven member firms, no news or insights feed, no careers section, no search, no account or login, no form of any kind, no chat widget, no cookie banner, and no footer newsletter. Do not add any of these. There are also no individual firm pages, project pages, or biography pages in this build: every "Visit Partner", "View Project", and "Read about" action either opens the in-page overlay or points at the single fictional directory address given above.

## Build

Build one semantic HTML document with embedded styles and scripts, no external fonts, images, or libraries fetched at runtime. Structure: fixed header; main containing hero, about, partners marquee, case studies, map, leadership, and partner finder sections in that order; footer with brand field and link columns. Implement the hero and map as canvas elements with labelled placeholder fallbacks for no-script and reduced-motion states, the marquee as a doubled list translating to -50%, both carousels as scroll-snap or transform tracks with arrow, dot, drag, and keyboard support, and the case-study overlay as a single reusable dialog. Keep the palette to the seven measured values, the type to the two described sans-serif characters using system font stacks, and all copy exactly as fictionalised above. Anchor ids: about, case-studies, map, principals, find-partner.

## Verify

Check at 1440×900 and 390×844: the hero sequence completes and holds, metrics count once, the marquee loops seamlessly at thirty seconds and stops off-screen, both carousels loop with working arrows, dots, drag, and keyboard, the overlay opens for all eight projects and closes by button, backdrop, and Escape with focus restored, every map partner can be selected by button and by pin with the correct card, the nav indicator tracks the current section, and the footer gradient drifts only with scroll. Confirm no horizontal scrollbar, no layout shift from placeholder boxes, visible focus rings everywhere, reduced-motion behaviour for marquee, hero, and transitions, and that the only addresses in the document are the in-page anchors, `https://spanwright.example/partners`, and `hello@spanwright.example`.
