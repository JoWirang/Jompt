---
title: Proofbeam
sourceUrl: https://intellectual-technology-162026.framer.app/
siteType: Tech & SaaS
author: tole
tags: ai assistant, saas, dark, citations, team tools
---

# Proofbeam

## Role

You are a front-end developer building the website of Proofbeam, a fictional team assistant that answers workplace questions and cites its sources. The build is one self-contained page with two views toggled in place, without a reload: a long home view and a shorter about view. The home view runs, in order, a floating rounded navigation bar; a hero lit by three coloured light beams converging at the top centre, with a two-line headline, a one-line sub-headline, and two buttons; a large assistant chat window showing one question and an answer that streams in word by word; a row of three feature tabs; eight feature sections alternating text and placeholder panels; a testimonial band of placeholder faces in two rows; a pricing section with a heading and two buttons; and a footer. The about view repeats the navigation bar, opens with its own headline, a row of four statistics, four working habits, a story section, a people section of placeholder portraits, an open-roles section, and the same footer. Every photograph, face, portrait, logo, and product screenshot is a labelled placeholder panel in a flat tone; no real photography, logo file, video, or audio is loaded anywhere.

## Goal

The site should feel like a quiet night-blue room lit by three beams of coloured light: a near-black navy ground, a slightly lifted navy for panels and cards, off-white text, muted grey-blue secondary text, and cyan, violet, and amber light converging above the hero headline. Type is one clean, modern grotesque sans-serif character for headings and body, with small monospace-style uppercase labels for eyebrows and captions. Motion is soft and unhurried exactly as recorded: headlines and section text arrive word by word, blurred and transparent, sharpening and settling over 900 ms with a strong ease-out curve and 50 ms stagger steps; hero blocks fade and rise over 800 ms; the assistant answer streams in as small spans over 200 ms each on a linear curve, stepped 300 ms apart; and on narrow screens the menu panel and its button settle over 350 ms and 150 ms. Nothing loops, bounces, or parallaxes, and anything whose timing was not recorded stays settled or changes instantly.

## Rules

- Use only the fictional company, people, statistics, questions, and copy in this prompt. Invent no further customers, testimonials, prices, plans, team members, roles, or contact details.
- Use only the six measured hex colours listed in §1, plus the amber beam described in words and mixed from those colours at partial opacity where a tone between them is needed. Add no other hex colour anywhere, including shadows, gradients, borders, and placeholder fills.
- Motion must follow the motion table exactly. Where a duration is not recorded, keep the element settled in its final state or change it instantly, and never invent a timing, a loop, or a slide to make a section feel livelier.
- The navigation links other than About, the log-in control, and every call-to-action button are inert, because where they lead was never verified. Build no separate product, integrations, pricing, community, blog, or log-in page; the only second view is the about view specified below.
- The assistant window is a staged demonstration, not a working chat. There is no text input that accepts a real question, nothing is sent anywhere, and no answer is generated; the one scripted question and its streamed answer are the whole of it.
- Every photograph, face, portrait, logo, and screenshot area is a labelled placeholder panel. Load no real image, logo file, icon font, video, or media file.
- The only contact address allowed is the placeholder address given in the footer section, on an `.example` domain. No telephone number appears anywhere.
- No cookie, consent, privacy, or age prompt of any kind appears, at any width, and no horizontal scrollbar is produced. No purchase badge, template banner, or editor chrome of any kind appears either; this is the product site only.

# Replica Specification

## §1 Palette and type

The palette is six measured colours, plus one beam tone described in words:

- `#070b1a` — near-black navy, the page ground on both views, deepest behind the hero beams and the footer.
- `#0e1430` — lifted navy, the floating navigation bar, the assistant window, feature panels, cards, and placeholder panels sitting on the ground.
- `#eef1fa` — off-white, the main text, the headline, and the filled pill buttons, whose labels sit on it in the near-black navy.
- `#9aa3bf` — muted grey-blue, secondary text, captions, tab labels at rest, hairline borders mixed at partial opacity, and the quietest placeholder tones.
- `#5ce1e6` — cyan, one of the three hero light beams and the small accent marks that echo it, such as the active tab underline and citation markers in the assistant window.
- `#8b7cff` — violet, the second hero light beam and the accent tone inside placeholder panels.
- Amber, described in words only with no hex of its own — the third, warmest hero light beam, mixed toward the off-white at partial opacity where it needs to soften into the ground.

The three beams are soft vertical shafts of coloured light, widest and brightest where they converge at the top centre of the hero and dissolving downward into the navy before they reach the headline. They are built from layered gradients of the cyan, the violet, and the amber over the navy ground; no other gradient appears anywhere on the page. Placeholder panels are flat fills of the lifted navy or the muted grey-blue at low opacity, each carrying a centred caption naming what it stands for, in small muted type.

