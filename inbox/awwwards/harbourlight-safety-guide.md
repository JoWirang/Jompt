---
title: Harbourlight Safety Guide
sourceUrl: https://coercive-control.ca/
siteType: Education
author: tole
tags: safety-education, dark-editorial, guided-experience, faq, shelter-network
---

# Harbourlight Safety Guide

## Role

You are a front-end developer building Harbourlight Safety Guide, a fictional educational reference site about controlling behaviour in intimate relationships. It is presented as the work of a fictional regional network of shelters and support houses for women and children affected by partner harm. The build contains a homepage and an About view rendered as a clearly separated second view on the same page, because both were documented. In order, the homepage presents a slim top bar, a full-screen menu overlay, a very large dark hero, an introductory section built around four first-person lines, a three-step guide, steps and tools sections, an interactive-experience introduction, an approach section, a frequently asked questions section, a get-help panel, and a footer. The About view repeats the top bar, menu and footer around an approach introduction, the story of how the fictional project began, a note about collaboration and training, a short portrait of the fictional shelter network, its mission, and a closing actions area.

Every name, figure and contact detail here is fictional; the help numbers and emails are invented placeholders, never a real service. All imagery is labelled placeholder boxes, no external asset is loaded, and links beyond the menu overlay are inert.

## Goal

The page should feel quiet, grave and protective rather than sensational. A near-black ground carries pale yellow-cream text, with muted red and soft pink used sparingly for emphasis, grey for secondary lines, and pale blue-green and pale yellow-green panels appearing inside the menu. The headline type is very large, bold and rounded, almost poster-like, while body copy stays plain, calm and highly legible. Small uppercase labels act as signposts. Portrait placeholders and illustration placeholders break up long stretches of text without turning people's experiences into decoration.

The hero names the subject plainly; first-person lines show control as an everyday atmosphere before the page turns practical with three steps: learn, notice the signs, and act. Motion is slow and deliberate — a brief loader, floating hero illustrations, a bouncing scroll arrow, fading-and-rising arrivals, brightening first-person lines and a menu sweeping in over about a second. Nothing flashes or auto-plays with sound, and everything settles readable.

## Rules

- Use only the fictional names, figures and copy written in this prompt. Invent no further organisations, people, places, statistics, services, partners, addresses or contact details.
- The help line, text number, emergency placeholder and email address are fictional. Keep the word "fictional" attached to the panel's small print so the build can never be mistaken for a working support service, and never dial, message or submit anything.
- Keep colour to the measured hex values listed in the palette section. Every other tone is a named colour word or an opacity mix of a measured colour; add no further hex value anywhere, including shadows, gradients, borders and placeholder fills, and use no rgb, rgba, hsl or hsla notation.
- Typography is described by character only. Do not name or load any proprietary or specific font family.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration, delay, easing or visual property is marked not recorded, keep that element settled in its final readable state with no invented timing.
- The menu overlay is the one large interactive surface: it opens over the page with the recorded panel motion, and its navigation and bottom grid arrive on their recorded delays. Its links are inert.
- The FAQ is a static list of four questions with short fictional answers. No expanding or collapsing behaviour is required, because the expand motion was not verified as a rendered interaction; the small recorded hover shifts on its number, button and icon may be reproduced from the table.
- The interactive experience itself is not built. Only its introduction section, heading and inert stories link appear; do not invent a quiz, slider, audio player, circled portrait interaction or numbered statement game.
- No myths section, statistics section, pattern section, newsletter signup, team-card row, share panel or consent prompt of any kind appears anywhere in the build.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: portrait photograph, soft window light".
- The film-grain or noise layer is a still, subtle texture panel only. No video plays, and no audio exists anywhere.
- Respect reduced-motion preferences: under reduced motion the loader, floating illustrations, bouncing arrow, menu sweep and every fade-and-rise are skipped or shortened to an instant settled state, and all content rests fully opaque and readable.
- Keep the quick-exit and get-help controls visible and reachable in the top bar at every width. In this build they are presentational; they must not navigate to any real destination.

# Replica Specification

## §1 Palette and type

Measured colours, and only these hex values. The measurements establish the colour set; the roles below are the build assignment, matched to the tones documented on screen — near-black grounds, pale yellow-cream text, muted red and soft pink accents, grey secondary text, and pale blue-green and pale yellow-green menu panels:

- Near-black #060809: the main page ground and the loader screen.
- Soft near-black: raised panels, the menu's darker areas and the footer ground.
- Deep slate #222a30: hairlines, card edges and quiet dividers on the dark ground.
- Slate grey #667481: secondary text, captions and the resting state of the first-person lines before they brighten.
- Mid grey: small labels and muted footer text where the slate grey would be too dark.
- Pale yellow-cream #f2fdcc: primary headline and body text on the dark ground.
- Warm cream: warm highlights, the scroll cue and small emphases.
- Soft apricot: secondary warm accent for step numbers and hover warmth.
- Muted red-pink #ec7878: the principal accent — rules, markers, the get-help emphasis and small graphic details. Use it sparingly so it keeps its signal value.
- Pale blue #b9dbe6: one family of menu-overlay panels and cool placeholder fills.
- Pale yellow-green #dae8aa: the other family of menu-overlay panels and soft placeholder fills.
- Light leaf: a lighter companion to the yellow-green for menu detailing.
- Soft green: a small fresh accent inside the menu and logo-like mark detailing.
- White: the brightest text moments, the spinner bar and text on accent fills.

Other tones — black, pale pink washes, warm grey fills — are named words or opacity mixes only, never new hex values.

Typography is described by character only; no named font is specified or loaded. Headlines use a very large, bold, rounded display sans-serif with soft, almost inflated letterforms, set tight and allowed to dominate the first screen. Section headings use the same display character at a smaller scale. Body text uses a plain, neutral sans-serif at a comfortable reading size with relaxed line height. Labels, step numbers and top-bar controls use small uppercase sans-serif with modest letter spacing. The first-person lines are set large, like quiet quotations, in the display character or a large plain sans-serif. If a generic stack is needed, use a plain sans-serif stack throughout and let weight, size and case carry the hierarchy. No serif, script or monospace face appears anywhere.

## §2 Top bar

A slim top bar sits at the top of the page over the near-black ground and remains the visitor's safety anchor. From left to right it carries the fictional wordmark "Harbourlight" with a small simple mark, then the controls "Menu", "Get help" and "Quick exit", and a language switcher labelled "Other language" as inert text. The wordmark is plain text with a small geometric mark; no real logo artwork is built. "Quick exit" is visually distinct enough to find under stress — a clear bordered pill in the pale yellow-cream with dark text, or the muted red-pink used with restraint — and it never disappears on narrow screens. "Get help" sits beside it as a quieter bordered control. "Menu" carries a small two-line icon whose lines shift colour and position on hover using the short recorded transitions in the motion table. All three controls and the language switcher are presentational in this build: the menu control may open the overlay described next, but get-help, quick-exit and the language switcher navigate nowhere and open nothing beyond, at most, revealing the static get-help panel already present lower on the page. No search field, account icon, announcement bar or breadcrumb is built. On narrow screens the wordmark may shorten to the mark alone, but Menu, Get help and Quick exit stay reachable in one row or wrap cleanly beneath the wordmark without overlapping.

## §3 Menu overlay

Activating "Menu" opens a full-screen overlay that covers the page. The overlay ground is built from large soft panels in pale blue, pale yellow-green and light leaf over the near-black, with dark text on the pale panels so the menu feels like daylight breaking into the dark page. Inside, the navigation lists five destinations, each with a short fictional description, plus the language switcher:

- "Content Library" — "Browse guides, cards and short readings at your own pace."
- "Steps" — "Three moves: learn, notice the signs, and act."
- "Experience" — "Enter the guided experience" as an inert link.
- "About Us" — "Who built this guide and why."
- "FAQ" — "Frequently asked questions, answered plainly."
- "Other language" — an inert language switcher label.

The links are set large in the display character, stacked with generous spacing, descriptions in smaller plain text beside or beneath each label. A bottom grid inside the overlay carries quiet secondary items — the fictional network name "Harbourlight Shelter Network", the get-help and quick-exit labels repeated, and the language switcher — arranged as a calm footer band within the menu. Every link is inert. The opening motion is the recorded one: the panel sweeps in over 1000 ms with its corners rounding over 1440 ms after a 60 ms delay, the navigation fades and rises over 600 ms after a 700 ms delay, the bottom grid follows over 600 ms after a 500 ms delay, and the language switcher arrives over 600 ms after a 700 ms delay, all on the easings in the motion table. A close state for the menu icon and label cross-fades over 300 ms. Closing returns the visitor to the page beneath; the exact close choreography beyond the icon and label cross-fade is not recorded, so keep it simple and settled rather than inventing a second elaborate sequence.

