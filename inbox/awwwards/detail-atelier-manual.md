---
title: Detail Atelier Manual
sourceUrl: https://devouringdetails.com/
siteType: Education
author: tole
tags: interactive-manual, interaction-design, letter-reveal, long-scroll, prototypes
---

# Detail Atelier Manual

## Role

You are a front-end developer building a one-page site for Detail Atelier Manual, a fictional interactive reference manual for designers who are curious about how interfaces feel. The page is one long scroll: a slim sticky top bar with a small orange circle mark, the manual's name, and five quiet navigation links; a hero made of two opening paragraphs and nothing else; a studio section introducing the author, with two feature lines, a personal note, two platform screenshots and two play-video panels; a strip of five company logos; thirteen reader testimonials with portrait avatars; a meet-the-author section; a syllabus section splitting the manual into three units — principles, prototypes and resources; an enrolment section with a price and an enrol link; a questions section with twelve question buttons and no visible answers; and a final enrol link. Add nothing beyond this specification: no blog, no pricing tiers, no newsletter, no search, no contact form, and no second page. The sign-in link and both enrol links are inert placeholders that lead nowhere.

## Goal

One self-contained page that feels calm, precise and quietly playful: an off-white and light-grey ground, dark text, one vivid orange accent, small even-width typewriter-style labels, and clean sans body text. The subject is the small stuff — a pause before a menu opens, a surface that settles like it has weight — so the page itself should demonstrate restraint: muted looping demo panels, a letter-by-letter reveal on the enrol call to action, soft 150 ms fades on links and labels, and a sticky header that simply stays put. Motion is exact where rendered capture measured it: the enrol lettering rolls in letter by letter at 500 ms per letter with a spring-like easing, link and label fades run at 150 ms, and everything else rests in its final readable state. Where a duration was not recorded, do not invent one. Photography and video are represented by labelled placeholder panels, never by embedded media. Load nothing external and play no audio.

## Rules

- Use only the fictional manual name, author, people, companies, chapter names, prices and copy written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills. Pure white and pure black are used as named colours only.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show every letter, panel and label settled and fully opaque at once, with no letter stagger, no blur and no rotation.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@detail-atelier-manual.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: muted looping demo recording of the Line Index prototype".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The twelve questions have no answers on this page; do not write answer text, and do not build an accordion that reveals invented content.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Ink #171717: body text, headings, and the dark lettering of the top bar.
- Pale grey #ededed: light section grounds, quiet panel fills and hairline fields behind cards.
- Vivid orange #ff670d: the circular logomark, the enrol accent, small markers and the one loud note on the page.
- Mid grey #6f6f6f: secondary text, captions, roles under testimonial names and muted labels.
- Demo blue #0065ff: cool tints inside the prototype demo panels and small informational accents.
- Demo green #30a46c: fresh tints inside the prototype demo panels and positive markers.
- Demo amber #ffb224: warm tints inside the prototype demo panels and highlight tags.

The page ground is off-white and the brightest panels are plain white; write those as named colours, never as extra hex values. Soft red and muted violet tints also appear inside the demo recordings in the reference; describe them in words on placeholder labels or mix them from the measured colours at partial opacity rather than adding hex values. Borders and shadows are translucent ink at low opacity, not new colours.

Typography by character only, never by name. Body text is a clean, neutral sans at a small reading size, roughly 13 to 16 px, with generous line height. Labels, captions and navigation are set in a small even-width typewriter-style face, often uppercase and letter-spaced, so they read like annotations in a workshop notebook. Headings use a large grotesque display sans, bold and tight, stepping down from section headings to card titles. The hero paragraphs are larger than body text but far from billboard size; this page persuades with prose, not with a giant headline. Buttons and enrol links are fully rounded pills; cards and video panels have medium rounded corners of about 12 px; avatars and the logomark are perfect circles.

## Top bar

