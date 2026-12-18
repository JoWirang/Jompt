# Pebble Craft Nine — Architectural Lighting Brand Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds refined, editorial product sites for lighting makers, with large serif headlines, spec-sheet product rows and a time-of-day browsing mode.

## Goal
Build a 1:1 replica of the Pebble Craft Nine site, a fictional lighting specialist from the fictional country of Northmere (designing luminaires since 1982). One HTML file with hash-routed views: a long home page, a branded 404 page and a plain unbranded 404 page. English copy is kept exactly as written here.

## Rules
- Copy strings verbatim. Do not invent sections, pages, prices, resource cards or cookie banners. There are NO prices anywhere, NO cookie dialog, NO loader and NO auto-rotating carousel.
- Photos are labelled CSS panels (gradients and simple shapes). No external images, no `<video>`, no WebGL. Never write a three-letter currency code.
- The "dynamic browsing" side panel and the late newsletter pop-up are shown but their mode buttons and form are non-functional; the panel's "×" closes the panel and the pop-up's "×" closes the pop-up.
- Respect `prefers-reduced-motion`; the layout is desktop-first and shrinks gracefully (hide horizontal overflow).

---

# Replica Specification

## §1 Identity
- Brand wordmark: **Pebble Craft Nine**. Lighting specialist, designed in Northmere since 1982. Site language English.
- Reference viewport 1919×998 (desktop only).

## §2 Site Map
| View | Hash route | Notes |
|---|---|---|
| Home | `#/` | long page |
| Branded 404 | `#/pricing`, `#/about`, `#/blog`, `#/careers` and any unknown hash | heading, back link, three range cards |
| Plain 404 | `#/contact` | white error page with no header or footer |

The header link "ABOUT" leads to the branded 404 and "CONTACT" leads to the plain 404 (as in the original).

## §3 Colour Palette
White `#FFFFFF`, black `#111111`, warm grey `#8A8378`, pale hero serif grey `#CFCBC4`, warm amber and wood tones in the photo panels, blue sky in one 404 card. The footer is the only dark section.

## §4 Typography
Large serif for headings ("Good Light.", "Cevon M-Type", "Latest Collections"; hero H1 188px desktop, 68px under 769px). Small uppercase grotesk sans for navigation, labels and spec lines ("PRODUCTS", "LUMENS", "WATTS", "TILT ANGLE"). Spec labels use a semi-mono feel.

## §5 Layout
Wide and airy. Thin white fixed header, full-bleed hero, horizontal product rows, black footer with a huge pale-grey wordmark.

## §6 Section Order and Spec (Home)
1. **Header** (white, fixed) — left: wordmark "Pebble Craft Nine", a small sun/moon icon and a live clock such as "05:00 MORNING"; the label follows the visitor's local hour (MORNING / DAY / EVENING / NIGHT). Centre: "PRODUCTS", "ABOUT", "HIGHLIGHTS", "STOCKISTS", "CONTACT". Right: search and heart icons plus a pale grey "LOGIN" button.
2. **Hero** — full-bleed dusk panel of a dark concrete house with warm lit windows, a glass gate, paving and ferns (all CSS). No text over the picture itself. H1 "Good Light." in very large pale serif at the lower left. Intro: "At Pebble Craft Nine we make Pebble Craft Nine lighting to perform, and we make it to last. Designed in Northmere since 1982, our luminaires are manufactured to industry-leading standards using the best possible materials and components. From careful assembly to rigorous quality control, every detail matters in our pursuit of good light." Link "OUR STORY".
3. **Dynamic browsing panel** — fixed grey panel about 585px wide at the left under the header, follows scrolling and covers the left third. Heading "OFF". Text "This is a dynamic browsing experience that adapts to your time of day." and "You can turn off or adjust this experience using the controls below." Row "SELECT MODE" with "AUTO", "MORNING", "DAY", "EVENING", "NIGHT", "OFF" (OFF highlighted), white "×" at the top right. Over the dark hero its background turns dark and translucent (2s ease).
4. **Cevon M-Type** — large black serif heading on white. Paragraph: M-Type is a modular system for refined interiors where lighting must integrate seamlessly; designed for visual comfort and long-term relevance, combining precision engineering with colour quality; the M40, M60 and M80 ranges share the same principles and cover discreet, feature and ambient light. Product rows (no prices):
   - "M80-T1" — "Cevon M80 Type 1 Dark Art Adjustable Black, Gold 3000K", LUMENS 730LM, TILT ANGLE 25°, WATTS 9W, ROTATE ANGLE 355°, swatches "View Black, Gold finish", "View White finish", "View Black finish", "+ 3"
   - "M80-T10" — "Cevon M80 Type 10 Wallwasher White Trim 3000K", LUMENS 900LM, WATTS 12W
   - "M80-T5" — "Cevon M80 Type 5 Dark Art Adj Spot Black, High Gloss Black 3000K", LUMENS 700LM, TILT ANGLE 38°, WATTS 9.5W, ROTATE ANGLE 355°
   - "M80-T22" — "Cevon M80 Type 22 Dark Art Pendant Spot Black, Silver 3000K", LUMENS 1030LM, WATTS 12W
   - "M80-T16" — "Cevon M80 Type 16 Dark Art Sphere White 3000K", LUMENS 1050LM, TILT ANGLE 60°, WATTS 12W, ROTATE ANGLE 355°
   Small studio shots of cylinder and sphere fittings on white (CSS). Link "VIEW ALL M-TYPE SERIES".