Type has two characters. Headings and body use one clean, modern grotesque sans-serif: large, medium-weight, and tightly set for the hero and section headlines, which break into short stacked lines; comfortable and plain for body copy, buttons, and navigation. Small labels — section eyebrows, tab captions, statistic captions, and placeholder captions — use a monospace-style character in small uppercase with wide letter-spacing. No proprietary font name is specified; choose freely available faces with those two characters and use regular and medium weights only, with no serif, script, or display face anywhere.

## Navigation bar

A floating rounded navigation bar sits near the top of both views, inset from the page edges, on the lifted navy with a hairline border of muted grey-blue at low opacity and fully rounded ends. At the left is the wordmark "Proofbeam" in medium off-white sans-serif. Across the middle stand five plain text links in order: "Product", "Integrations", "Pricing", "Community", and "Blog". Toward the right stand "About", then "Log in", then a filled off-white pill button reading "Try Proofbeam" with its label in near-black navy. Only "About" does anything: it toggles to the about view in place, and the wordmark returns to the home view; every other link and the pill button are inert and lead nowhere, because their destinations were never verified. On load the bar settles in with the hero sequence described in the motion table; after that it stays put, and hovering or focusing its links produces no recorded change, so none is built. On narrow screens the middle links collapse behind a plain menu button at the right of the bar, as described under Responsive.

## Hero

The hero opens on the near-black navy ground under the three converging beams: cyan, violet, and amber shafts meeting at a bright point at the top centre and fanning softly downward, dissolving before they touch the text. Centred beneath them stands the headline in very large off-white type on two lines: "Ask once." and "Trace the whole answer." Beneath it, in smaller muted grey-blue type, the sub-headline: "The workplace assistant that shows its receipts." Beneath that stand two buttons side by side: a filled off-white pill reading "Try Proofbeam free" and a quiet outlined pill reading "See how it works", both inert. The headline arrives word by word on load, each word blurred and transparent, sharpening and rising a short distance into place over 900 ms with the strong ease-out curve, successive words delayed in 50 ms steps; the sub-headline and buttons fade and rise as whole blocks over 800 ms in the same curve. Once settled, nothing in the hero moves again: the beams do not drift, pulse, or follow the pointer, and the buttons show no hover change, because none was recorded.

## Assistant window

Directly beneath the hero, overlapping its lower glow, sits the large assistant chat window: a wide rounded panel on the lifted navy with a hairline muted border and a soft shadow in the near-black navy. At its top runs a quiet header row with a small cyan dot and the label "PROOFBEAM ASSISTANT" in small monospace uppercase. Inside, one question stands in medium off-white type: "What did we promise Marlow & Co. in the spring renewal?" Beneath it the answer streams in word by word, each word a small span fading from transparent to fully opaque over 200 ms on a linear curve, successive words stepped 300 ms apart, so the answer reads as it is being composed rather than appearing whole. The scripted answer is: "You promised a two-year rate lock, quarterly check-ins, and a named support lead — each point is cited below." Under the answer stand three small citation chips in monospace type, outlined in muted grey-blue with a cyan marker each: "Renewal notes, March", "Signed summary, page 2", and "Support roster". The chips are inert. There is no input field, send button, or typing indicator beyond the streaming words themselves, and the sequence plays once when the window first enters view; it does not loop, restart on scroll, or respond to clicks. The window itself enters by fading in while scaling from very slightly small and rising a short distance, over the 800 ms hero-block timing.

## Feature tabs

Beneath the assistant window runs a row of three tabs in plain sans-serif: "Deep dive", "Meeting notes", and "Cited answers". The first tab is active on load, marked by off-white text and a short cyan underline; the other two rest in muted grey-blue. Activating a tab switches the active marking and the feature panel beneath it instantly, with no transition built, because no duration for the switch was recorded. Each tab shows one panel: a heading in large off-white type beside a wide placeholder panel on the lifted navy, captioned in order "Placeholder: research trail with cited sources", "Placeholder: meeting notes with owners and dates", and "Placeholder: answer with citation chips". The three panel headings are, in order: "Research that keeps its receipts.", "Notes that name who owns what.", and "Answers you can check in one click." No body copy stands under these headings, and no further tabs, panels, or controls belong to this section.

## Feature sections

