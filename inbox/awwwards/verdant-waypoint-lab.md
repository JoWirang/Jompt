---
title: Verdant Waypoint Lab
sourceUrl: https://www.digitaledoetank.nl/
siteType: Business & Services
author: tole
tags: consultancy, digital-autonomy, forest-hero, letter-reveal, long-scroll
---

# Verdant Waypoint Lab

## Role

You are a front-end developer building a one-page site for Verdant Waypoint Lab, a fictional think-and-do consultancy that helps companies and public organisations make concrete, executable choices about digital autonomy and regional technology. The page is one long scroll: a slim white header with a wordmark and a single contact pill; a full-width hero over an aerial forest photograph crossed by two diagonal plum shapes and a huge two-line heading; an introduction with a long statement heading and two paragraphs; a full-width image band; a services section naming four services with a detail panel for the first only; a "why we exist" section with four team portraits; a "how we work" section with four pillars; a contact call-to-action built around a giant email address; and a black footer with an oversized white initial mark. Add nothing beyond this specification: no blog, no case studies, no pricing, no newsletter, no search, and no second page.

## Goal

One self-contained page that feels calm, spacious and quietly confident: white ground, near-black text, deep green and plum accents, and very large bold headings whose letters arrive one by one. Photography is represented by labelled placeholder panels, never by embedded media. Motion is exact where rendered capture measured it: the header mark fades up, the hero photograph settles from a slight overscale, the two diagonal shapes travel in from opposite corners, the hero heading letters fade and slide in a staggered sequence, the scroll hint arrives late, and section headings reveal letter by letter as they enter the viewport. Where a duration was not recorded, the element simply rests in its final readable state. Load nothing external and play no audio.

## Rules

- Use only the fictional lab name, people, services and copy written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills. Pure white and pure black are used as named colours only.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a hover timing for links: no timed hover change was recorded.
- Respect reduced-motion preferences: when reduced motion is requested, show every heading, shape and panel settled and fully opaque at once, with no letter stagger, no overscale and no travelling shapes.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@verdant-waypoint-lab.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: aerial photograph of dense green forest canopy".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Warm near-black #171614: body text, headings, and the dark ink of the wordmark on white.
- Warm paper #f7f3ed: soft off-white section grounds and quiet panel fills.
- Deep green #0d800d: section accent grounds, detail bars and the transformation band's tonal field.
- Plum #803558: the two diagonal hero shapes and magenta-leaning accents.
- Burnt orange #e05d2d: the orange detail bar above the pillars and small warm accents.
- Signal yellow #ffdb63: small highlights inside the diagonal-shape family and tag fills.
- Pale sky #8aebff: cool highlights inside the diagonal-shape family and quiet tag fills.

The page ground is plain white and the footer ground is plain black; write those as named colours, never as extra hex values. Salmon, beige and deep blue appear in the reference as further diagonal-shape tones; describe them in words on placeholder labels or mix them from the measured colours at partial opacity rather than adding hex values.

Typography by character only, never by name. Headings are a bold geometric sans with tight letter spacing; body text is a plain, neutral sans at a comfortable reading size; labels are small, bold and widely letter-spaced. The hero heading is by far the largest type on the page, set across two lines; the introduction statement and the four service names are also very large; section headings sit a step below; the giant contact email is set as one huge line. Buttons and links that act as controls are fully rounded pills; image panels have generously rounded corners; portraits are circular or softly rounded; detail bars are thin horizontal rules in green or orange.

## Header

A slim white header bar carries the lab wordmark at the left — the fictional name "Verdant Waypoint Lab" set as a compact logotype — and a single pill link at the right reading "Contact", pointing at the contact section anchor. Nothing else stands in the header: no menu, no social icons, no search. On load the wordmark fades in while rising about 16 px into place at the measured 1200 ms timing. The contact pill has no recorded timed hover change, so it keeps its resting appearance under the pointer or changes plainly with no invented duration.

## Hero