5. **Latest Collections** — serif heading, four tab buttons "MINI MARINER" (selected), "KESTREL FLOOD SERIES", "PROLINE PANELS", "OCULAR DOWNLIGHTS". Only Mini Mariner has content: "X980" "Mini Mariner Elbow Brass 2700K", "X981" "Mini Mariner Wedge Brass 2700K", "X982" "Mini Mariner Dome Brass 2700K", "X983" "Mini Mariner Block Brass 2700K", each LUMENS 110LM, WATTS 1.5W, options "View Brass finish", "View Black finish", "View Stainless Steel finish". The other three tabs are non-functional; add a visible note that their content was not observed.
6. **Trade Flex Pro** — serif heading on a pale ground, large diagonal LED tape panel. Text: premium, versatile linear LED solution designed for professionals, with custom lengths and kits. Products: "LT-TFP-5W" "5W/m 3000K Trade Flex Pro Tape - Custom Length", LUMENS 665 LM/M, WATTS 5W/M; "LT-TFP-10W" "10W/m 4000K Trade Flex Pro Tape - 5m Trade Kit", LUMENS 1390LM/M, WATTS 10W/M. Link "VIEW TRADE FLEX PRO RANGE".
7. **Resources** — serif heading, text "Knowledge at your fingertips. From range information to technical guides, you'll find everything you need in one place.", link "BROWSE Pebble Craft Nine RESOURCE HUB". No cards or tiles at all.
8. **Highlights** — serif heading and a short text about inspiration, ideas and the latest in lighting innovation. One large left card "The Art of Bedroom Reading Light: Precision Over Power" (warm bedroom panel). Two smaller right cards labelled "GUIDES": "How Good Pebble Craft Nine Transforms a Garden?" (dusk garden panel) and "What Should You Consider When Selecting Pebble Craft Nine for a Warehouse?" (warehouse with high-bay lights panel). The card images fade in lazily as they enter the viewport.
9. **Newsletter and footer** (black, subtle diagonal hatch, huge pale-grey wordmark "Pebble Craft Nine" at the lower right) — heading "Stay in the loop.", text "A monthly digest from Pebble Craft Nine to keep up to date with the latest products, tech tips and industry news.", field "ENTER EMAIL", submit arrow, checkbox "I consent to being contacted by Pebble Craft Nine". Columns "SHOP": "CATEGORIES", "LIGHT FINDER", "STOCKISTS", "ACCOUNT"; "HELP": "FAQ", "RESOURCES", "ABOUT", "CONTACT US". Bottom bar: "© 2026, Pebble Craft Nine. ALL RIGHTS RESERVED.", "PRIVACY POLICY", "TERMS & CONDITIONS", "SITE BY STUDIO N", Instagram and Facebook icons at the lower left.
10. **Newsletter pop-up** — does not appear on load. After the visitor scrolls down and then back to the top, a centred modal appears over the dimmed hero (300ms ease, overlay 300ms ease-out): heading "Pebble Craft Nine Highlights", subheading "AN INFREQUENT INDUSTRY NEWSLETTER", text "Subscribe to our monthly email to keep up to date with new releases, tech tips and industry news.", fields "First Name*", "Last Name*", "Email Address*", dropdown "Occupation", black button "SUBSCRIBE", "×" at the top right, night-house photo panel above the form.

## §7 Branded 404
Browser title "404 Not Found – Pebble Craft Nine". Same header and panel. Heading "404 Page not found", link "BACK TO HOMEPAGE", three large cards each with "VIEW RANGE": "Interior Pebble Craft Nine" (modern house exterior, blue sky), "Exterior Pebble Craft Nine" (dark wall with a small cylinder wall light), "Wireless Systems" (mountain landscape with an angular lit house at dusk), on white with thin diagonal lines.

## §8 Plain 404
Browser title "404 Not Found". White page, yellow warning triangle, "Something went wrong.", heading "What happened?", text "404 Not Found", heading "What can I do?", bullet link "Return to the previous page." No header, footer or panel.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Fixed header | scroll | stays at top | none | verified |
| 2 | Fixed browsing panel | scroll | follows scrolling at the left | none | verified |
| 3 | Diagonal line pattern | scroll | angle and length shift with scroll | not timed | verified |
| 4 | Highlights lazy images | scroll | blank first, then loaded | not timed | verified |
| 5 | Newsletter pop-up | scroll down then back up | centred modal over dimmed hero | 300ms ease | verified |
| 6 | Live clock | load | advances minute by minute | none | verified |
| 7 | Panel background change | scroll to top | opaque grey becomes dark translucent | 2s ease | verified |
| 8 | Product hover | hover | alternate image fades in | 500ms ease (250ms out) | unverified |
| 9 | Loader | — | does not exist | — | absent |
| 10 | Auto carousel | — | does not exist | — | absent |

## Responsive
Desktop reference only. Below 769px the hero H1 becomes 68px, rows stack and the browsing panel shrinks to full width.

## What Does Not Exist
Prices, cookie dialog, loader, auto-rotating carousel, resource cards, real content on About, Blog, Pricing, Careers or Contact (404 only), working forms.

## Build
One `index.html`, inline CSS and JS, hash routing, CSS-only imagery, a JS live clock, the scroll-down-then-up pop-up trigger.

## Verify
- `#/about`, `#/pricing`, `#/blog`, `#/careers` show the branded 404; `#/contact` shows the plain 404.
- Panel shows "OFF" highlighted and closes with "×"; the pop-up appears only after scrolling down and returning to the top.
- No price, no currency code, no cookie banner, no `<video>`.
