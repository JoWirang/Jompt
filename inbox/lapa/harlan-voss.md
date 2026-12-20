---
title: Harlan Voss
sourceUrl: https://mbrown.work/
siteType: Portfolio
author: tole
tags: portfolio, branding, design-director, dark, archive
---

# Harlan Voss

## Role

You are a front-end developer building a one-page portfolio, with an about section rendered below the main sections, for Harlan Voss, a fictional creative and design director who leads branding work for cultural institutions, hospitality groups, publishers, and small product companies. The page sits on a deep umber ground with warm cream text, opens with a giant single-letter monogram beside a portrait, lists capabilities and clients as quiet text rows, shows large project cards, follows them with a longer selected-work list, scatters small archive images across a darker full-width band, and closes with a large contact email. Add nothing that is not specified here.

## Goal

One self-contained page that makes a single argument through restraint: the work is calm on the surface and deliberate underneath. Nothing shouts. Type does the heavy lifting, imagery is held in labelled placeholder boxes, lists replace decoration, and the only movement is a handful of short, measured fades on navigation and links. A visitor should leave remembering the monogram, the cream-on-umber contrast, and a short list of project names — not effects.

## Rules

- Use only the fictional person, clients, projects, collaborators, places, copy, and contact details written in this prompt. No real names, brands, or addresses anywhere.
- Keep the palette to the eight measured colours in the palette section; do not add further hex values.
- Motion must follow the measured values in the motion table. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing.
- All imagery is labelled placeholder boxes; load nothing external — no photographs, logos, fonts from a network, video, or audio.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is hello@harlan-voss.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: portrait beside a window with blinds".
- Respect reduced-motion preferences: remove every transition and show all content in its settled state at once.
- Do not add a cookie banner, a newsletter form, a shop, pricing, or account features. None of these exist on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these eight hex values:

- Deep umber #281503: the page ground from hero to footer, and the darkest text colour wherever a light panel appears.
- Warm cream #ede7db: the main text colour on the umber ground, headline colour, and the fill of light placeholder panels.
- Soft peach #f6e4d6: quiet accents — small labels, the monogram's secondary tone, hover fills on cards, and caption text that needs warmth without brightness.
- Pale khaki #d2ccb2: muted secondary text, list dividers at low emphasis, archive captions, and the sage-leaning neutral used behind scattered archive images.
- Olive umber #4c452c: raised panels sitting on the ground, the archive band's inner panels, and borders that should read as tone rather than line.
- Rust #a2451d: the single warm accent, used sparingly — the scroll button ring, one word or rule per section at most, and the active navigation underline.
- Near black #131313: the darkest band behind the archive section and the footer base, so the page ends darker than it began.
- White #fff: reserved for the brightest placeholder labels and the monogram at full strength; never a page background.

Photography, where it would appear, leans black-and-white or warm and low-contrast; since all media is placeholder boxes, express that through the cream, khaki, and olive panel tones above rather than new colours.

Typography by character only, no named typefaces:

- Display: an oversized condensed sans with tight spacing and rounded-feeling terminals, set in capitals for the monogram and the largest headlines. It should feel poster-like, not corporate.
- Headings: a tight grotesque sans, regular to medium weight, sentence case, generous line height, used for section headlines and project names.
- Body: a small plain sans at regular weight with open line spacing, used for descriptions, the positioning lines, and the about text.
- Labels: a monospace face in small uppercase with wide letter spacing, used for navigation, capability rows, client names, years, and captions.

Corners are mostly square. Cards and image panels take a small radius at most; the scroll button and the theme toggle are fully round. Dividers are hairlines in khaki at low opacity. Whitespace is generous: sections breathe, lists are separated by space rather than boxes, and no section is crowded against the next.

## Header

