---
title: Tumblehill Assembly
sourceUrl: https://www.pixelpushers.fyi/
siteType: Business & Services
author: agot
tags: meetup, community, dark, lime, events
---

# Tumblehill Assembly

## Role

You are a senior front-end engineer building a single-page marketing and community site for Tumblehill Assembly, a fictional monthly evening meetup where designers, developers, illustrators, motion artists, and independent makers gather in person. You write semantic, accessible markup, modern CSS with custom properties, and a small amount of vanilla JavaScript for scroll reveals and hover states. You do not reach for a heavy framework: this page is a poster, a calendar, and an invitation, and it should load fast, read clearly at arm's length, and feel like a printed flyer pinned to a dark studio wall. Every photograph is a labelled placeholder box with a caption describing the intended image, never a hot-linked picture and never a picture of a real person.

## Goal

Build one long scrolling page that persuades a local creative professional to reserve a free seat at the next Tumblehill Assembly evening. The page must, in order, announce the meetup with a huge condensed headline, explain who it is for, show a repeating ribbon of reasons to attend, list five dated upcoming sessions with speakers and venues, surface two recorded past talks, introduce the two hosts, credit four sponsors in a bordered logo grid, and close with a second oversized invitation and a compact footer. The visual signature is near-black green-tinted darkness, acid lime type, hairline olive borders forming a strict grid of cells, and enormous uppercase grotesque headlines set at a tight 0.76 line height. Nothing on the page sells anything; every call to action is a reservation, a recording, or a community link.

## Rules

- One page only. No routing, no accounts, no checkout, no search, no form fields beyond outbound reservation links.
- Fictional everything: the brand, the town, the speakers, the venues, the sponsors, the dates, and every line of copy are invented for this build.
- Media are labelled placeholder boxes with a visible caption and an aspect ratio, including hero, event, portrait, and sponsor artwork. No external image, video, or canvas element is required.
- Colour is used sparingly and exactly: lime on near-black is the default pairing, olive is only for borders and hover washes, and light grey appears only inside a small number of inverted cells.
- Headlines are uppercase, weight 900, line height 0.76, letter spacing 0. Body copy is a neutral grotesque at weight 500 with letter spacing -0.02em.
- Every interactive element is reachable by keyboard, shows a visible focus ring in lime, and keeps a minimum 44px touch height.
- Motion is restrained: button washes, sponsor cell fades, link opacity, and a gentle scroll reveal. Nothing loops, nothing parallaxes aggressively, and reduced-motion users see the finished page immediately.
- Contact details, if shown, use a reserved example domain placed mid-sentence, for instance write to hello@tumblehillassembly.example for access requests, and never end a sentence with that address.

## Replica Specification

The reference layout is a single column of full-bleed sections, each section carrying its own background, text, accent, and border custom properties so that inverted sections flip the whole palette by redefining four variables. A sticky top bar sits above a hero that pairs a giant headline block with a tall photographic placeholder. Below that, an introduction section states the proposition in two columns, a ribbon section repeats six short benefit phrases, and a long events section stacks five alternating rows, each row split between a date-and-speaker cell and an image cell. Recorded talks, hosts, and sponsors follow the same bordered-cell grid. The closing invitation returns to hero scale, and a one-line footer ends the page. Desktop height is roughly 9,800px at a 1,920px by 1,000px viewport; mobile height is roughly 11,600px at 390px wide with no horizontal overflow.

## §1 Palette and type

Palette, exact values, always written with a leading hash:

- Ink black-green, the default section background: #1a1c1b.
- Acid lime, the default text colour, headline colour, and primary accent: #d9fb06.
- Olive, the default border colour and the hover wash base: #3f4816.
- Dark warm grey, used for the sticky bar hairline and quiet dividers: #302f2c.
- Light warm grey, used for inverted cell backgrounds and muted panels: #dfddd6.
- Mid grey, used for secondary captions on dark: #888680.
- Soft yellow, a rare secondary highlight for one badge or date: #f8d47a.
- Signal blue, reserved for a single external-link affordance if needed: #0073e6.
- Pure white #ffffff appears only inside placeholder captions on dark and inside inverted cells where lime would fail contrast.

Type system:

