---
title: Marlowe Finch Tax Law
sourceUrl: https://www.quinngtl.com/
siteType: Business & Services
author: tole
tags: tax-law, law-firm, serif-editorial, services-list, scroll-reveal
---

# Marlowe Finch Tax Law

## Role

You are a front-end developer building a homepage and a simple about view for Marlowe Finch, a fictional cross-border tax law practice. The page should feel like a quiet, expensive legal office translated into a website: a wide photographic banner at the top, a large brown serif statement on pale cream, a plain list of eight services separated by hairlines, four white statistic cards stepping down the page at uneven heights, a short contact invitation, and a dark footer carrying one large orange serif line. Build two views only — the homepage and an about view reached from the navigation — and add no blog, no client login, no booking flow, no chat widget, no newsletter form, and no further pages.

## Goal

One self-contained page that sells judgement rather than volume. The ground is pale cream, headlines are deep brown serif, one burnt orange carries every call to action and arrow, and a soft seafoam green appears only as a thin edge on the statistic cards. Type pairs an elegant serif for statements with a plain neutral sans-serif for navigation, body copy, and labels. The photographic areas are labelled placeholder boxes, never real images. Motion is restrained: the only rendered timings that could be measured are short ease transitions on the navigation links, buttons, and header bar, and everything else rests in its final readable state rather than performing an invented entrance. Load nothing external and play no audio.

## Rules

- Use only the fictional firm name, people, copy, statistics, and contact details written in this prompt. Invent no client names beyond the one quoted person, no office addresses, no fee figures, and no further testimonials.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Any other tone is described in words and mixed from those colours at partial opacity.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final settled state or change state plainly with no invented timing.
- The banner shrink, the word-by-word headline arrival, the scroll fade, and the statistic-card stagger were described in earlier observation but produced no measurable rendered timing, so none of them is rebuilt as an animation. The banner stands at its settled height, the headline stands fully visible, and the cards stand at their final staggered offsets.
- Respect reduced-motion preferences: when reduced motion is requested, every hover change applies instantly and nothing moves at all.
- All links point to in-page anchors, to the about view, or to addresses ending in .example. The contact address is hello@marlowe-finch.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: dotted aerial mountain photograph".
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Pale cream #f2ebe3: the page background, the headline field, and the tall panel at the right of the footer.
- Clay brown #7b3d2c: the large serif headlines, the service names, and the colour a contact link turns on hover.
- Dark brown #43312d: body text, the darkest photographic placeholder ground, and the small corner marks on the statistic cards.
- Burnt orange #e78745: the contact button, every arrow, and the large serif line in the footer; an accent, never a large field.
- Seafoam #bfe5cb: the thin left edge of each statistic card, and nothing else.
- Middle cream #e6dfda: the services field, the grey-cream navigation pills, and the hairline rules between service rows.
- White #fff: the statistic card faces and the wordmark standing over the banner photograph.

Colour beyond these values — the muted tone of secondary text, the dotted texture inside the photographic placeholders, faint shadows under the cards — is described in words and mixed from the colours above at partial opacity. The overall impression is warm paper, dark brown ink, one confident orange, and a single cool green note repeated four times.

Typography by character only, never by name. Headlines are a large, elegant, high-contrast serif with tight line height, set in clay brown on the cream field and in burnt orange inside the dark footer. Everything else is a plain, neutral sans-serif: navigation pills, the intro paragraph, service rows, card labels, and footer rows. The small tab label at the foot of the banner is tiny sans-serif capitals with wide letterspacing, preceded by a small open circle. Statistic figures are large serif numerals; their labels are small sans-serif. Corners are mostly square or only slightly softened, rules are hairlines, and shadows, where they exist at all, are faint and diffuse.

## Header