A slim sticky bar stays fixed at the top of the viewport while the page scrolls beneath it. At the left, a small vivid orange circle sits beside the words "Detail Atelier Manual" set as a compact logotype; the name is the page's single top-level heading, carried accessibly even though it reads as a wordmark. At the right, five quiet links read "The Studio", "The Syllabus", "Enrolment", "Questions" and "Sign in". The first four point at their section anchors; "Sign in" is inert and leads nowhere. Nothing else stands in the bar: no search, no social icons, no price, no call-to-action button. On hover or keyboard focus, links soften through the measured 150 ms opacity and filter fade described in the motion table, and a small uppercase annotation label beside a link may fade in at the same 150 ms timing; there is no underline sweep, no colour jump and no movement. The bar itself has no entrance animation recorded; it is simply present from the first paint and remains fixed for the whole scroll.

## Hero

The hero is two opening paragraphs on the off-white ground, set in a comfortable reading column with wide quiet margins. There is no headline, no price, no button and no image in the hero. The first paragraph observes, in the manual's fictional voice, that some animation sequences feel better with a small delay added, while some interactions feel best with no motion at all, and asks whether the reader has noticed the same. The second paragraph introduces the manual itself: Detail Atelier Manual is an interactive reference manual for designers who are curious about interaction, holding twenty-three chapters, each with a downloadable component, and every clip on the page shows a real, working component rather than a mock-up. Keep the two paragraphs as the whole hero; the restraint is the point. No separate reveal timing was recorded for the hero paragraphs, so present them fully opaque and readable from the start, including with scripting disabled.

## The Studio

A section heading reads "The Studio". Beneath it, an introduction in the author's fictional voice explains how she learned her craft: by building an idea, finding it fell short in practice, and iterating until it felt right — only then understanding why the earlier version had failed. The manual, she says, is a shortcut to those moments. It is not a linear course: there are no coding exercises, no quizzes and no guided tutorials. Instead the reader plays with prototypes on a purpose-built reading platform and notices the details the author cares about.

Below the introduction stand two short feature lines: a two-column reading layout makes long pieces easier to move through, and every chapter is short and scrollable, asking little of the reader at a time. A personal note follows, saying the author still opens the manual herself while designing — to copy a snippet, or to refresh her grasp of an idea before building it again.

The section carries two platform screenshots as labelled placeholder panels, "Placeholder: screenshot of the two-column reading platform" and "Placeholder: screenshot of a chapter with its prototype panel", and two play-video panels. Each play-video panel is a rectangular placeholder labelled "Placeholder: muted looping video tour of the reading platform" and "Placeholder: muted looping video of a prototype being adjusted by hand", with a centred circular play disc and an accessible "Play video" label. The discs fade in and out at the measured 150 ms timing on hover, focus or tap; the panels themselves never play anything. A soft fade field at the foot of a panel may cross-fade at the same 150 ms timing. No other motion was recorded in this section.

## Logos strip

A caption line in the small typewriter-style face says that designers at leading product teams keep the manual open while they work. Beneath it, five company logos stand in a row as labelled placeholder panels, all fictional: "Placeholder: Northwind logo", "Placeholder: Halcyon logo", "Placeholder: Brightcart logo", "Placeholder: Ledgerly logo" and "Placeholder: Framecraft logo". The strip is quiet — grey marks on the off-white ground, no colour, no links, no carousel and no marquee. No reveal or hover timing was recorded for the logos; keep them still.

## Testimonials

A small button-like label reading "Read reader notes" sits above thirteen reader testimonials. Each entry carries a circular portrait placeholder, a short quote in the reader's fictional voice, and a name with a role beneath it. The entries are static text; they do not link anywhere, rotate, or expand. The thirteen entries are:

