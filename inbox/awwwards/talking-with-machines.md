---
title: Talking With Machines
sourceUrl: https://convodesign101.xyz/
siteType: Education
author: tole
tags: dialogue-design, scrollytelling, horizontal-scroll, illustration, education
---

# Talking With Machines

## Role

You are a front-end developer building a single-page educational homepage called Talking With Machines, a personal field guide to designing humane spoken and written exchanges with software. Build one long scrolling page in this order: a full-screen bright-blue hero crowded with small illustrated panels behind a huge black lowercase headline and finished with a white curved, scalloped lower edge; a section-navigation strip; a long middle journey in which vertical scrolling drives the content sideways through four chapters about context, research, voice and trust, and living dialogue systems; a resources section built around a folder with fanned cards; a short application-letter note; a dark teal night scene with a moon, stars, and a feedback call to action; and a simple footer. There is no second page, no login, no signup, no checkout, no form, and no chat widget.

## Goal

The page should feel like a cheerful illustrated essay rather than a product site. A saturated sky-blue hero and a collage of small colourful drawings set the tone, then mostly centred text and wide horizontal image strips carry the reader through the argument. The signature behaviour is the scroll-driven sideways journey through the middle chapters: the reader scrolls down, the chapter track travels left, and headings and panels arrive with a short staggered word-by-word fade-and-rise. The resources folder, the quiet letter note, and the starry night ending slow the pace again before the footer. Every illustration is a labelled placeholder box; no real artwork, photography, video, or audio is loaded.

## Rules

- Use only the fictional author, copy, resource titles, and contact detail written in this prompt. Invent no further chapters, statistics, quotations, resource entries, or biographical claims.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; any other tone is described in words and mixed from those colours at partial opacity.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element settled in its final readable state or change state plainly with no invented timing.
- The sideways chapter journey is driven by scroll position, not by a clock: it must track the reader's scrolling smoothly and reversibly, and it must never trap the reader or hide content from keyboard navigation.
- Respect reduced-motion preferences: when reduced motion is requested, present the middle chapters as a plain vertical stack in reading order, show every heading and panel settled at once, and stop the looping canvas movement.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@talkingwithmachines.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: small illustration of a speech bubble".
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Bright sky blue #00B9DE: the hero field and the dominant colour of the opening screen.
- Lighter sky blue #33CBEA: secondary blue panels, chapter accents, and the lighter edge of the hero collage.
- Pale ice blue #5AEAFD: small highlights, glows, and the lightest illustrated details.
- White #FFFFFF: the page ground below the hero, card faces, the scalloped hero edge, and the stars in the night scene.
- Near-black #050505: the hero headline, body text, and footer text.
- Deep teal #082A38: the night scene ground and the darkest chapter panels.
- Soft grey #CFCFCF: hairlines, quiet borders, and muted placeholder edges.

Colour beyond these values — the yellow, pink, purple, orange, and green of the small illustrations, the pale cream of the moon, the lavender tint of the resources folder, and soft shadows — is described in words and mixed from the colours above at partial opacity. The overall impression is a saturated blue opening, a white reading field with black text and multicoloured illustrated punctuation, and a deep teal ending.

Typography by character only, never by name. The hero headline is very large, bold, rounded, and lowercase, set tight so the two lines nearly touch. Chapter headings are large, bold, and uppercase. Body copy and panel text use a plain, friendly sans-serif at a comfortable reading size. Labels, navigation items, and section markers are small uppercase sans-serif with generous letter spacing, while the scroll cues and the author's introduction are small sentence-case sans-serif. There is no serif and no monospace anywhere in the visible design. Panels and cards have softly rounded corners; the hero's lower edge is a row of shallow white scallops rather than a straight rule.

## Hero

The hero fills the first viewport with the bright sky-blue field. Scattered across it, behind and around the headline, is a collage of many small illustrated panels at varied sizes and slight angles. Build the collage as labelled placeholder boxes in the described illustration colours — yellow, pink, purple, orange, and green mixed at partial opacity from the palette — each carrying a short label such as "Placeholder: small illustration of a speech bubble", "Placeholder: small illustration of a listening ear", or "Placeholder: small illustration of a friendly robot head". The exact subjects of the original drawings were not recorded, so these generic labels are a build device; invent no detailed scenes and load no image files. A few pale cloud shapes sit among the panels, and one canvas layer carries the slow looping mask movement described in the motion table.

