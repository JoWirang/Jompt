---
title: Mira Solace — Designer Résumé
sourceUrl: https://www.jiwonchong.com
siteType: Portfolio
author: tole
tags: designer-resume, one-page-portfolio, fullscreen-gallery, minimal-typography, editorial-layout
---

# Mira Solace — Designer Résumé

## Role

You are a front-end developer building a single-page designer résumé for Mira Solace, a fictional visual designer. The page is quiet, white and text-led, interrupted by one very large photograph. In order it contains: a slim header with the designer's name at the left and menu controls at the right; a shallow two-column introduction pairing a short professional summary with an invitation to write by email; a spacer; one full-bleed, full-viewport-height photograph gallery showing a single wide image at a time, with hidden previous/next controls and a row of thirty-one small slide markers; a dense résumé record laid out in columns covering education, experience, awards, contact details and elsewhere links; and a slim closing band carrying the email address again beside a copyright line.

Add nothing beyond this specification: no project index, no case-study pages, no skills matrix, no tools list, no exhibition list, no testimonial block, no newsletter form, no contact form, no search, no cart and no second page. The menu controls, slide markers, gallery controls and profile links are inert placeholders. Nothing on the page can be submitted.

## Goal

One self-contained page that reads like a printed résumé pinned above a single enormous photograph: a white ground, black and dark grey text, small dense résumé lines, modest headings, and photography with a muted blue-grey cast. The résumé text is set in a classic serif character; small labels and meta text use a clean sans-serif character. The page is essentially still. The gallery configuration behind the reference enables an automatic cross-fade between its thirty-one slides, measured in the motion table, but the observed page showed one settled photograph and no slide change, so the build renders the first slide settled and does not advance. Hovering the photograph or the contact links produces no visible transformation. Photography is represented by labelled placeholder panels, never by embedded media. Load nothing external and play no audio.

## Rules

- Use only the fictional person, school, employers, awards, figures and copy written in this prompt. Do not substitute any real name, real employer, real award or real contact detail anywhere.
- Keep the palette to the six measured hex values in the palette section, plus the muted blue-grey photographic tones described in words there. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills.
- Type is described by character only. Do not name or load any proprietary font; use a generic classic serif stack for the résumé text and headings and a generic clean sans-serif stack for labels and meta text.
- Motion must follow the measured values in the motion table. Where a duration is marked not recorded, keep that element settled in its final readable state and invent no timing.
- Respect reduced-motion preferences: when reduced motion is requested, show the gallery slide, markers and every text block settled and fully opaque at once, with no cross-fade of any kind.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@mira-solace.example wherever it appears.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: wide muted blue-grey photograph of a studio wall with printed proofs".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- Keep the counts consistent: thirty-one gallery slides, thirty-one slide markers, eight experience entries, seven award entries and three elsewhere links, exactly as specified below.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- White #fff: the page ground, the header ground and light text where it sits on the photograph.
- Black #000: the designer's name, headings and the strongest résumé text.
- Dark charcoal #272727: body text and the introduction paragraphs.
- Graphite #3e3e3e: secondary résumé lines, dates and supporting detail.
- Pale grey #f6f6f6: the closing band ground, quiet placeholder fills and hairline separation areas.
- Mid grey #A9A9A9: slide markers at rest, muted meta labels and the quietest footer text.

The photography itself carries a muted blue-grey cast; those tones are described in words only — slate grey, steel blue and lighter blue grey shapes inside the placeholder panel — and are never written as hex. No accent colour interrupts the black, white and grey system: there is no coloured button, no coloured link state and no coloured badge anywhere on the page. Shadows, where used at all, are soft and low-contrast, tinted with the pale and mid greys rather than black.

A note on provenance, for honesty: the reference page's own custom styles carry no hex values at all — its ground and text are set through lightness-based custom properties that resolve to white and black — so the six values above are the most frequent measured values from its template stylesheets. They reproduce the observed white, black and grey appearance faithfully; do not add a seventh hex value to chase a closer match.

Typography by character: the résumé text, introduction and headings use a classic book serif — an old-style serif with bracketed serifs, moderate stroke contrast and a calm, printed-page feel — set small and dense, with modest heading sizes and tight, even leading. Labels, meta text, slide markers and menu controls use a clean neutral grotesque sans-serif at small sizes, sometimes letterspaced in capitals for the résumé column headings. The designer's name in the header is set in the serif at a modest size, not as a large display wordmark. Large text, where it appears in the introduction, steps up fluidly rather than jumping at a breakpoint. Numerals in years and edition numbers are lining figures so the résumé columns align.

One disclosed disagreement to preserve rather than resolve: a visual reading of the reference suggests small clean sans-serif type throughout, while its served text variables name a serif family for body and heading text with a sans-serif meta family. This specification follows the served variables — serif résumé text, sans-serif labels — because that pairing is what the page declares. Do not switch the whole page to sans-serif, and do not name any real font family in the build.