The hero is a full-width band whose background is a placeholder panel labelled "Placeholder: aerial photograph of dense green forest canopy, seen from directly above". Two large diagonal parallelogram shapes in plum, carrying the wider accent family of orange, yellow, pale sky, salmon and blue described in words, cross the photograph from opposite corners. Over them stands the huge two-line heading: the first line, "Finding your way in", aligned left, and the second line, "digital autonomy", aligned right, so the two lines step across the frame. At the bottom of the hero sits a small scroll hint reading "Scroll down", linking to the introduction anchor.

On load, the photograph settles from a scale of about 1.1 down to 1 at the measured 1600 ms timing. The first diagonal shape travels in from roughly 250 px left and 250 px below its resting place, and the second from roughly 250 px right and 250 px above, both at 2000 ms after a 1000 ms delay. The heading letters each start near-invisible, offset about 8 px to the right, and fade and slide into place at 1000 ms per letter, staggered by 30 ms per letter: the first line's letters begin after about 500 ms and the second line's after about 1000 ms. The scroll hint fades in last, at 1500 ms after a 2500 ms delay. Every letter must end fully opaque and readable, including with scripting disabled.

## Introduction

A small letter-spaced eyebrow label reads "Introduction". Below it, a long statement heading reads "We help companies and public bodies make digital sovereignty concrete and workable." A thin green detail bar separates the heading from two paragraphs. The first paragraph explains, in the lab's own fictional voice, that it offers practical support for strategic choices in a fast-changing geopolitical era — not thick reports or hollow ideals. The second explains that it helps map what must change, why and when, so the change is thought through, executable and supported by the people who must carry it.

When the statement heading scrolls into view, its letters reveal one by one: each letter fades and slides in at 800 ms, staggered by only 10 ms per letter, so the whole sentence ripples quickly across the line. The paragraphs and detail bar have no separately recorded reveal timing; present them plainly in their final state as the section arrives.

## Transformation image band

A full-width image section with no text: on wide screens a wide placeholder panel labelled "Placeholder: wide landscape image of a path crossing green terrain", and on narrow screens a tall variant of the same scene, with a soft gradient ellipse overlay described in words and mixed from the measured green and paper colours. No caption, no button and no link sits on this band, and no reveal timing was recorded for it.

## Services

A section heading reads "From complex to workable", introduced by a short line, "What we help with". Below it, a numbered list of four services, each name set as a very large heading:

1. "Setting the ambition"
2. "Action plans and delivery"
3. "Reducing dependency"
4. "Advice tailored to you"

Only the first service carries a detail panel: a square placeholder panel labelled "Placeholder: illustration for setting the ambition, abstract route markers over a green field", a paragraph asking how digitally sovereign the organisation actually needs to be and describing help with weighing risks and opportunities, formulating a clear ambition and writing a concrete strategy to reach it, and a pill link reading "Start right away" that points at the contact anchor. The other three services have no detail text, no illustration and no link; do not invent panels for them, and build no accordion, tabs or carousel — the list is static. The section heading reveals letter by letter on scroll at 1000 ms per letter with a 30 ms stagger; the service names themselves have no separately recorded timing and rest in their final state.

## Why we exist

A section heading reads "Why we exist", followed by two paragraphs: the first observes that digital choices have become geopolitical, strategic and societal, not only technical or financial; the second argues that digital autonomy is a necessity rather than a luxury, asks where to begin and what is realistic for a given organisation, and promises help navigating, choosing and taking steps so the organisation helps build the future instead of merely preparing for it.

Below the paragraphs, four team portraits stand in a row, each a placeholder panel with a name tag and a role, all fictional:

- Mara Veldhuis — Founder. Placeholder: portrait photograph of Mara Veldhuis.
- Tomas Bergland — Founder. Placeholder: portrait photograph of Tomas Bergland.
- Ines Almeida — Wayfinder. Placeholder: portrait photograph of Ines Almeida.
- Jonas Lindqvist — Wayfinder. Placeholder: portrait photograph of Jonas Lindqvist.

