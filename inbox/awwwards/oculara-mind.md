---
title: Oculara Mind
sourceUrl: https://somareality.com/
siteType: Tech & SaaS
author: tole
tags: eye-tracking, neurotechnology, dark-hero, metrics-panel, gradient-button
---

# Oculara Mind

## Role

You are a front-end developer building the website of Oculara Mind, a fictional eye-tracking neurotechnology company that turns gaze and pupil signals into live measures of mental effort, attention, and awareness. The build presents two views in one self-contained page. First comes the homepage: a sticky header with a wordmark, six navigation labels, three header buttons, and a contact email; a black hero with a large serif headline, a short introduction, a gradient Discover button, a large eye image in a radially masked panel, and a row of six dots; a one-line intro strip; a real-time insight section; three numbered solution cards; a dark metrics panel with four metrics, five attention types, and six measured data values; a benefits section with four cards; a three-step setup section; a single testimonial; a four-tab use-case section rendered as stacked panes; a whitepapers section; a join-the-team section; four news cards; a three-step how-to-work section; a Get Started call to action; and a dark footer with a supporter row, link columns, legal labels, a professional-network label, the contact email, and a copyright line. After the homepage comes an About view with the same header and footer, a team introduction, a mission section, a team description, six why-work-here benefit cards, a partners section, a join-the-team note, and the same whitepapers, how-to-work, and call-to-action sections. Every photograph, portrait, logo, and diagram is a labelled placeholder box; no real media, logo artwork, font file, script, or external asset is loaded. Navigation, buttons, and footer labels are presentational and lead nowhere inside the build, apart from the hover and scroll motions specified in the motion table.

## Goal

The page should feel like a calm scientific instrument presented with editorial confidence. The hero is a deep black band: an elegant serif headline on the left, a short plain-spoken introduction beneath it, one pill-shaped button whose blue-to-coral-to-yellow gradient layer sweeps slowly and fades in on hover, and on the right a large square eye photograph softened by a radial mask so it dissolves into the black. Below the hero the page opens into white content sections with generous vertical spacing, serif section headings, clean sans-serif body text, and small uppercase labels. Numbered cards carry the solutions, the setup steps, and the how-to-work steps, so the whole argument reads as a sequence. One dark metrics panel interrupts the white flow with four columns of monospaced figures, giving the page its laboratory moment. Colour is restrained: black, white, blue-grey, and a warm coral-orange accent that appears mainly inside the moving button gradient. Motion is quiet and purposeful — sections fade and rise as they enter, a crosshair motif rotates upright once, cards and images respond to hover over a few hundred milliseconds, and the sticky header slides away and returns as the visitor scrolls. Nothing bounces for attention, and every element settles into a still, fully readable final state.

## Rules

- Use only the fictional company name, people, organisations, article titles, dates, supporters, and copy written in this prompt. Invent no further metrics, clients, partners, prices, addresses, or contact details.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; every other tone is a named colour word or an opacity mix of the measured colours.
- Motion must follow the motion table. Rendered capture timings take priority, then measured stylesheet and configuration values. Where a duration, delay, easing, or visual property is marked not recorded, keep that element settled in its final readable state with no invented timing and no invented visual change.
- Headings use a large elegant serif character; body text uses a clean sans-serif character; small labels are uppercase sans-serif; the metrics figures use a monospaced-style character. No named or proprietary font is specified.
- Counts are exact: six navigation labels, three header buttons, six hero dots, three solution cards, four metrics, five attention types, six metric data values, four benefit cards, three setup steps, one testimonial, four use-case panes, four news cards, three how-to-work steps, and six why-work-here cards on the About view.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: close-up photograph of a human eye, iris detail, dark background". No video player, play button behaviour, or autoplay is built.
- Navigation labels, header buttons, card links, tab labels, social labels, legal labels, and call-to-action links are inert text or inert anchors. They navigate nowhere and open nothing; the four use-case panes are all visible, stacked, rather than switching.
- The only email-style pattern permitted anywhere is the fictional address hello@oculara-mind.example, and the only links permitted are inert in-page anchors. No form field is built anywhere.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere in either view.
- Respect reduced-motion preferences: under reduced motion the gradient sweep, scroll reveals, crosshair rotation, header slide, and hover transitions are skipped, and all content rests settled and fully opaque.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values. The measurements did not verify every colour's exact role, so the roles below are the build assignment, matched to the tones observed on screen — a black hero and dark panels, white content sections, warm orange and coral accents, soft blue-grey, and a blue-to-orange gradient band on buttons:

- Near-black #050505: the hero ground, the metrics panel, the footer ground, and primary text on white.
- White #fff: the content-section ground, and primary text on the black hero, metrics panel, and footer.
- Coral #ff7c55: the warm middle stop of the button gradient and small accent marks such as the hero dots and card numbers.
- Orange #ff6900: the deepest warm stop of the button gradient and hover accent detailing.
- Blue #0693e3: the cool opening stop of the button gradient.
- Yellow #ffd64f: the bright stop of the button gradient, used sparingly so it reads as a highlight inside the sweep.
- Blue-grey #abb8c3: secondary text, hairline dividers, placeholder label text, and quiet footer detailing on both grounds.

Colour beyond these seven values is described in words only: the eye photograph is warm skin tones, a brown-green iris, and soft catchlights dissolving into black; card placeholder panels are muted laboratory and workplace scenes in words — slate, warm grey, soft daylight — set as named colour words or opacity mixes of the measured colours, never as new hex values, and never with rgb, rgba, hsl, or hsla notation anywhere in the build. The button gradient is a repeating multi-stop band running blue, coral, yellow, coral, blue across an oversized layer, built only from the measured blue, coral, yellow, and orange values above.

Typography is described by character only; no proprietary or named font is specified. Headlines and section headings use a large elegant serif — refined, high-contrast letterforms at generous sizes, sentence case, with comfortable line spacing. Body text, navigation, buttons, and card descriptions use a clean humanist sans-serif at a comfortable reading size. Small labels, card numbers, tab labels, and footer headings use the same sans-serif in uppercase with slight letter spacing. The metrics figures and data values use a monospaced-style character so the numbers align like instrument readouts. If generic stacks are needed, use a plain serif stack for headings, a plain sans-serif stack for body and labels, and a plain monospace stack for figures, letting size, weight, and case carry the hierarchy. No script or display face appears anywhere.

## §2 Header

A sticky header sits at the top of both views. On the left is the wordmark "OCULARA MIND" as plain text in the sans-serif character, with no logo artwork. Across the middle are six navigation labels in order: "Technology", "Use Cases", "About Us", "R&D Grant Program", "Whitepaper", and "Contact". On the right are three pill-shaped header buttons labelled "R&D Grant Program", "Download Whitepaper", and "Contact", followed by the contact email hello@oculara-mind.example as inert text. The header buttons carry the same gradient layer as the hero button described in the hero section; the inverted variant keeps its gradient layer always visible, while the standard variant reveals it on hover. The header is sticky and reacts to scrolling: its background colour transitions over 200 ms, and the whole bar slides up out of view and back down over 400 ms as the scroll direction changes, as specified in the motion table. Hovering a navigation label fades its opacity to one half over 300 ms and back, also specified in the motion table. No search field, account icon, language switcher, or dropdown is built, because none was verified. At phone width the navigation labels collapse behind a single menu toggle button at the top right; the toggle is presentational in this build and opens nothing.

## §3 Hero

The hero is a black full-width band. On the left, a large serif headline reads "Cognitive insight for every mind, everywhere." Beneath it, a short introduction paragraph in white sans-serif explains, in two or three sentences, that the company reads attention and mental effort directly from the eyes, that its markers run live on ordinary eye-tracking hardware, and that teams in demanding fields use the readings to train, decide, and design with evidence. Below the paragraph sits one pill-shaped button labelled "Discover". The button carries an oversized gradient layer — eight times the button's width, running blue, coral, yellow, coral, blue — that sweeps continuously in reverse over twenty seconds; the layer is invisible at rest and fades in over 650 ms on hover, as specified in the motion table. On the right of the hero is a large square placeholder panel for the eye photograph, labelled "Placeholder: close-up photograph of a human eye, iris detail, radially masked into black", its edges softened by a radial mask so the image dissolves into the hero ground rather than ending in a hard rectangle. Beneath the button, a row of six small dots sits in a line; the dots are hidden at viewport widths of 768 pixels and below. No scroll indicator, statistic, award badge, or secondary button appears in the hero.

## §4 Intro strip and real-time insight

