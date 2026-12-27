---
title: Northlight Honours — Daily Website Awards Gallery
sourceUrl: https://www.cssdesignawards.com
siteType: Art, Culture & Media
author: tole
tags: awards-gallery, editorial, scores, nominees, daily-winner
---

# Northlight Honours — Daily Website Awards Gallery

## Role

You are a front-end developer rebuilding a single-page awards-gallery homepage as a faithful structural replica with entirely fictional branding, people, projects, and copy. Work from this specification alone. The page is not a branding-agency landing page and it is not a portfolio for one studio: it is the front door of a daily website-awards programme, where one featured winner is presented in depth, a small row of fresh nominees is open for public voting, and a longer archive row of previous daily winners follows underneath. That editorial, score-led character must be obvious within the first viewport.

## Goal

Build one self-contained page for the invented programme "Northlight Honours" that reproduces the observed composition: a slim fixed header dissolving into a warm paper background, a large featured-winner hero with an oversized screenshot, a judges-and-scores panel overlapping that screenshot, three nominee cards, nine previous-winner cards, a "More" continuation control, and a quiet one-line footer. Every name, project title, score, date label, and paragraph in the build is invented for this replica. Use placeholder media blocks or locally generated abstract thumbnails in place of real screenshots, and point every link at a reserved example domain such as `https://northlight-honours.example/` or a fragment on the same page.

## Rules

- Fictionalise everything: invented programme name, invented winning project, invented judges, invented nominees, invented scores. No real organisation, person, project, or publication name may appear anywhere in the build.
- Use only the measured palette values listed in §1. Do not introduce additional hex colours, gradients with new stops, or saturated brand accents; the restraint of the palette is the design.
- Describe type by character, not by proprietary family name: one humanist sans-serif family carries the whole page, differentiated only by weight, size, case, and letter-spacing.
- Do not build a consent dialog, newsletter pop-up, chat widget, preloader, or age gate. None of those belong in the replica.
- Do not hotlink external images, fonts, scripts, or stylesheets. Placeholder media must be local, generated, or pure CSS/SVG shapes.
- Keep the page a single document with in-page interactions only: menu overlay, search overlay, hover states, judge tooltips, and vote buttons that update their own state without any network call.
- Respect reduced-motion preferences by disabling the header crossfade and shortening hover transitions when the user requests it.
- Keep all interactive elements keyboard reachable, with visible focus states that use the ink colour rather than a new accent colour.

# Replica Specification

## §1 Palette and type

Measured palette, and the only hex values permitted anywhere in the build:

- Ink: `#282828` — body text, headings, logo mark, button labels, score numerals.
- Paper: `#f1efe9` — page background, fixed header background, fade masks at the right edge of truncated titles.
- Score panel: `#e2ded1` — the deeper warm panel behind the featured winner's vote circles and summary.
- Overlay wash: `#e7e5dd` — used at high opacity for the full-screen menu and search overlays.
- Muted grey: `#8d8c8c` — secondary meta text, dates in card footers, inactive score labels.
- White: `#fff` — judge tooltip surface and small highlights inside vote circles.
- Black: `#000` — used only at low opacity as a hover veil over the featured screenshot.

No other hex value may be added. Tints needed for hairlines, shadows, and veils must be produced with opacity on the colours above, never with new colour stops. The overall impression is warm newsprint: a pale cream ground, near-black ink, and one slightly deeper cream panel. There is no bright accent colour anywhere; emphasis comes from weight, scale, letter-spacing, and the circular score motifs.

