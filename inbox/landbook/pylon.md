---
title: RelayNest — Agentic Support Desk
sourceUrl: https://www.usepylon.com/
siteType: Tech & SaaS
author: agot
tags: agentic support, customer support, ai agents, b2b saas, dark hero
---

# RelayNest — Agentic Support Desk

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for RelayNest, a fictional agentic customer-support platform for business-to-business software teams. You reproduce the layout, visual system, copy structure, and measured motion of the reference experience exactly as specified below, using only fictional brand names, fictional people, fictional companies, fictional integration names, and labelled placeholder media.

## Goal

Build one long, dark, editorial landing page selling one idea: support work should be directed, not manually performed. Sequence: announcement bar, fixed navigation, dark hero with looping muted video placeholder and character-by-character headline reveal, email capture, tabbed product tour of four stages, five agent capability cards, intelligence section with fictional integration grid, large testimonial, three resource cards, final call to action over a streaked video placeholder, dense black footer. Every named state works with mouse, touch, and keyboard.

## Rules

1. Use fictional copy exactly as written; never introduce real company, channel, model, customer, or publication names.
2. Every image, video, avatar, logo, and screenshot is a labelled placeholder box.
3. Keep all motion values in milliseconds exactly as measured in section 8A. Do not round 760 milliseconds to 800, do not replace the staggered character delays with a uniform delay, and do not substitute a generic fade for the character drop.
4. The headline reveal must be accessible: one plain-text label on the heading, animated spans hidden from assistive technology, finished headline immediate without script or under reduced motion.
5. No currency symbols and no prices on this page.
6. Links that leave the page use fictional addresses on the reserved example domain, written so a sentence never ends directly after that domain. In-page links scroll to their section.
7. Every named state must be functional, not a static picture of a state.
8. Honour prefers-reduced-motion everywhere: all motion collapses to instant changes and videos show labelled stills.

# Replica Specification

## §1 Palette and type

Colour tokens, used exactly and never approximated:

- Page surface, near-black: #121212. This is the dominant ground for the hero, the tabbed tour, and the testimonial.
- Pure black: #000000. Footer ground, primary button ground on light areas, and the mobile menu ground.
- White: #ffffff. Primary text on dark grounds and the light resource section ground.
- Off-white panel: #fafafa. Card fills on light areas and soft section separation.
- Light neutral 300: #f2f2f2. Hairline fills and inactive tile grounds.
- Light neutral 400: #dfdfdf. Borders on light cards.
- Mid grey text: #a8a8a8. Secondary text on dark grounds, inactive tab labels, captions, and footer secondary links.
- Dark grey text: #484848. Secondary text on light grounds.
- Brand violet: #5b0eff. The single saturated accent: announcement beam centre, active indicators, focus accents, and small highlights. Never use it as a large flat background.
- Deep violet: #260072. Announcement beam shoulders and dark gradient stops.
- Beam violet mid-stop: #3800b8. The two intermediate stops of the announcement beam gradient.
- Blueprint tint 1: #dbe1ff and blueprint tint 2: #b3bfff. Pale violet-blue fills inside diagram placeholder boxes only.
- Alert red: #f02d2d on pale red #fff5f5. Form error text and error panel only.
- Frosted white for the announcement call to action: white at 72 percent opacity over the beam, rising to 90 percent on hover, with an inset hairline of white at 40 percent opacity.

Typography:

- Primary family: a neutral grotesque variable sans in the spirit of a Swiss grotesque, falling back to Arial, then sans-serif. Letter-spacing on body text is 0.4 pixels. Font smoothing is antialiased on all text.
- Mono family: a variable mono for eyebrow labels, integration category labels, dates, and small metadata, falling back to Arial, then sans-serif.
- Hero headline: 72 pixels, weight 500, line-height 72 pixels on desktop. At 390 pixels wide it renders at 46 pixels. Keep the two-line break after the word "run" at desktop widths.
- Section headlines: 56 pixels, weight 500, line-height 60 pixels desktop, stepping down through the breakpoints in the Responsive section.
- Body large: 18 pixels, line-height 26 pixels. Body standard: 16 pixels, line-height 24 pixels. Body small: 14 pixels, line-height 22 pixels. Caption and metadata: 12 to 13 pixels, uppercase mono where specified, letter-spacing 0.8 pixels.
- Buttons: 16 pixels, weight 300, line-height 14 pixels, letter-spacing 0.4 pixels, padding 12 pixels vertical and 16 pixels horizontal, radius 4 pixels.
- Spacing rhythm is built on an 8 pixel unit: 8, 16, 24, 32, 40, 48, 56, 64, 72, 80, 88, and 96 pixel steps. Sections use 80 pixels of vertical padding and 24 pixels of horizontal padding on desktop.

## §2 Announcement bar and navigation

The announcement bar sits above the navigation, 48 pixels tall on desktop, full width, overflow hidden, ground #121212. Behind the copy, a static beam layer runs a 115 degree linear gradient with stops #121212 at 0 percent, #260072 at 25 and 40 percent, #3800b8 at 45 percent, #5b0eff at 49 percent, #3800b8 at 53 percent, #260072 at 60 and 75 percent, and #121212 at 100 percent. The beam layer extends 100 percent beyond both horizontal edges so the bright centre sits behind the centred copy. Over the beam, a grain layer at 8 percent opacity tiles a 180 by 180 pixel fractal-noise texture.

Centred in the bar, one row: the copy "How to bring the agents you have already built into RelayNest" in white 14 pixel text, line-height 20 pixels, single line with ellipsis truncation when space runs out, then a 16 pixel gap, then the frosted call to action "Register now" with padding 9 pixels vertical and 15 pixels horizontal, radius 4 pixels, backdrop blur 12 pixels with 180 percent saturation. A close control sits at the right edge with 24 pixels of right padding on the row. Dismissing the bar hides it for the session, restores the navigation offset described below, and never animates the page content jumping: the mega menu top offset changes from 136 pixels to 88 pixels in the same frame. Below 992 pixels the bar stacks: copy wraps, centred, with 48 pixels of side padding, minimum height 48 pixels, 8 pixel row gap, and the call to action drops under the copy when both cannot share a row. At 479 pixels and below, side padding is 36 pixels, copy is 15 pixels on a 22 pixel line-height with balanced wrapping, and the close control sits 6 pixels from the right edge.

The navigation is fixed to the top of the viewport, full width, transparent over the hero, height 88 pixels including its internal padding, and it stays fixed for the whole scroll. Left: the RelayNest wordmark as a labelled placeholder box 120 pixels wide and 28 pixels tall with the text "RelayNest" in white 20 pixel weight 500 type beside a small square violet mark 10 by 10 pixels. Centre-left: four top-level items, "Product", "Enterprise", "Integrations", and "Customers", then "Resources", "Pricing", each 16 pixel white text with 24 pixels of horizontal spacing. Right: "Sign in" as a text link and "Book a demo" as a white-ground button with #121212 text, radius 4 pixels, padding 12 by 16 pixels.

"Product" and "Resources" open mega menus on hover and on keyboard focus. The mega menu panel is a full-width dark panel whose top edge sits at 136 pixels while the announcement bar is present and 88 pixels after dismissal. Inside, three columns: "Use cases" (Business Support, Customer Success, Agents and Automation); "Platform" (Assist Agent, Automations, Channel Agent, Support Agent, Skills, Agent to Agent, Analytics and Reporting, Account Intelligence, Knowledge Base, Workforce Management, Surveys, Ticketing); "Channels and integrations" (Team Chat, Meeting Rooms, Community Forum, Messenger Relay, Phone and Text, Chat Widget, Email, Applied Models, Architecture, Trust and Security). Menu links are 18 pixels on 26 pixel line-height, white, 200 millisecond hover to #a8a8a8. The Resources menu lists Learn, Events and Webinars, Resource Center, Interactive Demos, About Us, Careers, Help Center, Documentation, Changelog in the same treatment.