Centred over the collage, in huge bold black lowercase letters across two lines, stands the headline "talking with machines". Above or beside it sits the small uppercase label "DIALOGUE CRAFT FOR SOFTWARE", and beneath it the subtitle "a friendly field guide to designing conversations people actually enjoy". Below the subtitle, one short introduction reads: "Hi! I'm Mara, a product designer based in Lisbon. This is my love letter to talking with machines." Two small scroll cues appear in the hero: "scroll to explore" and "scroll to learn". Their exact positions were not pinned down, so place one near the lower-left and one near the lower-right as a build decision. The hero's bottom edge is finished with the white curved, scalloped border where it meets the white page below; the exact scallop pattern was not pinned down, so a regular row of shallow arcs is a build device. The headline and introduction arrive with the staggered reveal in the motion table; the collage itself is present and settled.

## Section navigation

Directly after the hero stands a quiet navigation strip on white with four items in small text: "Begin with the basics", "See what studies suggest", "How people really behave", and "VOICE, PACING & TRUST". The destinations of these items were not verified, so all four render as static, inert text in the build; none of them navigates, opens a menu, or expands. Their only recorded behaviour is the generic text colour transition in the motion table.

## Context chapter

The middle journey begins with the chapter heading "CONTEXT IS EVERYTHING" in large bold uppercase, centred, with a wide horizontal illustrated strip beneath it built as a labelled placeholder box reading "Placeholder: wide illustration strip for the context chapter". Three context panels follow in reading order, each a rounded card with a small uppercase marker and one line of text:

- "CONTEXT / what people say and how you answer have to belong together"
- "CONTEXT / the wording you choose changes the meaning"
- "CONTEXT / remember what people chose, and respect it"

On a wide screen these panels travel sideways with the chapter track as the reader scrolls down, following the scroll rather than playing on a timer. Each panel's words arrive with the staggered fade-and-rise in the motion table. No further body copy for this chapter was recorded, so build the heading, the strip, and the three panels only, and invent no explanatory paragraphs.

## Research chapter

The track continues into the research chapter, headed "WHAT THE STUDIES SAY", followed by the second heading "PEOPLE DON'T READ, THEY SKIM". A wide horizontal illustrated strip stands with the headings, built as a labelled placeholder box reading "Placeholder: wide illustration strip for the research chapter". No statistics, study names, quotations, or body paragraphs were recorded for this chapter, so none are built; the two headings and the strip carry the section, arriving with the same staggered reveal and travelling sideways with the track.

## Voice, pacing and trust chapter

The next chapter is headed "VOICE, PACING & TRUST" in the same large bold uppercase style, with its own wide illustrated strip built as a labelled placeholder box reading "Placeholder: wide illustration strip for the voice chapter". No further copy was recorded, so build the heading and strip only. The chapter travels sideways with the track and its heading arrives with the staggered reveal, exactly like the chapters before it.

## Living system chapter

The sideways journey ends with the chapter headed "CONVERSATIONS ARE LIVING SYSTEMS", again with a wide illustrated strip built as a labelled placeholder box reading "Placeholder: wide illustration strip for the living-system chapter". No further copy was recorded, so the heading and strip stand alone. After this chapter the track releases and the page returns to ordinary vertical scrolling for the remaining sections.

## Resources

Back on the white ground, the resources section opens with the heading "RESOURCES" and the subheading "RESOURCES / the good stuff, all in one place". At its centre stands a folder visual: a lavender-tinted folder shape with a translucent front panel and several white cards fanned behind and above it at slight angles. Build it from simple shapes and labelled placeholder cards; the fanned arrangement is present in its settled state, because a hover-triggered fan or tilt could not be verified and none is built.

Beneath or beside the folder, six resource titles are listed in this order, each rendering as static, inert text because their destinations were not verified:

1. "The Friendly Assistant Playbook"
2. "Designing Spoken Interfaces"
3. "When a Speaker Learns to Listen"
4. "Writing for Voice: A Practical Guide"
5. "Voice Interface Field Notes"
6. "Dialogue Studio — A Beginner's Guide"

