---
title: Shoreform Collective
sourceUrl: https://ondocollective.jp/
siteType: Agency & Studio
author: tole
tags: branding, collective, editorial, webgl, portfolio
---

# Shoreform Collective

## Role

You are a senior front-end designer-developer building a quiet, editorial one-page site for a fictional brand-design collective. Treat the page as a printed essay that happens to move: generous empty space, hairline rules, small numbered labels, large serif statements, and slow mask reveals rather than bouncy marketing animation. Every name, person, project, place, date, and sentence in this specification is invented for the build; use them as written and do not substitute real organisations, real clients, or real contact details.

## Goal

Build a single long scrolling homepage for Shoreform Collective, a fictional studio that helps founders turn half-formed beliefs into a brand: first the underlying axis of decisions, then words, then identity, then the places where people meet the brand. A visitor should leave understanding four things in order: the studio listens for context before form, it works in a strict sequence, it has made a small number of considered projects, and it is a loose collective of independent specialists rather than a large agency. The only conversion is a contact form near the end, preceded by an invitation to write before the idea has a name. Navigation also offers three sibling pages — Home, Projects, and Visuals — plus Contact, but this specification covers the homepage in full and only names those destinations.

## Rules

- One homepage, fully responsive, with a fixed header, a full-screen menu on small screens, a fixed section-index toggle in the bottom corner, and a footer that repeats the studio identity and page links.
- Use labelled placeholder boxes for every photograph, film, portrait, and project image. Each placeholder states what belongs there, its aspect ratio, and its crop behaviour. Do not hotlink imagery and do not invent image URLs.
- Contact details use reserved example addresses only, for example hello@shoreform.example, and internal links may point to in-page anchors. No other external addresses appear anywhere.
- Never add a cookie banner, consent bar, pop-up, chat widget, newsletter modal, pricing table, testimonial carousel, logo wall, statistics band, or social-proof strip. None of those exist on this page.
- Motion is slow and deliberate. Nothing loops for decoration except a small breathing dot in the section rail and two muted ambient films. Honour reduced-motion preferences by showing final states immediately.
- Keep the palette to the measured colours in section 1. Do not introduce gradients as decoration; the only gradients allowed are photographic placeholders, a soft fog effect over project imagery, and the diagonal mask used to reveal headings and images.
- Type does the visual work. Do not add icons beyond a simple arrow, a plus-like menu mark made of two hairlines, and small geometric line diagrams drawn with inline SVG strokes.
- The contact form is front-end only in this build: validate in the browser, show inline errors, and show a thank-you state without sending anything anywhere.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as listed:

- Warm blush paper #f3e5de — the page ground, menu ground, contact ground, and footer ground. It is not white; the whole page feels like uncoated stock held in late light.
- Deep pine green #003c26 — primary text on the paper ground, the large dark section, buttons, form lines, and diagram strokes.
- Darker pine #002c1c — the deepest ground, used sparingly behind the hero film area and at the foot of dark imagery so green sections have a floor.
- Pale sage #c9d2c8 — quiet fills inside line diagrams, soft panels behind project placeholders, and inactive diagram geometry.
- Taupe hairline #d5cac4 — one-pixel rules, form underlines at rest, footer top rule, and dividers between list rows.
- Rust #a3402c — form error text and the error underline only. It never appears as decoration.
- Paper white #fff — text and strokes on green, and the header once it passes over dark sections.

Type has three voices, described by character only. First, a refined high-contrast serif with delicate horizontal strokes for large English statements and project titles; set it light, with tight leading around 1.1 to 1.25 and almost no letter-spacing. Second, a calm humanist sans for body copy and navigation, regular weight, line-height about 1.85, letter-spacing about 0.03em, mostly 12 to 16 units at design width. Third, a geometric rounded sans in medium weight for small English labels, numbers, tags, and buttons, often uppercase or title case with wider tracking. A fourth, custom-feeling display serif may be used only for the wordmark. Body copy never exceeds about 16 units; the drama comes from scale contrast, with section titles at 40 to 68 units, the hero statement larger still, and small labels at 10 to 14 units. Numbers such as 01, 02, and 03 are set in the geometric sans at 12 to 14 units. Corner radius is essentially zero: cards, images, inputs, and buttons are square, except pill-shaped tag outlines and circular dots, which use a full-round radius.