Below 992 pixels the centre items collapse behind a menu button. The open menu fills the viewport below the navigation, ground #000000, links stacked full width, Sign in and Book a demo pinned sticky to the bottom (16 pixel top, 25 pixel bottom padding), with a 32 pixel transparent-to-black fade above them while more content remains below, fading over 200 milliseconds. Sub-panels replace the list, show a Back control, and scroll internally; the page behind does not scroll.

## §3 Hero

The hero section ground is #121212 with 200 pixels of top padding on desktop, clearing the fixed navigation and announcement bar. Behind everything, a muted, looping, inline background video placeholder fills the section, labelled "Hero background video placeholder", darkened so white text stays legible, with no controls, no audio, and no picture-in-picture. If the visitor prefers reduced motion, the placeholder is a static dark panel with the same label.

Content is left-aligned inside a container with 24 pixels of side padding, maximum width 1280 pixels, centred. First, an eyebrow row: a 10 pixel violet square, an 8 pixel gap, and "The Agentic Support Platform" in 13 pixel uppercase mono, letter-spacing 0.8 pixels, colour #a8a8a8. Then the headline, exactly: "The new way to run customer support." at 72 pixels, weight 500, line-height 72 pixels, white, maximum width 14 characters per line so it breaks as "The new way to run" over "customer support." The headline performs the character reveal measured in section 8A: each character starts at opacity 0 and offset upward by 0.4em, then settles to opacity 1 at its natural position over 760 milliseconds, staggered by line and by character position.

Under the headline, a supporting paragraph at 18 pixels, line-height 26 pixels, colour #a8a8a8, maximum width 560 pixels: "RelayNest lets people and agents collaborate on customer work, investigating, resolving, and acting on every signal." Then an email capture row: a text field with placeholder "Work email", ground transparent, 1 pixel border #484848, radius 4 pixels, padding 12 by 16 pixels, white text, width 320 pixels; beside it a white "Book a demo" button. Submitting a valid address swaps the row for the confirmation "Thank you. Your submission has been received." Submitting an empty or malformed address shows the error line "Something went wrong while submitting the form." in #f02d2d on #fff5f5 with 8 pixels of padding and 4 pixel radius. Below the row, one trust line in 14 pixel #a8a8a8 text: "Trusted by 1,800 fictional business customers worldwide", followed by a row of six fictional customer wordmark placeholder boxes, each 120 by 32 pixels, labelled "Customer wordmark placeholder", in muted grey on transparent ground, evenly spaced, wrapping on narrow screens.

The hero bottom edge carries a hairline divider in #484848 at 40 percent opacity separating it from the tabbed tour. There is no scroll indicator, no bouncing arrow, and no parallax on the hero video.

## §4 Tabbed product tour

Section ground #121212, vertical padding 80 pixels. The tour has four tabs in a left column and one large panel on the right at desktop widths. Each tab is a row 44 pixels tall minimum, maximum width 300 pixels, top border 1 pixel solid #a8a8a8, padding-top 12 pixels, label at 18 pixels. Inactive tab labels are #a8a8a8; the active tab label is white. The four tabs, in order, with their panel copy:

1. "Set up and improve" — "Build and run your entire support system in natural language. Create workflows, configure agents, and set routing just by asking."
2. "Intake" — "Support customers across team chat, meeting rooms, email, chat widget, text message, messenger relay, and phone. Every conversation becomes account context."
3. "Contextualize" — "Give people and agents full context across every customer interaction, account, and product system."
4. "Operate" — "Open any ticket to a finished investigation. Ask follow-up questions, send agents into other systems, and keep multiple streams of work moving at once."