Directly below the hero, a single centred line on white presents the company in one breath: leading eye-tracking research, put to work on practical problems across many fields. Keep it to one sentence in the serif character at a modest size, with no link or icon. The next section is the real-time insight section: a serif heading along the lines of "Mental effort, measured as it happens", above a paragraph explaining that the company's advanced eye-tracking markers stream live data on mental effort and awareness, so decisions can be made at once, with evidence in hand rather than after the fact. The paragraph runs to three or four sentences in the same plain register; do not add statistics, customer names, or performance claims. This section also carries the crosshair motif: a small circular target-like graphic with accompanying short text lines, one of which enters from the left and two of which rise from below as the section scrolls into view, while the crosshair itself rotates upright once — all specified in the motion table. The motif is decorative; build it as a simple ring-and-cross placeholder graphic in coral and blue-grey, labelled for assistive purposes as decoration.

## §5 Solutions

Three numbered solution cards stand in a row on white, each with a large number, a serif card title, a short description, and an inert "READ MORE" label in uppercase. The cards are exactly these, in this order:

- 01 — Neuropsychology — looking deep into how the mind works, with eye-tracking algorithms giving a view of cognition that once required brain-scan hardware.
- 02 — Eye Tracking — gaze data reveals where attention goes, how hard it works, and how well information is taken in.
- 03 — Digital Biomarkers — small shifts in eye movement and pupil size, tracked precisely, measure mental effort and awareness.

Each card also carries one labelled placeholder panel for an illustrative image, for example "Placeholder: researcher reviewing gaze traces on a monitor". Card images scale gently on hover over 400 ms, as specified in the motion table. The READ MORE labels are inert; clicking a card opens nothing, because no solution detail view was verified. No price, feature list, or comparison table appears in this section.

## §6 Metrics panel

A dark near-black band carries the metrics panel: four columns, one per metric, each with an uppercase label, a short definition in white sans-serif, and monospaced data values. The four metrics are exactly these, in this order:

- Cognitive Load — how hard the mind is working at a given moment, read from pupil and gaze behaviour.
- Conscious Perception Index — how much of what the eyes take in is consciously registered.
- Attention Types — the mode attention is in, classified moment by moment into five types: Sustained, Selective, Switched, Overload, and Idle.
- Cognitive Fatigue — the build-up of mental tiredness across a task or shift.

Beneath or within the columns, six measured data values appear in the monospaced character, spelled exactly as written here: pupil dilation 2.5-7mm; cognitive performance 35.03%; peak saccadic velocity 200-700°s; K-Coefficient: -1;-1; fixation duration 150-2000ms; mean saccade length 1-15°. The five attention types are listed as plain text labels, not as a chart. No graph, gauge, animated counter, or live readout is built; the figures rest still and readable. Info blocks within this area fade and rise into place on scroll over one second, as specified in the motion table.

## §7 Benefits

A white section headed "Practical benefits of this technology" in the serif character carries four benefit cards in a row. The cards are exactly these, in this order, each with a serif title, a two-sentence description, and a labelled placeholder panel:

- Enhance Safety — catch overload and fatigue before they become incidents, in training and on the job.
- Reduce Training Cost — see exactly where a trainee struggles, so coaching time goes where it counts.
- Improve Productivity — design workflows around how attention actually behaves, not how it is assumed to.
- Unlock Human Potential — give every person feedback on their own focus, effort, and recovery.

Previous and next arrow controls sit with the card row as presentational elements; in this build the four cards rest in a static row and the controls move nothing, because the slide change was not recorded in rendered capture — its measured configuration timing is recorded in the motion table for honesty, but no sliding behaviour is built. No autoplay, pagination dots, or progress bar appears with the cards.

## §8 Setup

A white section headed "Easy setup from the get go" carries three numbered steps in a row. The steps are exactly these, in this order, each with a number, a serif title, and a short description:

- 01 — Choose your hardware — the markers run on standard eye-tracking glasses and screen-based trackers; pick the device that fits the task.
- 02 — Calibrate & Record — a short calibration, then record the session while the person works, trains, or studies as usual.
- 03 — Upload & Analyze — upload the recording and receive the cognitive metrics, timelines, and attention classification.

No pricing, hardware brand names, compatibility list, or download button appears in this section.

## §9 Testimonial

