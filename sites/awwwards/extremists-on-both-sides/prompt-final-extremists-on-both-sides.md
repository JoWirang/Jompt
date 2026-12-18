# Final Prompt — 1:1 Replica of Kestrel Works Studio

Rebuild the Kestrel Works Studio website so it is EXACTLY 1:1 with the observed design: appearance, numbers, colours, layout, components, animation and behaviour — without adding, changing or "fixing" anything. Build ONLY from the specification below. Do not change numbers or dates. Do not add any section, page, text, button, form, popup, cookie banner, newsletter or decoration that is not in the specification. Video, moving images, WebGL and 3D canvases are replaced by labelled panels plus CSS animation, NOT a video tag. Technology: HTML + CSS + JS, no video tag. Do not write three-letter currency codes in the build. Use only the generic brand `Kestrel Works Studio`, the domain `kestrelworksstudio.example` and the email `hello@kestrelworksstudio.example`.

Sanitisation note: the original is a data-journalism piece about real political events, real named public figures and a real news publication. The replica keeps the full design, structure, counts and interactions but moves the subject to a FICTIONAL setting: a fictional country ("Northland"), two fictional political blocs ("Harbor Coalition" in blue and "Reform Bloc" in orange), fictional events and a fictional publisher ("Kestrel Works Studio"). No real person, party, publication or event name appears.

## 1. Identity

- Site name: Kestrel Works Studio
- URL: https://kestrelworksstudio.example
- Site type: interactive data visualisation — a tool for classifying extreme political actions, with a per-event timeline and a drag-and-drop gate (data period 2023–2026).
- Observation date: 27 Nov 2026, desktop viewport 1919×998. The homepage was opened and scrolled to the bottom, four parts were observed, and the five paths were opened directly in separate tabs.
- Page title: "Kestrel Works Studio".
- The site is a piece of data journalism. There are no photographs of people or places; every visual is a panel of coloured data boxes.

## 2. Site Map

The homepage is one long scroll-driven page with an interactive gate in the middle; the five paths all show the same generic static-host 404. The /en/<path> variants were NOT tested.

| Page | Path | Observation status |
|---|---|---|
| Homepage | /en/ | Loaded |
| Pricing | /pricing | static-host 404 |
| About | /about | static-host 404 |
| Blog | /blog | static-host 404 |
| Contact | /contact | static-host 404 |
| Careers | /careers | static-host 404 |

- No cookie dialog appears on any page.

## 3. Colour Palette

Hex values are visual estimates, not stylesheet values.

| Colour | Estimated hex | Used for |
|---|---|---|
| Blue | #2563EB | Event boxes/bars of the Harbor Coalition |
| Orange | #F97316 | Event boxes/bars of the Reform Bloc |
| White | #FFFFFF | Background |
| Black | #000000 | Text |
| Grey | #888888 | Secondary text, lines, buttons |
| Pale light grey | #EEEEEE | Card background |

- The blue/orange colours code the two blocs: blue = Harbor Coalition, orange = Reform Bloc.
- Measured tokens (terminal inspection): #fff / #000, red #EC2A2C, orange #F16F16, yellow #F9B624, green #31CE1C, greys #C9C9C9 / #767676 / #444; the coalition blue and the bloc orange are set in JS/data.

## 4. Typography

- Simple sans-serif (monospace-like) for headline and body, looking like a data-journalism tool.
- Measured: a display serif for the title/hero, plus a light-to-extra-bold sans for body text, plus an Arabic companion face. No font names are visible on the page.

## 5. General Layout

- Left-aligned text, a small header with a menu and a translate button, central content with a vertical timeline in the middle and a sticky legend.
- Every visual is built from coloured square divs plus JS, not images.

## 6. Section Order per Page

- Homepage: header → hero (title + the number 14,877 + intro) → event timeline (2023–2026) → "By event scale" → "Explore the data" (filter + event list) → interactive gate "What do you consider an extreme action?" (10 drag-and-drop pills) → footer.
- /pricing, /about, /blog, /contact, /careers: the same generic static-host 404 page.

## 7. Per-Section Spec

### Header
- White header; left, the publisher logo "Kestrel Works Studio" with a checkered-box icon; right, the menu "Home" and "Methodology" (marked with a small "M") with a "translate" button (box-and-arrow icon). Menu links were not clicked, so their destinations are unverified. The header changes while scrolling and sticks to the top.

### Hero
- A large sans-serif title "Kestrel Works Studio" (several lines with striking numbers: "14,877 documented political actions" and two numbers "9,047" and "5,830").
- Beneath it a line: "What does political extremism look like — and who counts as an extremist?" (summarised — see 12).
- Intro box, summarised: the site documents extreme political actions in the fictional country of Northland during 2023–2026, classifies each action by three groups (Harbor Coalition, Reform Bloc, and unknown) and compares the scale of the two blocs.
- No section heading is visible before the "By event scale" part.

