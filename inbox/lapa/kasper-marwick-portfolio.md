---
title: Kasper Marwick Portfolio
sourceUrl: https://plud.net/
siteType: Portfolio
author: tole
tags: product-design-engineer, selected-work, case-study, horizontal-cards, availability
---

# Kasper Marwick Portfolio

## Role

You are a front-end developer building a personal portfolio for Kasper Marwick, a fictional product design engineer, together with one fictional case-study page for his project Shelfmark. The homepage is quiet and spacious: a fixed pair of circular header buttons floating over a near-white page, a large friendly hero heading whose three role words carry hand-drawn coloured underlines, two short introduction paragraphs, an availability line with a breathing green dot and a copy-email action, a horizontally scrolling strip of seven large project cards, two low side-project tiles, and a single-line footer. The case-study page is a calm sequence of copy blocks alternating with wide labelled media frames and two-image stacks. Every person, project, company, product, place, address, and line of copy in this prompt is invented for this build. Add nothing beyond this specification: no portrait photograph, no testimonial wall, no pricing, no blog index, no contact form, no newsletter prompt, and no banner of any kind.

## Goal

One self-contained site experience that feels like a clean sheet of paper with a band of dark, saturated project cards running through it. The reading column is narrow and centred, the type is a neutral variable sans-serif with a monospace companion for tiny labels, and colour is used sparingly: near-black ink on white, mid greys for secondary copy, a green availability dot, three soft underline strokes in yellow, pink, and teal, and the strong card backgrounds. The character of the site lives in its small, polished motions — content fading and rising a few pixels on load with a gentle spring, underline strokes redrawing themselves when a role word is hovered, cards lifting while a shine follows the pointer and their screenshots drift with parallax, a tooltip that waits before appearing over the email action, a confetti burst when the address is copied, a menu whose items cascade in, and a small asterisk that turns almost imperceptibly forever and spins twice when its tile is engaged. Motion timings come first from rendered capture at desktop and mobile sizes, then from measured stylesheet values; anything not observed or measured is marked not recorded and must rest still or change state plainly. All screenshots and artwork are labelled placeholder panels. Nothing external is loaded and no real person, client, product, or place is referenced anywhere.

## Rules

- Use only the fictional name, projects, companies, products, and copy written in this prompt. Never substitute a real designer, client, company, or social profile.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including gradients, shadows, borders, placeholder fills, hover fills, or inline styles. Tones outside that list — the yellow, pink, and teal underline strokes, the deep green of one card, and the pale hairlines — are described in words only and mixed from the measured colours at partial opacity where possible, or approximated in words without a new hex value.
- Motion must follow the motion table exactly. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep the element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, remove every transition and animation in the motion table — no reveal, no breathing dot, no spinning asterisk, no card lift or shine, no tooltip fade, no confetti, no menu cascade — while keeping all content readable and every control usable.
- All links point to in-page anchors, to the fictional case-study page, or to addresses ending in .example. The contact address is hello@kaspermarwick.example. The two side-project tiles link to .example addresses.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: project screenshot, shelf view".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind, in any language, and no small floating consent icon either.
- There is no form anywhere. The email action copies the fictional address, briefly changes its label, and fires a small confetti burst; it never opens a form or a mail client by itself.
- The fourth and sixth work cards are light cards with no tagline-driven dark panel: one of them carries no tagline at all. Do not invent taglines, logos, or dark backgrounds for them.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #fff: the page ground, the light cards, the header button surfaces, and text on dark card panels.
- Near-black ink #171717: primary text, headings, and the dark grey background of the first work card.
- Muted grey #737373: secondary copy, small labels, and the footer line, with softer copy and hairline tones mixed from ink at partial opacity over white.
- Availability green #22c55e: the small round dot in the availability line and the soft ring it breathes.
- Crimson #D4424F: the background of the third work card.
- Violet #641ADC: the background of the fifth work card.
- Royal blue #1853E8: the background of the seventh work card.

