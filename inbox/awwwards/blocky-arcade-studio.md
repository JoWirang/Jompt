---
title: Blocky Arcade Studio
sourceUrl: https://arcade.la/
siteType: Agency & Studio
author: tole
tags: design-studio, pixel-type, dark-minimal, single-screen, monospace
---

# Blocky Arcade Studio

## Role

You are a front-end developer building a one-page site for Blocky Arcade Studio, a fictional one-person startup design studio. The whole page is a single, near-black screen that barely scrolls on desktop: a top bar with a small blocky wordmark on the left and one bordered contact link on the right; a middle band holding a large blocky uppercase headline across two lines and one introduction paragraph beneath it; and a footer holding two quiet columns of small monospace lists on the left and a short availability line on the right. That is the entire page. There is no navigation menu, no hero photograph, no project gallery, no case-study grid, no testimonial, no pricing table, no team section, no blog, no newsletter, no search, no form and no second page. Add nothing beyond this specification, however tempting it is to decorate a page this spare: the restraint is the design. Every name, service, collaborator, date and sentence in this prompt is fictional and written for this build; use only the copy given here.

## Goal

One self-contained page that feels like a terminal crossed with an old game cabinet: a flat near-black ground, white chunky pixel-block lettering for the headline, dim grey monospace for everything secondary, a single mid-grey hairline border around the one call to action, sharp corners everywhere, and generous empty black space doing most of the visual work. The visitor should understand the offer in a few seconds — a solo, full-stack design partner for early-stage founders — and find exactly one obvious next step, the bordered contact link. Motion is almost nonexistent and that is deliberate: the only recorded movement on the whole page is the contact link's border brightening over a measured 200 ms when hovered or focused. Everything else rests in its final, fully readable state from the moment the page loads. Load nothing external, embed no media, and play no audio.

## Rules

- Use only the fictional studio name, founder, services, collaborators and copy written in this prompt. Do not substitute real organisations, real people, real places presented as the studio's home, or real contact details.
- Keep the palette to the four measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, selection colour, focus outlines or placeholder fills. If a tone beyond the four is ever needed, mix one of the measured colours at partial opacity or describe it in words.
- Typography is described by character only, never by a typeface name. Do not load a web font; approximate the three type characters with locally available system stacks and the styling notes in the palette-and-type section.
- Motion must follow the single measured value in the motion table: the contact link's border-colour change at 200 ms with an ease curve. Invent no entrance animation, no scroll reveal, no letter stagger, no marquee, no blinking cursor and no ambient loop; none was recorded. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, the contact link's border changes instantly with no transition, and nothing else on the page moves under any setting.
- All links point to an in-page anchor or to an address ending in .example. The single contact address is hello@blocky-arcade-studio.example, and the wordmark link points at the top of the same page.
- The wordmark is a labelled placeholder panel, never an embedded logo file. It carries a short text label naming what belongs there, for example "Placeholder: blocky pixel wordmark for Blocky Arcade Studio".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- Keep every corner square. The measured stylesheet contains no border-radius at all; rounded pills, soft cards and circular badges would all betray the reference.
- The page must be complete and readable with scripting disabled, because it needs no scripting at all. Do not hide any content behind a script, an intersection observer or a loading state.

# Replica Specification

## §1 Palette and type

Measured colours, and only these four hex values:

- Near-black #0a0a0a: the page ground, edge to edge, behind the top bar, the middle band and the footer. It is not quite pure black; keep the slight lift so the white headline sits on a very dark grey rather than a void.
- White #ffffff: the headline, the wordmark lettering, the column headings, the availability line, and the contact link's border in its hovered and focused state.
- Dim grey #6e6e6e: all secondary text — the introduction paragraph, the two footer lists, the list markers, and the contact link's resting text.
- Mid grey #3a3a3a: the hairline border around the contact link at rest, and any hairline rule if one is needed. It should read as a quiet outline on the near-black ground, visible but never bright.

No accent colour exists on this page. There is no brand hue, no coloured button, no coloured link and no coloured highlight; the entire identity is carried by the contrast between white blocky lettering, dim grey monospace and the near-black field. Resist adding a colour to "lift" the design. The only state change in the whole palette is the contact link's border travelling from the mid grey to white on hover and keyboard focus, described in the motion table.