The heading reveals letter by letter on scroll at 1000 ms per letter with a 30 ms stagger. The portraits have no recorded hover or reveal timing; keep them still.

## How we work

A small letter-spaced eyebrow label reads "How we work", above a heading reading "How the lab is organised". A thin orange detail bar sits above four pillars, each a bold lead-in line followed by a short paragraph:

- "Mission first." The lab is organised on steward ownership: the mission stays central, and it steers on societal impact rather than shareholder value.
- "Open knowledge." What the lab develops, it shares; whatever is not confidential is made available to others, strengthening both client organisations and the wider ecosystem.
- "Independent, but connected." Fully independent of vendors, yet working closely with a growing network of regional technology providers, so advice stays objective and fitting alternatives are easy to find.
- "Co-creation as standard." Real impact only comes from working together, so people from the client's own organisation always sit on the project team; knowledge stays behind, internal ownership grows, and the difference is made together.

No reveal or hover timing was recorded for the pillars; present them plainly in their final state.

## Contact call-to-action

A heading in two short lines reads "Want to know more?" and "Send us a message." Beneath it, the contact address hello@verdant-waypoint-lab.example is rendered as one giant line of text spanning the width of the section, acting as the page's single call to action. There is no form, no input and no button in this section. No reveal timing was recorded for the giant address; it rests fully readable.

## Footer

A black footer carries an oversized white initial mark — a giant letter "V" — a tagline explaining that the lab guides companies and public organisations towards independent, future-proof choices in the digital landscape, the contact address hello@verdant-waypoint-lab.example and a fictional phone number written as plain text, a "Follow us" label beside a small placeholder panel labelled "Placeholder: professional-network logo", a legal line reading "© 2026 Verdant Waypoint Lab", a plain-text "Privacy Policy" line that is not a link, and a small design credit reading "Design by Studio Fictief". The footer is static; no timing was recorded for any part of it.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 and the mobile capture at 390 by 844 each recorded 160 started animations, with no errors and no infinitely looping animation in either capture; the page measured about 6381 px tall on desktop and about 7066 px on mobile. The headline findings: this page's motion is almost entirely letter-by-letter heading reveals plus a choreographed hero entrance — the wordmark fades up at 1200 ms, the hero photograph settles from overscale at 1600 ms, the diagonal shapes travel in at 2000 ms after a 1000 ms delay, hero letters stagger at 1000 ms per letter, the introduction statement ripples at 800 ms per letter with a 10 ms stagger, and the scroll hint arrives at 1500 ms after a 2500 ms delay. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Header wordmark | Fades from near-invisible to full while rising about 16 px | 1200 ms | cubic-bezier(0.8, 0, 0.2, 1) |
| Load | Hero photograph panel | Settles from scale about 1.1 to scale 1 | 1600 ms | cubic-bezier(0.8, 0, 0.2, 1) |
| Load | First diagonal shape | Travels from about 250 px left and 250 px below to rest, after a 1000 ms delay | 2000 ms | cubic-bezier(0, 0, 0.05, 1) |
| Load | Second diagonal shape | Travels from about 250 px right and 250 px above to rest, after a 1000 ms delay | 2000 ms | cubic-bezier(0, 0, 0.05, 1) |
| Load | Hero heading letters, first line | Each letter fades in and slides from about 8 px right, staggered 30 ms per letter, first letter delayed about 500 ms | 1000 ms | cubic-bezier(0.8, 0, 0.2, 1) |
| Load | Hero heading letters, second line | Each letter fades in and slides from about 8 px right, staggered 30 ms per letter, first letter delayed about 1000 ms | 1000 ms | cubic-bezier(0.8, 0, 0.2, 1) |
| Load | Scroll hint | Fades from near-invisible to full, after a 2500 ms delay | 1500 ms | cubic-bezier(0.7, 0, 0.3, 1) |
| Scroll into view | Introduction statement letters | Each letter fades and slides in, staggered 10 ms per letter | 800 ms | cubic-bezier(0.8, 0, 0.2, 1) |
| Scroll into view | Services heading letters | Each letter fades and slides in, staggered 30 ms per letter | 1000 ms | cubic-bezier(0.8, 0, 0.2, 1) |
| Scroll into view | Why-we-exist heading letters | Each letter fades and slides in, staggered 30 ms per letter | 1000 ms | cubic-bezier(0.8, 0, 0.2, 1) |
| Hover | Contact pill and other links | No timed hover change recorded; keep the resting appearance or change plainly | not recorded | not recorded |
| Scroll into view | Paragraphs, pillars, portraits, image band, giant email, footer | No separate reveal timing recorded; present in final state | not recorded | not recorded |
| Auto | Any looping or ambient animation | None recorded in either capture; all motion runs once and settles | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured, and the same motion choreography ran at both sizes: 160 started animations in each capture, with identical durations, delays and staggers. The hero heading steps down in size as the viewport narrows but stays the largest type on the page, keeping its two lines and their left-then-right alignment. The transformation band swaps its wide image for a tall variant on narrow screens. The services list, its single detail panel and the footer contact block each have narrow-screen arrangements in the reference; on mobile, stack the service names, detail panel, portraits and pillars in a single column without horizontal scrolling, and let the giant email address wrap or scale so it never overflows. Exact breakpoint widths beyond the two captured viewports were not verified as layout claims, so choose conservative breakpoints that preserve this hierarchy, keep every link reachable by keyboard, and never rely on hover alone to reveal content.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge or chat widget anywhere.
- No real photography, video, audio, logos or external media; labelled placeholder panels and text only.
- No form, input, search box or newsletter field anywhere on the page.
- No accordion, tabs, carousel, dropdown or menu; the services list is static and only the first service has a detail panel.
- No detail text, illustration or link for the second, third or fourth service.
- No second page; the contact pill, scroll hint and start link are in-page anchors, and the privacy line is plain text.
- No looping, ambient or automatic animation; every recorded motion runs once and settles.
- No timed hover effect invented for any link or portrait.

