---
title: Shortform Studio
sourceUrl: https://acronym.lol/
siteType: Agency & Studio
author: tole
tags: agency, experiential, installations, portfolio, bold typography
---

# Shortform Studio

## Role

You are a front-end developer building the website of Shortform Studio, a fictional creative firm that designs and builds spaces, objects, and installations for ambitious brands. The build is one self-contained page carrying two views: a long home view and an about view reached from the bracketed navigation label, shown in place of the home view without leaving the page. The home view runs, in order, a sticky top navigation; a full-viewport black hero filled edge to edge by a giant cropped white wordmark over a faint grid; a single huge tagline line; a stack of four full-bleed project panels; a "WHAT WE DO" capabilities block; a bright-green repeating marquee strip; a closing statement with a short invitation line; and a dark footer with a contact prompt, an email address, a postal address, a legal line, and three small policy links. The about view repeats the same navigation and footer, opens with a bright-green grid hero carrying a giant black "ABOUT", then an intro and philosophy statement with six large statistics, a team section with ten filter buttons and a grid of people (and two office dogs), a carousel control pair, and a "VIEW OPEN POSITIONS" line. Every project image, video, and portrait is a labelled placeholder panel in a flat measured colour; no real photography, logo file, video, or audio is loaded anywhere.

## Goal

The site should feel loud, physical, and confident: a near-black ground and white type for the hero and footer, white grounds for the content sections, and one saturated bright green used at full strength for the marquee strip and the whole about hero, with a deep green, a lighter leaf green, a deep blue, and a burnt orange appearing only inside placeholder panels and small accents. Type has three registers: a very bold, condensed, heavy grotesque in all capitals, set enormous and cropped by the viewport edges for the wordmarks and large for headings; a plain neutral sans-serif for body copy; and a small typewriter-style monospace, uppercase and wrapped in square brackets, for navigation labels, filter buttons, captions, and footer links. Motion is exactly as recorded in rendered observation: headline lines rise and fade in staggered 800 ms ease-out steps, the green marquee tracks drift sideways on infinite linear loops, a thin progress bar slides over 200 ms, link underlines and caption colours change over 300 ms, a pointer image-trail fades over 400 ms on wide screens, and switching views cross-fades over 1000 ms. Nothing else moves; where no duration was recorded, elements sit in their final state.

## Rules

- Use only the fictional firm, projects, clients, people, statistics, address, and copy in this prompt. Invent no further projects, capabilities, team members, clients, dates, prices, or contact details.
- Colours are limited to the six measured hex values in §1 plus plain white. Add no other hex value anywhere, including shadows, gradients, borders, and placeholder fills; tints and fades are made by mixing those colours with white or black at partial opacity.
- Motion must follow the motion table in §8A exactly. Where a duration is not recorded, keep the element settled in its final state or change it instantly, and never invent a timing, a loop, or a slide to make a section feel livelier.
- Navigation labels other than "[ ABOUT ]" are inert, because where they lead was never verified. Build no separate work, process, careers, or contact page; the only second view is the about view specified below.
- The team filter buttons and the carousel controls are inert: their behaviour was never verified, so clicking them changes nothing, filters nothing, and slides nothing.
- Every project image, video still, and portrait area is a labelled placeholder panel. Load no real image, logo file, icon font, video, or media file.
- The only email address allowed is the placeholder address given in the footer section, on an `.example` domain. No telephone number appears anywhere, and no link leaves the page.
- No cookie, consent, privacy, or age prompt of any kind appears, at any width, and no horizontal scrollbar is produced; the giant cropped wordmarks are clipped by their sections, never by page overflow.

# Replica Specification

## §1 Palette and type

The palette is exactly these measured values, each used only where stated:

- `#0c0c0c` — near-black: the home hero ground, the navigation before scrolling, the footer ground, and the giant "ABOUT" wordmark and body text on light grounds.
- White, described in words with no hex of its own — the hero wordmark, the content-section grounds, the navigation bar after scrolling, and text on the near-black footer.
- `#07a400` — saturated bright green: the marquee strip ground, the entire about hero ground, and the strongest accent fills.
- `#1c7720` — deep green: the faint grid lines on the about hero, secondary accents on white, and one project placeholder panel.
- `#70bf44` — lighter leaf green: secondary placeholder panels, statistic numerals' accents, and hover-free caption tints mixed toward white.
- `#0e349e` — deep blue: one full-bleed project placeholder panel and nothing else.
- `#bb4300` — burnt orange: one project placeholder panel's dominant tone and the small square bullet beside the closing invitation line.