The second work card sits on a deep green described in words only, mixed from the availability green darkened with ink. The two light work cards are white with a pale scrim mixed from ink at very low opacity. The three hero underline strokes are a soft yellow, a soft pink, and a soft teal, each drawn as two overlapping hand-drawn strokes of different widths and opacities; they carry no hex value in this list and are described in words only. A dark appearance variant exists behind the preferences button: near-black ground, white text, and a pure blue accent described in words, again with no further hex value. Shadows are soft and neutral, mixed from ink at low opacity. Corners are generously rounded on the work cards — about twenty pixels, roughly five percent of the card width — fully round on the header buttons and the availability dot, and modestly rounded on tiles, tooltips, and media frames. Borders are thin hairlines mixed from ink at low opacity.

Typography by character only, never by name. The site uses a clean neutral variable sans-serif throughout, with a monospace companion reserved for tiny labels and metadata. Body copy is fluid, roughly sixteen to eighteen pixels with a relaxed 1.6 line height and regular weight. Section headings are fluid up to about twenty-four pixels, medium-semibold weight around 560, with a 1.3 line height. The hero heading is fluid from about thirty-two to forty-eight pixels, semibold, tightly leaded, with slightly tightened letter spacing. Small labels run at about eleven to twelve pixels. Variable weights step through the middle range — regular for copy, medium for labels and card names, semibold for headings — and nothing is set in a serif or display face anywhere. Headings are sentence case and never shout in uppercase.

## Fixed header controls

A fixed bar overlays the top of the page across a centred column wider than the reading column, roughly fifty-four rem at most, with the bar itself ignoring pointer events so the page beneath stays usable. At its left edge sits a circular menu button and at its right edge a circular preferences button, each about forty-four pixels across, white at partial opacity with a twelve-pixel backdrop blur, a hairline border, and a small centred icon placeholder. The menu button carries the accessible label "Open navigation" and the preferences button "Open preferences". There is no visible wordmark, no inline navigation links, and no call-to-action in the bar at either captured size; at the mobile size the two circles simply move to the narrower edges. Hovering or pressing either button shifts its background, shadow, and icon over 220 ms, as listed in the motion table. The same two buttons appear on the case-study page.

## Navigation menu panel

Clicking the menu button opens a navigation panel whose corner radius animates over 620 ms with a smooth decelerating curve. Inside, five fictional navigation items — "Home", "Selected work", "Side projects", "Shelfmark case study", and "Contact" — cascade in one after another, each item animating over 500 ms with a 65 ms stagger between items, followed by four fictional social links pointing to .example addresses, each animating over 500 ms with a tighter 45 ms stagger. The items are plain text links in the primary sans-serif; the social links are smaller and muted. Closing the panel reverses the radius change over a measured 250 ms. The panel is dismissed by the same button, by choosing a link, or by pressing Escape. Do not add a search field, a language switcher, or a sign-in action to the panel.

## Preferences panel

Clicking the preferences button opens a small preferences panel offering appearance choices in plain words: a light appearance, a dark appearance, and a technical appearance with the blue accent described in the palette section. Choosing one recolours the whole page — ground, ink, hairlines, and button surfaces — with the body background and text colour cross-fading over a measured 180 ms. The panel itself carries no other settings: no font-size slider, no language list, no account controls. Its opening motion beyond the header-button shift is not recorded, so it appears plainly or with the same radius character as the menu without an invented duration. Under reduced motion the appearance change is instant.

## Hero

The hero sits in the centred reading column, at most forty rem wide, with generous white space above it below the fixed buttons. The main heading reads, in invented words: "Hi, I'm Kasper Marwick — a Product Design Engineer. I turn fuzzy problems into shipped software." The three role words — Product, Design, and Engineer — are links to a fictional definition page reached by an in-page anchor, and each carries a hand-drawn underline made of two overlapping strokes: Product in soft yellow, Design in soft pink, Engineer in soft teal, the heavier stroke nearly opaque and the lighter one about half opacity, the second stroke starting 90 ms after the first when redrawn. Hovering a role word lifts the word slightly, redraws its underline strokes, and shows a small role tooltip; the timings differ per word and are listed in the motion table. On load the heading fades in while rising about seven pixels and unblurring, over 450 ms with a gentle spring character. No portrait, badge, logo row, or scroll indicator accompanies the heading.

