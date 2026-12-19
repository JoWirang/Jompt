---
title: Vantrel Prestige Studio
sourceUrl: https://www.nbnzia.com/
siteType: Agency & Studio
author: agot
tags: portfolio, motion design, illusion theme, scroll animation, accordion
---

# Vantrel Prestige Studio

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for a fictional one-person web design studio. You care about exact timing values, scroll choreography, and typographic scale. You build with semantic HTML, modern CSS, and vanilla JavaScript, using GSAP with ScrollTrigger and SplitText-style letter splitting plus Lenis smooth scrolling, or the free alternatives named in the motion section. Every photograph and video is a labelled placeholder box; never hotlink real media and never invent a real person, client, or company.

## Goal

Recreate the structure, layout rhythm, colour system, and motion behaviour of a theatrical studio homepage whose whole concept is stage illusion: the hero is a giant wordmark with a video window inside the letters, the process is told as three acts of a trick, and the work section is presented as the evidence left behind. The fictional studio is called Vantrel, run by a fictional designer named Maren Voss. The page must feel like a poster that moves: huge grotesque capitals, an off-white paper background, one hot orange-red accent, full-screen coloured project panels, and long scroll-driven curved headings that take several screens to pass. The finished page is one HTML file with embedded CSS and JavaScript, responsive from a 390px phone to a 1920px desktop, with exactly one h1.

## Rules

- Fictionalize everything: the studio name Vantrel, the person Maren Voss, all five client projects, all copy, and all contact details are invented for this build. Do not use any real brand, person, product, place, or price.
- The only email address is hello@vantrel.example written mid-sentence, for example "write to hello@vantrel.example and expect a reply within two working days" — never place a dot-example address at the end of a sentence.
- Booking and social links point to placeholder addresses on the vantrel.example domain, written mid-sentence in the same way.
- No prices anywhere. The only numbers are counts and durations: years of experience, countries served, projects delivered, and a thirty-minute introductory call.
- Media are labelled placeholder boxes with a caption naming what belongs there, such as "Placeholder: looping hero video, hands typing through yellow smoke". Never use stock photos of people.
- Exactly one h1 on the page. Navigation links are in-page anchors, not sub-pages.
- Preserve the deliberate imperfections described below: a duplicated contact block in the markup that renders once, a section label that repeats the wrong word, and a project panel whose paragraph does not match its title. These are part of the reference character; keep them, with fictional content.
- Motion values in the motion table are measured, not decorative guesses. Use them as written; rows marked not recorded must be implemented with a sensible default and labelled in code comments as unmeasured.
- The source has no reduced-motion handling at all. Document that absence in a comment, but still ship the reduced-motion fallback specified at the end of the motion table, because accessibility wins over fidelity here.

## Replica Specification

## §1 Palette and type

Colours, measured from the stylesheet variables. Paper background #f5f2f3, warm panel grey #dfddd6, main text #1f1f1f, near-black #000000, border #1c1c1c, mid grey #858585, soft grey #bdbdbd, dark grey #2d2d2d. The single hot accent is orange-red #eb381c, with a brighter variant #f84131 used in one gradient. Secondary accents for project panels and collage pieces: dusty blue #8eb4d9, sage #9bc59d, deeper green #7bad8b, lilac #a98dc3, olive taupe #959082, pink #eebfcb, rose #d47595, brass #b0985b, pale violet #bda7f6, sky #82c9ff, clay #c38e82, mint #87dbbd, blush #ffb9da, and deep navy #0c2142 for the darkest panel. The contact section inverts to a #000000 background with #f5f2f3 text and the #eb381c to #f84131 gradient on one word of its heading.

Type: one bold grotesque sans family throughout, self-hosted woff2 in several weights; a free stand-in with the same poster character is Archivo Expanded or Inter Tight at weights 500 to 800. Headings are uppercase, tight letter-spacing of about -0.02em, line-height 0.95 to 1.05. The giant hero wordmark spans the full viewport width at roughly 18vw. The h1 is large spaced capitals at about 64px on desktop and 40px at a 390px viewport, measured in mobile emulation with no horizontal overflow. Body copy is 16 to 18px, line-height 1.5, colour #1f1f1f. Small caps labels are 12 to 13px, letter-spacing 0.08em, uppercase. Buttons are pill or slightly rounded rectangles, the primary filled #eb381c with white text, the secondary filled #000000.

Spacing: sections breathe with 120 to 160px vertical padding on desktop, 64px on mobile. Content max width about 1440px with 40px side gutters on desktop, 20px on mobile. Project panels are full-bleed, each at least 100vh tall.