Typography is a single humanist sans-serif with open apertures and a friendly, slightly rounded feel, used at weights 400, 600, 700, and 800. Body copy sits at 14px with a comfortable line height. Meta labels, dates, and category lines are 11–12px, uppercase, weight 700–800, with very wide letter-spacing around 0.4em for eyebrow labels and roughly 0.065–0.075em for card titles and subtitles. The featured-winner headline block uses a 25px weight-800 uppercase line for the award date, then the project title at a similar scale, single-line with an ellipsis-style fade mask at the right edge rather than wrapping. Section headings such as the nominees and previous-winners titles are 18–22px, weight 800, uppercase, letter-spacing about 0.05–0.075em, with a large bottom margin near 5.6em so each gallery row breathes. Card titles are 14px uppercase; card meta is 12px; judge names inside tooltips are small and bold with a lighter role line beneath. Score numerals inside the vote circles are large relative to their captions, and the summary score is the single biggest numeral on the page after the hero title.

Layout constants measured from the source: the content container is 1280px wide with 20px side padding, centred. Gallery cards occupy roughly one third of the row minus 60px of gutter, with an inner column capped at 360px and a deep 102px bottom margin between rows. Thumbnails are rectangular screenshots with a 27px gap before the title block. Buttons in the header are text-only, 12px, weight 800, letter-spacing 0.4em, with asymmetric padding that leaves room for a small arrow glyph on the right.

## §2 Fixed header

The header is fixed to the top of the viewport, full width, laid out as a single flex row with three zones: logo at the left, a centred rotating badge, and actions at the right. Its background is the paper colour, and it carries a soft, wide shadow in the same paper colour so content scrolling beneath appears to dissolve into the background rather than sliding under a hard edge. Vertical padding is 17px with 20px side padding on desktop. The page body receives top padding equal to the header height so the hero never hides underneath it.

The left zone holds a compact wordmark: a small geometric monogram followed by the invented programme name in stacked uppercase lines, ink coloured, linking back to the top of the page. The centre zone is a 150px by 75px stage where two badge slides crossfade: one slide shows a laurel-style emblem with the words "Site of the Day", the other shows a circular seal reading "Judges' Choice". Only one slide is visible at a time; the swap is a slow opacity and visibility crossfade described in §8A, repeating on a three-second cycle. The centre stage is hidden on narrow screens. The right zone holds, in order, a hamburger control made of three short ink lines, a magnifier search icon, and a text button labelled "SUBMIT" in the wide-tracked 12px style. The submit button is hidden on small screens, leaving hamburger and search.

Hovering the logo, hamburger, or search icon fades the element's opacity slightly over 200ms ease-in-out; there is no colour change and no underline. The header never shrinks, never gains a border, and never changes background on scroll.

## §3 Menu and search overlays

Activating the hamburger opens a full-screen menu overlay; activating the search icon opens a full-screen search overlay. Both overlays share the same treatment: fixed, covering the viewport, filled with the overlay wash colour at roughly 95 percent opacity, initially hidden with visibility and opacity, and fading in over 300ms ease-in-out with a 250ms transition delay on the closing state so the fade-out completes before the overlay becomes non-interactive. While an overlay is open the page behind it does not scroll, and the scroll position is restored when it closes.

The menu overlay contains a large centred list of invented navigation items — Home, Nominees, Winners, About, Judges, Journal, Contact — set in the wide-tracked uppercase button style at a larger size, stacked with generous spacing, plus a secondary row with "Terms / Privacy" and a repeated "SUBMIT" action, and a login link. A close control marked with a simple "X" sits near the top. The search overlay contains a single large text input with an understated underline, a short prompt label above it, and the same "X" close control. Submitting the search form does nothing beyond preventing navigation; it is a visual replica, not a working search index. Neither overlay contains any consent, subscription, or promotional content.

## §4 Featured winner hero

Below the header, the hero section begins with 60px of top padding and ends with a 60px bottom margin. Its inner wrapper is indented by roughly ten percent of the container width on the left, giving the composition an asymmetric editorial offset. The first element is an eyebrow line in 12px weight-700 uppercase with 0.4em letter-spacing, reading for example "AWARDED 2026 DEC 19" with an invented date. Beneath it, the winning project's invented title appears as a single-line 25px weight-800 heading, truncated with a 40px-wide paper-coloured fade mask at its right edge if it overflows. Under the title, a 13px subtitle line names the invented maker and country, also single-line with the same fade mask, followed by a 12px meta line preceded by a short dash, giving a one-sentence description of the fictional project, for example "A drifting, memory-guided portfolio that can be read awake or floated through in a dream."

