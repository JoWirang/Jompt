# HarborVault Studio — Creative Studio Company Profile (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (UI design, interaction design, visual hierarchy, responsive design, accessibility). You rebuild sites exactly; you never "improve" them.

## Goal
Rebuild the HarborVault Studio homepage (harborvaultstudio.example), a portfolio-led creative studio, as a 1:1 replica: layout, copy, numbers, colours, components, motion and behaviour. One self-contained `index.html` with inline CSS and JS, imagery drawn with CSS gradients or inline SVG, no external assets and no `<video>`.

## Rules
- Copy text verbatim. Do not paraphrase, shorten, or change case or punctuation. All-caps stays all-caps.
- Do not fix original typos: the form keeps "Your e-mail".
- Do not change numbers or dates: "© 2026 HarborVault Studio" stays as is.
- Add nothing: no extra sections, pages, buttons, popups, cookie banner, newsletter, eyebrow labels, tickers or loader.
- Do not move elements: "Grounded in Perth & Sydney. Built for the world." stays in the footer; "IT STARTS IN THE HarborVault Studio" stays above the enquiry form.
- Keep the wordmark condensed and heavy; hero copy is bold small type.
- The H1 is recorded truncated — write it exactly with the ellipsis, never invent an ending.
- Replace all photography with generated-looking gradient circles of the same composition.
- If a detail is uncertain, pick the version closest to the source and list it under What Does Not Exist / uncertain notes.

---

# Replica Specification

## §1 Identity
HarborVault Studio — company profile / landing page for a portfolio-driven creative studio. Page title: "HarborVault Studio | Global Creative Studio for Real World Brands". Light theme only, English only, static marketing content.

## §2 Site map
Multi-page: Home (logo), About, Work (slug "work-grid", not "/work"), Journal, Contact. Children: case studies under /work/…, journal articles under /journal/…. Footer-only legal pages: Privacy Policy, Terms & Conditions. Social links in the footer: Lensfeed, Cliptok Social, Pinboardly. The replica builds the homepage.

## §3 Palette (visual estimates)
Background white `#FFFFFF`; text black `#000000`–`#111111`; nav pills light grey `#EDEDED`–`#F2F2F2`; "Contact" pill black with white text. Hero circle accents: metallic silver, neon lime `#B8FF00`–`#C6FF2E`, black with blue flame `#2E6BFF`, red/orange `#FF3B1F`–`#FF7A00`, lavender `#C9B8E8` with dark rose `#7A2E4A`. Footer wordmark has a chrome/glass gradient (silver to grey-blue).

## §4 Typography
Wordmark "HarborVault Studio": black, condensed, heavy, centred in the header. Footer repeats it as a very large chrome wordmark. Hero lines in bold small type. Work taglines bold all-caps. No font names are published — use generic stacks. Fully rounded pills; hero shapes are perfect circles.

## §5 Header
One persistent row. Left: light grey pills "About" / "Work" / "Journal". Centre: wordmark (links Home). Right: black pill "Contact". No search, cart, account, language picker, theme toggle or clock.

## §6 Hero
A horizontal row of five large circles, cropped at both page edges: 1 metallic bubbles; 2 neon lime gridded sphere; 3 black circle with blue flame; 4 red/orange striped sphere; 5 lavender circle with a dark rose flower. Image names in code (duplicated, implying a loop): "HarborVault Studio Brand", "Organic Flower", "Liquid Gradient", "Plant Lilac", "Microorganism". Bottom-left in bold small type: "Welcome to the harborverse." / "A creative ecosystem for real world brands." Offices listed: London / New York / Jakarta.
H1 (truncated, write as is): "HarborVault Studio is a global creative studio building for the deeply invested, the sick start-ups and the cool g…"

## §7 Selected Works
Heading "Selected Works". Items (name — tagline):
- FieldNtry — "REAL STORIES, MASTERFULLY TOLD"
- Marisa Delvane — "A DIGITAL SANCTUARY FOR A GLOBAL FASHION MUSE"
- Homeset — "A SECOND HOME FOR THE SPORTING SPIRIT"
- KLOV — "ADULT PERFORMANCE WITH SCHOOLYARD ENERGY"
- Vace — "HUMAN LONGEVITY, ENGINEERED"
Link "See All Work" → work-grid.

## §8 Services, Press, Journal, CTA
- "Services": Brand, Digital, Content, Motion, Print (no descriptions recorded).
- Press logos: Ledger Weekly, The Snare, P&Q Awards, Quick Firm, Maker Review, Hypefold, MX, It's Good Here, Highstreetly, Hazed, Voguera, Compound Mag.
- "PRESS & PERSPECTIVES": "The 80/20 Rule of Social Content" / "Building Vace" / "A Brand Universe vs. a Brand Guide".
- "Journal": "The 80/20 rule: A guide to a well-balanced branding ecosystem" (different casing from the press item — keep both).
- CTA "IT STARTS IN THE HarborVault Studio" with form fields "Full name" / "Your e-mail" / "Your message" / button "Submit".

## §9 Footer
Email hello@harborvaultstudio.example. "Grounded in Perth & Sydney. Built for the world." "© 2026 HarborVault Studio". Social: Lensfeed / Cliptok Social / Pinboardly. Legal: Privacy Policy, Terms & Conditions. Nav repeated. Very large chrome wordmark.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Slow hero reveal | load | Page white at first, hero circles appear after decode (~8 s live); no named preloader | Verified |
| 2 | Hero marquee | auto | Five circles duplicated in code imply a loop; a 6.5 s pixel sample showed no movement | Not observed — keep a slow, gentle drift |
| 3 | Work card hover | hover | FieldNtry card swaps still for moving footage, silent, no controls | Verified (replica: gradient shift) |
| 4 | Scroll reveal | scroll | Intro and Selected Works appear on scroll; no measured fade | Verified |
| 5 | Footer chrome wordmark | auto | Static or animated not recorded | Not observed |
Durations and easings were not recorded; choose natural values.

## Responsive
Only desktop was observed. Use a basic fallback: circles shrink, nav pills wrap, works list stacks below 720px.

## What Does Not Exist
No shop, cart, prices, account, dashboard, live data, language picker, theme toggle, login, popup, cookie banner, newsletter or loader. Uncertain: H1 ending, About/Work/Contact contents, service descriptions, header scroll behaviour.

## Build
Single `index.html`: header → hero (circle row + copy) → H1 → Selected Works → Services → press logos → Press & Perspectives → Journal → CTA + form → footer. Inline CSS/JS only, generic fonts, gradient circles for imagery, `prefers-reduced-motion` stops the drift.

## Verify
Compare replica and source side by side, section by section. Report differences as No. | Section | Source | Replica | Fix | Priority (Critical/High/Medium/Low), ordered: architecture and type first, then missing or invented elements, then paraphrased copy, then small details.