One of these titles originally led away to an external article; that is not a second page of this site, and no second view is built. The resource titles arrive with the staggered reveal, and their only recorded hover behaviour is the generic text colour transition in the motion table.

## Application-letter note

A short, quiet section follows, headed "A NOTE FROM MY APPLICATION LETTER", with one link-styled line beneath it reading "READ THE FULL NOTE ↗". The link renders static and inert; its destination was not verified. No body copy for the letter was recorded, so build the heading and the link line only, with generous white space around them, and invent no letter text.

## Night scene and feedback

The main content closes with a full-width night scene on the deep teal ground. A pale cream moon disc and many small white stars are scattered across it, built from simple shapes; the stars rest still, because no twinkling was recorded. Centred on the scene, in large bold white type, stands the heading "TRY IT OUT LOUD", with one line beneath it: "Any thoughts? I read every note." Two call-to-action lines follow: "Share your thoughts" and "Share your feedback". Both render static and inert; no form, email field, or message box is built, because none was recorded. The heading and lines arrive with the staggered reveal as the scene enters the viewport.

## Footer

The footer stands on white with near-black text. It holds a short list of footer links, including "WORKED EXAMPLES", all rendering static and inert because their destinations were not verified. One quiet line may carry the contact address hello@talkingwithmachines.example as inert text. The closing line reads: "Made with ♥ & ☕ by Mara E — inspired by the web we love". No social icons, newsletter field, or legal small print is built.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, with hovering at each scroll step and a stepwise scroll through the full page. On desktop, 680 animations were recorded as started; on mobile, 711. No intro gate was found on either viewport. The desktop page measured 15646 px tall and the mobile page 16333 px tall, consistent with a long scroll-driven journey at both sizes. The in-page sampler watched computed opacity and transform: revealing text spans moved from opacity near 0 with an 8 px downward offset to opacity 1 with no transform, and several larger blocks faded in while settling from a downward offset and a slightly reduced scale. The counts below include repeated recordings of the same systems as the capture scrolled and hovered; they are evidence of the systems, not a list of distinct elements to build.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Sideways chapter journey | Scroll | The middle chapter track inside sticky full-viewport containers | The context, research, voice, and living-system chapters travel left as the reader scrolls down and return as the reader scrolls up, following the scroll position smoothly and continuously | not recorded | not recorded | not recorded | not recorded | Measured — scroll-driven, not timed; no duration applies |
| Staggered word reveal | Load for the hero cluster; scroll into view for later clusters | Individual text spans, 244 recorded on each viewport | Each span fades from opacity near 0 to 1 while rising from an 8 px downward offset to its final position; spans in a cluster start one after another | 500 ms | 0 ms, 75 ms, 150 ms, 225 ms, or 300 ms depending on position in the cluster | Sampled spring-like easing: progress reaches about 0.31 at 12% of the duration, 0.61 at 22%, 0.85 at 37%, and 0.97 at 59%, then settles to 1 at 100%; per-keyframe easing linear | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture on desktop and mobile |
| Text colour transition | Hover and scroll pass; the exact trigger per span was not isolated | Text spans across headings, navigation, and links, recorded several hundred times on each viewport | The text colour eases from one tone to another with no movement; interrupted recordings show shorter partial durations, consistent with the transition reversing | 200 ms | 0 ms | ease-out | Colour only; one iteration; fill backwards | Measured in rendered capture on desktop and mobile; apply it to interactive and heading text only and invent no wider colour system |
| Text opacity transition | Hover and scroll pass; exact trigger not isolated | A small number of text elements, 6 recorded on each viewport | Opacity eases with no transform | 200 ms | 0 ms | ease-out | Opacity only; one iteration; fill backwards | Measured in rendered capture on desktop and mobile |
| Block settle | Load and scroll into view | Larger blocks, 20 recorded on desktop and 22 on mobile, including hero-area blocks | A block fades from low opacity to 1 while its downward offset settles to none and its scale settles to about 0.8 of its starting size | 400 ms | 0 ms | Plain linear in the rendered recording; the underlying spring character was recorded in page data as a spring with bounce 0.2 | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture on desktop and mobile; which block each recording belongs to was not pinned down, so apply it to hero and chapter blocks only |
| Block settle with overshoot | Load and scroll into view | A smaller set of blocks, 7 recorded on each viewport | The same fade-and-settle, with the sampled easing overshooting slightly past its final value, to about 1.015 near 59% of the duration, before settling back to 1 | 400 ms | 0 ms | Sampled spring-like easing reaching about 0.63 at 21%, 0.93 at 36%, and 1.015 at 59% of the duration; per-keyframe easing linear | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture on desktop and mobile; element attribution not recorded |
| Delayed fade | Load | Two blocks, each recorded twice on each viewport | A plain fade from opacity near 0 to 1 with no transform, beginning after a half-second pause | 600 ms | 500 ms | Plain linear in the rendered recording; page data recorded the same duration as a spring with bounce 0.2 | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture on desktop and mobile; element attribution not recorded |
| Slow fade | Load | One large block, recorded once on each viewport | A very slow fade from opacity near 0 to 1 with no transform | 10000 ms | 0 ms | Plain linear | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture on desktop and mobile; element attribution not recorded, so apply it to one ambient hero layer only and never to readable text |
| Looping canvas mask | Load, then continuous | One canvas layer in the hero | A masked area drifts continuously in a loop with no change in opacity or transform of the canvas itself; the recorded loop length differed sharply by viewport, about 101250 ms on desktop and about 10969 ms on mobile, so the loop is viewport-dependent rather than a fixed period | 101250 ms desktop; 10969 ms mobile | 0 ms | Plain linear | Looping; iterations infinite; fill none | Measured in rendered capture on desktop and mobile; build one slow looping mask drift on the hero canvas and do not tie readable content to it |
| Large rising block | Load | One block, recorded once on desktop only | A block fades from opacity 0 to 1 while rising from a downward offset of about 558 px to its final position | 1000 ms | 300 ms | Sampled spring-like easing reaching about 0.42 at 16%, 0.72 at 27%, and 0.94 at 50% of the duration, with a slight overshoot after about 73%; per-keyframe easing linear | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture on desktop; not recorded on mobile, so build it for wide screens only or omit it on narrow screens |
| Instant state set | Load | One block, recorded once on each viewport | A zero-duration state application with no visible motion | 0 ms | 0 ms | Plain linear | Single offset at 100%; one iteration; fill none | Measured in rendered capture; build nothing for it |
| Resources folder fan or tilt | Hover | The folder front panel and fanned cards | The fanned arrangement is visible in its settled state; a hover-triggered fan or tilt could not be verified | not recorded | not recorded | not recorded | not recorded | Not recorded — build the folder settled and static |
| Hero cloud drift | — | The pale cloud shapes in the hero | The clouds looked still between observations; independent drift could not be verified beyond the looping canvas mask above | not recorded | not recorded | not recorded | not recorded | Not recorded — build the clouds still |
| Star twinkle | — | The stars in the night scene | No twinkling was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — build the stars still |
| Marquee, carousel, or counter | — | Whole page | None was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — build none of these |

