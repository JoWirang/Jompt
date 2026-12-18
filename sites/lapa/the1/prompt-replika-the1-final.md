# Studio Vesper 42 — Office Building Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds poster-like property sites: light grey ground, near-black ink, oversized bold condensed display type, wide-tracked statement lines and flat colour fields used as wayfinding.

## Goal
Build a 1:1 replica of the Studio Vesper 42 site (studiovesper42.example), a fictional single multi-tenant office building of 28,800 sq.m. at the Kade 9 wharf in Valmarin Noord, as one self-contained `index.html`. One page with in-page anchors. English copy verbatim. Legal pages (Privacy Policy, Cookies, Terms of use) exist on the source but their content was not observed.

## Rules
- Copy text verbatim; keep the original typos: "Adress", "Studio Vesper 42 thats multi-tenant" (no apostrophe), "you and your quests".
- Keep numbers exactly: "28,800 sq.m.", "2,465 sq.m", "400 sq.m. LFA", "207 sq.m. LFA".
- The hero word rotates; never freeze one word.
- Hero video never played during observation (buffering at 0:00): show a labelled placeholder with disabled controls, no `<video>`.
- "Open Map App" is an outbound link, not an embedded map. The Disclaimer heading exists but its text was not recorded: show the heading with a placeholder marker.
- Colours (visual estimates): ground #ececea, ink #1a1a1a, red accent #e8291c; wayfinding fields green #2fae4e, yellow #f5d90a, pink #f06ba7, red #e8291c. No font names are known: generic heavy condensed sans for display, plain sans for body.
- The "➊" (circled 1) is the logo mark and a recurring marker.
- Add nothing: no cookie banner, newsletter, enquiry form, prices, floor plans, filters or testimonials.

---

# Replica Specification

## §1 Identity
Studio Vesper 42 — "Office space at Kade 9-wharf". Light grey theme with red accent, English only, no language or theme switch.

## §2 Top strip (marquee)
"Adress, Primo Real Estate, Adress, Primo Real Estate, Adress, Primo Real Estate" scrolling continuously.

## §3 Header
Logo "Studio Vesper 42" and a black circular hamburger, both pinned while scrolling. The hamburger opens a dark full-screen menu with large links "About", "Building", "Amenities", "Access", "Availability", "Get in touch", the address "mt. Examplestraat 38-40", "0000 XX Valmarin" and contacts; the icon becomes "×". Clicking a link closes the menu and jumps to the anchor.

## §4 Hero
Video background placeholder. H1 "For the one who is" + rotating word: "Creative", "Social", "Sportive", "Colorful", "Efficient", "Attractive", "Original", "Sustainable", "Driven", then "Active", "Starting". Subhead "Office space at Kade 9-wharf" — "Where industrial heritage seamlessly blends with modern architecture." Below: "Are you the one?" + "Learn more".

## §5 About — "One of a kind"
"The ➊ is a multi-tenant 28,800 sq.m. office building located at the Kade 9 in Valmarin Noord". Body: "Studio Vesper 42 thats multi-tenant. A 28,800 sq.m. office building located at the Kade 9 wharf in Valmarin North. Studio Vesper 42 that stands out with its robust, massive and tough look, complementing the architectural lines of the adjacent Craneway and the industrial character of Kade 9 wharf. Studio Vesper 42 at Valmarin's most diverse creative hub, already housing iconic (Dutch) companies such as HUMA, VTM, Paravista, Denfield, and Pernet Rocard. We are attractive, colorful, sustainable and we have lots of space." Then "Are you the one?" + "Contact us".