### Event timeline (2023–2026)
- A vertical timeline in the centre with a small coloured box for every event: blue for the Harbor Coalition, orange for the Reform Bloc.
- Visible events (date and a short description, all fictional): "2023-01-04 — The justice minister proposes a court overhaul", "2023-01-09 — Protests erupt in the capital against the reform", "2023-03-07 — The chief prosecutor accuses the prime minister of breaching a conflict-of-interest agreement", "2023-03-27 — The prime minister pauses the overhaul", "2023-07-24 — Parliament passes the first overhaul law", "2023-07-26 — The government votes to dismiss the chief prosecutor", "2023-08-04 — The prime minister meets regional leaders", "2023-08-23 — The prime minister dismisses the defence minister", "2023-10-07 — A border attack shocks the country", "2023-10-09 — The country declares war", "2023-10-12 — An emergency government is formed", "2023-11-01 — The conflict continues; hostages taken", "2024-01-01 — Hostages still held", "2024-02-01 — Protests against the government", "2024-03-01 — The coalition faces a crisis", "2024-06-01 — The war cabinet is dissolved", "2024-09-01 — Mass protests after hostages are killed", "2024-11-05 — The defence minister is dismissed again", "2025-01-19 — A ceasefire begins", "2025-03-02 — The ceasefire collapses; the conflict resumes", "2025-06-13 — The country strikes a neighbour", "2025-06-24 — A ceasefire with the neighbour", "2025-08-01 — Protests against the court overhaul continue", "2025-10-07 — Two years since the border attack", "2026-01-01 — New year; the conflict continues", "2026-03-01 — The government faces a new crisis", "2026-05-01 — Protests against the government continue", "2026-07-01 — The court overhaul resumes", "2026-09-01 — Mass protests erupt".
- Each event text is page data (a short summary of the event title).
- Big statistic: "14,877 documented political actions" — 9,047 (Harbor Coalition), 5,830 (Reform Bloc).
- A histogram under the timeline: blue and orange bars per year (2023–2026) with the number per year visible.

### "By event scale"
- A scale comparison section: blue and orange bars with the number per year.
- A "Show event scale" toggle: "by scale" view vs "same size" — in "same size" all bars are shown at the same size (not relative scale).
- Count data per group/type comes from the page text (a "Text description of the data" region hidden visually — page data, not from a screenshot).

### "Explore the data"
- Filter by event type: "All", "Legislation", "Protests", "Violence", "Statements", "Other".
- A filterable event list with a short description per event. No pagination is visible.

### Interactive gate — "What do you consider an extreme action?"
- Title "What do you consider an extreme action?" with the instruction "Drag the actions you consider extreme into the box below."
- 10 draggable action pills: "Calling for the annexation of a border region", "Calling for the expulsion of a minority group", "Calling for the expulsion of settlers", "Calling for the dissolution of parliament", "Calling for the overthrow of the government", "Calling for the assassination of a political leader", "Calling for the destruction of the supreme court", "Calling for the establishment of a theocracy", "Calling for the establishment of a one-state solution", "Calling for the establishment of a two-state solution".
- A drop box under the pills: the page can NOT be scrolled past it until at least 1 pill is marked/dropped into the box.
- Default state before interaction: nothing marked (empty).
- After a pill is dropped, the page can be scrolled down (to the footer).
- No "Submit" or "Reset" button is visible.

### Footer
- Black footer with the publisher logo "Kestrel Works Studio" and the links "Home", "Methodology", "Contact".
- Closing box, summarised: the data was collected from public sources and classified by the Kestrel Works Studio team; the classification is subjective and debatable; the site aims to spark a discussion about what is considered extreme.
- No email address or phone number is visible in the footer.

### Static-host 404 (×5)
- A generic static-hosting error page: "404", "File not found", "The site configured at this address does not contain the requested file." with a generic host mark. No site header, navigation or page content.

## 8. Components & Interactions

- A vertical timeline with a small coloured box per event; hovering a box shows a tooltip (date + short description).
- A sticky legend: blue = Harbor Coalition, orange = Reform Bloc, stays visible while scrolling.
- The "Show event scale" toggle: switches between "by scale" (bars at relative scale) and "same size" (all bars equal).
- The "Explore the data" filter: 6 filters (All, Legislation, Protests, Violence, Statements, Other) that filter the event list.
- The drag-and-drop gate: 10 pills can be dragged into the drop box; the page is locked (cannot scroll down) until at least 1 pill is marked; the default state is empty.
- No video, photo or carousel on this page. Every visual is a coloured square div + JS.
- No cookie dialog appears.

### 8A. Motion table

| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hover tooltip per timeline box | Hover | Hovering a small coloured box shows a tooltip with the date and a short event description | 260ms ease (the legend system's fade tempo, measured in CSS; the tooltip is shown via JS) | Verified |
| 2 | Sticky legend | Scroll | The blue/orange legend stays visible while scrolling | 260ms ease (legend fade) | Verified |
| 3 | Show event scale toggle | Click | Switches between the by-scale view (bars at relative scale) and the same-size view (all bars equal) | 180ms ease (--ui-fade-ms, grid transition) | Verified |
| 4 | Explore the data filter | Click | Six filters (All, Legislation, Protests, Violence, Statements, Other) filter the event list | 100ms ease-in-out (filter-flash-in) / 450ms ease-in-out (filter-flash-out) | Verified |
| 5 | Gate drag-and-drop pills | Drag | Ten pills can be dragged into the drop box; the page cannot scroll past until at least 1 pill is marked; default state empty | 850ms cubic-bezier(0.22, 1, 0.36, 1) (tray) + pop 280ms stagger 60ms, total 820ms | Verified |
| 6 | Gate unlocks scrolling after 1 pill | Drag | After a pill is dropped, the page can be scrolled down to the footer | 850ms cubic-bezier(0.22, 1, 0.36, 1) (tray) | Verified |
| 7 | Autoplay video | Page load | NO autoplay video on this page | 0 video tags in the raw HTML (verified) | Does not exist |
| 8 | Carousel | Automatic | NO carousel on this page | not recorded | Does not exist |
| 9 | Cookie dialog | Page load | NO cookie dialog appears on any page | not recorded | Does not exist |

## Measured CSS Values (terminal inspection)

- Source: the live site, checked from the terminal on 27 Nov 2026: homepage 33,336 bytes, 1 CSS file, 286,453 characters in total (the root style.css; note the relative "style.css" href under /en/ returned the host's 404 while the real file at /style.css downloaded with HTTP 200).
- Fonts: a display serif (title/hero) + Assistant weight 300–800 (body) + IBM Plex Sans Arabic (--font-ar); Noto Naskh Arabic as the serif fallback.
- Colour tokens: #fff / #000, red #EC2A2C, orange #F16F16, yellow #F9B624, green #31CE1C, greys #C9C9C9 / #767676 / #444; the coalition blue / bloc orange are in JS/data.
- Main element: no prompt form; the main elements are the H1 title (display serif, 41px desktop / 33px / 24px mobile) + the vertical timeline + the sticky legend + the drag-and-drop gate pills (drop zones above/below, tray).
- Durations and easings: hover tooltip (legend fade tempo) 260ms ease; legend fade 260ms ease; scale toggle (grid rows/columns) 180ms ease (--ui-fade-ms); filter flash-in / flash-out 100ms / 450ms ease-in-out; gate tray transform 850ms cubic-bezier(0.22, 1, 0.36, 1) (--tray-ms, --tray-ease); pill pop (transform/background/box-shadow) 280ms with stagger 60ms, total 820ms, cubic-bezier(0.37, 0, 0.63, 1); general fade (title row, frame) 350ms ease-out (--fade-ms); small UI colour/border transitions 180ms ease; train (background-color) 1500ms cubic-bezier(0.37, 0, 0.63, 1).
- Layout: breakpoints max-width 600px (mobile) / min-width 601px (desktop), max-width 1600px; container max-width 1600px; H1 41px desktop / 33px / 24px mobile; `prefers-reduced-motion: reduce` present (1 rule).
- Not observed: 0 video tags in the raw HTML; no loader; no carousel; no cookie dialog; the timeline box scale change (by scale vs same size) is driven by JS — only the 180ms grid transition is measured in CSS.

## 9. Flows

- The user reads the hero → scrolls the timeline (hover tooltip per event) → compares scale via the toggle → filters in "Explore the data" → reaches the gate → drags at least 1 pill into the drop box → the page opens up → footer.
- No form, purchase or data submission.

## 10. Responsive

- Only the 1919×998 desktop viewport was observed. Mobile and tablet behaviour is unverified.

## 11. What Does Not Exist

- No photographs of people or places — every visual is a panel of data boxes (divs + JS, not images).
- No prices, currency amounts or price lists anywhere.
- No cookie dialog on any page.
- No "Submit" or "Reset" button on the gate.
- No pagination in "Explore the data".

## 12. Still Uncertain

- The intro/closing prose is SUMMARISED from the original — the replica shows a summary with a note; do not invent long quotations.
- The total "14,877 documented political actions" (9,047 / 5,830) and the per-group/type counts come from page text (a visually hidden "Text description of the data" region) — mark them as page data, not a screenshot.
- The full event list and short per-event descriptions come only from page text; only some events were visible in screenshots.
- The /en/<path> variants were NOT tested — do not claim them.
- Header menu links ("Home", "Methodology", the "translate" button) were not clicked — their destinations are unverified.
- Font names, exact colour values and mobile behaviour are unverified.