## §4 Hero

The hero fills the first screen on the near-black ground. A very large bold rounded headline reads "Hidden control: the quieter face of partner harm", set in pale yellow-cream across several lines so it behaves like a poster. With it sits a portrait placeholder box labelled "Placeholder: portrait photograph, calm direct gaze, soft light", and two illustration placeholder shapes that drift with the slow recorded float. Beneath the headline is a short fictional opening statement: "Harm does not always leave a mark you can photograph. Sometimes it is a pattern of watching, deciding and frightening that slowly takes over a person's whole day. This guide helps you name that pattern." One clear button, "Enter the guided experience", sits below the statement as an inert presentational control with a stroked pill shape. A "Scroll down" label with a small downward arrow sits near the bottom of the hero; the arrow bounces gently on the recorded timing. A subtle still grain texture may sit over the hero ground at low opacity, arriving on the recorded noise fade; it never moves as video and never reduces legibility. The hero entrance is layered: the illustration group fades and rises first, the headline text follows, the button follows that, and the scroll cue arrives with them, each on the 750 ms and 600 ms timings in the motion table. No price, badge, rating, partner logo, search field or secondary call to action is built into the hero.

## §5 What is hidden control?

The first section below the hero is headed "What is hidden control?" A short fictional paragraph explains that the lines which follow describe everyday life for someone living under a partner's control — a life gradually stripped of money, choices, privacy and freedom. Four large first-person lines then appear one after another, each paraphrased and fictional:

- "I feel caged, and watched even when nobody is in the room."
- "I have stopped trusting my own decisions."
- "I agree to things because I am afraid of what happens if I refuse."
- "I live with a dread that never quite switches off."

Each line rests in slate grey and brightens toward pale yellow-cream as it reaches the centre of the screen while scrolling. That brightening is scroll-linked; its duration is not recorded, so implement it as a smooth scroll-linked colour change with no invented fixed timing, and under reduced motion or without scripting show the lines in their bright final state. Portrait placeholder boxes may sit between the lines, fading in as they arrive on the recorded image fade. No quotation marks from any real person, no names, no ages and no photographs of real people are shown; the lines are presented as fictional composite statements, and a small caption says so: "Composite lines, written for this fictional guide."

## §6 Where to begin?

The next section is headed "Where to begin?" and introduces the guide's three steps as a calm numbered sequence. Each step has a number in soft apricot, a short title in the display character, and one fictional sentence:

- "1 — Learn": "Understand how control works as a pattern, not a single bad day."
- "2 — Notice the signs": "Spot the watching, isolating and rule-setting that hide in ordinary routines."
- "3 — Act": "Choose a next move, whether the concern is yours or someone else's."

The three steps may sit in a row on wide screens and stack on narrow ones. They arrive with the recorded section fade-and-scale reveal. No progress bar, checklist, score or personalised recommendation is built; this section is a map, not a test.

## §7 Our steps and our tools

Two companion sections follow. "Our steps" expands the three moves into a slightly fuller overview: learning what control looks like, noticing it in a relationship you know, and acting with support rather than alone. "Our tools" introduces a small library of fictional resources — short readings, printable cards and conversation guides — described in words only, with an inert link labelled "Browse the content library" and a second inert link labelled "Read shared stories". Tool entries, if shown as cards, carry a title and one line only, for example "A first conversation", "Keeping notes safely" and "Helping a friend who will not leave"; do not invent download counts, file sizes, authors or publication dates. Card-like blocks arrive with the recorded fade-and-scale reveal, and any circular portrait placeholder in this part of the page uses the recorded circular clip reveal. Nothing downloads, nothing opens a reader, and no story text beyond the composite lines already given is invented.

## §8 It might not look the way you expect