Each panel contains the tab copy at 18 pixels, line-height 26 pixels, white, maximum width 520 pixels, above a large animation placeholder box with aspect ratio 16 by 10, radius 8 pixels, ground #fafafa at 6 percent over the dark section, labelled with the stage name, for example "Intake animation placeholder". Switching tabs crossfades: the outgoing panel is copied into an absolutely positioned overlay at full opacity above the incoming panel, pointer-events disabled, and fades out while the incoming panel fades in beneath it, so the layout height never collapses mid-switch. The tab row itself transitions all properties over 200 milliseconds. Tabs are real buttons with arrow-key navigation, and the active tab is announced to assistive technology. On mobile the tab list becomes a horizontal scroll row above the panel, and the panel copy sits under the placeholder box.

## §5 Directing agents

Section ground #ffffff, text #121212, vertical padding 80 pixels. Headline in two lines at 56 pixels, weight 500: "Stop doing the work." then "Start directing agents." Supporting paragraph, 18 pixels, colour #484848, maximum width 640 pixels: "RelayNest investigates every issue before your team opens it. Direct agents to dig deeper, check other systems, and handle follow-up work while your team focuses on judgment."

Below, five capability cards in a grid: three across on the first row, two across on the second at desktop widths, each card ground #fafafa, border 1 pixel #dfdfdf, radius 8 pixels, padding 24 pixels. Each card holds an animation placeholder box with aspect ratio 389 by 188, radius 8 pixels, overflow hidden, labelled "Agent card animation placeholder", then a title at 20 pixels weight 500, then body copy at 16 pixels, line-height 24 pixels, colour #484848. The five cards:

1. "Assist Agent" — "Your personal operator. Ask it to investigate, use your tools, take action, or delegate work to external agents."
2. "Automations" — "Repeatable workflows that run on a kickoff event or schedule, using skills and context to take action."
3. "Channel Agent" — "Ask questions and take action from team chat using the same customer context, tools, and permissions available in RelayNest."
4. "Support Agent" — "Resolve customer questions automatically across every channel, bringing in people when judgment is needed."
5. "Skills" — "Teach agents how your team works with reusable instructions for investigating, resolving, and taking action."

Card placeholder boxes are pointer-events none so text selection and card links behave predictably. Cards have no hover lift and no shadow change; the only hover motion in this section is link colour where a card title is a link, transitioning over 200 milliseconds.

## §6 Intelligence and integrations

Section ground #121212, vertical padding 80 pixels. Headline at 56 pixels, white, maximum width 16 characters per line: "Turn raw customer data into usable intelligence." Supporting paragraph, 18 pixels, #a8a8a8, maximum width 680 pixels: "Build support, account, and product intelligence across conversations, customer records, product usage, logs, and code, then make it available through one open protocol." A white "Book a demo" button follows.

Below, an integration grid: four columns on desktop, each tile ground transparent with a 1 pixel #484848 border at 50 percent opacity, radius 8 pixels, padding 20 pixels, containing a 40 by 40 pixel logo placeholder box labelled "Integration logo placeholder", the fictional integration name at 18 pixels white, and its category in 12 pixel uppercase mono #a8a8a8. Tiles transition all properties over 200 milliseconds on hover, border brightening to #a8a8a8. The sixteen fictional tiles, name then category: "Team Chat" Channel, "Meeting Rooms" Channel, "Phone" Channel, "Email" Channel, "Messenger Relay" Channel, "Community Forum" Channel, "Forum Rooms" Channel, "Notes Vault" Knowledge Base, "Customer Records" Customer System, "Pipeline Desk" Customer System, "Call Archive" Call Recorder, "Warehouse One" Data Warehouse, "Warehouse Two" Data Warehouse, "Issue Board" Issue Tracking, "Ticket Vault" Issue Tracking, "Handbook Base" Knowledge Base. A second row of smaller text tiles lists model, code-context, protocol, analytics, and feature-flag categories without logos.

## §7 Testimonial, resources, final call to action, footer