Layout uses a twelve-column grid on wide screens with 24-unit side padding and 20-unit gutters, collapsing to four columns with 20-unit padding and 8-unit gutters on small screens. The design scales fluidly: one design unit is roughly one pixel at a 1400-pixel-wide viewport and at a 375-pixel phone, so spacing values in this specification can be read as pixels at those widths and scaled proportionally between.

## Header and full-screen menu

The header is fixed, transparent, and full width, with the wordmark at the left and a horizontal navigation at the right on wide screens: Home, Projects, Visuals, Contact. Each link is a text-roll link — the label sits inside a clipped one-line window with an identical copy stacked beneath it, and on hover the pair translates upward so the copy rolls into place. The current page link carries a small dot or underline marker. Header colour adapts to the section beneath it: pine green over paper sections, paper white over green and photographic sections, cross-fading rather than snapping. On small screens the navigation is replaced by a menu button of two hairlines; tapping it morphs the lines toward a close mark while a full-screen blush-paper menu fades in. The menu lists the four pages in large serif type, then a compact identity block: studio name, city line reading "Port Sable, Aurelia", founder line, role line, two social links labelled Journal and Photographs, and the email address with a Copy button that changes to Copied after use. The menu scrolls internally if it overflows and locks page scroll while open.

## Hero — a statement over moving fog

The hero occupies a tall scroll region, roughly twice the viewport height on wide screens, with a sticky full-viewport stage pinned inside it. The stage holds an ambient WebGL-style canvas: slow drifting fog and fine thread-like strokes that gather from scattered points into lines, suggesting context being woven. Build this as a lightweight canvas animation of drifting points connected by hairlines, or as a labelled placeholder panel reading "Ambient fog-and-thread canvas, full viewport, muted pine and sage on blush paper" if canvas work is out of scope; either way it sits behind the text and never captures clicks. Over it, aligned low-left within the grid, sits the single top-level heading: "We gather the quiet parts." Beneath it, two short lines of body copy: "Before a brand has words, it has traces — habits, hesitations, a temperature in the room." and "We collect those traces slowly, and let the form arrive. From a point, to a line. From one person, to a relationship." A small scroll cue and the studio name appear at the edges. As the visitor scrolls through the tall region, the fog thins, the heading mask-reveals and then gently recedes, and the next section slides over the pinned stage. On phones the stage is one viewport tall, the heading wraps to three lines, and the copy sits above the bottom safe area.

## Philosophy — before it becomes words

A paper-ground section with very large vertical padding, about 160 units above and 300 below on wide screens. A small label reads Philosophy, followed by a serif statement, "Before it becomes words", and a short vertical-feeling essay in the humanist sans, set in a narrow column offset to the right of the grid: "The history of a business, its weather, the things nobody has said out loud. We pick up those fragments and reweave them into one context. Point to line. Person to relationship. Until a landscape appears that was there all along." Beside the essay, an inline SVG line diagram draws itself on entry: a centre dot, concentric rings, crossing guide lines, and small satellite dots connected by hairlines, in pine and sage strokes. The diagram is abstract geometry, not an illustration of an object.

## Introduction — about the collective

Label: Introduction. Serif title: "About Shoreform Collective", split across two lines with the second line indented. A lead sentence in larger sans: "A creative collective that raises a brand's worldview out of its context." Two paragraphs follow in a measured column: "What a founder believes, the road taken so far, the people who have gathered along the way — those layers are what make a brand recognisably itself." and "We read that context carefully, cross it with other points of view, and carry it into words, visuals, and experiences, so that even the invisible value shows in the worldview." A wide photographic placeholder spans most of the grid below or beside the text, labelled "Studio table with paper samples, thread, and printed proofs — wide crop, slow parallax, fog at the edges", with a soft fog canvas or gradient haze softening its lower edge. The image reveals with a diagonal mask sweep and an inset that relaxes from 16 units to zero.

