---
title: Northsignal Culture Studio
sourceUrl: https://www.thisisonward.com/
siteType: Agency & Studio
author: tole
tags: culture strategy, inclusive workplace, brand studio, organisational change, consulting
---

# Northsignal Culture Studio

## Role

You are a senior front-end engineer and motion designer building a polished marketing homepage for Northsignal, a fictional culture-strategy studio that helps growing companies turn their internal values into an external advantage. Work as if the page will be reviewed by a creative director who cares about editorial typography, restraint, believable fictional detail, and scroll choreography that feels deliberate rather than decorative. Every name, company, person, statistic, and label in this specification is fictional and must stay fictional in the build.

## Goal

Recreate the structure, pacing, and visual character of a confident agency homepage in four movements: a full-viewport video hero with a large mixed-serif statement, a long data section where a sticky headline fades in word by word above two white statistic cards, a tall image-orbit scene where ten portrait placeholders circle a giant masked letterform while two service statements wait on either side, and a warm taupe footer dominated by an oversized wordmark. The page should feel editorial and assured, with generous vertical space, hairline rules, rounded cards, and one vivid orange used as a signal colour rather than decoration.

The visitor should understand three ideas without effort: culture is a growth strategy, the evidence supports it, and the studio works in two directions — outward toward new audiences and inward toward how a team is hired, treated, and structured. Media is represented by labelled placeholder boxes, never by photographs or a real video file, and the motion table in section 8A is the contract for every duration and easing curve.

## Rules

- Build one self-contained homepage. Do not add checkout, account creation, a real sign-in flow, a working form back end, or any page beyond this homepage.
- Use only the fictional brand Northsignal and the fictional copy supplied here. The invented figures below are the only ones allowed.
- Contact links use the reserved example domain form, for example hello@northsignal.example. Never link to a real company, social profile, or parent organisation.
- Media is represented by labelled placeholder boxes with a short caption inside each box, such as "Placeholder: team portrait 04". Do not hotlink images, embed a real video, or imitate a real photograph.
- Do not include a cookie banner, consent dialog, chat bubble, newsletter pop-up, or exit-intent overlay.
- Keep the palette to the six measured colours listed in the palette section. Tints may be produced with opacity over those colours, but no additional hex values may be introduced.
- Type is described by character only: a geometric humanist sans for interface text and labels, an old-style serif for display statements, and a high-contrast display serif reserved for the giant letterform and oversized numerals. Do not name or load a real commercial typeface.
- Motion must follow the measured table in section 8A. Where a duration is not listed there, treat it as not recorded and keep the change instant rather than inventing a timing.
- Respect reduced-motion preferences: the preloader, word reveals, image orbit, and counters stop, and all copy remains fully visible in its final state.
- The page must remain readable with JavaScript disabled. Scroll choreography enhances the page; it never gates the copy.

# Replica Specification

## §1 Palette and type

The measured palette is deliberately narrow and warm. The page ground and footer field use a pale warm taupe, #efece7. Primary text, hairlines at low opacity, and the giant footer wordmark use a soft near-black, #141414. A vivid signal orange, #f05a25, carries the top data bar, small highlights, and selected states. A very deep maroon-brown, #3b0a02, grounds the second data bar and the darkest panels, with the orange set on top of it for contrast. Pure white, #fff, is reserved for the statistic cards, text over the hero, and raised surfaces. A charcoal, #1e1e1e, becomes the page ground during the dark image-orbit movement, with white text over it, before the taupe returns for the footer. No other hex values appear; faded text and rules are the near-black or white at reduced opacity.

Typography mixes three voices. Interface text, navigation, and labels use a clean geometric sans at small sizes — navigation and body labels around sixteen pixels at desktop scale, medium weight, sentence case with capitalised first letters in the header. Display statements use an old-style serif with italic accents on single emphasised words, set very large with tight line height around 0.95 to 1.05, so the hero statement reads as an editorial poster rather than a product headline. The giant letterform and the largest numerals use a high-contrast display serif at roughly nine rem and beyond, line height near 0.8. Section body copy sits around twenty pixels with relaxed leading, small print around ten to sixteen pixels at medium weight, and buttons are compact pills roughly forty pixels tall with fully rounded ends. Corner radii are soft: statistic cards around twenty pixels, portrait placeholders around twenty-two pixels, data bars around five pixels, and pills fully rounded. Shadows are almost absent; separation comes from ground colour, hairlines, and scale.

## Header and preloader

