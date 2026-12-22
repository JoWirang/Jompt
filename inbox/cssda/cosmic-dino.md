---
title: Starherd — A Playful Animation Studio in Orbit
sourceUrl: https://cosmicdinostudio.com/
siteType: Agency & Studio
author: agot
tags: playful animation studio, navy and coral, bobbing mascots, full-screen menu, chunky display type
---

# Starherd — A Playful Animation Studio in Orbit

## Role

You are a senior front-end engineer building a single-page marketing site for Starherd, a fictional computer-animation studio that makes family features, series, and commercials. The mood is bright, round, and mischievous: a white ground, deep navy ink, coral and butter-yellow accents, sky-blue highlights, oversized chunky display headlines, pill buttons with hard offset shadows, and small mascot illustrations that bob gently as if floating. You care about exact measured motion, honest labelling of which timings were recorded in a rendered browser session and which were read from served code, and never inventing a state the reference does not have.

## Goal

Build one self-contained page that recreates the reference homepage structure and behaviour: a slim header with a showreel link, a contact pill, and a burger that opens a full-screen menu; a hero with a two-line display headline, a featured-project panel with a trailer button and a short honours list; a mission section with a three-line headline, one paragraph, and a crew button; a station section pairing a large headline with two paragraphs and a services button; a testimonial; a collaborators logo row; a join-the-team section with its own testimonial; an incentives section with two percentage cards; and a footer with a newsletter form, social links, and repeated navigation. All copy, names, companies, honours, figures, and links in your build are invented for Starherd. Every illustration, logo, portrait, and film still is a labelled placeholder panel or a locally drawn shape, never a copied or hotlinked asset.

## Rules

- Invent every word of visible copy. Do not reuse any real brand name, studio name, film title, person name, place name, award name, slogan, statistic, or sentence from the reference. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use placeholder boxes with short text labels for every mascot, logo, portrait, and film still. The two looping character clips in the reference become locally drawn animated placeholder panels with a play glyph and a caption, never copied media.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence; for example, write to hello@starherd.example for a studio tour. Write every amount in words, with no currency symbol and no currency code anywhere on the page, and include no telephone number anywhere. Percentages in the incentives section are plain numerals followed by the percent sign, with invented values.
- Motion values in section 8A are measured, not decorative guesses. Implement them as written, including durations in milliseconds, delays, and easing curves. Rows labelled Rendered were recorded while a headless browser loaded the page, waited, hovered links and buttons, and scrolled in steps, recording the animations the browser actually started. Rows labelled CSS-measured were read from served code and were not triggered in that session, so implement them faithfully and label them untriggered in your own notes. One row is labelled JS-measured from a literal in the served script bundle.
- Honest evidence note for the builder: this specification was assembled from fetched homepage HTML of about eighty-five kilobytes, two stylesheets totalling about two hundred and eighteen kilobytes, and three script files totalling about eighty kilobytes, plus a rendered capture session. Two earlier capture variants that waited for full page load and for document readiness each timed out at sixty seconds; a third variant that committed early, waited six seconds, hovered fourteen controls, and scrolled in sixteen steps recorded twenty-seven animation events, all of them genuine design motion with no loading artefact among them. Desktop page height was about eleven thousand seven hundred and fifty-three pixels at a nineteen-twenty by one-thousand viewport, with thirty-nine images, no canvas element, and two video elements. The mobile pass at three hundred and ninety by eight hundred and forty-four reported no horizontal overflow, but its headline measurement was empty because the page had not finished rendering when it was read, so no mobile headline size is claimed anywhere in this specification. No form was submitted and no menu item was followed.
- The served homepage contains exactly two video elements, both autoplaying, muted, looping, and inline, rendered about five hundred and fifty-one by one hundred and fifty pixels and six hundred and thirty-nine by one hundred and fifty pixels on desktop. Reproduce them as labelled animated placeholder panels of similar proportion; do not hotlink any clip.
- Reduced motion is a first-class requirement. The served stylesheet already contains five reduced-motion references, so the fallbacks in section 8A extend a real pattern.
- Keep the page self-contained: one HTML document, inline or bundled styles and scripts, no external asset files, no tracking, no analytics, and no network calls at runtime. The newsletter form and every call to action are locally interactive only with invented data; nothing is sent anywhere.

