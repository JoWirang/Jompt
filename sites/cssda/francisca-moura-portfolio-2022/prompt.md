# Monolith Atelier Studio — Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who builds restrained, image-led portfolios for graphic and interactive designers: near-white ground, dark text, large confident display type and quiet body copy.

## Goal
Rebuild the Monolith Atelier Studio portfolio (monolithatelierstudio.example) as one single-page `index.html`. The live site is confirmed unreachable (DNS not found, browser check 22 Nov 2026), so this is a gallery reconstruction built only from the verified gallery record: the about text "Portfolio of Monolith Atelier Studio, a portuguese graphic & interactive designer.", public scores UI 8.37 / UX 8.08 / INN 8.12 (20/20 votes, vote closed) and a top judge score of 8.87.

## Rules
- Do not invent project titles, clients, colours, font names or copy and present them as the original's. Placeholder project titles stay visibly generic.
- No email address, no loader, no cookie banner, no modal.
- Colours: near-white background (#FFFFFF), near-black text (#141414), quiet grey (#52525B), light panel (#F4F4F5); project imagery carries the colour. No gradients in the chrome, no extra accents.
- Type: a large display face for the name and headings, a plain sans for body and labels (generic stacks). No font name is published.
- Imagery is drawn with CSS / inline SVG. No video, no iframe. Page must render fully with JavaScript disabled.

---

# Replica Specification

## §1 Identity
Monolith Atelier Studio — a graphic & interactive designer from Portugal. Tab title "Monolith Atelier Studio — Portfolio".

## §2 Header
"Monolith Atelier Studio" wordmark left; nav "Work", "About", "Contact" right (standard portfolio set; the original nav was not verified). Nav underlines animate on hover.

## §3 Hero
Large display headline "Monolith Atelier Studio" and the exact sub-line "Portfolio of Monolith Atelier Studio, a portuguese graphic & interactive designer." No invented tagline.

## §4 Selected Work
Heading "Selected Work". Grid of six cards with generic titles: "Graphic Design — Project 01", "Interactive Design — Project 02", "Graphic Design — Project 03", "Interactive Design — Project 04", "Graphic Design — Project 05", "Interactive Design — Project 06". Each card has real alt text and an accessible name; a code comment marks the titles for replacement. Cards lift slightly and the image scales subtly on hover and keyboard focus.

## §5 About
Heading "About": "Monolith Atelier Studio is a portuguese graphic & interactive designer." plus "Portfolio Monolith Atelier Studio."

## §6 Footer
"Monolith Atelier Studio", "Portfolio Monolith Atelier Studio", a single "Contact" link to "#".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Section fade/slide-in on scroll | .6s | ease-out | rebuild requirement (original not observed) |
| 2 | Card lift + image scale on hover/focus | .3s | ease | rebuild requirement |
| 3 | Nav underline on hover | .25s | ease | rebuild requirement |

## Responsive
Three-column work grid on desktop, two on tablet, one at 390px; header stays on one line with the nav wrapping under the wordmark on small screens.

## What Does Not Exist
Verified project names, colours, fonts, email, address, phone, loader, cookie banner, video, iframe, prices, testimonials.

## Build
One `index.html`, inline CSS/JS, content in static HTML (JS only adds the reveal class). Visible focus states, alt text on every image, prefers-reduced-motion disables all motion.

## Verify
- Hero sub-line matches the gallery text exactly.
- Six generic project cards, About and footer with one Contact link.
- Works with JS disabled and at 390px.
- No external requests, no media tags.
