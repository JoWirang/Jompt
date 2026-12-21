---
title: Tenmark — A Complete Startup Identity in Ten Working Days
sourceUrl: https://www.logopoint.co/
siteType: Agency & Studio
author: tole
tags: brand identity, design sprint, dark theme, startup branding, case study
---

# Tenmark — A Complete Startup Identity in Ten Working Days

## Role

You are a senior front-end engineer and visual designer rebuilding a single dark marketing page for a fictional brand-identity studio called Tenmark. The studio sells one fixed-scope offer to young companies: a naming-and-identity sprint that runs for ten working days and ends with a plan, a logo mark, a visual identity, and a complete identity kit the client can use without hiring an in-house designer. You work from this specification alone. You do not fetch, copy, or imitate any real company's branding, name, logo, wordmark, client list, project names, testimonials, prices, or copy. Every brand, project, person, figure, and quotation in the build is invented for this fictional studio or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static or generic treatment instead and leave the timing unclaimed.

## Goal

Build one self-contained page that feels calm, expensive, and quietly confident: a near-black page surface with off-white text, muted grey secondary text, pale warm-grey panels, and one warm coral accent used sparingly. A slim dark header carries the wordmark, two navigation links, a small availability note, and a pill-shaped call-to-action. Below it, a centred hero pairs a small abstract mark panel with a very large plain-sans headline about getting a complete identity in ten days. A sideways selected-work strip of tall project cards follows, then a statement section with a day ruler running from kickoff to handover, a four-card work grid, a five-row question-and-answer list, a large centred testimonial, a client-figures line above a row of client wordmarks, a long-form case-study chapter for one fictional property client, and finally a large launch panel above a slim legal footer. The mood is that of a small senior studio that has done this many times: big type, generous vertical spacing, almost no decoration beyond the work itself, and no pricing table, no team grid, and no blog competing with the single offer. Motion, where it exists, is slow and ambient — the work strip drifts sideways, sections ease in as they enter the viewport — and nothing bounces, flashes, or gates the page.

## Rules

- Fictionalise everything: the studio is Tenmark. Do not name any real studio, client, project, person, place, social platform, or product. Generic words such as "brand identity", "design sprint", "identity kit", "case study", and "selected work" are fine.
- One page only: the studio homepage with one embedded case-study chapter near the end. Do not build separate work, process, about, pricing, team, or blog pages, and do not build a working booking flow, checkout, or contact form.
- No cookie or consent banner of any kind, in any language. No announcement bar, splash screen, percentage counter, or enter gate. The only load treatment is a plain dark surface overlay that fades out on the timing in §8A; it carries no text, logo, or progress indicator and never blocks reading once faded.
- No real photography, logos, or wordmark artwork. The studio mark, project imagery, client wordmarks, avatar, and case-study artwork are all labelled placeholder media boxes or plain text set in the page's own type. Never hotlink an image and never embed an external video; there is no playable video, canvas animation, or iframe anywhere on the page.
- All links are inert placeholders pointing at example destinations such as `https://tenmark.example/` paths or `#` anchors within the page. Any contact detail uses `.example` domains only, for example `hello@tenmark.example`.
- Use only the measured hex values listed in §1 for brand colour. Do not invent additional brand hexes and present them as measured; secondary tones may be derived by opacity over the listed colours, and the warm tones inside placeholder artwork are described in words.
- Typography is described by character, not by proprietary family name: a plain neutral grotesque sans for headings and body text, and a fixed-width mono face for small labels, day markers, and code-like details, both from system or open font stacks.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or uses an obviously generic treatment; do not fabricate millisecond values for it.
- Respect `prefers-reduced-motion`: with it set, the work strip stops drifting, section reveals do not run, and all content is simply visible and still.

## §1 Palette and type

The page is dark throughout. The measured palette is deliberately small — six values carry the whole interface:

- Near-black page surface `#151617` — the base background of the page and hero.
- Slightly lifted dark surface `#1d1e20` — header bar, footer launch panel, and raised dark panels sitting on the page surface.
- Off-white `#f8f7f5` — primary text, headings, and the light pill call-to-action background.
- Muted grey `#8a8f94` — secondary text, captions, sector labels, and legal links.
- Pale warm grey `#e4e3e0` — light card panels and placeholder media fills that need to read as paper against the dark page.
- Warm coral `#ff8a7a` — the single accent: small markers, the day-ruler progress line, emphasis words, and tiny highlights. Use it sparingly; most of the page is black, off-white, and grey.

