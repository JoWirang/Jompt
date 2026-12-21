---
title: Shut the Open Pens
sourceUrl: https://lukkmerdene.no/eng
siteType: Nonprofit
author: tole
tags: campaign-petition, dark-water, cropped-display-type, mayor-endorsements, logo-ticker
---

# Shut the Open Pens

## Role

You are a front-end developer building a one-page campaign site for Shut the Open Pens, a fictional environmental petition arguing that open-net salmon farming pens should be closed and replaced with sealed, emission-free systems. The page is one long dark scroll: a slim top bar with a language label and sticky share and sign controls; an oversized cropped campaign title over dark water imagery, with a petition call to action, a signature counter and a centred signature panel; a statement about the condition of wild river salmon with three threat cards; a passage on a historic low and a warming climate beside a photographic panel; a demand section arguing that reduced emissions fall short; a benefits section on what sealed pens would change; an appeal addressed to decision-makers; an endorsement grid of twelve fictional local mayors listed by name, party list and municipality; a report link block; slow horizontal ticker rows of supporting-organisation logos; a closing sign call to action; a short privacy summary; and a footer with credits, privacy and home links, a contact address and the sender organisation. Add nothing beyond this specification: no blog, no news feed, no donation checkout, no shop, no search, no comment area and no second page. The signature panel is a static, inert representation of a petition form; nothing on the page actually collects a signature.

## Goal

One self-contained page that feels like deep water at dusk: a very dark teal-green ground, pale mint display type at enormous cropped scale, cream body text, muted teal pill controls, pale aqua accents inside a bright signature panel, and underwater blue-green photographic panels represented by labelled placeholders. The argument should read in one sitting — the fish are in trouble, three farming-linked threats are named, half measures are rejected, sealed pens are offered as the answer, named local leaders have already signed, and the reader is asked to sign too. Motion is measured, not decorative: supporting-logo ticker rows drift left forever at a very slow linear pace, links soften in opacity and shift colour on hover at their recorded timings, one small content block rises a few pixels and fades in with a spring-like settle, the signature progress bar eases its width, and the sign button shifts colour on hover. Everything else rests in its final readable state. Where a duration was not recorded, do not invent one. Photography and logos are labelled placeholder panels, never embedded media. Load nothing external and play no audio.

## Rules

- Use only the fictional campaign name, mayors, municipalities, party lists, organisations, figures and copy written in this prompt. No real person, organisation, municipality, party or place name appears anywhere on the page.
- The palette is described in words in the palette section and built with named colours only. Do not add hex values anywhere, including shadows, gradients, borders and placeholder fills.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, stop the ticker rows in place, show every block settled and fully opaque at once, and remove hover transitions.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@shut-the-open-pens.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: underwater photograph of a wild salmon rising through dark green water".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The signature panel is inert: its field shapes are static panels, not working inputs, and pressing its sign button submits nothing.

# Replica Specification

## §1 Palette and type

The measured palette, described in words and built with named colours only — no hex values are used anywhere on the page:

- Deep water ground: a very dark teal-green, near-black green, carrying the whole page. Build it from a dark slate-teal named colour.
- Pale mint display type: a near-white mint used for the cropped campaign title and section headings.
- Cream body text: a warm off-white for paragraphs on the dark ground.
- Muted teal: the fill of pill controls, threat cards and quiet panels, clearly lighter than the ground but still deep.
- Pale aqua accent: a bright blue-green reserved for the petition call to action, card headings, small labels and the signature progress fill — the one luminous note on the page.
- Signature panel white: the bright near-white panel that holds the counter, field shapes and sign button, with dark teal text inside it.
- Underwater blue-green: layered steel-blue, teal and dark-green tones inside the photographic placeholder panels, suggesting depth and murk rather than flat colour.
- Soft grey: field-shape fills, the progress track and secondary text inside the signature panel.

Borders are translucent pale aqua or muted teal at low opacity, not new colours. Shadows, where used at all, are translucent black.

Typography by character only, never by name. Display headings use a huge rounded sans-serif, bold and tight, with the hero title so large it is cropped by the edges of its panel and set on one line that overflows rather than wraps. Section headings use the same rounded display character at a large but readable scale. Body text is a plain, neutral sans-serif at a comfortable reading size, roughly 17 to 19 px, with generous line height and a centred readable measure. Small labels — the language marker, mayor party and municipality lines, footer credits — are set in a monospace-style face, small and letter-spaced, so they read like annotations stamped on the campaign. Buttons and pill controls are fully rounded; panels, cards and field shapes carry generous rounded corners of about 20 px; small chips and logo panels use a tighter radius of about 10 to 14 px.