Testimonial section ground #121212, vertical padding 96 pixels, centred text, maximum width 900 pixels. A decorative rays animation placeholder box, aspect ratio 21 by 6, sits behind the quote at low opacity, labelled "Quote rays animation placeholder". The quote at 32 pixels, weight 500, line-height 40 pixels, white: "RelayNest agents handle the repetitive work that used to consume my day, so I can spend more time on the work that actually needs me." Attribution below: a 48 by 48 pixel circular avatar placeholder labelled "Portrait placeholder", then "Maren Vale" at 16 pixels white and "Head of Support Engineering at Northwind Labs" at 14 pixels #a8a8a8.

Resource section ground #ffffff, vertical padding 80 pixels. Headline "The latest from RelayNest" at 48 pixels, supporting line "Guides, playbooks, and product deep dives from the team building RelayNest, plus lessons from the teams who use it." at 18 pixels #484848, and a "View Resource Center" text link with a 200 millisecond colour transition. Three cards in a row, each with a 16 by 10 cover placeholder labelled "Article cover placeholder", a category eyebrow in 12 pixel uppercase mono #5b0eff, a title at 22 pixels weight 500, an author line "RelayNest Team" at 14 pixels #484848, and a date at 14 pixels #a8a8a8. Card one: category "Releases", title "From bug report to code fix", date "October 13, 2026". Card two: category "Releases", title "Introducing Relay Core 1.0", date "October 6, 2026". Card three: category "Guides", title "How one team adopted agentic support", date "August 25, 2026".

Final call to action ground #000000, vertical padding 96 pixels, centred. Behind the copy, a streaked video placeholder fills the section, labelled "Call to action streaks video placeholder", fading in with a 600 millisecond opacity transition when it enters the viewport. Headline at 48 pixels, white: "Want to build an agentic support function?" Supporting line at 18 pixels #a8a8a8: "RelayNest Workforce Management is available now. See it in action with a live demo." Then an email field and white "Book a demo" button in the same treatment as the hero, with 40 pixels of top margin, 32 pixels below 768 pixels wide.

Footer ground #000000, text white, top padding 60 pixels, bottom padding 24 pixels. Top area: the RelayNest wordmark placeholder and the two-line statement "The Agentic" over "Support Platform" at 28 pixels weight 500. Then six link columns (Agents, Platform, Resources, Connect, Compare, Integrations), each heading 12 pixel uppercase mono #a8a8a8, links 14 pixels on 22 pixel line-height, white, 200 millisecond hover to #a8a8a8. Agents lists the five capability cards plus Agent to Agent; Platform lists Analytics and Reporting, Account Intelligence, Knowledge Base, Workforce Management, Surveys, Ticketing, Relay Core, Trust and Security; Resources lists Resource Center, Case Studies, Events and Webinars, Interactive Demos, Videos, Pricing, Help Center, API and Developers; Connect lists About Us, Careers, Partners, Talk to Us; Compare lists five fictional RelayNest-versus-helpdesk links; Integrations lists Chat Widget, Email, Pipeline Desk, Meeting Rooms, Customer Records, Team Chat, Explore All. Bottom row: "Copyright 2026 RelayNest Labs" at 14 pixels #a8a8a8 on the left; "Privacy Policy", "Cookie Notice", "Terms of Service", and "Your Privacy Choices" links on the right. Social buttons are 36 by 36 pixel placeholder boxes labelled "Social link placeholder" with a 200 millisecond all-property hover transition.

## §8A Motion Table

Sources: "CDP rendered" was recorded in a real browser at 1920 by 1000 with scrolling plus a 390 by 844 mobile pass; "CSS measured" was read from stylesheet declarations; "JS literal" from runtime-injected styles. Where rendered and declared easing differ, implement the declared value.