Inside placeholder artwork only, warm terracotta, soft sky blue, and mid brown tones may appear as flat colour fields described in words; they are imagery tones, not interface colours, and no measured hex is claimed for them. Hairlines and dividers are the off-white or muted grey at low opacity over the dark surfaces. Text on pale panels is the near-black; text on the dark surfaces is off-white with muted grey for anything secondary.

Type is a plain neutral grotesque sans throughout, heavy in weight for headings and regular for body copy, with a fixed-width mono face reserved for small labels and markers. Measured sizes: display headings 80px on desktop stepping down through 64px and 48px to 34px at narrow widths; page titles 56px to 40px; the statement heading 56px to 30px; section headings 44px to 30px; the testimonial quote 44px to 26px; smaller headings 36px to 24px; lead text 18px to 16px; body text 17px on desktop and 16px at narrow widths; interface text 16px; small text 14px; caption and mono detail 13px; uppercase labels 11px with wide letter-spacing. Line-height is tight for display type, around 1.0 to 1.2, and generous for body copy at 1.6. Headings are sentence case, never shouty capitals, except the small mono labels which are uppercase.

Corners are soft: pill-shaped controls at a 999px radius, cards at 24px on desktop stepping to 16px and then 12px at narrower widths, large panels at 32px stepping to 24px and 16px, small fields at 12px to 16px, and circular dots and avatars at 50%. Layout is a single centred column with generous vertical spacing between sections and a comfortable maximum content width; nothing is edge-to-edge except the dark background itself and the sideways work strip, which bleeds to the viewport edges.

## §2 Header

A slim dark bar in the lifted surface colour, sitting at the top of the page. On the left, the wordmark "Tenmark" set as plain text in the grotesque sans at a modest size, preceded by a small square placeholder media box labelled as the studio mark — an abstract geometric mark, never a copied logo. In the middle or right of centre, two quiet navigation links, "Work" and "Method", in off-white at interface size. On the right, a small muted availability note along the lines of "Four places left for next month", followed by a pill-shaped off-white call-to-action button with near-black text reading "Book your sprint". The button is inert; it points at an example destination and starts no flow. The header is compact, roughly one line tall, with no border heavier than a hairline at low opacity. On narrow screens the navigation links and availability note collapse behind a simple menu button that opens a full-width dark sheet repeating the two links, the availability note, a copyright line, and the legal links; the sheet is presentational and its links are inert.

## §3 Hero

A centred hero on the near-black surface with very generous space above and below. At its centre, a small square placeholder media box, about 200px across, labelled as the studio's abstract mark artwork — flat colour fields in the palette, no lettering. Below it, the page's single top-level heading in the display size, heavy weight, tight line-height, split across two lines in the spirit of "A complete brand identity for young companies, ready in ten days." Keep it to two balanced lines on desktop, centred, off-white, with no gradient text and no outline treatment. Under the heading, one quiet line of muted text states the commercial shape of the offer in invented figures, along the lines of "One flat fee of $2,850 — ten working days, start to handover." There is no email field, no secondary button, and no scroll cue in the hero; the selected-work strip follows directly and provides the visual energy.

## §4 Selected-work strip

Immediately below the hero, a horizontal strip of tall project cards that bleeds to both viewport edges and drifts slowly sideways in a continuous loop. The strip holds eight fictional projects, each shown as a tall card with large rounded corners: a labelled placeholder media box filling most of the card, the project name in off-white below or overlaid at the card's lower edge, and its sector in small muted mono uppercase. The eight invented projects and sectors are: Halden and Vale (property), Fernlight (climate technology), Juniper Pay (fintech), Orison (artificial intelligence), Lumen Skin (skincare), Ashford Mutual (finance), Waypoint (career technology), and Kindred Roast (coffee). Card artwork placeholders use flat fields from the palette plus the word-described warm tones, varied per card so the strip reads as a row of distinct identities rather than eight copies of one panel. The strip is labelled for assistive technology as selected work that scrolls sideways, it can be scrolled manually, and it pauses under reduced-motion settings. The cards are inert placeholders; they do not navigate anywhere. The strip's drift is script-driven and width-dependent: a rendered pass measured about 45000ms on desktop and about 12188ms on a narrow screen, linear throughout — see §8A. Recompute the pass from track width so the speed, not the raw duration, stays constant.

## §5 Statement and day ruler