Layout character: a single white column. The header sits at the top with the name at the left and menu controls at the right. The introduction is a shallow two-column band with a minimum height of about a seventh of the viewport. The gallery breaks the column entirely: full-bleed, edge to edge, one full viewport height tall, one photograph at a time. The résumé section below it is a multi-column grid of small text blocks occupying at least half the viewport height. The closing band is slim, about a tenth of the viewport height. Text blocks carry generous percentage padding at their edges, and corners are square throughout — this is a printed-sheet layout, not a card layout. There are no rounded cards, no pill buttons and no drop-shadow panels.

## Header

A slim header in normal document flow at the very top of the page, on the white ground. At the far left, the designer's name, "Mira Solace", in the classic serif at a modest size in black; the name is a link back to the top of the page. At the far right sit the menu controls: an "Open Menu" button and a "Close Menu" button, both rendered as small plain sans-serif labels, both inert — clicking either does nothing, and no menu panel opens. The header markup in the reference repeats the name and menu controls for desktop and mobile presentations and carries a hidden cart count; in the build, show one name and one pair of menu controls, and show no cart count, no bag icon and no commerce element of any kind.

Above the header, include a visually hidden accessibility link reading "Skip to Content" that becomes visible only on keyboard focus and jumps to the introduction. It is part of the page's character even though it is never seen at rest.

The header is not sticky in any specified behaviour: it sits at the top and scrolls away with the page. No navigation links to other pages exist beside the name and the menu controls, because there are no other pages.

## Introduction

Directly below the header, a shallow two-column band on white, at least about 14vh tall, with generous padding. The left column carries a short professional summary in the serif, dark charcoal, three to five lines at desktop width. Write it in this fictional form: Mira Solace is a visual designer based in the fictional harbour city of Port Ellery, currently designing printed matter and digital identities at the fictional Studio Northlight, with a practice that moves between editorial systems, exhibition graphics and quiet brand work for cultural institutions.

The right column carries a shorter invitation in the same serif voice, paraphrased as an open door rather than a sales pitch: for commissions, collaborations or a conversation about a forthcoming project, write to hello@mira-solace.example, and a reply will follow within a few working days. The email address is a mail link to that .example address and is the only call to action on the page. There is no button, no form and no booking link.

Below the introduction sits a plain spacer — an empty band of white that separates the text from the photograph. It contains nothing: no rule, no ornament, no caption. Its job is breathing room, and it should be preserved as empty space rather than filled.

## Fullscreen gallery

The centrepiece of the page: a full-bleed gallery stage, edge to edge with no side margins, exactly one viewport height tall (100vh), showing one wide photograph at a time. The gallery holds thirty-one photographs. In the build, render the first slide settled and fully opaque as a single labelled placeholder panel filling the stage: a muted blue-grey photographic scene described in the label, for example "Placeholder: wide muted blue-grey photograph of printed posters pinned in a row on a studio wall", drawn with slate grey, steel blue and lighter blue grey shapes. The slide image fills the stage with cover fitting, centred, so it crops rather than letterboxes at any aspect ratio.

Previous and next controls exist in the reference markup but are hidden; render them as visually hidden, inert buttons labelled for assistive technology only, never as visible arrows over the photograph. Along the lower edge of the stage, render a row of thirty-one small slide markers — tiny dots or short ticks in mid grey, the first one filled black to show the settled slide, the remaining thirty at rest. The markers are inert: clicking one does not change the slide in this build.

The reference duplicates all thirty-one photographs into a lightbox layer, where images are contain-fitted and centred with their own hidden controls. In the build, do not open a lightbox: the photograph is not a link, clicking it does nothing, and no overlay, caption bar or close button appears. The duplication is recorded here only so the slide count of thirty-one is understood; the visible page is one settled photograph, thirty-one markers and nothing else.

No caption, title, credit or slide counter is printed on or under the photograph. The stage meets the white sections above and below it with hard square edges and no border, shadow or rounding.

## Résumé record

Below the gallery, the résumé section: a multi-column grid of small serif text blocks on white, at least about 49vh tall, with generous percentage padding. Five headed blocks in this order: EDUCATION, EXPERIENCE, AWARDS, Contact and Elsewhere. The first three headings are letterspaced capitals in the sans-serif label voice; Contact and Elsewhere are set in title case. Headings are black and modest; entries beneath them are dark charcoal with dates and supporting detail in graphite.

EDUCATION holds one entry: the fictional Ellery School of Art and Design, with a Bachelor of Fine Arts in Visual Communication, followed by its fictional years, 2014–2018. One school, one degree, nothing more — no coursework list, no honours line, no thesis title.

