---
title: Mossledger — Compliance Records, Kept Audit-Ready
sourceUrl: https://www.centerseat.ai/
siteType: Tech & SaaS
author: agot
tags: compliance platform, audit readiness, dark green saas, product tabs, testimonial slider
---

# Mossledger — Compliance Records, Kept Audit-Ready

## Role

You are a senior front-end engineer building a marketing homepage for a fictional compliance platform. Work from this specification alone. Every colour, size, duration, and easing below is a measured value to reproduce, not a suggestion to approximate. Where a value is labelled as rendered, stylesheet-measured, or script-measured, keep that provenance in your implementation notes and do not silently upgrade an untriggered value into a verified one.

## Goal

Build one long, calm, editorial homepage for Mossledger, a fictional platform that centralises licensing, training, and audit records for teams whose work is regulated place by place. The page must feel like a printed annual report crossed with a quiet operations console: white ground, very dark green ink, one bright green accent, generous section padding, hairline rules, small uppercase section labels, and large light-weight headings. A visitor should understand the offer in the hero, see the product in a framed dashboard visual, scan three solution columns, operate three product tabs, read four statistics, step through three testimonials, check a security assurance block, and finish on a single contact card above a dark footer.

## Rules

- Use only the fictional brand Mossledger and the fictional copy written in this specification. Invent no real company, person, client, publication, place, or credential.
- Every image, video, animation file, portrait, badge, and logo is a labelled placeholder box or a simple inline vector shape drawn by you. Load no external media.
- Contact details use the reserved example domain only, for example hello@mossledger.example inside a sentence, never as the final token of a sentence.
- Write any amount of money in words. Use no currency symbol and no currency code anywhere.
- Motion is part of the deliverable. Implement every row of the motion table with its exact duration, delay, easing, trigger, and reduced-motion fallback.
- Keep the page usable with keyboard alone: visible focus rings, tabs operable with arrow keys, slider controls reachable, and dropdown menus openable without a pointer.
- Respect a reduced-motion preference globally, as described in the motion table, even where the reference behaviour is silent on the point.
- Do not add pricing tables, chat widgets, cookie banners, newsletter popups, search, login forms, or a blog index. The sections listed here are the whole page.

# Replica Specification

## §1 Palette and type

### Palette

- Page ground: #ffffff.
- Primary ink, a near-black green: #001e22. Body text, headings, and the dark footer ground all use this value.
- Deep moss panel: #213e41, used for secondary dark surfaces and hover states on dark.
- Bright accent green: #36cd84, the primary button ground on light sections.
- Accent hover green: #45d88e.
- Pale accent wash: #d0fae0, used behind small tags and the security badge area.
- Mist grey-green: #c5d1d2 for hairlines on light, and #e1eaec for card fills.
- Neutral text grey: #676767 for secondary copy; #363636 for tertiary panels; #161616 for near-black button grounds on dark sections.
- Soft section grey: #f7f7f8 and #eeeef0 for alternating bands.
- Error red, reserved for form validation only: #f02a00. Warning amber, reserved for expiry states in the dashboard placeholder: #f4af24.
- Translucent navigation ground on light: white at fifteen percent opacity over a blur; on dark, #001e22 at fifteen percent opacity.

### Type

- Headings: a geometric humanist sans in the spirit of a grotesque with soft terminals, weight 400 only, letter-spacing slightly tight at large sizes. Fallback stack: Arial, sans-serif. Never use a bold heading; scale carries the hierarchy.
- Body and interface: a neutral grotesque sans, weights 400 and 500, fallback Arial, sans-serif.
- Heading sizes on desktop: first level 80px, second level 60px, third level 48px, fourth level 36px, fifth level 28px, each with line-height between 1.05 and 1.15. The hero headline is set smaller than the scale suggests, at 64px, because it shares the first screen with a product visual.
- Body sizes: regular 16px at line-height 1.4, large 18px at 1.3, extra-large 20px at 1.2, small 14px at 1.5, extra-small 12px at 1.6.
- Section labels: 14px, uppercase, letter-spacing 0.08em, coloured #676767 on light and #45d88e on dark, always sitting above the heading they introduce with 24px of space below.
- Buttons: 16px medium weight, height 40px, horizontal padding 20px, fully rounded ends, one pixel border.

### Layout constants