## §6 Why are we the one?
Pinned full-screen colour panels, one claim per scroll step:
1. Red — "We are attractive" — "Studio Vesper 42 with an attractive atmosphere and amazing views, inviting you to step into the office. In addition, we strive to build a strong sense of community that seamlessly fits the vibrant culture of the Kade 9 wharf."
2. Yellow — "We are colorful" — "At the ➊ you will have your very own recognizable entrance. By using different colors for different entrances, your company will stand out. By following the colors, you and your quests will arrive at your destination quickly and easily."
3. Green — "We are sustainable" — "Studio Vesper 42 that's ready for the future. Highly energy efficient (class A), our flexible office spaces accommodate the diverse needs of all tenants. On top of that, we offer plenty of sustainable solutions for car & bike parking."
4. Pink — "We have a lot of space" — "With mighty office floors nearing 2,465 sq.m, we create an attractive office for both creative and corporate tenants. In addition, we offer excellent underground parking."

## §7 Building
Colour-coded spaces: "The Green — Available from 400 sq.m. LFA"; "The Yellow — Available from 207 sq.m. LFA"; "The Pink — Not Available"; "The Red — Not Available" (an older note said Red was available from 400 sq.m. LFA; follow "Not Available").

## §8 Amenities
"➊ Entrance hall", "➊ Gym", "➊ Restaurant Kadeklub", "➊ Lunch facilities", "➊ Boardroom". Neighbourhood: "➊ Kade 9-werf", "➊ Craneway", "➊ Street Gallery", "➊ Lotte's".

## §9 Access
"At the heart of the thriving Kade 9-wharf" with outbound link "Open Map App".

## §10 Availability
"The Green — Available from 400 sq.m. LFA"; "The Pink — Not Available"; "The Yellow — Available from 207 sq.m. LFA"; "The Red — Not Available".

## §11 Get in touch
"Are you the one?" + "Contact us". Address "mt. Examplestraat 38-40, 0000 XX Valmarin". PRIMO Real Estate: "hello@studiovesper42.example", "+31 (0)6 0000 0001". Lowland Real Estate: "hello@studiovesper42.example", "+31 (0)6 0000 0002".

## §12 Footer
"Adress": "mt. Examplestraat 38-40, 0000 XX Valmarin"; "PRIMO Real Estate" and "Lowland Real Estate" contacts as above; "Legal": "Privacy Policy", "Cookies", "Terms of use"; "Disclaimer" heading with placeholder.

## §8A Motion Table
| No | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hero word rotation | auto | Word changes roughly every few seconds (Social → Creative → Sustainable observed) | not recorded | verified |
| 2 | Top strip marquee | auto | "Adress, Primo Real Estate" repeats and scrolls | not recorded | verified |
| 3 | Hero video | auto | Never played; "buffering" at 0:00 | — | not verified |
| 4 | "Why are we the one?" pinned colour panels | scroll | One claim per scroll step; next panel slides in | not recorded | verified |
| 5 | Logo and hamburger pinned | scroll | Stay visible at top | not recorded | verified |
| 6 | Hamburger opens dark full-screen menu | click | Menu opens, icon becomes "×" | not recorded | verified |
| 7 | Menu link closes menu and jumps to anchor | click | Smooth jump to section | not recorded | verified |
| 8 | Hero load-in | load | Headline appears within 5 s; building photos load in ~10 s; no preloader | not recorded | verified |
| 9 | Space cards reveal / fade-up of "➊" and headings | scroll | Claimed only | not recorded | not verified |
| 10 | Space card hover | hover | No visible change observed | — | not verified |

## Responsive
Tablet and mobile were not observed. Scale display type with viewport units, stack space cards into one column below 760px, keep the hamburger menu as the only navigation.

## What Does Not Exist
No rent prices, floor plans, availability filter, enquiry form, language switch, dark mode toggle, popups, cookie banner, newsletter, testimonials, embedded map or login.

## Build
One `index.html` with inline CSS and JS, generic fonts, colour-field and gradient stand-ins for photos, links "#". Word rotation and marquee stop under prefers-reduced-motion (show the first word).

## Verify
Typos preserved; all four reasons and four spaces present with exact numbers; both contact blocks present; menu opens and closes; no `<video>`; no external resources.