1. Hero headline character reveal. Source: CDP rendered, 30 character animations recorded, plus JS literal for the declared easing. Trigger: page load, after the headline font is ready; if the font never resolves, a safety fallback shows the headline at 2500 milliseconds. Element and property: each character span of the hero headline, opacity and vertical offset. From-to: opacity 0 to 1, top offset minus 0.4em to 0, with opacity reaching 1 at the 55 percent keyframe while the offset continues settling to 100 percent. Duration 760 milliseconds per character. Delay formula: 80 milliseconds base, plus 160 milliseconds per headline line, plus 30 milliseconds per character position within its line, with one extra 30 millisecond step consumed at each word boundary. Recorded delays ranged from 80 to 720 milliseconds across the 30 characters. Easing declared in the injected stylesheet: cubic-bezier(0.2, 0.8, 0.25,  1). Easing reported by the browser animation record: linear. Implement the declared cubic-bezier curve; the linear report is a recording artefact of the injected keyframes. Scroll behaviour: none, it plays once on load and never replays on scroll. Library: plain injected CSS keyframes driven by a small script; free alternative is the same technique with no library at all, or a timeline library if preferred, keeping identical values. Reduced motion: the script checks the reduced-motion preference first and returns without splitting the headline, so the finished headline is simply present. Also honour the fallback: if scripting is unavailable, the headline is visible with no animation.

2. Hero headline safety fallback. Source: CDP rendered, one zero-duration animation recorded on the headline itself. Trigger: page load. Element and property: the headline element, opacity. From-to: opacity 0 to 1 in a single step. Duration 0 milliseconds, delay 2500 milliseconds, fill forwards, easing linear. Purpose: if the character split never runs, the headline still appears at 2500 milliseconds instead of staying invisible. Scroll behaviour: none. Library: injected CSS keyframes; free alternative is a script timeout adding a visible class at 2500 milliseconds. Reduced motion: not applied, because the reveal script never hides the headline in that case.

3. Announcement call to action hover. Source: CSS measured. Trigger: hover and keyboard focus. Element and property: the frosted button background colour. From-to: white at 72 percent opacity to white at 90 percent opacity, text stays #121212. Duration 200 milliseconds, delay 0, easing default ease. Scroll behaviour: none. Library: CSS transition. Reduced motion: instant change, no transition.

4. Primary and navigation buttons. Source: CSS measured. Trigger: hover. Element and property: button background colour. From-to: #000000 ground to #121212 ground on light areas, and the inverse emphasis on dark areas, border stays 1 pixel. Duration 200 milliseconds, delay 0, easing default ease. Scroll: none. Library: CSS transition. Reduced motion: instant.

5. Submit buttons. Source: CSS measured. Trigger: hover and active press. Element and property: all animatable properties of the submit button. Duration 200 milliseconds, delay 0, easing default ease. Scroll: none. Library: CSS transition. Reduced motion: instant.

6. Mega menu and footer links. Source: CSS measured. Trigger: hover. Element and property: link colour, all-property transition. From-to: white to #a8a8a8. Duration 200 milliseconds, delay 0, easing default ease. Scroll: none. Library: CSS transition. Reduced motion: instant.

7. Link blocks. Source: CSS measured. Trigger: hover. Element and property: all animatable properties of large link blocks in resource and comparison areas. Duration 400 milliseconds, delay 0, easing default ease. This is the slowest hover on the page; keep it distinct from the 200 millisecond standard. Scroll: none. Library: CSS transition. Reduced motion: instant.

8. Tab labels. Source: CSS measured. Trigger: hover and active-tab change. Element and property: all animatable properties, principally label colour from #a8a8a8 to white and the top border emphasis. Duration 200 milliseconds, delay 0, easing default ease. Scroll behaviour: none. Library: CSS transition. Reduced motion: instant, active state still clearly indicated by colour and weight.

9. Tab panel crossfade. Source: CSS and JS measured, not separately recorded as a browser animation event during the capture scroll, because no tab was switched during that pass; implement from these values and label it untriggered in any audit. Trigger: tab selection by click, tap, or arrow keys. Element and property: outgoing panel copy in an absolute overlay, opacity; incoming panel beneath, opacity. From-to: overlay opacity 1 to 0 while incoming opacity 0 to 1, overlay pointer-events none, stacking order 10 above the panel. Duration 300 milliseconds, delay 0, easing ease. Scroll behaviour: none. Library: a small script cloning the outgoing panel plus CSS transitions; free alternative is a crossfade with the Web Animations API using the same 300 millisecond value. Reduced motion: swap panels instantly with no overlay.

