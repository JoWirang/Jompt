# Alder Systems Group — Snack brand landing page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (UI design, interaction design, visual hierarchy, design systems, responsive design, accessibility). You rebuild existing websites exactly, without adding, changing or "improving" anything.

## Goal
Rebuild the Alder Systems Group homepage (aldersystemsgroup.example) — a spicy-peanut snack brand by Honest Pantry Foods — as a 1:1 replica of the observed source: flat full-bleed colour blocks, a giant peanut mascot, parallax and a pinned flavour showcase. It is NOT e-commerce. Observation: 22–23 Nov 2026. All hex values are visual estimates.

## Rules
- Copy text verbatim, all caps where the source uses caps; do not fix spelling or change numbers.
- Add nothing: no extra sections, pages, buttons, forms, popups, cookie banner, cart, prices or decoration. Unrecorded copy (3rd/4th testimonial, 3rd/4th article title, yellow-section display text, newsletter button label) gets "[…not captured verbatim…]".
- Keep the interaction model: hero motion is scroll-driven, never autoplay; "OUR PRODUCTS" in the nav opens a mega-menu on hover; the flavour grid is a grid, not a carousel.
- Display type is ULTRA-BOLD condensed uppercase; body is regular small sans.
- Replace the mascot, packs and photos with generated stand-ins of similar composition and log the difference.

---

# Replica Specification

## §1 Identity
Alder Systems Group — aldersystemsgroup.example. Brand landing page. CSSDA Website of the Day 13 Nov 2026 (UI 8.68, UX 8.38, Innovation 8.51, judge 8.52); category Products; tags Animated, Parallax, Scroll. Built by Inkwell Digital. English only, light/pink theme.

## §2 Palette and type
Salmon pink hero #F5866F; bright yellow #FFD400; cream #FFF6E8; black #111111 buttons and text; orange #FF7A1A mascot glasses; white nav bar and display type. Ultra-bold condensed display + regular small sans (generic stacks). Rounded frames.

## §3 Header
White one-line nav bar, logo "Alder Systems Group" in the centre. Menu: "HOME" / "SCANDAL PAGES" / "OUR STORY" / "PRESS" / "CONTACT US". Black "OUR PRODUCTS" button (hover opens a mega-menu with four flavours: Ancho Kimchi, Nashville Hot Chicken, Original Buffalo, Lemon Pepper, each with a peanut character). Pink search button.

## §4 Hero
Salmon pink. Giant peanut character with orange glasses in the centre, floating peanuts around it (parallax on scroll). White ultra-bold "SCANDALOUSLY SPICY SNACKS". Thin marquee: "no artificial flavors • gluten free • ZERO GRAMS SUGAR PER SERVING • Vegan ingredients • 2 grams of fiber • 7 grams plant-based protein". No CTA inside the hero.

## §5 Yellow section and pinned showcase
Bright yellow with giant white display type and product packs. Pinned showcase changes flavour per scroll step: Kimchi (bright red, giant word "KIMCHI") → Nashville Hot Chicken (brick red, "CHICKEN") → Original Buffalo (burnt orange, "BUFFALO"); the next panel slides in from the right.

## §6 Taste the scandal + products
Intro "Taste the scandal". Flavours grid (4): "Ancho Kimchi", "Nashville Hot Chicken", "Buffalo", "Lemon Pepper" — "Jumbo roasted peanuts". Claims: "7g protein, 2g fiber, 2g carbs", "Wing flavoured", "Vegan", "Keto", "XL Virginia peanuts". Our Products (8): "Original", "Mango Habanero", "Strawberry Reaper", "Pineapple Jalapeno", "Raspberry Chipotle", "Blueberry Ghost", "Blackberry Serrano", "Cranberry Cayenne". No prices.

## §7 Testimonials, articles, censored block
Testimonials (4): "It was a religious experience", "So good, I felt guilty", + 2 not recorded. Scandal Pages articles (4): "Your new favorite way to procrastinate", "The science of spice", + 2 not recorded. Interactive block "image too spicy! CENSORED". CTA "OUR PRODUCTS".

## §8 Footer
Newsletter signup (fields not recorded, no submission). "our spicy selves are on the shelves". Giant "SCANDALOUSLY SPICY". "TASTE THE SCANDAL".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Preloader | Load | Old claim (cream rounded frame, %) not seen live; page loads instantly | — | Not verified |
| 2 | Hero idle | — | Static; motion is scroll-driven | — | Verified |
| 3 | Claims marquee | Auto | Text runs continuously | speed not recorded | Verified |
| 4 | Floating peanut parallax | Scroll | Peanuts move with scroll | — | Verified |
| 5 | Pinned flavour showcase | Scroll | Flavour panels change, slide in from right | — | Verified |
| 6 | "OUR PRODUCTS" mega-menu | Hover | Four-flavour menu opens | — | Verified |
| 7 | "BUY NOW" starburst | Hover | Yellow starburst rotates | — | Verified |
| 8 | Size switch "5oz / 1oz" | Click | Pack swaps to 1 oz | instant | Verified |
| 9 | CENSORED block / search | Click | Not recorded | — | Not observed |

## Responsive
Viewport not recorded; desktop/tablet/mobile unverified. Keep layout fluid; do not invent breakpoint designs.

## What Does Not Exist
No cart, checkout or prices, no contact form, no popup, modal or cookie banner, no login or paywall, no pagination or filters, no video, audio, map, 3D or social embeds, no language switch, no theme toggle, no chat widget, no hero CTA.

## Build
One self-contained index.html (inline CSS/JS) in the order: header → hero → yellow section/showcase → taste the scandal → our products → testimonials → articles → censored block → CTA → footer. Nav links use "#". CSS/SVG mascot and packs, generic font stacks, newsletter form that submits nowhere, prefers-reduced-motion respected.

## Verify
Compare side by side, section by section. Report: No. | Page | Section | Source | Replica | Fix | Priority (Critical/High/Medium/Low), ordered from architecture/typography/interaction, to missing or invented elements, to paraphrased text, to small details.