EXPERIENCE holds eight entries, each an employer or client name with a role and years in graphite beneath or beside it, all fictional: Studio Northlight, senior designer, 2023–present; the Port Ellery Museum of Paper, exhibition graphics lead, 2021–2023; Halden & Frost Publishers, book designer, 2020–2021; the fictional City Biennale Office, identity designer, 2019–2020; Marrow Studio, designer, 2018–2019; the Ellery Philharmonic, programme designer on retainer, 2018; Fieldnotes Magazine, contributing art director, 2017–2018; and the School of Art and Design print workshop, studio assistant, 2016–2017. Keep the eight entries in that order, newest first, as plain text lines with no logos, no bullet ornaments and no links.

AWARDS holds seven entries, each a fictional award name with its edition number, in this form: the Northern Print Prize, 12th edition; the Ellery Design Annual selection, 9th edition; the Harbour City Poster Award, 6th edition; the Book Arts Commendation, 14th edition; the Young Editorial Designer citation, 4th edition; the Paper & Ink exhibition honour, 8th edition; and the Regional Identity shortlist, 11th edition. Edition numbers are part of the record; keep them attached to their awards and do not invent years for them.

Contact holds the email address hello@mira-solace.example as a mail link, with a short line above or below it inviting project enquiries, in the same quiet serif voice as the introduction. No telephone number, no postal address and no contact form appear.

Elsewhere holds three external profile links, rendered as plain text links in a short list and pointing to .example addresses: a portfolio profile at mira-solace.example/portfolio, a professional profile at mira-solace.example/profile and a photographic journal at mira-solace.example/journal. Label them in words — "Portfolio", "Professional profile" and "Journal" — rather than with any real platform name, and draw no social-media icons beside them.

The columns sit side by side on wide screens — education and experience in one part of the grid, awards, contact and elsewhere in another — with the dense small text left-aligned and ragged right. Nothing in the résumé section is a card: no borders, no backgrounds, no dividers beyond whitespace.

## Closing band

A slim closing section, about 10vh tall, on white or the palest grey, carrying two quiet lines: the email address hello@mira-solace.example once more as a mail link, and a copyright line in small graphite serif reading "© 2026 Mira Solace". The year is part of the record; keep it as written. No footer navigation, no legal links, no back-to-top control and no social icons appear in or below this band. The page simply ends.

## §8A Motion Table

Motion is specified exactly where it was measured, and honestly marked not recorded where it was not. The observed page is essentially static in browsing, but rendered captures at desktop 1440 × 900 and mobile 390 × 844 recorded repeated 400 ms opacity transitions in both viewports, confirming the gallery cross-fade below runs. The build still renders the first slide settled and does not reproduce the advance, so no photograph ever swaps under the reader. Stylesheet values for hidden controls and loading states are inspection-only and are not built as visible motion.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Fullscreen gallery slide cross-fades to the next photograph | Automatic advance or slide selection in the reference configuration | Active slide image wrapper in the fullscreen gallery | 400 ms | 2000 ms slide interval | cubic-bezier(.2, .6, .3, 1) | Measured from the served gallery configuration, which enables automatic advance with a 2000 ms interval and a fade transition, and from the template stylesheet's opacity transition on the active slide wrapper. The gallery holds thirty-one slides. Rendered capture confirmed 400 ms opacity transitions starting repeatedly in both viewports; the build nevertheless shows the first slide settled, markers inert, and does not advance. |
| 2 | Photograph and contact-link hover response | Pointer hover | Central photograph and contact links | not recorded | not recorded | not recorded | Hovering the photograph and the contact links produced no visible transformation. No hover timing is recorded and none is built: the photograph does not scale, fade or swap, and links show only ordinary link affordance. |
| 3 | Menu open and close | Menu button activation | Mobile menu layer | not recorded | not recorded | not recorded | Menu controls exist in the header but are inert in this build; no menu panel opens. Measured stylesheet fades for a menu layer exist in the template but map to no observed behaviour, so no duration is claimed here. |
| 4 | Lightbox open and slide change | Photograph activation in the reference markup | Lightbox layer and its active slide | not recorded | not recorded | not recorded | The thirty-one photographs are duplicated into a lightbox with contain-fitted images in the reference, but no lightbox was observed open. The build opens no lightbox and claims no timing for it. |
| 5 | Header behaviour while scrolling | Scroll | Header | not recorded | not recorded | not recorded | No sticky or fixed behaviour is specified; the header sits in normal flow and scrolls away. Build no floating control of any kind. |

