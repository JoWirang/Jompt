# Halcyon Co North — Product Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds personal portfolio sites exactly as observed, without redesigning or adding anything.

## Goal
Build a 1:1 replica of Halcyon Co North (halcyonconorth.example), the fictional portfolio of a product designer. One `index.html` with hash views: the home page, `#/about`, and one shared 404 template for `#/pricing`, `#/blog`, `#/contact` and `#/careers`. English copy verbatim.

## Rules
- Copy text verbatim. Add nothing: no prices, cookie dialog, loader, video or iframe.
- Never invent testimonial quotes: each testimonial is a name and role with the note "Quote text not verified".
- Heading levels: the only `<h1>` on the home page is "Projects (05)"; the hero greeting and the About heading "How I got here" are display text, not `<h1>`. The 404 template's `<h1>` is "Page not found".
- Colours and fonts in words: very light grey page, near-black text, a bright sky-blue accent with a deep indigo second accent and a fresh green highlight. An elegant light serif (with italic) for display, a monospace for small labels, a clean sans for body. Use generic font stacks.
- Photos and project shots are CSS-gradient panels. Durations were not recorded except the clock (one tick per second); use gentle placeholders and respect `prefers-reduced-motion`.
- Only desktop was observed.

---

# Replica Specification

## §1 Identity
Name "Halcyon Co North"; site type: one-person product-design portfolio; tab title "Halcyon Co North" (404 tab: "Page Not Found | Site Builder").

## §2 Header
"Menu", "Resume", a pill "Available for new projects" with a small pulsing blue dot, and a live clock at top right labelled "PST", ticking every second.

## §3 Hero
"Hey, I'm Halcyon Co North." then "I design calm, clear, and delightful experiences." Intro line: "A product designer based in Coralport, with 6+ years of experience, previously at Frameworks Co, Noteloom and Platefeed, working at the intersection of design, technology and storytelling." Links "Explore my work ↓" and "More about me".

## §4 Stats
"6+ Years", "30+ Projects", "2× Design awards", "98% Happy clients".

## §5 About me
Section heading "About me".

## §6 Selected projects
Label "Selected projects", `<h1>` "Projects (05)" set very large. Five large cards that stack and slide over one another on scroll, each with "View Case Study →": "01 Northvane AI" (2025), "02 Sortwell" (2025), "03 Site Builder Template" (2025), "04 Noteloom" (2024), "05 Flow" (2024). Link "View all projects".

## §7 What people say
Four name-only panels: "Mira Okafor" (Product Manager, Platefeed), "Jonas Pereira" (Founder, Sortwell), "Lena Varga" (Design Lead, Noteloom), "Tomas Reyes" (CEO, Northvane AI), each with only "Quote text not verified".

## §8 Where I've been
Names: "Frameworks Co", "Platefeed", "Paystream", "Noteloom", "Swiftcart", "Roomly", "Searchly", "Vectorly". Below, a horizontal marquee repeating "ProfileNet".

## §9 Closing
Heading "Still here?", then "Work with me." with links "Resume", "Work with me.", "Back to top".

## §10 Footer
Huge "Halcyon Co North" wordmark, "© 2025 | Definitely not my first draft.", links "Home", "About", "Work", "Contact", socials "ProfileNet", "Postr", "Photogram", "Shotboard", email "hello@halcyonconorth.example".

## §11 About view
Display heading "How I got here"; label "About me" and "Hi, I'm Halcyon Co North."; paragraph: "A product designer in Coralport with 6+ years of experience who has worked across fintech, food-tech and SaaS, previously at Frameworks Co, Noteloom and Platefeed, and who cares about design systems, motion and the small details." A portrait panel beside the text and a strip of smaller photo panels along the bottom edge. Standard footer.

## §12 404 template
`<h1>` "Page not found", "This page doesn't exist or has moved.", button "Back to home". No header, footer, H2 or prices.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Live PST clock ticks | time | verified | 1 s per tick |
| 2 | Blue dot pulses beside the availability pill | load | verified | not recorded |
| 3 | "ProfileNet" marquee scrolls sideways | load | not verified | not recorded |
| 4 | Project cards stack and slide over each other | scroll | verified | scroll-driven |
| 5 | Sections fade/rise in on appear | scroll | verified | not recorded |

## Responsive
Only desktop observed. Stack stats two by two and let project cards run full width on narrow screens.

## What Does Not Exist
Prices, testimonial quote text, cookie dialog, loader, video, iframe, a second `<h1>` on the home page, any `<h1>` on About.

## Build
One `index.html`, inline CSS and JS, hash routing for home, `#/about` and the four 404 routes, sticky stacking project cards, JS clock, CSS marquee and pulse.

## Verify
- Home order: header → hero → stats → About me → five stacking project cards → four name-only testimonials → eight names and marquee → Still here? → Work with me. → footer.
- Exactly one `<h1>` per view except About (none).
- No external requests; reduced motion stops the pulse, marquee and reveals.