A fixed header sits over the hero, centred horizontally, with side padding matching the page margin. On the left is the Northsignal wordmark, a compact horizontal lockup about ten rem wide. To its right, a navigation row reads Work, Services, Team, and Careers, each item capitalised, medium weight, with generous gaps between items. Further right sits a pill-shaped contact button labelled "Contact" with a small arrow glyph in a circular well at its right end; the pill inverts its colours on hover using the measured colour timings. The header text begins white over the hero and cross-fades to near-black once the taupe sections scroll beneath it, using a difference blend or an equivalent colour swap so it never becomes unreadable. On narrow screens the navigation collapses behind a text menu button labelled "Menu"; opening it reveals a full-height panel where the links rise into place in a stagger, and the button label swaps to "Close" with the same staggered character treatment.

Before the hero settles, a brief preloader covers the viewport: the wordmark letters slide in from the sides toward the centre, hold for a beat, then exit upward while the whole preloader panel clips away from the bottom, revealing the hero beneath. The preloader is purely presentational, never blocks content for more than the measured sequence, is skipped entirely under reduced motion, and must not appear at all when JavaScript is disabled.

## Hero

The hero fills the viewport height, with top padding that leaves room for the fixed header. Behind everything sits a full-bleed placeholder panel labelled "Placeholder: looping team film", representing a muted looping background film of people working and talking; a soft gradient wash at its bottom edge melts into the taupe ground of the next section so there is no hard seam. Over it, in white, a very large serif statement reads: "At Northsignal, we believe culture is the winning strategy. We help you tune in to yours — and transform your organisation for ultimate impact." One or two words, such as "culture" and "tune in", are set in italic serif for emphasis. The statement occupies the upper-left two-thirds of the viewport and wraps across several lines; it must never be centred. A small "Scroll" label with a thin vertical line beneath it is fixed near the bottom-left margin and fades away once the visitor has scrolled past the hero. The hero entrance is a masked line-by-line rise of the statement following the preloader, using the measured timings, and content must end fully visible even if animation is unavailable.

## Data section

The second movement sits on the taupe ground with very large vertical padding. A sticky serif headline, constrained to a wide measure, reads: "The most exciting high-growth brands put culture at their core. The data shows it. And we have seen it." As the visitor scrolls through a tall progress area, the headline's words fade from low opacity to full opacity one after another, scrubbed directly to scroll position rather than playing on a timer; scrolling back up reverses the fade. Emphasised words are italic. Below the headline, two white statistic cards appear in sequence, each roughly sixty rem wide at desktop scale, with twenty-pixel radii and generous internal padding, offset from each other so the composition steps down the page rather than forming a rigid grid.

The first card carries a short statement — "The data suggests that higher levels of diversity correlate with stronger financial performance." — above a two-bar chart. The top bar is signal orange, full width, labelled "Gender and ethnic diversity combined — Top quartile" with the figure 53 at its right end. The second bar is deep maroon-brown with orange text, shorter, labelled "All other quartiles" with the figure 40. A small-print source line beneath reads "Source: fictional workplace study, 2026." The second card states "Culturally driven companies have more effective employees and exhibit stronger growth." and shows an oversized display-serif counter that counts up to a fictional market figure, presented as "$3 trillion" with a caption "Estimated market size of under-represented groups". A closing paragraph beneath the cards reads: "Why? Because rather than risking missteps with their people or fumbling something in public, they are reaching new audiences with authenticity, through employees who feel proud to work there." A pill button labelled "Meet our team" follows. Bars grow to their widths and the counter counts only when scrolled into view, at the measured timings; with reduced motion or no scripting, final widths and figures are shown immediately.

## Image-orbit scene and services

The third movement switches the page ground to charcoal with white text and is a tall scene, roughly one and a half times the viewport height at desktop scale, with a sticky stage at its centre. Ten portrait placeholder boxes, each labelled "Placeholder: team portrait" with a number, are arranged in a shallow three-dimensional orbit around a giant display-serif letterform — the initial letter of the fictional brand — which stands about thirty-three rem tall. As the visitor scrolls, the orbit rotates slowly, the portraits shrink slightly and drift toward the centre, and a masked copy of the letterform clips upward in proportion to scroll progress, so the letter appears to fill or empty like a vessel. Portrait boxes keep their twenty-two-pixel radii, hide their back faces, and never overlap the service copy at rest.