## Introduction paragraphs

Two paragraphs follow the heading in the body copy style. The first, in invented words, explains that Kasper works with founders and technical teams to turn rough ideas into clear, usable products, from first thinking and early sketches through finished interactions and production-ready front end, and that with well over a decade across design and engineering one person carries each job from first idea to shipped software. The second paragraph, also invented, describes his edge as judgement built at two fictional companies — a question-and-answer community called Harbor Forums and a design-tool company called Pixelboard — and across years of startups: spotting the real constraint, choosing what matters, keeping things simple without losing the idea, and sweating every state and interaction. It closes with a bolded sentence to the effect that automated tools speed up his research, prototyping, building, and testing, but never decide — he does. Keep both paragraphs short and plain; no drop cap, pull quote, statistics row, or client logo strip accompanies them. On load each paragraph reveals with the same 450 ms fade, rise, and unblur as the heading.

## Availability line and email action

Below the paragraphs sits a single availability line: a small round green dot that breathes — its soft outer ring swelling from about three pixels to about six and back over 2400 ms, ease-in-out, forever — beside the label "Open to new projects" in medium weight, followed by an email action labelled "Email me". Hovering or focusing the email action shows a small tooltip bubble above it after a deliberate 360 ms wait, fading and scaling in over 150 ms with an ease-out curve, and fading out over 50 ms when the pointer leaves; the tooltip shows the fictional address hello@kaspermarwick.example. The action's own background and shadow shift over 180 ms on hover, and its inner label content animates over 600 ms with a spring character during the hover and copy sequence. Clicking the action copies the address, flips the label to a brief copied state, and fires a confetti burst from an invisible canvas layer behind the introduction: a few hundred small pieces in the underline colours, tossed upward, swaying as they fall under gravity, holding briefly, then fading. The burst's exact rendered timing is not recorded; measured values suggest a hold of about 600 ms and a fade of about 300 ms, and the label returns to "Email me" plainly after a short pause. The canvas is decorative and hidden from assistive technology. Under reduced motion there is no breathing ring, no tooltip fade, and no confetti; the label still confirms the copy.

## Selected work strip

A section heading "Selected work" in the heading style opens the work section, aligned with the reading column. Beneath it, seven large project cards sit in a horizontal strip that scrolls sideways with mandatory snap points and a grab cursor, each card at least as wide as the reading column, separated by a gap that grows with the viewport, so the next card always peeks in from the right edge and invites dragging. Each card is a link to a fictional case-study page by in-page anchor, except the first, which leads to the Shelfmark case-study page described later. Every card carries a labelled screenshot placeholder panel filling most of the card, a padded copy panel at the bottom with the project name in medium weight and a one-line invented tagline beneath it, and a shine layer that follows the pointer. On hover a card lifts with its shadow deepening over 700 ms, its screenshot drifts and scales gently over 900 ms, its copy rises a few pixels over 700 ms, and the shine fades in over 600 ms while tracking the pointer position with 120 ms linear smoothing on each axis. As the strip scrolls, each screenshot parallaxes sideways by a small percentage against its card; that scroll-linked drift has no recorded duration because it is driven directly by scroll position. The seven fictional projects, in order, are:

- Shelfmark, on a dark grey ground mixed from ink: "Software that fits the way you already work." Placeholder label: "Placeholder: project screenshot, project shelf".
- Quicktill, on the deep green ground described in words: "Spend your time running the shop, not the software." Placeholder label: "Placeholder: project screenshot, till dashboard".
- Carebridge, on the crimson ground: "One calm platform for health-plan agencies." Placeholder label: "Placeholder: project screenshot, member overview".
- Lexfield, a light card with a pale scrim, no tagline and no logo: the name alone over its placeholder. Placeholder label: "Placeholder: project screenshot, document review".
- Matchday, on the violet ground: "Find games happening nearby, and people keen to play." Placeholder label: "Placeholder: project screenshot, nearby matches".
- Supperloop, a light card with a pale scrim: "A food helper that fits the person, the occasion, and the cupboard." Placeholder label: "Placeholder: project screenshot, recipe suggestions".
- Quotejet, on the royal blue ground: "Quoting tools that keep agents quick, not stuck repeating themselves." Placeholder label: "Placeholder: project screenshot, quote builder".

