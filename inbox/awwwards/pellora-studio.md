---
title: Pellora Studio
sourceUrl: https://www.molly.studio/
siteType: Agency & Studio
author: tole
tags: design-studio, acquisition-announcement, project-cards, writing-list, monochrome
---

# Pellora Studio

## Role

You are a front-end developer building the homepage of Pellora Studio, a fictional independent product-design studio, as one long acquisition announcement page, plus one long-form article section rendered beneath it on the same page. The homepage reads top to bottom in this order: a quiet header carrying the studio wordmark and a single-letter mark, a large announcement headline with a date, a wide hero film area, a founding story with two numbered ground rules, a list of nine project cards in coloured panels, a short partnership and artificial-intelligence reflection, a list of seven writing cards with bylines, a paragraph about community events, an explanation of why the studio is joining a larger commerce platform, a founding-team line and sign-off, and a footer with a large single-letter mark and a Close button. After the footer, the article section — titled "First Principles" in this fictional build — presents a date, a subtitle, a short introduction, three numbered principles, a film still panel, and a closing letter mark. There is no separate About page, no services page, no contact page, no shop, no form, and no navigation menu in this build, because none of those views belong to the verified structure; the page is a single announcement with one article section attached. All film and imagery is shown as labelled placeholder boxes; no real media is loaded, and no external assets, fonts, scripts, or network requests are fetched.

## Goal

The page should feel like a calm, confident letter printed on white paper. The ground is white from top to bottom, the text is black with grey secondary passages, and colour appears almost only inside the nine project panels — black, pink, cream, grey-blue, and pale yellow — where tilted image cards sit like prints laid on coloured card. Typography does the heavy lifting: one very large bold headline near the top, small grey body text in a narrow reading column, and small uppercase labels for dates and bylines. Nothing shouts. The announcement is the whole point of the page, so the founding story, the project evidence, the writing list, and the reasoning for joining the larger platform unfold in a single unhurried scroll, each section given generous white space before the next begins. The article section at the end keeps the same restraint: a white sheet-like block with a title, three principles stated as short bold sentences, and quiet supporting lines. Motion, where it is recorded at all, is a gentle reveal as content enters view and soft state changes on cards and the letter mark; everything comes to rest fully readable, nothing loops for attention, and no element depends on animation to become legible.

## Rules

- Use only the fictional studio name, platform name, project titles, article titles, people, dates, counts, and copy written in this prompt. Invent no further sections, projects, articles, partners, people, addresses, or contact details.
- Keep the palette to the measured hex values listed in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; every other tone — pink, cream, pale yellow, and the softer panel colours — is set as a named colour word or mixed from the measured colours at partial opacity, never as a new hex value, and never in rgb, rgba, hsl, or hsla notation.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration, delay, easing, or visual property is marked not recorded, keep that element settled in its final readable state with no invented timing and no invented visual change.
- The hero film area and the article film block are still placeholder panels. No video plays, no canvas renders, and no blurred backdrop is animated, because playback was not verified as a working part of the experience.
- The article section is a static section on the same page. It does not open as an overlay, has no working pull handle, and its close control, where shown, is inert.
- The Close button in the footer is inert text-like UI: clicking it navigates nowhere, closes nothing, and shows no confirmation state.
- Project and writing cards are presentational. They do not navigate to case-study or article pages, because no destination pages belong to this build.
- The single-letter mark in the header and footer is a static graphic mark. No tap-count surprise, letter flip, or hidden interaction is built.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: hero film still, wide studio scene".
- The only email-style contact pattern permitted anywhere, if one is ever needed, is a fictional address on the .example domain, and the only links permitted are inert in-page anchors.
- Respect reduced-motion preferences: under reduced motion every reveal and state change is skipped and all content rests settled and fully opaque.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these hex values, may appear in the build. The measurements establish the monochrome family and one blue accent; the exact role of each value was not separately verified, so the roles below are the build assignment, matched to the tones observed on screen — white ground, black text, grey secondary text, pale grey panel and hairline tones, a grey-blue, a pale blue wash, and a single saturated blue reserved for the smallest accents:

- Pure black #000000: primary headline and body text, the black project panel, and the letter mark.
- Near-black: strong secondary text and panel detailing where pure black would be too hard.
- Dark grey: subheadings and emphasised body passages.
- Mid-dark grey: quiet headings and card titles on light panels.
- Secondary grey #595959: the small grey body text, dates, and bylines.
- Grey-blue #73808C: the grey-blue project panel family and muted placeholder fills.
- Pale grey-blue #BABFC5: hairlines, card borders, and the lightest panel edging.
- Pale blue wash #E6F3FD: the softest tinted placeholder fill and article-section detailing.
- Light grey and lighter grey: alternating quiet grounds behind card groups and placeholder boxes.
- Pale neutral: hairline dividers and placeholder borders.
- White #ffffff: the page ground, card faces, and text on black or coloured panels.
- Saturated blue #19A0FC: the single accent, used sparingly for a small label, focus indication, or one detail in a placeholder; never as a section ground.
- Translucent blacks: measured alpha-black values, used only where a soft shadow or dimmed layer is unavoidable, and kept subtle.

Colour beyond these values is described in words only, because no further hex values were measured: pink, cream, and pale yellow for three of the project panel families, plus the photographic tones inside the tilted image-card placeholders. Set those tones as named colour words or as opacity mixes of the measured colours; never write them as new hex values.

Typography is described by character only; no proprietary or named font is specified. One clean, plain, neutral sans-serif carries the whole page — headings, body, labels, and bylines. The announcement headline is very large, bold, and tightly set, allowed to wrap across several lines in a narrow column. Section-level headings and the article title are bold sans-serif at a clearly smaller scale. Body text is small, regular weight, grey, with relaxed line height in a narrow reading measure. Dates, bylines, and small labels are smaller still, with uppercase used for the smallest labels and generous letter spacing. Project and writing card titles sit between body and heading scale, semibold, black on light panels and white on dark ones. No serif, script, or monospace face appears anywhere. If a generic stack is needed, use a plain sans-serif stack throughout and let weight, size, and colour carry the hierarchy.

## §2 Header

A quiet header sits at the top of the white page. It carries the wordmark "Pellora" as plain bold sans-serif text and a single-letter "P" mark as a simple graphic; the exact left-right arrangement is kept minimal, with the mark reading as the studio's button-like emblem and the wordmark naming the studio. There is no navigation menu, no list of page links, no search field, no account icon, and no call-to-action button in the header, because none belongs to the verified structure — this is an announcement page, not a marketing site with routes to sell. The header ground is the same white as the page, with no border, shadow, or sticky behaviour specified; it simply opens the letter. The letter mark is static in this build: it does not flip, expand, count taps, or trigger any surprise, whatever hidden behaviour a mark like this might suggest. Keep the header's vertical padding generous so the headline below it feels like the true start of the page.

## §3 Announcement headline and date

Directly below the header, in the narrow reading column, sits the announcement itself. A small uppercase grey label gives the date: "March 12, 2026". Beneath or above it — date first, headline second, as a letter would read — stands the headline in very large bold black sans-serif: "Pellora Studio is joining Northcart". Northcart is the fictional commerce platform named throughout this prompt; no other company name appears. The headline is the largest type on the page and is allowed to wrap over multiple lines; it is not centred as a poster, but set in the same narrow column as the body text so the whole page reads as one letter. No subheading, standfirst, button, social-proof strip, or scroll indicator accompanies it. The date and headline arrive settled and fully readable; any reveal motion follows the motion table only.

## §4 Hero film area

Below the headline stretches a wide film panel, noticeably wider than the reading column, with softly rounded corners implied by the card language of the page. In this build it is one labelled placeholder box reading "Placeholder: hero film still, wide studio scene", filled from the pale grey and pale blue wash tones so it reads as a calm, bright rectangle rather than a broken embed. Behind or beneath the panel a very soft blurred wash may be suggested with a pale named colour at low opacity, echoing a blurred backdrop, but no canvas renders and nothing moves inside the panel. There is no play button, no timeline, no mute toggle, no caption, and no poster text, because no playback controls belong to the verified build. The panel's job is purely compositional: a wide, quiet, image-shaped pause between the headline and the founding story. Keep its aspect ratio cinematic and its margins generous, aligned to the page's wider container while the text column stays narrow.

## §5 Founding story and ground rules