Eight feature sections follow in a single column, alternating text and placeholder panel from side to side on a wide screen, each separated by generous navy space and a hairline rule of muted grey-blue at low opacity. Each section carries a small monospace uppercase eyebrow, a large off-white heading, and one wide placeholder panel on the lifted navy; no body copy stands under the headings, because none is specified here and none may be invented. In order, the sections are:

1. Eyebrow "RESEARCH", heading "Deep research, without the tab chaos.", panel captioned "Placeholder: sources gathered into one trail".
2. Eyebrow "CITATIONS", heading "Answers that show their work.", panel captioned "Placeholder: claim linked to its source".
3. Eyebrow "DRAFTS", heading "Drafts that wait for your yes.", panel captioned "Placeholder: draft held for approval".
4. Eyebrow "MEMORY", heading "One shared memory, every desk.", panel captioned "Placeholder: shared workspace memory".
5. Eyebrow "MEETINGS", heading "In the room, not in the way.", panel captioned "Placeholder: quiet meeting capture".
6. Eyebrow "TOOLS", heading "It reads your tools before you ask.", panel captioned "Placeholder: connected tools overview".
7. Eyebrow "INTEGRATIONS", heading "Fits the tools you already use.", panel captioned "Placeholder: integration logos row".
8. Eyebrow "PRICING", heading "One price, every seat.", panel captioned "Placeholder: simple per-seat pricing".

As each section enters the viewport, its heading arrives word by word exactly as the hero headline does — blurred and transparent, sharpening and settling over 900 ms with the strong ease-out curve and 50 ms stagger steps — while its eyebrow and panel fade and rise a short distance over 800 ms in the same curve. Sections already passed do not replay, and nothing in them responds to hover.

## Testimonials

The testimonial band stands on the near-black navy under the small monospace eyebrow "TEAMS THAT ASK" and the heading "Trusted at the desks that check." Beneath it, placeholder faces stand in two rows: twelve circular panels in muted grey-blue and violet at low opacity, six to a row on a wide screen, each captioned only "Portrait placeholder" in tiny muted type beneath or inside the circle. No names, quotes, job titles, or company names accompany the faces, and none may be invented; the rows do not scroll, loop, rotate, or respond to hover. The heading arrives word by word over 900 ms as it enters view, and the faces fade in as a group over 800 ms; no per-face stagger is built, because the exact mapping of the smaller recorded span timings to these faces was not established.

## Pricing

The pricing section repeats the eighth feature heading as its own statement: the eyebrow "PRICING" above the large heading "One price, every seat." Beneath it stand two buttons, a filled off-white pill reading "Start free" and an outlined pill reading "Try Proofbeam free", both inert. No plan cards, prices, per-seat figures, feature lists, billing toggles, or comparison tables appear, because no card prices, plan names, or card body copy are specified here and none may be invented. The heading arrives word by word over 900 ms as the section enters view; the buttons fade and rise over 800 ms and show no hover change.

## About view

Activating "About" in the navigation bar replaces the home view with the about view in place, instantly and with no transition, because no duration for the change was recorded; activating the wordmark returns to the home view the same way. The about view keeps the same floating navigation bar and the same navy ground, without the hero beams. It opens with the eyebrow "ABOUT PROOFBEAM" and the headline in very large off-white type: "Built by people who check the footnotes." The headline arrives word by word over 900 ms with the strong ease-out curve and 50 ms stagger steps, exactly as the home headlines do. Beneath it stands a row of four statistics, each a large off-white number above a small muted caption, in order: "28" over "people on the team", "4" over "cities, one shared desk", "2023" over "first prototype", and "1,100" over "teams ask Proofbeam daily". The numbers are final static values at all times and are never counted up.

Next comes the heading "Four habits we will not trade away." above four plain rows separated by hairline rules, each row one habit in medium off-white type with a small cyan index marker: "Show the source", "Ask before acting", "Read only what you may", and "Stay quiet by default". No body copy stands under the habits. Then the story section: the eyebrow "OUR STORY" and the heading "From a side project to a daily habit." beside a wide placeholder panel captioned "Placeholder: early prototype on a kitchen table"; no story paragraphs accompany it. Then the people section: the eyebrow "PEOPLE" and the heading "The people behind the answers." above a grid of eight circular placeholder portraits in muted grey-blue and violet at low opacity, each captioned only "Portrait placeholder"; no names or roles accompany them, and none may be invented. Finally the open-roles section: the eyebrow "OPEN ROLES" and the heading "Four seats at the table." above four plain inert rows reading only "Role placeholder one", "Role placeholder two", "Role placeholder three", and "Role placeholder four", with no titles, locations, or application controls. Headings throughout the about view arrive word by word over 900 ms as they enter view, and panels and rows fade and rise over 800 ms; the view contains no assistant window, tabs, feature sections, testimonial rows, or pricing block.