- Priya Nair, maker at a small software studio — more useful than any course she has taken; a manual for strong work, packed with practical tricks she had never come across before. Placeholder: portrait photograph of Priya Nair.
- Tomas Lind, head of design at a messaging company — when the release notice arrived he bought it at once, and says the reader should do the same. Placeholder: portrait photograph of Tomas Lind.
- Anaïs Fournier, head of design at a social platform — calls the author one of the finest practitioners anywhere and urges others to get the manual. Placeholder: portrait photograph of Anaïs Fournier.
- Jonas Beck, independent designer — it quietly shifted the way he thinks about making software. Placeholder: portrait photograph of Jonas Beck.
- Camila Ortiz, co-founder of a design studio — liked it so much she wants it framed on the studio wall. Placeholder: portrait photograph of Camila Ortiz.
- Dev Patel, front-end developer — the introduction had him opening his browser inspector again and again. Placeholder: portrait photograph of Dev Patel.
- Sofia Marino, product designer — even a tenth of this craft carried into her own work would make it worth the price. Placeholder: portrait photograph of Sofia Marino.
- Henrik Dahl, design engineer — among the best digital purchases he has made lately. Placeholder: portrait photograph of Henrik Dahl.
- Yuki Tanaka, chief executive of a payments company — likely the most beautiful and motivating thing she has seen on the web in ages. Placeholder: portrait photograph of Yuki Tanaka.
- Marcus Webb, principal design engineer at a finance platform — he has picked up a great deal from the author over the years, and says the reader can now do the same. Placeholder: portrait photograph of Marcus Webb.
- Elena Rossi, principal product designer — reading it feels like a finely designed interactive long-form article. Placeholder: portrait photograph of Elena Rossi.
- Felix Braun, founder of an investing app — top practitioners rarely invite you in to watch them work; this one does. Placeholder: portrait photograph of Felix Braun.
- Nadia Haddad, talent advisor at a start-up studio — the standard the author sets is remarkably high; every company she knows would hire her. Placeholder: portrait photograph of Nadia Haddad.

Link-style fades apply here too: where an entry behaves like a link, its opacity and filter soften at the measured 150 ms timing on hover or focus, and the name-and-role annotation may fade at the same timing. Nothing slides, scales or lifts.

## Meet the author

A section heading reads "Hello", and the author introduces herself in the manual's fictional voice: she is Mara Venn, a staff design engineer at Northlight Systems, working across the platform, the design system, the marketing pages and the developer tools. Before that she designed and built a web browser at a small browser company. She has written widely read essays on interface craft, including one on the quiet details of interaction design, and she ships open-source software — a command-menu library downloaded millions of times a week and used by modern productivity apps. The section closes by pointing at a few pieces from her portfolio, shown as plain text mentions rather than links. There is no portrait photograph in this section and no recorded reveal timing; present it plainly in its final state.

## The Syllabus

A section heading reads "The Syllabus", with an introduction explaining that the manual is split into three units: Principles, Prototypes and Resources. Each unit is introduced in a sentence or two and then listed. Render each list once, even though a wide-screen layout may repeat a list in a side column; the content itself appears a single time.

The first unit, Principles, examines one design idea closely, with examples drawn from custom interfaces and shipped apps. Its eight principle names stand as a quiet list of headings: Sensing intent; Borrowed metaphors; Comfortable gestures; Simulated physics; Motion sequencing; Responsive surfaces; Bounded gestures; Finding inspiration.

The second unit, Prototypes, offers deep dives on a single component at a time, pointing back to Principles and Resources; everything shown ships with downloadable source code. Ten prototype cards stand in a grid, each a muted looping demo panel with a title beneath it, all fictional: Line Index; Scroll Ribbon; Radial Clock; Morph Panel; Spark Graph; Inspector Dock, marked with a small "Free" tag; Logo Belt; Motion Playground; Blur Unveil; Rewind Reel. Each card's panel is a labelled placeholder, for example "Placeholder: muted looping demo recording of the Radial Clock prototype", tinted with the measured demo blue, green and amber, with soft red and violet described in words where a panel needs them. The cards are static panels: no drag handles, no before-and-after sliders, no playback controls. One column of the grid may hide on narrower screens, as described under Responsive.

The third unit, Resources, gathers handy code snippets, notes on the author's process, private bookmarks, a downloadable component library and more. Its eight resource headings stand as a list: Behind the bench, marked with a small "Free" tag; Snippet shelf; Workflow notes; Component cabinet; Shared bookmarks; Common questions; Design beliefs; Interface handbook. Two entries in the whole syllabus — the free prototype and the free resource — may carry the small "Free" tag and behave like links with the measured 150 ms fade; the rest are plain headings.