The founding story returns to the narrow reading column in small grey body text, broken into short paragraphs with comfortable spacing. The copy, in order, reads in substance as follows. It feels longer, but Pellora was co-founded only two years ago. The team began with two ground rules, presented as a numbered list set slightly apart from the surrounding paragraphs, with the numbers visible and the rule text given a touch more weight than the body copy:

1. "The work happens in person — in our own room, with people we genuinely like working with."
2. "Every project we accept has to excite us."

The paragraphs continue: the first rule held up completely; the second mostly did too. There was no master plan for what the studio would become, but the team trusted that the work itself would point the way, and that working alongside people they respect and trust would let them take on almost any challenge. Over two years, the letter says, the team learned more than in any earlier role or project, and made the best work of their careers so far. Keep the tone plain and first-person plural throughout. No pull-quote, statistic, photograph, signature image, or highlighted callout interrupts this section; it is text only, and its restraint is the design.

## §6 Project list

Next comes the evidence: nine project cards, each a coloured panel — drawn from black, pink, cream, grey-blue, and pale yellow, repeating the family across the nine — holding a tilted image card and a one-line description. The tilt is a gentle rotation of the inner image placeholder, like a print laid at a slight angle on coloured card; the panel itself stays axis-aligned, with rounded corners and generous internal padding. Each card shows exactly three things: the tilted labelled placeholder, the project title in semibold type, and the one-line description in smaller text. The nine projects, in order, with their fictional titles and descriptions:

1. "Hartwell & Co." — a rebuilt website for a world-renowned branding agency. Placeholder: tilted website screenshot card.
2. "Open Window" — a fresh design system and a new way to browse a global creative platform. Placeholder: tilted interface card.
3. "Aurora Buds" — launch work for a new generation of wireless earbuds with a large hardware marketing team. Placeholder: tilted product card.
4. "Northstar Models" — a new home for a family of artificial-intelligence models, built with a partner studio. Placeholder: tilted model-overview card.
5. "June Castellan" — a digital identity and gallery for an illustrator based in a large coastal city. Placeholder: tilted illustration card.
6. "Harbour Fund" — a research hub and component system for an investment fund. Placeholder: tilted research-dashboard card.
7. "Night Run Tour" — a worldwide evening running-event site built with a sportswear label and a partner studio. Placeholder: tilted event-photograph card.
8. "Pocket Ledger" — website strategy for a pocket-sized wealth-management app, shaped with a partner studio. Placeholder: tilted app-screen card.
9. "Orbital Capital" — a hands-on interactive three-dimensional piece for a digital-asset investment fund. Placeholder: tilted interactive-scene card.

Text on the black panel is white; text on pink, cream, grey-blue, and pale yellow panels is black or dark grey for legibility. The cards stack in a single column in the reading flow, each panel wide enough to feel like a chapter break, with consistent gaps between them. No card carries a date, category tag, award badge, client logo, or "view case study" link, and no card navigates anywhere. Below the ninth card, three short paragraphs in the narrow column reflect on the list: more than twenty-eight brands have partnered with the studio, and almost by accident the team found itself running a studio in the middle of an artificial-intelligence boom; in the last two years, about half of the projects have involved artificial intelligence; and along the way the studio built an extensive library of frameworks and thinking about how the team works, and how products and the web ought to behave and present content.

## §7 Writing list

The writing list follows, introduced without ceremony — the cards themselves are the section. Seven writing cards stand in a single column, each a quiet white or very light grey face with a pale hairline border and rounded corners, showing a title in semibold black type and a byline in small grey uppercase or small grey text. Two of the seven also carry a one-line description; the other five show title and byline only, and that unevenness is preserved deliberately. The seven entries, in order:

1. "First Principles" — core values for shaping content with clear structure and fluid parts. Byline: "Written by Ana Serra".
2. "The Interface-ification of Everything" — byline: "Written by Ana Serra". No description line.
3. "Small Interfaces" — pulling apart the interfaces people use most today. Byline: "Written by Tomas Lindqvist".
4. "The Platform Endgame" — byline: "Written by Ana Serra". No description line.
5. "Context Handover Protocol" — byline: "Written by Ana Serra". No description line.
6. "The Weight of the Modern Web" — byline: "Written by Tomas Lindqvist". No description line.
7. "The Strategic Edge of Experimentation" — byline: "Written by Tomas Lindqvist". No description line.

