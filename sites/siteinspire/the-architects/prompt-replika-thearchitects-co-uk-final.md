# Tessa Mercer Prime — Architecture Practice Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds plain, typographic architecture-practice sites exactly as observed, without redesigning anything.

## Goal
Build a 1:1 replica of "The Tessa Mercer Prime." (tessamercerprime.example), a fictional London architecture practice. One `index.html` with the home page and an "About us" view (hash route `#/about-us`). English copy verbatim.

## Rules
- Copy text verbatim, including typos and odd spellings (e.g. "Whether its finding" without an apostrophe). Do not complete cut-off text.
- There is NO headline on the home page; do not add one. The hero is only a large photo.
- Write capitals literally; do not use CSS text-transform.
- No cookie banner, pop-ups, audio or video (none observed).
- Only the scroll reveal is implemented as motion (0.3 s ease-in-out); nav hover shows no visible change.
- Colours: white background, black text; in the logo "The" is pale grey and "Tessa Mercer Prime." is bold black. Headings and body are plain, without colour accents. Generic font stacks only (a plain sans; headings regular weight).
- The About us photos only ever showed as pale grey placeholders; build them as labelled pale grey blocks.

---

# Replica Specification

## §1 Identity
Name "Tessa Mercer Prime"; logo "The Tessa Mercer Prime."; site type: architecture practice (home + About us). Language English. Page title: "The Tessa Mercer Prime – Creating unique, meaningful and beautiful projects follows the connections made with people and places." No H1 in the home HTML.

## §2 Header
Top-left navigation: "Projects", "About us", "Commercial", "Contact", "Instagram". Top-right logo: "The" (pale grey) + "Tessa Mercer Prime." (bold black). Hover on "Projects" and "About us" shows no visible change.

## §3 Hero
Large full-height photo of a brick house with a green lawn and garden. No text.

## §4 Services
- "What we do" — "We are a Guild Chartered architecture practice working on unique and beautiful new builds, extensions and renovations."
- "New Buildings" — "From one off houses to mews developments, we can help with feasibility studies and concept design, through to planning, construction and handover. We typically make extensive use of 3d models to offer clarity and co-ordination ahead of construction, to minimise changes on site and ensure high-quality building work."
- "Conservation and Consultancy" — "Whether your property is listed, within a conservation area, or you would simply like to retain heritage features, we have experience in adapting buildings sensitively."
- "Extensions and Renovations" — "Over the past 15 years, we have been helping people create extra space and transform their homes. We want to make spaces that look and feel great, responding better to your needs."
- "Detailed design and interiors" — "We can produce accurate construction drawings, co-ordinating technical details from other consultants. Most projects need a keen eye for the right finish, and we can navigate many options to find the right solution."
- "Co-ordinating costs and construction" — "Whether its finding the right contractor, progressing accurate cost estimates, or administering a building contract we can tailor services to suit each project, covering all Guild work stages."

## §5 Footer
"Guild Chartered Practice", "Architects Registration Council", "hello@tessamercerprime.example", "020 7946 0000", "London & South East".

## §6 About us view
- "About us"
- "Director Owen Hartley worked with a number of award winning studios before founding Tessa Mercer Prime Since then, the practice has been involved in projects throughout the UK, with a focus on London and the South East. His expertise spans a wide range of building types, from conservation to contemporary approaches to design."
- "People & Places" — "Creating unique, meaningful and beautiful projects follows the connections made with people and places. As the practice has developed so has the experience in finding solutions tailored to individual situations, from the simple to the complex."
- Caption: "Owen Hartley, director and lead architect" under a pale grey portrait placeholder.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Section text and photos revealed as they enter view | scroll | verified | 0.3 s ease-in-out |
| 2 | Hover on "Projects" / "About us" | hover | no visible change | not recorded |

Code-only (UI, not content motion): mobile menu fade-in 0.1 s ease-out; lightbox 0.25–0.4 s.

## Responsive
Only desktop observed. Theme breakpoints: 600 / 782 / 960 / 1200 px; wide size 1200px, content size 620px; columns stack at 781px and below.

## What Does Not Exist
Home headline, cookie banner, pop-ups, audio, video, hover effects, loaded About photos.

## Build
One `index.html`, inline CSS and JS; IntersectionObserver reveal (opacity 0 → 1, 0.3 s ease-in-out); hash route `#/about-us`; gradient hero placeholder; pale grey About placeholders; generic sans stack.

## Verify
- Header with five links and the two-tone logo; hero photo with no text.
- Six service blocks in order, footer with five items.
- About us view with director text, People & Places and caption.
- No external requests, no `<video>`/`<audio>`, reduced motion shows all sections immediately.