The next section is headed "It might not look the way you expect". Its fictional introduction makes one point: appearances mislead, a controlling relationship can look affectionate, successful or calm from outside, so recognising harm means looking past the obvious signs to the pattern underneath. An inert link labelled "Read shared stories" closes the section. The guided experience itself is not built here: no quiz, no slider, no audio, no circled portrait with numbered statements, and no result screen. The section exists as a doorway and a warning against easy assumptions, set large and quiet on the dark ground, arriving with the recorded section reveal.

## §9 Our approach

The approach section is headed "Our approach". A fictional paragraph explains that the Harbourlight Shelter Network brings together decades of shelter practice into one reference place, so that neighbours, family members, employers and professionals can recognise controlling behaviour sooner, and so that women and children living with it can find language for what is happening and routes toward safety. No staff names, partner logos, awards or press mentions are shown. The section may pair the paragraph with a wide portrait placeholder labelled "Placeholder: shelter common room, morning light, no people", arriving with the recorded image fade.

## §10 Frequently asked questions

The FAQ section is headed "Frequently asked questions" and lists four fictional questions with short fictional answers, each row numbered, separated by slate hairlines, with a small circular button-like marker at the side:

- "Is hidden control different from partner harm?" — "It is one of its forms: a pattern of behaviour that narrows a person's freedom, whether or not physical violence is present."
- "Can a situation be dangerous without physical violence?" — "Yes. Fear, isolation and constant monitoring can escalate, and the absence of hitting does not make a pattern safe."
- "Do women control partners as often as men do?" — "Controlling patterns can occur in any relationship, but shelter services see their most severe and fear-driven forms overwhelmingly directed at women; this fictional guide keeps that focus."
- "Why have I never seen violence in a couple I know?" — "Control is designed to be deniable in public. What outsiders see is often the calm performance, not the rules enforced at home."

An inert link labelled "See more questions" closes the section. The rows are a static list: they do not expand or collapse in this build, because that motion was not verified. On hover, the row number, side button and its icon shift a short distance on the recorded 300 ms transitions; that is the only FAQ motion built. No answer is presented as legal, medical or professional advice, and a small fictional disclaimer line says the guide is educational only.

## §11 Get-help panel

A distinct panel, reachable in the page flow and echoed by the top-bar control, is headed "Get help". It states that support is free and confidential in this fictional example, and lists invented placeholder contacts only:

- "In immediate danger (fictional placeholder): 555-0100"
- "Harbourlight help line, day and night (fictional): 1-800-555-0142"
- "Text (fictional): 555-0143"
- "Email: help@harbourlight.example"

The panel uses the muted red-pink as a clear but restrained frame or heading accent on the soft near-black ground, with the numbers set large and plain. Small print reads: "Fictional demonstration contacts. This page cannot connect you to a real service." Nothing in the panel dials, messages, copies or submits. No chat widget, callback form, location finder or shelter address is built, because none was documented and a real address must never be invented for a shelter.

## §12 About view

The About view is a second full view on the same page, separated from the homepage by a clear break and repeating the top bar, menu overlay behaviour and footer. It opens with the heading "About us" and the approach heading "Our approach", followed by a fictional introduction: a reference guide about controlling behaviour, built to help women and children facing it stay safer, and to help the people around them respond earlier and better.

A section about how the guide began follows, with a fictional history: a justice-practice training project launched in 2020 with fictional grant support produced resources for people working across the justice system, from first responders to corrections staff; within three years the network had trained more than 5,400 fictional professionals to recognise controlling patterns; the guide gathers that accumulated practice into one place for professionals, for people living through control, and for those supporting someone who is. Every figure in this paragraph is invented for the build and should read as part of the fictional copy, not as a claim about any real programme.

A short "What comes next" note invites collaboration and training requests through the fictional email training@harbourlight.example, presented as inert text. A network paragraph describes the fictional Harbourlight Shelter Network as bringing together 42 member houses across an unnamed northern region and defending women's physical and mental wellbeing since 1981. A mission section follows: through teaching, awareness and advocacy, the network pushes for legal and policy change that protects women and children better, and runs prevention work so the wider community can spot control, name it and respond. The view closes with an actions area: an inert link labelled "Learn more about the network" and the same inert button, "Enter the guided experience". No team portrait cards, staff names, project credits, funder logos or office address appear in the About view.

## §13 Footer