The hero's middle band is a flex row. On the left, occupying about two thirds of the width, is the featured screenshot: a large rectangular placeholder image with a soft drop shadow offset down and to the right. Hovering it removes the shadow and lays a black veil at ten percent opacity over the image, both over 200ms ease-in-out. The screenshot overlaps the score panel below it by a negative bottom margin, so the image appears to float in front of the panel. On the right, occupying about one third of the width with left padding near seven percent, sits a small monogram block about 120px wide, then the judges' avatar cluster described in §5, then the score summary described in §6. A short description paragraph in 12px type with 0.075em letter-spacing and 1.55 line height sits in a narrower column aligned to the right side beneath the screenshot, repeating the project description at slightly greater length with invented copy.

## §5 Judges cluster and tooltips

The judges cluster shows six circular avatar placeholders in a row, each a muted disc with invented initials, representing the fictional judging panel for the featured winner. Hovering or focusing an avatar reveals a tooltip card above it: a white surface, 258px wide, centred on the avatar, lifted eleven pixels above it, with 15px by 12px padding, a 3px corner radius, and a soft shadow. The tooltip contains the judge's invented name in bold, their invented role beneath it, and three small score rows labelled UI, UX, and INN with one-decimal values, ending in a bold average. The tooltip starts hidden, shifted ten pixels down, and animates to its resting position over 300ms ease while fading in; it hides again when the pointer leaves. Tooltips must not cause horizontal scrolling on narrow screens, so they are capped at the viewport width.

## §6 Score panel and vote circles

The score panel is the visual anchor of the hero's lower half. It is a wide block in the score-panel colour, aligned to the right at about seventy-seven percent of the hero width, with the featured screenshot overlapping its top edge. Inside, a top strip holds the judges' individual score chips, and a bottom area with generous padding — roughly 43px top, 70px sides, 54px bottom — holds a row of four columns: three vote circles and one summary column.

Each vote circle is a 50px disc with a ring that fills proportionally to its score, a small trophy or check glyph in the centre when voting is complete, a caption beneath naming the category — UI Design, UX Design, Innovation — at 11px, and a score line at 14px showing the value with a small "/20V" style suffix indicating votes counted. The summary column shows the overall judges' score as a large numeral, for example "8.17", with the caption "Judge's Score" beneath it. Clicking a vote circle's button marks that category as voted: the count increments by one, the ring percentage updates, the button is replaced by a trophy glyph, and the item takes a disabled, completed state. This is a purely local interaction with no network request, and each circle can be voted on only once. If a category is already complete on load, it renders directly in the completed state with the trophy glyph and no button.

## §7 Newest nominees row

The first gallery section is headed "Newest Nominees" in the section-heading style, left-aligned within the container, with the large bottom margin that separates heading from cards. It contains exactly three nominee cards in one row on desktop. Each card follows the shared card anatomy in §9, with a category label reading "NOMINEE" plus an invented date, a "Vote" action instead of a "View" action, and three compact score slots labelled UI, UX, and INN that show dashes or pending marks because voting is still open. The nominee thumbnails are invented abstract placeholder compositions — soft geometric shapes, a horizon line, a big numeral — each visually distinct so the row reads as three different submitted sites.

## §8 Previous winners row and continuation

