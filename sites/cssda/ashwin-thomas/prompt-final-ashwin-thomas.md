# Bramble Labs 67 — Developer & Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds websites as faithful 1:1 replicas.

## Goal
Rebuild the Bramble Labs 67 portfolio (https://bramblelabs67.example), a personal developer/designer site with homepage, About and a 404 page, exactly as specified below. Build only from this specification.

## Rules
1. Copy text verbatim, including the site's own spelling "Devoleper. Designer.".
2. Project and section summaries were not captured verbatim; do not invent long copy.
3. The loader exists: logo "b." + "Loading" + percentage ("Loading pixels 100%"), then it hides itself.
4. Views: Home, About, 404 (/pricing, /blog, /contact, /careers).
5. Replace the 3D blue cube and the About illustration with CSS/SVG placeholders. No video or iframe.
6. Generic font stacks (grotesk sans, geometric sans).
7. Only animate what §8A lists.

---

# Replica Specification

## §1 Identity
- Name: Bramble Labs 67. Tab "Bramble Labs 67 | Web developer, Designer"; 404 tab "Page not found".

## §2 Palette and Typography
- Text #020202; backgrounds #fff / #f1f5f9; loader #edf2f4; dark grey #1b1b1b; greys #e4e4e4 / #788585; blues #36597d / #4f6d7a / #dbe9ee; red #f04248.

## §3 Header
- Logo "b." top left; pill nav "Home", "About", "Works", "Contact".

## §4 Hero
- H4 "Hi, I am"; H1 "Bramble Labs 67" in two layers (outline over solid); H2 "I doodle, design, and develop websites."; blue 3D cube. No CTA above the fold.

## §5 My Work
- Verdantia ("Social media app"), InfoValley ("Website, Web Application"), Disa ("Branding, web design, development."), Disa Learning App ("Online Learning Platform"), Gyan Bridge ("Social media app"); each with "View Project" / "View website"; link "View All Works".

## §6 I am
- "I am," / "a developer and designer" / "based in Coastline Province." / "I am an Electrical Engineer"; links "Download CV", "See my work".
- Stats: "2+" Years of Experience; "50+" Projects Done; "10+" Happy Clients; "02" Published Articles; "100%" Dedication.

## §7 My Skills
- Front-End: HTML5, CSS3, JavaScript, ReactJs, NextJs. Back-End: NodeJs, ExpressJs, MongoDB. Tools: GitHub, Figma, Webflow.

## §8 Recent Articles
- "A Guide to the Webflow Design System" (13 Dec, 2023); "How to Write a Website Design Brief (And Why You Need One)" (12 Dec, 2023); "Is the Future of Software Engineering No-Code?" (11 Dec, 2023).

## §9 Comment, contact, footer
- "Leave a comment": Name / Email / Website / Comment + "Submit".
- "Get In Touch", "Thank you for visiting my website!", LinkedIn, GitHub, Instagram, Facebook, Twitter.
- Footer: "Bramble Labs 67", "UI developer, designer", Phone +91 00000 00000, Email hello@bramblelabs67.example, "2026© All rights reserved | Bramble Labs 67.", "Devoleper. Designer.".

## §10 About and 404
- About: H1 "Developer, Designer", H2 "Electrical engineer by degree, developer by choice.", "About" highlighted, illustration of a bearded man in a "NEW YORK" t-shirt in a blue circle.
- 404: H1 "Page not found", broken-link sentence, link "“page not found” support guide".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Rotating circular text | 8s infinite | linear | Verified |
| 2 | Page mask transition | 3s | cubic-bezier(.175,.885,.32,1.275) | Verified |
| 3 | Button arrow float on hover | 2s infinite | ease-out | Verified |
| 4 | Loading arrow | 1s infinite | ease-out | Verified |
| 5 | General transitions | .4s | ease-out | Verified |
| 6 | Springy transitions | .4s | cubic-bezier(.175,.885,.32,1.275) | Verified |
| 7 | Loader with % (JS) | not recorded | — | Verified |

## Responsive
- Only desktop observed.

## What Does Not Exist
- No prices, testimonials, video or iframe. Source has no reduced-motion rules (replica adds them).

## Build
- One self-contained index.html with Home, About and 404 views, inline CSS/JS, placeholders, reduced-motion support.

## Verify
- Loader counts to 100% and hides; nav switches views; stats and articles present; no external requests.