## Top bar and sticky controls

A slim bar sits at the top of the page. At the left, a small monospace label reads "English", marking the language of this version of the page; it is a label, not a working language menu, and no dropdown opens from it. At the right stand two pill controls: an outlined ghost pill reading "SHARE" in pale aqua, and a filled muted-teal pill reading "Sign Petition" in pale mint. These two controls are sticky: as the reader scrolls down the long page, the share and sign controls stay pinned at the top of the viewport and follow the scroll, so the petition is always one tap away. This stickiness is layout behaviour, not timed motion; no entrance, shrink or colour-change timing was recorded for the bar, so it is simply present from the first paint and remains pinned for the whole scroll. The share control is inert and opens no sharing sheet; the sign control points at the signature panel anchor. Nothing else stands in the bar: no logo lockup, no navigation menu, no search and no social icons.

## Hero

The hero is a full-width dark water panel, its ground a gradient sinking from the deep teal-green page colour into a slightly lighter teal, as if looking down into a fjord. Across it, the campaign title "Shut the Open Pens" is set in the huge rounded display face in pale mint, on a single line, so large that the first and last letters are cropped by the edges of the viewport; the title must overflow and be clipped, never wrapped or shrunk to fit. Beneath the title, a centred subheading in cream reads, in the campaign's fictional voice, that this is a call to end open-pen salmon farming so wild fish, fjords and coastal towns get a fair chance to recover. Below that stands the petition call to action: a pale aqua pill with dark teal lettering, letter-spaced, reading "READ THE PETITION", pointing at the appeal section further down the page.

Directly beneath the call to action, still inside the hero, sits the signature panel described in the next section, so a convinced reader can sign without scrolling. No separate reveal timing was recorded for the title or the hero text in rendered capture beyond the small block reveal described in the motion table, and no parallax timing was measured; present the title, subheading and call to action fully opaque and readable from the start, including with scripting disabled. A gentle photographic quality is suggested only by the gradient and by placeholder labelling where imagery belongs; do not animate the water.

## Signature panel

A centred bright panel with generously rounded corners, at most about 460 px wide, stands out sharply against the dark hero. At its top, a counter row reads "Signatures" at the left and "12,480 / 20,000" at the right in dark teal. Beneath the counter, a rounded progress track in soft grey holds a pale aqua fill showing roughly three-fifths of the goal reached. The fill's width eases at the measured 500 ms ease-in-out timing when it first appears; it does not count up, pulse or refill afterwards.

Below the track stand the field shapes of the petition form, rendered as static inert panels rather than working inputs: two side-by-side rounded field shapes labelled "Given name" and "Family name", then a full-width field shape labelled "Email address". A short line of small grey text beneath them says, in the campaign's fictional voice, that signing means accepting the privacy terms for this signature. The panel closes with a large sign button: a full-width muted-teal rounded block with the word "Sign" set large and bold in pale mint. On hover or keyboard focus, the button shifts colour — its background lightens toward pale aqua and its lettering darkens toward deep teal — at the measured 300 ms ease timing. Pressing it submits nothing, shows no success message and navigates nowhere; the panel is a representation of a petition form, not a working one. Field-shape border colour, checkbox and success-message timings exist in the reference stylesheet but belong to a working embedded form that this page does not reproduce, so the static panel builds none of them.

## Wild salmon and the three threats

A centred section opens with the heading "Wild salmon are running out of time" in pale mint display type. A short cream paragraph explains, in the campaign's fictional voice, that numbers have fallen to a historic low, that coming generations may never meet this fish in its home rivers, and that most of the pressure traces back to one practice: raising farmed salmon in open nets along the coast.

Beneath the paragraph stand three threat cards in a row, each a muted-teal rounded panel with a pale aqua heading and a short cream explanation:

- "Sea lice" — parasites bred in dense pens drift out on the current and attach to wild fish passing by, often with fatal results for the young fish.
- "Escapes" — farmed fish that break out of torn nets mix with wild stocks and dilute the genetic makeup each river has shaped over thousands of years.
- "Diseases" — infections move freely between farmed and wild fish wherever the two share the same water, in both directions.

The cards are static text. They do not flip, expand, tilt or link anywhere, and no hover or reveal timing was recorded for them; keep them still and fully readable. On narrow screens the three cards stack into a single column, as described under Responsive.

## Historic low and warming climate

