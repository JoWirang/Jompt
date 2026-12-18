# Hearthway Foster Circle — Fostering Charity Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds warm, clear charity sites with a full-width hero slider, counters, card rows and a simple blog listing.

## Goal
Build a 1:1 replica of Hearthway Foster Circle (fictional fostering support network, https://hearthwayfoster.example). One `index.html` with hash views: home `#/`, `#/about`, `#/blog`, `#/contact`, `#/careers` and a 404 view for anything else (the source's /pricing returned 404). English copy verbatim; never invent text.

## Rules
- Truncated headings are built only from the captured fragment plus "…" and a small note "rest not observed"; never complete them.
- No testimonial text was captured: show only the name "TOM ELLWOOD" with the note "quote text not verified".
- Hero slides 2–4, testimonial slides 2–3, blog pages 2–10 and other partner names exist only as listing notes; do not build them.
- What We Do cards 02/03 are card text, not headings.
- Header is not fixed. A small fixed "protected by bot-check" badge sits bottom right on every page (a plain div, no iframe). No loader.
- Colours and fonts were not measured (the host blocked terminal inspection). Use: white page, deep teal-navy text, pink "APPLY NOW" button, blue "DONATE" button, soft warm hero gradient. Generic sans stacks only.
- No prices exist on this site.

---

# Replica Specification

## §1 Identity
Fictional charity "Hearthway Foster Circle", supporting the Hearthway community in fostering. Tab titles: home "A Support Network for Hearthway Carers | Hearthway Foster Circle"; about "Support Hearthway Carers | Hearthway Foster Circle"; blog "The HFC Blog | Hearthway Foster Circle"; contact "Contact us | Hearthway Foster Circle"; careers "Opportunities | Hearthway Foster Circle"; 404 "Page not found | Hearthway Foster Circle".

## §2 Header
Logo "Hearthway Foster Circle"; "ABOUT ▾", "BLOG & EVENTS ▾", "RESOURCES ▾", "CONTACT US"; buttons "APPLY NOW" (pink) and "DONATE" (blue).

## §3 Home
1. Hero slide 1 of 4: "Fostering Our Future" / "A better tomorrow starts with you." / "APPLY NOW" / "DONATE NOW"; dots for 4 slides (slides 2–4 noted only).
2. "WELCOME TO THE HEARTHWAY FOSTER CIRCLE" / "The Hearthway Foster Circle is a unique support network for the Hearthway community."
3. "ABOUT THE HEARTHWAY FOSTER CIRCLE" / "Established in 2016, the Hearthway Foster Circle is a recruitment initiative that works alongside fost…"
4. Counters (count up from 0): "2,200" People supported who are considering fostering; "160,000" People who have engaged online; "300" Potential carers who have completed our seminars; "500" Referrals made to fostering services.
5. "WHAT WE DO" / "Every 20 minutes another child comes into care needing a Hearthway family. Due to the shortage of Hearth…" Cards: 01 "Awareness", 02 "Support & Advice", 03 "Events & Webinars".
6. "THE LATEST FROM HEARTHWAY FOSTER CIRCLE": "Blog - A guide to Hearthway carer's mental health and wellbeing"; "Case Study - Rami's Story".
7. "OUR PARTNERS" carousel: "Eastmere City Council", "Evergreen Hearthway Care", "Hearthway Council of Northmere".
8. Donate banner: "Donate & support the Hearthway Foster Circle, and together let's change the life of a child today."

## §4 Footer (every view)
Links "Fostering", "About", "Partners", "Blog", "Events", "FAQs", "Gallery", "Downloads", "Contact Us", "Privacy Policy"; "12 Harbour Row, Eastmere EM1 4AA"; "01000 000192"; "hello@hearthwayfoster.example"; "View our Social A Page", "View our Social B Page", "View our Social C Page"; "Hearthway Foster Circle 2026. All rights reserved"; "Website by Northpine Web".

## §5 About
"OUR AIM" / "To support Hearthway children in finding exceptional Hearthway carers". "VISION" / "For every Hearthway child who comes into care to obtain a loving, caring environment which, through mut…". "MISSION" / "To increase the number of high-quality carers within the region with the understanding of the needs and …". "VALUES" / "Promote understanding. Celebrating diversity. Freeing potential. Close communities. Living & working…". "WHY FOCUS ON HEARTHWAY CARE" / "It is estimated that there is currently a shortfall of around 10,000 Hearthway carers in the region that ar…". "OUR TEAM": Darin Holt (CEO), Selim Varga (Head of Operations), Nora Tamsin (Head of Fostering Recruitment & Social Media), Lena Quill (Finance Manager), Idris Calder (Faith Advisor). "WHAT OUR PARTNERS SAY": "TOM ELLWOOD" + note.

## §6 Blog
"Blog" / "FILTER BY BLOG TYPE": "Show All", "Blog", "Children", "Education", "Women" (client-side filter). Ten posts: "A guide to Hearthway carer's mental health and wellbeing" (Fiona Marsh, March 1, 2023); "Looking back at 2022 and looking forward to 2023" (Selim Varga, January 10, 2023); "Happy Mother's Day." (Mira Cole, March 27, 2022); "Children's Mental Health Week." (Mira Cole, February 8, 2022); "How To Help Your Hearthway Child Settle In." (Mira Cole, January 31, 2022); "Quick Q&A With An Approved Hearthway Carer." (Mira Cole, January 14, 2022); "Skills To Master As A Hearthway Parent." (Mira Cole, November 16, 2021); "Support Fostering This Ramadan 2021" (Nora Tamsin, April 28, 2021); "Tips to Manage Your Time Effectively During Ramadan" (Nora Tamsin, April 20, 2021); "10 Ways to Make The Most of Ramadan" (Nora Tamsin, April 14, 2021). Pagination "1, 2, 3, …, 10, »" (pages 2–10 not built).

## §7 Contact, careers, 404
Contact: "Contact Us" / "CONTACT DETAILS" / "Find Us", "Phone & Email", "Opening Hours" ("Monday - Friday: 9am - 6pm", "Saturday - Sunday: Closed"); no map. "HAVE AN QUESTION?" [sic] form: "Your name", "Your email", "Subject", "Your message (optional)", "SUBMIT" (no network send).
Careers: "Opportunities" / "There are no careers posts here currently. Please check back later."
404: "Oops! That page can't be found." / "404" / "It seems like we couldn't find what you were looking for. Why not try searching?" / "Search …" / "SEARCH".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Counters count up from 0 | in view | unverified timing |
| 2 | Hero slider (4 slides; slide 1 held 10 s+) | auto | unverified |
| 3 | Partners carousel rotates | auto | unverified interval |
| 4 | Header not fixed; bot-check badge fixed | scroll | verified |
| 5 | Loader | — | does not exist |

## Responsive
Not observed. Stack columns below 800px; collapse nav into a wrapped row.

## What Does Not Exist
Loader, video, prices, testimonial text, a map, real form submission.

## Build
One `index.html`, inline CSS/JS, hash routing, CSS gradients for imagery, counters skip animation under reduced motion.

## Verify
Every truncated heading ends in "…"; the 404 view appears for unknown routes; blog filter works; no external requests.
