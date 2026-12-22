---
title: Theo Larkspur — Product Designer Portfolio
sourceUrl: https://joemihavel.com/
siteType: Portfolio
author: tole
tags: portfolio, product-design, case-studies, archive, piano-game
---
# Theo Larkspur — Product Designer Portfolio

## Role
You are a front-end builder recreating a playful, canvas-like personal portfolio for a fictional product designer. Build a single-page site that feels like a designer's desk: a signature intro gate, a scrambled-word hero, tabbed browsing across two case studies, a large archive of miniature interface mock-ups, four small experiments, and a playable piano footer. Everything named on the page is fictional; invent no real brands, people, products, places, or prices beyond the fictional copy supplied here.

## Goal
The visitor should understand within seconds that this designer both designs and builds. The page must reward exploration: entering through the intro, switching browse tabs, opening archive frames, trying the experiments, and playing a short piano game at the end. The tone is curious, warm, and slightly mischievous, with dense miniature product interfaces contrasted against a very quiet, almost empty outer frame.

## Rules
- Use only the fictional names and copy in this specification. Contact links use a .example address such as hello@theolarkspur.example and placeholder social links on .example domains.
- Media are labelled placeholder boxes (for example "Placeholder: rent app phone mock-up") with aspect ratios preserved; never hotlink real imagery.
- No cookie banner, consent wall, newsletter pop-up, or chat widget of any kind.
- Respect reduced-motion preferences: when set, entrances become instant and looping decoration stops.
- Keep the outer frame minimal so the miniature interfaces inside the archive carry the colour and density.
- All interactive elements must be keyboard reachable, with visible focus, and the intro gate must be skippable.

# Replica Specification

## §1 Palette and type
Measured palette, at most seven values: paper white #fff as the page ground; ink black #000 for primary text and outlines; mid grey #5b5b5b for secondary copy; pale grey #a8a8a8 for tertiary labels, rules, and disabled states; hairline grey #e6e6e6 for borders, grid lines, and selected-pill fills; interface blue #3f8ae2 used inside miniature mock-ups for links, charts, and primary buttons; soft apricot #ff9a6d used sparingly inside mock-ups and as a warm highlight. A pure red accent (described in words, no further hex) marks the custom cursor, the heart mark, and small live indicators. Dark archive frames invert to near-black grounds with white text, described in words rather than extra hex values.
Type character: a refined serif with old-style warmth for the large hero sentence and case-study headlines; a clean geometric-humanist sans for navigation, labels, and body copy; a monospace for tiny metadata, counters, timestamps, and the piano readout. Micro-labels sit around 10–12px, body copy around 13–15px, section headlines fluidly around 32–47px, and the giant footer wordmark scales fluidly from roughly 180px to 290px. Uppercase micro-labels use wide letter-spacing. Corner radii are mostly 6–8px on cards and frames, 16–20px on larger panels, and fully pill-shaped (999px) on tabs, chips, and buttons. Circular avatars and dots use a 50% radius.

## §2 Signature intro gate
Before the portfolio, show a full-viewport intro: a hand-drawn signature stroke animates across a quiet paper ground above a faint floor line, with a short fictional intro line about spending five-plus years helping early-stage startups make sense of messy problems, and the hint "Press enter to open my portfolio" and a secondary option "Play without audio". A small note invites the visitor to move their cursor, and a custom red cursor dot follows the pointer. Pressing Enter, clicking, or choosing the no-audio option dismisses the gate and reveals the page with a canvas-arrive motion. The gate must never trap the visitor: Escape also dismisses it, and it appears only once per session. Keep the intro typography small and centred; the signature is a labelled placeholder stroke, not a real person's signature.

## §3 Navigation and hero
A slim top bar holds a small wordmark on the left and links: Home, About me, Resume, Linear (a view toggle label), Experimental, and Play a game. On the right sit a sound toggle and a three-way theme switcher (light, dark, and a surprise theme) with small glyph icons; switching theme recolours the outer frame while archive miniatures keep their own themes. The hero is a large serif sentence built word by word, each word able to scramble through random glyphs on hover before settling: "It's Theo, part problem solver, part designer, and increasingly someone who builds what he designs." Beneath it, a quieter line reads "Always curious about what's next. Say hello via Email / social profile", with Email pointing to hello@theolarkspur.example. A faint dotted canvas grid sits behind the hero, and thin outline strokes draw themselves around the hero block on arrival. A "Skip to content" link is present for keyboard users.