Text on the dark and saturated cards is white; text on the two light cards is ink. No card carries tags, dates, awards, or a separate call-to-action. On load the section heading, the strip, and the section as a whole reveal with the same 450 ms fade, rise, and unblur as the hero. At the mobile size the strip still scrolls sideways with snap points, each card nearly filling the screen width with the next card peeking in.

## Side projects

A section heading "Side projects" opens the final homepage section, aligned with the reading column. Two wide, low tiles stack beneath it, each a link to a .example address, with a small icon on the left, a project name in medium weight, a one-line invented description, and a small arrow that fades and slides in on hover over 180 ms while the tile's shadow deepens over the same 180 ms. The first tile, "Keyplay Kids", carries a smiley-face icon and the description, in invented words, of playful drills that teach children the basics of mouse and keyboard; hovering it animates the smiley — eyes and mouth shifting over a measured 100 ms, cheeks fading and moving over a measured 160 to 180 ms. The second tile, "Plaintext Pad", carries an asterisk icon and the description, in invented words, of a spare keyboard-first plain-text editor for desktop computers. Its asterisk turns continuously and almost imperceptibly, one full rotation over 25450 ms, linear, forever; engaging the tile — hovering or clicking it — gives the asterisk an impulse spin of two full turns over 1800 ms with a long decelerating curve, after which the slow idle turn resumes. No further tiles, badges, or download buttons appear.

## Footer

The homepage closes with a single quiet footer line in small muted text aligned with the reading column: a copyright symbol, the current year, and the fictional name "Kasper Marwick". Nothing else lives in the footer — no location line, no email address, no social links, no legal links, and no back-to-top button. The case-study page ends with the same single line.

## Shelfmark case-study page

The case-study page shares the fixed header buttons, the near-white ground, and the reading column, and tells one story in alternating copy blocks and media frames. It opens with a large heading in invented words: "Shelfmark gathers the work scattered across apps into one clear place." An introduction paragraph explains, in invented words, that Kasper explored a desktop workspace that collects tasks, messages, meetings, links, and documents around each project rather than around each app, with the simple aim of returning people to context without starting over each time. A wide media frame follows, up to about sixty-five rem, holding a labelled placeholder: "Placeholder: workspace view, project shelf with recent items and a suggested related item".

The first copy block describes the shelf idea in invented words: each project becomes a shelf for work from every app, new and archived items stay near, and quiet suggestions surface useful links without taking over the screen. A still wider frame, up to about eighty rem, follows: "Placeholder: day view beside a calendar, joining meetings, tasks, projects, and files".

The second copy block turns to time, in invented words: files, meetings, tasks, and commitments for each project sit side by side, so the day can be laid out without hopping from a calendar to several source apps. A frame up to about seventy-two rem follows: "Placeholder: navigator view, piles of project material beside a related-work panel".

The third copy block describes the navigator in invented words: a project becomes a living set of material that can be searched, filtered by app, opened pile by pile, and gathered for the moment without moving or copying the originals. A two-image stack follows, each frame labelled: "Placeholder: navigator in two states, compact and expanded piles" and "Placeholder: navigator search with filtered results, app groups, and multi-select".

A further wide frame shows the streams view before its copy block: "Placeholder: streams in three states, piles, a fresh pile, and a nested project menu". The fourth copy block then explains streams in invented words: a pile can stand for a subject, a phase, a team, or a point in the work, and new groups grow out of what is already on screen, keeping organisation close to the material itself. A final two-image stack closes the page: "Placeholder: colourful pile icons for lists, notes, people, documents, archives, and drafts" and "Placeholder: a stream with a candidate pile open beside a page preview".