A single static testimonial stands on white: a serif section heading along the lines of "Trusted where readiness matters", one quote, one portrait placeholder, one name, and one organisation. The quote, in two or three sentences, says that being ready matters most in medical emergencies, and that grasping how people think ahead of those rare, critical moments changes everything for army medics. Attribute it to "Dr. Elena Voss" of the "Northern Alpine Medical Corps", both fictional. The portrait is a labelled placeholder box, for example "Placeholder: portrait of a medical officer in uniform, neutral background". There is exactly one testimonial: no carousel, no previous or next controls, no star rating, and no second quote is built, because only one testimonial block was verified.

## §10 Use cases

A white section presents four use cases as a tab set rendered statically: the four tab labels — "Healthcare", "Aviation", "Automotive", and "Research" — appear as a row of uppercase labels, and all four panes are visible beneath, stacked in order, rather than switching. Each pane carries a serif heading, a short description, one labelled placeholder panel, and an inert "Explore the case" label. The panes are exactly these, in this order:

- Healthcare — eye-tracking insight improving patient care and keeping track of surgeons' mental states during procedures.
- Aviation — live data on attention and choices for sharper, more personal pilot instruction.
- Automotive — aware systems that sense a driver's mental state and respond before attention fails.
- Research — a fuller picture of a participant's mind by joining gaze data with further signals.

The pane images fade in over 500 ms as they become active in the scroll flow, as specified in the motion table. The tab labels and Explore the case labels are inert; no pane is hidden and no case-study page is built.

## §11 Whitepapers and join the team

Two quieter white sections follow. The whitepapers section carries a serif heading along the lines of "Read the research", a short paragraph explaining that the team publishes its methods and findings as downloadable papers for practitioners and researchers, and one inert download label, "Download the whitepaper". No paper titles, file sizes, or email gate are built. The join-the-team section carries a serif heading along the lines of "Build the future of attention with us", a short paragraph inviting researchers and engineers who care about how the mind works to look at open roles, and one inert label, "See open roles". No job listings, salary bands, or application form appear in either section.

## §12 News

A white section with a serif heading along the lines of "Latest from the lab" carries four article cards in a row or wrapping grid. Each card has a labelled placeholder panel, a date, an author name, a serif article title, a one-sentence description, and an inert "READ MORE" label. The cards are exactly these, in this order:

- 11 November 2026 — Mara Lindqvist — "Cognitive Load Dynamics in Simulator Training" — how mental effort rises and falls across a full training session, and what instructors can do with the curve.
- 22 April 2026 — Mara Lindqvist — "Seeing or Thinking? Visual Engagement and the Conscious Perception Index" — separating looking from registering, and why the difference matters for interface design.
- 11 March 2026 — Dr. Jonas Feld — "Classifying Focused and Switched Attention in Single and Dual Tasks" — a method for telling sustained focus from rapid switching in gaze data.
- 4 March 2026 — Dr. Jonas Feld — "Towards Cognitive Health Analytics from Eye Tracking" — early signals of fatigue and overload that appear in the eyes before they appear in performance.

Card buttons and images respond to hover as specified in the motion table: card button background and text colour transition over 300 ms, and card images scale over 400 ms. The cards are inert; no article page is built, and no category filter, search field, or pagination appears.

## §13 How to work with us and call to action

A white section headed "How to work with us" carries three numbered steps in a row: first, reach out through the contact email; second, define the need together, from hardware to the questions the data must answer; third, roll out the solution with the team's help, from calibration to the first reports. Each step has a number, a short serif title, and one or two sentences. Below it, a call-to-action band headed "Get Started" in large serif type carries two inert labels: "Discover the platform" and "Download the whitepaper". The call-to-action band may carry the gradient card treatment — the same slowly sweeping blue-coral-yellow gradient layer behind its content, always visible — as the one gradient panel on the page. No form, calendar embed, or pricing appears in either section.

## §14 Footer

The footer is a dark near-black band. At its top, a "Supported by" row shows supporter marks as plain text labels in blue-grey: "VALE INNOVATION FUND", "NORTHERN RESEARCH AGENCY", "HELIX STARTUP PROGRAM", and "ALPINE TECH CLUSTER". Below, link columns list, in order: "Home", "Technology", "Use Cases", "About Us", and "Contact"; then a legal column headed "Legal" listing "Data Privacy", "Imprint", and "GTC". A "PROFESSIONAL NETWORK PROFILE" label stands as inert text. The contact email hello@oculara-mind.example appears again as inert text, and the footer closes with the copyright line "© 2026 Oculara Mind Labs". The supporter row rests still; no scrolling logo strip is built. No address, phone number, newsletter field, or payment marks appear, because none was verified.