# Replica Specification

## §1 Palette and type

The palette is a bright studio system: navy ink on white, with coral for action, butter yellow for warmth, and sky blue for cool accents. Use these exact values, counted from the served stylesheet:

- Ink navy: #1A1C35, the dominant colour in the served CSS, recorded rendered as the headline colour, and the hard shadow colour under pill buttons.
- Ground: #FFFFFF, recorded rendered as the body background.
- Coral: #FF5256, the primary button fill and secondary accent.
- Butter yellow: #F4DA52, the primary accent token, with a paler wash #FFF4BC for tinted panels.
- Sky: #57D9F1 as the accent token, deepening to #579AF6 and #4199FD for links and chart-like details, with a pale tint #B1ECF0.
- Peach: #FC9C84, a soft secondary fill used on illustration panels.
- Deep blue: #23537B, for darker illustration shading.
- Neutrals: #333333 body text as recorded rendered, #444444 and #666666 secondary text, #E7E7E7 and #F7F7F7 hairlines and pale grounds, #000000 for the darkest marks.

Type pairs a chunky rounded display face with a friendly humanist sans for text. Do not load any real font file; use a heavy rounded system stack for display and a clean sans stack for body, and keep the measured sizes. The display scale is fluid: the primary headline token runs from fifty pixels to ninety pixels with a line height of one point one, the accent display token runs from fifty-four pixels to one hundred and thirty pixels at line height one, and a secondary display token runs from thirty to fifty pixels. Recorded rendered on desktop, the first headline measured seventy pixels at line height seventy, and the largest section headline measured one hundred and thirty pixels at line height one hundred and thirty, both in navy at weight four hundred. Body text runs from fifteen to eighteen pixels at line height one point three, small labels from twelve to fourteen pixels, and a mid text token from seventeen to twenty-two pixels. Headlines are sentence case, tightly leaded, and broken into short stacked lines by hand.

## §2 Header and full-screen menu

The header is slim and white. On the left sits a wordmark placeholder; on the right, a showreel text link, a coral contact pill, and a burger made of three navy bars, each twenty pixels wide and three pixels tall with fully rounded ends, offset ten pixels from the left of its hit area. The burger wiggles slightly on hover and morphs into a close mark when the menu opens, using the two-phase bar timing in section 8A. The full-screen menu overlays the page with five large navigation items, a contact email written with the reserved example domain mid-sentence, and four social text links. Menu items start invisible and sixteen pixels low, then settle in with the long seven-hundred-millisecond ease in section 8A. The same five items repeat in the footer, so build the list once and render it twice. A skip-to-content link is the first focusable element.

## §3 Hero and featured project

The hero opens with a small eyebrow line, then the two-line display headline at the top of the fluid scale, in navy, with one word or line picked out in coral or sky. Beside or below the headline sits the first looping character placeholder panel, roughly five hundred and fifty by one hundred and fifty pixels on desktop, with a caption label. Mascot placeholder shapes float around the hero and bob on the long loops in section 8A, each with its own duration and negative delay so they never move in unison. Below the hero, a featured-project panel shows an invented film title, an invented year, and a trailer pill button with a play glyph. Under it, a short honours list of four invented lines, each a single sentence naming an invented festival or craft honour; keep them plain text rows with hairline dividers, no badges and no logos. One decorative element near this section shakes continuously on the seven-hundred-millisecond loop in section 8A; keep it small, keep it playful, and stop it entirely under reduced motion.

## §4 Mission and station

The mission section pairs a three-line display headline with one warm paragraph about artists, storytellers, and freedom to experiment, and a coral pill button inviting the reader to meet the crew. The second looping character placeholder panel, roughly six hundred and forty by one hundred and fifty pixels on desktop, belongs to this part of the page. The station section follows with the largest headline on the page, the one recorded at one hundred and thirty pixels, then two paragraphs: the first describing an in-house, script-to-screen service for local and international productions in invented terms, the second naming practical perks such as incentives and a complementary working day, again entirely invented. A services pill button closes the section. A single testimonial follows, set large, with an invented quote and an invented attribution giving a role and an invented company; no portrait, or a labelled placeholder portrait only.