No dates, reading times, category labels, cover images, or excerpt paragraphs appear on these cards, and none of them navigates to an article page in this build; the first title matches the article section at the end of the page by name only. The cards' restraint — title, sometimes a line, byline — mirrors the project cards' rhythm at a quieter volume, keeping the letter's pace.

## §8 Events and the platform paragraph

After the writing list, the letter turns to community. A short run of grey body paragraphs explains that sharing writing and rough demos has been a core focus of the studio, and that people have regularly been invited into the studio space to share their own theses and demos. Hundreds of people have come to the studio for its evening gatherings — named in the copy as "Demo Evenings" and "Behind the Work" — and one of those evenings was hosted together with friends at Northcart, during a project collaboration with them. The letter continues that the team has long admired Northcart and its vision, and that Northcart holds the records for most of the world's product listings — something that will matter more as individual apps fade and actions, especially commerce, increasingly happen inside artificial-intelligence interactions. Keep this section as plain paragraphs in the narrow column: no event photographs, no attendee counts beyond the "hundreds" already stated, no logos, and no pull-quote. The paragraph's job is to make the announcement feel inevitable rather than abrupt.

## §9 Why join, founding team, and sign-off

The closing argument follows in the same narrow column. The studio model, the letter says, works well in many relationships, but not for lasting, deep impact across a whole organisation — and that is what two named leaders at Northcart, "Elena Marsh" and "Victor Hale", approached the team about: how could Pellora and Northcart work more closely on Northcart's deepest challenges? So the Pellora team has joined Northcart to form a new Product Design Studio inside the company. The team is focused on a single question: what could commerce become if it were rebuilt from scratch with artificial intelligence from the start? A founding-team line names five people: "Priya Nair, Jonas Feld, Marta Ilves, Sam Okafor, and Ruth Delaney". The letter closes by saying the team is thrilled to begin this new mission side by side, in person, with people they love working with — echoing the first ground rule — and that more work from the new studio is coming soon. The sign-off reads: "— Tomas and Ana". No portrait photographs, signatures, contact address, or recruitment call-to-action accompany the closing; the letter simply ends, and the footer follows.

## §10 Footer

The footer is as quiet as the header. A large single-letter "P" mark stands on the white ground, bigger and more emblematic than the header mark, and beneath or beside it sits one button labelled "Close". The button is simple — plain text or a lightly bordered pill in the body sans-serif — and it is inert: it closes nothing, navigates nowhere, and shows no state change beyond ordinary cursor affordance. There is no footer link list, no column headings, no social icons, no copyright line, no address, and no contact details, because none belongs to the verified structure. Generous white space above and below the mark lets the announcement end the way it began: with the studio's letter and a lot of white.

## §11 Article section — First Principles

Beneath the footer, rendered as a static section on the same page rather than a working overlay, sits the article. It reads as a white sheet: the same white ground, perhaps separated from the footer by a pale hairline, with its own narrow reading column. At its top, a small grey uppercase date label reads "November 4, 2025", followed by the title "First Principles" in large bold black sans-serif, and a subtitle in grey body text: core values for shaping content with clear structure and fluid parts that adapt to size, hierarchy, and state. A short introduction follows: a strategy and compression engine for web and product work, broken into three values. Then the three principles, in order, each a bold short heading with one or two supporting grey lines:

1. "Compress to sharpen." — Noise is ignored; signal gets acted on. Complexity is trimmed to its simplest, strongest shape.
2. "Design for depth." — The single most important thing is shown first, and the rest appears through careful progression. Layers invite exploration, with clear routes to go deeper — a structure that respects attention instead of demanding it.
3. "Apply patterns for clarity." — Nothing stays fixed. Content shifts and adapts to fit the hierarchy, state, and intent asked of it.

Within or after the principles sits one wide film still panel, a labelled placeholder reading "Placeholder: article film still, abstract interface study", in the same pale tones as the hero panel, with no playback controls. The section ends with the single-letter "P" mark, closing the article the way the footer closed the announcement. No author portrait, share buttons, related-article links, comments, or newsletter field appear in the article section. A close control may be shown as inert UI at the sheet's edge, but it opens and closes nothing in this build, and no pull handle is functional.


## §8A Motion Table

