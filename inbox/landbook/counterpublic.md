---
title: Commonfield Assembly — Triennial Exhibition of Art in Shared Life
sourceUrl: https://counterpublic.org
siteType: Art, Culture & Media
author: agot
tags: triennial exhibition, signal yellow, animated city map, editorial billboards, oversized pill buttons
---

# Commonfield Assembly — Triennial Exhibition of Art in Shared Life

## Role

You are a senior front-end engineer and motion designer building a single-page homepage for a fictional triennial art exhibition. Work only from the measured values in this specification: exact hex colours, pixel sizes, millisecond durations, delays, staggers and named easings. Every timing carries a source label. Rendered capture values outrank measured stylesheet values, and measured stylesheet values outrank script literals. Anything marked not recorded must use the stated fallback, never an invented flourish. No live visual observation was available for this build, so states that could not be operated are labelled honestly instead of being described as seen.

## Goal

Build the homepage of Commonfield Assembly, a fictional exhibition that returns to one river city every three years and commissions artists to work with neighbourhoods, civic groups and shared spaces. The page is a bold black, white and signal-yellow editorial scroll. A fixed header carries a menu control, a centred wordmark and accessibility and search controls. The hero is a full-viewport composition with an eleven-point animated map line, a pause control and an announcement panel containing a muted looping film placeholder. Below it sit a yellow introduction with quick links, a press-highlights list, full-bleed billboard panels, a membership call, a land-recognition statement, a civic-initiative feature, event cards, two oversized pill buttons, a newsletter form and a dense footer. All names, places, publications, dates and copy are the fictional ones written here.

## Rules

- Fictional content only. Use the name Commonfield Assembly, the fictional city of Alderport, the fictional edition title Coyote Weather, and the invented publication and programme names below exactly as written. Do not substitute real organisations, real people or real places.
- No currency symbols and no currency codes anywhere. If a membership amount is needed, write it in words, for example membership from sixty pounds a year.
- Media are labelled placeholder panels, never photographs of people. The hero film area is a muted, looping, inline placeholder with a poster-colour background and a sixteen-by-nine frame. Artwork and crowd imagery are flat labelled panels with descriptive captions.
- Contact details are fictional. Write to hello@commonfield.example for access notes and expect a reply within three working days. No telephone numbers and no postal addresses.
- Specific numbers only: pixel sizes, hex colours, millisecond durations and named easings from this specification. Do not use vague motion language in code comments or class names.
- Self-contained build: one page, no external design files and no references to source material. A free animation library may be used for the map line and pill-button wiggle, with a plain Web Animations API fallback described in the motion table.
- Respect prefers-reduced-motion: reduce by applying the reduced-motion column of the motion table. The measured stylesheet already stops the map line, reveal fades, announcement fade and menu stagger under that setting, and the build must match.
- Keyboard access: the menu, search, accessibility panel, announcement close control, hero pause control and every pill button are real buttons. Focus rings are 3px solid #000000 on yellow surfaces and 3px solid #f2ea0f on black surfaces, offset by 3px.
- Capture status, stated plainly: rendered-motion capture succeeded on the second attempt using a document-ready variant after the first attempt timed out during loading. The successful capture recorded twenty-four animation events: eleven map-point fades, eight scroll-reveal opacity transitions, one pill-button transform transition, two announcement transitions and two small linear indicator animations. Every other timing below is measured CSS or a script literal and is labelled as such.

# Replica Specification

## §1 Palette and type

Measured palette:

- Signal yellow: #f2ea0f. This is the dominant field colour for the introduction, alternating billboards, the giant pill buttons and hover fills.
- Black: #000000 for text, the fixed header text, black billboard fields and borders.
- White: #ffffff for the hero field, card fields and text on black.
- Pale grey: #ededed for quiet panel backgrounds. Light grey: #d9d9d9 for hairlines and disabled states. Mid grey: #9d9c9c for secondary text on white. Disabled grey: #c4c4c4.
- Deep navy: #283179 appears only in small utility and form accents; keep it out of the main editorial fields.
- Error red: #d63637, reserved for newsletter validation messages.
- Border radius is small and functional: 12px on cards, 20px on announcement panels, 999px on pill buttons and menu dots. Billboard panels are square-cornered and full-bleed.

Type scale, measured from root custom properties on a 10px root size:

- Primary sans: a neutral grotesque sans, falling back to Arial, Helvetica, sans-serif. Display and pill-button text uses a squared-corner display sans with the same fallbacks, always uppercase.
- Mono: a regular monospace for coordinates, dates, eyebrows and form labels, falling back to Courier New, monospace.
- Desktop body text: 26px, line-height 1.3. Small body text: 16px. Large body text: 45px. Menu controls: 14px. Menu links: 38px.
- Desktop section headings: 90px, line-height 1.0 to 1.1, tight letter-spacing of minus three percent. Mobile section headings: 40px.
- Mobile body text: 20px, small text 14px, large text 30px, extra-large display text 40px against 110px on desktop.
- Spacing tokens step through 6px, 8px, 10px, 15px, 16px, 18px, 20px, 23px, 25px, 30px, 40px, 60px, 90px, 130px and 180px. Page padding is 10px on mobile and grows through 20px and 30px module padding on desktop. Content margins combine the page padding with 10px, 20px and 30px tokens, so text never touches the viewport edge except inside full-bleed billboards.

## §2 Header, menu, accessibility and search

The header is fixed to the top of the viewport, full width, z-index 100, with 10px page padding and a row layout aligned to the start. The wordmark sits absolutely centred at fifty percent from the left and fifty percent from the top, translated back by half its own width and height. On the left is a Menu button; on the right are Accessibility and Search buttons, each 14px uppercase text with a small dot marker. A skip-to-content link is the first focusable element and slides into view on focus with a 200ms transition.

Opening the menu expands the header to one hundred small-viewport-height units and reveals the primary navigation. The seven top-level items are About, Editions, Programming, Events, Visit, Support and Journal. Each item can expand a sub-menu: About holds Overview, Team and Process; Editions holds Overview and three edition years written as twenty twenty-eight, twenty twenty-five and twenty twenty-one; Programming holds Civic Initiatives, Education and Convenings; Events holds Upcoming and Archive; Visit holds Office, Artwork on View and Tours and Group Visits; Support holds Overview, Become a Member and Donate and Sponsor; Journal holds Announcements, Press and Reports. Below the navigation sit Newsletter, Instagram and Facebook text links, plus Shop and Membership links.

Menu motion is measured CSS. When the menu opens with its animate class, each top-level item starts at opacity zero and pops to opacity one with a step-end timing function, zero duration, forwards fill, and delays of 500ms, 700ms, 900ms, 1100ms, 1300ms, 1500ms and 1700ms for items one to seven, a 200ms stagger. Sub-menu items use the same pop with delays of 250ms, 370ms, 490ms, 610ms, 730ms, 850ms and 970ms, a 120ms stagger. The dropdown arrow before each top-level link transitions transform over 200ms with a 50ms delay, and on hover the same 200ms transform carries a 100ms delay. Sub-menu link underlines transition transform over 200ms with a 50ms delay. Under reduced motion every menu item is simply opacity one with no stagger.

The accessibility panel is a dialog headed Accessibility Preferences. It explains that the exhibition aims to welcome every visitor, gives the fictional contact sentence from the rules, and offers two toggles: Enable dark mode and Pause motion, each with a short description of what changes. Dark mode swaps the page to light text and icons on a dark background. Pause motion stops autoplaying film and animated graphics. The search panel is a dialog with a Site search heading, one search input and a Search submit button. Both dialogs close with a Close button and return focus to the control that opened them. The exact open and close animation of these two dialogs was not recorded; use a 200ms opacity fade as the fallback and label it as such in code comments. The theme-toggle icon transitions transform over 200ms, measured CSS, easing not stated.

## §3 Hero map, announcement and film

The hero fills the first viewport: a white field, the centred wordmark above, and a wide map composition dropped below the header by a clamp between 120px and 300px on desktop, reserving a further clamp between 160px and 440px of vertical space. The logo container is the smaller of eighty-six percent of viewport width and 1400px. Eleven numbered points sit on an SVG line path that threads across the hero like a route between sites. A pause and play toggle for the hero animation sits in a corner on desktop only; it is hidden below 768px and disabled under reduced motion.

