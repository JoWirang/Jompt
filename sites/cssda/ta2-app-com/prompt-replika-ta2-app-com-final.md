# SyncHarbor East — AI Tattoo Design App Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, high-contrast app landing pages with a single lime accent, big rounded sans headings and pill buttons.

## Goal
Build a 1:1 replica of the SyncHarbor East site, a fictional mobile app that designs tattoos with AI (generate, upscale, edit and try on the body). One `index.html` with two views: the homepage and a Privacy Policy view (hash route `#/privacy`), opened from the footer link "Privacy Policy". English copy verbatim.

## Rules
- Copy all text verbatim from the specification below, including capitalisation ("GET IN TOUCH", "GET IT ON Google Play") and the joined copyright "©2026SyncHarbor East. All rights reserved".
- Keep numbers exactly: "17k", "8.6k", "2.9k", "193k", and the community card ages.
- The last community card is cut off at the viewport edge in the source: render it as "Cruz, 2… Mexico" and do NOT complete the age.
- Colours: black page everywhere, white headings and body text, bright lime-yellow accent (`#d9ff55`) for the "Download" pill, the "Privacy Policy" heading and small highlights; dark surfaces `#0e0e0e` / `#1b1b1b`; off-white `#fbfbfb`.
- Type: very large, bold, rounded system sans for headings (H1 88px, weight 600, line-height 100%, max-width 600px; 68px and 48px at smaller breakpoints); smaller regular sans for body. Generic font stacks only.
- Radii: 40px, 30px, 50px, 20px, 60px, full pills. Container max-width 1352px.
- No motion was verified on the source. Build the header sticky, the "How It Works" nav hover as an instant lime underline, and no hover effect on "Download". No loader, no cookie banner (the source has none).
- Images (hero tattooed torso, community tattoo photos, phone mockup) are CSS gradient / SVG placeholders with labels. No external assets.

---

# Replica Specification

## §1 Identity
- Name: SyncHarbor East — https://syncharboreast.example
- Type: AI tattoo design app (generate, upscale, edit, try on your body). Language: English.
- No login gate, no age gate, no cookie banner.
- Page order: header — hero — How It Works — generator form — Try It on Yourself — Our Recent Works — Where Art Meets Algorithm + stats — Try Tattoo Now / downloads — footer.

## §2 Header
One row, sticky at the top: logo "SyncHarbor East" left; nav centre "How It Works", "Our Works", "Reviews", "Contact Us"; lime pill button "Download" right. Hovering a nav link shows a lime underline instantly.

## §3 Hero
H1 "Create Tattoos with AI". Large hero photo of a tattooed torso below/right (placeholder). Line "Scan to Download SyncHarbor East" with a QR-style placeholder. A small scroll-mouse indicator sits near the bottom.

## §4 How It Works
Heading "How It Works" and four sequential steps:
1. "Describe a Tattoo and Choose Options"
2. "Upload a Reference if There Is a Need"
3. "You Can Upscale or Edit Your Results"
4. "See How Tattoos Look on Your Body"

## §5 Generator form
Description field labelled "Describe tattoo*" with the placeholder "Dragon flying above the Sakura"; selects "Choose tattoo placement", "Preferred style", "Choose color"; upload box "Upload tattoo reference"; lime button "Generate". The form is not submitted anywhere.

## §6 Try It on Yourself
Heading "Try It on Yourself" with a phone mockup (placeholder screen showing a tattoo on an arm).

## §7 Our Recent Works
Heading "Our Recent Works", text "Discover an endless variety of tattoo designs created by our talented community members." A horizontal row of community cards (photo placeholder + name, age, country): "Arlo 27 Canada", "Teo 23 Australia", "Rowan 31 USA", "Ellis 38 USA", "Mateo 29 Portugal", "Bohan 22 Ukraine", "Liva 19 Denmark", "Emmi 19 USA", "Cruz, 2… Mexico" (cut off).

## §8 Where Art Meets Algorithm
Heading "Where Art Meets Algorithm", subline "Design, Customize, and Personalize Your Perfect Tattoo with the Precision and Artistry of AI". Four stats: "17k" Number of Downloads, "8.6k" Positive User Reviews, "2.9k" Monthly Active Users, "193k" Generated Tattoo Designs.

## §9 Download block
"Try Tattoo Now" (lime pill), "Or", store badges "Download on the App Store" and "GET IT ON Google Play".

## §10 Footer
"Let's Talk", "GET IN TOUCH", "hello@syncharboreast.example", "Privacy Policy", "CREATED BY NORTHFOLD STUDIO", "©2026SyncHarbor East. All rights reserved".

## §11 Privacy Policy view
Lime heading "Privacy Policy"; intro "This Privacy Policy describes how SyncHarbor East collects, uses, and discloses personal information when you use our mobile application, SyncHarbor East."; section headings "Information We Collect", "1.1 User-Provided Information", "1.2 Tattoo Design Requests", "1.3 Subscription Information", "Use of Information", "Data Retention". Only the top of this page was observed: do not invent body paragraphs beyond short placeholder lines marked as not observed. A link returns to the homepage.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Hero torso photo | No motion observed; static (it was still loading on one load) | unverified | not recorded |
| 2 | Scroll | Top navigation | Stays at the top (sticky) | unverified | not recorded |
| 3 | Hover | "Download" pill | No visible effect | unverified | not recorded |
| 4 | Hover | "How It Works" nav link | Lime underline appears instantly | unverified | not recorded |
| 5 | Scroll | Section headings, cards, phone mockup | Content appears on entering the viewport | unverified | not recorded |

Terminal-only values (not observed): header slide-in 2s on load, scroll-reveal fades of 1s, general transitions `all .3s ease`, a looping scroll-mouse arrow (2s, steps). A gentle 1s fade-in on scroll is acceptable as a stand-in and must be disabled under `prefers-reduced-motion`.

## Responsive
Only desktop was checked. Stack columns to one under 1023px, reduce the H1 to 68px then 48px (767px / 479px), let the community row scroll horizontally.

## What Does Not Exist
Cookie banner, loader, login, working form submission, the remaining Privacy Policy body text, the cut-off part of the "Cruz" card.

## Build
One self-contained `index.html`: inline CSS and JS, hash routing between home and `#/privacy`, sticky header, placeholders drawn with CSS/SVG, generic font stacks, no external requests, no `<video>`.

## Verify
- Black page, white text, lime accent on "Download", "Generate", "Try Tattoo Now" and the Privacy Policy heading.
- Four steps, form labels, nine community cards with the last one cut off, four stats with exact values.
- Footer link "Privacy Policy" opens the second view; the page has no external requests and respects reduced motion.
