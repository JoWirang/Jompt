---
title: Fernloop Work — A Friendlier Day List for Remote Teams
sourceUrl: https://brutask.com/
siteType: Tech & SaaS
author: tole
tags: remote-work, to-do, virtual-office, landing-page, saas
---
# Fernloop Work — A Friendlier Day List for Remote Teams

## Role
You are a senior front-end builder recreating a single-page marketing site for a fictional remote-work product. Build a polished, static, responsive landing page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for the pricing dialog, the tasks/rooms switch, the mobile menu, the testimonial/feature carousel movement, and the FAQ accordion. Do not use a framework, a build step, external fonts, external images, analytics, or a backend.

## Goal
Present Fernloop Work as a calm daily to-do list joined to a lightweight virtual office. A visitor should understand, within the first screen, that small remote teams can plan the day, timebox work, enter named rooms, talk by audio or video, share a screen, and invite guests without asking those guests to create an account. The page must feel warm, plain-spoken, and slightly playful rather than corporate: cream paper, deep green ink, bright leaf green actions, sunny yellow highlights, hand-drawn-feeling zigzags and spirals, rounded white cards, and generous empty space. Every name, person, price, quotation, link, and product claim in this specification is fictional and must be used as written or replaced only with equally fictional material.

## Rules
- Build one page only. Navigation items may point to in-page anchors or to fictional `.example` addresses; they must not open a real service.
- Use labelled placeholder boxes for every illustration, portrait, logo mark, icon, and product screenshot. A placeholder is a visible box with a short label such as “Placeholder: room floor illustration”; never hot-link media and never leave an empty image frame.
- Do not add a cookie banner, consent dialog, chat widget, newsletter pop-up, countdown, fake notification, or social-proof toast. The only dialog on the page is the pricing dialog described below, opened deliberately from the Pricing control.
- Keep the fictional brand name Fernloop Work throughout. Do not introduce real companies, real calendar products, real social networks, or real people.
- Links use `https://fernloop.example/` paths and email uses `hello@fernloop.example`. Buttons that would start a trial may link to `https://fernloop.example/start`.
- Motion must match the measured timings in §8A. Where a timing is marked “not recorded”, do not invent a duration; either omit that motion or make the state change immediate.
- Respect `prefers-reduced-motion`: stop the rotating decorative marks and the long carousel travel, and make dialog, menu, and accordion changes immediate.
- Keep focus visible, keep dialog focus trapped while it is open, return focus to the Pricing control on close, and make the switch, accordion, and menu operable by keyboard with correct expanded/selected states.
- Copy must stay short and human. Avoid jargon about synergy, disruption, or enterprise transformation.

# Replica Specification

## §1 Palette and type
Use only these measured colours, plus ordinary black/white described in words where a neutral is unavoidable:
- Warm paper background: `#fefefa` — the page ground and header ground.
- Soft cream panel: `#f5f4ef` — alternating section wash and quiet card backing.
- Deep green ink: `#091610` — headings, body text, footer text, and outlines where a near-black green is needed.
- Forest green: `#286251` — secondary headings, footer accents, selected switch text, and deep decorative shapes.
- Leaf green action: `#0eb770` — primary buttons, ticks, selected states, focus-adjacent accents, and small positive marks.
- Sunny yellow: `#f8db5e` — zigzag decoration, highlight strokes, star marks, and the warm accent behind the hero switch.
- Clear sky blue: `#2786e5` — sparse secondary decoration only, such as one zigzag or a small star; do not turn the page blue.

Do not add gradients as a substitute for the flat colour fields. Shadows, when needed, are soft, low, and neutral grey described in words; cards mostly separate by white fill, cream ground, and a hairline border rather than by heavy shadow.

Typography is by character, not by named family. Headings use a geometric, rounded-feeling humanist sans with sturdy bold and extra-bold weights, tight line-height, and slightly compressed letter spacing at large sizes. Body copy uses a clean neutral sans in regular and medium weights, comfortable at small sizes, with semibold reserved for labels and buttons. The hero headline is very large on desktop, roughly sixty-eight to seventy-two pixels, stepping down through the high-forties on smaller screens. Section headings sit around forty-four to fifty pixels on desktop and around thirty-two to thirty-six on mobile. Card titles are about twenty to twenty-four pixels. Body text is mainly fourteen to eighteen pixels, with fourteen used for dense footer and helper copy and sixteen to eighteen for lead paragraphs. Buttons are sixteen pixels, medium weight. Eyebrows and switch labels are small, semibold, and sentence case rather than shouted capitals.

