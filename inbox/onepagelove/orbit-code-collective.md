---
title: Orbit Code Collective
sourceUrl: https://www.joinflowparty.com/on-demand
siteType: Education
author: tole
tags: creative-coding, on-demand-course, curriculum, tutors, dark-neon
---

# Orbit Code Collective

## Role

You are a front-end developer building Orbit Code Collective, a fictional single-page site for an on-demand creative-coding course. The page is one long, dark, neon-accented sales page: a logo with a lime menu tab whose overlay lists community and programme links; a bold hero over a dark earth-and-space visual with spaced programme lettering and weekly-hours figures; a course-overview paragraph; four tutor profiles with portrait cards and discipline labels; a four-month curriculum of eight numbered lesson rows per month; a pricing section with two plans; a breakdown section covering live classes, feedback, class chat, and a certificate; a fifteen-question FAQ; and a closing enrolment band with a footer. Build only this page. Add no blog, no dashboard, no lesson player, no checkout, and no other route.

## Goal

One self-contained page that feels like a late-night transmission from orbit: black and deep-space grounds, lime green, electric violet-blue, hot pink, orange, and white accents, bright colour bands as section dividers, extra-bold condensed-looking display lettering with widely spaced capitals, italic serif-like emphasis words inside otherwise plain sans body text, pill buttons with hairline outlines, bordered lesson rows, and dark panels with neon headings. All course names, tutor names, lesson titles, prices, and copy in this prompt are fictional stand-ins; use them exactly as written and invent no real-world equivalents. Motion is exact only where rendered capture or measured stylesheet values prove it — the two button hovers and the question-row padding shift below — and everything else rests settled or changes plainly. Load nothing external and play no audio.

## Rules

- Use only the fictional programme name, tutor names, lesson titles, prices, and copy written in this prompt. No real brand, person, school, or platform name appears anywhere in the build.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@orbitcodecollective.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: tutor portrait".
- The enrolment panel is static and inert: render its fields as labelled, disabled-looking inputs with no form element, no submission, and no validation. Enrol actions are static links to .example addresses; there is no payment flow.
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- Motion follows the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing — in particular, never invent a timing for the opening colour bands, the rotating earth visual, pinned scroll sections, or the menu overlay.
- Respect reduced-motion preferences: show every section settled at once, hold the hero visual still, and make hovers change instantly.

# Replica Specification

## §1 Palette and type

Measured palette, at most seven values, used for the whole build:

- `#000000` — the main page ground and the darkest panels.
- `#121212` — raised dark panels, tutor cards, and pricing cards.
- `#252532` — deep-space blue-grey for secondary panels and the hero gradient's lower stop.
- `#FFFFFF` — primary text on dark grounds and hairline outlines.
- `#bfff0a` — lime green: the menu tab, primary enrol buttons, lesson numbers, and key figures.
- `#5546ff` — electric violet-blue: one colour band, curriculum accents, and link hovers.
- `#fd49b5` — hot pink: one colour band, tutor discipline labels, and FAQ accents.

A warm orange accent also appears in the observed design for small highlights; no measured value for it is carried into this prompt, so use the named colour orange as a stand-in and do not present it as measured. Bright full-width colour bands in lime, violet-blue, pink, and orange separate the major sections and echo the opening sequence; they are flat colour, never gradients, except inside the hero visual panel.

Typography by character only, never by name. Display lettering is extra-bold and condensed-looking, set in capitals with wide letter-spacing for the programme name, section titles, and month labels, at very large sizes in the hero. Emphasis words inside headings switch to an italic serif-like face at a similar size, creating a deliberate clash. Body text is a plain neutral sans at regular weight, comfortable line height, white or slightly dimmed white on dark. Tutor names are large display capitals; discipline labels are small spaced capitals in pink or lime. Lesson rows pair a small lime number with a medium-weight sans title. Buttons are small spaced capitals inside fully rounded pills. Corners are mostly square on panels and cards; only buttons, the menu tab, and small badges are fully rounded.