## §15 About view

After the homepage, the About view repeats the same sticky header and dark footer, with white content sections between. It opens with a team introduction headed "Meet the team" in large serif type, a paragraph about a team of specialists pushing eye-tracking technology forward to change industries and lift what people can do, and one inert label, "See open roles". A mission section follows: a serif heading along the lines of "Freeing human potential", above a paragraph about freeing human potential with live insight into thinking, imagining a future where personal understanding of cognition powers new ideas, stronger performance, and better choices across fields. Next, a team section headed along the lines of "The people behind the markers", above a paragraph about a crew of researchers and engineers fired by curiosity about how the mind works, teaming up with backers and collaborators to open up what people can do; one wide labelled placeholder panel stands for a team photograph. A why-work-here section headed "Why work at Oculara Mind?" carries six benefit cards in a wrapping row, exactly these, in this order, each with a serif title and a one-sentence description: "Cutting-edge deep tech"; "Output-first, remote-oriented culture"; "Embracing (neuro)diversity"; "Yearly team coaching and personality assessments"; "Flat hierarchies and strong team collaboration"; and "Fair pay". Previous and next arrow controls sit with the cards as presentational elements and move nothing, matching the homepage benefits treatment. A partners section follows: a serif heading along the lines of "Partners in perception", a paragraph about working with leading eye-tracking organisations, and one inert label, "Become a partner". A join-the-team section notes that no roles are open right now, but that CVs are welcome at hello@oculara-mind.example. The view closes with the same whitepapers section, how-to-work section, and Get Started call to action as the homepage, then the footer. No individual team member names, portraits, or biographies are built, because none was verified beyond the section structure.

## §8A Motion Table

Rendered capture is the primary source for every timing below; measured stylesheet and configuration values are secondary, and anything neither source recorded is marked not recorded and must not be invented. Two viewports were captured: a desktop viewport of 1440 by 900, which recorded 97 animation-started events, and a mobile viewport of 390 by 844, which recorded 291 animation-started events, each scrolled through the full homepage with hover passes at each scroll step. The desktop page measured about 7,308 pixels tall and the mobile page about 9,009 pixels tall. The dominant motion is the twenty-second gradient sweep running on every gradient button layer in both viewports. The mobile count is inflated by repeated 250 ms colour transitions on a transient overlay element that is not part of the page content and is not built, together with one 500 ms slide-up of that same overlay; those events are recorded here for honesty and excluded from the build. Scroll reveals, the crosshair rotation, header sliding, and card hovers recorded identical timings in both viewports where they appeared.

