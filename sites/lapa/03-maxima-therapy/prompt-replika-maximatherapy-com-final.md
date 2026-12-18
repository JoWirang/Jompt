# Bramble & Oak Works — Nonprofit therapy services landing page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. Rebuild the Bramble & Oak Works home page (brambleoakworks.example) so it matches the source 1:1 in layout, copy, colours, illustration mood and motion, without adding or "improving" anything.

## Goal
Company profile / landing page for therapy services supporting neurodivergent people "from birth to golden age". Categories: Health, Fitness, Illustration, eCommerce. Colours: multiple / green / yellow. Hex values are visual estimates.

## Rules
- Copy text verbatim, including all-caps headings.
- Do not invent testimonial quotes, card paragraphs or program descriptions that were not recorded.
- Add nothing: no newsletter, no extra form, no autoplay on the testimonial carousel.
- The 3 steps show all at once (not an accordion, carousel or tabs).
- Provide a "Skip the journey" link; under reduced motion show all sections statically.

---

# Replica Specification

## §1 Identity
Bramble & Oak Works — brambleoakworks.example. Multi-page: Programs (ABA program, Pediatric Occupational program, Speech & Language program, School Readiness Program), Our Story, Careers, FAQ, Blog, Shop, Contact, Service Areas, Donate. English only, no dark mode, no video, map or 3D. Speaker/audio icon in the header.

## §2 Palette and type
Cream sky #F7EFD8–#FAF3E0, white clouds #FFFFFF, vivid green #2E9E4F, orange-red #E8481C, yellow #F5C518, pink #F27D9D, red Donate pill #E63946, text #1A1A1A. Body/nav: a neutral grotesk sans. Display: a chunky rounded sans; the "ADAPTIVE SKILLS TRAINING" panel uses cream condensed rounded type. Wordmark mostly lowercase with a red dot on the "i". Large radii, pills, white round arrows.

## §3 Header
Logo "Bramble & Oak Works". Menu: "Programs" / "About" / "FAQ" / "Shop". Red pill "Donate", buttons "Find a Service" and "Bramble & Oak Works School". Speaker icon. A floating pill nav "ABOUT / PROGRAMS / WHY US / GET IN TOUCH" stays fixed while scrolling. Hovering Programs opens a large tilted white panel: "Early Intervention (Birth to 3 Years)", "Adaptive Skills Training (Ages 3-18)", "Transition and Adult Services (Ages 18+)", "Family and Carer Support (All Ages)".

## §4 Hero
Cream sky with flat white clouds. Headline "The journey of a different kind of mind." Flat illustration: a child on a red bike, a giant pencil tree, a person reading, a red/pink wavy balloon, an orange rounded panel "ADAPTIVE SKILLS TRAINING", white round arrows. The right arrow "→" navigates to the Adaptive Skills Training page. A "Scroll down" button jumps to the service cards. Static while idle.

## §5 Marquee
"We don't treat disabilities. We support differences, from birth to golden age." Continuous; pauses on hover/focus.

## §6 Stacked service cards
"Child Development Services" (yellow) → "Speech Services" (blue) → "Occupational Services" (red). Each card pins in turn and the card above rotates slightly as the next arrives.

## §7 Age bands
- "THE FIRST YEARS MATTER MOST" — "Early Intervention" — card "0–3 Years".
- "THE CHILDHOOD & SCHOOL YEARS" — cards "3–7 Years", "7–14 Years".
- "ADOLESCENCE & BEYOND" — card "14+ Years".
Each card has a "See all programs" link.

## §8 Steps, testimonials, footer
"GET STARTED IN 3 SIMPLE STEPS": 1 "Tell us about your child", 2 "We build your child's journey", 3 "Begin your first session". Testimonial carousel with "1/5" pagination and white round prev/next arrows (5 slides). Footer tagline "See life from a different angle"; contact hello@brambleoakworks.example, +1 555 0142, Harbor City; links Employee Login, Privacy Policy, Terms of Use, Accessibility Statement.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Hero intro | load | short wipe from beige sky into the hero | Verified |
| 2 | Idle hero | none | nothing moves while idle | Verified |
| 3 | Pill nav | scroll | stays fixed | Verified |
| 4 | Stacked cards | scroll | cards pin in turn, previous card rotates slightly | Verified |
| 5 | Programs dropdown | hover | tilted white panel opens | Verified |
| 6 | Scroll down | click | jumps to service cards | Verified |
| 7 | Marquee | continuous | scrolls, pauses on hover | Verified |
| 8 | Testimonials | click | prev/next, counter updates | Verified |

## Responsive
Desktop observed. On mobile collapse the menu into the floating pill, stack cards full-width and keep the marquee single-line.

## What Does Not Exist
No pricing page (Donate CTA and Shop link only), no newsletter, no copyright line, no video, no map, no autoplaying carousel.

## Build
One HTML file, inline CSS/JS, illustration in inline SVG and CSS shapes, sticky stacked cards, accessible carousel buttons with labels.

## Verify
- Every verbatim string above is present; 3 steps visible together; counter reads "1/5".
- Reduced motion disables the marquee, rotations and pinning.