Hero choreography, script literal values confirmed by rendered capture: on desktop, each of the eleven points fades from opacity zero to opacity one over 250ms with ease-out easing, staggered by 140ms per point through scheduled start times rather than delays. Rendered capture recorded exactly eleven such Web Animations events at 250ms ease-out, so this row is settled. After the eleventh point finishes, a pausable 500ms wait follows. Then the line draws itself path by path: thirteen path segments, each stroke-dashoffset animating to zero with linear easing, duration equal to path length divided by 2240 pixels per second with a 150ms minimum per segment, and a 10ms gap between segments. One segment draws in reverse. When the line completes, the announcement panel opens. If the animation library fails to load within 3000ms, or reduced motion is set, the line and points are shown complete immediately and the announcement opens without choreography. Pausing freezes the points, the line timeline and the film together; resuming shifts scheduled start times by the paused duration so nothing jumps.

The announcement panel is a centred card with a 20px radius, an Announcement eyebrow, a sixteen-by-nine film placeholder and a Learn More link, plus a Close button. The film placeholder is muted, looping, inline and background-style, with no controls. The panel and its scrim fade with measured CSS: the scrim transitions opacity over 250ms, the panel transitions opacity and filter over 300ms. Rendered capture recorded the panel opening as 300ms opacity and 300ms filter transitions with ease easing, confirming the stylesheet. Dismissing the panel stores the choice for thirty days in the reference behaviour; in this build, keep dismissal for the session only and note the difference in a code comment. Below the hero, a Jump to content link anchors to the introduction.

## §4 Yellow introduction and quick links

The introduction is a signal-yellow #f2ea0f field. Its heading, set at 90px desktop and 40px mobile in uppercase display type, reads Reimagining the possibilities of art in shared life. A small mono block gives the fictional city name Alderport, a Weather Report label and a coordinates line reading 38.6270 degrees north, 90.1994 degrees west, written with degree symbols in the build. The body paragraph, 26px desktop, reads: Located in Alderport, Commonfield Assembly connects art with lasting impact by bringing together bold ideas and the region's most pressing challenges through artist commissions, convenings, editions and civic initiatives. The four programme words are inline links styled as mono tokens with underscores, each underlined on hover.

A Quick Links row follows with three large text links: About, Editions and Events, plus a Support link. A Key Areas block presents the current edition as a card: eyebrow The City's Exhibition, title Coyote Weather, and an arrow glyph. Reveal behaviour for this whole section is the shared scroll reveal described in the motion table: items start at opacity zero and visibility hidden, then transition opacity over 420ms when revealed, with stagger delays of 0ms, 120ms, 240ms and 360ms for the first four items. Rendered capture recorded eight such 420ms ease opacity transitions across the page at exactly those delays.

Typing-on-scroll headings appear in this region of the reference: a ghost copy of the text reserves the layout while a visible copy types over it. Script literals set the speed at forty milliseconds per character by default, with a 200ms minimum duration and linear easing, triggered by an intersection observer. Two instances carry a data speed of five hundred milliseconds per character for short display words. Under reduced motion the full text is shown at once. Implement typing only where a heading is marked for it; body copy never types.

## §5 Featured highlights press list

A black or white field headed Featured Highlights lists twelve press items. Each item shows a publication name as a small eyebrow, a headline as a 32px to 40px heading, and a Read more link. The fictional items are: Field Notes Review, The World's Best Biennial Is in Alderport; Northlight Magazine, Coyote Weather Presents Shared Art for Trying Times; River City Radio, Commentary: The Triennial Brings New Perspectives to the Region; The Architect's Ledger, Art as an Alibi for Building the Infrastructure of a City; Sixty Inches From the Centre, Coyote Weather: A Photo Essay; Open Frame, In Uncertain Times, What Is Art For; Meridian Review, Our Shared Future Is in Prehistoric Caves; How to Look at Digital Art, a reading-list item; Artist in Conversation, an interview item; Society's Repair Begins With Art; The Triennial Pollinates a Budding Alderport; and The Defining Artworks of the Year. Headline links underline on hover. Items reveal with the shared 420ms opacity transition and 120ms stagger. No publication logos are used; names are plain text. Hover timing for the underline was not recorded separately; use the measured 200ms transform underline pattern from the menu as the fallback.

## §6 Billboards, membership and land recognition