| Trigger | Element | Effect | Duration (ms) | Delay (ms) | Easing | Keyframes |
|---|---|---|---|---|---|---|
| Load, continuous | Gradient layer on every gradient button and the gradient card | An oversized blue-coral-yellow gradient layer sweeps sideways in reverse, looping forever; recorded 24 times on desktop and 18 times on mobile, always running | 20000 | 0 | linear | translate 0% → -50%, reverse, infinite |
| Hover | Gradient button layer, standard variant | The gradient layer fades from invisible to fully visible while the sweep continues; recorded on desktop hover only, on both pseudo layers of each hovered button | 650 | 0 | cubic-bezier(0.23, 1, 0.32, 1) | opacity 0 → 1 |
| Scroll into view | Info blocks in the metrics and insight areas | Each block fades in and rises into place; sampled from opacity 0 shifted roughly 83–91px down to opacity 1 in position; recorded four times in each viewport | 1000 | 0 | ease | opacity 0 → 1; translateY about 83–91px → 0 |
| Scroll into view | Crosshair accompanying text lines | Two lines fade and rise from roughly 23–25px and 46–50px below; one line fades and slides in from roughly 12–13px to the left, recorded three times; all end fully opaque in position | 1000 | 0 | ease | opacity 0 → 1; translateY about 25px or 50px → 0; translateX about -13px → 0 |
| Scroll into view | Crosshair motif graphic | The target graphic fades in while rotating from a strongly turned position to upright; sampled from opacity 0 in a rotated matrix to opacity 1 upright; recorded once in each viewport | 1000 | 0 | ease | opacity 0 → 1; rotation → 0; starting angle not recorded |
| Scroll | Sticky header | The header bar slides up out of view and back down as scroll direction changes; sampled to about -70px on desktop and about -51px on mobile, staying fully opaque | 400 | 0 | ease | translateY 0 → about -70px desktop, about -51px mobile, and back |
| Scroll | Header background | The header section background colour transitions as scrolling begins; recorded twice in each viewport | 200 | 0 | ease | background-color change; exact colours not recorded |
| Hover | Header navigation labels | The hovered label fades to half opacity and back; sampled between opacity 1 and 0.5 on desktop | 300 | 0 | ease | opacity 1 → 0.5 → 1 |
| Hover | Card buttons in the news and solution cards | Button background colour and text colour transition together, with a matching visibility transition; recorded eight times on desktop | 300 | 0 | ease | background-color and color change; exact colours not recorded |
| Hover | Card images | The image scales gently while its visibility transitions; recorded eight times on desktop | 400 | 0 | ease-out | scale change; exact scale factor not recorded |
| Scroll into view | Use-case pane image | The active pane image fades from transparent to fully opaque with a matching visibility transition; sampled on mobile from about 0.06 to about 1.0 opacity | 500 | 0 | ease-in-out | opacity 0 → 1 |
| Previous/next control or drag | Benefits card row, homepage and About view | A measured configuration declares a 400 ms slide change, one card per move, draggable, with no autoplay key present; no slide change was recorded in rendered capture, so the cards rest in a static row and the controls are inert | 400 | not recorded | cubic-bezier(0.25, 1, 0.5, 1) | not recorded |
| Click | Use-case tab labels | No tab-switch transition was recorded; all four panes rest visible and stacked, and the labels are inert | not recorded | not recorded | not recorded | not recorded |
| Load | Supporter row in the footer | A measured stylesheet declares a ten-second linear marquee for a scrolling supporter strip, but the enabling state was absent and no strip motion was recorded; the supporter labels rest still | not recorded | not recorded | not recorded | not recorded |
| Hover | Footer links, legal labels, professional-network label | No hover transition was recorded for these labels; they rest unchanged | not recorded | not recorded | not recorded | not recorded |
| Load | Hero eye placeholder panel | No entrance fade or scale was recorded for the hero image panel; it rests settled and visible | not recorded | not recorded | not recorded | not recorded |

Measured utility values that could not be mapped to a recorded element — general transition shorthands and animation-library presets present in the styles — are not assigned to any row above and must not be applied as a general hover or reveal timing. Under reduced-motion preferences, every recorded motion above is skipped: the gradient layer rests still and visible only where its variant keeps it visible, all blocks and text lines rest fully opaque in position, the crosshair rests upright, the header rests in place, and no hover transition runs.

## Responsive

Responsive behaviour is partly verified and the limits matter. Rendered capture ran at both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling the full homepage in each. The mobile page was taller overall — about 9,009 pixels against about 7,308 on desktop — while the shared motion timings were identical: the same twenty-second gradient sweep, the same one-second scroll reveals and crosshair rotation, the same 400 ms header slide over a shorter travel, and the same 500 ms use-case image fade. Measured breakpoints sit at 478, 480, 767, 768, 991, 992, 1320, 1380, and 1400 pixels; the six hero dots are hidden at 768 pixels and below, and the benefit cards widen through measured steps as the viewport narrows. At phone width the header navigation collapses behind a single menu toggle button, which was present and clickable in capture; its open state was not verified, so in this build the toggle is presentational. That capture establishes that the page renders and animates at phone width with the same motion system; it does not establish every mobile layout detail. So build responsively in the straightforward way the sections imply: the hero stacks headline, introduction, button, and eye panel in one column; the three solution cards, four metrics, four benefit cards, three setup steps, four news cards, and six why-work-here cards stack or wrap cleanly without horizontal overflow; the use-case panes stay stacked; the footer columns wrap. Treat those arrangements as build necessities consistent with the capture, not as separately verified facts. Text must never overflow its card or panel at phone width, tap targets stay comfortably large, and the motion table timings apply unchanged at both sizes, except that hover-only effects simply do not trigger on touch.

## What does not exist