- Display face: a condensed grotesque in the spirit of a grotesk black weight, weight 900, uppercase, line height 0.76, letter spacing 0. Fall back to Arial and then sans-serif.
- Text face: a neutral grotesque similar to Inter, Arial, sans-serif. Body size 20px (1.25rem), weight 500, line height 1.3, letter spacing -0.02em (rendered as -0.4px at body size).
- H1 and the largest H2: 128px (8rem) at desktop, rendered 128px wide-set with a 97.28px line height, colour #d9fb06. Fluid clamp between 6rem and 8rem is acceptable if the desktop endpoint stays 128px.
- H2 standard: 60.8px (3.8rem). H3: 36.8px (2.3rem). H4: 24px (1.5rem). H5: 19.2px (1.2rem). H6: 16px (1rem). All display levels share weight 900, uppercase, line height 0.76.
- Paragraph large 20px, paragraph small 16px, eyebrow 12.8px (0.8rem) uppercase with wider tracking for labels such as dates and roles.
- Buttons: 16px, weight 600, line height 1.1, letter spacing -0.04em, padding 1em vertical and 1.5em horizontal, fully pill radius 10rem.

Layout tokens: container maximum width 87.5rem (1,400px), main gap driven by a responsive padding token, medium grid gap 20px, small grid gap 8px, card radius 0.5rem, and hairline borders of 1px in #3f4816 dividing every grid cell. Sections redefine four variables, background, text, accent, and border, so an inverted section is a variable swap rather than a restyle.

## §2 Sticky top bar

A slim sticky bar, position sticky at top 0, z-index 999, background #1a1c1b, text #d9fb06, padding 10px top and bottom, and a 1px bottom border in #302f2c. Left: the wordmark Tumblehill Assembly in display type at roughly 24px, uppercase, with a small lime square bullet before it. Right: three text links, Sessions, Recordings, and Hosts, plus one pill button labelled Reserve a seat. The bar never grows, never hides on scroll, and never gains a shadow; its only separation from content is the hairline. On narrow screens the text links collapse away and only the wordmark and the reservation pill remain, keeping the bar one line tall. The bar height stays near 56px so the hero headline begins almost immediately below it.

## §3 Hero

The hero section is about 700px tall at desktop and uses a two-column grid inside the 1,400px container: a headline column and a tall image column, gap 20px, section padding from the main gap token. The headline column carries an eyebrow line reading A monthly evening for people who make things, then the H1 set across three stacked lines: The Valley's, Loudest Little, Creative Meetup. Each line is 128px, weight 900, uppercase, line height 0.76, colour #d9fb06, and the block measures roughly 480px wide and 292px tall for three lines. Under it, a lead paragraph at 20px in light grey #dfddd6 reads: Tumblehill Assembly gathers the designers, developers, and makers of the valley in one room, once a month, with food on the table and no pitch decks allowed. Then a lime pill button labelled Reserve your free seat, background #d9fb06, text #1a1c1b, pill radius, padding 1em by 1.5em. The image column is a labelled placeholder box, caption: Placeholder, wide photograph of attendees talking around a long table under warm light, filling the column height with cover behaviour and a 0.5rem radius. A thin olive border frames the whole hero grid, and the cells share borders so the section reads as one ruled poster rather than floating cards.

## §4 Introduction

The introduction section is about 372px tall at desktop and inverts nothing: background stays #1a1c1b, text stays #d9fb06. It opens with an H2 at 128px for the first line treatment or 60.8px if space is tight, reading: Every kind of maker, one long table. Below, two columns of body copy at 20px, weight 500, line height 1.3, colour #dfddd6, each column no wider than about 560px. Column one: Tumblehill Assembly exists to grow a generous creative community in the valley. Designers, developers, illustrators, photographers, and the simply curious share work, trade hard-won lessons, and leave with more collaborators than they arrived with. Column two: Whether you have shipped products for a decade or you are sketching your first portfolio, an evening here is a shortcut to inspiration, honest feedback, and the kind of conversation that restarts a stalled project. A hairline olive rule separates this section from the ribbon below. No buttons live here; the section is pure proposition.

## §5 Benefit ribbon