Build no gradient anywhere except the red-to-pink wash described in words inside the first project placeholder. Placeholder panels are flat fills in the colours above, each carrying a centred caption naming what it stands for, in small white or near-black type.

Type has three registers and no serif or script anywhere. First, a very bold, condensed, heavy grotesque sans-serif in all capitals: enormous and tightly set for the hero and about wordmarks, where the letters are cropped by the left and right edges of the viewport; large for the tagline, section headings, statistic numerals, and the closing statement. Second, a plain neutral sans-serif at a comfortable reading size for the intro, philosophy, approach line, and footer prompt. Third, a small typewriter-style monospace, always uppercase, for the bracketed navigation labels, the team filter buttons, project captions, statistic captions, carousel labels, and footer links, with generous letter spacing. No proprietary font name is specified; choose freely available faces with those three characters — condensed heavy grotesque, plain sans, and typewriter monospace — and use no other family.

## Navigation

A sticky navigation bar spans the top of both views. At the left is the wordmark "SHORTFORM" in the condensed grotesque. Across the centre and right, in small bracketed monospace capitals, sit four labels in this order: "[ WORK ]", "[ PROCESS ]", "[ ABOUT ]", "[ JOIN US ]", and at the far right a plain unbracketed "GET IN TOUCH". Over the black home hero the bar is transparent with white text; once the page scrolls it becomes a solid white bar with near-black text, and over the green about hero it likewise settles to the white bar on scroll. The change of ground and text colour is instant in this build, because no duration for it was recorded. "[ ABOUT ]" switches to the about view, and the wordmark switches back to the home view; "[ WORK ]", "[ PROCESS ]", "[ JOIN US ]", and "GET IN TOUCH" are inert labels that lead nowhere. Each label carries a thin underline bar anchored at its right edge that scales horizontally on hover and keyboard focus over 300 ms with a cubic-bezier(0.4, 0, 0.2, 1) easing, shrinking toward the right; the label text itself does not change colour, weight, or position. Nothing else in the bar animates.

## Hero

The home hero fills the first viewport on the `#0c0c0c` ground, overlaid with a faint grid of hairlines mixed from white at very low opacity, forming large squares across the whole panel. Centred in it, cropped by both side edges, is the single word "SHORTFORM" in white condensed grotesque at a size so large that the first and last letters are cut by the viewport; the word sits slightly below vertical centre, with the navigation floating above it. The wordmark and grid are present in their final visible state on load in this build: although a slow brightening was once suspected from still screenshots, no duration for it was recorded in rendered capture, so no fade is built and the word never sits grey or half-transparent. On wide screens only, moving the pointer across the hero leaves a short trail of small rectangular placeholder panels that appear at the pointer and fade away over 400 ms with ease-in-out easing; the trail panels are flat fills from the palette with no caption, they never intercept clicks, and on narrow touch screens the trail does not exist at all. No subheading, button, scroll cue, or caption belongs in the hero.

## Tagline

Directly beneath the hero, on white, one enormous condensed-grotesque line in near-black capitals reads "WE TURN ODD IDEAS INTO REAL THINGS", set across several stacked lines at the left margin with tight leading, so the words fill most of the width. The line is split into stacked text lines that reveal one after another as the section enters view: each line starts slightly lowered and transparent and rises into place while fading in over 800 ms with ease-out easing, the lines staggered by delays stepping upward in roughly 80 to 100 ms increments from no delay to about 600 ms for the last line. Once revealed, the tagline is static; it does not re-hide on scrolling back up, and it carries no link or button.

## Work list

Below the tagline, four full-bleed project panels stack vertically, each nearly a full viewport tall on wide screens, with no gaps and no surrounding text column. Each panel is a labelled placeholder: a flat fill carrying a centred caption, with the project name set over its lower-left corner in large white condensed capitals and a small bracketed monospace caption beneath it. The four projects, in order, are:

- "MIDNIGHT CARNIVAL: INTO THE MIRROR WORLD" — placeholder caption "Project film still: night-time building projection washed in red and pink light", the panel filled with a red-to-pink wash described in words, darkest at the edges.
- "MAISON VERRE" — placeholder caption "Project film still: glass pavilion interior in daylight", the panel filled flat with `#0e349e` deep blue.
- "STUDIO NORTHLIGHT" — placeholder caption "Project photograph: sculptural installation under a skylight", the panel filled flat with `#1c7720` deep green.
- "HARBOUR HOTELS" — placeholder caption "Project photograph: hotel lobby built around a single orange staircase", the panel filled flat with `#bb4300` burnt orange.