Two service statements flank the scene. The first, aligned to the start of the stage, is headed "Turn on and drive growth goals" and explains that when core values connect with the offering, new audiences and the team's potential unlock, putting stretch growth goals in reach; a "Learn more" link with an underline that draws in on hover sits beneath. The second, aligned to the end of the stage and lower, is headed "Tune in and transform internal culture" and explains that translating belief into how a team is hired, treated, and structured is where the change happens, with its own "Learn more" link. Headings mix sans and italic serif emphasis. On narrow screens the orbit simplifies to a slow horizontal drift of the portrait row above the stacked service statements, and the giant letterform scales down rather than cropping.

## Footer

The footer returns to the taupe ground, separated by hairline rules in near-black at low opacity. An upper row repeats the navigation — Work, Services, Team, Careers — beside a contact block: a "Contact" heading, the address hello@northsignal.example, and text links labelled "Instagram" and "LinkedIn" that point to example-domain addresses only. A middle row carries small print: a copyright line for Northsignal with the current year, links labelled Privacy policy, Cookie policy, "Do not sell or share my personal information", and Terms of use, plus a sentence noting that Northsignal is part of a fictional interdisciplinary communications group, with a "Learn more" link. The final element is the wordmark set at architectural scale, spanning the full width of the footer at roughly twenty-seven rem tall at desktop scale, in near-black, cropped by nothing. Beneath it, a sticky parent-group strip in white carries the sentence about the fictional communications group and its "Learn more" link; hovering the strip inverts it to the dark ground with white text at the measured timing. Footer links darken and draw an underline on hover at the measured timings.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Anything not listed is not recorded. Durations are milliseconds. Consent, loader-spinner, and chat artefacts are excluded from these rows; the preloader sequence itself is part of the design and is listed.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load | Preloader wordmark letters | Slide in from the sides toward centre, staggered from the edges | 890 ms | cubic-bezier(0.33, 0, 0, 1) |
| Page load | Preloader wordmark letters | Exit upward out of their masks, staggered | 890 ms | Expo ease-in-out |
| Page load | Preloader panel | Clip away from the bottom edge, revealing the hero | 890 ms | Expo ease-in-out |
| Page load, overlapping the preloader exit | Navigation items | Rise from below their masks, staggered | 890 ms | cubic-bezier(0.33, 0, 0, 1) |
| Page load | Hidden start content | Fade to full opacity | 300 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover | Contact pill button | Text colour change | 200 ms | not recorded |
| Hover | Contact pill button | Background colour change | 350 ms | not recorded |
| Hover | Navigation and footer links | Colour change | 200 ms | not recorded |
| Scroll, scrubbed | Data headline characters | Colour and opacity fade character by character, tied to scroll progress; per-character step 200 ms on desktop and 1000 ms on mobile in the script timeline, stagger 10 ms | not recorded | linear scrub |
| Hover | Footer parent-group strip | Colour and background invert together | 350 ms | ease |
| Scroll into view | Statistic cards | Fade and rise into place | not recorded | not recorded |
| Scroll into view | Data bars | Grow to final width | not recorded | not recorded |
| Scroll into view | Market-size counter | Count up to the final figure | not recorded | not recorded |
| Scroll, scrubbed | Portrait orbit | Rotate and shrink toward centre with scroll progress | not recorded | linear scrub |
| Scroll, scrubbed | Giant letterform mask | Clip upward in proportion to scroll progress | not recorded | linear scrub |
| Menu open, narrow screens | Menu panel | Clip open to full height | 600 ms | cubic-bezier(0.1, 0.69, 0.39, 1.03) |
| Menu open, narrow screens | Menu links and contact item | Rise into place, staggered | 890 ms | cubic-bezier(0.33, 0, 0, 1) |
| Menu open, narrow screens | Menu button glyphs | Scale in and out with stagger | 890 ms | Expo ease-in-out |