Full-bleed billboard panels punctuate the scroll. Each billboard is the viewport height minus 160px tall, with 20px padding, square corners, hidden overflow and a full-bleed labelled image placeholder behind a centred text wrapper. The category eyebrow is 20px uppercase with a one-pixel border and 2px by 8px padding. The billboard headline is uppercase, line-height 1.0, maximum eighteen characters per line. A message block is translated down 20px inside the link. On hover or keyboard focus, the text wrapper background fills with signal yellow #f2ea0f on light schemes or black #000000 on dark schemes, with the fill delayed by 40ms; the base background transition is 150ms. Measured CSS gives both values, so implement the 150ms background-color transition with a 40ms delay on the hover state. Three billboards appear: a black-scheme membership billboard reading Our Membership Programme, Shared Benefit Society, with an arrow; a yellow-scheme support billboard reading Support Commonfield Assembly, Join and Support; and a yellow civic-initiative billboard described below.

Between billboards, a two-column feature presents the land-recognition statement on a yellow field. Heading: Indigenous Land Recognition. Body copy, written for this fictional build: We respectfully acknowledge that we gather on the traditional, ancestral and unceded territory of the river peoples who have stewarded this land for generations. We ask visitors to consider the legacies of violence, displacement, migration and settlement that bring us to this community today, and the ways we may work to care for and repair these legacies now and beyond our work. A second paragraph describes stewardship of a fictional mound site, Heron Mound, and its return to the care of its descendant community under a preservation plan. Treat this text with care: plain 20px to 26px body type, generous line-height, no decorative imagery beside it.

The civic-initiative billboard carries the eyebrow Civic Initiative, the headline Heron Mound Return, one sentence announcing the historic land transfer, and an arrow link. Below it, a one-column yellow text module reads: Guided by community engagement, each three-year cycle focuses on a new set of dynamic sites and questions, remaining responsive to the moment and aligning with the most impactful opportunities in the region to cultivate generational change. A Learn more link follows.

## §7 Events, giant pill buttons and newsletter

A two-column card feature lists event and announcement cards. Card one: eyebrow Workshop, title Celebrate the Return of Heron Mound, date Friday the twenty-third of January, time nine in the morning to one in the afternoon, place City Hall, Alderport. Card two: eyebrow Announcement, title Community Report for the last two years. Each card is a white or pale-grey #ededed panel with 12px radius and 40px desktop padding. A Join and Support card links to the membership programme with the line Learn more about our Shared Benefit Society. Card hover behaviour was not recorded; keep cards static except for link underlines.

Two giant pill-button sections interrupt the scroll. Each is a full-width flex slot centring one enormous pill link: display type at the 90px desktop heading size, uppercase, line-height 1.0, padding 30px by 40px with 22.5px bottom padding on mobile, border-radius 999px, signal-yellow background with black text, inverting on the black scheme. Measured CSS transitions transform and box-shadow over 240ms with cubic-bezier(0.22, 0.61, 0.36, 1) easing on transform. Script literals add a hover and focus behaviour: the pill scales to 1.04 over 200ms with power2.out easing while rotating two degrees and back over 150ms with sine.inOut easing, yoyoing indefinitely; on leave or blur it returns to scale one and rotation zero over 150ms power2.out. Under reduced motion the scale is only 1.02 and there is no wiggle; the stylesheet also shortens the CSS transition to 160ms. Rendered capture recorded one 240ms cubic-bezier(0.22, 0.61, 0.36, 1) transform transition on a pill button during scrolling, confirming the CSS row. The first pill reads Join and Support; the second reads Become a Member. A free animation library is the natural implementation for the wiggle; the fallback is two chained Web Animations with the same durations and easings.

The newsletter section is headed Sign up for our newsletter, with the coordinates line repeated in mono. The form collects first name, last name, postcode, an agreement checkbox labelled I agree to receive email communications, an email address and a Submit button. Interest checkboxes offer Local Community Events, All Things Commonfield, Exhibition News and Email updates. Field labels are 14px mono uppercase. Inputs have one-pixel black borders and 4px radius; the custom checkbox square transitions background-color, border-color and box-shadow over 200ms, measured CSS. Validation errors use #d63637 text. Submitting shows a confirmation message in place; no data leaves the page in this build.

## §8 Footer

The footer repeats the full site navigation in columns: About, Editions, Programming, Events, Visit, Support and Journal with the same sub-items as the menu, then Newsletter, Instagram, Facebook, Contact, Privacy Policy and Site Credits links. The wordmark appears once more at display size. A legal line reads All Rights Reserved, followed by the current year written as a numeral. Main content and footer both transition opacity and filter over 200ms when the menu opens over them, measured CSS, and that transition is removed under reduced motion. Footer link hover underlines use the 200ms transform pattern.

## §8A Motion Table