The footer sits on the soft near-black ground and closes both views. It carries the fictional wordmark "Harbourlight", a navigation list as inert text — the guide home, tools, content library, steps, more information, about, FAQ, experience, and "It might not look the way you expect" — and social labels as inert text: "Facebook", "X", "LinkedIn" and "Instagram", with no icons linking anywhere real. The language switcher label "Other language" appears again as inert text. An attribution line reads "An initiative of the Harbourlight Shelter Network", followed by inert footer links "Terms and conditions" and "Cookie preferences", a fictional studio credit "Site by Northlight Studio", and the line "© 2026 Harbourlight Shelter Network". Footer blocks arrive with the recorded fade-and-scale reveal. No share panel, newsletter field, address, phone number beyond the fictional get-help panel, or real external link appears in the footer.

## §8A Motion Table

Rendered capture is the primary source for every timing below; measured stylesheet values are secondary, and anything neither source recorded is marked not recorded and must not be invented. Two viewports were captured, desktop at 1440 by 900 and mobile at 390 by 844, each scrolled through the full page with hover passes at each scroll step and the menu opened. The desktop capture recorded 904 animation-started events and the mobile capture recorded 88; the large difference is mostly repeated short hover transitions on buttons, menu icon lines and the logo mark on desktop, while the structural timings — loader, hero entrance, section reveals, menu sweep — were consistent across both viewports unless a row says otherwise. The dominant easing for entrances and reveals is cubic-bezier(0.38, 0.005, 0.215, 1); the menu's inner arrivals use cubic-bezier(0.165, 0.84, 0.44, 1); the menu panel itself uses cubic-bezier(0.7, 0, 0, 1).

