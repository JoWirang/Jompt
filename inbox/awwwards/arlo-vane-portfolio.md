---
title: Arlo Vane Portfolio
sourceUrl: https://www.danielstoopendaal.nl/
siteType: Portfolio
author: tole
tags: digital-designer, pill-navigation, oversized-name, staggered-projects, monochrome-portrait
---

# Arlo Vane Portfolio

## Role

You are a front-end developer building a one-page portfolio for Arlo Vane, a fictional digital designer and low-code developer. The page is a single scrolling column with in-page anchors only: a full-viewport mid-grey photographic hero carrying a small logo mark at the top left, a centred translucent pill navigation, a black-and-white portrait right of centre, and the designer's name in huge white two-line lettering anchored along the bottom edge; then a white about section with one large paragraph; then a sticky oversized duplicated project heading behind a two-column grid of four staggered project cards; then a pale footer with a large invitation line, an oversized faint email link, two social links, a divider, a copyright line, and a small partner badge placeholder. Add nothing beyond this specification — no blog, no case-study pages, no pricing, no services list, no testimonials, and no contact form.

## Goal

One self-contained page that feels like a quiet, confident designer's calling card: a grey photographic opening dominated by typography, then generous white space, very large faint background words behind the work, and a calm footer that invites contact. Copy is short, warm, and in English throughout. The portrait, logo, project imagery, and partner badge are all labelled placeholder panels described in words, because no real photography or logos are embedded. Motion is recorded honestly in the motion table: rendered and measured timings are used exactly, and where nothing was measured the element rests in its final readable state or changes plainly with no invented timing. Load nothing external and play no audio or video.

## Rules

- Use only the fictional designer name, clients, places, and copy written in this prompt. No real brand, client, person, or place name appears anywhere in the build.
- Keep the palette to the seven measured hex values in the palette section; every other colour is named in words only. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills.
- Motion must follow the values in the motion table. Rendered capture timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element static or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show every section settled at once and remove hover transitions.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@arlo-vane.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: black-and-white portrait of the designer against a plain grey backdrop".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The navigation is anchor-based to the about, work, and connect sections. Project cards are links to .example addresses only; no card opens a real external site.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #fff: the about and work section ground, the huge hero name lettering, the connect button at rest, and the circular arrow badges on the project cards.
- Black #000: the connect button text at rest and the darkest text accents.
- Near-black #111: the main body text, the logo mark panel, the divider line, and the partner badge placeholder.
- Pale neutral #f6f6f6: the footer ground, the faint oversized duplicated project heading, and the pill service tags under each card.
- Translucent white #ffffff4d: the floating pill navigation background, blurred over whatever scrolls beneath it.
- Light grey #ddd: hairline borders and quiet placeholder edges where a divider needs to be softer than the footer rule.
- Dark grey #222: secondary text steps and the connect button's inverted hover ground paired with white text.

Everything else is colour in words only: the hero is a mid-grey photographic backdrop, not a flat measured colour, so render it as a labelled placeholder panel in layered named greys — soft silver at the top deepening to slate and charcoal toward the bottom — with the portrait placeholder in monochrome named tones from pale ash to near-black. The four project panels are the only colour accents on the page and are flat named tones: warm terracotta and sand for the first, charcoal and ink for the second, violet and deep plum for the third, and cream and ochre for the fourth. Do not convert any of those named tones into hex values.

Typography by character only, never by name. One clean neutral sans-serif carries everything: the huge name lettering, headings, body text, navigation, and tags, with weight and scale doing the hierarchy work rather than a second face. The name artwork is extremely large — two stacked lines filling most of the hero width, tight line-height, slightly tightened letter-spacing, the first line indented from the left and the second line running nearly edge to edge. The duplicated project heading is poster scale at about 12rem on wide screens, regular weight, lowercase, in the pale neutral. The about paragraph and the card titles sit at about 2rem; the footer invitation and email link at about 4rem; navigation links and the connect button at about 1.125rem; tags and the copyright line small. Corners are fully round on the pill tags and circular badges, generously rounded at about 1rem on the project panels, and moderately rounded — roughly half to two-thirds of a rem — on the pill navigation, its links, the connect button, and the logo mark.