A statement section introduced by a small uppercase mono label in the accent or muted grey, along the lines of "The ten-day identity sprint". Below the label, two short statement lines at statement-heading size, in the spirit of "Markets move quickly." and "Your brand should keep up." Then one paragraph of body copy, narrower than the full column, explaining in paraphrase that the sprint delivers the positioning plan, the logo mark, and a complete identity kit — stationery, templates, guidelines, and launch assets — inside ten working days, with one senior team and no hand-offs. Beneath the paragraph sits the day ruler: a thin horizontal track with ten tick marks, a coral progress line, and two mono labels, "Day 1 · Kickoff" at the left end and "Day 10 · Handover" at the right end. When the section enters the viewport the ruler fills and its ticks rise on the measured timings in §8A, then rests in its finished state; it does not count, loop, or respond to input, and with reduced motion it is simply present finished. Keep the whole section left-aligned within the centred column, with the label, statements, paragraph, and ruler stacked in that order and generous space between them.

## §6 Work grid

A work section headed by a single large word, "Work", at section-heading size, with a quiet "All work" link at the right of the heading row pointing at an example destination. Below, four large project cards in a two-by-two grid on desktop, stacking to one column on narrow screens. The four projects are Halden and Vale, Fernlight, Juniper Pay, and Kindred Roast — the same invented names as in the strip, so the page reads as one coherent client list. Each card is a large rounded placeholder media box with the project name and sector beneath it in the same treatment as the strip cards, only bigger and still. There is no video on hover and no playable media of any kind; if a hover treatment is used at all it is the measured image transform in §8A, applied to the placeholder panel. The cards are inert and lead nowhere; the case-study chapter in §10 is where one project is explored in depth.

## §7 Questions and answers

A question-and-answer section headed by a large two-sentence heading in the spirit of "On day one you have an idea. On day ten you have a brand people remember." with "Day 1" and "Day 10" markers in small mono type near the heading. Below it, five rows separated by hairlines. Each row holds a question in the grotesque sans at a size between body and heading, a small circular arrow badge at the right of the question, and an answer paragraph in muted body text. The five invented questions cover, in order: what the client needs to prepare before kickoff; who actually does the work; what happens if the first direction misses; what files and guidelines are handed over at the end; and how the identity stays consistent when the client's own team — or automated tools — produce new material later. Answers are two to three sentences each, plain-spoken and specific, mentioning invented details such as a single feedback round on day four and a handover call on day ten. The rows are fully expanded text; there is no accordion behaviour and no row cycling. On entry each row plays the measured entrance in §8A — question, answer, and arrow badge arriving in stagger, the badge's inner sphere turning once — then rests. Nothing in this section is interactive.

## §8 Testimonial and client strip

A testimonial block, centred, opening with a small quote-bars glyph in the accent colour. The quotation is set at quote size, heavy enough to read as a statement, in the spirit of "Delivery was quick, communication was effortless, and the quality of the work was excellent." with the words for quick, effortless, and excellent emphasised. Beneath it, a small circular avatar placeholder beside an invented attribution: a first name and a role at one of the fictional client companies, for example "Marta — Founder, Juniper Pay". No star rating, no logos row inside the quote block, and no carousel of further testimonials.

Below the testimonial, a client strip: one centred figures line in invented numbers, along the lines of "96 clients across 64 countries, over eight years of practice", with the numbers set heavier than the surrounding words. Under the figures, a single row of nine client wordmarks set as plain text in varied weights and cases of the page's own type — the eight project names from §4 plus one more invented name, Brightloop — in muted grey, evenly spaced, wrapping on narrow screens. They are text stand-ins, not copied logo artwork, and the row is static; it does not scroll, drift, or fade. The only drifting track on the page is the selected-work strip in §4.

## §9 Case-study chapter

A long-form case-study chapter for the fictional property client Halden and Vale, presented as a single column of full-width placeholder artwork panels with short text blocks between them, still on the near-black page. It opens with a wide hero placeholder panel, then the project name as a large heading, a one-line subtitle about giving a property-reporting service an identity with old-world manners, and a small meta table: client, industry (property), year, and services (identity, printed reports, stationery, website, and app). An intro paragraph and an inert call-to-action button follow.

Four short chapters follow, each with a section heading and one or two paraphrased paragraphs: the problem — an expensive house can arrive with hundreds of pages of paperwork and the decisive detail is often buried deep inside; the concept — a looped initial inside a double oval, a light serif name treatment described in words, landscape-painting tones of warm brown, terracotta, and soft sky blue, and a checked frame borrowed from old ledger books; the printed report — a numbered dossier in which every finding carries a clear, ask, or flag marker, with the same system running across invitations, postcards, and business cards; and the product — an app that answers questions about a property with page citations, and a website that asks for one listing link and reads the estate before a bid is placed. Invented figures may appear in the copy, such as a 412-page report or a finding on page 37, clearly part of the fictional story.