## §4 Browse tabs
Below the hero, a "Browse" row offers three pill tabs with counts: Case Studies (2), Archive (27), and Experiments (4). The selected tab gets a pale filled pill; switching tabs swaps the panel below without a page reload and updates the counts' emphasis. On narrow screens the tabs collapse into a compact select-style control. Tab switches cross-fade the outgoing and incoming panels rather than sliding them.

## §5 Case study one — rent rewards
Labelled "[ Case Study 1 ]" with a "Read Case study →" link. Headline: "How we improved adoption and onboarding for a new rent payment product, growing the waitlist and monthly rent processed." The visual is a labelled placeholder phone mock-up showing a fictional rent app: "2% cashback on your rent payment. Double the usual", "Your 1% just became 2%", an upcoming rent card for a fictional month with a fictional amount in a generic currency, a saved-amount line, a referral row "Refer a friend to pay less rent →", and a small progress scale marked 150 / 300 / 450 / 600 / 750 / 900. Keep all figures clearly fictional placeholder values.

## §6 Case study two — design system
Labelled "[ Case Study 2 ]". Headline: "Scaling design quality beyond the design team". The visual is a labelled placeholder design-system board for a fictional housing product: a type specimen row ("Regular · Medium · Semibold"), amenity chips (WiFi, Furnished, Available), a booking flow in miniature (Overview, Amenities, Continue, Cancel, Book a visit, Visit confirmed, a calendar month grid, upcoming visits, saved homes), and a share row (Copy link, Share this home). All names, neighbourhoods, dates, and contact details inside the mock-up are fictional placeholders; any email shown uses a .example domain and any phone number is an obvious placeholder.

## §7 Archive of miniature interfaces
The Archive tab shows twenty-seven miniature interface frames in a masonry-like grid, each a dense, fully typeset tiny product screen rather than a screenshot: a workspace payments dashboard with instalments and expense rows; a documentation editor with a file tree, version metadata, and structured-content markup; a board view with columns and task cards; a video editor with exposure, contrast, saturation, temperature, tint, highlight, and shadow sliders plus a timecode ruler; a calendar with session types and meeting rows; a photography-business dashboard with shoots and deliverables; a privacy-assistant chat with suggested questions; an email composer with scheduling; a writing assistant with rewrite, casual, formal, shorten, and expand actions; a plant-care table; a document-intelligence dashboard with suggested questions and actions; an attendance record table; and similar small screens. Each frame is a labelled placeholder region whose inner layout is recreated with real text at 8–12px so it reads as a working interface at miniature scale. Hovering a frame lifts it slightly and reveals an outline; clicking opens an enlarged panel over a dimmed backdrop with a close control. Frames mix light and dark themes, and the blue and apricot accents appear only inside these miniatures.


### Archive frame catalogue (recreate all twenty-seven as labelled miniatures)
1. Workspace payments: sidebar (Projects, Activity, Files, Payments, Profile), instalment rows, overdue badge, expense rows with relative dates, and a "Show more" row.
2. Documentation editor: file tree, structure view, export button, version and viewed/used counters, and a markup preview with line numbers.
3. Board view: pending, in-progress, and done columns with small media cards, tags, avatar stacks, and relative timestamps.
4. Video editor: import control, adjustment sliders with numeric values, filter chips, playback speed options, freeze control, and a timecode ruler.
5. Calendar: month grid, session-type legend, meeting rows with times, and update badges.
6. Photography business dashboard: project overview, shoot calendar, crew assignments, and deliverable counters.
7. Privacy assistant: chat prompt, popular questions, suggested prompts, and a composer.
8. Email composer: to/from/subject fields, scheduling, AI-assist hint, and template suggestions.
9. Writing assistant: story prompt, rewrite/casual/formal/shorten/expand actions, and a continue-writing area.
10. Plant-care table: plant names, types, watering frequency, sunlight, and an add-care-tips row.
11. Document intelligence: questions answered, ready files, detected fields, insights, suggested questions, and suggested actions.
12. Attendance record: employee rows, brand, attendance state, clock-in/out, working hours, overtime, and fine columns with pagination.
13. Housing booking: home card, visit confirmation, calendar picker, saved homes, and share actions.
14. Rent rewards: cashback headline, upcoming rent card, referral row, and progress scale.
15. Design-system board: type specimen, amenity chips, buttons, and form fields.
16. Meeting notes tool: transcript placeholder, question box, and summary bullets.
17. Image utility: upload area, format options, and compression slider.
18. Dither studio: effect grid, palette chips, and preview placeholder.
19. Good-news wall: headline cards, note composer, and drawing placeholder.
20. Score/leaderboard panel: ranked rows, score values, and save control.
21. Workspace switcher: workspace list, invite row, and create-workspace action.
22. Task launcher: search field, category list, and create-new button.
23. Code window: small function snippet, execute button, and explanation panel.
24. Marketplace levels: tier rows with current-level marker.
25. Manual draft: document title, draft badge, author row, and structure outline.
26. Feedback inbox: feedback rows with source tags and triage actions.
27. Analytics summary: channel table, conversion figures as fictional placeholders, and a small chart placeholder.
Each miniature keeps its own internal spacing, hairlines, and micro-type; none of them scrolls independently, and text that would overflow is clipped with ellipsis exactly as a real dense interface would clip it. Frames have varied aspect ratios so the masonry grid feels collected over years rather than templated. A small caption or index may sit under selected frames, but most frames speak for themselves.