Typography by character only, never by name, in three distinct voices:

- **Headline voice.** A chunky, blocky, pixel-built display face: letters assembled from squared, stepped strokes as if drawn on a coarse grid, set in uppercase at a large size. Measured size is about 48 px on a standard desktop, stepping down to about 30 px below roughly 1200 px viewport width, up to about 72 px on very wide screens of roughly 2400 px and beyond, and down to about 24 px on narrow screens. Line height is about 1.35 and letter spacing about 0.02 em, so the two lines stack as a dense block of white pixels. Approximate it with the heaviest, squarest locally available display stack, uppercase, with tight spacing; the stepped pixel texture matters more than any specific letterform, and the text must remain real, selectable text, never an image of text.
- **Body voice.** A plain monospace at a small size, measured at about 13 px with a line height of about 1.6 and wide letter spacing of about 0.08 em. This voice carries the introduction paragraph and both footer lists. The wide tracking on small monospace is essential to the terminal feeling; do not tighten it into ordinary body text, and do not enlarge it into comfortable reading size — the smallness against the huge headline is the hierarchy.
- **Label voice.** A small blocky label face, a squared cousin of the headline voice, set in uppercase: about 12 px for the contact link and about 14 px for the two footer column headings, with letter spacing of about 0.06 em in both cases. The contact link's label is written in mixed case in the markup and uppercased by styling; either approach is acceptable as long as it renders uppercase.

Shapes are uniformly sharp. The contact link is a rectangle with a 1 px hairline border and generous internal padding, measured at about 14 px vertical and 26 px horizontal. List markers are typographic, not graphical: an arrow marker before each service, a dash before each past collaborator, and a plus before the final overflow item. There are no icons, no bullets drawn as shapes, no dividers with ornaments and no shadows anywhere.

Spacing is measured and worth following closely, because on a page with this little content the spacing is the layout. The page carries about 32 px of padding on every edge. The three bands — top bar, middle band, footer — are separated by a vertical gap of about 48 px, and the middle band grows to absorb leftover height so the footer rests at the bottom of a full-height screen. The top bar's two items sit at opposite ends with about 24 px of minimum gap between them. The introduction paragraph is capped at about 756 px wide and sits about 24 px below the headline. In the footer, the two columns stand about 96 px apart, each column heading sits about 32 px above its list, list items are spaced about 10 px apart, and the availability line is separated from the columns by about 32 px of minimum gap. The wordmark panel is about 100 px wide with automatic height, small against the headline, so the top bar reads as a quiet frame rather than a competing logo lockup.

## Top bar

A single flex row, items pushed to opposite ends, vertically centred. On the left, the wordmark: a small placeholder panel about 100 px wide, labelled "Placeholder: blocky pixel wordmark for Blocky Arcade Studio", showing the fictional studio name in small white blocky lettering on the near-black ground, wrapped in a link that points at the top of the same page and carries an accessible label naming it as the home link. The panel is a labelled stand-in for a wordmark image; load no image file, and keep the studio name available as real text for assistive technology. On the right, the page's single call to action: a bordered rectangular link reading "Start a Build", rendered in uppercase label type at about 12 px, dim grey text inside a 1 px mid-grey hairline border with about 14 px by 26 px of padding, pointing at the fictional contact address hello@blocky-arcade-studio.example. Nothing else stands in the top bar: no menu items, no social icons, no search field, no language switcher and no secondary button.

The contact link is the only interactive element with recorded motion. On hover, and identically on keyboard focus, its border colour travels from the mid grey to white over a measured 200 ms with an ease curve and no delay; the text colour does not visibly change, the background does not fill, and the link does not move, scale or gain a shadow. When the pointer leaves or focus moves on, the border returns to mid grey over the same 200 ms. Keep the focus state at least as visible as the hover state, since this link is the page's one conversion path and must be findable by keyboard alone. The wordmark link has no recorded hover change; keep its resting appearance under the pointer or change it plainly with no invented duration.