## Pill navigation and logo

A small square logo mark sits at the top left of the hero: a near-black rounded square carrying the fictional initials "AV" in white, bold, centred. It is a placeholder for a logo image and is not a link. Floating fixed at the top centre of the viewport, above all sections as the page scrolls, is the pill navigation: a translucent white rounded bar with a soft backdrop blur, small internal padding, and three items in a row — an "About" link, a "Work" link, and a white "Let's connect" button. The two text links are dark on the translucent ground, each with its own rounded hover area that gains a translucent light background on hover at the timing in the motion table. The connect button is white with black text and rounded corners; its label is duplicated in the structure, one copy visible and one hidden beneath in an overflow-hidden stack, and on hover the button inverts to a dark ground with white text at the timing in the motion table. The duplicated label does not roll or slide. The About link jumps to the about section, Work to the project grid, and the connect button to the footer. Nothing else sits in the navigation on wide screens — no menu button, no social icons, no search. On narrow screens the links move into a slide-down menu panel behind a menu button at the top right, as described in the responsive section.

## Hero

The hero fills the full viewport height and is a single photographic-feeling panel: a mid-grey backdrop placeholder, labelled as a plain studio-grey photographic background, with no other scenery. Right of centre, overlapping the name lettering, stands the portrait placeholder: a tall black-and-white portrait panel, labelled for example "Placeholder: black-and-white portrait of Arlo Vane, waist up, looking toward the camera", its top corners rounded, its bottom edge running off the hero's bottom edge, occupying most of the hero height and roughly a third of its width. Along the bottom, in front of the portrait's lower portion, the designer's name runs in huge white two-line lettering: "Arlo" on the first line, indented noticeably from the left edge, and "Vane" on the second line at an even larger size, spanning nearly the full width with only small side padding. The lettering is set in type, not an image, and is the page's main heading. There is no role line, location line, scroll indicator, or call-to-action button in the hero — the name, portrait, logo, and pill navigation are the whole composition. On load the reference shows a brief white intro in which the name rises before the portrait and navigation settle; that timing is not recorded, so the build renders the settled hero directly with no loader.

## About

Below the hero, a white section with very generous vertical padding holds one large paragraph in a centred medium-width container, set at about 2rem with comfortable line-height, left-aligned. The copy is a single short statement in this spirit: "I craft digital products with low-code tools, drawing on a background in music and on collaborators full of fresh ideas — designing and building websites that feel calm, fast, and unmistakably personal." There is no heading, portrait, statistics row, client list, or button in this section; the paragraph stands alone in the white space. On the reference the paragraph lines reveal from below as the section scrolls into view; the build follows the motion table for that reveal and otherwise rests settled and fully readable.

## Project heading banner

The work section opens with a sticky banner that stays pinned behind the project grid while the cards scroll over it. Two stacked lines of the same oversized lowercase words — "recent projects" — are set at poster scale in the pale neutral on white, the first line offset toward the left, the second line pushed toward the right edge, both partly cropped by the section edges and partly covered as the cards pass. The banner is decorative background typography: it is hidden from assistive technology, carries no links, and the section's accessible heading is provided separately for screen readers. On the reference the duplicated heading drifts sideways like a slow marquee while scrolling; that timing is not recorded, so the two lines rest static in their offset positions.

## Project grid

In front of the sticky banner, overlapping its lower portion, sits a centred two-column grid of four project cards with a modest gap between columns and rows. The left column starts noticeably lower than the right, giving the staggered rhythm; the right column begins higher, closer to the banner. Each card is a single link to a .example address and has three parts: a tall portrait-ratio image panel with generously rounded corners, a pill-shaped service tag beneath it on the pale neutral ground, and a large card title at about 2rem in regular weight. Each image panel carries a circular white arrow badge with a diagonal up-right arrow mark: on hover-capable devices it starts scaled to nothing and scales in while shifting toward the pointer as the pointer moves across the card, at the timing in the motion table; on touch devices it rests visible and centred. The four fictional projects, in reading order down the left column then the right, are:

1. Left column, first: tag "Design & Development", title "Website for a neighbourhood café — Juniper Table", panel placeholder in warm terracotta and sand tones labelled "Placeholder: café interior photography with warm wood and morning light".
2. Left column, second: tag "Design & Development", title "One-page site for electronic producer Milo Fern", panel placeholder in violet and deep plum tones labelled "Placeholder: stage lighting artwork in violet and plum".
3. Right column, first: tag "Development", title "Build for the Northlight Collective community platform", panel placeholder in charcoal and ink tones labelled "Placeholder: dark interface screens for a community platform".
4. Right column, second: tag "Design & Development", title "Website for a photo-booth rental studio", panel placeholder in cream and ochre tones labelled "Placeholder: photo-booth strips and props on a cream backdrop".

No card shows a year, category list beyond the single tag, description paragraph, or client logo. On the reference the cards reveal as they scroll into view; the build follows the motion table and otherwise renders them settled. The panels themselves do not zoom, tilt, or change colour on hover.

## Footer

The footer sits on the pale neutral ground with generous top padding, inside a wide centred container. It opens with a large invitation line at about 4rem, in this spirit: "Tell me what's next." Directly beneath it, slightly overlapping its baseline spacing, runs the email link at the same large size but in a faint, low-opacity rendering of the text colour: hello@arlo-vane.example, as a mailto link to that .example address, allowed to break across lines on narrow screens; on hover it brightens toward full opacity at the timing in the motion table. Below the email sit two social links as small pill outlines with dark text — "Instagram" and "LinkedIn" — each pointing to a .example address; no social icons or follower counts are built. A full-width dark hairline divider follows, then a bottom row with the copyright line on the left, "© 2026 Arlo Vane. All rights reserved.", and a small dark rounded partner-badge placeholder on the right, labelled "Placeholder: partner programme badge". There are no legal links, sitemap columns, newsletter field, address block, or back-to-top button in the footer.

## §8A Motion Table

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Navigation links gain a translucent light background | Hover | About and Work links in the pill navigation | 400ms | 0ms | cubic-bezier(0.86, 0, 0.07, 1) | Rendered capture on the desktop viewport: background-colour transitions at this duration and easing, matching the measured stylesheet rule. Not rendered on the mobile viewport, where the links sit inside the menu panel |
| 2 | Connect button inverts its colours — background and text together | Hover | Connect button in the pill navigation | 400ms | 0ms | cubic-bezier(0.645, 0.045, 0.355, 1) | Rendered capture on the desktop viewport: background-colour and colour transitions at this duration and easing. The duplicated label does not roll |
| 3 | Circular arrow badge scales in from nothing and shifts toward the pointer, re-triggering as the pointer moves across the card | Pointer move over a project card | Circular arrow badge on each project panel | 100ms | 0ms | linear | Rendered capture on the desktop viewport: repeated transform transitions at this duration and easing, with sampled transforms starting at zero scale and growing while translating. On touch devices with no hover, keep the badge visible, centred, and static instead |
| 4 | Faint email link brightens toward full opacity | Hover or tap focus | Oversized email link in the footer | 375ms | 0ms | cubic-bezier(0.86, 0, 0.07, 1) | Rendered capture on both viewports: opacity transitions at this duration and easing, sampled rising from roughly three-fifths opacity to full |
| 5 | Mobile menu panel slides down into place from above | Menu button, narrow viewport | Navigation menu panel | 400ms | 0ms | cubic-bezier(0.86, 0, 0.07, 1) | Rendered capture on the mobile viewport only: a transform transition at this duration and easing, sampled translating down from well above its resting position. No menu button exists at the desktop size |
| 6 | About paragraph lines reveal from below, line by line | Scroll into view | About paragraph | 600ms | 200ms stagger between lines | power2.out | Script-configured value measured in the page scripts with a scroll trigger near the lower viewport; not isolated as a rendered animation event in capture, so labelled script-measured, not rendered. With reduced motion, show the paragraph settled |
| 7 | Two-line name rises from a white intro before portrait and navigation settle | Page load | Loader name lettering, portrait, and pill navigation | not recorded | not recorded | not recorded | Observed on load in the reference, but no rendered animation event or measured stylesheet timing maps to it; render the settled hero directly with no loader |
| 8 | Oversized duplicated project heading drifts sideways like a marquee | Scroll | Two stacked project heading lines | not recorded | not recorded | not recorded | Observed drifting on the reference; no rendered event or measured timing maps to the travel, so the lines rest static in their offset positions |
| 9 | Project cards reveal as they enter view | Scroll into view | Four project cards | not recorded | not recorded | not recorded | Reveal behaviour observed on the reference; no rendered event or measured timing maps to it, so cards rest in their final state |
| 10 | Smooth scrolling eases the page travel | Scroll | Whole page | not recorded | not recorded | not recorded | A smoothing factor is configured in the page scripts, which is not a duration; use native scrolling and invent no timing |