The header stands over the banner photograph rather than on its own band. At the left, the wordmark "MARLOWE" sits in white sans-serif capitals with generous letterspacing. At the right, three navigation pills in middle cream carry the labels "About", "Services", and "Contact" in small dark sans-serif text. The "About" pill opens the about view described below. The destinations of "Services" and "Contact" were not verified, so both render as static, inert text in the build; neither opens a menu or a panel. The header bar itself carries a measured transition on its background colour and side padding, recorded in the motion table, which suits a bar that tightens as the page scrolls; the exact scrolled appearance was not pinned down, so keep the header visually constant and let only the recorded transition exist. On narrow screens the three pills give way to a single menu button at the right; its opened state was not verified, so build a simple button that reveals the three labels as static text and invent no further menu design.

## Hero banner

Beneath the header stands one wide photographic banner across the full width of the page: a dotted aerial view of mountain ridges, dark and granular, like a landscape printed through a halftone screen. Build it as a labelled placeholder box reading "Placeholder: dotted aerial mountain photograph", filled with dark brown at partial opacity over the cream ground and given a fine dotted texture mixed from the palette colours. No real photograph, logo, or scenery asset appears inside it.

At the bottom-left corner of the banner sits a small tab label on the cream ground, reading "○ Keep what you have earned." in tiny letterspaced capitals. The banner was observed, on load, to begin by filling the whole viewport and then settle down to this banner height over a few seconds, uncovering the headline below it. No rendered timing for that settling could be measured, so the build shows the banner only in its final settled state, at a height of roughly half the viewport, with the tab label already in place. Do not stage a shrinking entrance and do not hold the headline back behind it.

## Headline and intro

Below the banner, on the pale cream ground, the page makes its one big statement. At the left, occupying about two-thirds of the width, a large clay-brown serif headline reads: "We work inside tax rules so you never feel buried by them." The headline was observed arriving word by word, fading upward as the banner settled; no timing for that arrival could be measured, so the build shows the headline complete and still from the first moment.

In the narrower right column, aligned toward the top of the headline block, stands one paragraph of body copy: "For founders selling across borders, families handing wealth to the next generation, and investors shaping their largest moves, Marlowe Finch gives plain answers — rooted in the wording of the law and the way business actually runs." Beneath the paragraph sits a solid burnt-orange button reading "Contact Us →" in white sans-serif text. Its destination was not verified, so it renders static and inert. The button was the one element caught mid-arrival in rendered capture, rising from a small downward offset as it faded in; the motion table records exactly what was and was not measurable about that, and the build keeps the button visible and settled rather than replaying an unmeasured entrance.

## What we offer

The next section stands on the middle-cream field and opens with a serif heading in clay brown: "What we offer." Beneath it, eight services stand as a vertical list of full-width rows, each row separated from the next by a hairline rule. Every row carries the service name at the left in large serif type and, at the right, the words "Learn more" in small sans-serif with a burnt-orange arrow. The eight rows, in order, are:

- "Cross-Border Tax"
- "International Structuring"
- "Private Clients"
- "Transactions and Mergers"
- "Tax Disputes"
- "Transfer Pricing"
- "Global Mobility"
- "Compliance and Reporting"

The destinations of the "Learn more" links were not verified, so every row renders static and inert. No hover effect on the rows could be measured, in either rendered capture or the stylesheet, so build no row highlight, no arrow slide, and no background change; the rows rest exactly as they first appear. The section carries no introductory paragraph, no icons, and no imagery — the list itself is the whole argument.

## Statistic cards

Below the services, four white cards stand in a single row, each stepped down a little further than its neighbour so the row descends gently from left to right. Every card has a thin seafoam left edge and one small dark square mark in a corner. Each card carries a large serif figure above a small sans-serif label:

- "8" — "Offices and jurisdictions"
- "180+" — "Cross-border matters closed"
- "45+" — "Combined years of practice"
- "5" — "Languages spoken in-house"

The exact per-card edge colours beyond the shared seafoam note were not recorded, so all four cards use the same seafoam edge, and the corner mark is a plain small dark square on each. The cards were observed arriving with a staggered fade as they entered the viewport; no timing for that stagger could be measured, so the build shows the cards already standing at their final staggered offsets, fully visible, with no entrance motion and no counting-up of the figures.

