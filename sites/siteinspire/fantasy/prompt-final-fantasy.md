# Vespera 28 — AI-Native Digital Product Design Agency (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds dark, motion-led agency sites exactly as observed, without redesigning anything.

## Goal
Build a 1:1 replica of Vespera 28 (vespera28.example), a fictional AI-native digital product design agency, as one `index.html` with hash views: home `#/`, `#/impact` (the /about redirect), `#/contact`, `#/careers`, and the 404 view used for `#/pricing` and `#/blog`. English copy verbatim.

## Rules
- Copy text verbatim; do not complete unrecorded text.
- Black page, white text, grey #8a8a8a for secondary text, light #f2f2f2 panels. System sans-serif.
- The black full-screen "Vespera 28" intro fades in on every load (the source has it); keep it short, skip it with reduced motion.
- Use the measured transitions in §8A; other durations are "not recorded".
- Car visual, 3D sequence and shapes become CSS-gradient / inline-SVG panels. No `<video>`.
- No prices, no testimonials. The contact form is not submitted anywhere.

---

# Replica Specification

## §1 Identity
Name "Vespera 28". Home title "Vespera 28 | AI-Native Digital Product Design Agency". Impact title "About Vespera 28: Products, Brands and AI Systems Since 1999". Contact title "Contact | Digital Product & AI Design Agency | Vespera 28". Careers title "Design Agency Careers: Build with Us | Vespera 28". 404 title empty.

## §2 Header
Logo "Vespera 28" left, button "Menu" right.

## §3 Hero
Dark car visual with light streaks; display text "Lead by Design"; down-arrow button and "Explore" button. Two H1s (not legible in screenshots, keep visually hidden): "Vespera 28 designs and builds digital products, brand experiences, and intelligent systems." and "We partner with ambitious companies to turn ideas into impact."

## §4 Statement
H2 "As technology radically changes our world, we help our clients adapt and accelerate, transforming their platforms, people, and process to lead." H2 "Driving AI transformation for products, platforms, and people." plus a summary paragraph.

## §5 Capabilities
H2 "01 Intelligent Systems", H2 "02 Digital Products", H2 "03 Brand Experiences" with an animated line-graph cursor panel.

## §6 Case study
H2 "Case study", H3 "Stride x Legend", button "VIEW". Scroll-driven 3D sequence (visuals only): fight-league tablet, Pennant phone, family animation TV, Stride x Legend close-up, cruise/weather phones, Kolvane laptop, streaming and cloud-software cars.

## §7 Closing statements
H2 "For 25 years, we've helped our partners win their place in the hands, homes, and hearts of millions— combining world-class research, design, and technology to realize the unprecedented." H2 "The creative company chosen by leaders to envision tomorrow—and launch it today." H2 "Let's talk. We'd love to hear from you." + "Contact" button.

## §8 Footer
"Contact" button, "© 2026 Vespera 28", "Privacy & Terms".

## §9 Sub-views
- 404 (`#/pricing`, `#/blog`): small "404", large "Page Not Found", button "Take me home". No H1/H2.
- Impact: H1 "Impact"; H2 "REAL WORK. REAL IMPACT."; H2 "Anyone can use AI. Not everyone can make it matter."; stats "25+" years of leadership, "30+" awards won, "80%" Global Brand Index Top 10 brands, "2.5bn+" users impacted; H2 "FIRSTS" with AI-designed products, AI-powered campaigns, real-time multiplayer 3D brand worlds, AI-native enterprise platforms, human-AI design teams; H2 "80% of Global Brand Index' Top 10 Global Brands choose Vespera 28 as their design partner."
- Contact: H1 "Get in touch", "We'd love to hear from you and your team"; buttons "Inquiries", "Find us", "Follow us"; hello@vespera28.example; +1 555-010-0028; form fields Your Name, Company name, Your email, Message, How did you find us?, What's your estimated budget?, checkbox "I agree to privacy policy", "Submit". No H2.
- Careers: H1 "Build with us."; H2 "Our offices" — NORTH HARBOR, BAYSIDE, SUNVALE, KINGSBRIDGE; values: Creativity is our superpower; Designers at heart; Built to last; Culture of craft; Make it fun. No job listings.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Black "Vespera 28" intro fade | not recorded | not recorded | verified |
| 2 | Pinned 3D scroll sequence | scroll-bound | not recorded | verified |
| 3 | Hero car visual morph | not recorded | not recorded | verified |
| 4 | Transform | .3s/.5s/.75s/1.25s | cubic-bezier(.19,1,.22,1) | verified |
| 5 | Opacity | .35s/.5s | ease-out | verified |
| 6 | Border-color | .3s | ease-out | verified |
| 7 | Grid-template-rows | .5s | cubic-bezier(.16,.72,.26,1) | verified |
| 8 | Line-graph cursor | not recorded | not recorded | verified |

## Responsive
Breakpoints 650px and 1440px. Below 650px stats go to two columns and the form to one column.

## What Does Not Exist
Prices, testimonials, blog listing, job vacancies, real video playback.

## Build
One `index.html`, inline CSS and JS, hash routing, gradient/SVG visuals, short intro overlay.

## Verify
- Home: intro, hero "Lead by Design", three capabilities, case study, closing statements, footer.
- Sub-views match §9. No external requests; reduced motion removes intro and movement.