Rendered capture is the primary source for every timing below; measured stylesheet values are secondary, and anything neither source recorded is marked not recorded and must not be invented. Two viewports were captured: a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, each scrolled through the full page with hover passes at each scroll step. The desktop capture recorded 6 animation-started events and the mobile capture recorded 3. The page is quiet: a single page-level fade, a film-panel fade, one card hover treatment on desktop, and one small border transition on mobile account for everything recorded. No looping or infinite animation was recorded in either viewport, so nothing in the build loops.

| Trigger | Element | Effect | Duration (ms) | Delay (ms) | Easing | Keyframes |
|---|---|---|---|---|---|---|
| Load / reveal | Whole page container | Opacity fade as the page is shown; recorded once in each viewport. Sampled opacity rose from 0 during the fade; the settled end state is fully opaque and fully readable | 500 | 0 | ease | opacity 0 → 1 |
| Load | Hero film panel | Opacity fade recorded once in each viewport. Sampled opacity remained 0 through the capture window, so the panel is built as a still placeholder that rests visible; do not hide it behind the fade | 600 | 0 | ease-in-out | opacity transition recorded; visible end values not recorded |
| Hover | Project card background panel (desktop only) | Transform and filter transition together, recorded twice on desktop — entering and leaving hover. Sampled scale rose from 1 to 1.025; the filter's visual change was not recorded, so build the gentle scale only and invent no blur, brightness, or saturation change | 650 | 0 | spring-like sampled curve, overshooting to about 1.23 of progress before settling near 1 | scale 1 → 1.025; filter values not recorded |
| Hover / state | Article sheet handle border (mobile only) | Border-bottom-colour transition recorded once on mobile; the handle is not a functional control in this build, so this is noted for completeness and not reproduced as behaviour | 200 | 0 | ease | border-bottom-colour change; colour values not recorded |
| Scroll | Individual sections and cards entering view | Content was observed becoming visible as it scrolled into view in the original observation, but no per-section timing beyond the page-level 500 ms fade was recorded; sections rest settled and readable, with no invented stagger, rise, or blur | not recorded | not recorded | not recorded | not recorded |
| Hover | Writing cards | No distinct writing-card hover timing was recorded separately from the project-card treatment above; writing cards rest unchanged on hover beyond ordinary cursor affordance | not recorded | not recorded | not recorded | not recorded |
| Load | Header and footer letter mark | No mark fade, flip, or press timing was recorded in the rendered capture; the mark rests static | not recorded | not recorded | not recorded | not recorded |
| Click | Footer Close button and article close control | Not clicked and inert in this build; no closing motion exists | not recorded | not recorded | not recorded | not recorded |
| Click | Project and writing cards | No navigation or expansion was recorded; cards are presentational | not recorded | not recorded | not recorded | not recorded |

Measured stylesheet values that could not be tied to a rendered element or trigger — including mark, overlay, background-colour, and drag-related transitions whose durations depend on runtime-set variables — are deliberately not assigned to any row above and must not be applied as general hover or reveal timings. Under reduced-motion preferences, the page fade and card scale are skipped and every element rests in its final state.

## Responsive

Responsive behaviour was only partly verified, and the limits matter. The original observation covered a single desktop viewport, so no breakpoint or mobile navigation pattern was confirmed from that pass — and there is no navigation to collapse in any case. A later rendered capture did run at both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling the full page in each: the page rendered and scrolled at phone width, the page-level 500 ms fade and the film-panel 600 ms fade appeared in both viewports, the 650 ms card hover scale appeared on desktop only, and a 200 ms handle border transition appeared on mobile only. That capture establishes that the page works at a phone width; it does not establish the exact mobile layout. So build responsively in the straightforward way the structure implies — the single column simply narrows, the headline wraps within the screen width, the hero and article film placeholders keep their wide aspect ratio at full container width, project panels stack with their tilted placeholders scaled down inside them, writing cards stack full-width, and tap targets stay comfortably large — while treating those arrangements as build necessities, not verified facts. Do not invent a hamburger menu, drawer, sticky mobile bar, or breakpoint-specific content that was not observed. Text must never overflow its panel or card at phone width, and the motion table timings apply unchanged at both sizes, with hover scale naturally absent where there is no hover.

## What does not exist