## Process — before form, the axis

This is the page's centrepiece: a pinned, scroll-driven sequence about 290 percent of viewport height tall on wide screens, with a sticky stage. Label: Process. Serif statement: "Before form, the axis. Every choice begins there." Supporting copy: "Branding is the work of building an axis for decisions. A brand does not begin once the answers are found; the period when nothing is visible yet is exactly when the axis is worth searching for. Talk to us from that stage." Five capability words appear as a quiet list — Brand Strategy, Concept Making, Visual Identity, Art Direction, Brand Experience — and a second statement, "The order matters", with the line "Notice the signs, draw the outline, connect it to experience." An index of three numbered steps sits at one side: 01 Brand Foundation, 02 Identity Design, 03 Experience. As the visitor scrolls, the pinned stage advances through the three steps: the active index item fills in, a dot travels along a hairline, and the step panel cross-fades and mask-reveals. Each step has a title, two lines of copy, and three tag pills. Step one, Brand Foundation: "We listen for what has not yet become words and find the core of the brand, turning what matters into an axis for every later judgement." Tags: Purpose, Concept, Tagline. Step two, Identity Design: "The direction drawn from words becomes a logo, a key visual, and packaging — the particular bearing that only this brand could have." Tags: Logo, Key Visual, Package. Step three, Experience: "Through websites, printed matter, and the tools of a physical place, we design the points of contact so one worldview carries through, from design to implementation." Tags: Print, Web, Tools. On small screens the pin is released or shortened, steps stack vertically, and the index becomes a horizontal row of numbers above each panel.

## How we work — the green room

A full-bleed deep pine section with paper-white text and very large padding, about 400 units above and 200 below on wide screens, containing a muted looping ambient film placeholder labelled "Hands sorting printed proofs on a green table — muted loop, no controls, decorative". The three process steps repeat here in expanded form as large numbered rows separated by hairlines, each row pairing the number and serif title with copy and tag pills in outlined white. This repetition is intentional: the pinned sequence introduces the order, and this room lets the visitor read it at rest. Rows reveal with mask sweeps and staggered fades; tag pills are outlined, never filled. A small geometric diagram of rings and dots in white and sage strokes anchors one corner.

## What we shape

Label: What we shape. A serif statement about becoming what a thing already is, followed by a short essay: "Rather than inventing something new, we ask questions until what was there from the beginning comes into view. In conversation we find the small sprout, and shine a light on the character that exists nowhere else. Taking time together, growing the strength to root, so it can reach someone not yet met." A tall photographic placeholder with parallax and fogged edges stands opposite the text, labelled "Window light across paper and linen — tall crop". The section has generous top padding, around 390 units on wide screens, so it feels like a clearing after the green room.

## Projects — selected landscapes

Label: Projects. Serif title: "Selected Landscapes", with the line "Landscapes we have given form to so far." Four project cards in an asymmetric grid, alternating widths and vertical offsets so the row feels hung rather than tabulated. Each card holds an image placeholder with fogged edges and a slow inset reveal, a client line in small geometric sans, a large serif project title, one sentence of description, and a row of outlined tag pills. The four invented projects are: first, client "Marlow & Fern", title "Night Orchard", sentence "A night sky, set on the table — a new worldview for a preserves maker, unfolding from two boxes." Tags: Package Design, Visual Identity, Concept Design. Second, client "Shoreform Collective", title "We gather the quiet parts.", sentence "Our own branding, drawing the shape of how this team works, from person to relationship." Tags: Brand Strategy, Visual Identity, Concept Design, Logo Design, Key Visual Design, Type Design, Editorial Design, Web Design. Third, client "Trivet & Co.", title "TRIVET", sentence "Turning the character of a business that had no words yet into language and bearing that carry." Tags: Brand Strategy, Concept Design, Key Visual Design, Editorial Design, Purpose Design, Concept Study. Fourth, client "Stillwater House", title "STILLWATER", sentence "Brand design for a small hotel, thinking from how a stay should feel, so the true self quietly surfaces." Tags: Visual Identity, Concept Design, Logo Design. Beneath the grid, a text-roll link reads View All, split across two lines with a small arrow. Hovering a card eases its image inset inward and rolls its title; the whole card is one link to an in-page anchor.