## Build

One self-contained page with semantic landmarks: a header holding the wordmark and contact pill, a main element holding the hero, introduction, image band, services, why-we-exist, how-we-work and contact sections in that order, and the black footer. Custom properties for the seven measured colours, transform and opacity for all animation, and the measured durations, delays, staggers and easings from the motion table applied exactly. Split the hero heading, introduction statement and the two recorded section headings into per-letter spans for their reveals, but keep the full text readable by assistive technology as one phrase and fully visible with scripting disabled. Trigger the scroll reveals once, when each heading first enters the viewport, and never re-hide a heading afterwards. Every placeholder panel carries a text alternative, every link is keyboard reachable with a visible focus outline, and the page remains complete and readable if no animation ever runs.

## Verify

Check the finished page against this prompt: a slim white header with the fictional wordmark fading up at 1200 ms and a single contact pill; a hero over a labelled forest-canopy placeholder settling from scale about 1.1 at 1600 ms, two plum diagonal shapes travelling in from opposite corners at 2000 ms after a 1000 ms delay, the two-line heading stepping left then right with letters fading and sliding at 1000 ms per letter and a 30 ms stagger, and the scroll hint fading in at 1500 ms after a 2500 ms delay; an introduction whose statement letters ripple at 800 ms with a 10 ms stagger above a green detail bar and two paragraphs; a text-free image band swapping wide for tall on narrow screens; four large service names with a detail panel for the first only and a static list; a why-we-exist section with four fictional portraits; four how-we-work pillars under an orange detail bar; a contact section built around the giant fictional email address with no form; a black footer with the giant white initial, follow label, legal line and plain-text privacy line; only the seven measured hex values anywhere; no external media, no real organisation, people or place names, and no addresses other than .example; and reduced-motion mode showing everything settled, opaque and still.
