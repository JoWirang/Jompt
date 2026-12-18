# Bramble Labs 59 — Senior Design Studio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, light-grey studio sites with a pill navigation, a sticky bottom bar, scroll-driven work cards and restrained purple accents.

## Goal
Build a 1:1 replica of the Bramble Labs 59 homepage (bramblelabs59.example), a fictional senior product and brand studio for funded teams, plus five sub-pages (pricing, about, blog, contact, careers). English copy, verbatim from the observation report.

## Rules
- Copy text verbatim. Anything not recorded is shown as a small note panel, never invented.
- Never write testimonial quotes: each testimonial is a panel with the company name and the text "Quote text not verified — the testimonial text was not recorded verbatim in the observation report."
- Use the visible text figures ("$7.7M Series A", "$100M ARR", "20+", "50+", "$400M+"); mention in a note that image elements carried lower figures.
- No cookie dialog, no loader. Videos are rendered as labelled gradient panels; no `<video>` tag.
- Fonts: a neo-grotesk display sans for headings, a geometric sans for body, a monospace for labels. Use generic font stacks only.
- Colours: page #fafafa, ink #000, muted #6f6f6f, lines #e0e0e0 / #d9d9d9, accent #7c5cfa.
- Radii: 999px for pills and buttons, 8px for cards, 50% for dots, 4px for small chips.

---

# Replica Specification

## §1 Identity
- Brand: Bramble Labs 59. Studio led by Chris Brammell, founder and creative director. Based in Dubai, working worldwide. Email hello@bramblelabs59.example.
- H1: display font, 56px desktop / 40px mobile, line-height 1.05, letter-spacing -.042em, weight 500.
- Motion variables: --ease-out cubic-bezier(.22,1,.36,1); --ease-in-out cubic-bezier(.65,0,.35,1); --motion-curve cubic-bezier(.2,1,.25,1); --motion-time .62s; --hover-fade .22s ease.

## §2 Header and bottom bar
- Sticky header pill: logo "Bramble Labs 59"; links "Work", "Services", "Studio"; black button "Get started".
- Sticky bottom bar: "Your senior design function", "hello@bramblelabs59.example", "Based in Dubai, working worldwide".

## §3 Hero
- H1 "Your senior design function" ("senior" in a contrasting script style).
- "We are a senior product and brand studio for funded teams."
- Buttons "See the work" and "Get started".
- "We turn funded teams' thinking into products people can actually use. No juniors, no templates, no rebriefs — just senior people, shipping with you."
- Client strip: Nolla, Vocalis AI, Pellar, Crest Chain, Common Drift, Nuvault, Rova, Etherline.

## §4 Services
- H2 "Design that holds up in the build." Six cards: "Brand and launch", "Design engineering", "Design systems", "Websites", "Product design" ("From strategy and architecture to screens and states."), "AI products".
- Note: cards enter blurred and then sharpen; only the product-design summary was recorded.

## §5 Work
- H2 "See the work." Ten cards in order: Nolla ("Banking for under 18s", "$7.7M Series A", reel panel "Nolla work reel — Autoplaying muted video, no visible player controls"), Vocalis AI ("Voice AI platform", "$100M ARR", reel), AI content platform ("Turns text prompts into full video ads", reel), Relayer ("AI voice agents for businesses", reel), Pellar ("Crypto infrastructure", "$15M+ raised"), ROVA ("AI investment analyst"), Crest Chain ("Blockchain infra", "$8M raised"), Etherline ("Decentralised exchange"), Nuvault ("Security data platform", "$5M raised"), Common Drift ("Crypto education", "1,000+ members"). Button "See all work".
- Cards expand to near full width as they enter the viewport. Note: image elements carried lower figures (Nolla $4.6M, Vocalis AI $60M, Pellar $10M+, Crest Chain $5M, Nuvault $3M, Common Drift 600+).

## §6 Testimonials
- H2 "What founders say." Carousel of three panels: "Founder, Nolla", "Founder, Vocalis AI", "Founder, Nuvault", each with only the not-verified text. Auto-advance every 7s (quote-wait 7s linear).

## §7 How we work
- H2 "How we work". Six steps: "A week of working together", "We start with your thinking", "We take the lead", "Built-in feedback loops", "You only pay for the days you use", "A team that gets up to speed fast". Note: the report says "five steps" but lists six.

## §8 Comparison, stats, CTA, footer
- H2 "What's it like to hire us, instead?" Table: Bramble Labs 59 vs A senior designer vs A design agency; rows "From day one", "Fixed rate", "No setup or recruitment"; other columns "—" plus a note that they were not recorded.
- H2 "Bramble Labs 59 in brief." Stats "20+ years of combined experience", "50+ teams worked with", "$400M+ raised by clients" (note: images carried "12+", "30+", "$240M+").
- CTA "Working on something that deserves better design?" + "Get started".
- Footer: H2 "Bramble Labs 59", "Contact", "Follow", "hello@bramblelabs59.example", "© Bramble Labs 59 Studio Limited", "Cookies", giant wordmark "Bramble Labs 59".

## §9 Sub-pages (summary)
- pricing: H1 "We work as your senior design function."; steps 01 Discovery, 02 Design, 03 Build, 04 Launch; "Dedicated" ("A small team working with you every day.") and "Flexible" ("Book time as you need it, with no lock-in."); "We charge by the day, not the hour."; FAQ "Common questions." with seven questions whose answers were not recorded. No prices anywhere.
- about: H1 "A design studio for funded tech teams."; "Directed by Chris Brammell."; process 01 Decide, 02 Build, 03 Ship; "AI makes the work faster. It doesn't make the decisions."; sign-off "Chris Brammell, Founder and creative director".
- blog: 404 "This page isn't here." / "It may have moved. These will get you back on track."
- contact: "Pick a time to talk."; the booking calendar never loads (blank panel, spinner, "If the calendar doesn't load, open it directly."); "Prefer email?".
- careers: H1 "Design the products that don't have patterns yet."; roles "Senior product designer" and "Visual and brand designer" (Contract, part-time to start · Remote).

## §8A Motion Table
| No | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Page enter | .7s | --ease-out | verified |
| 2 | Sticky header pill | — | not recorded | verified |
| 3 | Service cards blur to sharp | .62s | --motion-curve | verified |
| 4 | Work cards expand on scroll | .62s | --motion-curve | verified |
| 5 | Work reels | autoplay loop | not recorded | verified |
| 6 | Testimonial carousel | 7s | linear | verified |
| 7 | Hero text reveal | failsafe 3s | not recorded | verified |
| 8 | Button hover | .22s | ease | verified |
| 9 | Calendar spinner (contact) | 1s spin | linear | verified |

## Responsive
Breakpoints 980px, 820px and 640px. Below 820px the nav links collapse, the card grids become one column and the H1 drops to 40px.

## What Does Not Exist
No cookie dialog, no loader, no prices, no testimonial quote text, no blog listing.

## Build
One self-contained `index.html` (inline CSS and JS, no external requests). Video reels and imagery as CSS gradients. Respect prefers-reduced-motion (no blur, no carousel motion, no expansion).

## Verify
Section order matches §3–§8; every number matches; the testimonials contain no quote; the page makes no network request.