## Collective — many threads, one warmth

A tall section, about 110 percent of viewport height with a minimum height, holding a centred statement: label Collective, serif title "Many threads, one warmth", sub-line "Woven for each brand", and copy: "Independent specialists gather while sharing one temperature, building a team shaped to each brand." Below, three member rows separated by hairlines. Each row: a role label, a name in serif, a title line, a short biography, and text-roll social links. Member one: Founder, "Maren Vale", Brand Context Designer, biography "Born in the harbour province of Aurelia. After production companies, an in-house team, and a brand consultancy, she began Shoreform in 2024, and also teaches part-time. She organises the context before design and directs everything from words to experience." Links: Notes, Photographs. Member two: Collective member, "Nia Okafor", Art Director and Graphic Designer, biography "Born in the southern hills. After several design studios she went independent in 2026, working broadly with graphic design at the centre." Link: Photographs. Member three: Collective member, "Tomás Rey", Web Designer and Developer, biography "Born in the northern plains and now based in the port city. After a web studio he went independent in 2026, handling web design and front-end work under his own practice name." Link: Notes. A final row, Other Specialists, reads "External creators are assembled flexibly for each project." Portraits, if shown, are small square placeholders labelled with each name; the layout must also work with no portraits, names carrying the rows.

## Document — selected traces

A dark or paper section with large padding, about 400 units above and 140 below on wide screens, label Document, serif title "Selected Traces", line "A record of thinking." Three article rows, each with a small label Trace 01, Trace 02, Trace 03 and a serif headline: "A worldview is made of the things you did not choose", "What cannot be made alone", and "Going independent by drift, until the work I wanted appeared". Each row is a text-roll link with an arrow; rows are separated by hairlines and reveal in stagger. Beneath, a View More text-roll link. No dates, excerpts, thumbnails, or reading-time labels on these rows.

## News — selected activities

Label: News. Serif title: "Selected Activities". Three dated rows in a simple list, date in geometric sans, text in humanist sans, hairline between rows: "2026.10.13 — The Shoreform Collective website is now open."; "2026.10.13 — Teaching a regional branding workshop in the river town of Callow."; "2026.06.12 — Held a session on brand-building that starts from words, at Café Meridian." No categories, no thumbnails, no archive link.

## Section index rail

A fixed toggle labelled Sections sits in the bottom corner at every width, its label a text-roll link with a small breathing dot beside it. Activating it opens a compact panel listing the page sections — Philosophy, Introduction, Process, What we shape, Projects, Collective, Document, News — as small text-roll links with dot markers; the active section's dot is filled, and a travelling dot moves between items as the visitor scrolls. Items stagger in when the panel opens. The toggle hides while the full-screen menu is open, and its colour adapts to the section beneath it like the header, cross-fading over 400 ms.

## Contact — start with words