Copy blocks stay within the forty-rem reading column while media frames break wider, centred, with modest rounded corners and hairline borders. On load, the heading, introduction, copy blocks, frames, and stacks reveal with the same 450 ms fade, rise of about eight pixels, and unblur as the homepage. The page carries no links in its body copy, no previous-or-next project navigation, no metrics band, and no call-to-action beyond the shared header buttons and the single footer line. Moving between the homepage and this page fades and blurs the content out over a measured 140 ms and back in over a measured 220 to 250 ms with a smooth decelerating curve; that route transition was measured in the stylesheet rather than rendered in capture.

## §8A Motion Table

Rendered capture at 1440 by 900 recorded 224 started animations and transitions; at 390 by 844 it recorded 77. The dominant rendered events at desktop size were the card shine tracking the pointer, card and copy transforms, screenshot drift, header-button background and shadow shifts, and underline stroke opacity; at mobile size the shine tracking dominated, with the reveal, menu cascade, breathing dot, and asterisk motions present at both sizes. Measured stylesheet values below fill in phases rendered capture does not surface, such as the tooltip fade-out, the menu close, and the route transition.

| Trigger | Element | Effect | Duration | Delay | Easing | Keyframes / notes | Status |
|---|---|---|---|---|---|---|---|
| Load | Hero heading, introduction paragraphs, availability block, work heading, card strip, side-projects section | Fade in, rise about 7–8 px, unblur from a slight blur | 450 ms | 0 ms | Spring character with a slight overshoot | Paired animations per block; runs once on load at both sizes | Rendered |
| Load | Case-study heading, copy blocks, media frames and stacks | Same fade, rise, and unblur | 450 ms | 0 ms | Spring character | Same reveal character as the homepage | Rendered character, measured initial states |
| Continuous | Availability dot | Soft ring swells from about 3 px to 6 px and back | 2400 ms, infinite | 0 ms | ease-in-out | Confirmed running after load, after scroll, and at the end of capture at both sizes | Rendered |
| Continuous | Asterisk icon on the second side-project tile | One full slow rotation | 25450 ms, infinite | 0 ms | linear | Confirmed running throughout capture at both sizes | Rendered |
| Hover or click | Asterisk icon | Impulse spin of two full turns, then idle resumes | 1800 ms | 0 ms | cubic-bezier(0.12, 0.75, 0.22, 1) | Rendered at both sizes | Rendered |
| Hover | Role word "Design" and its underline strokes | Word lifts and tilts slightly; two strokes redraw, second stroke offset | 640 ms strokes | 0 ms and 90 ms per stroke | cubic-bezier(0.16, 1, 0.3, 1) | Word lift transitions of 420 ms with an overshoot curve and 260 ms ease-out also rendered | Rendered |
| Hover | Role words "Product" and "Engineer" and their strokes | Word lifts; strokes redraw | 420 ms and 380 ms strokes | 0 ms and 90 ms per stroke | cubic-bezier(0.2, 0, 0, 1) and steps(14, end) | Measured stylesheet values; only the middle word's redraw was rendered | Measured stylesheet |
| Hover | Role tooltip above a role word | Small tooltip appears | 140 ms | 0 ms | ease-out | Rendered at both sizes | Rendered |
| Hover or focus | Email tooltip | Bubble fades and scales from 0.95 to 1 above the action | 150 ms in, 50 ms out | 360 ms before appearing | ease-out | Fade-in rendered at desktop size; fade-out measured | Rendered and measured |
| Hover | Email action | Background and shadow shift; inner label content animates | 180 ms surface, 600 ms label | 0 ms | cubic-bezier(0.2, 0, 0, 1) surface, spring character label | Both rendered at desktop size | Rendered |
| Click | Email action | Address copied, label flips to a copied state, confetti burst from the canvas layer | not recorded | 0 ms | not recorded | Measured hold about 600 ms and fade about 300 ms; a few hundred pieces with sway and gravity | Not recorded rendered; measured values noted |
| Hover | Work card | Card lifts, shadow deepens | 700 ms | 0 ms | cubic-bezier(0.2, 0, 0, 1) | Rendered repeatedly at desktop size | Rendered |
| Hover | Work-card screenshot | Screenshot drifts and scales gently | 900 ms | 0 ms | cubic-bezier(0.2, 0, 0, 1) | Rendered at desktop size | Rendered |
| Hover | Work-card copy panel | Copy rises a few pixels | 700 ms | 0 ms | cubic-bezier(0.2, 0, 0, 1) | Rendered at desktop size | Rendered |
| Hover and pointer move | Work-card shine layer | Shine fades in and tracks the pointer on both axes | 600 ms opacity, 120 ms per axis | 0 ms | cubic-bezier(0.2, 0, 0, 1) opacity, linear tracking | The most frequent rendered events at both sizes | Rendered |
| Scroll or drag | Work-card strip and screenshots | Strip scrolls sideways with snap points; screenshots parallax against their cards | not recorded | 0 ms | not recorded | Driven directly by scroll position; no duration exists | Not recorded |
| Hover or press | Header menu and preferences buttons | Background, shadow, colour, and icon transform shift | 220 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered at both sizes | Rendered |
| Click | Navigation menu panel | Corner radius animates open; close reverses faster | 620 ms open, 250 ms close | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) | Open rendered at both sizes; close measured | Rendered and measured |
| Click | Menu items | Five items cascade in | 500 ms each | 65 ms stagger | cubic-bezier(0.16, 1, 0.3, 1) | Rendered at both sizes | Rendered |
| Click | Menu social links | Four links cascade in after the items | 500 ms each | 45 ms stagger | cubic-bezier(0.16, 1, 0.3, 1) | Rendered at both sizes | Rendered |
| Hover | Side-project tile | Shadow deepens; arrow fades and slides in | 180 ms | 0 ms | cubic-bezier(0.2, 0, 0, 1) | Rendered at desktop size | Rendered |
| Hover | Smiley icon on the first side-project tile | Eyes and mouth shift; cheeks fade and move | 100 ms eyes and mouth, 160–180 ms cheeks | 0 ms | ease-out | Measured stylesheet values | Measured stylesheet |
| Click | Preferences appearance choice | Whole page recolours between light, dark, and technical appearances | 180 ms | 0 ms | cubic-bezier(0.2, 0, 0, 1) | Measured body background and colour transition | Measured stylesheet |
| Navigation | Page content between homepage and case study | Content fades, blurs, and shifts out, then back in | 140 ms out, 220–250 ms in | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) | Measured stylesheet values; not rendered in capture | Measured stylesheet |
| Any | Consent or cookie banner | Does not exist; build none | not recorded | not recorded | not recorded | No banner at either captured size | Does not exist |