No description, date, category list, or link accompanies any project, and the panels are not clickable. As each panel enters view its caption block fades in over 800 ms with a cubic-bezier(0.76, 0, 0.24, 1) easing, starting transparent and ending fully opaque with no movement; the placeholder fill itself never scales, parallaxes, or plays.

## What we do

On white beneath the work list sits the capabilities block. At the top, a small bracketed monospace label reads "[ WHAT WE DO ]", followed by the heading "WHAT WE DO" in large condensed capitals, then one plain sans-serif line, "The Shortform approach", and then a second large heading, "OUR CAPABILITIES". Under that heading, three capability rows are listed as large condensed-capital lines separated by hairline rules mixed from near-black at low opacity: "SPACES", "OBJECTS", and "INSTALLATIONS". Each row's text reveals with the same staggered line rise as the tagline — 800 ms, ease-out, delays stepping up by roughly 80 to 100 ms — as the block enters view. No paragraph, icon, image, or link belongs in this section, and the rows are not expandable and do not react to hover.

## Marquee strip

A full-width strip on the `#07a400` bright-green ground carries the repeated line "SHORTFORM IS PROUDLY IN RESIDENCE" in near-black condensed capitals, set many times across the width with a small square separator between repetitions. The strip is a moving marquee in this build, because rendered capture recorded it travelling: the track drifts steadily sideways on an infinite linear loop with no pause on hover, no easing at the ends, and a seamless wrap, the repeated text clipped cleanly at both edges so no horizontal scrollbar appears. The recorded loop period for the main track is 41158 ms on a wide screen and 71800 ms on a narrow screen, the difference coming from the track width; shorter secondary tracks recorded at 31369 ms wide and at 10629 ms and 7842 ms narrow belong to caption tickers inside the footer area and run at those periods there. The strip contains no link, button, or image.

## Closing statement

Beneath the marquee, on white, a large condensed-capital heading reads "ODD IDEAS, REAL THINGS." across two stacked lines, revealing with the staggered 800 ms ease-out line rise as it enters view. Under it, in plain sans-serif at reading size beside a small `#bb4300` square bullet, sits the single line "Let's build something unreal". Nothing else — no form, button, or image — belongs in this section; the invitation is text only and leads nowhere.

## About hero

The about view opens with a full-viewport hero on the `#07a400` bright-green ground, overlaid with a grid of hairlines in `#1c7720` deep green forming large squares. Centred and cropped by both side edges is the single word "ABOUT" in near-black condensed grotesque at the same enormous scale as the home wordmark. The grid is a static background in this build: although it was once labelled interactive, no pointer-follow effect was recorded, so the lines never bend, light up, or shift, and the wordmark is present in its final state immediately when the view opens. The navigation floats above it exactly as on the home view.

## About intro, philosophy, and statistics

On white beneath the about hero, a large plain sans-serif statement reads "Shortform is a creative firm for ambitious brands who refuse to play it safe." Beneath it, a second paragraph in the same register reads "Our philosophy: Experience is communication. Every space, object, or installation we make is a sentence the body reads first." Both paragraphs reveal line by line with the staggered 800 ms ease-out rise as they enter view. Below them, six statistics are laid out in a grid of three columns on wide screens and two on narrow ones, each statistic a huge condensed-grotesque numeral or number over a small bracketed monospace caption:

- "18" — "[ YEARS OF DREAMING AND MAKING ]"
- "5.1" — "[ AVERAGE TEAM TENURE ]"
- "6" — "[ OFFICE PETS ]"
- "16" — "[ LANGUAGES SPOKEN ]"
- "88" — "[ CURIOUS MINDS ]"
- "4" — "[ TIME ZONES COLLABORATING ]"

The numerals count up from nothing: they are present at their final values when revealed, fading in over 800 ms with a cubic-bezier(0.76, 0, 0.24, 1) easing, and never tick, roll, or change afterwards.

## Team

The team section opens on white with the heading "Built by curious minds" in large condensed capitals, followed by the plain sans-serif line "Team — The humans behind the work, plus two dogs who supervise." Beneath it, ten filter buttons in small bracketed monospace capitals sit in a wrapping row, in this order: "ALL", "EXECUTIVE & ADMIN", "GROWTH & PARTNERSHIPS", "CREATIVE", "PRODUCTION", "TECHNICAL PRODUCTION", "CREATIVE TECHNOLOGY: HARDWARE & INTEGRATION", "CREATIVE TECHNOLOGY: PROGRAMMING", "SHOP", and "WELLNESS SUPPORT TEAM". The buttons are inert: "ALL" is shown in near-black and the rest in a muted tone mixed from near-black at partial opacity, their caption colour would change over 300 ms with a cubic-bezier(0.4, 0, 0.2, 1) easing if their state ever changed, but clicking one filters nothing and moves nothing. Below the buttons, a grid of six portrait placeholder panels, three across on wide screens and two on narrow ones, each panel a flat palette fill captioned "Portrait placeholder" with a name and role beneath it in bracketed monospace capitals:

- "MARA VELDT — CHIEF EXECUTIVE OFFICER" on `#70bf44`.
- "JONAS KELLER — CHIEF CREATIVE OFFICER" on `#0e349e`.
- "BISCUIT — OG SHOP DOG" on `#bb4300`.
- "PEPPER — EMOTIONAL SUPPORT" on `#1c7720`.
- "TILDA — TIME SHEETS MANAGER" on `#07a400`.
- "NOODLE — SAFETY OFFICER" on `#0c0c0c`.

No further team members, biographies, or social links appear. At the side of the grid sit two small text controls, "Previous slide" and "Next slide", in bracketed monospace; they are inert labels, because their behaviour was never verified, and activating them changes nothing. A side label panel that slides in from the left edge of this section, fading as it travels, is recorded at 800 ms with a cubic-bezier(0.76, 0, 0.24, 1) easing and keyframe stops at 0, 40, 50, and 100 percent; build it as a narrow vertical caption reading "[ THE HUMANS ]" that performs that one entrance when the section first enters view and then rests.

## Open positions and footer

Beneath the team grid, a single large condensed-capital line reads "VIEW OPEN POSITIONS"; it is inert text with the same right-anchored underline scale on hover and focus as the navigation labels, 300 ms with a cubic-bezier(0.4, 0, 0.2, 1) easing, and it leads nowhere. The footer, shared by both views, sits on the `#0c0c0c` near-black ground with white text. At its top, a large condensed-capital prompt reads "READY TO BUILD UNREAL EXPERIENCES IN THE REAL WORLD?", followed by the plain line "Let's talk" and the email address "hello@shortform.example" in bracketed monospace. Beneath that sits the postal address "418 MERIDIAN AVE, PORTLAND, OR 97209" in the same monospace register. A short secondary marquee ticker in muted white monospace repeats "ODD IDEAS — REAL THINGS —" across the footer width on its recorded infinite linear loop. At the very bottom, a hairline rule mixed from white at low opacity separates the legal row: at the left "©2026 SHORTFORM. ALL RIGHTS RESERVED." and at the right three small bracketed monospace links, "PRIVACY POLICY", "LEGAL", and "TERMS", all inert. A thin progress bar in `#07a400` runs along the top edge of the page above the navigation, sliding horizontally as the page scrolls, its transform settling over 200 ms with ease easing; it is the only scroll-linked element besides the navigation ground change. No newsletter field, social icon, map, or back-to-top control belongs in the footer.

## §8A Motion Table

All timings below come from rendered capture at 1440×900 and 390×844; anything not listed here does not move.

| Trigger | Element | Effect | Duration (ms) | Delay (ms) | Easing | Keyframes |
|---|---|---|---|---|---|---|
| Scroll into view | Stacked headline and paragraph lines (tagline, capabilities rows, closing heading, about intro) | Each line rises a short distance while fading from transparent to opaque, lines staggered | 800 | 0 to about 600, stepping up by roughly 80–100 per line | ease-out | two stops, start and end |
| Scroll into view | Project caption blocks, statistic numerals, section blocks | Fade from transparent to opaque with no movement | 800 | 0 | cubic-bezier(0.76, 0, 0.24, 1) | two stops, start and end |
| Scroll into view | Team side label "[ THE HUMANS ]" | Slides in from the left edge while fading, pausing mid-travel | 800 | 0 | cubic-bezier(0.76, 0, 0.24, 1) | stops at 0%, 40%, 50%, 100% |
| Always | Main marquee track "SHORTFORM IS PROUDLY IN RESIDENCE" | Steady sideways drift, seamless wrap, infinite | 41158 wide / 71800 narrow | 0 | linear | two stops, start and end |
| Always | Footer ticker tracks | Steady sideways drift, seamless wrap, infinite | 31369 wide / 10629 and 7842 narrow | 0 | linear | two stops, start and end |
| Pointer move, wide screens only | Hero image-trail placeholder panels | Panel appears at the pointer and fades away | 400 | 0 | ease-in-out | two stops, start and end |
| Hover / focus | Navigation and "VIEW OPEN POSITIONS" underline bars | Horizontal scale anchored at the right edge | 300 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| State change (never triggered in this build) | Team filter button captions | Colour change between muted and near-black | 300 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Scroll | Top progress bar | Horizontal slide tracking scroll position | 200 | 0 | ease | not recorded |
| Scroll | Stacked content columns | Brief settle as the column enters view | 200 | 0 | ease-out | two stops, start and end |
| View switch | Whole page, home to about and back | Cross-fade between the outgoing and incoming view | 1000 | 0 | cubic-bezier(0.76, 0, 0.24, 1) per keyframe | two stops, start and end |
| Load | Hero wordmark "SHORTFORM" | Present in final state; no entrance recorded | not recorded | not recorded | not recorded | not recorded |
| Scroll | Navigation ground, transparent to white bar | Instant change in this build; no duration recorded | not recorded | not recorded | not recorded | not recorded |
| Pointer move | About hero grid | Static; no pointer-follow effect recorded | not recorded | not recorded | not recorded | not recorded |
| Click | Team filter buttons, "Previous slide" / "Next slide" | Inert; behaviour never verified | not recorded | not recorded | not recorded | not recorded |