## Responsive

Two viewports were captured and are the only sizes claimed as observed: a wide desktop viewport (1440×900) and a narrow phone viewport (390×844). At the wide size the hero composition, centred pill navigation, two-column staggered card grid, and footer hold as described, and the navigation-link, connect-button, badge, and email hover transitions were rendered. At the phone size a menu button appears at the top right and the navigation links move into a menu panel that slides down at the tabled timing when the button is activated; the email brightening was also rendered at this size. The exact narrow arrangement of the portrait, name lettering, and card columns was not separately verified beyond that menu behaviour, so scale the name lettering fluidly to the viewport width, keep the portrait behind the lettering without covering the navigation, stack the about and footer content in a single column, and stack the project cards in one column with the left column's extra offset removed. Intermediate widths are not verified; scale type and spacing fluidly between the two captured sizes without inventing additional breakpoints as fact.

## What does not exist

No second page, case-study pages, blog, services list, pricing, testimonials, client logos, statistics, contact form, newsletter field, search, menu overlay, map, audio, playing video, canvas effect, award badge, chat widget, or consent or cookie banner of any kind. No role or location line in the hero, no scroll indicator, no legal links in the footer, and no loader screen in the build. No real brand, person, client, place, email address, or social profile appears; every name and contact detail is fictional and every outbound address ends in .example.

## Build

Build one self-contained page with no external requests: inline styles and, only if a motion-table row requires it, a small script for scroll-triggered reveals. Use the seven measured hex values and named colours elsewhere, type by character with a generic neutral sans-serif stack, fully round pill tags and circular badges, about 1rem rounding on project panels, and moderate rounding on the pill navigation and its items. Placeholder panels are flat named-colour blocks with short labels. Implement only the motion rows with recorded durations, exactly as tabled; everything marked not recorded stays static, settled, or changes plainly. The pill navigation stays fixed at the top centre while scrolling, the project banner stays sticky behind the grid, and the left card column keeps its lower start on wide screens. Honour reduced-motion preferences by settling all content at once.

## Verify

Check that the hero fills the viewport with the grey backdrop placeholder, the monochrome portrait placeholder right of centre, and the huge white two-line name along the bottom; the logo mark sits top left and the translucent pill navigation floats fixed at the top centre with About, Work, and the inverting connect button. Confirm the about paragraph stands alone in white space, the duplicated pale project heading sits sticky behind the grid with its two lines offset left and right, the four cards stagger with the left column starting lower, each card carries its pill tag, large title, and circular arrow badge, and the footer shows the invitation, the faint oversized .example email, two social pills, the divider, the copyright line, and the badge placeholder. Confirm only the seven measured hex values occur anywhere in the file, every contact address ends in .example, no real name or place appears, no banner of any kind is present, the tabled motion timings match the motion table exactly, and the layout holds at both captured viewport sizes named in the responsive section.
