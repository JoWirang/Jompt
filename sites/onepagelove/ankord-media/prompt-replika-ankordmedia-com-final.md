# Note & Type Co — Design & Development Agency (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds dark, premium agency homepages exactly as observed, without inventing copy.

## Goal
Build a 1:1 replica of the Note & Type Co homepage (notetypeco.example), a fictional design and development agency for startups and enterprise, with its Pricing page as a second view. One self-contained `index.html`, inline CSS and JS, no external assets, no `<video>` or `<audio>`.

## Rules
- Copy text verbatim; keep the cut-off typewriter phrase cut off; do not invent FAQ answers.
- Palette (measured): background `#0a0a0a` / `#0d0d0d`, panels `#1a1a1a`, gold accent `#b0794f`, warm highlights `#f2c8a9`, `#d9a978`, `#dfb38a`, grey `#8c9095`, light `#ebeaea`; orange pill buttons and logo. H1 uses `linear-gradient(135deg,#fff 0%,#f3dcbf 38%,#d9a978 70%,#b0794f 100%)` clipped to text, with one handwritten-style gold word.
- Type: generic light sans-serif (weight 300) for headlines, generic sans for body, generic monospace for small labels. No named fonts.
- Do not build the cookie card, the skipped services/reviews section, a Services dropdown, or extra testimonials.
- The portfolio rows are static (motion not verified). Only the typewriter headline animates.
- Respect `prefers-reduced-motion` (it disables the typewriter).

---

# Replica Specification

## §1 Identity
Note & Type Co — agency site, English, no login or age gate.

## §2 Header
Fixed translucent grey bar: "Note & Type Co", "Services", "Resources", "Pricing", "Portfolio", "Book a Call". Hovering "Services" opens nothing.

## §3 Hero (black)
Typewriter headline: phrase 1 "Design and development for startups and enterprise", then types "SEO and AEO optimization for ev…" (stop at that fragment) and deletes, cycling on every load. Subcopy: "We help funded startups and enterprises build websites and apps that are easy to use, easy to scale, and easy to grow. With fast design and development services, we handle everything from idea to launch and ongoing growth — no delays, no shortcuts." Buttons "Book a Call", "View Our Work".

## §4 Portfolio rows
Two horizontal rows of colourful website mock cards (CSS placeholders): "Swayline Law", "NORSKIN", "The Cornerstone Book", "Elara Skin Care", "Kit R.", "Fifty Barrel", "Clearspan", "Rootline Genomics", "Scriptwell", "Elara Skin Care", "NORSKIN".

## §5 Testimonials
"Trusted by many clients". Cards: "Their team felt like an extension of ours, fast, responsive, and always thinking one step ahead." — "Rafe Delgado"; "Note & Type Co helped us move fast without breaking what already worked. The site feels faster, cleaner, and easier for our team to manage." — "Dina Ravenhall"; "What stood out was how fast they worked. We launched a better site in weeks, not months." — "Cora Steen".

## §6 FAQ (questions only)
"Frequently Asked Questions" / "Still have questions? We have answers."
1. "How do businesses determine the most cost-effective service model for long-term creative needs?"
2. "What is the typical financial investment required to launch a new, professionally developed brand identity?"
3. "What should companies look for to ensure transparency in a creative partner's billing and scope?"
4. "How can a growing startup access specialized creative expertise without committing to a full-time in-house team?"
5. "Besides the hourly rate, what factors truly define the long-term value of a strategic creative partner?"
6. "How do strategic creative partners scope small, high-priority projects versus large, multi-phase initiatives?"
7. "What questions should companies ask potential partners to understand true engagement costs and hidden fees?"
8. "How should companies evaluate whether strategic creative investment will deliver sufficient business returns?"

## §7 Call to action
"Have a project in mind?" / "Book a 30-minute call with Mattias to talk through your project, timeline and budget." / "Book a Call" / "View Pricing".

## §8 Footer
"Note & Type Co"; columns "Build & develop" ("Design & Development", "AI Automation", "GDPR & ADA Compliance"), "Brand & content" ("Brand Creation", "Video Services", "Podcast Services", "Ghost Writing"), "Grow & reach" ("SEO/AEO Services", "PR & Marketing", "Social Media", "Accelerators"), "Company" ("Pricing", "Portfolio", "Team", "Blog", "Blog Archive", "Contact"). Bottom: "©2026 Note & Type Co, LLC", "Privacy", "Terms", "Cookies Policy", "Accessibility", "Cookie Preferences".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Timing |
|---|---|---|---|---|---|
| 1 | Load | Hero headline | type, hold, delete, next phrase; blinking cursor | Verified | initial wait 1800 ms, type 55 ms/char, hold 1800 ms, delete 28 ms/char, gap 350 ms, cursor blink 1s steps(2,end) |
| 2 | Scroll/Load | Portfolio rows | marquee | Not verified — build static | — |
| 3 | Hover | "Services" | none | Not observed | — |
| 4 | Hover | "Book a Call" | none visible | Not observed | — |
| 5 | Scroll | Section reveal | none captured | Not observed | — |
Cursor: gold `#b0794f`, 0.06em wide, 0.9em tall, radius 1px.

## §9 Second view — Pricing
"We Cover All Your Creative Needs" / "Working with Note & Type Co means gaining an entire in-house team of top designers, developers, and art directors, always ready to tackle your projects. See the range of services and prices we are currently offering." / "One Fixed Monthly Rate" / "Three plans, from your website to a full marketing team. No long-term contracts." Plans: "Website & Search" "$5,000" "per month"; "Growth" "$10,000" "per month"; "Head of Technology & Marketing" "$15,000" "per month". "Just Need a Website?": "Website Build" "$10,000" "one time"; "Hosting & Care" "$500" "per month".

## Responsive
Only desktop was checked; stack cards to one column under 768px.

## What Does Not Exist
No cookie card in the build, no Services dropdown, no FAQ answers, no services/reviews section between hero and portfolio, no video.

## Build
One `index.html`; JS runs the typewriter and the Pricing view switch.

## Verify
- Typewriter timings match §8A and stop at the cut-off fragment.
- Copy, names and prices are verbatim; FAQ shows questions only.
- No external requests, no `<video>`, no cookie card.
