# Serene Path — Sports Osteopathy Clinic Homepage (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds clean clinic marketing pages: white fixed header, dark photographic hero, blue booking panel and long explanatory sections.

## Goal
Build a 1:1 replica of the Serene Path clinic homepage (serenepath.example), page title "Osteopathy, Massage and Sports Medicine Serene Path Westbridge". One `index.html`, one long scrolling page.

## Rules
- Copy text verbatim. There is no H1 on the homepage; the largest hero text is the H2 "Osteopath in Westbridge".
- No cookie banner, modal, pop-up or sign-in wall. No prices anywhere (no "£"), no testimonials, no phone or email in the footer.
- Header is fixed at the top (white, z-index above everything); a "^" back-to-top button is fixed bottom-right and appears from mid-page.
- Colours: blue #3d85c6, light blue #32d6ff, dark purple #2f2361, red #ff1053, pale background #f1f7ff, white. Fonts: a humanist sans for body, a geometric sans for headings (generic stacks).
- No video, no iframe. Imagery is drawn with CSS gradients / inline SVG.

---

# Replica Specification

## §1 Identity
Serene Path — an osteopathy, sports medicine and physiotherapy clinic in Westbridge serving athletes and teams. Logo text "Serene Path".

## §2 Header
Fixed white bar: logo "Serene Path" left; nav right: Osteopathy, Sports Injuries, Sports Serene Path, Team, Contact, Blog.

## §3 Hero
Dark photo of a sprinter in the starting blocks. H2 "Osteopath in Westbridge", H3 "Serene Path" below it.

## §4 Intro + booking
H2 "Serene Path" with the italic line "Providing leading experts in Human Serene Path." and a short summary. Right: blue panel "Book an Appointment" with button "Book Now".

## §5 Our Services
H3 "Our Services" with six service cards: Osteopathy; Massage; Sports Medicine; Sports Psychology & Motivation; Sports Nutrition; Serene Path Coaching.

## §6 Our Clients
H3 "Our Clients" with three crest logos: Team Albion · Ashford Vale FC · Westbridge City.

## §7 Explanations
H2 "Osteopathy, Sports Medicine & Physiotherapy in Westbridge", then question blocks in order: "What do osteopaths do?", "How can osteopathy help with sports Serene Path?", H2 "Osteopathy" / "What does osteopathy do for athletes?", H2 "Massage" / "How can massage help with sports Serene Path?", H2 "Sports Medicine" / "What does Sports Medicine do for athletes?", H2 "Sports Serene Path" / "Why is Sports Serene Path important?", H2 "Sports Injuries" / "What are Sports Injuries?", H2 "Corporate Sports" / "How can Corporate Sports help?". Alternating image/text rows.

## §8 Meet The Team
H2 "Meet The Team", H3 "Our team has a range of expertise in Sports Medicine, Physiotherapy, Osteopathy, Nutrition, Strength and Conditioning and more.", H3 "The Serene Path Priory Club".

## §9 Footer
"Useful Links"; address lines "The Serene Path Priory Club", "Sir Hollis Road", "Serene Path", "WB1 0ZZ"; "© 2026 Serene Path." Fixed "^" back-to-top button.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Fixed header (position:fixed, top 0, z-index 9999) | none | none | verified |
| 2 | Back-to-top "^" fixed bottom-right, slides in from translateY(105%) | 0.3s | cubic-bezier(.55,0,.1,1) | verified |
| 3 | General transitions | 0.2s / 0.3s | ease | verified |
| 4 | Reveal on enter | 0.65s / 0.7s | cubic-bezier(.05,.2,.1,1) / cubic-bezier(.2,1,.2,1) | verified |
| 5 | Row background zoom-out | 2.5s | cubic-bezier(.1,.55,.4,1) | verified |
| 6 | Down-arrow bounce | 2.3s infinite | ease | verified |
| 7 | Bounce-in | 0.6s | ease-in-out | verified |

## Responsive
Breakpoints 1000px / 999px / 690px: nav collapses to a menu button below 1000px, booking panel and service cards stack to one column below 690px.

## What Does Not Exist
H1 on the homepage, prices, testimonials, footer phone/email, video, iframe, cookie banner, newsletter, reduced-motion rules in the source.

## Build
One `index.html`, inline CSS/JS only, fixed header, back-to-top that appears after half the page, IntersectionObserver reveals. Respect prefers-reduced-motion.

## Verify
- No H1; hero H2 reads "Osteopath in Westbridge".
- Six services, three client crests, eight explanation blocks, team section, footer address.
- No external requests, no media tags.