## Contact invitation

A quiet section on the pale cream ground closes the main content. A serif heading reads "Contact Marlowe Finch", and beneath it one line of body copy reads: "Every angle covered, every route checked, answers that hold." This section was present in the page text but was not visually verified in its exact arrangement, so build it plainly as a heading and a line with generous space around them, and add no button, form, address block, or map, since none was recorded. The contact address hello@marlowe-finch.example may stand beneath the line as quiet inert text.

## Footer

The footer is dark. Its left and larger portion is a second dotted aerial mountain photograph, built as a labelled placeholder box reading "Placeholder: dotted aerial mountain photograph, footer" on the dark brown ground. Over it, toward the lower left, stands one large burnt-orange serif line: "Keep what you have earned." Beneath that line, at the very bottom-left, the wordmark "MARLOWE" appears again in white capitals.

At the right of the footer stands a tall pale-cream panel reaching the full height of the footer. Inside it, four navigation rows stand stacked, each row showing a label at the left and a burnt-orange arrow at the right: "Home", "About", "Services", and "Contact". "Home" returns to the homepage view and "About" opens the about view; both are build devices so the two views are reachable from each other. "Services" and "Contact" render static and inert, as their destinations were not verified. At the foot of the footer, in small quiet text, stand two lines: "© 2025 Marlowe Finch Tax Law" and "Site by Studio Fernwick". No social icons, newsletter field, or legal small print beyond those two lines is built.

## About view

The about view repeats the homepage's frame: the same header over a banner, the same footer beneath. Its banner is the same dotted mountain placeholder, with the tab label at its bottom-left reading "○ About Marlowe Finch". The banner settling observed on this view is likewise unmeasured, so the banner stands settled.

Below it, a large clay-brown serif headline stands over two lines: "At home in the footnotes." and "Equally at home in the code." A section headed "Who we are." follows, carrying one paragraph: "For closely held companies, founders, and wealthy families facing complicated transactions, Marlowe Finch brings the clarity, control, and rigour of a top-tier tax team without the drag of a large firm." A further section is headed "What drives us."; no body copy beyond that heading was recorded, so build the heading alone with space beneath it and invent no values list or manifesto.