10. Integration tiles. Source: CSS measured. Trigger: hover. Element and property: all animatable properties, principally border colour from #484848 at 50 percent opacity to #a8a8a8. Duration 200 milliseconds, delay 0, easing default ease. Scroll: none. Library: CSS transition. Reduced motion: instant.

11. Social buttons. Source: CSS measured. Trigger: hover. Element and property: all animatable properties of the 36 pixel footer social placeholders. Duration 200 milliseconds, delay 0, easing default ease. Scroll: none. Library: CSS transition. Reduced motion: instant.

12. Call to action streaks video fade. Source: CSS measured. Trigger: the final call to action section entering the viewport. Element and property: video placeholder layer opacity. From-to: opacity 0 to 1. Duration 600 milliseconds, delay 0, easing default ease. Scroll behaviour: plays once on entry, does not reverse on scroll away, does not replay. Library: intersection observer plus CSS transition; free alternative is a scroll-trigger library with the same values. Reduced motion: placeholder visible immediately at full opacity and never autoplays.

13. Mobile menu pinned-action fade. Source: CSS measured. Trigger: more menu content existing below the fold of the open mobile menu. Element and property: the 32 pixel gradient strip above the pinned actions, opacity 0 to 1. Duration 200 milliseconds, delay 0, easing default ease. Scroll behaviour: tied to menu scroll position, reverses when the menu is scrolled to its end. Library: CSS transition with a scroll listener toggling a class. Reduced motion: instant.

14. Hero and call to action background videos. Source: markup measured. Trigger: page load for the hero, viewport entry for the call to action. Element and property: muted looping inline video placeholders, no controls. Duration: continuous loop, no fixed millisecond value; treat the placeholder as a static labelled panel in this build. Scroll behaviour: hero plays regardless of scroll position while visible; pause when fully off-screen. Library: native video element; free alternative is an animated canvas gradient at the same opacity. Reduced motion: never autoplay, show the labelled still.

15. Agent card and tab animation placeholders. Source: markup measured, eleven vector-animation blocks in the reference markup. Trigger: viewport entry. Element and property: looping vector animation inside each labelled placeholder box. Duration: each loop is artwork-defined; in this build the placeholders are static labelled boxes, so no millisecond value is claimed. Scroll behaviour: start on entry, pause off-screen. Library: a vector animation player; free alternative is a CSS keyframe loop inside the placeholder. Reduced motion: static placeholder.

16. Form state swap. Source: markup measured. Trigger: form submission. Element and property: the capture row replaced by confirmation or error text, opacity. From-to: opacity 0 to 1. Duration 200 milliseconds, delay 0, easing ease. Scroll behaviour: none. Library: script plus CSS transition. Reduced motion: instant swap, message still announced.

Excluded artefacts: one recorded 300 millisecond consent-banner opacity transition and a generic 800 millisecond linear infinite spin keyframe are not page motion; do not build them. No scroll-triggered reveals were recorded for body sections; inventing fade-up reveals would be a deviation.

## Responsive

Breakpoints follow the measured media queries: 1440, 1280, 991, 767, and 479 pixels.

- Above 1280 pixels: container maximum width 1280 pixels, hero headline 72 pixels, tab tour in two columns, capability grid three plus two, integration grid four columns, resource cards three across, footer six columns.
- 992 to 1280 pixels: hero headline steps to 60 pixels, section headlines to 48 pixels, integration grid stays four columns with 16 pixel gaps, footer wraps to three columns of two rows.
- At 991 pixels and below: announcement bar stacks as specified, navigation collapses to the menu button, mega menus become full-height sub-panels with Back controls, hero top padding reduces to 160 pixels, tab tour stacks with the tab row scrolling horizontally above the panel, capability grid becomes two columns, integration grid becomes two columns, resource cards stack with cover placeholders keeping 16 by 10 ratio.
- At 767 pixels and below: section vertical padding reduces from 80 to 56 pixels, hero headline 52 pixels, section headlines 40 pixels, email capture row stacks field above button at full width, capability grid becomes one column, testimonial quote 26 pixels on a 34 pixel line-height, footer columns become two across.
- At 479 pixels and below: announcement copy 15 pixels balanced with 36 pixel side padding, hero headline renders at 46 pixels at a 390 pixel viewport, section headlines 34 pixels, integration grid stays two columns with 12 pixel gaps and tile padding 16 pixels, footer columns stack one per row, and there is no horizontal overflow at 390 by 844: document scroll width equals viewport width.