## §5 Collaborators and joining

A collaborators section shows a row of invented partner wordmarks as labelled placeholder boxes in a grid; card images tilt to minus two degrees on hover with the two-hundred-and-fifty-millisecond ease in section 8A, and one featured card image springs with the overshoot curve recorded rendered. The join section pairs a two-line display headline with a paragraph about learning, collaboration, and seeing work on a big screen, plus a tour pill button. A second testimonial, from an invented team member with an invented role, sits beside it. Keep both testimonials as text only; do not invent photographs of people.

## §6 Incentives

The incentives section explains, in invented terms, that production spend may qualify for two stacked public incentives. Two cards sit side by side. The first card carries a large invented percentage, a short label, one sentence of explanation, and three short bullet lines. The second card carries a smaller invented additional percentage, its own label, one sentence, and three bullet lines, ending with an uncapped note. Use different numbers from any real scheme and never name a real programme, place, or authority. The cards use the pale yellow wash and pale sky tint as grounds, navy text, and the display face for the percentages. A contact line under the cards gives the studio email on the reserved example domain, mid-sentence, and an invented neighbourhood and city written generically, such as a riverside studio district, with no real place name.

## §7 Footer

The footer repeats the five navigation items, adds a newsletter block with an email field and a sign-up button, a social block with four text links, and legal links for privacy and terms. The newsletter field uses the all-properties three-hundred-millisecond transition in section 8A, and the sign-up button is a coral pill with the hard navy offset shadow. A closing line carries an invented copyright notice with the fictional studio name and a generic built-by credit naming no real company. Nothing in the footer submits anywhere; the form confirms locally with an invented thank-you message.

## §8A Motion Table

Trust order: Rendered rows were recorded in the headless browser session and win over code values; CSS-measured rows were read from served stylesheets and were not triggered in that session; the JS-measured row is a literal from the served script bundle. Implement every row exactly, including the discrepancy noted in row one.

| # | Element and trigger | From to | Duration, delay, easing | Source |
|---|---|---|---|---|
| 1 | Mascot placeholders, continuous float on load | translate zero to minus six pixels vertical and back | 5000ms, 6000ms, and 4500ms loops, delays 0ms, minus 1000ms, and minus 3000ms, easing recorded linear in the browser although the stylesheet declares ease-in-out; follow the recorded linear | Rendered |
| 2 | Decorative element shake, continuous | small one-pixel translations with rotation between minus one and one degree through the keyframe stops | 700ms loop, delay 0ms, linear as recorded | Rendered |
| 3 | Pill buttons on hover | translate to minus one, minus one pixel with minus one point five degree rotation, shadow grows from three by three to five by five pixels | 180ms, delay 0ms, ease, transform and shadow together | Rendered |
| 4 | Featured card image on hover | spring scale and filter shift | 250ms, delay 0ms, cubic-bezier(0.34, 1.56, 0.64, 1) on transform and ease on filter | Rendered |
| 5 | Scroll-linked motion-effect elements while scrolling | transform updates in small steps | 100ms, delay 0ms, ease, nine events recorded during stepped scrolling | Rendered |
| 6 | Full-screen menu items on open | opacity zero and translateY sixteen pixels to opacity one and translateY zero | 700ms, delay 0ms, ease | CSS-measured, untriggered |
| 7 | Burger bars on open and close | middle bar fades, outer bars move then rotate in two phases | 250ms per phase, second phase delayed 250ms, easing not stated in the declaration | CSS-measured, untriggered |
| 8 | Burger bars at rest and on hover | bar colour and position settle, hover wiggle | 250ms, delay 0ms, ease-in-out | CSS-measured, untriggered |
| 9 | Collaborator card images on hover | rotate to minus two degrees | 250ms, delay 0ms, ease | CSS-measured, untriggered |
| 10 | Nudge accent, two pulses | translate zero to three pixels horizontal and back | 500ms, two iterations, delay 0ms, ease-in-out | CSS-measured, untriggered |
| 11 | Fade-in panels on reveal | opacity zero to one | 400ms, delay 0ms, ease-in-out | CSS-measured, untriggered |
| 12 | Form fields and buttons on focus and hover | all properties settle | 300ms, delay 0ms, easing not stated in the declaration | CSS-measured, untriggered |
| 13 | Page background on theme or section change | background colour cross-fade | 300ms, delay 0ms, ease-in-out | CSS-measured, untriggered |
| 14 | Smooth scrolling for the whole page | eased scroll position following wheel input | 1200ms scroll duration with an exponential ease-out function, vertical only | JS-measured |
| 15 | Container background, border, shadow, and transform | property cross-fades | 300ms, 300ms, 300ms, and 400ms, delay 0ms, easing not stated | CSS-measured, untriggered |