## Responsive

Evidence covers two widths only: a wide desktop viewport of 1440×900 and a narrow phone viewport of 390×844, and behaviour between or beyond those widths is not recorded. At the wide width the home page is a tall single column of full-bleed panels, the navigation labels spread across the bar, the statistics sit three across, and the team grid sits three across, with the hero pointer trail active. At the narrow width the same column stacks taller: the navigation collapses to the wordmark and a single "Open menu" button at the right, the giant wordmarks crop harder at both edges, project panels remain full-bleed with their captions over the lower-left corner, the statistics and team grid sit two across, the filter buttons wrap over several rows, the marquee and footer tickers keep drifting at their narrower recorded periods, and the hero pointer trail is absent. The staggered 800 ms line reveals, the 800 ms fades, the 300 ms underline and caption transitions, and the 1000 ms view cross-fade are recorded at both widths with the same durations. No horizontal scrollbar appears at either width.

## What does not exist

- No cookie, consent, or privacy prompt of any kind is built, at any width, and no control for reopening one exists.
- No real photograph, project film, logo file, portrait, icon font, or audio is loaded; every media area is a labelled placeholder panel in a flat palette colour.
- No separate work, process, careers, project-detail, or contact page exists; the about view is the only second view, and every other navigation label is inert.
- The team filter buttons filter nothing, and the "Previous slide" / "Next slide" controls slide nothing; both are inert because their behaviour was never verified.
- The about hero grid does not react to the pointer, and the home hero wordmark has no entrance fade, because neither effect was recorded.
- No capability descriptions, project descriptions, dates, client logos, testimonials, awards list, newsletter field, map, social icons, or telephone number appears anywhere.
- No statistic counts up, no marquee pauses on hover, and nothing on the page loops except the marquee and footer ticker tracks at their recorded periods.

## Build

Build one self-contained page with the home view and about view toggled in place, the switch cross-fading over 1000 ms with the recorded easing. Use only the six measured hex values in §1 plus white, mixing them at partial opacity for hairlines, grids, and muted text, and use freely available faces matching the three type registers — condensed heavy grotesque capitals, plain sans-serif, and typewriter monospace — with no proprietary font named or loaded. Implement the motion table exactly: staggered 800 ms ease-out line rises, 800 ms cubic-bezier(0.76, 0, 0.24, 1) fades and the side-label slide, infinite linear marquee and ticker loops at the recorded wide and narrow periods, the 400 ms ease-in-out hero pointer trail on wide screens only, 300 ms cubic-bezier(0.4, 0, 0.2, 1) underline scales and caption colour transitions, and the 200 ms progress-bar slide. Respect reduced-motion preferences by resting every element in its final state and stopping the marquee tracks. Keep every placeholder panel labelled, every inert control focusable but functionless, and the layout free of horizontal overflow at 1440×900 and 390×844.

## Verify

Check that the navigation shows the wordmark, the four bracketed labels, and "GET IN TOUCH", inverting to a white bar on scroll; that the hero wordmark is cropped by both edges over the faint grid and is fully opaque on load; that the tagline, four project panels in order, capabilities block, green marquee, closing statement, and dark footer appear in sequence; that the marquee drifts continuously and wraps seamlessly; that "[ ABOUT ]" cross-fades to the green about hero with its cropped "ABOUT", the intro, philosophy, six statistics at their final values, ten inert filter buttons, six named portrait placeholders including the two dogs, the inert slide controls, and "VIEW OPEN POSITIONS"; that the only email address is on an `.example` domain and no link leaves the page; that no consent prompt, real image, or horizontal scrollbar appears at either recorded width; and that every animation duration on the page matches the motion table, with nothing moving that the table does not list.