## Header and menu

A slim top bar sits over the hero: at the left, a placeholder logo panel labelled "Placeholder: Orbit Code Collective logo" beside a small badge reading "On demand"; at the right, a lime pill-shaped menu tab labelled "Menu". Activating the tab opens a full-screen dark overlay with large display-capital links — "Who we are", "What we do", "Events", "Challenges", "Tutors", "Curriculum", "Pricing", "Questions" — plus a close control. The overlay's opening timing was not recorded, so show and hide it plainly with no invented duration; its links are in-page anchors or .example addresses and navigate nowhere real. The menu tab itself is an outlined pill whose colours invert on hover at the measured two-hundred-millisecond timing in the motion table. The header does not shrink, hide, or change colour on scroll in this build; no such behaviour was recorded.

## Hero

The hero fills the first viewport over a dark earth-and-space visual: a static placeholder panel labelled "Placeholder: earth from orbit, dark space backdrop" rendered as a deep gradient from black through the blue-grey panel colour, with a soft circular glow suggesting the planet's limb. On the reference page this visual slowly rotates; its timing was not recorded, so here it rests still. Across the top of the hero, the programme name "ORBIT CODE COLLECTIVE" is set in widely spaced display capitals. The single top heading reads "Learn creative coding at your own pace", with "creative coding" in the italic serif-like emphasis face and lime. A short supporting line follows: "Four tutors, four months, one small cohort — recorded lessons you keep, with live sessions while you learn." Beneath it, a row of figures in lime display type: "2 hours a week", "8 hours per tutor", "32 hours total", "4 months". A lime pill button labelled "Enrol now" and an outlined pill labelled "See the curriculum" sit below the figures; both are static links, the first to an .example address, the second to the curriculum anchor. The enrol button's background shifts on hover at the measured four-hundred-millisecond timing; the outlined pill inverts at two hundred milliseconds.

## Course overview

A black section with a short heading, "A course built like a crew", and one overview paragraph: "Orbit Code Collective pairs recorded, watch-anytime lessons with a small live cohort, so you can learn generative art, real-time 3D, shaders, and interactive type from working practitioners — then get your work seen, critiqued, and finished. Places are capped at twenty-four so every project gets real feedback, and live sessions run on Tuesday and Thursday evenings." A row of four small stat blocks repeats the shape of the course: "24 places", "4 tutors", "32 lessons", "2 live sessions weekly". No logos, press quotes, or partner marks appear here.

## Tutors

A section headed "Meet your tutors" with four profile cards in a row on desktop. Each card holds a portrait placeholder panel, the tutor's name in display capitals, a discipline label in spaced pink or lime capitals, and two sentences of biography. The four fictional tutors, in order:

1. **Mara Venn** — Generative Systems. "Mara builds drawing machines and plotter art from code, and teaches the maths of randomness, noise, and emergence without the headache. Her month turns sketches into systems you can tune like instruments."
2. **Tomas Ibarra** — Real-Time 3D. "Tomas makes browser-based 3D scenes for music and fashion clients, all light, fog, and camera moves. His month covers scene craft, materials, and making heavy scenes run smoothly anywhere."
3. **June Okafor** — Shaders and Colour. "June writes fragment shaders the way other people write poems — short, dense, and full of colour. Her month goes from your first gradient to feedback loops and post-processing."
4. **Felix Arnaud** — Interactive Typography. "Felix sets type that reacts: headlines that stretch, scatter, and sing back at the cursor. His month treats letters as particles, physics bodies, and musical notation."

Portraits are placeholder panels labelled "Placeholder: tutor portrait" with the tutor's name as the text alternative; no real photograph or likeness is used.

## Curriculum

A section headed "Four months, thirty-two lessons". Four month blocks follow, one per tutor, each introduced by a spaced-capital month label in that tutor's accent colour — "Month one — Mara Venn", and so on — and containing eight numbered lesson rows. Each row is a bordered strip with a lime number, the lesson title, and a small duration label. Hovering a row shifts its horizontal padding at the measured two-hundred-millisecond timing in the motion table; rows are not links and open nothing. The fictional lessons:

**Month one — Generative Systems:** 1. "Randomness with intent" (45 min); 2. "Noise fields and flow" (50 min); 3. "Agents that draw" (55 min); 4. "Grids, tiles, and rhythm" (40 min); 5. "Colour systems from code" (45 min); 6. "Plotters and print output" (50 min); 7. "Seeds, editions, and series" (40 min); 8. "Your first generative series" (60 min).

**Month two — Real-Time 3D:** 1. "Scenes, cameras, light" (50 min); 2. "Materials that feel real" (55 min); 3. "Fog, depth, and mood" (40 min); 4. "Loading and lighting models" (50 min); 5. "Camera choreography" (45 min); 6. "Particles in three dimensions" (55 min); 7. "Performance without tears" (45 min); 8. "A scene worth sharing" (60 min).

**Month three — Shaders and Colour:** 1. "Your first fragment" (40 min); 2. "Gradients and distance fields" (50 min); 3. "Patterns from maths" (50 min); 4. "Feedback and trails" (55 min); 5. "Noise, the shader way" (45 min); 6. "Post-processing passes" (50 min); 7. "Shaders on real geometry" (55 min); 8. "A shader sketchbook" (60 min).

**Month four — Interactive Typography:** 1. "Type as material" (40 min); 2. "Letters as particles" (50 min); 3. "Physics for headlines" (55 min); 4. "Cursor choreography" (45 min); 5. "Variable fonts in motion" (50 min); 6. "Sound-reactive type" (50 min); 7. "Posters that move" (45 min); 8. "Your interactive poster" (60 min).

## Pricing

A section headed "Two ways in" with two pricing cards side by side on dark panels. The first, "Recordings only", is priced at "$240" one time, and lists: all thirty-two recorded lessons, downloadable project files, lifetime access to recordings, and a completion certificate. The second, "All access", is priced at "$880" one time or "$295 a month for three months", is marked with a lime "Cohort" badge, and lists everything in Recordings only plus: Tuesday and Thursday live sessions, weekly project feedback, the private class chat, and a capped cohort of twenty-four places. Each card ends with an enrol pill button — lime filled on All access, outlined on Recordings only — linking to an .example address, with the measured hover timings from the motion table. A small note under the cards reads: "Prices in US dollars. Enrolment is handled off this page; nothing is charged here." No countdown, discount strike-through, or seat counter appears.

## Breakdown

A section headed "How the course runs" with four feature blocks, each with a placeholder image panel, a neon heading, and two sentences:

- **Live classes** — "Twice a week the cohort meets live with that month's tutor to build, break, and rebuild the week's ideas together. Every session is recorded for anyone in another timezone."
- **Live feedback** — "Bring work in progress and leave with specific, kind, usable critique. Tutors review projects on screen so the whole cohort learns from each piece."
- **Class chat** — "A private chat runs for the whole four months: questions, works in progress, resource drops, and the occasional group challenge. Tutors drop in on weekdays."
- **Certificate** — "Finish the four monthly projects and receive a signed certificate of completion, plus a place in the cohort showcase page."

## FAQ

A section headed "Got a question?" with fifteen question rows in the same bordered style as the lesson rows, each row showing the question in medium sans with a small plus mark, and hovering a row shifts its horizontal padding at the measured two-hundred-millisecond timing. Answers are shown expanded beneath each question in this build — no accordion timing was recorded, so nothing collapses or animates open. The fifteen fictional questions and short answers:

1. "Do I need to code already?" — "Basic JavaScript helps; the first month includes a gentle refresher, and every lesson ships with commented starter files."
2. "How much time does it take each week?" — "About two hours of lessons, plus whatever you spend playing. Most students give it three to five hours."
3. "Are the live sessions recorded?" — "Yes, every live session is recorded and added to your library within a day."
4. "What timezone are live sessions in?" — "Evenings, Central European Time, on Tuesdays and Thursdays. Recordings cover everyone else."
5. "How long do I keep access?" — "Recordings and project files are yours for life. The class chat stays open for the four cohort months."
6. "What software do I need?" — "A modern browser and a code editor. Everything runs on free tools; no paid licences are required."
7. "Is there a certificate?" — "Yes — complete the four monthly projects and you receive a signed certificate and a showcase listing."
8. "How big is the cohort?" — "All-access places are capped at twenty-four so feedback stays personal."
9. "Can I pay in instalments?" — "All access can be split into three monthly payments of $295. Recordings only is a single payment."
10. "What if I fall behind?" — "Lessons never expire, and tutors recap each month live. Falling behind a week is normal and fine."
11. "Do you review my portfolio?" — "Live feedback covers course projects; the final month includes one portfolio-focused review session."
12. "Is this course for designers or developers?" — "Both. Designers get code confidence; developers get composition, colour, and type."
13. "Can my employer pay?" — "Yes, invoices are available for employer reimbursement; write to hello@orbitcodecollective.example."
14. "What is the refund policy?" — "Full refund before the cohort starts, and a pro-rated refund through the first month."
15. "When does the next cohort start?" — "Cohorts start each season; join the list on this page and we will write with dates."

## Closing band and footer

A closing band in lime with black display capitals: "Your seat in orbit is waiting", one line — "Join the list for the next cohort, or start with the recordings today." — and a static enrolment panel: labelled, inert fields for name and email rendered without a form element, and a black pill button labelled "Join the list" linking to an .example address. Nothing typed there is sent anywhere. The footer is black with the placeholder logo, columns of anchor links (Tutors, Curriculum, Pricing, Questions), small social placeholder marks, the contact address hello@orbitcodecollective.example, and the line "© 2026 Orbit Code Collective. A fictional course page." No real credits, partners, or social accounts appear.

## §8A Motion Table

Rendered capture was taken of this page only, at desktop 1440 by 900 and mobile 390 by 844. The desktop capture recorded 236 animation events (182 started, 54 cancelled) on a page 25,754 pixels tall, and the mobile capture recorded 55 events (37 started, 18 cancelled) on a page 17,869 pixels tall, with no errors in either capture and the final address unchanged in both. Every started event was a CSS transition: the outlined pill's colour and background, the enrol button's background, and question-row horizontal padding. A handful of fractional durations (roughly 14 to 185 milliseconds) are interrupted transitions reversing mid-flight during hover passes; they are not separate effects and nothing is built for them. The opening colour-band sequence, the rotating earth visual, pinned or transforming scroll sections, and the menu overlay produced no timed events in capture and carry no measured timing in the fetched files, so they are not recorded and are rendered settled or plain. Consent controls were never clicked in either capture and no consent element is built. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover / focus | Outlined pill buttons and menu tab | Text colour and background colour invert together; caught repeatedly in desktop capture and in mobile capture | 200 ms | ease |
| Hover / focus | Enrol / buy button | Background colour shifts; caught in both captures | 400 ms | ease |
| Hover | Lesson and FAQ question rows | Horizontal padding shifts, nudging the row content inward; caught across many rows in both captures | 200 ms | ease |
| Load | Opening colour bands | Bright full-width bands sweep the screen as an intro sequence on the reference page; no timing recorded, so this build opens directly on the settled hero with static colour-band dividers | not recorded | not recorded |
| Continuous | Hero earth visual | The earth-and-space backdrop slowly rotates on the reference page; no timing recorded, so the placeholder panel rests still | not recorded | not recorded |
| Scroll | Course sections | Some sections pin or transform while scrolling on the reference page; no timing recorded, so sections here scroll plainly in document order | not recorded | not recorded |
| Click | Menu overlay | The lime menu tab opens a full-screen link overlay; no timing recorded, so it shows and hides plainly | not recorded | not recorded |
| Click | FAQ rows | Answers rest expanded in this build; no accordion timing recorded | not recorded | not recorded |
| Submit | Enrolment panel | Inert by design: no form element, nothing is sent, no timing applies | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured, and the fetched stylesheet carries breakpoint tiers at max-width 991, 767, and 479 pixels, plus a min-width 768 rule. The detailed layout inside those tiers was not separately verified, so the following stacking is a disclosed stand-in built on those tiers: below the tablet tier the four tutor cards step from four columns to two, the pricing cards and breakdown blocks stack, and the hero figures wrap two by two; below the phone tier tutor cards, month blocks, and feature blocks form a single column, the spaced programme lettering shrinks to fit one or two lines, and lesson rows keep number, title, and duration on one line by truncating nothing — the duration label drops below the title only on the narrowest screens. The menu tab stays reachable at the top right at every width, and the overlay links remain large tap targets. Nothing may scroll horizontally at 390 pixels wide, every control stays keyboard reachable with a visible focus outline, and hover-only padding shifts must never be the only signal that a row exists.