Inspection-only values that must not be borrowed for other elements: generic utility transitions belonging to pages outside this specification, and any one-millisecond reduced-motion override, which exists only to switch motion off.

## Responsive

Two viewport sizes were captured for this specification: a desktop size of 1440 by 900 and a mobile size of 390 by 844. Measured breakpoints sit at forty, forty-eight, sixty-four, eighty, and ninety-six rem, with hover-dependent rules gated behind hover-capable, fine-pointer conditions; claim nothing about intermediate sizes beyond fluid behaviour between the two captured sizes. At the desktop size the reading column is centred at forty rem, the header column reaches about fifty-four rem, gutters are generous, the hero heading reaches its largest fluid size, work cards are at least the column width with the next card peeking in, and case-study media frames break out to sixty-five, seventy-two, and eighty rem. At the mobile size the same single column narrows to the screen minus modest gutters, the hero heading steps down toward its smallest fluid size, the two header circles sit at the screen edges, the work strip still scrolls sideways with snap points and each card nearly fills the width, the side-project tiles stack full-width, and case-study frames fit the screen width while copy keeps its measure. The reveal, breathing dot, asterisk motions, menu cascade, and shine tracking run at both sizes with the same timings; card hover lift and the email tooltip are pointer behaviours and simply do not arise on touch, where tapping the email action still copies the address. No tablet layout was verified.