## Middle band: headline and introduction

The middle band is the visual centre of the page and the only place the headline voice appears. It holds exactly two elements: the headline and one introduction paragraph. There is no eyebrow label above the headline, no subheading below it, no button under the paragraph, no image beside the text and no decorative graphic behind it. The band grows vertically to fill the space between the top bar and the footer on a full-height desktop screen, so the headline block floats in a large field of near-black with the footer anchored far below; do not centre the whole page content into a tight cluster and do not add a scroll cue, because on desktop there is essentially nowhere to scroll to.

The headline is a single heading set across two lines with an explicit line break, in white blocky uppercase lettering at the measured sizes described in the palette-and-type section. The first line reads "A block-by-block storytelling studio" and the second line reads "building brands, products, & worlds". The ampersand is part of the line and stays. Keep the break after the first line on wide screens so the two lines form a stepped block of roughly equal weight; on narrow screens the break is removed and the heading wraps naturally, as described in the responsive section. The heading must be one real heading element containing both lines, readable as a single phrase by assistive technology, fully opaque and fully visible from the first paint: no fade-in, no rise, no per-letter reveal and no typing effect was recorded for it, so none may be added.

Beneath the headline, about 24 px below it and capped at about 756 px wide, stands the introduction paragraph in the small dim-grey monospace body voice. It reads, in the studio's fictional voice: "Blocky Arcade Studio is a flexible design partner for early-stage founders who lead with narrative and design. It is the solo practice of fictional founder Rowan Pixel, who takes on only a few teams each year while covering brand, software and hardware design at once — the breadth of a full agency, without the overhead of one." Keep it as one paragraph of running text. Do not break it into bullet points, do not bold the founder's name, do not turn any phrase into a link, and do not add a second paragraph. The contrast between the huge white blocky headline and this small, widely tracked grey paragraph is the page's central typographic event; preserve both sizes honestly rather than compromising either toward the middle.

## Footer: services column

The footer is a flex row with its contents pushed to opposite ends: two list columns grouped on the left, the availability line on the right, aligned so the columns and the availability line share the footer's baseline region at the bottom of the screen. The first column is headed "Full-Stack" in the small white blocky label voice at about 14 px uppercase, with about 32 px of space between the heading and the list below it. Under the heading stands a list of eight fictional capability lines in dim-grey monospace, each item prefixed by an arrow marker, items spaced about 10 px apart, in exactly this order:

- → Naming & Concept
- → Brand Identity Design
- → Visual Design System
- → Interface Design & Engineering
- → Web Design & Engineering
- → Industrial Design
- → 3D Modelling
- → Physical Prototypes

The arrow markers are part of the list's typographic texture: render them as text glyphs in the same dim grey, aligned in a neat column so the capability names start on a common vertical line. The items are plain text, not links; do not make them clickable, do not add hover states, counts, descriptions or icons, and do not split the list into two sub-columns. Eight items, one column, nothing more.

## Footer: past collaborations column

The second column stands about 96 px to the right of the services column and mirrors its construction: a heading in the same white blocky label voice, about 32 px above its list. The heading reads "Past Collaborations". Beneath it stands a list of seven fictional collaborator names in dim-grey monospace, each prefixed by a dash marker, followed by one final overflow item prefixed by a plus marker, in exactly this order:

- – Northloop Labs
- – Harbor Motors Research
- – Remyfield
- – Voltline
- – Skylark Robotics
- – Playground Nine
- – Greenlight Health
- \+ More

Every name here is invented for this build; keep them exactly as written and do not substitute recognisable real companies, however plausible a real name might seem in the slot. The dash markers align in a column just as the arrows do in the services list, and the plus marker on the final "More" item signals that the list continues beyond what is shown; "More" is plain text, not a link or an expander, and clicking it must do nothing because it is not interactive at all. Do not add logos, dates, project titles or descriptions to any collaborator, and do not merge this column with the services column into a single list: the two-column pairing of "what the studio does" beside "who it has done it for" is the footer's whole argument.

## Footer: availability line