The view closes with one client quotation in large serif type: "Elena handled everything from the sale of my company to my yearly filings with remarkable precision, and she explained every step before I had to ask." The attribution beneath it reads "Daniel Reyes", with the role "Founder" under the name. No photograph accompanies the quote. A "Back to Home" link returns to the homepage view. No team grid, timeline, office list, or further sections are built.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, with hovering at each scroll step and a stepwise scroll through the full page. On desktop, 137 animations were recorded as started; on mobile, 62. Every started animation on both viewports was a short stylesheet transition on the header bar, a navigation link, or a button — nothing else on the page produced a measurable animation event. Animation snapshots taken after load, after scrolling, and at the end were empty on both viewports, because the recorded transitions are brief hover and state responses that had finished by each snapshot. The in-page sampler watched computed opacity and transform: the hero contact button was caught beginning at opacity 0 with a 16 px downward offset and ending at opacity 1 with no transform, while the navigation links and header bar never changed opacity or transform at all. The capture session ended on a timeout after both viewport records had been written, so interactions beyond the recorded scroll and hover pass — opening the mobile menu, following any link — are not recorded, and no second capture was attempted. No intro gate was found on either viewport, and no consent control was touched.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Navigation link hover | Hover | The three header navigation pills, recorded repeatedly during the desktop hover pass | Background colour, text colour, and outline width transition together; the sampler recorded no opacity or transform change, so the visible change is a colour shift only | 200 ms | 0 ms | ease | not recorded | Measured in rendered capture on desktop; not recorded on mobile, where the pills are replaced by a menu button |
| Button hover | Hover | Buttons generally, including the contact button, recorded during the hover pass on both viewports | Background colour and outline width transition together, with no movement | 200 ms | 0 ms | ease | not recorded | Measured in rendered capture on desktop and mobile; the exact resting and hover colours were not recorded, so keep the change a subtle darkening mixed from the palette |
| Hero button arrival | Load | The hero contact button, the first element recorded on both viewports | Opacity and visibility transition while the button rises from a 16 px downward offset to its final position; the opacity transition restarted several times in quick succession on both viewports, which shows the fade being stepped by script rather than run as one transition | 200 ms per step; total arrival time not recorded | 0 ms | ease | not recorded | Measured in rendered capture on desktop and mobile as stepped transitions; because the total is not recorded, build the button settled and visible rather than replaying the arrival |
| Header bar state change | Scroll, exact threshold not recorded | The header bar, recorded twice on each viewport | Background colour and left and right padding transition together on desktop; on mobile, opacity transitions as well, and the sampler caught the bar passing through partial opacity | 300 ms | 0 ms | ease | not recorded | Measured in rendered capture on desktop and mobile; the scrolled appearance itself was not pinned down, so keep the header visually constant |
| Mobile menu button response | Hover and touch pass | The single menu button in the mobile header, recorded many times | Outline width transitions; no opacity or transform change | 200 ms | 0 ms | ease | not recorded | Measured in rendered capture on mobile only; the opened menu state is not recorded |
| Contact link hover colour | Hover | A large contact link style in the stylesheet | Text colour changes to the clay brown of the palette on hover | 200 ms | not recorded | not recorded | not recorded | Measured in the stylesheet only; which visible element carries it was not confirmed in rendered capture, so apply it to the contact address line and nothing else |
| Tablet menu height | not recorded | The navigation menu at tablet widths | Height transition | 500 ms | not recorded | not recorded | not recorded | Measured in the stylesheet only; no tablet viewport was captured, so build no tablet-specific menu motion |
| Banner settling | Load | The hero banner photograph, and the same banner on the about view | Observed beginning at full viewport height and settling to a top banner over a few seconds, uncovering the headline | not recorded | not recorded | not recorded | not recorded | Not recorded — no animation event and no stylesheet rule could be measured; build the banner settled at its final height |
| Headline word-by-word arrival | Load | The main serif headline | Observed appearing word by word, fading upward as the banner settled | not recorded | not recorded | not recorded | not recorded | Not recorded — no animation event could be measured; build the headline complete and still |
| Scroll fade and rise | Scroll into view | Sections generally | Observed fading and sliding into view quickly as they entered the viewport | not recorded | not recorded | not recorded | not recorded | Not recorded — no animation event could be measured during the stepwise scroll; build every section fully visible |
| Statistic card stagger | Scroll into view | The four statistic cards | Observed arriving one after another as they entered the viewport | not recorded | not recorded | not recorded | not recorded | Not recorded — no animation event could be measured; build the cards at their final staggered offsets with no entrance |
| Service row hover | Hover | The eight service rows and their "Learn more" links | No hover change was recorded during the hover pass, and no stylesheet rule for one was measured | not recorded | not recorded | not recorded | not recorded | Not recorded — build no row hover state |
| Looping or auto-playing motion | — | Whole page | None was recorded; every started animation was a one-shot transition | not recorded | not recorded | not recorded | not recorded | Not recorded — build no loop, marquee, carousel, or counter of any kind |