## Footer

The footer sits on the near-black navy beneath a hairline rule of muted grey-blue at low opacity, on both views. At the left stands the wordmark "Proofbeam" in medium off-white type. Beneath it, in small muted type, the legal line: "© 2026 Proofbeam Labs. Fictional company, 00 Example Street." Beside or beneath it stands the only contact address, "hello@proofbeam.example", as plain inert text. Nothing else belongs in the footer: no link columns, social labels, newsletter field, purchase badge, platform credit, or giant wordmark. The footer is present in its final state as it is reached, with no entrance motion and no hover change on its text.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Headline word reveal | Load, then scroll into view | Hero, feature, testimonial, pricing, and about headlines, word by word | Each word starts blurred and transparent, slightly lowered, then sharpens, fades to fully opaque, and settles to rest; successive words are staggered in 50 ms steps | 900 ms | 0–550 ms in 50 ms steps | cubic-bezier(0.16, 1, 0.3, 1) | opacity, filter blur, transform |
| Hero and section blocks | Load / scroll into view | Sub-headline, buttons, eyebrows, feature panels, testimonial faces, statistic blocks | Fade from transparent to fully opaque while rising a short distance, roughly 8–14 px, to rest | 800 ms | 0–800 ms | cubic-bezier(0.16, 1, 0.3, 1) | opacity, transform |
| Navigation bar settle | Load | Floating navigation bar | Fades in and settles a short distance downward into place as part of the hero sequence | 600 ms | 600 ms | cubic-bezier(0.16, 1, 0.3, 1) | opacity, transform |
| Assistant window entrance | Scroll into view | Assistant chat window | Fades in while scaling from very slightly small and rising a short distance to rest | 800 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | opacity, transform |
| Answer streaming | Window first in view | Answer words in the assistant window, one span per word | Each word fades from transparent to fully opaque in sequence, successive words stepped 300 ms apart, playing once with no loop | 200 ms | 0 ms, then 300 ms steps | linear | opacity |
| Late load blocks | Load | Final hero-adjacent blocks | Fade and settle into place after the main hero sequence | 450 ms | 1350–1650 ms | cubic-bezier(0.16, 1, 0.3, 1) | opacity, transform |
| Feature tab switch | Click / tap | The three feature tabs and their panel | Active marking and panel change instantly; no transition is built | not recorded | not recorded | not recorded | not recorded |
| View toggle | Click / tap | Home view and about view | One view replaces the other in place instantly; no transition is built | not recorded | not recorded | not recorded | not recorded |
| Mobile menu panel | Tap, narrow screens | Collapsed navigation menu | Panel settles open and closed with a short ease-out | 350 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | opacity, transform |
| Mobile menu button | Tap, narrow screens | Menu button and its links | Button and link states settle quickly | 150 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | opacity, transform |
| Secondary span cycles | Load / scroll | Small text spans outside the headlines | Shorter span timings of 400 ms and 500 ms with the same ease-out curve were recorded, but which elements they belong to was not established, so no separate cycle or stagger is built from them | not recorded | not recorded | not recorded | not recorded |
| Long linear elements | Load | Two single elements | One 10000 ms and one 4000 ms linear animation were recorded on single elements whose visible effect was not established; neither is built, and nothing on the page runs that long | not recorded | not recorded | not recorded | not recorded |
| Hover states | Hover / focus | Navigation links, buttons, tabs, citation chips, footer text | No visible hover change was recorded, so none is built | not recorded | not recorded | not recorded | not recorded |
| Hero beams | Load / idle | Cyan, violet, and amber beams | Static once the hero has settled; no drift, pulse, or pointer response is built | not recorded | not recorded | not recorded | not recorded |

## Responsive

Evidence covers two viewports only: a wide desktop at 1440×900 and a narrow phone at 390×844; behaviour between and beyond those sizes was not verified, so the layout below is specified at those two sizes and interpolates plainly between them. On the wide screen the navigation bar floats inset with all links visible, the hero headline stands on two centred lines under the converging beams, the assistant window spans most of the content width, feature sections alternate text and panel side by side, testimonial faces stand six to a row in two rows, the about statistics stand four across, and the people placeholders form a wide grid; the home view is a long scroll of roughly ten thousand pixels at this size. On the narrow screen the page grows taller, roughly twelve to thirteen thousand pixels, and everything stacks in one column: the navigation bar keeps the wordmark and a menu button, with the five links, About, Log in, and the pill button collapsing into a menu panel that settles over 350 ms when the button is tapped, the button itself settling over 150 ms; the headline wraps to more lines at a smaller size with the beams still converging above it; the two hero buttons stack or sit side by side only if they fit without crowding; the assistant window fills the width with its question, streamed answer, and citation chips wrapping inside it; the three tabs remain in one row in smaller type; feature sections stack heading above panel; testimonial faces wrap into more rows of fewer circles; statistics stack two across or one across; and the footer stacks wordmark, legal line, and contact address. The same recorded motion applies at both sizes — 900 ms word reveals, 800 ms block fades, 200 ms answer streaming stepped 300 ms apart — with the mobile menu timings added on the narrow screen. No horizontal scrollbar appears at either size, and no element is hidden outright on the narrow screen other than the collapsed navigation links.