- Content container maximum width 1440px; a narrower reading container at 1280px; text measure capped at 800px.
- Global side padding 32px on desktop, 20px on small screens.
- Section vertical padding: large 160px, medium 120px, small 80px. The opening statement section uses 160px above and 240px below to create a long held breath before the product visual.
- Corner radii: extra-small 8px, small 12px, medium 16px, large 24px, extra-large 32px. Cards use 24px; the dashboard frame uses 16px; pills use a full radius.
- Icon sizes: 16px, 20px, 24px, 32px, and 40px steps. Navigation icons are 20px; card icons are 32px.

## §2 Fixed navigation with resource dropdowns

A fixed bar sits at the top, full width, with a translucent blurred ground and a hairline bottom border in #c5d1d2 at low opacity. Inside, a 1280px container holds three groups: the wordmark on the left, a centred link row, and a contact button on the right. The wordmark is the word Mossledger set in the heading face at 24px, weight 400, in #001e22, preceded by a 28px square mark: a rounded square in #001e22 containing three horizontal white ledger lines, the middle line shortened and coloured #36cd84.

The centred row holds four items: Home, Product, Company, and Resources. Home is a plain link and carries the current-page state. The other three are dropdown triggers with a 12px chevron that rotates 180 degrees while open. Each dropdown is a wide panel, 720px across, white ground, 24px radius, one pixel #e1eaec border, soft shadow, opening 12px below the bar. Inside, a left column lists three category names in 14px uppercase grey; the right two thirds show three article rows, each row a 96px by 64px labelled image placeholder with 12px radius, a category label in 12px, a two-line title in 18px, and a right-pointing arrow in a 32px circle. A final row links to the full list with the same arrow treatment. Invent three fictional article titles per panel, for example "Closing the automation gap in renewal tracking" and "Why accountability cannot be outsourced with the work". Keep every title generic and unattributed.

The right group holds one pill button labelled Contact us, ground #36cd84, ink #001e22, hover ground #45d88e. On scroll past 80px the bar gains a stronger shadow and its ground opacity rises; the change is a colour and shadow transition only, never a height change. Below 992px the centred row and contact button hide behind a two-line hamburger at the right; the two lines are 24px wide, 2px tall, 6px apart, and morph into a close mark when the menu opens. The mobile menu is a full-height white panel under the bar listing the four items at 28px, each expanding its three article rows inline.

## §3 Hero statement and product visual

The first section is white, top padding 160px. A centred column, maximum width 960px, holds: a small pill tag with pale wash ground #d0fae0, 12px uppercase text reading "Audit readiness, automated", and a 8px green dot; then the headline at 64px, two lines, centred, reading "Every compliance record, in one calm place"; then a supporting paragraph at 20px, grey #363636, maximum width 720px, reading "Mossledger tracks licences, training, and renewals for every site you run, with alerts and place-by-place workflows that keep your programme ready for inspection on any ordinary Tuesday."; then one primary pill button labelled "Start a conversation" and, beside it, a quiet text link labelled "See how it works" with a small downward arrow.

Below the copy, a wide visual band: a looping muted placeholder video panel, aspect ratio 16 by 11, maximum width 1280px, 16px radius, labelled "Placeholder video: dashboard overview, muted loop". Overlaid at its lower left is a small frosted card, white at eighty-five percent opacity, showing three rows of fictional record states: a green dot with "Licence renewed", an amber dot with "Training expires in thirty days", and a grey dot with "Audit pack exported". Behind the panel, a very pale green radial wash in #d0fae0 at forty percent opacity bleeds to the section edges. A separate mobile cut of the same placeholder video exists for narrow screens; only one of the two is ever displayed.

## §4 Problem statement

A white section with 160px top padding and 240px bottom padding holds one centred statement at 48px, maximum width 960px, in #001e22, with the final clause in #676767: "Manual tracking wastes the week and distracts the team from the work itself, and that is exactly where risk creeps in." No button, no image. A scroll-triggered vector line animation, described in the motion table, draws a thin path beneath the statement as the section crosses the middle of the viewport. The path is a labelled placeholder: a single 2px stroke in #36cd84 travelling left to right with two small circles marking its ends.

## §5 Solution, three columns

