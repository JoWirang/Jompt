# Ledgerly Works — Business Spend Management Fintech Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds crisp European fintech company sites: a white sticky header with a centred logo, bold grotesque headlines, a yellow accent, a dark blue CTA and footer, an integrations belt and clear pricing cards.

## Goal
Build a 1:1 replica of Ledgerly Works (https://ledgerlyworks.example, served under `/en`), a fictional spend management platform — "The spend solution for forward-thinking companies" / "First in Europe for business spend". One `index.html` with hash views: Home (`#/`), Pricing (`#/pricing`), About (`#/about`), Contact (`#/contact`), Careers (`#/careers`) and a 404 view (`#/blog` and any unknown path). English copy verbatim.

## Rules
- Copy text verbatim; do not change numbers or dates; keep the curly apostrophes in "We’re" and "it’s".
- Do not add sections, pages, buttons, forms, pop-ups, newsletters or decorations. Videos and moving images become labelled panels with CSS motion, never `<video>`.
- Prices keep their "£" sign; never write three-letter currency codes.
- Colours (visual estimates): white `#FFFFFF` content, dark blue `#0A2540` for CTA and footer, yellow `#FFD02F` for accents and highlights; dark text on white, white text on dark blue; thin grey dividers; radii 8–12px.
- Type: a custom-feeling grotesque sans (headline and text cuts), regular to medium weight. H1 40px on mobile, 58px on desktop. Generic stacks only.
- Transitions: default 150ms; header colour 150ms; link hover 150ms ease-in; menu 350ms cubic-bezier(.22,1,.36,1); integrations belt 20s linear infinite. Breakpoints 576 / 768 / 992 / 1200 / 1440px. Honour `prefers-reduced-motion`.
- The cookie dialog is real on the source: a black box bottom-right on every page, fixed while scrolling, not clicked and not blocking scroll.

---

# Replica Specification

## §1 Identity
- Name: Ledgerly Works. Tab title "Ledgerly Works | The spend solution for forward-thinking companies". Language English (`/en`), no language switcher visible.
- Type: company profile / fintech spend management.

## §2 Header
Full-width white bar: left menu "Solutions", "Resources", "Customers", "Pricing"; centred logo "Ledgerly Works"; right "Log in", "Book a demo", "Get started". Sticky/fixed and unchanged while scrolling. On Careers the header is transparent over the hero photo instead. No loader.

## §3 Home — Hero
H1 "First in Europe for business spend". Intro (summarised on the source): Ledgerly Works is the spend solution for forward-thinking companies — cards, expenses and approvals in one place. Buttons "Get started" and "Book a demo". The hero visual changes between views without a click: a phone mock-up labelled "Small" in one view, a suitcase photo labelled "Medium" in another. Build one variant (phone / "Small") with a note that it rotates; no duration is claimed.

## §4 Home — Sections in order
1. Header and hero.
2. "Trusted by" — a row of company logos (names not verified; partly covered by the cookie dialog) — draw neutral logo placeholders.
3. Stats: "Trusted by 40,000+ companies across Europe", "800+ committed people", "more than 55 nationalities", "across 16 European countries"; founded in Copenhagen in 2015 by co-founders "Jens Ravnholt" and "Nico Parisi".
4. Features / benefits (summarised): company cards, expenses, approvals, integrations.
5. Integrations belt (marquee, row repeated 4×, 20s linear): "Ledgerbird", "BookQuick", "SuiteNet", "Sagewell", "Dynamo ERP", "HubSprout", "CloudForce", "Chatter", "Zaplink", "Workspace Suite", "Oktave ID", "PeopleGrove HR", "TripTrek", "Spendwise", "FreeHand Books".
6. Testimonials carousel "Slide 1 of 3" (only slide 1 seen; content not verified — show a labelled placeholder quote).
7. CTA on dark blue.
8. Footer.
No prices on the home page.

## §5 Cookie dialog (every page)
Black box bottom-right with buttons "Customise Preferences", "Accept All", "Accept Necessary". Fixed while scrolling; covers part of the "Trusted by" logos and the chat button.

## §6 Pricing view
Tab title "Ledgerly Works Pricing | Plans for every business". H2 "A plan for every business" (no H1 on this page). Switch "Billed yearly" shown OFF (yearly prices not verified, not built). Plans, per user / month billed monthly:
- "Start" — "£8" per user / month; credit limit "£5,000"; fees "£5" (card replacement), "£1.50" (ATM withdrawal), "0.90%" (FX fee), "2.00%" (FX).
- "Build" — "£14" per user / month; credit limit "£20,000"; fees "£8", "£1.50", "0.90%", "1.75%".
- "Optimise" — "£18" per user / month; credit limit "£100,000"; fees "£6", "£1.50", "0.90%", "1.49%".
FAQ questions are shown collapsed; answers were not opened and are not built.

## §7 About view
Tab title "About Ledgerly Works | Our story". H1 "We’re Ledgerly Works and this is our story, so far". Key content: founded in Copenhagen in 2015 by Jens Ravnholt and Nico Parisi; "800+ committed people", "more than 55 nationalities", "across 16 European countries"; mission to help companies manage spending better.

## §8 Contact view
Tab title "Contact Ledgerly Works | Get in touch". H1 "Find answers fast". Email "hello@ledgerlyworks.example" (shown four times on the source). No phone number, no contact form.

## §9 Careers view
Tab title "Careers at Ledgerly Works | Join us". Transparent header over a hero photo. H1 "Where craft meets impact". Opening line cut in view: "10 years in," (continuation not verified). Team links "Engineering", "Product", "Design", "Sales", "Marketing", "Operations", "People", "Finance", "Legal", "Customer Success". "How we hire" in 3 steps: "Apply", "Meet the team", "Get an offer" (wording summarised). No job titles or salaries in the first screen.

## §10 404 view (/blog)
Tab title "404 | Ledgerly Works". H1 "Oh no, it’s a 404." Message "We couldn't find the page you were looking for." Button "Check our homepage". Standard footer.

## §11 Footer (dark blue, multi-column)
Address "København" (head office, Denmark) and a London office; "FCA no. 4417302"; "company no. 08815529"; "© 2026". Links: Solutions, Resources, Customers, Pricing, About, Careers, Contact, and legal links Privacy, Terms. No email or phone in the footer.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | White sticky header | Scroll | Same bar stays on top, no change in colour, size or wording | transition-colors 150ms | Verified |
| 2 | Black cookie box bottom-right | Load | Shown on every page, fixed while scrolling; not clicked | not timed | Verified |
| 3 | Hero changes between views | Auto | Phone "Small" in one view, suitcase "Medium" in another | lazy videos played by script when visible; duration not measured | Verified |
| 4 | Integrations belt | Auto | Row repeated 4× | 20s linear infinite | Verified |
| 5 | Testimonial carousel "Slide 1 of 3" | Click | Not clicked | not timed | Not verified |
| 6 | "Billed yearly" switch | Click | Shown OFF, not clicked | not timed | Not verified |
| 7 | Pricing FAQ | Click | Answers collapsed, not opened | not timed | Not verified |
| 8 | "Get started" / "Book a demo" | Click | Not clicked | hover 150ms ease-in | Not verified |
| 9 | Loader / splash | Load | None | — | Does not exist |

## Responsive
Mobile and tablet were not verified. H1 drops to 40px under 768px; the menu collapses; pricing cards stack.

## What Does Not Exist
Loader, yearly prices, FAQ answers, phone numbers, a contact form, sign-in or transactions.

## Build
One self-contained `index.html`, inline CSS and JS, hash routing for six views, CSS marquee belt, static carousel with "Slide 1 of 3", fixed cookie box, generic font stacks, no external requests.

## Verify
- Home: centred logo header, H1 "First in Europe for business spend", stats with "40,000+", "800+", "55", "16", the 15-name belt.
- Pricing shows £8 / £14 / £18 with the fee rows and the switch OFF; there is no H1 on that view.
- `#/blog` shows "Oh no, it’s a 404."; no `<video>`; no external requests.

## Open Questions
Yearly prices, FAQ content, testimonial slides 2–3, the "Trusted by" logo names, hero rotation timing, the destinations of "Get started" / "Book a demo", and mobile layout.