## §2 Header and full-screen navigation

A fixed header sits over the hero: wordmark "VANTREL" at the left as a plain text link to the top of the page, centre links About, Services, Work, and Process pointing at in-page anchors, and a red-orange "Book a call" pill button at the right linking to the booking placeholder. Clicking an anchor smooth-scrolls to that section; this was verified live for About, Work, and Process. The header hides while the visitor scrolls down through the pinned Work and Process animations and returns on scroll up: the nav container transitions its top offset over 450ms with cubic-bezier(0.22, 1, 0.36, 1), confirmed in rendered capture when the hidden state class was applied during scrolling. A secondary header layer fades opacity over 500ms ease, and the plain nav fades opacity over 200ms.

Behind the header there is a full-screen navigation system. Its overlay fades opacity over 600ms ease. The top bar transitions background-color over 400ms ease and colour over 300 to 400ms ease. Hamburger bars morph with a transform transition of 500ms cubic-bezier(0.7, 0, 0.3, 1). Background tiles reveal by clip-path over 1000ms cubic-bezier(0.9, 0, 0.1, 1). Menu links slide transform over 750ms cubic-bezier(0.7, 0, 0.3, 1), their inner text over 500ms with the same easing, and list items fade opacity over 500ms. Implement the overlay so it can be opened from the hamburger, traps focus while open, and closes on Escape; the exact open trigger layout is a reasonable reconstruction because the overlay was present in markup but not operated live.

Buttons everywhere share one behaviour: the button and its text transition all properties over 300ms, the label is duplicated in a vertical stack so hover rolls the text upward, and two small arrow glyphs in the corner cross-slide with transform over 450ms ease. Rendered capture recorded dozens of these 300ms ease transform and opacity transitions on nav buttons during load and scroll, so the roll must be wired to hover and to the load-in sequence.

## §3 Hero

The hero opens on a white screen. The letters of the giant wordmark VANTREL animate in, each letter a separate inline-block span revealed with a clip-path mask, driven by GSAP; the exact per-letter duration was not captured as a CSS or Web Animations event because the animation runs on requestAnimationFrame, so use the JavaScript literal values found in the page scripts as your guide: durations cluster at 1250ms, 800ms, 350ms, 400ms, 500ms, and 600ms, staggers at 20ms, 25ms, 70ms, 100ms, 150ms, and 200ms, easings dominated by power3.out, power2.inOut, power2.out, and power3.inOut, with occasional back.out(2) and elastic.out(1, 0.75) for playful elements. A sensible hero build: letters rise from clip-path inset(100% 0 0 0) to inset(0) over 1250ms power3.out with a 70ms stagger.

Inside and behind the wordmark sits a video window, then the video expands to full screen: a labelled placeholder for a looping film of a figure in yellow smoke and hands typing on a keyboard. The loop runs roughly forty seconds, exact duration not verified, and its motion is extremely slow: two frame comparisons about two seconds apart each measured zero changed pixels out of 18,432 sampled, even while the timecode advanced and wrapped from forty seconds back to zero. Video controls are visible: Pause, Fullscreen, Unmute, and a timecode readout. The end card of the film reads "THE FULL STORY STARTS WITH A MESSAGE" with the studio domain and email as placeholder text. Over or below the video sits the single h1 in large spaced capitals: "Every great trick has three parts. Your website is the Prestige." Split the h1 into letter spans the same way as the wordmark so it can reveal in sequence. There is no subheading paragraph and no scroll cue beyond the motion itself.

## §4 About

The About section, anchor id about, is a two-column layout on the paper background. The left column holds four stacked small-caps claims: "Certified platform partner.", "Eight plus years.", "Custom everything.", and "Make sites that perform." The right column carries a large statement at about 40px: "Site builder and designer with eight plus years of experience, a small team of designers, animators, and strategists behind me, and a past life as a professional illusionist." A second line follows: "I do not do templates. I build digital experiences that convert visitors into believers." Below left, a rotating collage cycles through placeholder panels: an orange poster panel, a screenshot panel of a fictional client site, and a black panel with a single greeting word. The collage rotation is script-driven; its interval was not measured, so rotate every 4000ms with a 600ms power2.inOut crossfade and mark it unmeasured in a comment. Two buttons close the section: "Book a call" in #eb381c linking to the booking placeholder, and "See the work" in black linking to the work anchor.

## §5 Marquee strip

