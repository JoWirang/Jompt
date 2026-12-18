# Klara Holm 81 — Design Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds minimal studio portfolios exactly as observed, without adding or "improving" anything.

## Goal
Build a 1:1 replica of the Klara Holm 81 homepage, a fictional one-person brand identity and web design practice. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`).

## Rules
- Copy text verbatim, including "© 2026 Klara Holm 81 LLC".
- Strictly black and white frame on warm ivory; the only colour comes from project imagery (deep navy, olive green, peach, red-and-white stripes, floral tones), drawn with CSS.
- The work strip is horizontal and bleeds off both edges; testimonials are a clickable card stack, not a static list.
- Add nothing: no hero button, cookie banner, newsletter, popup or extra sections. Generic font stacks only.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Klara Holm 81" (klaraholm81.example). Type: agency portfolio, multi-page (Home, Work, case study, About, Inquire). Light ivory ground, near-black text. Type: wide-tracked geometric sans for wordmark and nav; large soft serif for the centred hero statement; small plain sans for project labels.

## §2 Header
Left: wordmark "Klara Holm 81". Right: "About" / "Work" / "Inquire".

## §3 Hero
A small black eye emblem with a radiating iris centred above the statement, on a large empty cream field:
"Klara Holm 81 creates compelling visual systems and imaginative digital experiences for ambitious brands ready to grow."
No button.

## §4 Work strip
A horizontal row of project cards, bleeding off both edges, that scrolls continuously as a marquee (observed live). Ten projects in order: The House That Ove Built — Ecomm; The House That Ove Built — Blog; Forkful; Root & Loam; Join Juno; KinCompass; Wren's Cove; Ten Tiny; Shared Days Navigator ("Coming Soon"); Goodleaf Paper. Each card is a full-bleed image; the title and a "Visit Website" or "Case Study" link fade in on hover (Forkful → "Case Study", /work/forkful).

## §5 Testimonials
A stack of client cards that fans and rotates when clicked; clicking the Kelda Pryor card brings the pink Dae-Ra Moon (SHOPFRONT THEORY) card to the front. Four clients in order: Kelda Pryor; Dae-Ra Moon (Shopfront Theory); Corin Kessler (Solvane Renewables / Fernsoft); Bram Iverson (Mopetune). Quote texts were not recorded: show names and companies only.

## §6 About line
"Klara Holm 81 is the design practice of Klara Holm, focused on crafting brand systems and bringing them to life on the web." Link "Learn More" (→ /about).

## §7 Footer
Label "FOLLOW" with Instagram, Pinterest, Behance, LinkedIn, Substack. Nav "OVERVIEW" / "ABOUT" / "WORK" / "INQUIRE". "© 2026 Klara Holm 81 LLC" and "Made with ♥ in Valmarin".

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Work marquee | auto | Project row scrolls horizontally without stopping |
| 2 | Card hover | hover | Title and link fade in over the image |
| 3 | Testimonial fan | click | Card stack rotates; the next card comes to the front |
| 4 | Image load | load | Hero shows at once; images appear progressively, no preloader |
Durations were not measured.

## Responsive
Observed on desktop only. Under 800px shrink the statement, keep the strip horizontal and stack the footer.

## What Does Not Exist
No preloader, hero CTA, forms on the homepage, popup, cookie banner, newsletter, cart, prices, pagination, filters, video, map or language/theme toggle.

## Build
Single `index.html`, inline CSS/JS. Eye emblem as inline SVG; project images as CSS gradient panels. Duplicate the strip content for a seamless marquee.

## Verify
- Statement, project names and footer copy appear verbatim.
- Strip moves continuously; clicking the stack rotates cards.
- No external requests; motion stops under `prefers-reduced-motion`.