A full-bleed ribbon section, roughly 335px tall including its image strip, built from six short phrases repeated twice so the row can drift or simply wrap as a static band: Get connected. Enjoy free food. Make friends. Build community. Sip something cold. Talk shop. Each phrase is set in display type, uppercase, weight 900, alternating solid lime #d9fb06 with outlined lime text using a 1px text stroke and transparent fill, separated by a small lime asterisk or square glyph. The phrases sit on one or two lines inside a bordered band with olive hairlines top and bottom, and a wide photographic placeholder strip sits beneath or behind the band, caption: Placeholder, panoramic photograph of the room mid-conversation. The ribbon is decorative repetition, so assistive technology should read the six phrases once and ignore the duplicate set. If motion is enabled, the band may translate slowly; if not, it is a static ruled strip and loses nothing.

## §6 Upcoming sessions

The longest section, about 5,235px at desktop, lists five upcoming sessions as alternating bordered rows. Each row is a flex wrap with stretch alignment, background driven by the border variable for the ruled effect, and two cells: an information cell and an image placeholder cell, swapping sides on alternate rows. The information cell contains a huge date in display type, for example 03.12, at H3 scale 36.8px or larger, the speaker names in lime, the talk title in light grey at 20px to 24px, the venue name in mid grey #888680, the start time, and a pill button labelled Reserve. The five fictional sessions are:

- 03.12, Mara Ellison and Theo Brandt, Staying Curious Without Burning Out, at the Old Print Hall, doors 5:30 in the evening.
- 04.09, Lightning Talks, eight five-minute talks from first-time speakers, at the Tumblehill Library Atrium, doors 6:00 in the evening.
- 05.14, Show Your Stack, a tools-and-workflows show and tell, at the Northlight Cowork Loft, doors 6:00 in the evening.
- 06.11, Priya Nair of Tabletop Tales, Going Analogue, lessons from designing board games, doors 5:30 in the evening.
- 06.11, Free Coworking Day, an all-day open desk session at the Northlight Cowork Loft, 9:00 in the morning to 5:00 in the afternoon.

Each image cell is a labelled placeholder, captions describing a speaker portrait or room photograph, cover-fit, minimum height matching the information cell, with the shared olive border. Rows touch each other with no gap, forming one continuous ruled ledger. Hovering a row may wash the information cell with a translucent olive tint; the reservation pill follows the standard button hover described in the motion table.

## §7 Recorded talks

A section of about 672px headed by an H2 reading Past talks, with a supporting line: Catch two favourite sessions from earlier seasons, recorded in full. A text link labelled Watch the archive sits beside the heading. Two large cards follow in a two-column grid, each card bordered in olive, radius 0.5rem, overflow hidden, containing a 16:9 placeholder box captioned Placeholder, video still of the speaker on stage, then the speaker name in lowercase display type, the talk title across two lines, and a Watch pill. The fictional talks are: June Okafor, Brand, build, and experience, on overselling yourself into bigger projects; and Ellis Hart, Freelancing, clients, and starting over in a brand new industry. No embedded player is required; the Watch pill is an outbound link styled as a button, and the placeholder must be labelled as a recording still so nobody expects inline playback.

## §8 Hosts and about

A section of about 704px headed About the Assembly. Two paragraphs explain the purpose: a thriving room where the valley's creative community can flourish, evenings designed to spark conversation, build connection, and inspire work across every discipline, a hub for collaboration whether you design interfaces, write code, shoot photographs, or market the result. Below, two host cells in a bordered grid, each with a portrait placeholder captioned Placeholder, portrait of the host against a dark wall, the host name in display type, a role eyebrow, and two text links labelled Professional profile and Social profile. The fictional hosts are Rowan Ashby, Founder, and Selin Marek, Host. Portrait placeholders are square or 4:5, cover-fit, and never show a real face. The grid cells share olive borders and equal heights.

## §9 Sponsors

A section headed Our Sponsors with a four-cell bordered grid, two columns by two rows at desktop collapsing to one column on small screens. Each cell is a sponsor logo placeholder, minimum height 22rem (352px), flex centred, containing a fictional wordmark set in display type: Print Hall Press, Northlight Loft, Tumblehill Library, and Tabletop Tales. Cells transition background colour over 150ms with the easing cubic-bezier(0.455, 0.03, 0.515, 0.955) on hover, washing from #1a1c1b toward a translucent olive or toward #dfddd6 with dark text, so the grid feels tactile without moving. Wordmarks are text, never image files, and each cell is a single outbound link with an accessible name naming the sponsor.

