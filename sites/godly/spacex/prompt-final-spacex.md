# Harbor Craft 40 — Space Company Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds cinematic, full-screen corporate landing pages: black canvases, uppercase condensed headings, outlined buttons and slow reveal animations.

## Goal
Build a 1:1 replica of Harbor Craft 40 (https://harborcraft40.example), a fictional launch and spaceflight company (Skyvault, Kestrel, Wyvern, Orbitnet). One `index.html` with hash views: home (`#/`, also served for `#/pricing`, `#/about`, `#/blog`, `#/contact`, tab "Harbor Craft 40") and careers (`#/careers`, tab "Harbor Craft 40 - Careers"). Observed 27 Nov 2026 at 1919 × 998.

## Rules
- Copy text verbatim, including "vertical integrated". Uppercase headings are written in uppercase directly.
- No H1 on the home view; the top heading is the H2 "GO FOR ORBIT". The careers view has H1 "FIND YOUR FUTURE".
- Every photo or video backdrop is a labelled dark panel (hero stays black). No `<video>` or `<img>`.
- Do not invent prices, statistics, testimonials or pages. The truncated founder quote on careers is shown only up to its cut, in a panel marked "quote text not verified".
- No announcement bar, cookie dialog, pop-up, loader or spinner.
- Menus, dropdowns, buttons and links were not clicked: keep them inert, except view links.
- Write "US dollar" instead of the currency code if any currency appears (none observed).

---

# Replica Specification

## §1 Identity
Harbor Craft 40, English corporate landing page of full-screen dark sections. Tab title "Harbor Craft 40".

## §2 Header
Logo "Harbor Craft 40"; "VEHICLES", "HUMAN SPACEFLIGHT", "ORBITNET", "ORBITGUARD", "HARBORAI", "MEGAFAB", "COMPANY", "SHOP"; top-right dropdown "UPCOMING LAUNCHES". Menu labels listed in the page: VEHICLES — "SKYVAULT", "WYVERN", "KESTREL 9", "KESTREL HEAVY", "SKYFALL"; HUMAN SPACEFLIGHT — "OVERVIEW", "SPACE STATION", "EARTH ORBIT", "THE MOON", "MARS & BEYOND"; HARBORAI — "ORBITMIND", "QUERY", "QUERYPEDIA", "𝕏"; COMPANY — "MISSION", "CAREERS", "SITES", "UPDATES", "CONTENT", "INVESTORS"; SHOP — "Harbor Craft 40", "HARBORAI". Header is visible at the top and scrolls away.

## §3 Hero
Black backdrop (labelled panel). H2 "GO FOR ORBIT"; "November 6, 2026"; "Experience the moments behind flying the most ambitious Skyvault mission yet."; "WATCH NOW" with a play symbol and a round "𝕏" button.

## §4 Skyvault Flight 15
"SKYVAULT FLIGHT 15" — "NOVEMBER 13, 2026 - NOVEMBER 14, 2026" — "WATCH". No paragraph, no visible image.

## §5 Making life multiplanetary
"MAKING LIFE MULTIPLANETARY" — "Harbor Craft 40 was founded under the belief that a future where humanity is out exploring the stars is fundamentally more exciting than one where we are not." — "EXPLORE". Mars image rises from the bottom edge (labelled panel).

## §6 Revolutionizing space technology
"REVOLUTIONIZING SPACE TECHNOLOGY" — "Harbor Craft 40's Skyvault spacecraft and Grand Lift rocket is a fully reusable transportation system designed to carry both crew and cargo to Earth orbit, the Moon, Mars, and beyond." — "LEARN MORE".

## §7 Launch service provider
"WORLD'S LEADING LAUNCH SERVICE PROVIDER" — "Harbor Craft 40 leads the world in launches with its reliable, reusable rockets and is developing the fully and rapidly reusable rockets necessary to transform humanity's ability to access space into something as routine as air travel." — "RESERVE YOUR RIDE".

## §8 Advancing human spaceflight
"ADVANCING HUMAN SPACEFLIGHT" — "Since returning human spaceflight capabilities to the United States in 2020, Harbor Craft 40 is helping build a new era where not just hundreds of people, but thousands and ultimately millions will be able to explore space." — "JOIN A MISSION".

## §9 Internet from space
"DELIVERING HIGH-SPEED INTERNET FROM SPACE" — "Orbitnet is the world's most advanced satellite constellation in low-Earth orbit, delivering reliable broadband internet capable of supporting streaming, online gaming, video calls, and more." — "ORDER NOW".

## §10 Orbital AI compute
"DEVELOPING ORBITAL AI COMPUTE" — "Harbor Craft 40 is the only vertical integrated company capable of developing a truly scalable solution for the future of AI." — "ORBITMIND".

## §11 Footer
X link/button, "CAREERS", "UPDATES", "PRIVACY POLICY", "SUPPLIERS", "INVESTORS", "© 2026 Harbor Craft 40".

## §12 Careers view
Moon and Skyvault image (labelled panel); H1 "FIND YOUR FUTURE"; "Harbor Craft 40 is looking for world-class talent ready to tackle challenging projects that will ultimately enable life on other planets. We are an equal opportunity employer offering competitive salaries, comprehensive health benefits and equity packages."; "Search" box, "All Programs" control, "SEARCH" button, links "VIEW ALL OPENINGS" and "INTERNSHIPS". Headings: "MAKE AN IMPACT", "SEND PEOPLE TO SPACE", "MONITORING EARTH CHANGES", "GLOBAL BROADBAND INTERNET", "MAKING HUMANITY MULTIPLANETARY", "LIFE AT Harbor Craft 40". Truncated quote: "Harbor Craft 40 was founded under the belief that a future where humanity is out exploring the stars is funda" — "-Ezra Mallon" (quote text not verified). Carousel paragraphs are truncated and not built.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Section backdrop starts black, Mars appears as a strip at the bottom edge then fills the screen | Scroll | Backdrop reveals as the section enters | not timed | Verified |
| 2 | Hero text hidden right after load, then appears | Load | Heading, subheading, button reveal in sequence | 0.75s ease-in-out; subheader delay 0.5s; button delay 1s | Verified |
| 3 | Header not visible near the page bottom | Scroll | Header scrolls away with the page | — | Verified |
| 4 | Hero stays black | Load | No decoded image or video frame | — | Verified |
| 5 | Header dropdowns | Click | Not clicked | overlay 0.4s cubic-bezier(.25,.8,.25,1) | Not verified |
| 6 | Section buttons | Click | Not clicked | — | Not verified |
| 7 | Careers search | Click | Not clicked | — | Not verified |
| 8 | Loader, cookie dialog, playing hero video, prices/stats | Load | Absent | — | Does not exist |

## Responsive
Only desktop was observed. Below 961px, collapse the nav into a "Menu" label and reduce heading size; behaviour is unverified.

## What Does Not Exist
No H1 on home, no separate pricing/about/blog/contact pages, no cookie dialog, loader or pop-up, no prices or statistics.

## Build
One self-contained `index.html`, inline CSS and JS, condensed generic sans stack, black background, outlined white buttons, sections min-height 100vh with gradient-panel backdrops. Honour `prefers-reduced-motion` (no reveal animations).

## Verify
All copy present verbatim; `#/pricing`, `#/about`, `#/blog`, `#/contact` show the home view; `#/careers` shows the careers view; no external requests.