Touch targets are at least 44 pixels tall for tabs, menu items, and buttons at every width. The fixed navigation never covers section headlines when jumping by anchor: anchored sections carry 120 pixels of scroll margin on desktop and 96 pixels on mobile.

## What does not exist

- No pricing table, no plan cards, and no currency amounts anywhere on this page.
- No consent banner design, no cookie preferences panel, and no tracker list; the recorded consent transition is an excluded artefact.
- No scroll-triggered fade-up reveals for body sections, no parallax, no marquee, no moving announcement beam, and no scroll progress indicator.
- No carousel, slider, accordion, modal dialog, or lightbox.
- No real logos, real customer names, real integration names, real portraits, or real article covers; every such slot is a labelled placeholder.
- No dark-mode toggle; the page is dark by design with light sections fixed in place.
- No search field, no language switcher, and no chat widget bubble.
- No secondary pages; only this landing page is built, with in-page anchors where a section exists.

## Build

Build one self-contained page with semantic landmarks: header, main, footer. One stylesheet holds the colour tokens as custom properties, the 8 pixel spacing scale, and the breakpoints. Implement the hero character reveal with a small script that splits the headline into nowrap word wrappers and character spans, sets delays from the section 8A formula, adds the accessible label, hides animated spans from assistive technology, waits for the headline font, installs the 2500 millisecond fallback, and checks reduced motion before splitting. Tabs use a tablist pattern with arrow keys and the overlay crossfade. Announcement dismissal persists for the session and moves the mega menu offset from 136 to 88 pixels. The mobile menu has pinned actions, Back sub-panels, scroll lock, and the 200 millisecond gradient fade. Forms validate in the browser and announce results. Videos are labelled placeholder panels; any real video supplied later must be muted, looping, inline, control-free, paused off-screen and under reduced motion. Contact links use the reserved example domain, written in prose so no sentence ends directly after that domain.

## Verify

1. Load at 1920 by 1000: announcement bar 48 pixels tall with the beam centre behind the copy, navigation fixed, hero headline 72 pixels, and the character reveal playing once with per-character delays between 80 and 720 milliseconds and a 760 millisecond duration per character.
2. Block the headline font and reload: the headline still becomes visible at 2500 milliseconds through the safety fallback, never remaining invisible.
3. Enable reduced motion and reload: headline present immediately with no character split, no video autoplay, tab switches instant, hovers instant.
4. Dismiss the announcement bar and open the Product menu: the panel top sits at 88 pixels with no floating gap; reload in the same session and the bar stays dismissed.
5. Switch all four tour tabs by mouse and by arrow keys: crossfade runs 300 milliseconds, layout height does not collapse, active tab is announced.
6. Submit the hero form empty, then with a valid address: error state in #f02d2d on #fff5f5 first, confirmation state second, both announced.
7. Scroll the full page: no section fades up, no parallax, the call to action placeholder fades in once over 600 milliseconds, and the footer columns match section 7 exactly.
8. Resize to 390 by 844: hero headline 46 pixels, announcement stacked and centred, menu opens full height with pinned actions and working Back control, no horizontal overflow.
9. Search the built files for currency symbols, real company names, and unlabelled media: nothing found. Keyboard-only pass reaches every control with a 2 pixel #5b0eff focus ring offset by 2 pixels.