## What does not exist

- No consent or cookie banner, popup, or floating consent icon, in any language.
- No portrait photograph, logo row, testimonial, award badge, or statistics counter.
- No contact form, newsletter form, email input, or any form at all.
- No pricing, blog index, comment section, or search field.
- No footer location line, footer email, footer social links, or legal links; the footer is one copyright line.
- No tagline or logo on the fourth work card, and no dark background on the two light cards.
- No previous-or-next navigation, metrics band, or body links on the case-study page.
- No real person, client, company, product, place, address, or copy from any existing portfolio; everything is fictional and written for this build.
- No chat widget, language switcher, sign-in action, or back-to-top button.
- No autoplaying video or audio anywhere; the only canvas is the decorative confetti layer behind the introduction.

## Build

Build one self-contained site with no external requests: no web fonts, no image files, no scripts loaded from elsewhere, and no network calls of any kind. Use generic font stacks chosen by character — a clean neutral variable sans-serif for everything, with a monospace stack for tiny labels. Every screenshot, icon, and media frame is a labelled placeholder panel using only the seven measured colours at full or partial opacity, with the underline strokes, deep green card, dark appearance, and hairlines described in words and mixed from those colours where possible. Implement the reveal, breathing dot, asterisk idle and impulse spins, underline redraws, role and email tooltips, email copy with confetti, card lift with pointer-tracking shine and scroll parallax, header-button shifts, menu cascade, appearance switch, and route transition with exactly the durations in the motion table; everything marked not recorded rests still or changes state plainly. The page must never trap the visitor: without scripting the content shows directly at full opacity, the menu and preferences panels stay closed but their buttons remain labelled, and under reduced motion all motion is removed while content, menu, preferences, and the email copy remain fully usable. Links point only to in-page anchors, the fictional case-study page, or .example addresses, and the email action copies hello@kaspermarwick.example. Keep the reading column at forty rem, the header column near fifty-four rem, card corners near twenty pixels, and the work strip horizontally scrollable with snap points at every size.

## Verify

- Check that the only hex values anywhere in the build are the seven listed in the palette section.
- Check the load reveal end to end: heading, paragraphs, availability block, work heading, card strip, and side-projects section fade, rise about seven to eight pixels, and unblur over 450 ms with a spring character, running once only.
- Check that the availability dot breathes over 2400 ms ease-in-out forever, the asterisk turns once per 25450 ms and impulse-spins two turns over 1800 ms when its tile is engaged, and the middle role word's underline redraws over 640 ms with its second stroke delayed 90 ms.
- Check the email sequence: tooltip waits 360 ms, fades in over 150 ms and out over 50 ms, the action surface shifts over 180 ms, and clicking copies hello@kaspermarwick.example, flips the label, and fires the confetti burst.
- Check card hover: lift and shadow over 700 ms, screenshot drift over 900 ms, copy rise over 700 ms, shine fade over 600 ms with 120 ms linear pointer tracking, and scroll parallax with no invented duration.
- Check the menu: radius opens over 620 ms, five items cascade at 500 ms with 65 ms stagger, four social links follow at 500 ms with 45 ms stagger, and the panel closes over 250 ms; header buttons shift over 220 ms.
- Check that no banner, form, portrait, testimonial, pricing, blog, chat widget, video, or audio exists, that the fourth card has no tagline, and that the footer is a single copyright line.
- Check that every name, project, company, and line of copy is the fictional one written in this prompt, that links end in .example or are in-page anchors, and that the only email address is hello@kaspermarwick.example.
- Check the layout at 1440 by 900 and at 390 by 844, including the sideways card strip and edge header buttons at the mobile size, and make no claim about any other size.
- Check that all placeholder panels carry descriptive labels and that the page reads coherently with placeholders unfilled, scripting disabled, and reduced motion requested.