A sticky top bar that stays over the umber ground while scrolling. On the left, a single-letter "H" monogram link in the display face. In the centre or right of centre, four navigation links in small uppercase mono labels: About, Work, Archive, Contact, each pointing to its in-page anchor. The contact email appears in the bar as a plain text link on wide screens. A small round theme toggle sits fixed at the lower-left edge of the viewport rather than inside the bar; render it as a labelled inert control — its behaviour was not verified, so it changes nothing. On narrow screens the navigation collapses behind a small "menu" button at the top right; the button is present and labelled, and the opened panel simply stacks the same four links and the email. Hovering a navigation link fades its opacity and shows a rust underline; the fade timing is measured in the motion table, the underline itself carries no separate timing. The bar's own colour also transitions briefly when the page state changes; that value is measured too. Keep the bar flat: no shadow, no blur panel, no border heavier than a hairline.

## Hero

The hero fills the first viewport on the umber ground. A giant "H" monogram in the display face dominates one side, cream at full strength, tall enough to read as architecture rather than a logo. Beside it, a portrait placeholder box labelled "Placeholder: portrait of the designer in front of a window with blinds", rendered as a warm cream-and-khaki panel with a darker inner rectangle suggesting the window light. Below or beside the monogram, the headline in tight grotesque, lowercase, reading "look again, closer". Under it, a short positioning line in body text: design is judged by how it performs, how it feels in the hand, and how it connects people — not only by how it photographs. A small mono label above the headline gives the role and base in fictional terms: "Creative and design director — branding, Portland and the valley towns". A circular scroll button with a rust ring and a downward mark sits below the hero text; it is inert decoration in this build, labelled for assistive technology as a scroll cue, and does not need to scroll anything. The hero appears directly on load: no loader, no intro sequence, no staggered entrance was recorded, so build none. Two decorative canvas-style panels belong to the page's construction — one curved-line panel near the hero and one drawing panel repeated near the about section — but their content was not observed; render both as static olive panels with a thin cream curve drawn as a plain border shape, labelled as decorative placeholders, with no pointer interaction.

## Capabilities

A quiet text section on the umber ground, introduced by a small mono label reading "Capabilities". Eight service lines follow as full-width rows separated by hairlines, each row in the heading face at a moderate size, left-aligned, with a small mono index number at the right edge:

1. Brand strategy and narrative
2. Editorial and print design
3. Publication systems and storytelling
4. Identity and packaging
5. Identity for retail and commerce
6. Interface and product design
7. Environmental and wayfinding design
8. Ecommerce and digital design

No icons, no cards, no descriptions under the rows. The restraint is the point: a plain list that reads like a contents page. Rows do not expand, and no hover behaviour beyond a possible opacity fade was recorded for them, so keep them still.

## Positioning

A centred or left-aligned statement block with more air around it than any other section. The headline, in the tight grotesque at large size, reads "Quiet work, clear intent". Beneath it, a larger excerpt line in cream: "Restrained on purpose, exact by habit". Two short body paragraphs follow, paraphrased in spirit and written fresh here: every brief is met with intent, weighing a bold first idea against the small details that decide whether it survives contact with production; and the strongest ideas and the best collaborators tend to win attention quietly, through listening first and connecting people second. Keep the measure narrow, the line height open, and the rust accent to at most one short rule above the headline. Nothing in this section moves.

## Clients

Introduced by a mono label reading "Selected clients". Fourteen fictional client names appear as text rows or a loose two-column list in the heading face, separated by hairlines, each row a plain name with no logo and no link destination beyond an in-page anchor:

- Fernlight Skincare
- North Pier Energy
- Hartline Machinery
- The Lakeshore Nine
- Verdant Remedies
- The Aldermere Hotels
- Studio Fenwick Partners
- Ironhorse Motorcycles
- Meridian Hotel Group
- Copperline Studio
- Halloway Consumer Goods
- Talentbridge Systems
- The Morning Ledger Group
- Northgate Household Brands

One measured behaviour belongs here: when a client row becomes active, its inner link wrap fades in opacity over the measured duration in the motion table. The exact trigger was not verified beyond a single recorded fade, so implement it plainly — hovering or focusing a row fades the row's text from khaki to cream using that timing, and nothing else changes. Do not add logos, case-study links, or years to this list.

## Selected projects

