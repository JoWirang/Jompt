# Civic Academy Co — Private PreK–12 School Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds confident navy-and-red independent-school sites with sticky headers, uppercase headlines, admissions tabs and FAQ accordions.

## Goal
Build a 1:1 replica of Civic Academy Co (CACO), a fictional private PreK–12 day school in Harbor City. One `index.html` with hash views: Home, About (`#/about`), Contact (`#/contact`), Careers (`#/careers`) and a 404 view (`#/404`, used for /pricing and /blog). English copy verbatim.

## Rules
- Copy text verbatim; keep the typo "100 Example Steet" on the Contact view (the footer says "Street").
- No prices anywhere.
- Palette: navy #00003c (header, hero), blue #1600ff (links/accents), red #e10600 (INQUIRE buttons), dark red #9a0009, grey #535557, white. Headlines uppercase in a geometric display sans; body in system sans. Generic stacks only.
- The hero is dark navy and empty on first load; the aerial campus photo, the background video and the "MCDS Campus Map" are CSS placeholders ("[IMAGE]", "Play video", "CACO Campus Map"). No `<video>` or `<iframe>`.
- Testimonial quotes were not verified: show names only.
- The source has a cookie banner ("We value your privacy") fixed bottom-left that appears after the first scroll and on every load; build it, buttons may hide it for the session.

---

# Replica Specification

## §1 Identity
Page title "Private Day School in Harbor City | PreK-12 | Civic Academy Co - CACO". Header 80px desktop / 60px mobile, sticky, navy.

## §2 Header and side tabs
Logo "CACO"; nav "Why CACO?", "Enrollment", "Academics", "Athletics", "Arts", "Community", "Giving", "Quicklinks", "Search", account icon; red button "INQUIRE". Fixed vertical tabs on the right edge (home only): "ASK", "APPLY", "TOUR".

## §3 Hero
H1 "TOP PRIVATE PRE K–12 CIVIC ACADEMY DAY SCHOOL IN HARBOR CITY". Headline "FOCUSED ON EXCELLENCE, FUELED BY PURPOSE". Summary: a PreK–12 school where students grow through deeper learning, discover their strengths and define their own path to success. Buttons "INQUIRE NOW", "PLAN A VISIT". Background video panel with "Play video"; a scroll-down line (1.8 s linear loop).

## §4 GET THE LATEST UPDATES
Six news cards (titles as placeholders "News headline"); labels "JOIN OUR EVENTS", "FOLLOW US ON INSTAGRAM", "UPCOMING EVENTS", "GET ACCESS TO THE FUTURE…".

## §5 THE CIVIC ACADEMY DAY WAY
Pillars "ATHLETICS", "STEM & INNOVATION", "WRITING & EXPRESSION", "ARTS & CREATIVITY", "LEADERSHIP & VOICE". A back-title marquee (20 s linear infinite) with a "Pause marquee" control.

## §6 Academics
"A STANDARD OF ACADEMIC EXCELLENCE"; "AN EDUCATION DESIGNED TO GROW WITH YOUR CHILD"; "BIG BEGINNINGS. JOYFUL LEARNING."; divisions "Early Childhood", "Lower School", "Middle School", "Upper School", "Online Program".

## §7 THE CACO EXPERIENCE, SHARED
Names: "Mira & Jonah Linden", "Pavel Pernell", "Kara Holm '04", "Jess Marlowe".

## §8 CTA and FAQ
"GIVE YOUR CHILD AN EDUCATION WITH PURPOSE"; "YOUR QUESTIONS ABOUT CACO, ANSWERED" — accordion of FAQ items (questions only partly seen).

## §9 Footer
"100 Example Street, Harbor City, EX 00001", "555.010.0200", "555.010.0370", "TAKE ACTION... Apply · Tour · Inquire", "Privacy Policy", "Contact", "News", "Copyright 2026 ©. All Rights Reserved.", "Web Design by Studio Example".

## §10 Cookie banner
"We value your privacy" / "We and our partners use cookies and other tracking technologies to improve your experience on our website." / "Reject All" / "Accept All Cookies" / "Customize" / "Do Not Sell or Share My Personal Information".

## §11 Sub-views
- 404: "NOTHING TO SEE HERE" / "ERROR 404" with links home and search.
- About: "EDUCATION IS THE WORK OF SHAPING THE FUTURE", photo of a student soldering, summary (the region's oldest independent school, founded 1938, 1,250+ students Pre-Kindergarten to Grade 12), sub-nav "About / Connect / Our Strategic Plan / Exceptional Educators / Our Campus / Contact Us".
- Contact: "CONTACT CACO" / "Civic Academy Co" / "Opening Hours Monday to Friday, 8:30 am – 6 pm" / "Phone 555.010.0200" / "Fax 555.010.0370" / "100 Example Steet, Harbor City, EX 00001" / map placeholder.
- Careers: "WHERE EXCEPTIONAL EDUCATORS GROW, LEAD, AND BELONG", PK3–12 summary, buttons "See Job Opportunities", "Meet HR Team", stats 475 employees, 30+ countries, 85 employees with 10+ years, 60% faculty with advanced degrees.

## §8A Motion Table
| # | Element | Timing | Status |
|---|---|---|---|
| 1 | Sticky header | position sticky, top 0 | verified |
| 2 | Cookie banner bottom-left | not recorded | unverified |
| 3 | Hero background video | autoplay loop (placeholder here) | verified |
| 4 | Back-title marquee | 20 s linear infinite | verified |
| 5 | General transitions | 0.3 s ease-in-out | verified |
| 6 | Dialog open/close | 0.5 s cubic-bezier(.25,.46,.45,.94) | verified |
| 7 | Scroll-down line | 1.8 s linear infinite reverse | verified |
| 8 | Counter pulse / appear | 0.3 s ease-out / 1 s linear | verified |
| 9 | prefers-reduced-motion respected | — | verified |

## Responsive
Breakpoints 1112px and 766px: nav collapses to a menu button, side tabs hide, grids stack.

## What Does Not Exist
Prices, verified testimonial quotes, a working video, a working map.

## Build
One `index.html`, inline CSS/JS, hash views, CSS marquee with pause, FAQ accordion, session-dismissed cookie banner.

## Verify
- "Steet" typo kept on Contact; 404 view for /pricing and /blog; no `<video>`, `<iframe>` or external requests.