Below the threat cards stands a wide photographic placeholder panel with rounded corners, layered in underwater blue-green tones and labelled "Placeholder: underwater photograph of a wild salmon holding in dark green current above a gravel riverbed". Beneath it, a cream paragraph explains that a warming climate sharpens every one of the three pressures, and that in a recent summer dozens of well-known salmon rivers were shut to fishing altogether because too few fish returned. The panel is a labelled placeholder only; it carries no caption, no credit line, no play button and no motion. No reveal or parallax timing was recorded for the photographic sections, so the panel and paragraph rest in their final state from the start.

## Half measures and zero emissions

A section heading reads "Half measures will not do". A short paragraph argues, in the campaign's fictional voice, that trimming the damage is not the same as ending it, and that the campaign asks for pens that release nothing at all into the surrounding sea — not less lice, not fewer escapes, but none.

A second heading in the same section reads "Zero emissions". The paragraph beneath it sets out what sealed, emission-free pens would change: wild salmon and sea trout would be shielded from lice, escapes and disease; farmed fish would be spared harsh delousing treatments; and waste would be gathered instead of scattered across the seabed, turning sludge into a resource such as biogas. Keep the two headings and their paragraphs as plain centred text on the dark ground. There is no diagram, no comparison table, no before-and-after slider and no statistic counter in this section, and no motion was recorded for it.

## Appeal to decision-makers

A section heading reads "To the Decision-Makers". A cream paragraph addresses them directly, in the campaign's fictional voice: new aquaculture rules are being written now; make the shift to closed, emission-free pens happen soon, or wild salmon slide toward extinction on your watch. Beneath the paragraph stands a second petition call to action, a muted-teal pill reading "READ THE PETITION", pointing back at the signature panel anchor. The appeal is deliberately short — one heading, one paragraph, one pill — and rests in its final state with no recorded motion of its own. Links inside body text elsewhere on the page shift colour on hover at the measured 400 ms timing described in the motion table; this pill may share that colour shift, but nothing slides, scales or lifts.

## Mayor endorsements

A section heading reads "Backed by local mayors". An introductory paragraph explains that leaders of coastal municipalities living alongside open pens have put their names to the demand, speaking for themselves rather than for their councils. Beneath it, twelve endorsement entries stand in a multi-column grid. Each entry is a quiet rounded panel with a translucent teal border, holding the mayor's name in bold cream and, beneath it, a small monospace line in pale aqua giving the party list and municipality. There are no portrait photographs, no quote text and no links in the grid; the names themselves are the endorsement. The twelve fictional entries are:

- Ingrid Voss — (Harbour Party) Skarvik
- Tomas Lindqvist — (Harbour Party) Brennholm
- Maren Solberg — (Valley List) Orkdal Fjord
- Petter Aasheim — (Coast Union) Rennevik
- Hugo Bergstrom — (Coast Union) Surnvik
- Ylva Strand — (Green Shore) Raumvik
- Bjarne Viklund — (North List) Lindesvik
- Sigrid Rekdal — (Coast Union) Stadland
- Elsa Halvorsen — (Valley List) Oppvik
- Martin Nystrom — (Harbour Party) Malsvik
- Sander Myhre — (Coast Union) Tanvik
- Eli Arnesen — (Coast Union) Stjordvik

Beneath the grid, a single line of body text invites the reader to read more about the condition of wild river salmon in the scientists' report, with the words "Read more" as an in-page link that leads nowhere beyond this page. The grid entries are static; no hover lift, reveal stagger or sorting control was recorded for them. On narrow screens the grid collapses to fewer columns and finally one, as described under Responsive.

## Supporting organisations ticker

Below the endorsements, the supporting organisations are shown not as a static grid but as slow horizontal ticker rows of logo panels drifting steadily leftward, looping forever. Each row is a list of flat muted-teal rounded panels, each carrying a labelled placeholder for one fictional organisation's logo: "Placeholder: North River Alliance logo", "Placeholder: Fjord Watch logo", "Placeholder: Wild Water Trust logo", "Placeholder: Coastal Anglers Union logo", "Placeholder: Salmon Rivers Society logo", "Placeholder: Clean Coast Collective logo", "Placeholder: River Guardians logo", "Placeholder: Open Sea Foundation logo", "Placeholder: Trout and Salmon Fund logo", "Placeholder: Shoreline Alliance logo", "Placeholder: Cold Water Initiative logo" and "Placeholder: Estuary Protection Group logo". The panels are quiet — pale marks on muted teal, no colour logos, no links.

The drift is the page's signature ambient motion and it is very slow: on desktop, three ticker rows loop with periods of roughly 145 to 161 seconds each, at slightly different speeds so the rows never march in step; on mobile, the same logos are split across five shorter rows looping in roughly 44 to 70 seconds each. The movement is linear, constant and endless, sampled in rendered capture as a steady leftward translation with opacity unchanged. Duplicate each row's panels so the loop is seamless, clip the rows at the page edges, and never let them cause horizontal scrolling. The ticker does not pause on hover in any recorded behaviour, carries no controls, and under reduced-motion preferences it stops in place with every logo still readable.