Introduced by a mono label reading "Selected projects" and a headline in the tight grotesque: "Work that had to earn its place". Eight large project cards follow in a grid, two across on wide screens and one across on narrow screens. Each card is a tall placeholder image panel with a fictional project name in the heading face, a one- or two-sentence paraphrased description in body text, and the inert label "View Project" in small mono uppercase beneath. The label is text, not a working link to a case page. The eight fictional projects:

1. **Lumen Field** — a confidential consumer-technology product's visual concept, built around staged photography and a narrative deck for internal review. Placeholder label: "Placeholder: staged product photography, warm backdrop".
2. **The Aldermere, Lakefront** — a luxury hotel's brand imagery organised around a single white flower against deep green foliage. Placeholder label: "Placeholder: white flower and green foliage campaign image".
3. **Ironhorse Museum** — an editorial publication for a museum restaurant, mixing archival photographs with a restrained grid. Placeholder label: "Placeholder: editorial spread, archival photograph".
4. **Hattie and Cole** — identity and packaging for a small-batch botanical drinks brand, built on a hand-drawn mark and kraft-toned labels. Placeholder label: "Placeholder: bottles and labels on a shelf".
5. **Fairway Seventy** — an engraved mark for a golf wedge, extended into identity, a small web shop, and apparel. Placeholder label: "Placeholder: engraved club head, macro detail".
6. **Brewline** — interaction and interface concept for a premium countertop brewer, with a calm two-button control scheme. Placeholder label: "Placeholder: brewer interface screens".
7. **The Lakeshore Nine Store** — window, wall, and point-of-sale graphics for a baseball team's retail store. Placeholder label: "Placeholder: store window graphics".
8. **Wren and Hollow** — an online store for a luxury furniture maker, with room-scale photography and quiet product pages. Placeholder label: "Placeholder: furniture in a sunlit room".

Cards sit flat on the ground with hairline separation; do not add drop shadows, tilt, or image zoom on hover — none was recorded. Placeholder panels alternate cream, khaki, peach, and olive tones so the grid has rhythm without real imagery.

## Selected work

A longer list section, introduced by the headline "Good work needs good company" in the tight grotesque. Ten work items follow as text rows separated by hairlines. Each row carries a fictional project or client name in the heading face, a short paraphrased description in body text, and, where noted, a collaborator credit in small mono text. The ten fictional items:

1. **The Assembly** — a brand experience designed to engage senior leaders over a two-day gathering.
2. **Studio Fenwick Partners** — carrying a long-standing luxury interiors brand across print, web, and environmental graphics without diluting it.
3. **Lumen Field** — a global technology company's confidential product, where conceptual copywriting shaped the design direction before any interface existed.
4. **Northstar Health** — artificial-intelligence-led healthcare work told through digital stories and trade-show experiences. Collaborator credit: "with R. Calloway".
5. **Meridian Search** — a thought-leader event series with campaign identity, motion boards, and digital visuals. Collaborator credits: "with K. Ashford and M. Osei".
6. **Ironhorse** — a museum brand carried into a restaurant setting, with print and digital pieces plus a custom brewery book. Collaborator credit: "with M. Osei".
7. **The Aldermere Hotels** — a global luxury hotel group, with printed pieces designed for the guest experience from key card to menu.
8. **Harbourfield Airport** — a fiftieth-anniversary identity drawn from the airport's own visual history. Collaborator credit: "with L. Marchetti".
9. **Continental Air** — a custom icon set drawn for the airline's in-flight applications, tested at small sizes on seatback screens.
10. **North Pier Energy** — a refinery modernisation programme told through company publications and a printed newsletter. Collaborator credit: "with L. Marchetti".

Rows are static. No accordion, no expansion, no thumbnail appears on hover; nothing of that kind was recorded.

## Archive