## What does not exist

- No cookie, consent, privacy, or age prompt exists on either view, and none is built.
- No purchase badge, template banner, buy panel, licence table, checkout control, or platform credit exists in this build; it is the product site only, with no store chrome around it.
- No working chat exists: the assistant window has no input field, send button, conversation history, or generated answer beyond the one scripted question, its streamed answer, and its three citation chips.
- No separate product, integrations, pricing, community, blog, or log-in page exists; the only second view is the about view, and every other navigation link and call to action is inert.
- No pricing cards, plan names, prices, billing toggle, or comparison table exists; the pricing section is its heading and two inert buttons only.
- No testimonial names, quotes, job titles, or company names exist; the testimonial band is placeholder faces in two rows only.
- No team names, roles, biographies, or real portraits exist on the about view; people are placeholder circles, and open roles are four placeholder rows with no titles or application controls.
- No body copy stands under the feature headings, the tab panel headings, or the four habits, and none may be added.
- No real photograph, logo, screenshot, icon font, video, audio, map, form, newsletter field, social link, or telephone number exists anywhere in the build.
- No looping, pulsing, drifting, parallax, marquee, carousel, or scroll-jacking motion exists; every recorded animation plays once and settles, and the two long linear animations whose effect was not established are not built.

## Build

Build one self-contained page with inline styles and scripts and no external assets, fonts, images, or libraries. Structure it as the floating navigation bar, the home view, the about view hidden until toggled, and the shared footer, with the About control and the wordmark switching views in place and restoring scroll to the top of the newly shown view. Use only the six measured hex colours from §1 plus the amber beam tone mixed from them at partial opacity; build the beams from layered gradients of cyan, violet, and amber over the navy ground, converging at the top centre of the hero and dissolving before the headline. Set headings and body in one clean grotesque sans-serif character and labels in a small monospace-style uppercase character, with no proprietary font names. Split every headline into word spans for the 900 ms blurred reveal with 50 ms stagger steps, triggered on load for the hero and about headlines and on first entering the viewport for section headings, playing once each. Fade and rise blocks over 800 ms, settle the navigation bar over 600 ms after a 600 ms delay, and bring the assistant window in over 800 ms with its slight scale and rise. Stream the assistant answer word by word at 200 ms per word on a linear curve, stepped 300 ms apart, once, when the window first enters view. Switch feature tabs and views instantly. On narrow screens collapse the navigation into the menu panel with its 350 ms and 150 ms timings. Render every photograph, face, portrait, logo, and screenshot area as a labelled placeholder panel in the lifted navy or muted tones. Keep all inert controls focusable but leading nowhere, keep the layout free of horizontal scrolling at 1440×900 and 390×844, and honour reduced-motion preferences by presenting every element settled and the full answer already written.

## Verify

Check the finished page against this specification at both 1440×900 and 390×844. Confirm the section order on the home view — navigation, hero, assistant window, tabs, eight feature sections, testimonials, pricing, footer — and on the about view — navigation, headline, statistics, habits, story, people, open roles, footer — with the About control and wordmark toggling between them instantly. Confirm every headline, eyebrow, question, answer, citation chip, statistic, habit, legal line, and contact address matches the copy above exactly, that no prices, quotes, names, roles, or body paragraphs have been added, and that the only colours used are the six measured hex values plus the amber beam tone. Confirm the beams converge above the hero and dissolve before the headline, the pill buttons are off-white with navy labels, and every media area is a labelled placeholder panel. Time the motion: headline words sharpen over 900 ms in 50 ms steps, blocks fade and rise over 800 ms, the navigation settles over 600 ms after 600 ms, answer words stream at 200 ms stepped 300 ms apart and then stop, tab and view switches are instant, the mobile menu settles over 350 ms with its button at 150 ms, and nothing loops, pulses, or moves on hover. Confirm no cookie prompt, purchase badge, working chat input, external asset, or horizontal scrollbar appears at either size.