Section label "Solution", heading at 48px reading "One platform for the whole compliance burden", then a three-column grid, gap 32px, each column topped by a hairline rule and 56px of top padding. Each column holds a 32px line icon in #001e22, a title at 28px, and two sentences at 16px in #676767. The three fictional columns are: "Rules, kept current" about following changing requirements in every place the team operates; "Incidents, fully documented" about recording every action so gaps never become liability; and "Standards, applied evenly" about consistent policy across teams and contracts. Each column also carries a pair of stacked illustration placeholders, one greyscale and one coloured, cross-fading on hover as specified in the motion table. Columns stack vertically below 767px with 48px gaps.

## §6 Product tabs

Section label "Product", heading at 48px reading "Quiet technology that makes the job lighter", and a "View more" arrow link aligned to the right of the heading row. Below, a two-column layout: a tab list on the left, maximum width 616px, and a visual panel on the right.

Three tabs, each a full-width row with a top hairline, a number in 14px grey, a title at 28px, and an expanding description at 16px that is only visible for the active tab. A thin progress bar under the active tab fills over the tab's dwell time. The fictional tabs are: "A single source of truth" about importing existing records into one system; "Alerts before deadlines" about renewal warnings sent ninety, sixty, and thirty days ahead, written in words in the copy; and "Workflows that know the place" about step-by-step guidance that differs by jurisdiction. The right panel shows one labelled dashboard placeholder image per tab, aspect ratio 4 by 3, 24px radius, cross-fading and rising slightly when the tab changes. Tabs auto-advance every six seconds, pause on hover or keyboard focus, and stop auto-advancing permanently after any manual selection. Arrow keys move between tabs; the active tab is announced to assistive technology.

## §7 Statistics band

Section label "Stats", heading at 48px reading "What the numbers say about manual compliance". A four-column grid, each cell separated by a left hairline, holds a very large figure at 60px in the heading face, a one-sentence explanation at 16px, and a small source line at 12px uppercase grey naming a fictional research desk, for example "Mossledger field survey". The four fictional figures are: thirty-eight percent of the week spent on manual tasks; a cost multiplier written as "two point seven times" for non-compliance versus tooling; fifty-two percent rating fines as a major risk factor; and seventy-seven percent rating reputation damage the same way. Figures count up from zero when the band enters the viewport, once only, as specified in the motion table. Below 992px the grid becomes two columns; below 479px, one column.

## §8 Testimonials slider

Section label "Testimonials", heading at 48px reading "What operations leaders say". A slider shows one testimonial at a time: a large quote at 36px, maximum width 960px, then an author row with a 56px circular portrait placeholder, a fictional name at 18px, and a fictional role at 14px grey, for example "Former head of security and compliance" with no organisation named. Three fictional quotes, each two to three sentences, about audit preparation, record keeping, and scaling oversight. Controls are two 48px circular outline buttons with left and right arrows, plus a row of three bullet indicators, 8px circles, the active bullet filled #001e22 and the others #c5d1d2. The slider supports drag and swipe, loops, and does not auto-play. Slide change is a horizontal translation of the track, timed in the motion table.

## §9 Security assurance

A dark section, ground #001e22, white text, 120px vertical padding. Section label in #45d88e reading "Security", heading at 48px reading "Built to the standard we help you prove", and a paragraph at 18px, maximum width 720px, explaining that records are protected with encryption in transit and at rest, role-based access, and an annual independent audit of policies and controls. A text link with arrow reads "Visit the trust centre" and points to a placeholder address on the example domain, written mid-sentence in any surrounding copy. To the right, a card in #213e41 with 24px radius holds a labelled badge placeholder, a heading at 28px reading "Independently audited", and one sentence about security, availability, and confidentiality being assessed each year. Name no real audit framework, firm, or certification.

## §10 Contact card and footer

A white section holds one wide card, ground #e1eaec, 32px radius, 64px padding, split into copy on the left and a labelled illustration placeholder on the right. Heading at 48px: "See how much time your team could hand back". One sentence invites a conversation about fit, then a dark pill button, ground #161616, white text, hover ground #363636, labelled "Get in touch". The button opens a mail link to hello@mossledger.example followed by further sentence text so the address is never sentence-final.

The footer is dark #001e22, white text. Top row: the wordmark and mark at 34px tall on the left, and four link columns headed Product, Company, Resources, and Legal, each with four fictional links at 16px, grey #c5d1d2, hover white. Bottom row, separated by a hairline in #213e41: a copyright line with the fictional brand and the current year, a privacy link, a terms link, and the contact address written mid-sentence. Footer bottom padding is 48px; the link columns collapse to two columns below 767px and one below 479px.