## §10 Closing invitation and footer

The closing section returns to hero scale, about 700px tall, with a second H1-level headline reading Make New Connections, stacked across lines at 128px, weight 900, uppercase, line height 0.76, colour #d9fb06, a supporting line reading Do not miss the next Tumblehill Assembly evening, and a lime pill button labelled Reserve now. A photographic placeholder or a solid olive-tinted panel fills the companion column. The footer is a single compact band about 66px tall: left, a copyright line reading Copyright 2026 Tumblehill Assembly; centre or right, text links labelled Contact us, Join the chat community, Professional profile, Social profile, and Photo feed. Footer links rest at opacity 0.8 and rise to full opacity on hover. Nothing else lives in the footer: no newsletter form, no address block, no legal wall.

## §8A Motion Table

Motion is deliberately quiet. Sources are labelled by trust order: CDP rendered values first, then CSS measured values, then JavaScript literals. The rendered capture recorded 18 genuine animation events, all of them button hover transitions; no looping animation, no video, and no canvas were present. Seven elements carry an inline opacity 0 start state in the markup, which indicates a scripted scroll reveal that resolves to full opacity; its exact timing was not exposed as a CSS or WAAPI event, so the reveal row below is specified from the observed start state and must be implemented with the stated values rather than invented easing curves.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Pointer hover on any pill button | Button background colour, border colour on all four sides, and box shadow | Background #d9fb06 to translucent lime wash with inset olive shadow, border to #d9fb06, backdrop blur 8px | 300ms, delay 0ms, no stagger | cubic-bezier(0.165, 0.84, 0.44, 1) | None, hover only | Plain CSS transition; no library needed, free alternative is the same CSS | Instant state change, no transition | CDP rendered, 18 events across three hovered buttons, six properties each |
| 2 | Pointer hover on sponsor cell | Sponsor cell background colour | #1a1c1b to olive wash or light grey | 150ms, delay 0ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) | None | Plain CSS transition | Instant change | CSS measured |
| 3 | Pointer hover on footer and text links | Link opacity and colour | Opacity 0.8 to 1, colour shifts within lime family | 150ms for colour and opacity together, delay 0ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) | None | Plain CSS transition | Instant change | CSS measured |
| 4 | Pointer hover on navigation links | Link colour | Lime at rest to lighter lime or white | 300ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None, bar is sticky | Plain CSS transition | Instant change | CSS measured |
| 5 | Pointer hover on event row | Row filter, background colour, box shadow | Flat to slightly lifted wash with soft shadow | 300ms each property, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | Plain CSS transition | No wash change beyond a border emphasis | CSS measured |
| 6 | Scroll into view | Section blocks that start at inline opacity 0: opacity and vertical offset | Opacity 0 and 24px below resting position to opacity 1 at rest | 600ms, delay 0ms, stagger 80ms between sibling cells | cubic-bezier(0.165, 0.84, 0.44, 1) | Trigger once when 15 percent visible, never re-hide | IntersectionObserver plus CSS transition; free alternative to any scroll library | Elements render at opacity 1 immediately, no offset | Start state observed in markup; timing specified here because no rendered event was exposed |
| 7 | Page load | Whole page fade | Opacity 0 to 1 | 400ms, delay 0ms, forwards | ease-out | None | CSS keyframe fade; free alternative is no fade at all | No fade, content visible at once | CSS measured keyframe, name fadein |
| 8 | Any state change on generic controls | Background colour and colour on small controls | Resting to hover values | 100ms, delay 0ms | Default ease, not further specified | None | Plain CSS transition | Instant change | CSS measured |
| 9 | Dropdown or disclosure open, if added | Panel opacity and margin | Opacity 0 to 1 with margin settling | 300ms both properties, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | Plain CSS transition | Panel appears instantly | CSS measured |
| 10 | Focus visible | Focus ring outline | No ring to 2px lime ring offset 3px | 0ms, immediate | None | None | Plain CSS | Same, focus is never animated away | Specified for accessibility |