On the right side of the footer, opposite the two columns and right-aligned on desktop, stands a single short line in the label voice: "Available 2028". The word is set as an uppercase blocky label and the year follows it as a plain figure; together they form one line of white text, noticeably brighter than the dim-grey lists so the eye lands on it after scanning the columns. It is a statement of booking status, not a link, not a button and not a badge: no border, no pill background, no pulsing dot and no calendar widget. Keep the year exactly as written in this prompt. Do not add a month, a location, a timezone, a response-time promise or a second contact route beside it; the contact link in the top bar and this availability line are the page's complete conversion apparatus, one at the top of the screen and one at the bottom, framing everything between them.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 4 started animations and the mobile capture at 390 by 844 recorded 12 started animations, with no errors in either capture, no infinitely looping animation, and no script-driven animation of any kind; the page measured about 900 px tall on desktop — exactly one viewport, confirming the single-screen layout — and about 1287 px tall on mobile, where the stacked layout scrolls modestly. Every started event in both captures was the same single effect: the contact link's border colour transitioning, reported once per border side, which is why the counts are multiples of four. The measured duration was 200 ms with an ease curve and no delay, matching the one transition declaration found in the measured stylesheet, and the single hover-and-focus rule that brightens the border to white. No keyframe animation, no entrance effect, no scroll-triggered reveal and no hover effect on any other element was recorded at either size. The headline finding is therefore a negative one, and it must be honoured: this page is still, and its stillness is part of the replica. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover or keyboard focus | Contact link border | Border colour travels from mid grey to white on all four sides; text and background unchanged | 200 ms | ease |
| Pointer leave or focus loss | Contact link border | Border colour returns from white to mid grey on all four sides | 200 ms | ease |
| Load | Headline, introduction, wordmark, footer columns, availability line | No entrance effect recorded; everything rests fully visible from first paint | not recorded | not recorded |
| Scroll | Any element | No scroll-triggered reveal recorded at either viewport; content is simply present | not recorded | not recorded |
| Hover | Wordmark link, list items, availability line | No timed hover change recorded; keep resting appearance or change plainly | not recorded | not recorded |
| Auto | Any looping or ambient animation | None recorded in either capture; nothing blinks, pulses, drifts or loops | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured, and the same single border transition was the only motion at both sizes. On desktop the page is one full-height screen with about 32 px of padding on every edge, the middle band growing to fill the space between the top bar and the footer, the two footer columns side by side about 96 px apart, and the availability line right-aligned opposite them; the measured page height equalled the viewport height, so a correct desktop build should not scroll, or should scroll by no more than a few pixels. The headline steps through its measured sizes: about 48 px at standard desktop widths, about 30 px at viewport widths of roughly 1199 px and below, and about 72 px at roughly 2400 px and above, so the blocky heading stays proportionally dominant on both modest laptops and very wide monitors without ever overflowing its line.

On narrow screens, at roughly 768 px and below, the layout restacks into a single column in a specific measured order: first the wordmark, then the middle band with the headline and introduction, then the contact link, then the footer. Note that the contact link leaves the top bar in this arrangement and takes its own full row beneath the introduction, so on mobile the reading order is identity, offer, action, evidence. The headline drops to about 24 px, its explicit line break is hidden so the heading wraps naturally to the narrow measure, and the introduction's top margin tightens slightly to about 28 px. The footer columns stack vertically with about 48 px gaps between the stacked blocks, the column headings sit about 24 px above their lists instead of 32 px, and the availability line left-aligns with everything else instead of sitting opposite the columns. The measured mobile page height of about 1287 px at a 390 by 844 viewport confirms a modest scroll: roughly one and a half screens, with no horizontal scrolling at any point. Keep the 32 px edge padding or reduce it only slightly on the narrowest screens, keep the contact link's tap target at least as tall as its measured padding makes it, keep every list marker aligned with its item after wrapping, and never rely on hover to reveal anything, because nothing on this page is hidden in the first place. Exact behaviour between the captured viewports follows the measured breakpoints above; where a width falls between them, choose the arrangement that preserves the hierarchy — wordmark, headline, introduction, contact, columns, availability — without overlap or horizontal overflow.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge or chat widget anywhere.
- No real photography, video, audio, logo files or external media; one labelled placeholder wordmark panel and text only.
- No form, input, search box, newsletter field or button anywhere on the page; the only controls are the wordmark link and the contact link.
- No navigation menu, dropdown, accordion, tabs, carousel or mobile hamburger; the top bar holds two items and nothing else.
- No project gallery, case studies, client logos, testimonials, pricing, team portraits or blog; the two footer lists are the complete evidence section.
- No second page; the wordmark link returns to the top of the same page and the contact link opens the visitor's mail client at the fictional .example address.
- No entrance animation, scroll reveal, letter stagger, typing effect, marquee, blinking cursor, parallax or ambient loop; the contact link's 200 ms border change is the only motion.
- No accent colour, gradient, shadow, rounded corner or icon set; four measured colours, square corners and typographic markers only.
- No social links, footer legal line, copyright notice or credits row beneath the columns; the footer ends with the lists and the availability line.