## §8A Motion Table

Provenance labels: CDP means measured in a rendered capture of the reference page; CSS means measured in its stylesheet; JS means measured in its scripts. Rows marked untriggered were not observed running and must be implemented from the stated values without claiming verification. Every row: trigger, element and property, from and to, duration, delay, stagger, easing, scroll behaviour, library with a free alternative, and reduced-motion fallback.

| # | Provenance | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library / free alternative | Reduced motion |
|---|---|---|---|---|---|---|---|---|---|
| 1 | CDP | Pointer hover or keyboard focus on a navigation link | Nav link colour | #001e22 → #357c55 | 400ms / 0ms / none | cubic-bezier(0.165, 0.84, 0.44, 1) | Fixed bar, unaffected by scroll | Plain CSS transition; no library needed | Instant colour change |
| 2 | CDP | Dropdown opens, closes, or page theme flips | Nav text and icon colour | inherited ink → accent ink | 300ms / 0ms / none | ease | None | Plain CSS transition | Instant |
| 3 | CDP | Pointer hover on a dropdown article row | Article row text colour | #001e22 → #357c55 | 400ms / 0ms / none | cubic-bezier(0.165, 0.84, 0.44, 1) | Panel is fixed under the bar | Plain CSS transition | Instant |
| 4 | CDP | Pointer hover on a dropdown feature card | Card background image scale | scale 1 → scale 1.05 | 400ms / 0ms / none | cubic-bezier(0.25, 0.46, 0.45, 0.94) | None | Plain CSS transition on transform | No scale; keep colour change only |
| 5 | CDP | Pointer hover on any pill button | Button background, border, and text colour | #36cd84 → #45d88e on light; #161616 → #363636 on dark | 250ms / 0ms / none | ease | None | Plain CSS transition | Instant |
| 6 | CDP | Product tab becomes active or inactive | Tab row opacity | 0.45 → 1 for active; reverse for inactive | 250ms / 0ms / none | ease | None; auto-advance timer pauses off-screen | Small script plus CSS transition; free alternative is a radio-input tab pattern | Instant opacity; disable auto-advance |
| 7 | CDP | Testimonial slider changes slide | Slider track transform | translateX 0 → translateX minus one slide width | 300ms / 0ms / none | ease | None | A touch slider library; free alternative is CSS scroll-snap with buttons scrolling the track | Instant slide change, no translation animation |
| 8 | CSS | Pointer hover on a solution column | Greyscale illustration opacity over coloured illustration | opacity 1 → opacity 0 | 300ms / 0ms / none | cubic-bezier(0.215, 0.61, 0.355, 1) | None | Plain CSS transition | Instant swap |
| 9 | CSS | Pointer hover on a contact or arrow card | Card background colour and arrow circle colour | #ffffff → #e1eaec; arrow circle #e1eaec → #36cd84 | 400ms card, 300ms arrow / 0ms / none | cubic-bezier(0.215, 0.61, 0.355, 1) | None | Plain CSS transition | Instant |
| 10 | CSS | Pointer hover on an arrow icon inside a card | Arrow icon colour | #001e22 → #ffffff | 400ms / 0ms / none | cubic-bezier(0.25, 1, 0.5, 1) | None | Plain CSS transition | Instant |
| 11 | CSS | Tab description expands or collapses | Tab content height container, all properties | height 0 → measured content height | 600ms / 0ms / none | cubic-bezier(0.165, 0.84, 0.44, 1) | None | Script measuring height plus CSS transition; free alternative is the grid-template-rows zero-to-one fraction technique | Instant height change |
| 12 | CSS | Mobile menu opens | Hamburger lines transform and width | two parallel lines → close mark | 300ms / 300ms delay on inner line / none | ease | Menu panel fixed under bar | Plain CSS transition | Instant morph |
| 13 | CSS | Any inline text link hover | Link colour | current ink → #357c55 | 400ms / 0ms / none | cubic-bezier(0.165, 0.84, 0.44, 1) | None | Plain CSS transition | Instant |
| 14 | JS, untriggered | Problem statement crosses viewport centre | Vector path stroke draw | stroke offset full → zero | Tied to scroll progress, no fixed duration / 0ms / none | Linear with scroll | Scrubbed by scroll position, reversible | A vector animation player; free alternative is stroke-dashoffset driven by a scroll listener | Path shown fully drawn |
| 15 | JS, untriggered | Page load | Hero background vector loop | Looping ambient shapes, opacity and position | Continuous loop / 0ms / none | Player-defined | Plays only while hero is on screen | A vector animation player; free alternative is a slow CSS keyframe drift of two blurred circles | Static wash, no loop |
| 16 | JS | Statistics band enters viewport | Figure count-up | 0 → final figure | 1200ms / 0ms / 120ms between figures | ease-out | Once only, at forty percent visibility | Intersection observer plus requestAnimationFrame; no library needed | Final figures shown immediately |
| 17 | JS | Tab dwell timer | Active tab progress bar width | 0 percent → 100 percent | 6000ms / 0ms / none | linear | Pauses when section off-screen, hovered, or focused | Small script; free alternative is a CSS animation restarted per tab | No auto-advance, bar hidden |
| 18 | CSS, untriggered | Slider pagination bullet changes | Bullet transform and position | scale 1 → scale 1.2 for active | 200ms / 0ms / none | ease | None | Slider library pagination; free alternative is plain buttons with a class toggle | Instant |