## Closing call to action

The page closes its argument with a centred closing section. A heading reads "Sign Petition", a short cream paragraph asks the reader to add their name and share the campaign with people who care about the coast, and an outlined ghost pill reading "SHARE" stands beneath it, matching the sticky share control in the top bar. The share pill is inert and opens no sharing sheet. There is no second signature form here; a reader who wants to sign returns to the panel in the hero via the sticky sign control. No motion was recorded for the closing section beyond the shared link and pill hover behaviour.

## Privacy summary

Beneath the closing call to action, separated by a hairline teal border, a quieter section headed "Privacy Policy" summarises how signatures are handled, in the campaign's fictional voice: signatures are gathered to show decision-makers the breadth of support; names and contact details are used only for that purpose, kept while the campaign runs, never sold on, and deleted once the signatures are handed over or consent is withdrawn; anyone may ask to see, correct or erase their own details by writing to hello@shut-the-open-pens.example. This is a summary section on the same page, not a separate legal page, and it contains no form, no toggles and no expandable clauses. It rests in its final state with no recorded motion.

## Footer

A footer row, separated from the page by a hairline teal border, carries small pale aqua text in a wrapping row: the campaign name "Shut the Open Pens"; a website credit reading "Website: Fjordlight Studio"; a "Privacy Policy" link pointing at the privacy summary anchor; a "Home" link pointing at the top of the page; the contact address hello@shut-the-open-pens.example; and a sender line reading "Sender: North River Alliance". Nothing else stands in the footer: no social icons, no legal registration numbers, no copyright year block beyond the credit line, and no back-to-top button. Footer links share the measured body-link colour shift on hover.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. The desktop rendered capture at 1440 by 900 recorded 32 started animations and the mobile capture at 390 by 844 recorded 14 started animations; the page measured about 12077 px tall on desktop and about 11307 px tall on mobile. The headline findings: the page's ambient motion is a set of endlessly looping horizontal ticker lists drifting left at a constant linear pace — three rows on desktop with periods of about 145333 ms, 146667 ms and 161333 ms, five rows on mobile with periods of about 43600 ms, 47600 ms, 47600 ms, 69400 ms and 70000 ms, sampled translating steadily leftward with opacity unchanged; around that, desktop links soften in opacity toward about 0.8 over 1250 ms with a spring-like sampled easing, body links shift colour over 400 ms, one small content block fades in while rising about 6 px over 400 ms with a spring-like overshoot, the signature progress fill eases its width over 500 ms, and the sign button shifts colour over 300 ms. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Auto, looping | Supporting-organisation ticker rows, desktop (three rows) | Logo panels drift steadily leftward in a seamless endless loop, each row at its own very slow constant speed, opacity unchanged | about 145333 ms, 146667 ms and 161333 ms per loop, infinite | linear |
| Auto, looping | Supporting-organisation ticker rows, mobile (five rows) | Same leftward endless drift, split across more, shorter rows | about 43600 ms, 47600 ms, 47600 ms, 69400 ms and 70000 ms per loop, infinite | linear |
| Hover / focus | Links, desktop | Opacity softens from full toward about 0.8 while hovered and returns on leave, sixteen instances recorded | 1250 ms | spring-like sampled easing, fast start settling gently |
| Hover / focus | Body-text links, both viewports | Text colour shifts between its resting and hover colours | 400 ms | cubic-bezier(0.12, 0.23, 0.5, 1) |
| Load / scroll into view | One small content block | Fades from transparent to full while rising about 6 px into place, recorded once at each viewport | 400 ms | spring-like sampled easing with a slight overshoot |
| Load | Signature progress fill | Width eases from empty to its resting proportion of the track | 500 ms | ease-in-out |
| Hover / focus | Sign button in the signature panel | Background lightens toward pale aqua and lettering darkens toward deep teal, measured in the stylesheet | 300 ms | ease |
| Scroll | Sticky share and sign controls | Stay pinned at the top of the viewport and follow the scroll; layout behaviour with no timed motion | not recorded | not recorded |
| Scroll | Cropped campaign title and photographic panels | No reveal or parallax timing recorded in rendered capture or stylesheet; present in final state | not recorded | not recorded |
| Load | Hero title, subheading and petition call to action | No separate reveal timing recorded; present fully readable | not recorded | not recorded |
| Hover | Threat cards, mayor entries, logo panels | No hover motion recorded; entries rest still | not recorded | not recorded |
| Click | Share controls, language label, sign button | No sheet, menu, submission or success state recorded; controls are inert | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured, and the page stayed a single long dark column at both sizes, about 12077 px tall on desktop and about 11307 px tall on mobile. The reference stylesheet carries breakpoint steps at phone, tablet, desktop and wide sizes, with an additional narrow step inside the signature panel. The clearest measured difference is the supporting-organisation ticker: three slow rows on desktop become five shorter, faster rows on mobile, so keep the endless linear drift at both sizes and re-split the logos rather than shrinking one row. The desktop link-opacity softening naturally did not appear in the touch-sized capture, where the body-link colour shift, the small block reveal, the progress fill and the ticker were the recorded motion; never rely on hover alone to reveal content.