A blush-paper section, label Contact, serif title "Start With Words", and copy: "Before it becomes words. Even a feeling without a name, even a discomfort you cannot explain — let us hear it as it is, before it becomes the outline of a brand." A centred form, maximum width about 800 units, with four fields: Name (required), Company (required, with helper text "If you are an individual, please enter your trade name or your own name"), Mail (required), and Message (required, multi-line). Labels sit above hairline-underlined inputs with no boxes; on focus, a pine line grows across the underline from the left. Validation messages appear under fields in rust: a required-field message and an email-format message. Below the fields, a privacy line with an underlined Privacy Policy link and the sentence "Please press send after agreeing to the privacy policy." A large pill-shaped Submit button with text-roll label and arrow follows; submitting with errors shakes nothing, simply marks the fields and moves focus to the first error, while a valid submit replaces the form with a quiet thank-you line. Under the form, a secondary invitation: "For those who want to know Shoreform Collective in more detail", with a Service Guide text-roll link. The email address hello@shoreform.example with a Copy button also appears in this area or the footer.

## Footer

Blush-paper ground with a taupe hairline across the top inset by the grid padding. Left: the wordmark, "Port Sable, Aurelia", "Founded by Maren Vale", "Brand Context Designer", and a copyright line "© 2026 Shoreform Collective". Middle: a Pages column — Home, Projects, Visuals, Privacy Policy — as text-roll links. Right: a Connect column — Journal, Photographs, and hello@shoreform.example with Copy and Copied states. A muted ambient film placeholder strip may run behind or above the footer, labelled "Slow fog over water — muted loop, decorative, no controls". The footer repeats on small screens as a single stacked column with the copyright last.

## §8A Motion Table

Timings below are reconciled from rendered animation capture first, then measured stylesheet values, then script literals. Anything not observed is marked not recorded rather than estimated.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load | Hero heading and copy | Diagonal mask sweep reveal | 3200 ms | cubic-bezier(.33, 1, .68, 1) |
| Scroll into view | Section titles and lead lines | Diagonal mask sweep reveal | 3200 ms | cubic-bezier(.33, 1, .68, 1) |
| Scroll into view, small screens | Mask-revealed titles | Diagonal mask sweep, shorter | 2400 ms | cubic-bezier(.33, 1, .68, 1) |
| Scroll into view | Photographic placeholders | Inset relaxes from 16 units to 0 with clip | 900 ms | cubic-bezier(.22, 1, .36, 1) |
| Hover | Text-roll links | Label rolls up to its duplicate | 800 ms | cubic-bezier(.25, 1, .5, 1) |
| Hover | Links, buttons, header colour | Opacity and colour fade | 400 ms | ease |
| Tap menu button | Menu hairlines | Lines move and rotate toward close mark | 400 ms | cubic-bezier(.22, 1, .36, 1) |
| Open or close menu | Full-screen menu | Opacity and visibility fade | 500 ms | cubic-bezier(.22, 1, .36, 1) |
| Focus | Form underline | Pine line grows across from left | 600 ms | cubic-bezier(.22, 1, .36, 1) |
| Scroll into view | Line-diagram centre dot | Scale and fade in | 500 ms | back.out(1.2) |
| Scroll into view | Line-diagram items | Scale and fade, staggered | 500 ms, 80 ms stagger | expo.out |
| Scroll into view | Line-diagram guide lines | Stroke draw | 700 ms, 30 ms stagger | power3.out |
| Scroll into view | Line-diagram satellite dots | Scale and fade, staggered | 350 ms, 20 ms stagger | back.out(1.2) |
| Scroll into view | Symbol diagram strokes | Stroke draw sequence | 1300 ms | linear |
| Scroll into view | Symbol diagram dot | Travel and settle | 1400 ms | power3.out |
| Scroll into view | Symbol diagram long line | Stroke draw | 2800 ms | power2.out |
| Scroll through hero | Fog canvas and heading | Fog thins, heading recedes, scrubbed | not recorded | linear scrub |
| Scroll through process | Pinned step panels and index | Cross-fade, mask reveal, dot travel, scrubbed | not recorded | linear scrub |
| Scroll | Parallax imagery | Vertical drift with slight scale, scrubbed | not recorded | linear scrub |
| Always | Section rail active dot | Gentle breathing scale, infinite | 2200 ms | ease-in-out |
| Scroll | Section rail travelling dot | Moves between items | 600 ms | ease |
| First appearance | Section rail items | Fade and rise, 50 ms stagger | 400 ms | ease |
| Load | Low-resolution image placeholder | Opacity fade to final image | 600 ms | ease |
| Header section change | Fixed header | Colour cross-fade | 400 ms | ease |
| Header show or hide | Fixed header | Opacity and visibility fade | 600 ms | ease |
| Copy button | Copy label | Swaps to Copied, then returns | not recorded | not recorded |
| Page transition | Between sibling pages | Fade out and in | 300 ms out, 500 ms in | power2.in, power2.out |

