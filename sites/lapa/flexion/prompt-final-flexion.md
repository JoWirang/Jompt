# Lumen Craft 55 — Humanoid Robotics AI Company Site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds editorial deep-tech company sites 1:1: warm off-white pages, a sticky white pill navigation, numbered section labels ("/001") and large full-bleed robot imagery rendered as labelled placeholder panels.

## Goal
Rebuild Lumen Craft 55 (https://lumencraft55.example), a company building one foundation model for general-purpose humanoid robots, as one `index.html` covering the homepage. The observed sub-pages (/pricing and /blog are identical 404 pages; /about, /contact and /careers were read only above the fold) are documented below so they can be added as extra views or files, but the homepage is the deliverable.

## Rules
1. Copy text verbatim from the specification below; invent no copy. Keep the year "© 2025" and the dates "Aug 14, 2026", "Aug 11, 2026", "Jul 31, 2026" exactly.
2. The homepage has NO `<h1>`. The hero headline "One model deployable on any morphology capable of performing any task." is plain large text (its heading level was not verified). Section titles are `<h2>`.
3. Do not build model statistics, founder names or any prices; none were recorded.
4. The hero, the 404 background and the about/contact/careers heroes are labelled placeholder panels (CSS gradients), never `<video>`. The raw source had 4 looping muted video elements of one file that never showed as a player; "Watch video" is an inert link.
5. Header: logo "Lumen Craft 55" on the left; links "Technology", "About", "Careers", "News", "Contact" inside a white pill on the right; the header stays fixed at the top while scrolling.
6. Colours (measured CSS tokens): #f3f2ef (page), #f7f5f2 (light surface), #2f2625 (ink), #8c8c8c (muted), #179aeb (blue accent), #061b12 (deep green-black), plus the gradient set #d38eec, #ff86c6, #ffc4bc, #ff793f, #cc6002. Fonts: generic stacks only — a medium-weight grotesk for display, a system sans for body, a monospace for the "/001" labels.
7. No loader, no cookie dialog, no pop-up (none observed).
8. Breakpoints from the source CSS: max-width 809.98px / 1199px / 1439px, min-width 810px / 1200px / 1440px.

---

# Replica Specification

## §1 Identity
Lumen Craft 55 — "the unified intelligence layer for the next generation of humanoid robots". Meta description: "Lumen Craft 55 combines command, motion and control into one unified foundation model deployable at scale across all robot morphologies." Tab title: not recorded.

## §2 Header
Sticky: logo "Lumen Craft 55" left; white pill right with "Technology", "About", "Careers", "News", "Contact". Same header on every sub-page.

## §3 Hero
Full-bleed humanoid-robot panel (labelled placeholder, not a video). Large plain text (not an H1): "One model deployable on any morphology capable of performing any task." | "Watch video" | button "Discover the technology".

## §4 Intro
H2 "Lumen Craft 55 is building the unified intelligence layer for the next generation of humanoid robots". Paragraph (summarised, not copied in the source capture): today's robot software is fragmented; Lumen Craft 55 aims to replace it with one general-purpose foundation model.

## §5 /001 The Problem
Label "/001 The Problem" | "Current approaches do not scale" | "Humanoid robots are fragmented by software" | "One model. Every humanoid."

## §6 /002 Lumen Craft 55's Model
Label "/002 Lumen Craft 55's Model" | H2 "The brain behind every robot" | "Learn more" | "Watch video" | headline "Lumen Craft 55 builds a foundation model for general-purpose humanoid intelligence" | tabs/labels "Lumen Craft 55's AI System", "World Model", "Human Data", "Generalist Policy", "RoboVerse".

## §7 Morphologies
"Deployable on any morphology" | "Morphologies" | robot cards "Strider G1", "Strider H1", "Quarto GR-2", "Halvar G1", "Halvar G1 Pro", "Strider H1-2", "Axion A2", "Axion G1" | H2 "Explore the technology behind Lumen Craft 55" | button "Explore Technology".

## §8 /003 Insights / News
Label "/003 Insights" | H2 "We're building robot AI for real-world impact" | articles: "The Generalist era is here" — "Aug 14, 2026"; "Training the Brain of a Robot" — "Aug 11, 2026"; "Deploying Generalist Models on Real Robots" — "Jul 31, 2026" | link "See all News".

## §9 /004 Open Roles
Label "/004 Open Roles" | "Shape the future" | "Building the robots' brain" | "We're rewriting the rules of robotics. Join us to help build the intelligence powering the next generation of humanoids." | table columns "Position", "Department", "Location"; roles in AI Engineering and Software Engineering, located in "Zürich, Switzerland" and "San Francisco, United States" (individual role titles were not recorded verbatim; show department + location rows only).

## §10 Hear from our Founders
H2 "Hear from our Founders" directly above the footer CTA. Founder names were not legible — do not build them.

## §11 Footer CTA and footer
"Shape the Future" | very large "Lumen Craft 55" | H2 "Whether you're interested in our product, partnerships, or joining our team, we'd love to hear from you." | button "Get in Touch".
Columns: "Explore" — "Technology", "About", "Careers", "News"; "Connect" — "LinkedIn", "X / Twitter", "Youtube"; "Contact" — "Reach out", "Talgasse 30 8099 Zurich, Switzerland", "1004 Example Avenue, San Francisco, CA, 94199, United States". Bottom: "Privacy Policy", "Imprint", "© 2025 Lumen Craft 55 Robotics AG".

## §12 Sub-pages (reference)
- /pricing and /blog: identical 404. H1 "Page Not Found" | "The page you are looking for does not exist or may have been moved." | "Back to Home". Background: robot photo with "Lumen Craft 55 ROBOTICS" on the chest and a glowing blue face (placeholder panel). No pricing content.
- /about (above the fold only): H1 "Our Team" | "/003 The Team" | "Shape the future" | "Building the robots' brain" | a heading starting "We are a…". The hero image area was black / still loading at capture.
- /contact (above the fold only): H1 "Get in touch" over a robot-in-the-mountains panel. Form: "Inquiry Reason" (select, default "Sales"; options "Investor", "Partnerships", "Sales", "Suppliers", "Media", "Candidates", "Other"), "Full Name" (placeholder "Your name"), "Email", "Message" (placeholder "Enter a message..."), button "Send message". Not submitted.
- /careers (above the fold only): H1 "We're Building the Team" | "/004 Open Roles" | "Shape the future" | "Building the robots' brain" | the same intro sentence | table head "Position", "Department", "Location" with an empty body and a note panel. Hero: close-up of a robot head and shoulders with "Lumen Craft 55 ROBOTICS" and "EYE" (placeholder panel).

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero headline (plain text) | not recorded (JS-driven builder; no animation/transition rules in CSS) | not recorded | not verified |
| 2 | Loader | 0 "loader" in raw HTML | not recorded | not verified |
| 3 | Raw-HTML video ×4 (same file, loop, muted, playsinline) | not recorded | not recorded | not verified — not built |
| 4 | Header (sticky white pill) | sticky, observed | not recorded | verified |
| 5 | Buttons / hover | no transition rules in CSS | not recorded | not verified |
| 6 | Scroll reveal | not recorded (no @keyframes in CSS) | not recorded | not verified |
| 7 | Cookie / modal | none observed | — | not verified |
| 8 | Footer | not recorded | not recorded | not verified |
| 9 | Morphology card carousel | not recorded (JS-driven) | not recorded | not verified |

Build note: a gentle opacity/translate reveal (0.6s ease) is allowed as an implementation detail, disabled under `prefers-reduced-motion`.

## Responsive
Source breakpoints 810 / 1200 / 1440px. Under 810px: nav pill collapses to logo + "Contact", hero text drops to ~40px, morphology cards become a horizontal scroll row, news and roles stack to one column, footer columns stack.

## What Does Not Exist
H1 on the homepage, prices, model statistics, founder names or portraits, a playing video, a loader, a cookie dialog, a blog listing (the nav uses "News").

## Build
One self-contained `index.html`: inline CSS and JS only, generic font stacks, gradient/SVG placeholders for every image, no external requests, no `<video>` or `<audio>`.

## Verify
No `<h1>` on the homepage; hero headline text exact; 8 morphology names; 3 news items with exact dates; roles table with Position / Department / Location; footer addresses and "© 2025 Lumen Craft 55 Robotics AG"; no prices; no external URLs.