No other motion exists in the build. There is no parallax layer, no cursor follower, no page-transition effect, no image zoom, and no animated underline. The page's character comes from stillness: a settled banner, a complete headline, and only the small 200 ms colour responses of the navigation and buttons, plus the header bar's 300 ms state transition, ever move.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. The desktop page measured 5103 px tall and the mobile page 6681 px tall, so the mobile layout is a substantially taller single column. The same transition system ran at both sizes: the hero button's stepped arrival, the button hover response, and the header bar's 300 ms transition appear on both viewports. The differences are in the header: on mobile the three navigation pills are replaced by one menu button, whose outline-width response was recorded repeatedly, and the header bar additionally transitions opacity. The opened state of that menu was not verified, because the capture ended before any menu interaction could be recorded. No breakpoint values were recorded, and the exact small-screen arrangement beyond the taller single column was not pinned down, so treat the following as build decisions rather than observed facts. On narrow screens, stack the headline above the intro paragraph and button in one column; keep the eight service rows full-width with the "Learn more" label still at the right; stack the four statistic cards in one column, keeping a small stagger offset between them; and stack the footer's cream panel beneath the dark photographic area, with its four rows still full-width. The banner keeps its tab label at the bottom-left, the serif headlines scale down modestly while staying large, and nothing scrolls horizontally.

## What does not exist

- No login, client portal, booking form, fee calculator, or signup flow; every call to action except the about and home links is inert.
- No blog, insights section, case studies, team directory, or further views beyond the homepage and the about view.
- No service detail pages; the eight rows lead nowhere in the build.
- No office addresses, maps, or fee figures; none were recorded and none are invented.
- No further testimonials beyond the single quotation on the about view, and no client logos anywhere.
- No banner shrink, word-by-word headline arrival, scroll fade, statistic-card stagger entrance, or counting figures; those timings are not recorded and the elements stand settled.
- No service row hover, image zoom, parallax, marquee, carousel, cursor effect, or looping animation.
- No banner, popup, badge, chat widget, or consent prompt.
- No real photography, illustration, video, or audio; both photographic areas are labelled placeholder boxes.
- No monospace type anywhere in the visible design.

## Build

Build one self-contained page plus the about view, with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic serif stack for headlines and figures and a generic sans-serif stack for everything else, with the seven measured colours only. Lay the desktop page out as a single column in the order specified: header over the settled banner, headline with its right-hand intro column, the eight service rows, the four staggered statistic cards, the contact invitation, and the dark footer with its cream panel; the about view reuses the header and footer around its banner, headline, two headed sections, and quotation. Implement only the measured motion: navigation pills and buttons transition background colour, text colour where applicable, and outline width over 200 ms with ease on hover; the header bar transitions background colour and side padding over 300 ms with ease; the contact address line turns clay brown over 200 ms on hover. Keep the banner, headline, sections, and cards settled and fully visible at all times, every unverified link static and inert, and the mobile menu a simple button revealing the three navigation labels as static text. Under reduced-motion preferences, apply every change instantly.

## Verify

- The header shows the white wordmark over the banner and the three middle-cream pills; "About" opens the about view, and "Services" and "Contact" do nothing.
- The banner is a labelled dotted-mountain placeholder at its settled height, with the tab "○ Keep what you have earned." at its bottom-left, and it does not shrink on load.
- The clay-brown serif headline stands complete beside the intro paragraph and the burnt-orange "Contact Us →" button, with no word-by-word arrival.
- "What we offer." lists the eight services in order as hairline-separated rows with "Learn more" and an orange arrow at the right, and hovering a row changes nothing.
- The four white statistic cards descend in a gentle stagger, each with a seafoam left edge, a small dark corner mark, its figure, and its label, and none of them animates in or counts up.
- The contact invitation shows its heading, its one line, and the contact address, with no form or button.
- The dark footer shows the labelled photographic placeholder, the large orange serif line, the wordmark at the bottom-left, the cream panel with its four arrowed rows, and the two small closing lines.
- The about view shows its tab label, two-line headline, "Who we are." paragraph, the bare "What drives us." heading, the quotation with its attribution, and a working "Back to Home" link.
- Hovering a navigation pill or button runs only the 200 ms ease colour transition, the header bar carries its 300 ms ease transition, and no other motion occurs anywhere.
- Only the seven measured hex values appear in the build, headlines are serif and everything else sans-serif, and no external request, photograph, video, or audio appears.
- At 390 px wide the page is a single taller column with a menu button in the header and no horizontal scrolling, and under reduced motion everything is settled immediately.