Between and after the chapter texts, a sequence of labelled placeholder artwork panels shows the identity in use: a card over a river landscape, a card on a silver tray, stacked report folders, a dossier cover, a report in a paper sleeve, a string-tie envelope, viewing tags, a gold-letter cover, a stamp-edged card, framed posters, business cards, a dark cover with a gold mark, a phone conversation about a pool house, progress-bar cards, and a cream cover on blue. Each panel is a flat colour field with a short label; none is a real photograph and none carries real text beyond its label. The chapter closes with a call-to-action block asking whether the reader wants an identity like this one, restating the sprint, the invented flat fee, and the ten working days, with an inert button, and a previous/next row naming two other fictional projects with their sectors.

## §10 Footer launch panel

The page ends with a large launch panel in the lifted dark surface, generously padded, with the largest corner radius on the page. Inside, a large heading in the spirit of "Ready to launch your brand?" and one very large pill-shaped button, off-white with near-black text, reading along the lines of "Start the sprint", with a small arrow glyph. The panel is a single calm call-to-action, not a form: no fields, no email capture, no countdown. Below the panel, a slim legal row: a copyright line for the fictional studio with the current year, and three quiet muted links — Terms, Privacy, Cookies — pointing at example destinations. There is no newsletter signup, no social icon row, no address block, and no sitemap footer.

## §8A Motion Table

Motion is restrained but richer than it first looks: the strip, ruler, and question rows all animate on entry. Timings below are rendered observations from capture at desktop and narrow viewports or measured stylesheet values; anything without a measured value is marked not recorded and must not be given an invented millisecond figure.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Selected-work strip drifts sideways and loops | Page load, continuous | Work strip track | about 45000ms per pass on desktop, about 12188ms on a narrow screen | 0ms | linear | Rendered track animation at both captured viewports; the pass duration is width-derived and varied slightly as the track was re-measured during capture, so build constant speed from track width rather than a fixed duration. Paused under reduced motion. |
| 2 | Sections ease in on scroll | Scroll into view | Page sections | 250ms opacity, 450ms clip-path | not recorded | ease-out / page curve | Measured stylesheet reveal rule; the exact trigger state was not pinned down, so content must also be fully visible without scripting. |
| 3 | Hero heading appears | Page load | Hero heading lines | not recorded | not recorded | not recorded | No distinct heading animation was isolated in rendered capture; render the heading present, or with an obviously generic fade that claims no timing. |
| 4 | Studio mark artwork | Page load | Mark placeholder panels | not recorded | not recorded | not recorded | The mark is a static placeholder in this build; no canvas motion is reproduced. |
| 5 | Question rows enter in stagger | Scroll into view | Five Q&A rows: question, answer, arrow badge | question 450ms, answer 450ms, badge entrance 450ms, badge light 900ms, badge sphere turn 1100ms | question 100ms + 140ms per row, answer 300ms + 140ms per row, badge 100ms + 140ms per row, sphere 160ms + 140ms per row | ease-out, sphere on a globe curve cubic-bezier(0.3, 0.7, 0.2, 1) | Rendered at both captured viewports, all five rows. Rows rest fully expanded; no cycling or accordion. |
| 6 | Day ruler fills, ticks and labels rise | Scroll into view | Ruler track, tick marks, day labels | fill 900ms, each tick 450ms, each label 450ms | fill 100ms, ticks from 100ms in 50ms steps on desktop and 100ms steps on narrow screens to 1000ms, labels 150ms and 1050ms | fill linear, ticks and labels ease-out | Rendered at both captured viewports. Rests finished; no loop. |
| 7 | Plain dark overlay fades out | Page load | Full-page surface overlay | 450ms | 2600ms | not recorded | Rendered on desktop capture. The overlay carries no text or indicator; content beneath must be complete without it, and under reduced motion it does not appear. |
| 8 | Navigation transitions | Navigation | Page change | not recorded | not recorded | not recorded | Single page; no navigation transition is built. |
| 9 | Work-card artwork transform | Hover | Strip and grid card panels | 450ms | 0ms | ease-out | Measured stylesheet transform transition, rendered repeatedly during hover capture; apply to the placeholder panel only, with no video. Card images also settle from a slight scale on load. |
| 10 | Header link colour change | Hover | Navigation links | 160ms | 0ms | ease-out | Measured stylesheet colour/background transition. |
| 11 | Footer launch panel background change | Hover | Launch panel | 700ms | 0ms | ease-out | Measured stylesheet background-colour transition. |
| 12 | Mobile menu sheet | Menu button | Menu sheet and its links | 350ms | 80ms to 300ms staggered | ease-out / standard curve | Measured stylesheet opacity and clip-path transition with staggered link delays. |