General motion rules: no element animates layout properties except the tab height container in row 11. Hover transitions never delay. Nothing bounces, overshoots, or uses a spring. The only infinite motion is the hero ambient loop and the muted placeholder video, and both pause when off-screen or when reduced motion is requested.

## Responsive

- At 1920 by 1000 the page is roughly 8700px tall; sections breathe at the large padding step and the container caps at 1440px.
- Below 992px: navigation collapses to the hamburger; heading sizes step down one notch, first level to 48px, second to 40px, third to 36px; product tabs stack with the visual panel below the tab list; statistics become two columns; the security card moves below its copy.
- Below 767px: global side padding 20px; solution columns stack; testimonial quote drops to 28px; contact card stacks with the illustration below the copy; footer link columns become two.
- At 390 by 844: hero headline renders at 28px, the mobile placeholder video replaces the desktop one, the page is roughly 10200px tall, and there is no horizontal scrolling at any width. Buttons remain at least 44px tall in touch contexts even though the desktop height is 40px.
- Dropdown panels never exceed the viewport width; on touch devices the first tap opens the panel and the second follows the link.

## What does not exist

- No pricing, plans, or billing toggle.
- No login, sign-up form, or account area; the only conversion is the contact button and mail link.
- No real client logos, press mentions, awards, or named organisations anywhere.
- No chat widget, cookie banner, exit popup, or newsletter capture.
- No search, filtering, or article pages; dropdown article rows are decorative placeholders that link to the example domain.
- No dark-mode toggle; dark sections are fixed bands in the layout.
- No map, address block, phone number, or social feed embed.

## Build

Build a single self-contained page with semantic landmarks: header, main, one section per numbered block, and footer. Use CSS custom properties for every palette and size token in §1 so the theme bands are variable swaps, not duplicated rules. Implement dropdowns with buttons and aria-expanded, tabs with the tablist pattern, and the slider with buttons plus scroll-snap or a transform track. Placeholder media are labelled boxes with the exact aspect ratios stated; the two placeholder videos are muted, looping, inline, and labelled, with poster frames drawn as pale gradient boxes. Keep total script small: navigation, tabs with timer, slider, count-up, and the scroll-drawn path. Everything must work with scripts disabled except tab auto-advance, the slider buttons, and the count-up, which degrade to static, fully readable content.

## Verify

- Header metadata present, title fictional, five tags on one line, one official site type.
- Palette hex values from §1 appear in the stylesheet; no other brand colour sneaks in.
- Every motion table row implemented with its exact duration and easing; reduced-motion mode removes loops, auto-advance, count-up, and scale hovers.
- Keyboard walk: navigation dropdowns, tabs with arrow keys, slider buttons, and footer links all reachable with a visible focus ring.
- At 390px wide there is no horizontal scroll, the hero headline is 28px, and only the mobile placeholder video shows.
- No real brand, person, organisation, place, price, or copied sentence appears anywhere; contact addresses sit on the example domain and never end a sentence.
- Amounts of money, if any are added in fictional copy, are written in words with no currency symbol or code.