A full-width band in near black #131313, darker than the rest of the page, introduced by the headline "Older work, still standing" in cream tight grotesque, with a short paraphrased line beneath: thoughtful design should still look considered years after it ships, so the archive keeps the pieces that held up. Below, small archive image placeholders are scattered across the band at varied sizes and offsets rather than aligned to a strict grid — a loose constellation of cream, khaki, peach, and olive panels, each captioned in small mono text with a fictional year and work type, for example "2016 — Identity", "2019 — Editorial", "2021 — Packaging", "2014 — Environmental", "2023 — Digital". Use roughly a dozen panels. Their exact years and captions in any original are not reproduced; these fictional captions are the specification. In the observed page these images fade and slide into view while scrolling, but no duration, distance, or easing was measured, so the timing is not recorded: render the panels statically in their final positions, or, if a reveal is wanted, use a plain opacity state change with no invented timing values. Under the scatter, the label "explore the archive" appears in mono uppercase as inert text. The band ends with generous empty near-black space before the footer.

## Footer

The footer returns to the umber ground, or continues the near-black, with a large statement line in the tight grotesque: "Start with a hello". Beneath it, a paraphrased line in body text: design is as much about the people it is made with as the thing that gets made. Then the contact email, hello@harlan-voss.example, set very large in the heading face as the page's final gesture, wrapping if it must on narrow screens. Hovering or focusing the email transitions its colour over the measured duration in the motion table; no other change was recorded. Beside or below the email, the inert label "schedule a call" in mono uppercase, and a row of plain social text links — "Instagram", "LinkedIn", "Are.na" — pointing to .example addresses. Footer links transition colour over their measured duration on hover and focus. A final small-print row carries "Terms" and "Privacy" as inert labels, a fictional credit line "Site built with Studio Fenwick", and a copyright line "© 2008—2026 Harlan Voss". Keep the footer spare: statement, email, labels, small print, nothing else.

## About section

Rendered below the homepage sections on the same page, separated by a hairline and a mono label reading "About". It opens with the excerpt line set as a large statement headline in the tight grotesque: "Restrained on purpose, exact by habit". Beside it, a diamond-shaped portrait placeholder — a square panel rotated forty-five degrees with its label kept upright inside a counter-rotated inner box, labelled "Placeholder: diamond-cropped portrait". A short fictional biography follows in body text, written fresh: Harlan Voss has spent eighteen years leading branding programmes for institutions and companies that prefer understatement to noise; the practice is small by design, taking on a handful of engagements a year, and offers partnership rather than vendor service to people who value thoughtful, intentional work. The contact block repeats here: the large email address with the same measured colour transition, the inert "schedule a call" label, and the same small-print row. Moving between the main page and this about section in the observed original was covered by a brief dark wipe panel, but no duration was measured, so the timing is not recorded and this build simply stacks the section below with no wipe.

## §8A Motion Table

Measured behaviour only. Durations are milliseconds. Anything not listed here, or marked not recorded, stays still.

| Trigger | Element | Effect | Duration | Delay | Easing | Notes |
|---|---|---|---|---|---|---|
| Hover / focus | Navigation link items | Opacity fade, with a rust underline appearing | 300 ms | 0 ms | ease | Recorded repeatedly on desktop during hover passes; the underline has no separate timing |
| Hover / focus | Footer text links | Colour transition | 300 ms | 0 ms | ease | Recorded on both desktop and mobile passes |
| Hover / focus | Large contact email link | Colour transition | 200 ms | 0 ms | ease | Recorded on both passes; no layout change accompanies it |
| Hover / focus | Client row link wrap | Opacity fade as the row becomes active | 300 ms | 0 ms | ease | Recorded once on desktop; trigger beyond hover/focus not verified |
| Page state change | Sticky navigation bar | Colour transition of the bar itself | 300 ms | 0 ms | ease | Recorded on both passes; background and border colour values are not recorded |
| Scroll | Archive image panels | Fade and slide into view | not recorded | not recorded | not recorded | Observed in the original; no measured values, so static in this build |
| Page change | Transition to the about section | Brief dark wipe panel | not recorded | not recorded | not recorded | Observed in the original; this build stacks the section with no wipe |
| Load | Hero | Appears directly, no intro or loader | not recorded | not recorded | not recorded | No entrance sequence recorded on either pass |
| Click | Theme toggle | Behaviour not verified | not recorded | not recorded | not recorded | Rendered inert |
| Click | Circular scroll button | Behaviour not verified | not recorded | not recorded | not recorded | Rendered inert |
| Always | Decorative curve and drawing panels | Static panels | not recorded | not recorded | not recorded | Content not observed; no interaction |