- No About page, services page, contact page, case-study page, article index, shop, cart, or checkout exists in this build; the announcement and the one article section are the whole site.
- No navigation menu, search field, account icon, or header call-to-action exists.
- No banner, popup, chat widget, award badge, or consent prompt of any kind appears anywhere on the page.
- No real photography, video playback, canvas rendering, logo artwork file, icon set, or external asset is loaded; every image and film area is a labelled placeholder box, and the letter mark is simple drawn or typeset geometry.
- No working overlay, pull handle, drag interaction, or sheet open-and-close behaviour exists; the article is a static section and its close control is inert.
- No tap-count surprise, letter flip, or hidden interaction exists on the letter mark.
- No form, email field, newsletter signup, or submission state exists anywhere.
- No dates, counts, prices, or claims exist anywhere beyond the two dates, the twenty-eight-brand figure, the half-of-projects figure, the nine projects, the seven writing entries, the three principles, the two ground rules, and the five founding-team names written in this prompt.
- No looping, auto-playing, or infinite animation exists anywhere; every recorded animation ran once and came to rest.
- No blur reveal, staggered text rise, or invented hover transformation exists beyond the recorded page fade, film-panel fade, and desktop card scale.
- No loading screen or enter button exists beyond the page resting briefly blank before its recorded fade; content is never gated behind a click in this build.

## Build

Build a single self-contained page with no external assets, no web fonts, no audio, and no network requests. Use only the measured hex values from the palette section, plus named colour words and opacity mixes of those values for the pink, cream, and pale yellow panels and every other tone; use no rgb, rgba, hsl, or hsla notation, and no hex value beyond the measured list. Use a generic sans-serif stack throughout, letting weight, size, and the black-to-grey colour step carry the hierarchy: very large bold headline, bold section and article headings, small grey body text in a narrow reading column, small uppercase grey labels. Lay the page out in the exact order specified: header, date and headline, hero film placeholder, founding story with the two numbered ground rules, nine coloured project panels with tilted placeholders, the partnership reflection, seven writing cards, the events and platform paragraphs, the why-join argument with founding team and sign-off, the footer with large letter mark and inert Close button, then the article section with its date, title, subtitle, introduction, three principles, film placeholder, and closing mark. Every photograph and film area is a labelled placeholder box. Implement the motion table faithfully: the page container fades in over 500 ms with ease, the hero film panel carries its 600 ms ease-in-out opacity transition while resting visible, and desktop project card backgrounds scale gently from 1 to 1.025 over 650 ms on the spring-like sampled curve, returning the same way when hover leaves. Nothing else moves: no per-section stagger, no mark animation, no overlay motion, no looping. Honour reduced-motion preferences by presenting every element settled and fully opaque with no entrance or hover motion. Keep all copy exactly as written in this prompt, including the two writing-card descriptions appearing on only two of the seven cards.

## Verify

Check the finished page against this list before calling it done. The section order matches the specification exactly, from header to article section, with no extra section added and none missing. The headline reads "Pellora Studio is joining Northcart" with the March 12, 2026 date label, and no other company name appears anywhere. The hero and article film areas are labelled still placeholders with no playback controls. The founding story shows both numbered ground rules in order. Exactly nine project panels appear in the specified order and colour family, each with a tilted placeholder, title, and one-line description, and none navigates anywhere. Exactly seven writing cards appear in order, with descriptions on the first and third only and the correct bylines on all seven. The events paragraphs name the two fictional gatherings, the why-join section names the two platform leaders and the five founding-team members, and the sign-off reads "— Tomas and Ana". The footer shows the large letter mark and an inert Close button with no link list. The article section shows the November 4, 2025 date, the "First Principles" title, the subtitle, the introduction, the three principles in order with their supporting lines, the film placeholder, and the closing mark, with no working overlay. Only the measured hex values appear anywhere in the code, with all other tones as named colour words or opacity mixes, and no rgb, rgba, hsl, or hsla notation appears at all. Motion matches the table — 500 ms page fade, 600 ms film-panel fade, 650 ms desktop card scale to 1.025 — and no looping animation, blur reveal, stagger, or invented hover change exists. At a phone width around 390 pixels the single column stacks cleanly with no horizontal overflow, and under reduced motion everything rests settled and readable. No banner, popup, or consent prompt appears at any point.