## Enrolment

A section heading reads "Enrolment", followed by an introduction line saying that enrolment gives instant access to everything in the manual. Four benefit items follow: every chapter, all twenty-three of them, with the source code for each component; later updates to all three units; a private community where readers can ask the author questions and get feedback; and a look behind the scenes at what the author is building now.

Beside the benefits stands the price block: an animated number display showing $189, a struck-through $189 beside it, and a pill link reading "Enrol now". The link is inert and leads nowhere; there is no checkout, no form and no payment field. The enrol lettering is the page's signature motion: each letter starts blurred, transparent, dropped about 16 px and rotated away around its horizontal axis, then rolls into place letter by letter at 500 ms per letter with a spring-like easing, staggered in steps of about 50 to 60 ms so the word settles from one end to the other. The struck-through price fades in at the measured stylesheet timing of 300 ms after a 500 ms delay. Every letter must end fully opaque, sharp and readable, including with scripting disabled and under reduced motion.

## Questions

A section heading reads "Questions", above twelve question buttons, each a full-width row with the question text and a quiet affordance mark. The twelve questions ask, in the manual's fictional voice: who the manual is for; how the manual should be used; what the manual leaves out; what form the material takes; whether the platform can be tried before enrolling; whether payment is one-off; whether readers get an invoice; whether students get a discount; what happens if a reader is unhappy with the material; whether it works on a phone; whether a community is included; and how to ask further questions, pointing at hello@detail-atelier-manual.example. No answers appear on this page, and no expansion timing was recorded, so the rows rest as static questions; pressing one changes nothing, or at most softens through the same 150 ms link fade. Do not invent answer copy.

## Final call to enrol

The page closes with a second enrol link, identical to the first: the pill reading "Enrol now" with the $189 price beside it, its lettering rolling in with the same 500 ms per-letter spring reveal and 50 to 60 ms stagger. There is no footer navigation, no legal line beyond a plain copyright line reading "© 2026 Detail Atelier Manual", and no social row. The page simply ends after the invitation.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 236 started animations and the mobile capture at 390 by 844 recorded 102 started animations; every started animation ran once, and no infinitely looping animation was recorded in either capture. The page measured about 10379 px tall on desktop and about 7002 px tall on mobile. The headline findings: the page's signature motion is a letter-by-letter roll-in — ninety-six inline-block letter spans in each capture animated at exactly 500 ms with a spring-like sampled easing, in forward and reverse stagger sequences with delays stepping by 50 to 60 ms across a range of 0 to 660 ms, sampled rising from transparent with a horizontal-axis rotation and a small vertical offset into place; around that, all other recorded motion is soft 150 ms opacity and filter fades on links, annotation labels, panel fade fields and play discs. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load / scroll into view | Enrol link letters, each letter in its own inline-block span | Each letter starts blurred, transparent, dropped about 16 px and rotated away around its horizontal axis, then rolls and fades into place, staggered about 50 to 60 ms per letter with delays spanning 0 to 660 ms in forward and reverse sequences | 500 ms per letter | spring-like sampled easing, fast start settling gently |
| Hover / focus | Text links, including testimonial entries and free-item links | Opacity and filter soften together | 150 ms | ease-out |
| Hover / focus | Small uppercase annotation label beside a link | Fades from transparent to full | 150 ms | ease-out |
| Hover / scroll | Soft fade field at the foot of a video panel | Cross-fades in opacity | 150 ms | ease-out |
| Hover / focus / tap | Circular play disc centred on a play-video panel | Fades in and out over the panel | 150 ms | ease-out on desktop; cubic-bezier(0.4, 0, 0.2, 1) on mobile |
| Load | Struck-through price beside the enrol price | Fades from transparent to full after a 500 ms delay, measured in the stylesheet | 300 ms | ease |
| Scroll | Top bar | Stays fixed at the top of the viewport; no timed motion | not recorded | not recorded |
| Load | Hero paragraphs | No separate reveal timing recorded; present fully readable | not recorded | not recorded |
| Click | Question rows | No expansion or answer reveal recorded; rows rest as static questions | not recorded | not recorded |
| Auto | Muted looping demo panels | Panels are placeholders; no playback and no looping page animation recorded | not recorded | not recorded |
| Scroll into view | Headings, logos, portraits, cards, author section | No separate reveal timing recorded; present in final state | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured. The letter roll-in ran identically at both sizes — the same ninety-six letter animations at 500 ms with the same stagger pattern — while hover-driven link fades naturally appeared far more on desktop than on the touch-sized capture, where the play-disc fade was the main recorded transition. The reference stylesheet carries breakpoints around 600 px, 768 px, 960 px and 1280 px; the enrolment introduction swaps between a wide and a narrow variant, with the price carried inline in the narrow one, and the prototype grid hides one column below about 960 px. On narrow screens, stack the studio screenshots, play-video panels, testimonials, prototype cards and enrolment block in a single column without horizontal scrolling, let the five logos wrap, keep the top bar to the logomark and the most important links if space runs out, and keep every question row and enrol pill reachable by keyboard and touch. Exact layout claims beyond the two captured viewports were not verified, so choose conservative breakpoints that preserve this hierarchy and never rely on hover alone to reveal content.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge or chat widget anywhere.
- No real photography, video, audio, logos or external media; labelled placeholder panels and text only.
- No form, input, search box, checkout or payment field anywhere on the page; the sign-in and enrol links are inert.
- No answers under the twelve questions, and no accordion, tabs, carousel, dropdown or menu.
- No drag handles or before-and-after sliders on the prototype cards; they are static demo panels.
- No price or button in the hero, and no call-to-action button in the top bar.
- No second page; navigation links are in-page anchors and the contact address ends in .example.
- No looping or ambient page animation; every recorded motion runs once and settles.
- No invented timing for anything marked not recorded.