| Trigger | Element | Effect | Duration (ms) | Delay (ms) | Easing | Keyframes |
|---|---|---|---|---|---|---|
| Load | Loader spinner bar | Rotates continuously while the near-black loader screen shows | 700 | 0 | linear | rotate 0deg → 360deg, infinite |
| Load | Loader screen | Fades out, then leaves the layout | 600 | 0 | cubic-bezier(0.215, 0.61, 0.355, 1) | opacity 1 → 0; visibility flips after 600 ms |
| Load | Spinner container | Shrinks and fades as the loader leaves | 300 | 0 | cubic-bezier(0.38, 0.005, 0.215, 1) | scale about 1 → 0.5; opacity 1 → 0 |
| Load | Hero illustration group | Fades in while rising and settling from slightly small | 750 | 100 | ease | opacity 0 → 1; translateY 100px → 0; scale 0.9 → 1 |
| Load | Hero headline text | Fades in while rising into place | 750 | 300 | cubic-bezier(0.38, 0.005, 0.215, 1) | opacity 0 → 1; translateY 80px → 0 |
| Load | Hero button | Fades in while rising into place, just after the headline | 750 | 350 | cubic-bezier(0.38, 0.005, 0.215, 1) | opacity 0 → 1; translateY 80px → 0 |
| Load | Hero circular inner shape | Scales open behind the hero composition | 750 | 200 | cubic-bezier(0.38, 0.005, 0.215, 1) | scale 0 → 1 |
| Load | Scroll cue | Fades in while rising a short distance | 600 | 300 | cubic-bezier(0.38, 0.005, 0.215, 1) | opacity 0 → 1; translateY 20px → 0 |
| Load | Scroll arrow | Bounces gently up and down, alternating | 1000 | 1000 | linear at effect level, ease-out per keyframe | translateY 0 → -5px → 0, alternate, infinite |
| Load | First hero illustration | Slow ambient float upward and back | 6000 | 0 | linear at effect level, ease-in-out character | translateY 0 → -25px → 0, infinite |
| Load | Second hero illustration | Slow ambient float upward and back, offset from the first | 6000 | 400 | linear at effect level, ease-in-out character | translateY 0 → -35px → 0, infinite |
| Load | Grain texture layer | Fades in over the page ground and then rests still | 600 | 600 | cubic-bezier(0.38, 0.005, 0.215, 1) | opacity 0 → about 0.7–0.9 of its resting strength |
| Load | Sticky call-to-action box | Rises into its resting place | 750 | 0 | cubic-bezier(0.38, 0.005, 0.215, 1) | translateY about 150–164px → 0 |
| Load / scroll | Call-to-action tile title and circular tile button | Fade and rise together | 750 | 0 | cubic-bezier(0.38, 0.005, 0.215, 1) | opacity 0 → 1; translateY about 26–30px → 0 |
| Scroll into view | Section heads, content grids, footer inner blocks | Fade and scale reveal as each block arrives; recorded repeatedly across the page in both viewports | 600 | 150 | cubic-bezier(0.38, 0.005, 0.215, 1) | opacity 0 → 1 with a slight scale settle toward 1 |
| Scroll into view | Portrait and content images | Fade in as each image loads into view; three recorded per viewport | 300 | 0 | linear | opacity 0 → 1 |
| Scroll into view | Circular portrait placeholder | Circular clip opens while fading in | 750 | 0 | cubic-bezier(0.38, 0.005, 0.215, 1) | clip-path circle grows; opacity 0 → 1 |
| Scroll into view | Inner circular image | Settles from slightly enlarged and rotated to rest | 1000 | 0 | cubic-bezier(0.38, 0.005, 0.215, 1) | scale about 1.2 → 1; slight rotation → 0 |
| Scroll | First-person lines | Brighten from slate grey to pale yellow-cream as each line reaches the centre of the screen | not recorded | not recorded | not recorded | colour change only; scroll-linked, no fixed duration recorded |
| Click | Menu overlay panel | Sweeps in to cover the screen; recorded in full on mobile, with inner arrivals recorded in both viewports | 1000 | 0 | cubic-bezier(0.7, 0, 0, 1) | transform into place; corner radius settles over 1440 ms after a 60 ms delay |
| Click | Menu navigation | Fades and rises inside the overlay | 600 | 700 | cubic-bezier(0.165, 0.84, 0.44, 1) | opacity 0 → 1; translateY 80px → 0 |
| Click | Menu bottom grid | Fades and rises inside the overlay, before the navigation completes | 600 | 500 | cubic-bezier(0.165, 0.84, 0.44, 1) | opacity 0 → 1; translateY 80px → 0 |
| Click | Menu language switcher | Fades, rises and becomes visible inside the overlay | 600 | 700 | cubic-bezier(0.165, 0.84, 0.44, 1) | opacity 0 → 1; translate from about -40px, -13px → 0 |
| Click | Menu open/close labels and icons | Open and close states cross-fade and swap with a small rotation and scale | 300 | 0 | cubic-bezier(0.38, 0.005, 0.215, 1) | opacity 1 ↔ 0; icon scale about 0.5–0.96 with slight rotation |
| Hover | Buttons generally | Label fades and shifts, background scales open; the bulk of the desktop event count | 300 label / 600 background | 0 label / 200 background | cubic-bezier(0.38, 0.005, 0.215, 1) | label opacity and translate; background scale 0 → 1 |
| Hover | Menu icon lines | Lines shift position and change colour | 300 | 0 or 200 by line | cubic-bezier(0.38, 0.005, 0.215, 1) | transform and background-color |
| Hover | Wordmark mark | Hover label slides and clips in beside the mark; mark fill changes | 300 | 0 | cubic-bezier(0.38, 0.005, 0.215, 1) | translateX -10px → 0; clip-path opens; fill change |
| Hover | FAQ row number, side button and icon | Each shifts a short distance sideways; icon rotates | 300 | 0 | cubic-bezier(0.38, 0.005, 0.215, 1) | translateX about 20px; icon rotate toward 90deg |
| Click | FAQ rows | Expand and collapse behaviour was not verified as a rendered interaction; rows rest as a static list | not recorded | not recorded | not recorded | not recorded |
| Scroll | About view header | A fade on scroll was noted in observation only, with no measured mechanism | not recorded | not recorded | not recorded | not recorded |

Stylesheet values for absent elements (card-list reveal, experience slider, title lines, sound-quote icon) are unassigned and must not become general timings. The only looping motions are the loader spinner while it shows, the two hero illustration floats and the scroll arrow bounce. Under reduced-motion preferences, all of the above is skipped or made instant and every element rests in its final state, including the first-person lines in their bright state and the menu fully open or closed without a sweep.

## Responsive