A full-width marquee strip repeats one line of claims separated by a club suit glyph: "Eight plus years building sites, certified partner, clients in fifteen plus countries, ten years as a pro illusionist, one hundred and twenty plus projects delivered", looping seamlessly. The track animates with a named keyframe timeline over 40000ms linear infinite, measured in CSS and confirmed in rendered capture as a single 40000ms linear animation on the track element. Duplicate the track content twice and translate from 0 to -50 percent for the loop. Preserve the source inconsistency in fictional form: a second, visually hidden or duplicated marquee in the markup states a different project count, fifty plus, so the two counts disagree exactly as they did in the reference.

## §6 Services accordion

The Services section, anchor id services, opens with the label "{ WHAT I DO }" in braces. Five accordion rows, numbered 01 to 05: Site Development, Interface Design, Motion and Animation, Marketing Strategy, and Copywriting. The first row is open by default. Clicking another row expands it, collapses the previously open row, and swaps the image panel on the right; this was operated live, switching from the first row to the second changed the right panel from a code-editor placeholder to a design-tool placeholder. Each row has a two-to-three sentence description in the studio voice, for example the development row begins "Every site I build starts with structure, clean, semantic, and fast", and the motion row explains that movement should feel natural, not gimmicky. Write equivalent fictional copy for all five. Row headers are large, about 40 to 56px, with the number in the accent colour. The accordion height animation is script-driven with no measured CSS timing; use 500ms power3.inOut for height and opacity, mark it unmeasured, and keep only one row open at a time. Keyboard: rows are real buttons with aria-expanded, and the panel region is labelled by its header.

## §7 Work

The Work section, anchor id work, begins with a long scroll-driven curved heading: "EVERY TRICK LEAVES EVIDENCE. HERE IS WHAT REMAINS." The text travels along a curve and rotates as the visitor scrolls, pinned for several viewport heights; on first entry the viewport can look almost empty, just the section label over paper, until the animation progresses. The section label reads "{ PROCESS }" even though this is the work section; keep that wrong label. Implement with GSAP ScrollTrigger pinning the heading container for about 300 percent of viewport height, scrubbing rotation and path offset with ease none, which matches the script literals where ease none appears most often for scroll-scrubbed motion. The exact scrub distance was not measured; label it as reconstructed.

Then five full-screen project panels, each a different background colour, copy on the left, a laptop screenshot placeholder on the right, and a "Visit Website" link with an outward arrow pointing to a placeholder address. Fictional projects: one, a boutique consulting firm on pale gold #e9d8a6; two, a film studio on near-black #111111 whose paragraph mistakenly describes a fictional terrain-scanning product instead of the studio, preserving the reference mismatch; three, a payments infrastructure company on cream #f3ead8 with an orange laptop placeholder; four, a supplement brand on vivid blue #82c9ff led by an over-the-top customer quote; five, a commercial lending firm on olive #959082 with a black screenshot placeholder. Each panel shows its index number, title in huge capitals, two short paragraphs, and the visit link. Panels stack and pin briefly as they pass; use ScrollTrigger scrub with ease none and a slight scale from 0.96 to 1. The hover state of the visit links could not be verified live because an overlay covered the link at that scroll position, so give them the standard 300ms underline roll and note the gap in a comment.

## §8 Process

The Process section, anchor id process, repeats the curved-heading device: "BEHIND THE ILLUSION THERE ARE THREE ACTS." pinned and scrubbed the same way as the work heading. Below it, three tilted white cards, each rotated a few degrees in alternating directions, on the paper background. Step 01, The Pledge: discovery, digging into the business, audience, and goals, no fluff, just clarity; deliverables listed in small caps: discovery call, project brief, sitemap, timeline, content plan. Step 02, The Turn: design, development, and animation come together piece by piece, progress visible in real time; deliverables: wireframes, interface design, development, animations, content system setup, content integration. Step 03, The Prestige: launch day, polished and fast, with support after launch; deliverables: quality testing, performance optimisation, launch, post-launch support, documentation. The word Step and its number are set in #eb381c. Cards straighten to zero rotation on hover over 400ms power2.out, a script-literal duration. Preserve a couple of spacing typos in the card copy, such as a missing space after a comma, to keep the handmade character.

## §9 Contact and footer