The second gallery section is headed "Previous WOTDS" — or, in the fictionalised build, "Previous Daily Winners" — in the same section-heading style. It contains nine winner cards in three rows of three on desktop, each dated on consecutive invented days counting backwards from the featured winner. Winner cards carry a category label reading "WOTD" plus the date, a "View" action, the three UI, UX, and INN score slots, and a fourth panel score slot labelled "JPANEL" with a two-decimal value such as 8.36. Below the grid, centred, is a "More" text button in the wide-tracked style with a small arrow; activating it may reveal a short invented note that the archive continues, or simply do nothing beyond its hover state, but it must not navigate to a real site. A "Go to Top" control follows, which smooth-scrolls the page back to the header over 1000ms with a swing easing when activated.

## §8A Motion Table

Motion evidence is ordered by strength: live animation capture first, then stylesheet transitions, then scripted behaviour. Anything not observed is marked not recorded and must not be invented.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Automatic cycle, every 3000ms | Header centre badge slides | Crossfade: outgoing slide fades and hides, incoming slide fades in, both centred and stacked | 1000ms | ease | Live capture: repeated opacity and visibility transitions on both slides; script interval 3000ms |
| Hover | Logo, hamburger, search icon | Opacity dip | 200ms | ease-in-out | Live capture on desktop and mobile |
| Hover | Featured screenshot | Shadow removed, black veil at 10 percent opacity fades in | 200ms | ease-in-out | Stylesheet transition; shadow transition also captured live |
| Hover | Gallery card thumbnail overlay | Overlay fades and shifts into place over the thumbnail | 300ms | ease | Live capture on mobile, repeated across cards |
| Hover | Card full-size link layer | Opacity change | 200ms | ease-in-out | Live capture on mobile |
| Hover / focus | Judge avatar tooltip | Fades in while rising 10px into place | 300ms | ease | Live capture: opacity, visibility, and transform together |
| Click hamburger or search | Menu / search overlay | Full-screen wash fades in; page scroll locked | 300ms with 250ms delay on hide | ease-in-out | Stylesheet transition; scripted scroll lock and restore after 550ms |
| Click "Go to Top" | Whole page | Smooth scroll to top | 1000ms | swing | Scripted scroll animation |
| Click vote circle | Vote item | Count increments, ring percentage updates, button replaced by trophy glyph, item disabled | not recorded | not recorded | Scripted state change; no timed transition observed |
| Hover | Subtitle and card title links | Opacity to 0.7 | 300ms | ease | Stylesheet transition |
| Hover | Truncated title fade masks | Mask opacity swap at the right edge | 300ms | ease-in-out | Stylesheet transition |
| Load | Hero, headings, cards | Entrance animation | not recorded | not recorded | No entrance keyframes exist in the stylesheet; do not add one |
| Scroll | Any section | Scroll-triggered reveal or parallax | not recorded | not recorded | None observed; sections are static while scrolling |

There are no CSS keyframe animations on the page at all; every motion is a transition or a scripted interval. Do not add looping decorative animation, marquee movement, or scroll-jacking. The only perpetual motion is the three-second header badge crossfade.

## §9 Gallery card anatomy

Every nominee and winner card shares one anatomy. At the top is a rectangular thumbnail, full card width, with a hover overlay layer that fades and shifts over 300ms ease, revealing a centred action label. Below the thumbnail, after a 27px gap, a meta row shows the category label on the left — "NOMINEE" or "WOTD" in small uppercase muted type — and the date on the right, with the action word "Vote" or "View" aligned to the far right in the wide-tracked button style. The project title follows in 14px uppercase with 0.065em letter-spacing, single-line, truncated with the paper fade mask. Beneath the title, a score row shows three or four compact score slots, each a small uppercase label — UI, UX, INN, and for winners JPANEL — with its value beside it, spaced about 15px apart. The whole card is one link target pointing at an example-domain address, and the hover overlay must not block keyboard focus visibility.

## §10 Footer

The footer is a single quiet band, 93px tall on desktop, with 35px vertical and 20px side padding, laid out as a flex row. On the left, small bold text reads "NORTHLIGHT HONOURS © 2009 - 2026" with invented years. On the right, the motto "BE INSPIRED. BE INSPIRING." appears in the same small bold uppercase style, or an invented equivalent such as "MAKE IT BEAUTIFUL. MAKE IT MATTER." There are no footer link columns, no social icons, no newsletter field, and no legal paragraph. The footer sits at the very bottom of the document after the continuation controls, separated from the last card row by the cards' deep bottom margin rather than by a rule line.

