# Ridgeline 12 — Frontier AI Talent & Executive Search Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, editorial B2B sites: a black theme, a large sans hero headline whose words blur into focus, small uppercase section labels, serif accents, data-rich case cards that slide sideways on scroll, and a calm founder section.

## Goal
Build a 1:1 replica of the Ridgeline 12 site — "Ridgeline 12 — Frontier AI Talent & Executive Search", a fictional founder-led, data-driven talent search firm. One `index.html` with the homepage and a 404 view used for `#/pricing`, `#/about`, `#/blog`, `#/contact`, `#/careers` (same header and footer). English copy verbatim.

## Rules
- Copy the observed text verbatim, including "Connect Linkedin" (lower-case "i"), "Track Record" in the footer nav vs "Track record" as the section heading, "L3–L8", "optimise" (British spelling), "1st Offer accepted".
- Keep numbers exactly: "3,500+ hours", "120+", "5", "21 Months", "27", "1 Month", "24", "3 Months", "© 2026", "#10293847", "ZX000123".
- Paragraphs that were blurred or listing-only are summarised, not quoted; mark nothing as a quote unless it was seen. The founder testimonial shows only the role "Large-scale Infra Engineer" plus a panel "quote text not verified".
- "A founder-led, data-driven talent search firm" and "Intelligence" are plain text labels (listing-only), not headings.
- No modal, pop-up, cookie banner or sign-in wall. No product, price, street address or phone. No `<video>` (the source's raw videos never rendered).
- Dark theme: near-black background, off-white text, muted grey secondary text, one restrained warm accent for buttons. Fonts: a grotesque sans for headings and UI, a monospace for small labels and stats, a text serif for italic accents — generic stacks only. Hero H1 56px desktop, 40px under 64rem; H2s small and uppercase.

---

# Replica Specification

## §1 Identity
- Name: Ridgeline 12 (Ridgeline 12 Ltd). Type: one-page firm site for frontier AI talent and executive search.
- Tab title on every view: "Ridgeline 12 — Frontier AI Talent & Executive Search".

## §2 Header
Wordmark "Ridgeline 12"; nav "Thesis", "Engagements", "Results"; button "Talk to us". No motion observed.

## §3 Hero
- H1 "We connect frontier AI researchers and engineers with work worth doing" — words enter blurred (opacity 0, blur 10px, y 10px) and sharpen one by one.
- Large photo: a person in a pale room (placeholder).
- Buttons "Book a discovery call" and "Browse our intelligence".
- Plain line: "A founder-led, data-driven talent search firm".

## §4 Our thesis
- Small H2 "Our thesis"; second H1 "Frontier AI hiring is harder than it needs to be".
- Summary paragraph: frontier hiring is slow and opaque, expectations are misaligned, and the talent pool is small and hard to reach — Ridgeline 12 is the specialist route.
- Three cards (summaries): "Compensation Asymmetry" — pay misalignment surfaces late, when both sides are most invested; Ridgeline 12 knows real packages across labs and seniority. "Knowledge Gap" — the frontier pool is smaller and more nuanced than it looks; Ridgeline 12 understands the work deeply. "Access Gap" — top talent rarely appears on the open market; 3,500+ hours of conversations connect the right people.

## §5 How we work
- Small H2 "How we work".
- H3 "Two ways to work with Ridgeline 12, both backed by 3,500+ hours in the frontier AI talent market and our experience making placements from [rotating name]" — the last word cycles: Northwind, Atlas, Corvid, Voltaic (Corvid was captured).
- H3 "Embedded" — a retained partnership that makes Ridgeline 12 an extension of the client's team.
- H3 "Search" — a focused, success-based engagement for one critical hire.
- Button "Brief the founder".

## §6 Track record
Small H2 "Track record". Vertical scroll moves the three cards horizontally.
1. H3 "From Northwind" — "A complex, high-bar mandate. Placed." — stats "120+ Conversations", "5 Cleared bar", "21 Months" — intelligence "L3–L8 comp analysis across labs and startups", "Competing lab hiring and retention structures".
2. H3 "From Corvid" — "A pivotal hire delivered through a strong relationship" — "27 Conversations", "1st Offer accepted", "1 Month" — "Lab tier structures and role expectations", "Candidate motivations — what top researchers actually optimise for".
3. H3 "From Moonridge" — "The most contested hire in frontier AI right now. We delivered." — "24 Conversations", "1st Offer accepted", "3 Months" — "Lab-specific research direction", "Competing AI lab compensation structures".

## §7 What we learned in the field
Small H2 "What we learned in the field"; card label "Intelligence".

## §8 Meet the founder
- Small H2 "Meet the founder"; H3 "Marcus Ellery"; role "Founder"; portrait placeholder.
- Summary: Marcus Ellery left an executive search firm two years ago to build a deeply embedded frontier-AI talent practice that values depth, relationships and intelligence over speed, volume and transactions — work about discovery and finding the people others say do not exist.
- Testimonial: role "Large-scale Infra Engineer" + "quote text not verified".
- Closing H3 "Founder-led. Data-driven. Frontier-focused." with a second "Brief the founder" button.

## §9 Footer
"Contact hello@ridgeline12.example", "Connect Linkedin", "© 2026 Ridgeline 12 Ltd. Registered in England & Wales: #10293847. ICO Registered, reference: ZX000123", "Privacy policy"; footer nav "Home", "Thesis", "Intelligence", "Expertise", "Track Record". A large empty black area sits below the footer.

## §10 404 view
Same header/footer; H1 "404" drawn as blurred, striped digits; "Seems like something went wrong"; button "Book discovery call".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero words enter blurred then sharp | not measured (replica: .4s per word, staggered) | not recorded | Verified |
| 2 | Rotating company name | not measured (replica: every 4s) | not recorded | Verified |
| 3 | Track-record cards move horizontally on vertical scroll | tied to scroll | — | Verified |
| 4 | Blurred striped "404" | static | — | Verified |
| 5 | CSS keyframes | none (motion is JS-driven) | — | Verified |
| 6 | Autoplay video / other moving media | none | — | Verified |
| 7 | First load blank white, then renders | not measured | — | Verified (not replicated) |
| 8 | Right-edge images pending while scrolling | loading only | — | Verified (not replicated) |
| 9 | Buttons / header | no motion | — | Verified |
| 10 | Empty black area below footer | static | — | Verified |

## Responsive
Under 64rem: hero H1 40px; thesis and track-record cards go from 3 columns to 1 and the horizontal scroll becomes a vertical stack.

## What Does Not Exist
Products, prices, address, phone, modals, pop-ups, cookie banner, sign-in, video, distinct sub-pages, testimonial quote text.

## Build
One `index.html` with inline CSS and JS: staggered word blur-in, rotating name every 4s, sticky track-record section translating its card row from vertical scroll, hash routing for the 404 view, gradient/SVG placeholders for photos. Respect `prefers-reduced-motion` (words visible, rotation stopped, cards stacked). No external requests.

## Verify
- Hero words sharpen one by one; rotating name cycles Northwind → Atlas → Corvid → Voltaic.
- Three track-record cards with exact stats slide sideways while scrolling.
- `#/about` shows the blurred "404" view with "Book discovery call"; no `<video>`, no external requests.