Notes for the builder. The twenty-seven recorded events break down as nine scroll-linked transform transitions, four shadow and four transform transitions on pill buttons during hover, five bobbing mascot animations across the three durations, two spring transitions and two filter transitions on the featured card image, and one shake animation. No loading or status artefact was recorded, so nothing was excluded. A five-thousand-second autofill background transition exists in the stylesheet; it is a browser-quirk workaround, not design motion, and must not be reproduced as an animation. Page-transition and preloader tokens exist in the stylesheet with durations of seven hundred and eighteen hundred milliseconds, but neither fired in the session, so they are recorded here as untriggered tokens only and no loader or page transition should be built from them. Under reduced motion: stop the bob, shake, and nudge loops entirely; make menu items, fade-ins, and hovers instant or opacity-only; disable smooth scrolling; and keep every state reachable without movement. A free implementation path is plain CSS transitions and keyframes plus a small scroll-smoothing script; no library is required, and any smooth-scroll library must be configured to the row-fourteen values.

## Responsive

Breakpoints in the served stylesheet cluster at seven hundred and sixty-seven, seven hundred and sixty-eight, one thousand and twenty-four, and one thousand and twenty-five pixels. Below seven hundred and sixty-eight pixels the header keeps the wordmark, contact pill, and burger, the showreel link may drop, headlines follow the fluid clamp down to their minimums, the incentives cards and testimonial blocks stack in one column, and the collaborator grid reflows using an auto-fill pattern with a two-hundred-and-twenty-pixel minimum card and a twenty-four-pixel gap, as measured in the stylesheet. The shake decoration is hidden on mobile in the reference, so hide it below the tablet breakpoint. The mobile capture reported no horizontal overflow at three hundred and ninety pixels wide; match that, with no sideways scrolling at any width, and do not claim a measured mobile headline size, because none was recorded.

## What does not exist

There is no pricing table, no booking flow, no shop, no search, no account system, and no working trailer player on this homepage; the trailer button is a labelled placeholder action. There is no canvas element and no WebGL scene. There are no photographs of real people, no real client logos, and no real film stills in your build, only labelled placeholders. There is no loader animation to reproduce and no page-transition effect, despite the untriggered tokens noted in section 8A. The newsletter form sends nothing, the contact pill opens no mail client with a real address, and no analytics or tracking of any kind is present.

## Build

Build one self-contained HTML document with inline styles and scripts. Structure it as header with full-screen menu, hero with featured project and honours, mission, station with testimonial, collaborators, join with testimonial, incentives, and footer, in that order. Draw mascots and character panels as inline shapes or labelled placeholder boxes with captions. Wire the burger to toggle the menu with the row-six and row-seven timings, wire hovers to rows three, four, and nine, run the bob and shake loops from rows one and two, and add smooth scrolling at the row-fourteen values with a reduced-motion opt-out. Keep all copy invented, all links on the reserved example domain mid-sentence, and all amounts in words.

## Verify

Check the page at nineteen-twenty by one-thousand and at three-hundred-and-ninety by eight-hundred-and-forty-four: no horizontal overflow, headlines at the fluid sizes, mascot loops running at five, six, and four point five seconds with their negative delays, pill hover shadow growing from three to five pixels over one hundred and eighty milliseconds, menu items settling over seven hundred milliseconds, and the shake decoration hidden on mobile. Confirm reduced motion stops every loop and disables smooth scrolling. Search the built file for any real brand, person, place, film, or award name, any currency symbol or code, and any address on a real domain; there must be none, and the reference address must not appear anywhere in the page.