| Scroll, theme change | Page ground and text | Background colour cross-fade between taupe and charcoal; text colour follows faster | 1400 ms background, 400 ms colour | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Idle loop | Portrait orbit ring | Continuous rotation around the horizontal axis | 10000 ms | linear |
| Scroll, scrubbed | Orbit stage | Travels sideways across the scene with scroll progress, smoothed | 600 ms smoothing | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Scroll, scrubbed | Orbit assembly and giant letterform mask | Rotate toward ninety degrees and clip with scroll progress, smoothed | 900 ms smoothing | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Scroll, scrubbed | Data bars and their figures | Bar width grows with scroll progress while the figure slides into place, smoothed | 900 ms smoothing | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Scroll, scrubbed | Statistic cards | Tilt a few degrees in opposite directions with scroll progress | not recorded | linear scrub |
| Page load, 1600 ms delay, then 150 ms per line | Hero statement lines | Masked rise with clip opening | 900 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Idle loop | Scroll cue line | Line sweeps down, holds, and exits | 3000 ms | not recorded |
| Page load | Scroll cue label and line | Slide into place | 600 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Scroll, header state | Header | Colour and position transition as the header hides and returns | 450 ms | cubic-bezier(0.38, 0.005, 0.215, 1) |
| Hover | Contact pill arrow | Arrow slides out and its replacement slides in, with a slight overshoot | 800 ms transform, 400 ms opacity | cubic-bezier(0.17, 0.67, 0.3, 1.33) |
| Hover | Navigation and footer links | Underline draws in from the left | 500 ms | not recorded |
| Hover | Learn more links | Underline redraws over a faint resting rule | 300 ms | not recorded |
| Scroll, scrubbed | Footer wordmark | Letters stretch horizontally into place with scroll progress, smoothed | 900 ms smoothing | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Scroll, scrubbed | Service statements | One statement fades in as the other fades out with scroll progress, smoothed | 900 ms smoothing | cubic-bezier(0.15, 0.61, 0.55, 1) |
| Page load, 300 ms delay | Preloader wordmark | Appear fade before the letter sequence | 900 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |

Reduced motion disables the preloader, the scrubbed word fade, the orbit rotation, and the counter, presenting final states immediately. No parallax beyond the scrubbed scene, no cursor-following effects, and no scroll-jacking are recorded; do not invent them.

## Responsive

Measured breakpoints cluster at 991, 767, and 479 pixels, with fluid rem scaling carrying most of the adaptation between them. At desktop width the header shows the full navigation and contact pill, the hero statement spans the upper-left of a full-viewport film panel, statistic cards step down the page at their full width, the portrait orbit surrounds the giant letterform with service statements on either side, and the footer wordmark spans the full width. Below roughly 991 pixels the navigation collapses behind the Menu button, the footer grid stacks into one column, and header text switches to the near-black treatment when the menu opens. Below 767 pixels the navigation panel becomes full-height, cards take the full content width, and the orbit simplifies above the stacked service statements. Below 479 pixels display headings step down sharply, body text grows relatively larger for readability, and the contact pill becomes a large serif text button. Horizontal scrolling must never occur at 390 pixels wide; the orbit and wordmark are clipped or scaled by their containers. Desktop rendering was captured at 1440 by 900 and mobile at 390 by 844, so both ends of the range are verified, while intermediate widths follow the breakpoint rules above.

## What does not exist

There is no pricing table on this homepage, no checkout, no real sign-in, no working contact form, no newsletter modal, no chat widget, no cookie or consent banner, no testimonial carousel, no client logo wall, and no photography or real video. Navigation, Learn more, and social links are presentational and point to in-page anchors or example-domain addresses. The statistic figures are fictional copy, not claims to verify, and the source line is fictional. The preloader never gates content beyond its measured sequence.

## Build

Build semantic HTML with a header, main, and footer, one h1 in the hero, and h2 headings for the data and service sections. Use CSS custom properties for the six palette colours, spacing, radii, and the measured easing curves. Implement the preloader, navigation rise, and menu sequence with the exact durations and easings in the motion table, the scrubbed word fade, orbit, and letterform mask with a scroll-progress custom property updated on scroll, and the card, bar, and counter reveals with an intersection observer that adds a visible class, with content visible by default when scripting is off. A thin custom scrollbar thumb may sit at the right edge on wide screens, appearing while scrolling and widening on hover, while the native scrollbar is hidden; it must never be the only way to scroll. The header hides while scrolling down past the hero and returns on scroll up or pointer approach at the top, using the measured header timing, and its background gains a soft blurred wash once the page has scrolled. Keep placeholder panels as bordered or tinted boxes with centred captions. Ensure focus states are visible with the signal orange, buttons are real buttons, links point to in-page anchors or example-domain addresses, and the menu button exposes its expanded state. Test keyboard order through the header, hero, cards, service links, and footer.

## Verify

Check that the page contains exactly the six listed hex colours and no others, that no real brand, company, or social name appears, that every contact address uses the example form, and that placeholder boxes are labelled. Confirm the preloader completes and removes itself, the hero statement ends fully visible, the data headline fades word by word in both scroll directions, the bars and counter reach their final values, the orbit rotates without overlapping copy, and reduced-motion settings present final states immediately. Resize through 1440, 991, 767, 479, and 390 pixel widths and confirm there is no horizontal scroll, the menu opens and closes cleanly, cards stack, and the footer wordmark remains readable. Finally, disable JavaScript and confirm all copy, cards, and footer links remain present and legible.