No keyframe animation, loop, marquee, parallax, cursor effect, or scroll-linked sequence was recorded on either the desktop or the mobile pass. Do not invent any. The complete motion vocabulary of this page is the five short transitions above.

## Responsive

Two viewport passes were captured: a desktop pass at 1440 by 900 and a mobile pass at 390 by 844. The page is long on both — roughly ten thousand pixels of scroll height on desktop and somewhat less, around eight thousand eight hundred, on mobile — so the single-column flow survives the narrow width without the content collapsing. On mobile the navigation gives way to the labelled "menu" button at the top right, and the round theme toggle remains fixed at the lower-left edge. The same measured transitions fire on mobile as on desktop: footer link colour at 300 ms and contact email colour at 200 ms, both ease with no delay; the navigation opacity fade was recorded on desktop, where hover exists. Beyond this, exact mobile arrangement was not verified in detail, so build it honestly: stack the hero monogram above the portrait, run capabilities, clients, and selected work as single-column rows, drop project cards to one per row, let the archive scatter simplify into a loose two-column arrangement that keeps its varied panel sizes, and allow the giant email to wrap or scale down with fluid type so nothing overflows horizontally at 390 pixels wide. Do not claim pixel-level mobile fidelity; claim a clean single column with the menu button, the fixed toggle, and no horizontal scrolling.

## What does not exist

- No cookie banner or consent prompt of any kind.
- No newsletter signup, contact form, or booking flow; "schedule a call" is inert text.
- No individual project or case-study pages; "View Project" is inert text on every card.
- No separate about page in this build; the about content is a section below the main sections, with no wipe transition.
- No working theme toggle behaviour; the control is present, round, fixed at the lower-left, and inert.
- No loader, intro sequence, marquee, parallax, custom cursor, or looping animation.
- No video, audio, or embedded media anywhere.
- No real photography, logos, or external assets; every image is a labelled placeholder box.
- No shop, pricing, account area, search, or filtering of the project grid.
- No invented timing for the archive reveal, the page wipe, or any entrance; those values are not recorded.

## Build

One self-contained page with semantic landmarks: header, main with one section per part above in order, and footer. Define the eight measured colours as custom properties and use no other hex values. Fluid type with clamp for the monogram, headlines, and the giant email; the display face is a condensed grotesque stack, body a plain sans stack, labels a monospace stack — system stacks only, nothing loaded. Layout with normal flow, flexbox, and grid; the archive scatter uses absolutely positioned or offset grid panels inside a relatively positioned band, simplifying on narrow screens. Transitions exactly as measured: navigation opacity 300 ms ease, footer link colour 300 ms ease, contact email colour 200 ms ease, client row opacity 300 ms ease, navigation bar colour 300 ms ease, all with no delay. Placeholder boxes are labelled panels with text alternatives. Visible focus states on every link and control, matching the hover fades. Reduced-motion preferences remove all transitions. The menu button on narrow screens toggles the stacked navigation links with a plain state change and no invented timing.

## Verify

Check the finished page against this list: deep umber ground with cream text throughout and a near-black archive band; giant "H" monogram and portrait placeholder in a hero that appears with no intro; eight capability rows; the positioning headline and excerpt; fourteen fictional client rows; eight project cards each with an inert "View Project" label; ten selected-work rows with the collaborator credits shown; a scattered archive of roughly a dozen captioned panels with an inert "explore the archive" label; a footer with the giant hello@harlan-voss.example address, inert "schedule a call", and small print; an about section below with the statement headline and diamond portrait placeholder. Motion: navigation opacity 300 ms ease, footer links 300 ms ease, email colour 200 ms ease, client row opacity 300 ms ease, bar colour 300 ms ease, and nothing else moving. Only the eight measured hex values appear. No real names, brands, or places; every address ends in .example; no external media; no cookie banner; reduced motion fully still; 390-pixel layout in one column with the menu button and no horizontal scrolling.