On narrow screens, stack the three threat cards in a single column, collapse the mayor grid to fewer columns and finally one, let the signature panel fill the available width with its two name field shapes stacking if space runs out, keep the sticky share and sign controls pinned and reachable by touch, and let the cropped title overflow and clip exactly as it does on desktop rather than wrapping. The footer row wraps onto several lines. Exact layout claims beyond the two captured viewports were not verified, so choose conservative breakpoints that preserve this hierarchy, keep every control reachable by keyboard and touch, and never allow horizontal scrolling — the ticker rows and cropped title must be clipped by their containers.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge or chat widget anywhere.
- No real photography, video, audio, logos or external media; labelled placeholder panels and text only.
- No working form, input, search box, checkout or payment field anywhere on the page; the signature panel is static and inert and its sign button submits nothing.
- No donation flow, shop, blog, news feed, comment area, member login or second page; navigation is in-page anchors and the contact address ends in .example.
- No portrait photographs or quote text in the mayor grid; names, party lists and municipalities only.
- No working language menu or sharing sheet; the language label and share controls are inert.
- No diagram, comparison table, statistic counter, carousel, accordion, tabs or dropdown anywhere.
- No invented timing for anything marked not recorded, and no parallax on the title or photographic panels.

## Build

One self-contained page with semantic landmarks: a top bar holding the language label and the sticky share and sign controls, a header hero holding the cropped title, subheading, petition call to action and signature panel, a main element holding the threats, climate, demand, benefits, appeal, endorsements, ticker, closing and privacy sections in that order, and a footer row. Named colours only, with no hex values anywhere; transform and opacity for the ticker drift and block reveal, colour transitions for links and the sign button, and a width transition for the progress fill, all at exactly the measured durations and easings in the motion table: endless linear ticker loops at the recorded desktop and mobile periods, 1250 ms spring-like link opacity softening on desktop, 400 ms body-link colour shift, 400 ms spring-like block rise-and-fade, 500 ms ease-in-out progress fill and 300 ms ease sign-button colour shift. Duplicate ticker panels for a seamless loop and clip every row. Keep the full campaign title readable by assistive technology even though it is visually cropped, give every placeholder panel a text alternative, keep every link and control keyboard reachable with a visible focus outline, and leave the page complete and readable if no animation ever runs.

## Verify

Check the finished page against this prompt: a top bar with an "English" label and sticky outlined "SHARE" and filled "Sign Petition" pills that follow the scroll; a hero with the fictional campaign title huge, single-line and cropped at both edges over a dark water gradient, a cream subheading and a pale aqua "READ THE PETITION" pill; a bright signature panel with a "Signatures" counter, a progress fill easing over 500 ms, three inert field shapes, a privacy line and a large "Sign" button shifting colour over 300 ms on hover; a wild-salmon section with three static threat cards for sea lice, escapes and diseases; a photographic placeholder panel and a warming-climate paragraph; "Half measures will not do" and "Zero emissions" headings with their paragraphs; a "To the Decision-Makers" appeal with a second petition pill; twelve fictional mayor entries with party list and municipality in monospace lines and no portraits or quotes; a "Read more" report line; supporting-organisation logo placeholders drifting left in endless linear ticker rows, three slow rows on desktop and five shorter rows on mobile; a closing "Sign Petition" section with an inert "SHARE" pill; a "Privacy Policy" summary section; a footer with campaign name, fictional website credit, privacy and home links, a .example contact address and a fictional sender line; desktop links softening in opacity over 1250 ms and body links shifting colour over 400 ms; one small block rising about 6 px and fading in over 400 ms; named colours only with no hex values; no external media, no real organisation, people or place names, and no addresses other than .example; and reduced-motion mode stopping the ticker and showing everything settled, opaque and still.