| # | Element and trigger | From to | Duration, delay, stagger | Easing | Source | Reduced motion |
|---|---|---|---|---|---|---|
| 1 | Eleven hero map points, page load on desktop | opacity 0 to 1 | 250ms each, 140ms stagger by scheduled start | ease-out | rendered capture, twenty-four events total, eleven in this row; script literal agrees | points shown at opacity 1, no animation |
| 2 | Hero line, thirteen path segments after points plus 500ms wait | stroke-dashoffset full length to 0 | length divided by 2240 pixels per second, 150ms minimum, 10ms gaps | linear | script literal | line shown complete, dash removed |
| 3 | Hero announcement panel opening after line completes | opacity and filter from hidden to shown | 300ms opacity, 300ms filter, no delay | ease | rendered capture; measured CSS agrees | no transition, panel shown plainly |
| 4 | Announcement scrim | opacity 0 to 1 | 250ms | not stated | measured CSS | no transition |
| 5 | Scroll-reveal items entering viewport | opacity 0, visibility hidden to opacity 1, visible | 420ms, stagger delays 0ms, 120ms, 240ms, 360ms and onward by 120ms steps | ease | rendered capture, eight events; measured CSS agrees | items visible, transition none |
| 6 | Illustration reveal items | translated and scaled down to natural position | 420ms with the same stagger | not stated | measured CSS | transform none, transition none |
| 7 | Menu top-level items on open | opacity 0 to 1 pop | 0ms duration, delays 500ms to 1700ms, 200ms stagger | step-end | measured CSS | opacity 1 immediately |
| 8 | Menu sub-menu items on expand | opacity 0 to 1 pop | 0ms duration, delays 250ms to 970ms, 120ms stagger | step-end | measured CSS | opacity 1 immediately |
| 9 | Menu dropdown arrows and sub-menu underlines, hover | transform rest to hover position | 200ms, 50ms delay at rest, 100ms delay on hover | not stated | measured CSS | keep, no stagger involved |
| 10 | Giant pill button, CSS base transition | transform and box-shadow rest to hover | 240ms | cubic-bezier(0.22, 0.61, 0.36, 1) on transform | rendered capture, one event; measured CSS agrees | 160ms transition |
| 11 | Giant pill button hover and focus scale | scale 1 to 1.04 | 200ms in, 150ms out | power2.out | script literal | scale 1.02 only |
| 12 | Giant pill button wiggle while hovered or focused | rotation 0 to 2 degrees, yoyo, repeats | 150ms each way | sine.inOut | script literal | no wiggle |
| 13 | Billboard text wrapper hover fill | transparent to #f2ea0f or #000000 | 150ms background transition, 40ms delay on hover | not stated | measured CSS | keep the fill, remove the delay |
| 14 | Typing-on-scroll headings entering viewport | empty to full text, ghost reserves layout | 40ms per character default, 500ms per character on two display words, 200ms minimum | linear | script literal | full text shown at once |
| 15 | Main and footer dimming when menu opens | opacity and filter full to dimmed | 200ms each | not stated | measured CSS | transition none |
| 16 | Navigation image preview overlay | opacity and visibility hidden to shown | 200ms each | not stated | measured CSS | show without fade |
| 17 | Logo and preview images swapping | opacity crossfade | 150ms | not stated | measured CSS | instant swap |
| 18 | Theme toggle icon | transform rest to toggled | 200ms | not stated | measured CSS | keep |
| 19 | Newsletter checkbox square | background, border and shadow unchecked to checked | 200ms each | not stated | measured CSS | keep |
| 20 | Lightbox slider and controls, if artwork opens enlarged | transform and opacity between slides | 300ms | cubic-bezier(0.62, 0.16, 0.13, 1.01) | measured CSS, normal-play media block only | no transition |
| 21 | Carousel pagination bullets | transform and position between states | 200ms; pagination container opacity 300ms | not stated | measured CSS | keep |
| 22 | Filter list items on filter change | opacity 0 to 1 pop | 0ms class of pop with delay 500ms plus 200ms per index | step-end family, exact name not recorded | measured CSS, component absent from homepage shell, not operated | items visible immediately |
| 23 | Editions on-page navigation dots | opacity 0 to 1 | 1ms duration, delay 500ms plus 90ms per dot index | step-end | measured CSS, component absent from homepage shell, not operated | animation none |
| 24 | Accessibility and search dialog open and close | opacity fade | not recorded, use 200ms fallback | ease fallback | not recorded | no fade |

