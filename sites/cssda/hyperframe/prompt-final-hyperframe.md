# Bramble Labs North — Construction Tech Product Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold construction-technology product sites: near-black backgrounds, a lime accent, big statement headlines on alternating lime/white/black panels, a scroll-driven "Snap / Click / Built" word sequence, benefit cards and a drag-to-snap slider.

## Goal
Build a 1:1 replica of the Bramble Labs North home page, a fictional snap-together steel framing system. One `index.html`. Tab title "Bramble Labs North". English copy verbatim. /pricing, /blog, /contact and /careers on the source are a 404 ("The page you are looking for wasn't found.", "ERROR 404", "Go to homepage"); /about is "A story of construction, technology, and bike pedals.". Route all of them to the top of home.

## Rules
- Copy every quoted string verbatim; paragraphs not recorded word for word are short summaries.
- Seven H1s exist on the home page (listed below); keep them as H1.
- No products or prices. Testimonials: the four names only, no quote text, with a note "quote text not verified".
- The hero is almost entirely black (only a small steel fragment top right); draw the steel as CSS gradients. No images, video or iframe.
- The header is sticky (top:0, height 150px, margin-bottom -150px, padding 0 60px; 0 30px below 768px; nav hidden below 959px) and inverts colour over light panels.
- Colours: black #151517, lime #cbfb45, white #f3f3f3, #232325, gray #898990, olive #70833c. Font: a neutral grotesque in light/regular/medium; generic stacks only.

---

# Replica Specification

## §1 Header
- Logo "Bramble Labs North"; nav "Installation", "Specs", "About us", "Subscribe for updates"; round lime button.

## §2 Hero and intro
- Black hero with a small steel fragment; H2 "Meet Bramble Labs North, the steel framing system that snaps together." (listing-only, render small).
- Summary: a steel framing system that snaps together without tools; BIM models become manufacturing orders.
- Lime panel H1 "We reimagined steel framing from the ground up."
- White panel H1 "Time is money. It’s a lot of other things, too."

## §3 Snap / Click / Built
- H2 "Faster, safer easier steel framing is as simple as..."; giant words "Snap", "Click", "Built" swapped by scroll position (fixed renderer).
- H2 "No tools or training needed. And that's just the beginning."

## §4 Benefits
- Black panel H1 "There's a lot to love about Bramble Labs North."
- Cards: "Faster Production", "Improved Safety" (highlighted lime), "TrueFlat™ Quality", "Accelerated Schedule", "Instant Adoption", "Cleaner & Quieter Worksites", "Zero Waste".
- Lime panel H1 "Not just the fastest steel framing system, but safe and sturdy too."
- H2 "Bramble Labs North is up to 15x faster than traditional framing"; H2 "No measuring, marking, cutting, screwing or squaring up."

## §5 Compliance
- H2 "COMPLIANT TO ITS CORE"; H3 "Structural Rating" ("Code Report Pending"), "Fire Rating" ("Fire Lab Classified (R00000)"), "Acoustic Rating".

## §6 Testimonials
- H1 "But don’t take our word for it."; H2 "TESTIMONIALS"; cards: Dale Ferrow, Owen Pritcher, Silas Monroy, Ned Halvorsen.

## §7 Premium and slider
- H1 "The most premium framing is the least expensive to install. How did we do that?"; H2 "CURIOUS?".
- Long pinned black section, then a "DRAG TO SNAP" slider.
- H1 "Subscribe for updates".

## §8 Footer
- "Snap, Click, Built.", "100 Example Way", "Springfield, ST 00000", "hello@bramblelabsnorth.example", "Home", "Installation", "Specs", "About us", "Patents", "©2026 Bramble Labs North. All rights reserved."

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Sticky header | position:sticky, top:0 | n/a | Verified |
| 2 | "Snap"/"Click"/"Built" swap | scroll-position bound | n/a | Verified |
| 3 | Long pinned black section | not recorded | not recorded | Unverified |
| 4 | Nav items appear (navFadeInUp) | 800ms | ease | Verified |
| 5 | Scroll reveal (scroll-fade-in-up) | 500ms | ease-out | Verified |
| 6 | Ring indicator (ring-appear) | 1000ms | cubic-bezier(0.65, 0, 0.35, 1) | Verified |
| 7 | Indicator stretch/translate | 800ms | cubic-bezier(0.16, 1, 0.3, 1) | Verified |
| 8 | Black hero (static) | not recorded | not recorded | Unverified |

## Responsive
- Header padding 0 30px below 768px; nav hidden below 959px; cards stack to one column on small screens.

## What Does Not Exist
- No prices, testimonial quotes, cookie banner, video or images. The source has no prefers-reduced-motion rule; the replica adds one.

## Build
- One self-contained `index.html` with inline CSS and JS, CSS-drawn steel, prefers-reduced-motion support, no external requests.

## Verify
- Header sticks and inverts on light panels; the Snap/Click/Built word changes while scrolling; the slider snaps when dragged to the end; all seven H1s appear in order.