Layout rhythm: a centred container no wider than about 1200 pixels with fifteen-pixel side padding. Sections breathe with roughly seventy-two to one-hundred-and-ten pixels of vertical padding on desktop and forty-eight to sixty-four on mobile. Cards use twelve-to-eighteen-pixel corner radii; primary buttons are much squarer, about four pixels, with wide horizontal padding. Pills and the switch track are fully rounded. Decorative zigzags, spirals, stars, and binocular-like doodles sit at section edges and must never cover text.

## §2 Header
A slim header sits at the top on the warm paper ground, about twenty pixels of vertical padding, with three zones. Left: a small placeholder logo box labelled “Placeholder: Fernloop leaf logo” beside the word Fernloop in deep green. Centre or right-of-centre: text links “About”, “Rooms”, “Pricing”, and “Notes”. “Rooms” carries a tiny leaf-green tag pill reading “new”. “Pricing” is a button, not a link, because it opens the pricing dialog. Far right: a quiet “Log in” link and an outlined pill button “Start free” with transparent fill, deep-green text, and a thin border; on hover its background and text colour cross-fade over 400 ms with ease.

On scroll the header becomes sticky with a compact state: background and vertical position change over 400 ms ease, and the logo mark fades through opacity and visibility over 300 ms ease. Keep this subtle; the header must not jump the page content. On narrow screens the centre links collapse behind a hamburger control at the right. The hamburger is three deep-green lines; when opened, the lines transform over 300 ms ease and the navigation panel slides/fades in with transform and stacking change over 400 ms ease. The mobile panel lists About, Rooms, Pricing, Notes, and Log in in large tap targets, then a full-width leaf-green “Start free” button. Closing returns the panel immediately if reduced motion is preferred.

## §3 Pricing dialog
Clicking Pricing opens a centred modal over a dimmed page. The overlay is a translucent dark wash; the card is white, rounded at about eighteen pixels, padded generously, and no wider than roughly six-hundred-and-forty pixels. Heading: “Pay as you grow”. Body copy, fictional and exact in spirit: “Fernloop starts at $18 a month for a team of twelve, with four room floors and unlimited guest visits. Each extra teammate adds $3 a month.” Three tick rows follow, each with a leaf-green tick placeholder: “Twelve teammates included”, “Four room floors”, and “Guests join by link, no account needed”. A leaf-green primary button reads “Start free”; beneath it a quiet text button reads “See full plans”.

The dialog fades and becomes visible over 400 ms ease-out, and closes the same way. A round close button sits at the card’s top-right with an × drawn in text or CSS. Escape closes it, clicking the dimmed area outside the card closes it, and focus is trapped inside while open. On mobile the card nearly fills the width with sixteen-pixel margins and the tick rows stack with comfortable spacing. Do not auto-open this dialog on load, on scroll, on exit intent, or after a timer.

## §4 Hero
The hero is centred text on warm paper, with a small spiral doodle placeholder near the top and zigzag placeholders flanking the headline on wide screens. A compact pill above the headline reads “Simple to-do · Virtual office · No micromanagement”. The headline reads “Making remote days more human!” with the word “human” underlined by a hand-drawn sunny-yellow stroke. The lead paragraph reads: “Fernloop is the simplest daily list for small remote teams — plan the morning, timebox the work, then step into a room and talk like you share a hallway.”

Two actions sit below: a leaf-green primary button “Get started” linking to `https://fernloop.example/start`, and a plain text button “Watch the tour” with a small circular play placeholder. Under the actions, a reassurance line in small grey-green text reads “Free for tiny teams · No card to begin · Cancel whenever”.

Below the copy sits the product switch described in §5, then a wide placeholder panel labelled “Placeholder: Fernloop day list and room floor preview”. The panel is white with a twelve-pixel radius, a hairline border, and inside it a simple drawn mock made of divs: three task rows with tick circles on the left, and three room tiles labelled “Focus”, “Studio”, and “Tea break” on the right. Keep the mock abstract; do not fake a detailed screenshot.

## §5 Tasks / Rooms switch
Directly under the hero actions, place a fully rounded switch track on a cream backing with two options: “Tasks” and “Rooms”. A sliding thumb sits behind the selected label; the thumb background changes over 400 ms ease and the label colour follows over 400 ms ease. Selecting “Tasks” shows three short steps in a row: “Write the day list”, “Timebox and prioritise”, and “Tick things off”. Selecting “Rooms” swaps the steps to “Step onto a floor”, “Join a room”, and “Talk, share, decide”, and changes the preview panel emphasis from the task rows to the room tiles. The swap of step text itself is immediate; its fade timing is not recorded, so do not add an invented fade. The switch must be two real buttons with `aria-pressed`, or a tab pattern with arrow-key support.