The contact section inverts to black. A marquee at its top repeats "{ LET'S TALK }" with a heart glyph, using the same 40000ms linear track animation. The heading reads "READY FOR [portrait placeholder] YOUR PRESTIGE MOMENT?" with the word MOMENT in an orange-red gradient from #eb381c to #f84131 and a small inline portrait placeholder box inside the line. The form has two required fields, Name and Email, and a Submit button; the button transitions background-color and colour over 300ms and its inner content transform over 300ms. In the reference the submit button sat disabled in the document snapshot and a bot-check widget reported verification failure; replicate the visual state only: a disabled-looking submit until both fields are valid, and a labelled placeholder box where a bot check would sit. Never actually submit anything. The contact block and form appear twice in the markup but render as one visual instance; keep the duplicate in the DOM with the second copy hidden from assistive technology, or render once and note the duplication in a comment.

Below the form, two columns: "Follow" with three circular icon links for a builder community profile, a photo-sharing profile, and a professional network profile, all pointing at vantrel.example placeholder addresses, the circles transitioning background-color over 300ms; and "Write" with the email address in capitals, hello@vantrel.example shown as display text and used as a mailto only if the builder wishes, keeping it mid-sentence in any surrounding copy. The email link has an underline that sweeps with transform over 300ms ease. The footer is one line: a copyright line naming Maren Voss and the year 2026, plus "ALL RIGHTS RESERVED". There is no phone number, no street address, and no price anywhere on the page.

## §8A Motion Table

Source labels: CDP rendered means captured from the running page in a headless browser during load and scroll; CSS measured means read from the served stylesheet; JS literal means a duration, stagger, or easing literal found in the page scripts; live means observed by a human observer; not recorded means the movement exists but no timing was captured. Trust order when values conflict: CDP rendered, then CSS measured, then JS literal, then live impression.

| # | Element and trigger | Property, from to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Marquee track, always running | transform translateX 0 to -50 percent, loop | 40000ms, no delay | linear | CDP rendered and CSS measured |
| 2 | Nav container, scroll down through pinned sections | top offset, shown to hidden | 450ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered and CSS measured |
| 3 | Secondary header layer, scroll | opacity 0 to 1 | 500ms | ease | CDP rendered and CSS measured |
| 4 | Nav buttons, load-in and hover | transform and opacity, offset and transparent to resting | 300ms, repeated across dozens of buttons | ease | CDP rendered |
| 5 | Button label stack, hover | visibility and transform roll | 300ms | ease | CDP rendered and CSS measured |
| 6 | Full-screen nav overlay, open | opacity 0 to 1 | 600ms | ease | CSS measured |
| 7 | Nav top bar, theme change | background-color, colour | 400ms and 300 to 400ms | ease | CSS measured |
| 8 | Hamburger bars, toggle | transform morph to close icon | 500ms | cubic-bezier(0.7, 0, 0.3, 1) | CSS measured |
| 9 | Nav background tiles, open | clip-path inset reveal | 1000ms | cubic-bezier(0.9, 0, 0.1, 1) | CSS measured |
| 10 | Nav menu links, open | transform slide in | 750ms links, 500ms inner text | cubic-bezier(0.7, 0, 0.3, 1) | CSS measured |
| 11 | Nav list items, open | opacity 0 to 1 | 500ms | cubic-bezier(0.7, 0, 0.3, 1) | CSS measured |
| 12 | Plain nav fade | opacity | 200ms | not stated | CSS measured |
| 13 | Button corner arrows, hover | transform cross-slide | 450ms | ease | CSS measured |
| 14 | Emoji rain button, hover or press | transform, duration token only | 300ms | not stated | CSS measured |
| 15 | Form submit button, hover | background-color, colour, inner transform | 300ms each | not stated | CSS measured |
| 16 | Footer social circles, hover | background-color | 300ms | not stated | CSS measured |
| 17 | Footer email underline, hover | transform scaleX 0 to 1 | 300ms | ease | CSS measured |
| 18 | Hero wordmark letters, page load | clip-path mask reveal, letter by letter | not recorded; script literals cluster at 1250ms with 70ms stagger | power3.out per script literals | Live and JS literal |
| 19 | H1 letter reveal, page load | clip-path and inline-block letter spans | not recorded | not recorded | Live |
| 20 | Hero video loop | full-screen film, slow smoke and typing | about 40000ms loop, exact value not verified; zero changed pixels in two 2000ms comparisons | not applicable | Live |
| 21 | About collage rotation | crossfade between placeholder panels | not recorded; use 4000ms interval, 600ms fade | power2.inOut per script literals | Live and JS literal |
| 22 | Services accordion, click row | height and opacity expand and collapse, image swap | not recorded; use 500ms | power3.inOut per script literals | Live and JS literal |
| 23 | Work curved heading, scroll | rotation and path travel, pinned | scrubbed over several viewport heights, exact distance not recorded | none, scrubbed | Live and JS literal |
| 24 | Process curved heading, scroll | rotation and path travel, pinned | scrubbed, exact distance not recorded | none, scrubbed | Live and JS literal |
| 25 | Project panels, scroll | stack, pin, slight scale | scrubbed, not recorded | none, scrubbed | Live |
| 26 | Process cards, hover | rotation from tilted to straight | 400ms suggested from script literals | power2.out | JS literal |
| 27 | Modal dialog fade, if opened | opacity fade in | 400ms | ease-out | CSS measured, selector absent from homepage, not observed |
| 28 | Lightbox spinner, if opened | rotation loop | 800ms infinite | linear | CSS measured, not observed |
| 29 | Slider dots and lightbox controls | background-color, colour, all | 100ms and 300ms | not stated | CSS measured, components absent from homepage |
| 30 | Autofill background guard on inputs | background-color held for an extreme duration | 5000 seconds, not motion, exclude from all timing | ease-in-out | CSS measured, flagged non-motion |