### Interaction details worth preserving
- The custom cursor is a small red dot with a trailing ring on fine pointers only; it grows over interactive elements and disappears over the piano keys, where the native pointer returns.
- Hero words scramble individually: hovering one word cycles its glyphs briefly before restoring the word, leaving neighbours untouched.
- Browse tab counts stay visible in every state; the active panel heading repeats the tab name with its count in parentheses.
- Archive enlarge panel traps focus while open, closes on Escape and backdrop click, and returns focus to the frame that opened it.
- Experiment previews follow the cursor with a slight lag and tilt, and never appear on touch devices.
- The footer clock updates every second in a monospace readout; the weather readout is a static fictional placeholder.
- Piano keys map to a visible keyboard row, show note names on press, and the "one more song" control loads a new short melody pattern to follow.

## §8 Experiments
The Experiments tab lists four small tools, each a row or card with a thumbnail placeholder, name, and one-line description: "Minutes — Transcribe your meeting audio and ask questions about what was discussed."; "Magic Wand — Remove backgrounds, convert image formats, and compress images privately in your browser."; "Dither — Apply ASCII, dithering, and other effects to photos and videos in your browser."; "Meanwhile, Somewhere — Explore good news from around the world, collected daily, and leave a note or drawing on a shared wall." Hovering a row reveals its thumbnail preview floating near the cursor; rows are links to .example destinations.

## §8A Motion Table
Timings below reconcile rendered observation first, then measured stylesheet values. Anything not observed is marked not recorded; no duration is invented. Spinner and loading-state transitions inside the booking miniature are excluded as artifacts, as are sub-millisecond no-ops.

| Trigger | Element | Effect | Duration | Easing / delay |
|---|---|---|---|---|
| Page load | Signature strokes (three letters) | Ink line draws itself, stroke by stroke | 420ms, 360ms, 400ms | linear; delays 0ms, 310ms, 620ms |
| Page load | Signature dot | Dot inks in after the strokes | 100ms | linear; delay 1020ms |
| Intro dismissed | Hero canvas | Canvas arrives / settles into place | 320ms | ease-out |
| Intro dismissed | Desk layer | Desk layer moves away | 240ms | delay 300ms |
| Page load | Navigation bar | Slides up into place | 300ms | cubic-bezier(0.25, 0.75, 0.25, 1) |
| Scroll / mode change | Navigation bar | Slides down | 400ms | cubic-bezier(0.2, 0.7, 0.2, 1) |
| Page load | Hero outline strokes | Four outline edges draw in sequence | 80ms each | linear; delays 0ms, 80ms, 160ms, 240ms |
| Page load | Tool row rules | Hairlines grow in | 180ms | linear; small stagger (56ms observed) |
| Route change | Whole page | Outgoing page fades/slides out | 160ms | ease-in |
| Route change | Whole page | Incoming page fades/slides in | 280ms | cubic-bezier(0.2, 0.7, 0.2, 1); delay 40ms |
| Theme switch | Outer shell and content | Theme cross-fade | 380ms | linear |
| Hover | Navigation links, browse tabs, mode links | Colour change | 200ms | ease |
| Hover | Chips inside miniatures | Colour / background change | 150ms | ease |
| State change | Selected days, done states in miniatures | Background colour change | 200–300ms | ease |
| Hover | Sound toggle, booking button states | Opacity and transform | 200ms | ease |
| Open / close | Drawer inside housing miniature | Slides in/out; fades | 300ms transform, 150ms opacity | cubic-bezier(0.32, 0.72, 0, 1) |
| Confirmation | Toast inside housing miniature | Rises and fades in | 600ms transform, 300ms opacity | cubic-bezier(0.25, 0.8, 0.25, 1) |
| Pointer move | Custom cursor inside miniature | Follows with lag; fades | 700ms transform, 500ms opacity | cubic-bezier(0.45, 0, 0.1, 1) |
| Press | Buttons inside miniatures | Press feedback | 220ms | ease-out |
| Idle loop | Tape tracks on rent cover | Continuous horizontal scroll, one reversed | 16000ms and 12000ms | linear, looping |
| Idle loop | Logo pulse on rent cover | Soft glow pulse | 3800ms | linear, looping |
| Idle loop | Rent card track | Card swipe cycle | 12000ms | linear, looping |
| Idle loop | Score counter on rent cover | Counting cycle | 9000ms | linear, looping |
| Tab switch | Experiments panel frame | Frame appears | 460ms | cubic-bezier(0.2, 0.7, 0.2, 1) |
| Tab switch | Experiments panel surface | Surface fades in | 300ms; second layer 250ms | delay 180ms on second layer |
| Hover | Project cover | Background size/position shift | 560ms | cubic-bezier(0.2, 0.7, 0.2, 1) |
| Hover | Links | Underline background sweep | 240ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Reveal | Large panels | Transform settle | 640ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Reveal | Panel content | Opacity / transform with stagger | 320–520ms | delay 160ms |
| Hover | Hero word scramble | Glyph cycling before settling | not recorded | not recorded |
| Press | Piano keys | Key depression and label flash | not recorded | not recorded |
| Open / close | Archive enlarge panel and backdrop | Panel in, backdrop in/out | not recorded | not recorded |