Library notes: the reference loads a free animation library with a text plugin for rows 2, 11, 12 and 14, a free carousel library for row 21 with a default 300ms slide speed, and a free lightbox for row 20. Verified from the fetched script bundles. The build may use the same class of free libraries or plain Web Animations and CSS; timings must match the table either way. Intersection observers drive reveals at threshold zero for one reveal family and threshold 0.25 for a second family, script literal values. No spring physics, no scroll-linked parallax and no smooth-scroll library were found in the fetched code; do not add them.

## Responsive

Breakpoints measured in the stylesheet cluster at 420px, 600px, 700px, 767px, 768px, 820px, 992px, 1024px and 1080px, with 767px and 768px doing most of the work. Below 768px: the hero map stack is hidden entirely, the hero pause toggle is hidden, section headings drop from 90px to 40px, body text from 26px to 20px, extra-large display text from 110px to 40px, and the announcement film remains sixteen-by-nine full width. Rendered capture at 390 by 844 recorded a 32px first heading and horizontal overflow present; the build must avoid that overflow by capping the wordmark and billboard headlines at one hundred percent width, while keeping the 32px to 40px mobile heading range. Billboards stay viewport-height minus 160px with 20px padding. Two-column card features stack to one column. The menu becomes a full-height overlay with 38px links. Pill buttons keep 30px by 40px padding and wrap their label onto two lines if needed. Newsletter fields stack full width. Between 768px and 1024px the hero map returns, headings sit between the mobile and desktop sizes, and card features use two columns. At 992px and above, module padding reaches 20px to 40px and content margins reach their widest token combination. A maximum-height query at 820px tightens the hero map drop so short laptop viewports still show the announcement.

## What does not exist

- No e-commerce checkout, cart or product grid on this homepage; Shop and Membership are plain links.
- No account login, no member dashboard and no ticket booking flow.
- No map tiles or directions widget on the homepage, despite the animated route line; the line is decorative SVG.
- No video controls, captions track or sound toggle on the hero film placeholder.
- No cookie banner in the captured markup.
- No dark-mode colour values were measured beyond the toggle description; if dark mode is implemented, invert black and white fields and keep #f2ea0f unchanged, labelled as a fallback.
- No spring, parallax, smooth-scroll or canvas behaviour was found in code, and none should be invented.
- No photographs of people; every image area is a labelled placeholder panel.

## Build

Build one self-contained page with semantic landmarks: skip link, fixed header with navigation, main with hero, introduction, highlights, billboards, land recognition, civic feature, events, pill buttons and newsletter sections in the order specified, then footer. Use CSS custom properties for the palette and spacing tokens, a 10px root font size so the measured rem scale converts cleanly, and media queries at 767px, 992px and 1024px. Implement the hero points with the Web Animations API using scheduled start times, the line draw with stroke-dasharray and stroke-dashoffset per segment, and the pill wiggle with a small animation helper or chained Web Animations. Reveal items use an intersection observer adding a revealed class; stagger comes from transition-delay, not from script timers. Typing headings keep a ghost copy for layout. All copy is the fictional copy in this specification. The only email address is the fictional one in the rules, placed mid-sentence. Amounts, dates and counts in visible copy are written in words where they are amounts or dates; coordinates and years may remain numerals.

## Verify

- Header fences, title, source address, site type, author and one comma-separated tag line with five tags are present.
- The hero shows eleven points fading at 250ms ease-out with 140ms stagger, a 500ms pause, then a linear line draw at 2240 pixels per second with 150ms minimum segments.
- The announcement opens after the line, fades over 300ms, and can be closed by keyboard with focus returned.
- Menu items pop at 500ms to 1700ms delays in 200ms steps; sub-menu items at 250ms to 970ms in 120ms steps.
- Reveal items transition opacity over 420ms with 120ms stagger delays; reduced motion shows everything immediately.
- Pill buttons scale to 1.04 over 200ms power2.out, wiggle two degrees over 150ms sine.inOut, and settle back over 150ms; reduced motion caps scale at 1.02 with no wiggle.
- Billboard hover fills are delayed 40ms over a 150ms background transition.
- At 390px width there is no horizontal overflow, the map is hidden, headings are 32px to 40px, and the film placeholder keeps its sixteen-by-nine frame.
- No currency symbols, no currency codes, no real names, no photographs of people, and the fictional email appears only mid-sentence.