Smooth scrolling with a gentle inertia is part of the feel on pointer devices; keep it subtle, disable it for reduced-motion and touch, and never let it trap the pinned sections. Scroll-triggered reveals fire once, when the element is about 88 percent down the viewport, and do not replay on scroll back.

## Responsive

Two layout regimes, switching at 768 pixels: at and above it, the twelve-column grid, horizontal header navigation, section rail, pinned hero, and pinned process sequence; below it, the four-column grid, menu button and full-screen menu, no rail, stacked steps, and single-column member, article, and news rows. Extra compaction applies on short screens: at viewport heights of 740 pixels and below, hero type and spacing shrink; on small phones around 400 by 674 and 420 by 720, titles clamp down further so the hero statement and menu always fit. Project cards stack full width on phones with their asymmetric offsets removed. The contact form is one column at every width. Tablet widths between phone and desktop use the wide layout with fluid scaling; this in-between behaviour is inferred from the single 768-pixel breakpoint rather than separately designed, so check the process pin and project grid carefully at around 800 to 1000 pixels. Touch targets for menu, copy, and submit controls are at least 44 pixels.

## What does not exist

No cookie or consent banner of any kind. No pricing, packages, or rate card. No testimonials, client logo wall, awards list, or statistics. No blog grid with thumbnails on the homepage; writing appears only as three headline rows. No newsletter signup, no chat widget, no pop-up, no exit intent. No search. No language switcher. No dark-mode toggle; dark sections are part of the page rhythm, not a theme. No video controls, autoplay sound, or hero carousel. No map. No team photographs are required; member rows work as pure type. Nothing on the page asks the visitor to create an account.

## Build

Build as a single static homepage with semantic landmarks: header, nav, main with one section per part above in order, and footer. Use CSS custom properties for the seven colours, the grid padding and gutter, and the motion durations so the values in the table live in one place. Implement text-roll links as a clipped inline block containing two stacked copies of the label, the second hidden from assistive technology. Implement mask reveals with a diagonal linear-gradient mask whose position transitions over the stated duration when an intersection observer adds a visible class. Implement the line diagrams as inline SVG with stroke-dash animation triggered on entry. The hero fog canvas is a small self-contained script drawing drifting points and connecting hairlines in pine and sage at low opacity, paused when off-screen or when reduced motion is preferred; if that is too much, use the labelled placeholder panel instead and keep the layout identical. Pinned hero and process stages use sticky positioning inside tall scroll regions, with scroll progress mapped to opacity, mask position, and the active step. The form validates on submit and on blur, associates errors with fields, and never transmits data. All placeholder boxes carry visible labels and the correct aspect ratios so the page reads as a finished composition before any photography exists.

## Verify

Check the page at a wide desktop width, at 768 pixels, and at a 390-pixel phone width. Confirm the header changes colour over green sections, the menu opens and closes with the hairline morph, every text-roll link rolls on hover and focus, mask reveals fire once at the stated durations, the process pin advances through all three steps and releases cleanly, the Sections toggle opens its panel and tracks the active section, and the form shows rust errors for empty and malformed fields and a thank-you state when valid. Confirm no horizontal scrollbar appears at any width, focus outlines are visible on every interactive element, reduced-motion shows all content immediately with no pinning surprises, and the only email address anywhere uses the reserved example domain. Confirm the palette contains no colour beyond the seven listed, corners are square except pills and dots, and no banner, pop-up, or widget has been added.