Declared versus rendered easing agree exactly on the button row: the stylesheet declares cubic-bezier(0.165, 0.84, 0.44, 1) at 300ms and the rendered events report cubic-bezier(0.165, 0.84, 0.44, 1) at 300ms with zero delay. A spinner keyframe exists in the shared stylesheet at 800ms linear infinite, but no spinner element exists on this page, so it is not implemented. There is no marquee keyframe; the benefit ribbon is static unless you add the optional slow drift, in which case use a 30,000ms linear infinite translation of one phrase set width and pause it under reduced motion.

## Responsive

Breakpoints follow three steps: 991px, 767px, and 479px maximum width. Display sizes step down through the token scale: H1 from 8rem to 4.8rem to 3.6rem to 2.8rem across the breakpoints, H2 from 3.8rem to 3.2rem to 2.5rem to 2rem, H3 from 2.3rem to 2rem to 1.5rem, while body stays 1.25rem throughout and paragraph large eases from 1.25rem to 1.1rem. At 390px wide the rendered H1 is 96px, the page is about 11,587px tall, and there is no horizontal overflow, scroll width equals inner width at 390px. Grid behaviour: two-column hero, introduction, talks, hosts, and sponsors collapse to a single column at or below 767px; event rows stack information above image at or below 991px and the alternation is dropped so every row reads date first; sponsor cells keep their 22rem minimum height only on desktop and shrink to about 12rem on phones. The sticky bar keeps wordmark plus reservation pill and hides text links below 767px. Buttons remain pill shaped, full width only inside event rows on the smallest screens, and never smaller than 44px tall. Placeholder boxes keep their aspect ratios at every width so layout never shifts when captions wrap.

## What does not exist

No video element, no canvas, no audio, no embedded player, no map, no newsletter form, no ticket checkout, no pricing table, no account system, no search, no blog index, no speaker application form, no comment thread, no cookie banner, no pop-up modal, no countdown timer, no testimonial carousel, no statistics counter, and no looping background animation. The recorded talks are outbound links with still placeholders, not inline playback. The sponsor grid is four text wordmarks, not a logo carousel. If a feature is not described in the sections above, do not add it.

## Build

Build a single static page with semantic landmarks: header for the sticky bar, main wrapping the sections in order, footer for the closing band. Define the palette and type tokens as CSS custom properties on the root, then let each section redefine background, text, accent, and border variables. Use CSS grid for hero, introduction, talks, hosts, and sponsors, and flex wrap with stretch for event rows so image and information cells share height. Placeholder boxes are figure elements with a dashed or solid olive border, a centred caption, and a fixed aspect ratio; give each an accessible name describing the intended photograph. Buttons are anchor elements with the pill style; the hover wash uses a translucent lime background, an inset olive shadow, and an 8px backdrop blur, transitioning background colour, border colour, and box shadow over 300ms with cubic-bezier(0.165, 0.84, 0.44, 1). Implement the scroll reveal with one IntersectionObserver that adds a visible class once per block, transitioning opacity and transform over 600ms with an 80ms sibling stagger, and remove the inline opacity 0 start state entirely when reduced motion is preferred or when scripting is unavailable, so content is never trapped invisible. Keep total scripting under a few kilobytes; no framework, no animation library, and no icon font is required, using text glyphs such as an asterisk for ribbon separators. Set the page background to #1a1c1b on the body so overscroll never flashes white, and set selection colour to lime on ink.

## Verify

Check the finished page against this list. One: headline renders at 128px, weight 900, uppercase, line height 0.76, colour #d9fb06 at a 1,920px viewport, and at 96px with no horizontal overflow at 390px. Two: body text is 20px, weight 500, line height 1.3, letter spacing -0.02em. Three: hovering any pill button transitions background, border, and shadow over exactly 300ms with cubic-bezier(0.165, 0.84, 0.44, 1) and zero delay. Four: sponsor cells wash over 150ms with cubic-bezier(0.455, 0.03, 0.515, 0.955). Five: five session rows alternate sides on desktop and stack date-first on mobile, each with date, speakers, title, venue, time, reservation pill, and a captioned placeholder. Six: the ribbon shows six benefit phrases, duplicated set hidden from assistive technology. Seven: with reduced motion emulated, every block is visible immediately, no fade runs, and hover states still change. Eight: with scripting disabled, all copy and placeholders are present and readable. Nine: keyboard tab order follows visual order with a visible lime focus ring on every link and button. Ten: no external image, video, canvas, or font request is required for the page to look complete, and every placeholder caption names the photograph it stands in for.