- No solution detail page, case-study page, article page, careers listing, or separate contact page exists in this build; navigation, cards, tabs, and labels are inert, because no destination view was verified.
- No banner, popup, chat widget, award badge, or consent prompt of any kind appears in either view.
- No real photography, portrait, logo artwork, icon set, or external asset is loaded; every image and supporter mark is a labelled placeholder box or plain text, and the wordmark is large text.
- No video player, play control, timeline, or autoplay exists anywhere; no slider auto-advances.
- No working form exists; there is no contact form, newsletter field, email gate, or application form in either view.
- No tab switching exists; all four use-case panes are visible and stacked, and no testimonial carousel exists — there is exactly one testimonial.
- No scrolling supporter strip, loading spinner, page fade, loader screen, or intro gate exists; the supporter labels rest still and the page presents directly.
- No prices, hardware brand names, customer logos beyond the fictional supporter labels, statistics beyond the six metric data values, addresses, or phone numbers exist; the only permitted email pattern is the fictional .example address and the only permitted links are inert in-page anchors.
- No looping animation exists apart from the twenty-second gradient sweep; every other recorded animation ran once and came to rest.

## Build

Build a single self-contained page with no external assets, no web fonts, no audio, and no network requests, presenting the homepage first and the About view after it. Use only the seven measured hex values from the palette section, plus named colour words and opacity mixes of those seven for every other tone; use no rgb, rgba, hsl, or hsla notation, and no hex value beyond the seven measured ones. Use a generic serif stack for headings, a generic sans-serif stack for body text, uppercase labels, navigation, and buttons, and a generic monospace stack for the metrics figures. Lay the homepage out in the exact order specified: sticky header, black hero with six dots, intro strip, real-time insight with crosshair motif, three solution cards, dark metrics panel, four benefit cards, three setup steps, single testimonial, four stacked use-case panes, whitepapers, join the team, four news cards, how to work with us, Get Started call to action, dark footer. Lay the About view out in its exact order: header, team introduction, mission, team description, six why-work-here cards, partners, join-the-team note, whitepapers, how to work with us, Get Started, footer. Every photograph, portrait, and diagram is a labelled placeholder box with a short descriptive caption; the hero eye panel is radially masked into the black. Implement the motion table faithfully: the gradient layer sweeps in reverse over 20000 ms linear and loops, fading in over 650 ms with cubic-bezier(0.23, 1, 0.32, 1) on hover for the standard button variant and resting visible for the inverted variant and gradient card; info blocks fade and rise over 1000 ms with ease; crosshair text lines fade and rise or slide in over 1000 ms with ease while the crosshair rotates upright over 1000 ms with ease; the sticky header slides over 400 ms with ease and its background transitions over 200 ms with ease; navigation labels fade to half opacity over 300 ms with ease on hover; card buttons transition colour over 300 ms with ease and card images scale over 400 ms with ease-out on hover; the use-case pane image fades over 500 ms with ease-in-out. Build no slider motion, tab switching, supporter marquee, or other timing. Nothing else loops, nothing auto-plays, and every label is inert. Honour reduced-motion preferences by presenting every element settled and fully opaque with no entrance or hover motion. Keep all copy, names, orderings, and counts exactly as written in this prompt.

## Verify

Check the finished page against this list before calling it done. The homepage order matches the specification exactly — header, hero, intro strip, real-time insight, solutions, metrics, benefits, setup, testimonial, use cases, whitepapers, join the team, news, how to work with us, Get Started, footer — with no extra section added and none missing, and the About view follows in its specified order. The header carries six navigation labels, three buttons, and the fictional email; the hero headline, Discover button, eye placeholder, and six dots are present, with the dots hidden at phone width. The three solution cards, four metrics with five attention types and six data values spelled exactly, four benefit cards, three setup steps, one testimonial, four stacked use-case panes, four news cards with the fictional dates, authors, and titles, three how-to-work steps, and six why-work-here cards all appear in order with the correct names. Only the seven measured hex values appear anywhere in the code, with all other tones as named colour words or opacity mixes, and no rgb, rgba, hsl, or hsla notation appears at all. Motion timings match the table — 20000 ms gradient sweep, 650 ms hover fade, 1000 ms scroll reveals and crosshair rotation, 400 ms header slide, 200 ms header background, 300 ms navigation and card-button hovers, 400 ms card-image scale, 500 ms use-case image fade — with no slider motion, tab switching, supporter marquee, or invented timing. At a phone width around 390 pixels the page stacks cleanly with no horizontal overflow, the navigation collapses behind the toggle, and the same timings apply; under reduced motion everything rests settled and readable. No banner, popup, or consent prompt appears at any point, no form exists, and every label is inert.