## What does not exist

- No consent or cookie banner, popup, newsletter prompt, award badge, or chat widget anywhere.
- No working enrolment form, checkout, payment, account, sign-in, or lesson player; the enrolment panel is inert and enrol buttons are static .example links.
- No real programme, tutor, lesson, price, partner, credit, or social account; fictional names and placeholder panels only.
- No opening band animation, rotating earth video, pinned scroll transforms, or animated menu overlay; those timings were not recorded and the elements rest settled or plain.
- No accordion FAQ, countdown timer, seat counter, discount strike-through, testimonials, press logos, or blog.
- No audio, autoplay media, canvas artwork, or external media of any kind; the hero visual is a static placeholder panel.
- No second page: menu and footer links are anchors or .example addresses only.

## Build

One self-contained page with semantic landmarks: a header with logo placeholder, badge, and menu tab plus its overlay navigation; a main region holding hero, overview, tutors, curriculum, pricing, breakdown, FAQ, and closing band in that order; and a footer. Custom properties for the seven measured colours plus the named orange stand-in, transform-free hover transitions at exactly the measured durations — outlined pills and menu tab inverting colour and background at 200 ms ease, enrol button background at 400 ms ease, lesson and FAQ rows shifting horizontal padding at 200 ms ease — and no other animation anywhere. Every placeholder panel carries a text alternative, every control is keyboard reachable, and the page remains fully readable with scripting disabled because all copy, cards, rows, and answers are present in their final state; only the menu overlay needs scripting, and without it the overlay links remain reachable in the footer.

## Verify

Check the finished page against this prompt: a header with logo placeholder, "On demand" badge, and a lime menu tab opening a plain full-screen overlay of eight large links; a hero over a still earth-and-space placeholder with spaced programme capitals, the heading "Learn creative coding at your own pace" with italic serif-like lime emphasis, the figures 2 hours a week, 8 hours per tutor, 32 hours total, and 4 months, and enrol and curriculum pills; an overview with the twenty-four-place cap and Tuesday/Thursday sessions; four fictional tutor cards — Mara Venn, Tomas Ibarra, June Okafor, Felix Arnaud — with discipline labels and portrait placeholders; four month blocks of eight numbered fictional lesson rows each, thirty-two in total, rows shifting padding on hover at 200 ms; two pricing cards, Recordings only at $240 and All access at $880 or $295 a month, with enrol pills hovering at 400 ms (filled) and 200 ms (outlined); four breakdown blocks for live classes, live feedback, class chat, and certificate; fifteen FAQ rows with answers expanded; a lime closing band with an inert, form-free enrolment panel; a footer with anchor links, social placeholders, hello@orbitcodecollective.example, and the fictional copyright line; the seven measured colours and no others except the named orange stand-in; no real name anywhere, no address other than .example, no consent banner, no checkout or submission, no invented timing for intro bands, earth rotation, pinned sections, or the menu overlay, and reduced-motion mode showing everything settled with instant hovers.