Reduced-motion preferences disable the looping tape, glow, swipe, and counting cycles and make entrances effectively instant.

## §9 Footer and piano game
The footer opens with a giant fluid wordmark of the designer's first name, a line "Designed and built with a design tool, an AI assistant, and procrastination", "All rights reserved", a fictional year, a fictional city name, a live clock readout, and a small weather readout with a flower glyph and temperature. Below, a piano game panel labelled "PIANO" with the range "C4 — D5": a row of playable keys (pointer and keyboard), "One more song" and "Play this song" controls, Play/Pause state, a Score readout, a "Top 3" leaderboard placeholder, and a "Save your score" form with a Save button. Notes sound only after explicit user interaction; the no-audio choice in the intro keeps the game silent. Key presses depress the key and flash its label; the score counts correct notes in sequence.

## Responsive
Desktop layout is a wide canvas with the hero sentence spanning most of the width, case studies in two columns (copy beside mock-up), and the archive in a multi-column masonry grid. Measured breakpoints cluster around 700px, 850px, 900–901px, 1100px, and 1200px, with short-viewport adjustments around 600px and 420px heights. At or below roughly 700px the navigation condenses, browse tabs become a compact select, case studies stack, archive frames go single-column, and the piano keys shrink while staying tappable. Hover-only effects (scramble on hover, floating experiment thumbnails, frame lift) are gated behind hover-capable, fine-pointer media queries; touch devices get tap equivalents. Tablet behaviour between the phone and desktop breakpoints is breakpoint-inferred from the measured queries rather than separately observed, and should simply interpolate the stacking and column counts.

## What does not exist
No pricing page, no services list, no testimonials, no client logo wall, no blog index, no newsletter form, no cookie or consent banner, no chat widget,  no real social feed. The only form-like elements are the piano score save and the fictional forms inside archive miniatures, which do not submit anywhere.

## Build
Build as a single page with semantic landmarks: header navigation, main with hero, browse tabs, case-study, archive, and experiments panels, and a footer containing the piano game. Implement the intro gate, word-scramble hero, tab switching, archive enlarge panel, experiment hover previews, custom cursor, and piano with vanilla scripting and CSS transitions/keyframes matching the motion table. Miniature archive interfaces are static recreations with real text; keep them aria-hidden decorative duplicates where they would overwhelm screen readers, with a short text summary per frame. Placeholder boxes carry visible labels and fixed aspect ratios so layout never shifts as media would load.

## Verify
Check that the intro can be dismissed by Enter, click, and Escape; that tabs switch panels and counts; that archive frames enlarge and close; that experiment rows show previews on hover-capable devices only; that piano keys respond to pointer and keyboard and score updates; that reduced-motion removes looping and entrance motion; that no real brand, person, place, price, or non-.example contact appears anywhere; that the palette uses no more than the seven measured hex values; and that the layout holds at desktop, tablet-inferred, and phone widths without horizontal scrolling.