Capture ran at 1440 by 900 and 390 by 844, scrolling the full page and opening the menu in each. The mobile page was somewhat shorter; loader, hero, floats, arrow, section reveals and menu inner arrivals kept the same timings, and the full menu panel sweep was recorded on mobile. Exact breakpoints were not separately verified, so build responsively as the sections imply: headline wraps and scales down while staying dominant, placeholders stack without overlapping the button, steps and tool cards become one column, FAQ answers wrap beneath questions if needed, footer navigation wraps, and the menu becomes one column with its bottom grid below. Menu, Get help and Quick exit must remain visible and tappable at phone width even if the wordmark shortens to its mark. No horizontal overflow; motion timings apply unchanged.

## What does not exist

- No real organisation, shelter, helpline, person, place, funder, studio or publication is named anywhere; every name and figure is fictional, and the only contact patterns are the invented 555 numbers and .example email addresses written in this prompt.
- No working help service exists in the build: nothing dials, messages, chats, copies a number, finds a location or submits a form, and the get-help panel carries its fictional small print at all times.
- No guided experience, quiz, slider, audio player, circled-portrait interaction or numbered-statement game exists; only its introduction section and inert links appear.
- No myths section, statistics section, pattern-of-control section, newsletter signup, team portrait cards, project credits or share panel exists.
- No banner, popup, chat widget, award badge or consent prompt of any kind appears anywhere on the page.
- No real photography, illustration, video, logo artwork or external asset is loaded; every image is a labelled placeholder box and the grain layer is a still texture only.
- No FAQ expanding or collapsing behaviour exists; the four questions and fictional answers rest as a static list with hover shifts only.
- No search, account, cart, checkout, donation flow, booking or language version exists behind any label; navigation beyond the menu overlay is inert.
- No shelter address, office address, map or directions exist anywhere, and none may be invented.
- No looping motion exists beyond the loader spinner while it shows, the two hero illustration floats and the scroll arrow bounce.
- No copy, statistic or claim exists beyond what is written in this prompt.

## Build

Build a single self-contained page with no external assets, no web fonts, no audio and no network requests. Use only the seven measured hex values from the palette section, plus named colour words and opacity mixes of those values for every other tone; use no rgb, rgba, hsl or hsla notation and no hex value beyond the measured set. Use a generic sans-serif stack, letting very large bold rounded-feeling display headings, plain body text and small uppercase labels carry the hierarchy. Lay the homepage out in the exact order specified — top bar, menu overlay, hero, what-is section, where-to-begin steps, steps and tools, experience introduction, approach, FAQ, get-help panel, footer — followed by the About view with its repeated top bar and footer. Every photograph and illustration is a labelled placeholder box. Implement the motion table faithfully: the 700 ms loader spinner and 600 ms loader fade, the layered 750 ms hero entrance with its 100, 200, 300 and 350 ms delays, the 6000 ms illustration floats offset by 400 ms, the 1000 ms scroll-arrow bounce after a 1000 ms delay, the 600 ms section fade-and-scale reveals after a 150 ms delay, the 300 ms image fades, the 750 ms circular clip reveal with its 1000 ms inner settle, the scroll-linked brightening of the first-person lines with no invented duration, and the menu sweep at 1000 ms with corner radius over 1440 ms and inner arrivals at 600 ms after 500 and 700 ms delays. Hover shifts on buttons, menu icon lines, the wordmark and FAQ rows use the recorded 300 ms transitions, with button backgrounds at 600 ms after a 200 ms delay. Keep Menu, Get help and Quick exit reachable at every width, keep the get-help panel's fictional small print attached, and honour reduced-motion preferences by presenting everything settled, fully opaque and readable with no entrance, float, bounce or sweep motion. Keep all copy exactly as written in this prompt.

## Verify

Check the finished page before calling it done. Homepage order matches the specification, followed by the About view with repeated top bar and footer. Menu, Get help and Quick exit stay reachable at phone width; the menu overlay opens on the recorded sweep with pale panels, five described destinations and a bottom grid. The hero, composite first-person lines with fictional caption, three steps, tools, experience introduction, approach and static FAQ carry only the fictional copy given, with no quiz, slider, audio or expanding rows. The get-help panel shows only invented 555 numbers and the .example email with fictional small print, and nothing dials or submits. Only the seven measured hex values appear, with no rgb, rgba, hsl or hsla notation. Motion matches the table, nothing loops beyond spinner, floats and arrow, and no banner, popup or consent prompt appears. At about 390 pixels the page stacks without horizontal overflow; under reduced motion everything rests settled and readable.
