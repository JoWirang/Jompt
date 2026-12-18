# Harbor Craft Digital — Physicians' Foundation (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds websites as faithful 1:1 replicas.

## Goal
Rebuild the Harbor Craft Digital foundation site (https://harborcraftdigital.example), a nonprofit that funds medical scholarships, awards and community health programmes, exactly as specified below. Build only from this specification.

## Rules
1. Copy text verbatim. The homepage has no H1 and no H3: the hero heading is an H2.
2. The 404 pages (/pricing, /about, /blog, /careers) stack three H1s: "Page" / "Not" / "Found".
3. Article and card titles are links, not headings.
4. No testimonials, prices or phone number exist.
5. The cookie banner does exist on first load: build it, with working buttons.
6. Header is not fixed. No video. Generic font stacks only, no external images.

---

# Replica Specification

## §1 Identity
- Name: Harbor Craft Digital. Tab title "The Harbor Craft Digital | Join Us to Improve Health Care".

## §2 Palette & type
- White page, purple links (#9073a6, hover #46166b), purple "Donate Now" button, green impact footer, light grey nav folder (#f2f2f2), yellow focus outline (#ffd500). Slab/serif display headings with a humanist sans body.

## §3 Header
- "Skip to Content"; logo "The Harbor Craft Digital"; nav "About Us", "Our Work", "Updates", "Get Involved"; social "LinkedIn", "Instagram", "X", "Facebook"; "English"; purple button "Donate Now".

## §4 Homepage sections (in order)
1. Cookie banner (bottom): "We use cookies to improve your experience on our website. By browsing this website, you agree to our use of cookies." with "Manage cookies" / "Decline all" / "Accept all"; small "Cookie Preferences" button bottom-left after closing.
2. Hero carousel (8 slides): H2 "Bringing together physicians and communities to improve the nation's health", button "About Harbor Craft Digital"; slide panels "PHYSICIANS OF tomorrow SCHOLARSHIPS" + "Read the 2026 Scholarship Recipient Announcement" and "Harbor Craft Digital funding supported student-led community service initiatives" + "Read more"; dots "Slide 1"–"Slide 8".
3. H2 "Latest News": "Beyond the Exam Room: Dr. Lena Ortiz on Leadership, Advocacy and the Future of Medicine" (November 13, 2026); "Meet the Harbor Craft Digital's 2026-27 Leadership Development Institute Cohort" (November 6, 2026); "Harbor Craft Digital Welcomes Dana Whitcombe as Director of Advancement" (October 21, 2026); link "More Harbor Craft Digital News".
4. H2 "Upcoming": "Excellence in Medicine Nominations Open" (September 14, 2026 – February 22, 2027); "Physicians of Tomorrow Scholarship Applications Open" (September 28, 2026 – January 18, 2027); "2027 Annual Convening on LGBTQ+ Health" (March 23, 2027 – March 24, 2027); link "More Harbor Craft Digital Important Dates"; handwritten graphic "GIVE BACK, pay it forward".
5. Second carousel (4 slides).
6. H2 "Program Highlights": four items each with "Read more →".
7. Green footer: H2 "Our Impact Areas:" with H4 "Supporting Physicians", "Advancing Medical Education", "Promoting Optimal Health Outcomes" and their links; newsletter "Sign up for our informative Harbor Craft Digital monthly newsletter." with "∗ Email" and "SUBMIT"; address "100 Harbor Ave. Ste. 300", "Lakeview, ST 00000-0000", "EIN: 00-0000000"; "Harbor Craft Digital Copyright 2026"; footer links incl. "Contact Us", "Accessibility Statement", "Copyright Policy".

## §5 Sub-pages
- 404 pages: H1 "Page" / "Not" / "Found", "We're sorry — the page you're looking for can't be found." and the navigation hint, then the impact footer.
- /contact: H1 "Contact us.", "hello@harborcraftdigital.example", "100 Harbor Ave.", "Lakeview, ST 00000", social links, form First Name / Last Name / Email / Message (required) and "Send".

## §8A Motion Table
| # | Motion | Trigger | Status | Timing |
| --- | --- | --- | --- | --- |
| 1 | Hero carousel, 8 slides | Time | Observed | interval not recorded |
| 2 | Second carousel, 4 slides | Time | Observed | interval not recorded |
| 3 | Image fade-in | Load | Verified | 600ms cubic-bezier(.4,0,.2,1) |
| 4 | Link underline slide in/out | Hover | Verified | .6s cubic-bezier(.19,1,.22,1) |
| 5 | Spinner | Loading | Verified | 1s linear infinite |
| 6 | No loader / splash | Load | Verified | — |

## Responsive
- Desktop observed. Stack columns on small screens.

## What Does Not Exist
- No H1 on the homepage, no H3, no testimonials, no prices, no phone, no video, no fixed header.

## Build
- One self-contained index.html with inline CSS/JS: homepage, 404 view and contact view switched by hash; carousels; cookie banner. Honour prefers-reduced-motion.

## Verify
- Heading levels match, cookie banner works, carousels rotate, every string matches.