Two small rotating decorative marks flank this area on desktop — star/asterisk-like placeholders in leaf green and sunny yellow. Each rotates a full turn over 1000 ms, linear, repeating indefinitely. They are decoration only, hidden from assistive technology, and they stop under reduced motion. On mobile only one mark shows, smaller, and it must not overlap the switch.

## §6 Rooms explainer
A two-column section on the soft cream panel. Left column: eyebrow “Rooms”, heading “Less like a tool, more like your office”, and copy: “Walk between floors, knock on a room, and start talking by audio or video. Share your screen with everyone inside, or send the room link to a client — guests step in without creating an account.” A leaf-green button reads “Explore rooms” and links to `https://fernloop.example/rooms`. Right column: a tall placeholder box labelled “Placeholder: illustrated office floors with named rooms”, with three small room chips overlaid in HTML: “Focus — 3 people”, “Studio — empty”, and “Tea break — 5 people”. Chips are white pills with deep-green text and a leaf-green presence dot. Chip entrance motion is not recorded; render them statically.

Under the columns, a centred line reads “Stay connected all day, without another meeting about meetings.” followed by three short phrases separated by dots: “Morning stand-up in the hallway”, “Quick questions without a thread”, and “Break-time hangouts that actually happen”.

## §7 Moving strip
Between the rooms explainer and the feature grid, place a full-width moving strip of short phrases on a forest-green band with cream text: “Write it down”, “Timebox it”, “Step into a room”, “Share your screen”, “Invite a guest”, “Tick it off”, repeated enough to fill the width twice. The strip travels horizontally by transform over 4000 ms linear per cycle, looping seamlessly; this long, slow travel is the page’s signature ambient motion. Pause it on hover and on keyboard focus within, and stop it entirely under reduced motion, showing a static centred row instead. Text in the strip is decorative repetition of ideas already stated, so hide the duplicated copy from assistive technology.

## §8 Feature grid — “Fernloop is different”
Section heading: “Fernloop is different”. Lead: “Most task tools stare at project charts. Fernloop looks after the person’s day first, and the team’s week takes care of itself.” Six white cards in a three-by-two grid on desktop, two columns on tablet, one column on mobile. Each card has a centred icon placeholder at the top, a title, and two lines of copy. Cards have a twelve-pixel radius, a minimum height around two-hundred-and-seventy pixels on desktop, and generous top padding so the icon breathes. Card hover lift timing is not recorded; keep cards static on hover apart from a border-colour change with no invented duration, or omit hover change entirely.

The six cards, in order:
1. “Add tasks” — “Write the day’s tasks in plain words and tick each one off as you finish.”
2. “Time boxing” — “Give every task a honest block of time, so the day has a shape.”
3. “Prioritisation” — “Pull the important things to the top and do them before the noise.”
4. “Video calls” — “Hop into a room, present your screen, and bring guests along by link.”
5. “Calendar, connected” — “See the day’s meetings beside the list and answer invites without leaving.”
6. “Virtual office” — “Drift between floors and rooms for the small conversations that unblock work.”

Below the grid, two quiet text links sit side by side: “Learn about tasks” and “Learn about rooms”, each with a small arrow. Their underline or colour change uses the general link timing of 200 ms; do not add arrows that slide by an invented distance.

## §9 Managers and pricing summary
A centred section on warm paper. Heading: “Add members, assign managers, and supervise lightly”. Copy: “Invite the whole team by link or email. Managers see who is overloaded and who has room to help, without turning the day list into surveillance.” Three small stat blocks follow: “12 teammates included”, “4 room floors”, and “Unlimited guest visits”, each with a large forest-green numeral or word and a small label. A leaf-green button reads “Get started”.

Then a pricing summary card on the cream panel: heading “Pay as you grow”, copy “We would love to give Fernloop away, but good things carry a price tag. Plans start at $18 for twelve teammates, then $3 per extra teammate.”, and an outlined button “See plans” that opens the same pricing dialog as the header. Do not show a comparison table, annual/monthly toggle, or currency switcher; none exists on this page.