## Build

One self-contained page with semantic landmarks: a sticky header holding the logomark and five links, a main element holding the hero, studio, logos strip, testimonials, author, syllabus, enrolment, questions and final enrol sections in that order, and a plain closing line. Custom properties for the seven measured colours, transform, opacity and filter for all animation, and the measured durations, delays, staggers and easings from the motion table applied exactly: 500 ms spring-like letter roll-ins staggered by about 50 to 60 ms, 150 ms ease-out fades for links, labels, fade fields and play discs, and the 300 ms struck-through price fade after its 500 ms delay. Split the enrol lettering into per-letter spans for the reveal, but keep the full phrase readable by assistive technology as one label and fully visible with scripting disabled. Trigger each letter sequence once, when its enrol link first enters the viewport, and never re-hide it afterwards. Every placeholder panel carries a text alternative, every link and question row is keyboard reachable with a visible focus outline, and the page remains complete and readable if no animation ever runs.

## Verify

Check the finished page against this prompt: a sticky top bar with an orange circle mark, the fictional manual name and five quiet links, and no call-to-action button; a hero of exactly two paragraphs with no headline, price or button; a studio section with the author's introduction, two feature lines, a personal note, two screenshot placeholders and two play-video panels with 150 ms play-disc fades; a logos strip of five fictional placeholder marks; thirteen testimonials with circular portrait placeholders, fictional names and roles, and 150 ms link fades; a meet-the-author section with no portrait; a syllabus of three units — eight principles, ten prototype demo cards with one free tag, and eight resources with one free tag; an enrolment section with four benefits, a $189 price, a struck-through $189 fading in at 300 ms after 500 ms, and enrol lettering rolling in at 500 ms per letter with a 50 to 60 ms stagger; twelve static questions with no answers; a final identical enrol link; only the seven measured hex values anywhere; no external media, no real organisation, people or place names, and no addresses other than .example; and reduced-motion mode showing everything settled, opaque and still.