No other motion exists. There is no scroll-triggered reveal on the introduction or résumé blocks, no parallax on the photograph, no marquee, no counting-up numbers, no image-swap hover effect on any element present on the page, and no page-transition effect. Inspection-only stylesheet values — an image-swap fade whose class is absent from the page, gallery and lightbox control fades on hidden controls, header transform and background fades, and a font-loading state — are recorded in the source audit and deliberately not built. Anything not listed above rests in its final state from the moment the page loads.

## Responsive

The reference was audited from its served markup and stylesheets together with visual observation; the build mirrors the stacking behaviour described here rather than claiming pixel-perfect verification at named viewports. Breakpoints in the underlying template recur at small, medium and large thresholds around 575 px, 767 px, 799 px and 1024 px; the build may choose its own values as long as the behaviour below holds and no intermediate width breaks, overlaps or clips content.

At desktop width: the header shows the name at the left and menu controls at the right on one line; the introduction spreads into its two columns, summary beside invitation; the gallery stage is full-bleed and one viewport tall with the thirty-one markers along its lower edge; the résumé record spreads into its multi-column grid, education and experience beside awards, contact and elsewhere; the closing band carries the email and copyright line with room around them.

At narrow width: the header collapses to the name and the menu button; the introduction columns stack, summary above invitation; the gallery remains a full-height, full-bleed stage with the photograph cover-fitted and centred, and the marker row stays visible without wrapping into a second line; the résumé columns stack into a single column in the order education, experience, awards, contact, elsewhere; the closing band stacks its two lines. Small text stays small but never below a readable size, tap targets on the email and profile links stay comfortably large, and nothing scrolls horizontally at any width.

## What does not exist

- No sticky or fixed header, and no floating menu, chat or help control following the scroll.
- No consent or cookie banner of any kind, and no popup, modal, toast or newsletter prompt.
- No working menu panel, lightbox, slideshow advance or slide selection; the gallery shows one settled photograph with inert markers and hidden controls.
- No project index, case-study page, skills matrix, tools list, exhibition list or second page of any kind.
- No form, file input or submit button; the only contact route is the .example email link.
- No cart, checkout, account, login or search interface, and no visible cart count.
- No embedded photograph, video, audio, map or social feed; the gallery image is a labelled placeholder panel.
- No social-media icons, platform logos, award badges or payment marks.
- No marquee, parallax, scroll-jacking, counting-up statistics or scroll-triggered text reveals.
- No dark mode; the page is white-ground at all times.
- No real person, school, employer, award, platform or contact detail anywhere; every name, figure and address is the fictional one given in this prompt, and every address ends in .example.

## Build

Build one self-contained page with embedded styles and no script requirement: the page is static, the gallery rests on its first slide, and every control is inert. Load no external fonts, images, scripts or stylesheets. Use a generic classic serif stack for the résumé text and headings and a generic clean sans-serif stack for labels and meta text. Use only the six measured hex values plus the muted blue-grey photographic tones described in words; never write those tones as hex. Render the gallery photograph as one labelled placeholder panel filling the full-bleed, 100vh stage, with thirty-one inert markers along its lower edge and visually hidden previous/next buttons. Keep all copy, counts, edition numbers, years and addresses exactly as written in this prompt, including where the email address repeats in the introduction, contact block and closing band. Implement no motion beyond the settled states in the motion table; where a value is not recorded, do not invent one. Honour reduced-motion preferences by settling everything immediately — which, on this still page, is already the resting state. Keep the header in normal flow, corners square, and the page fully readable with scripting disabled.

## Verify

Check the finished page against this list before calling it done:

- Header shows the name "Mira Solace" at the left and inert Open Menu / Close Menu controls at the right, in normal flow, scrolling away with the page, with a focus-only "Skip to Content" link and no cart count.
- Introduction shows the fictional summary naming Port Ellery and Studio Northlight beside the invitation to write to hello@mira-solace.example, followed by an empty white spacer.
- Gallery stage is full-bleed and 100vh tall, showing one settled muted blue-grey placeholder photograph, cover-fitted and centred, with thirty-one markers along its lower edge, the first filled, and no visible arrows, caption or counter.
- Résumé record shows EDUCATION with the Ellery School of Art and Design degree, EXPERIENCE with the eight fictional entries newest first, AWARDS with the seven fictional awards and their edition numbers, Contact with the .example email link, and Elsewhere with the three .example profile links, all in dense small serif columns.
- Closing band shows hello@mira-solace.example again and the line "© 2026 Mira Solace", and the page ends there.
- Nothing moves: the slide does not advance, hovering the photograph or links transforms nothing, menu controls and markers do nothing, and no lightbox opens.
- At desktop width the introduction and résumé spread into columns; at narrow width the header collapses to name and menu button, introduction and résumé stack in order, and the gallery stays full-height, with no horizontal scrolling, overlap or clipped text.
- No banner, popup, chat widget, form, embedded media or external request exists anywhere on the page, and every address ends in .example.
