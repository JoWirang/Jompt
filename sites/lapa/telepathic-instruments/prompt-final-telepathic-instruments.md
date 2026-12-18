# Kestrel Works 49 — Music Hardware Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold, playful e-commerce sites for music hardware: chunky display type, black hero, neon accents and clean white product cards.

## Goal
Build a 1:1 replica of the Kestrel Works 49 homepage, a fictional studio that sells Marigold, a chord machine for songwriting, plus its five observed sub-page states as views in the same file. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`, no `<iframe>`).

## Rules
- Colours (described in words): black hero background; neon green announcement bar; dark buttons; white product cards on a light page; one bright orange product accent.
- Type: a very chunky rounded display face for headlines, a clean Swiss-style sans for body and UI (with a mono variant for small labels), and an ultra-light editorial serif for occasional accents. Generic font stacks only.
- Product photos, the Marigold keyboard and the Studios image are labelled panels drawn with CSS, never images.
- Prices are written descriptively, e.g. "$699 (US dollar)".
- Never invent testimonial quotes: testimonials are name panels with the note "Quote text not verified — quote text not recorded in the observation report."
- No cookie dialog, no loader, no video anywhere.
- Respect `prefers-reduced-motion` (the marquee stops).

---

# Replica Specification

## §1 Identity
Brand "Kestrel Works 49" (company "Kestrel Works 49 LLC"). Homepage tab title "Kestrel Works 49 – Kestrel Works 49 LLC". Tagline "FIND WHAT'S ON YOUR MIND".

## §2 Announcement Bar
Neon green marquee, repeated: "ARTISTPRICE: 25% OFF MARIGOLD".

## §3 Header
"Kestrel Works 49", "MARIGOLD", "PLUGINS", "SHOP ALL", "SUPPORT", "BAG 0".

## §4 Hero (black)
Marigold keyboard panel. H1 "Artist (Price) Drop"; "25% Off*"; "Limited Stock. Limited Time."; button "CLAIM YOURS"; small print "*The price, not the product."

## §5 Featured Products (row one)
H2 "Featured Products". Two large cards without prices: "Marigold MGD—1" and "???N20" (the second product's name really reads "???N20").

## §6 About Marigold
H2 "Kestrel Works 49 makes products that help you find what's on your mind." Marigold is a chord machine for songwriting; four short headings "Ideas", "Hardware", "Software", "Community".

## §7 Featured Products (row two)
H2 "Featured Products". Cards: "Marigold MGD—1 with Case" "$699 (US dollar)"; "Marigold V Plugin" "$149 (US dollar)"; "Very Orange Case" "$89 (US dollar)"; "Coiled USB-C Cable Yellow" "$20 (US dollar)". Each card has "QUICK ADD"; a "SHOP ALL" button follows.

## §8 The Garden
H2 "The Garden" — an invitation to join the community on Patreon and Discord, with a cluster of six image panels.

## §9 Studios
H2 "Kestrel Works 49 Studios" — watch musicians use Marigold; link "WATCH ON YOUTUBE"; one wide image panel.

## §10 Community
H2 "Community". Name-only testimonial panels "Elias Brandt" and "VELLUM", each with only the "Quote text not verified" note. Note: "Other short community testimonials were mentioned in the report; their names were not recorded."

## §11 Newsletter
H2 "Stay Kestrel Works 49." Email field, region choices "NORTH AMERICA" / "INTERNATIONAL", "SUBMIT" button shown disabled.

## §12 Footer
"FIND WHAT'S ON YOUR MIND"; links "RETURNS POLICY", "PRIVACY POLICY", "TERMS OF SERVICE", "WARRANTY", "YOUR PRIVACY CHOICES", "IMPRINT", "INSTAGRAM", "YOUTUBE", "PATREON", "DISCORD", "TIKTOK"; a row of eight generic payment-method badges; "© 2026 Kestrel Works 49"; "Made with Love And Money"; button "JOIN THE MAILING LIST".

## §13 Sub-page States (views in the same file)
- /pricing, /about, /careers — identical branded 404: full-screen tree-over-water panel, H1 "Go back. You're not supposed to see this.", button "BACK TO HOME". Title "404 Not Found – Kestrel Works 49 LLC".
- /blog — Content Hub: H1 "Transmissions"; intro "The page shares work, updates and learnings from the studio."; below it a large black blank area, then the normal footer.
- /contact — plain unbranded server error page, no site chrome: H3s "Something went wrong.", "What happened?", "404 Not Found", "What can I do?"; text "The requested URL was not found on this server."; link "Return to the previous page."

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Announcement marquee | 30 s loop | linear | Verified |
| 2 | Hero reveal / fade-in-up | 0.4 s | not recorded | Verified |
| 3 | Pixel in / out | 0.3 s | linear | Verified |
| 4 | Play waves | 3 s loop | ease-in-out | Verified |
| 5 | Carousel preloader spin | 1 s loop | linear | Verified (not shown) |
| 6 | Default transition | 150 ms | not recorded | Verified |
| 7 | Video | none seen in the browser | — | Not verified (not built) |
| 8 | Loader / spinner | none seen | — | Verified (not built) |
| 9 | Pending images | product images loaded late | — | Verified |
| 10 | Cookie | no dialog seen | — | Verified (not built) |

## Responsive
Breakpoints near 640, 768, 1024 and 1280px. Below 768px product grids go to two then one column and the header collapses to brand plus "BAG 0".

## What Does Not Exist
No video, no iframe, no cookie dialog, no loader, no testimonial quotes, no blog posts, no contact details.

## Build
One `index.html`; JS switches between the homepage and the sub-page views by hash (#pricing, #about, #careers, #blog, #contact) and returns home on "BACK TO HOME".

## Verify
- Copy, prices and names match the list above.
- The marquee runs at 30 s linear and stops under reduced motion.
- Testimonials show no quote text; SUBMIT is disabled.
- No external requests, no `<video>`.