No other motion exists in the build. There is no page-transition effect, no cursor follower, no parallax layer beyond the scroll-driven chapter track and the hero canvas mask, and no auto-playing media. The page's signature is the combination of the sideways scroll journey with the short staggered word reveal: because the sampled spring front-loads its progress, each word is visually settled well before its 500 ms duration ends, and the 75 ms stagger steps make a heading read as a soft wave rather than a single block fade.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. The desktop page measured 15646 px tall and the mobile page 16333 px tall, so the mobile journey is slightly longer rather than fundamentally different. The same motion systems ran at both sizes: the same 244 staggered word spans with the same delay steps, the same text colour and opacity transitions, the same block settles, delayed fades, slow fade, and looping canvas mask. Two differences were recorded: the canvas mask loop was far shorter on mobile (about 10969 ms against about 101250 ms on desktop), and the single large rising block was recorded on desktop only. No breakpoint values were recorded, and the exact small-screen arrangement of the hero collage and the chapter panels was not pinned down, so treat the following as build decisions rather than observed facts. On narrow screens, keep the hero headline huge and lowercase but let it wrap to more lines, thin the collage so the headline and introduction stay readable, keep the navigation strip to one wrapped row of small items, let the chapter track travel sideways in the same way with one panel visible at a time, stack the resources folder above its title list, and let the night scene and footer stack in one column. Nothing scrolls horizontally except the chapter track inside its sticky container, and under reduced-motion preferences the chapters become a vertical stack at every width.