## §10 Testimonial tip
A single centred testimonial card, white on cream, radius about eighteen pixels, with a star doodle placeholder at one corner and a binocular doodle placeholder at the other. Eyebrow: “A tip for using Fernloop”. Quote: “Bring the whole team in with one invite link and ask everyone to write their tasks before the day begins. We meet in a room, call out the list, and by evening we are back together ticking things off and writing tomorrow’s.” Attribution: a circular portrait placeholder labelled “Placeholder: portrait of Mara Ellison”, then “Mara Ellison” in semibold and “Operations lead, Northwind Studio” in small grey-green text. Both person and studio are fictional. There is no carousel of testimonials, no star rating row, and no company logo wall.

## §11 FAQ accordion
Heading: “Questions, answered”. Eight questions in a single column, each a full-width row with the question in semibold deep green, a plus/minus indicator at the right, and a hairline divider. Only one answer opens at a time. Opening animates the answer region’s height from closed to its natural height using a slide-down keyframe of 700 ms; the indicator rotates with the general 300 ms ease used by accordion headers. Closing reverses without a separate invented duration — reuse the same height transition of 300 ms ease for height and opacity where a transition is needed. Answers are two or three plain sentences each.

Questions and answer gist:
1. “How is Fernloop useful for me?” — a calmer day list, honest timeboxes, and rooms for quick talk.
2. “How is Fernloop different from other tools?” — person-first days rather than project charts.
3. “How do I get the most out of Fernloop?” — write tasks before the day, meet briefly in a room, review in the evening.
4. “What happens when I connect my calendar?” — meetings sit beside tasks; invites can be answered in place.
5. “How do I connect my calendar?” — one fictional settings path, no real provider named.
6. “How are rooms useful?” — floors and named rooms replace scattered call links.
7. “How do I enter a room?” — pick a floor, choose a room, allow microphone and camera when asked.
8. “How do I share a room with guests?” — copy the room link; guests join without an account.

## §12 Footer
Footer on warm paper with a hairline top border, about forty-eight pixels of top padding. Left: logo placeholder and the line “Fernloop is the simplest to-do list for small remote teams who want calmer, more productive days.” Centre columns: “Product” with Rooms, Pricing, Notes; “Company” with About, Contact, Careers; “Legal” with Terms, Privacy, Refunds. All links point to `https://fernloop.example/` paths. Right: three circular social placeholder boxes labelled “Placeholder: social icon” with accessible names “Fernloop on a social network” style labels kept generic, plus the email `hello@fernloop.example`. Footer link colour changes over 400 ms ease; social circles change over 300 ms ease. Bottom row: “© Fernloop Work 2026. All rights reserved.” and “Made for small teams everywhere.”

## §8A Motion Table
Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals, then impression. Anything not observed is written as not recorded and must not be given an invented duration.

| Element / trigger | Effect | Duration | Easing | Source |
|---|---|---|---|---|
| Decorative star marks beside switch, on load | Full rotation, repeating indefinitely | 1000 ms | linear | Rendered, both viewports |
| Moving phrase strip, ambient | Horizontal transform travel, looping | 4000 ms | linear | Rendered, both viewports |
| Switch thumb and label, on select | Background-colour change | 400 ms | ease | Rendered |
| Primary and outlined buttons, on hover | Background-colour and text-colour change | 400 ms | ease | Rendered |
| Header, on scroll to sticky state | Background-colour and transform change | 400 ms | ease | Rendered |
| Header logo, on scroll state change | Opacity and visibility change | 300 ms | ease | Rendered |
| Pricing dialog, open and close | Opacity and visibility change | 400 ms | ease-out | Rendered |
| Mobile navigation panel, open | Transform and stacking-order change | 400 ms | ease | Rendered, mobile |
| Hamburger lines, toggle | Transform change | 300 ms | ease | Rendered, mobile |
| General text links, hover | Colour/underline change | 200 ms | not recorded | Measured stylesheet |
| Plain buttons without the primary class, hover | General state change | 300 ms | ease | Measured stylesheet |
| Play button and footer links, hover | General state change | 400 ms | ease | Measured stylesheet |
| FAQ answer, open | Height slide-down keyframe | 700 ms | not recorded | Measured stylesheet |
| FAQ answer region, height/opacity transition | Height and opacity change | 300 ms | ease | Measured stylesheet |
| Carousel/gallery item movement, if a gallery is added | Transform change | 250 ms | not recorded | Measured stylesheet; no gallery required |
| Lazy placeholder fade, if used | Opacity change | 600 ms | not recorded | Measured stylesheet; optional |
| Hero headline and lead entrance | Any rise or fade | not recorded | not recorded | Not observed; render statically |
| Feature card hover lift | Transform or shadow change | not recorded | not recorded | Not observed; keep static |
| Room chips entrance | Any stagger or pop | not recorded | not recorded | Not observed; render statically |
| Switch step-text swap | Fade or slide of step labels | not recorded | not recorded | Not observed; swap immediately |
| Testimonial change | Any rotation or fade | not recorded | not recorded | Single static testimonial only |
| Scroll-reveal for sections | Any reveal on scroll | not recorded | not recorded | Not observed; do not add |