General motion character, from measured stylesheet aliases: hover changes run at 160ms ease-out, fades at 250ms ease-out, reveals at 450ms, moves at 450ms on a symmetric move curve, and long moves at 900ms. These aliases describe the site's tempo; they do not license inventing timings for rows marked not recorded. Under `prefers-reduced-motion`, the strip drift and section reveals stop and everything is simply present.

## Responsive

Two measured breakpoints structure the layout: 1200px and 768px. Above 1200px the full desktop treatment applies — display type at 80px, cards at a 24px radius, panels at 32px, the work grid two by two, and the header showing links, availability note, and call-to-action in one row. Between 768px and 1200px, display type steps down through 64px and 48px, titles and statement headings shrink, and card and panel radii step to their middle values. Below 768px the layout becomes a single column: display type at 34px, section headings at 30px, the quote at 26px, body text at 16px, card radius 12px to 16px, the work grid stacked, the client wordmarks wrapping, and the header collapsing to wordmark, call-to-action, and a menu button opening the sheet described in §2. The work strip remains a sideways-scrolling row at every width, with cards narrowing rather than stacking. Hover treatments apply only where hover exists. Both a desktop viewport (1440 by 900) and a narrow viewport (390 by 844) were captured for motion: the strip pass, ruler, and question-row entrances render at both widths, the ruler ticks step more coarsely on the narrow screen, and a menu button is present in the narrow header. The narrow layout itself is built from the measured breakpoints and size changes, and no claim is made beyond that.

## What does not exist

- No cookie or consent banner, in any language, and no privacy pop-up of any kind. The plain load overlay in §8A carries no text and is not a consent or loader screen.
- No pricing table, tier comparison, or checkout; the single flat fee appears only as a line of text.
- No contact form, booking calendar, email capture, or newsletter signup anywhere on the page.
- No team grid, about section, blog, news list, or careers block.
- No playable video, canvas animation, iframe, map, or embedded social feed.
- No accordion behaviour in the questions section and no testimonial carousel.
- No social media icon row, address block, or sitemap footer.
- No light mode or theme toggle; the page is dark at every width.
- No real client logos, photographs, names, figures, or quotations; everything is fictional or a labelled placeholder.

## Build

Build a single self-contained page with inline styles and, at most, a small amount of inline script for the strip drift, section reveals, and mobile menu sheet. No external resources, no web fonts fetched from a network, no images loaded from anywhere, and no audio or video playback. Use a generic grotesque sans stack and a generic mono stack. Use only the six measured hex values in §1 for interface colour; placeholder artwork uses flat fields from that palette plus the word-described warm tones. Every image-like element is a labelled placeholder media box with a short descriptive label and appropriate alternative text treatment; decorative placeholders are hidden from assistive technology. Links point at example destinations or in-page anchors and are inert. The heading outline is one top-level heading in the hero, section headings below it, and the case-study chapter nested under its own heading. Content must be fully visible and readable with scripting disabled: reveals may enhance, never gate. Honour `prefers-reduced-motion` by stopping the strip drift and reveals.

## Verify

- The header shows the fictional wordmark, two links, an availability note, and one pill call-to-action; below 768px the menu sheet opens and closes.
- The hero heading is the only top-level heading, set at display size, with the flat-fee line beneath it and no form or secondary button.
- The work strip shows the eight fictional projects with sectors, drifts slowly, can be scrolled sideways, and stops under reduced motion.
- The statement section shows the label, two statement lines, one paragraph, and the day ruler with both day labels, filling and ticking in on entry per §8A and resting finished.
- The work grid shows four large cards; hovering a card panel uses the 450ms transform and nothing plays.
- The five question rows are fully expanded text with arrow badges; they enter on the §8A stagger and then rest — nothing expands, collapses, or cycles.
- The testimonial, invented attribution, figures line, and nine text wordmarks are present and static.
- The case-study chapter reads problem, concept, printed report, product, with labelled placeholder panels between the texts and a closing call-to-action plus previous/next row.
- The footer launch panel and legal row close the page; every link is an example destination or in-page anchor.
- No cookie banner, form, video, canvas, iframe, external image, or real brand, person, project, or price appears anywhere.
- Only the six measured hex values from §1 appear as interface colours, and every timing in the build matches §8A or is honestly unclaimed.