## Build

One self-contained page with semantic landmarks: a header holding the wordmark placeholder link and the contact link, a main element holding the middle band with the single heading and the introduction paragraph, and a footer holding the two headed lists and the availability line. Use one heading for the headline and one heading for each footer column, real list elements for both footer lists with their arrow, dash and plus markers rendered as text, and a plain paragraph for the availability line. Define the four measured colours as custom properties and use them for every coloured thing on the page, including the focus outline, which should reuse white or the mid grey rather than introducing a new hue. Lay the page out as a full-height column with the measured 32 px edge padding and 48 px band gaps, the middle band allowed to grow; lay the top bar and footer out as space-between rows, and the two footer columns as a row with the measured 96 px gap. Apply the single transition — border colour, 200 ms, ease — to the contact link only, brighten its border to white on both hover and focus-visible, and remove the transition entirely under reduced-motion preferences. Approximate the three type voices with local system stacks chosen for character: a heavy squared display stack for the headline and labels, uppercased, and a monospace stack for the introduction and lists with the measured wide letter spacing. Implement the measured headline size steps and the narrow-screen restack, including the contact link's move below the introduction and the hidden headline line break, at the measured breakpoints. The page needs no JavaScript; if any script is included at all it must not gate, hide or animate content. Every link must be keyboard reachable with a visible focus state, the wordmark placeholder must carry its label as a text alternative, and the page must remain complete, correctly ordered and fully readable with scripting disabled, with fonts substituted, and at 200 percent zoom.

## Verify

Check the finished page against this prompt, item by item. Structure: a top bar with the small labelled wordmark placeholder on the left and the single bordered "Start a Build" contact link on the right; a middle band with the two-line white blocky uppercase headline — "A block-by-block storytelling studio" over "building brands, products, & worlds" — and the one dim-grey monospace introduction paragraph naming the fictional founder beneath it; a footer with the "Full-Stack" column of eight arrow-marked capabilities, the "Past Collaborations" column of seven dash-marked fictional names plus the plus-marked "More" item, and the right-aligned "Available 2028" line opposite them. Colour and type: only the four measured hex values anywhere in the file, near-black ground, white headline and headings, dim grey secondary text, mid-grey hairline border, square corners throughout, blocky uppercase display lettering for the headline and labels, and small widely tracked monospace for the introduction and lists. Motion: hovering or focusing the contact link brightens its border from mid grey to white over 200 ms with an ease curve and returns it on leave or blur, reduced-motion removes that transition, and absolutely nothing else on the page moves, fades, reveals, blinks or loops at load, on scroll or on hover. Responsive behaviour: at desktop size the page fills one screen without meaningful scrolling, the headline sits at its large measured size, and the footer columns and availability line share the bottom row; at mobile size the order becomes wordmark, headline, introduction, contact link, then stacked footer columns with a left-aligned availability line, the headline shrinks and wraps without its forced break, and there is no horizontal scrolling. Honesty checks: no external media, fonts or scripts loaded; no real organisation, person or place names anywhere; the only address is the fictional hello@blocky-arcade-studio.example; no banner, form, menu, gallery or second page has crept in; and the page reads completely with scripting disabled.