## Responsive

Measured breakpoints are 1399px, 1279px, 767px, and 415px, with two narrow judge-list ranges between 440px and 639px that barely affect this page. At and below 1279px the container becomes fluid with the same 20px side padding, the hero's left indent shrinks, the score panel padding tightens, and vote circles scale to eighty percent. At and below 767px the composition centres: the hero text, section headings, and footer centre-align; the featured screenshot and side column stack full width; the score panel spans the full width beneath the screenshot; gallery cards become a single centred column capped at 360px with a 65px bottom margin; the header's centre badge stage and submit button are hidden, leaving logo, hamburger, and search; header vertical padding grows to 41px; and the footer wraps to two centred lines at 122px tall. At and below 415px header padding settles to 22px, the hamburger narrows to 18px, thumbnail bottom margin tightens to 22px, menu items shrink to 12px, and vote items scale down further so the four score columns still fit one row. The page must never scroll horizontally at 390px wide, judge tooltips must stay inside the viewport, and truncated titles must keep their fade masks at every width.

## What does not exist

There is no branding-agency hero, no services list, no pricing, no client logos, no team grid, no testimonial carousel, and no contact form on this page; it is an awards gallery, and adding agency-landing sections would falsify the replica. There is also no consent banner, no newsletter pop-up, no chat widget, no preloader, no video background, no parallax, no scroll-triggered reveal, no dark-mode toggle, no language switcher, no breadcrumb trail, no sidebar, no pagination numbers, and no footer link columns. Scores are static invented values; there is no live data, no account system, and no real voting backend.

## Build

Build a single HTML document with embedded or locally linked CSS and a small amount of vanilla JavaScript; a framework is unnecessary. Structure it semantically: a header element for the fixed bar, nav elements inside the overlays, a main element containing the hero section and the two gallery sections, article elements for each card, and a footer element. Generate placeholder thumbnails with inline SVG or CSS shapes in the measured palette plus muted photographic-style gradients derived from those colours with opacity; the featured screenshot placeholder should suggest a dreamy portfolio homepage with a horizon, a large disc, and a few text-like bars, without copying any real site's artwork. Implement the header badge crossfade with a three-second interval toggling an active class, the overlays with class toggles plus scroll locking and restoration, the judge tooltips with CSS hover and focus-within, the vote circles with one-time click handlers that update count, ring, and glyph locally, and the go-to-top control with a 1000ms swing-eased scroll. All links point to example-domain addresses or in-page fragments. Keep the total build self-contained so it renders identically offline.

## Verify

Check the finished page against this list before calling it done. The header is fixed, paper-coloured, and dissolves over scrolling content, with logo left, crossfading badge centre, and hamburger, search, and submit right. The badge crossfade runs on a three-second cycle with a 1000ms ease transition and stops under reduced-motion settings. The hero shows the award-date eyebrow, single-line truncated title with fade mask, maker subtitle, dash-led meta line, large shadowed screenshot overlapping the score panel, six judge avatars with working tooltips, three vote circles plus the summary score, and the description paragraph. Voting a circle updates its count and ring exactly once and swaps the button for a trophy glyph. The nominees section shows three cards with Vote actions and pending score slots; the previous-winners section shows nine cards with View actions and panel scores; the More and Go to Top controls are present and Go to Top smooth-scrolls over 1000ms. The footer is one quiet band with the programme name, years, and motto. Only the seven permitted hex values appear anywhere in the code. No real names, no external assets, no consent overlay, and no horizontal scrolling at desktop, 767px, 415px, or 390px widths. Menu and search overlays open, lock scroll, close with the X control, and restore the scroll position.