No loader, spinner, skeleton screen, or consent artifact is part of the design. The rotating marks are decorative stars, not loading indicators, and must be labelled as decoration in code comments so nobody “fixes” them into a spinner.

## Responsive
Two rendered viewports anchor this specification: a wide desktop around 1440×900 and a narrow phone around 390×844. Intermediate widths are inferred from measured breakpoints, not separately rendered, so treat tablet behaviour as a careful interpolation rather than a verified layout. Measured breakpoint bands cluster at about 767 pixels for the main mobile switch, about 990 pixels for mid-size adjustments, and about 1200–1400 pixels for container and decoration tuning.

Desktop: container about 1200 pixels, hero headline at full size with flanking zigzags, switch steps in three columns, rooms section in two columns, feature grid three across, footer in columns. Mobile at or below roughly 767 pixels: single column throughout, headline in the high-thirties to mid-forties, zigzags reduced or hidden, switch full width with steps stacked, rooms illustration below its copy, feature cards one across with smaller top padding, FAQ rows with larger tap targets, footer stacked with social circles in a row. The pricing dialog keeps sixteen-pixel side margins on mobile. The moving strip keeps its 4000 ms travel on both viewports but shows fewer phrases at once on mobile. Decorative marks shrink and never overlap text. Nothing may scroll horizontally at 390 pixels wide; test the switch, dialog, and strip especially.

## What does not exist
There is no pricing comparison table, no monthly/annual toggle, no currency selector, no free-trial countdown, no logo wall, no star-rating row, no testimonial carousel, no blog grid on this page, no newsletter form, no chat widget, no cookie or consent banner, no dark mode, no language switcher, no search box, no video player beyond the “Watch the tour” text button, and no real screenshot. Do not invent any of these to fill space. There is also no scroll-reveal choreography, parallax, cursor follower, or page-transition effect; the page’s character comes from flat colour, doodles, the rotating stars, and the slow moving strip.

## Build
Create a single HTML file with embedded CSS in the head and a small script at the end of the body, or three plain files if the host prefers; either way there is no build step. Structure: header, main with hero, switch, rooms, moving strip, features, managers/pricing summary, testimonial, FAQ, then footer, then the pricing dialog markup. Use CSS custom properties for the seven palette colours. Draw zigzags, spirals, stars, ticks, and the headline underline with inline SVG or CSS shapes inside labelled placeholder boxes where they stand in for artwork; keep them decorative with `aria-hidden`. The moving strip duplicates its phrase list once for a seamless loop and pauses on hover/focus. JavaScript responsibilities, in order: pricing dialog open/close with focus trap and Escape; switch selection swapping step text and preview emphasis; mobile menu toggle; FAQ accordion with one open at a time; sticky header class on scroll. No other script behaviour is required. All links use `https://fernloop.example/` paths; the only email shown is `hello@fernloop.example`.

## Verify
Before calling the page done, check each item and fix failures rather than describing them away:
- At desktop width the hero, switch, rooms columns, six-card grid, testimonial, FAQ, and footer match the sections above, with no horizontal scrolling.
- At about 390 pixels wide every section stacks, the hamburger opens and closes the menu, and the pricing dialog fits with margins.
- Pricing opens the dialog from both the header and the pricing summary; Escape, the close button, and an outside click all close it; focus returns to the opener.
- The switch changes steps and preview emphasis, works by keyboard, and its thumb/label colour change takes 400 ms.
- The decorative stars rotate at 1000 ms linear and the phrase strip travels at 4000 ms linear; both stop under reduced motion.
- Buttons cross-fade at 400 ms, the dialog at 400 ms ease-out, the FAQ opens with the 700 ms slide-down, and nothing marked “not recorded” has been given an invented animation.
- Every image-like element is a labelled placeholder box; there are no external requests, no real brand names, no real people, and no links outside the fictional example domain.
- Colour use stays within the seven measured palette values plus plain black/white neutrals described in words.
- Headings form a sensible outline, interactive elements have accessible names and visible focus, and the page is fully usable with JavaScript disabled except for the dialog, switch swap, menu, and accordion.