Library guidance: the reference uses GSAP 3 with ScrollTrigger, SplitText, Flip, and Inertia plugins, plus Lenis 1.2.3 for smooth scrolling, on a hosted site-builder stack. Free alternatives that reproduce the same behaviour: GSAP core and ScrollTrigger are free; replace SplitText with a small hand-written letter splitter, Flip with FLIP calculations by hand or the Web Animations API, and Lenis with its open-source release or native scroll-behavior smooth plus scroll-snap where pinning is not needed. Scroll behaviour summary: Lenis smooths the whole page, ScrollTrigger pins the two curved headings and the project panels, the header hides on downward scroll through pinned regions, and anchor clicks smooth-scroll. Reduced-motion fallback to ship despite its absence in the source: under prefers-reduced-motion reduce, stop the marquee, show hero letters and the h1 fully revealed, unpin the curved headings and render them as static curved text, disable Lenis smoothing, set all transitions to 0.01ms, and pause the hero video placeholder on its poster frame.

## Responsive

At a 390 by 844 viewport, mobile emulation measured the h1 at 40px with no horizontal overflow and a total page height of about 15952px, so the long pinned sequences survive on mobile. Below 768px: header links collapse behind the hamburger and the full-screen overlay becomes the primary navigation; the giant wordmark still spans the viewport width; About stacks to one column with the collage below the statement; services rows keep full-width headers and the image panel moves under the open row; project panels stack copy above the laptop placeholder and remain at least one viewport tall; process cards stack vertically with reduced tilt; the contact heading wraps with the portrait placeholder inline; form fields go full width. Keep tap targets at least 44px. The marquee keeps its 40000ms loop at every width.

## What does not exist

No sub-pages: About, Services, Work, and Process are anchors only. No prices, no currency, no phone number, no street address. No search, no filter, no modal in normal use, no slider, no cookie banner, no language switcher, no dark-mode toggle. No blog, no testimonials section, no client logo strip. The booking flow lives off-page behind the placeholder link and is not built here. The form never submits in this replica.

## Build

Build one self-contained HTML file. Structure: header with overlay navigation, main with hero, about, marquee, services, work, process, and contact sections in that order, then footer. Use CSS custom properties for the palette tokens named in section 1. Split the wordmark and h1 into letter spans with JavaScript at load. Wire Lenis or its fallback, GSAP ScrollTrigger pins for the two curved headings and the project stack, the accordion with one-open behaviour and image swap, the collage rotator, the header hide-on-scroll, and the button label rolls. All media are labelled placeholder boxes with dashed borders and captions. Keep the duplicated contact markup and the wrong work-section label as specified. Comment every unmeasured timing as unmeasured.

## Verify

Check exactly one h1 with the prestige sentence. Confirm the marquee loops at 40000ms linear, the header hides with a 450ms cubic-bezier(0.22, 1, 0.36, 1) top transition, nav buttons roll at 300ms ease, and the overlay tiles clip at 1000ms cubic-bezier(0.9, 0, 0.1, 1). Click each anchor and confirm smooth scrolling; open the second services row and confirm the first closes and the image swaps. Scroll the full page at desktop and at 390px width and confirm no horizontal overflow, the h1 near 40px on mobile, and both curved headings pin and release cleanly. Search the file for any real brand or person name, any price, and any dot-example address at the end of a sentence; all three searches must return nothing. Toggle reduced motion in the browser and confirm the fallback engages.
