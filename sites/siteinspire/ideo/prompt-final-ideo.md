# Velora 568 — Human-Centered Design Consultancy Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds design-consultancy sites with exact fidelity, including blank image states and a persistent cookie banner.

## Goal
Build a 1:1 replica of Velora 568 (velora568.example), a fictional human-centered design consultancy, as one `index.html`: the home page plus hash-routed views `#/about`, `#/thinking` (the source's `/blog` redirects here), `#/contact`, `#/careers` and a 404 view for `#/pricing`. Home tab title: "Velora 568 : Human-centered design". Observed in a browser on 28 Nov 2026; CSS measured by terminal.

## Rules
- English copy only, taken verbatim from the inspection report. Do not invent testimonial quotes: names only, each followed by a note panel "quote text not verified".
- Every image area renders as a dark blank labelled panel (many images were still pending during observation). No `<img>`, `<video>` or real iframe.
- The white cookie banner is present on every view, fixed to the bottom, covering roughly the lower fifth to quarter of the viewport; it was never dismissed in the source.
- No prices, products or statistics anywhere. `/pricing` is a 404.
- Fonts: a display grotesk for headings and a geometric sans for body; use generic stacks only. Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Fictional brand "Velora 568". Clean white pages, ink text #151f27, lime accent #d9ff00, dark hero. Other tokens: #000000, #ffffff, #76879d, #a6b1bf, #cccccc, #3898ec, #fafafa, #536575. Most common font sizes 1.25rem, 2.5rem, 1.5625rem, 3.75rem, 1.5rem; radii 50%, 2px, 3px, 4px, 8px. Measured font families (stand-in names): Harbor Display, Harbor Serif Display, Linden Sans, Orbit Sans, Neutral Grotesk.

## §2 Header
Sticky; becomes blurred/translucent once scrolled. Logo "Velora 568"; replica navigation Work, About, Thinking, Contact, Careers (the source's labels were not recorded).

## §3 Hero (home)
Dark area, text only. H1 "Human-centered design" with "design" in lime. Rotating word list from the page: "design", "breakthroughs", "futures", "growth", "intelligence" ("intelligence" visible after the first scroll). Build "design" as the first state; the rotation interval was not recorded.

## §4 Latest
H2 "Latest"; cards H3 "Velora 568 IQ 2026" and "Embodied intelligence". Note: the two Latest card images were dark/blank (7 decoded, 2 pending).

## §5 Featured Work
H2 "Featured Work"; carousel cards H3 "Designing a new standard for financial security" and "Can design be more honest?". Note: the carousel image areas stayed black/blank in two successive screenshots.

## §6 More about Velora 568
H2 "More about Velora 568". Note: 5 decoded, 3 pending images.

## §7 Testimonials, FAQ, Subscribe, Footer
H2 "Testimonials" with names "Kira Ealing" and "Corvin" (surname cut off in view), each with a "quote text not verified" panel. H2 "Frequently asked questions". H2 "Subscribe". Footer: "© 2026 Velora 568"; links "Contact", "Our leaders", "DEIB", "Manage preferences", "CA user rights".

## §8 Cookie banner (all views)
"Manage your consent preferences"; buttons "Accept all", "Accept only strictly necessary", "Customise"; link "Privacy Policy"; "×".

## §9 Sub-views
- `#/pricing` — 404. Title "Not Found". H1 "That's odd...". H2 "We'd love to hear from you". H3 "Frequently asked questions". A contact form and FAQ show below the 404 message.
- `#/about` — Title "Velora 568 : About us". H3 "One liner". H1 "We envision new businesses and brands, and we design the experiences and capabilities that bring them to life." H2s "A history of making the future", "What is human-centered design?", "More about Velora 568", "Frequently asked questions", "Want more Velora 568 in your life? Sign up for our newsletter." Labelled panel "Tobin Reyes urges designers to think big — keynote talk embed" (one iframe in the source, below the top).
- `#/thinking` — Title "Thinking". H1 "Our thinking". Dark blank featured image (1,558 × 400). H2s "It’s time to tame the monsters of healthcare", "The AI dividend", "Opportunities in the hidden costs of caregiving".
- `#/contact` — Title "Velora 568 : Contact". H1 "We'd love to hear from you". H2 "If you’d rather just chat than scroll through our site, we’d love to hear from you." H3 "We have five physical locations around the world." Locations Cambridge, Chicago, London, San Francisco, Shanghai. No email or phone recorded.
- `#/careers` — Title "Velora 568: Careers". H1 "Join our team of future-makers". Dark blank image (1,600 × 800). H2 "Our commitment to DEIB". H3 "Open positions" (only a Departments filter visible, no roles). H2 "Want more Velora 568 in your life? Sign up for our newsletter." H3 "Subscribe".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | H1 rotating word | not recorded | not recorded | Verified |
| 2 | Blurred lime bar (section transition on scroll) | not recorded | not recorded | Verified |
| 3 | Header blurred/translucent on scroll | observed | not recorded | Verified |
| 4 | spin | .8s (measured) | linear infinite | Verified |
| 5 | carousel-preloader-spin | 1s (measured) | linear infinite | Verified |
| 6 | Transitions all / opacity / transform / color | .2s / .25s / .3s / .35s (measured) | ease-in-out (some) | Verified |
| 7 | Featured Work image areas black/blank | observed in two screenshots | not recorded | Verified |
| 8 | /thinking featured image blank | observed | not recorded | Verified |
| 9 | /careers image blank | observed | not recorded | Verified |
| 10 | Cookie banner covering content | not recorded | not recorded | Verified |

## Responsive
Breakpoints: max-width 991 / 767 / 479 px; min-width 1280 / 1440 / 1920 px. Collapse the nav into a menu toggle under 767px; stack card grids to one column under 767px.

## What Does Not Exist
Prices, products, statistics, testimonial quote text, contact email or phone, open roles, video, autoplaying carousel.

## Build
One `index.html` with inline CSS and JS, hash routing that sets the tab title per view, one H1 per view, labelled dark image panels, no external requests.

## Verify
Each view shows exactly its listed headings; the cookie banner is visible on every view; no `http` URL appears in the file; motion stops under `prefers-reduced-motion`.