## What does not exist

- No second page or view; the external article behind one resource title is not part of this site.
- No login, signup, checkout, feedback form, or message box; every call to action is inert.
- No chapter body copy beyond the headings, strips, and panels specified; none was recorded and none is invented.
- No statistics, study names, or quotations in the research chapter.
- No letter text in the application-letter section.
- No hover fan or tilt on the resources folder, no drifting clouds, and no twinkling stars.
- No marquee, carousel, counter, cursor effect, or page transition.
- No banner, popup, badge, chat widget, or consent prompt.
- No real illustration, photography, video, or audio; every visual is a labelled placeholder box or a simple shape.
- No serif or monospace type anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic rounded sans-serif stack for the headline and a generic plain sans-serif for everything else, with the seven measured colours only. Lay the page out as a single centred column: full-viewport blue hero with the collage of labelled placeholder panels, the huge lowercase headline, label, subtitle, introduction, and scroll cues, finished with the white scalloped edge; the inert navigation strip; the sticky sideways chapter track carrying the context, research, voice, and living-system chapters in order; the resources folder and title list; the application-letter note; the deep teal night scene; and the footer. Drive the chapter track from scroll position so it travels left as the reader scrolls down and returns on the way up, releasing cleanly into vertical scrolling afterwards. Implement the staggered word reveal exactly as measured: split headings and key lines into spans, start each cluster when it enters the viewport (the hero cluster on load), give spans delays of 0 ms, 75 ms, 150 ms, 225 ms, and 300 ms by position, and run each span for 500 ms from opacity near 0 and an 8 px downward offset to opacity 1 and no offset, one iteration, fill both, with a sampled spring-like easing matching the recorded progress points — about 0.31 at 12%, 0.61 at 22%, 0.85 at 37%, 0.97 at 59%, and 1 at 100%. Implement the text colour and opacity transitions at 200 ms ease-out, the block settles at 400 ms, the delayed fade at 600 ms after a 500 ms delay, the slow ambient fade at 10000 ms on one hero layer only, the looping hero canvas mask, and the desktop-only large rising block at 1000 ms after a 300 ms delay. Keep the folder, clouds, and stars still, and every link inert. Under reduced-motion preferences, stack the chapters vertically, settle everything at once, and stop the canvas loop.

## Verify

- The hero fills the first viewport in bright sky blue, with the collage of labelled placeholder panels, the huge black lowercase headline "talking with machines", the label, subtitle, introduction, both scroll cues, and the white scalloped lower edge.
- The navigation strip shows its four items as inert text.
- Scrolling down drives the context, research, voice, and living-system chapters sideways in order, with the three context panels readable in sequence, and scrolling up reverses the journey; afterwards the page scrolls vertically again.
- The resources section shows the folder with fanned cards in a settled state and the six resource titles in order, all inert.
- The application-letter note shows its heading and link line with no letter text.
- The night scene shows the deep teal ground, still moon and stars, the heading "TRY IT OUT LOUD", the feedback line, and the two inert call-to-action lines.
- The footer shows its links including "WORKED EXAMPLES", the contact address, and the closing line naming Mara E.
- Headings reveal word by word at 500 ms with 75 ms stagger steps and an 8 px rise; text colour changes ease over 200 ms; blocks settle over 400 ms; the hero canvas mask loops; no other motion appears.
- Only the seven measured hex values appear in the build, type is rounded or plain sans-serif throughout, and no real artwork is loaded.
- No banner, popup, form, video, audio, or external request appears anywhere.
- At 390 px wide the page remains a single column with the sideways chapter journey intact and no uncontrolled horizontal scrolling, and under reduced motion the chapters stack vertically with everything settled immediately.
