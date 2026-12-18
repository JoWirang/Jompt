# Velora 19 — Desktop Screen Recorder Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, cream-toned product landing pages with sticky scroll-driven demos, card grids and a black footer.

## Goal
Build a 1:1 replica of the Velora 19 site (velora19.example), tab title "Velora 19 — Halo OS screen recorder & screenshot editor". One `index.html` for the homepage. The sub-paths /pricing, /about, /blog, /contact and /careers all show the same 404 page ("Page not found — Velora 19"), described in §12.

## Rules
- Copy headings and button labels verbatim. Body copy marked "summarised" is paraphrased from the source, not quoted.
- Exactly one H1 per page.
- No cookie banner, pop-up, loader or sign-in wall.
- Fonts: a tight geometric display sans for headings, a neutral grotesque sans for body (generic stacks). Colours: cream page, near-black ink, white cards, black footer.
- No video or iframe in the build. The hero media panel is a static drawing of the app interface (timeline, "Screen Recording", "Export Settings", large cursor).
- No email, address or phone anywhere.

---

# Replica Specification

## §1 Identity
Velora 19 — a desktop screen recorder and editor for Halo OS that makes recordings look designed. One-time purchase, $35 for one machine.

## §2 Header
Small Velora 19 logo top left; nav "Features" / "Pricing" / "FAQ" top right.

## §3 Hero
H1 "Screen recordings that look designed." Sub-heading (summarised): a Halo OS recorder and editor that makes your recordings look designed. Buttons "Download for Halo" and "Buy license — $35". Small line "Requires Halo OS 15.2 or later · Halo silicon". Social proof "Loved by 7,000+ makers & teams". Below: a large media panel showing a static app frame (timeline, "Screen Recording", "Export Settings", big cursor).

## §4 Sticky demo (scroll-driven)
Three stages, H2 "Capture." / "Edit." / "Export." The frame changes with scroll position: cursor, zoom slider, export progress 0% → 78%.

## §5 Features
H2 "Every little finishing touch." Eight H3 cards: "Zoom in, zoom out.", "Make it float.", "Your cursor, your call.", "Captions that keep up.", "Studio light, built in.", "A cleaner canvas.", "Blur what matters.", "A little film magic." Copy summarised (zoom, floating windows and backgrounds, cursor styling, captions, lighting, backgrounds, blur, film effects). Cards slide between views as a carousel.

## §6 Use cases
H2 "Record once. Share everywhere." Three H3: "For busy creators.", "For busy professionals.", "For busy developers."

## §7 Testimonials
Cards with star rating, short praise and a role line; names only: Jacob, Emily, Alex, Sarah, Michael, David, Tom, Lisa. Quote text was not verified, so use short neutral praise.

## §8 Pricing
H2 "Pay once. Keep it." One card: H3 "One machine", price "$35" with "US dollar" written descriptively, button "Buy license". Copy summarised: one-time purchase, 7-day free trial, no watermark.

## §9 Made for Halo
H2 "Made for Halo." Three H3: "Works on your machine.", "Built for the way Halo works.", "Keyboard-first, by design." Copy summarised (native app, Halo silicon, keyboard-first).

## §10 FAQ
H2 "Questions, answered." Five questions: "What is Velora 19?", "Does Velora 19 have a watermark?", "What happens after the free trial?", "Will it work on my machine?", "Is this really a one-time purchase?" Answers summarised, collapsible.

## §11 Final CTA and footer
H2 "Ready to make it look designed?" with the same two buttons. Black footer: large wordmark "Velora 19"; links "FEATURES" / "PRICING" / "FAQ" / "CHANGELOG" / "CONTACT" / "X"; "© 2026 Velora 19", "PRIVACY", "TERMS", "日本語".

## §12 404 page
Same header, white gridded card, large "404" with big cursor, H1 "Out of frame.", button "Back home", minimal footer "© 2026 Velora 19" / "PRIVACY" / "TERMS" / "日本語". Copy summarised: invites the visitor back to Velora 19. Not part of the single-file build.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero video | not playable in source | not recorded | verified |
| 2 | Feature / testimonial carousel | shifts between views, not measured | not recorded | verified |
| 3 | Sticky demo Capture/Edit/Export | bound to scroll; parallax linear | linear | verified |
| 4 | Hero entrance (fadeUp / header drop) | 0.8s | cubic-bezier(.22,1,.36,1) | verified |
| 5 | Hero title focus-in / demo reveal | 0.9s | ease-out | verified |
| 6 | Hero card rise | 1.2s | ease-out | verified |
| 7 | Transitions (hover, press) | 0.14s / 0.2s | ease-out | verified |
| 8 | Glow bloom / breathe | 2.4s / 7s infinite alternate | ease-out | verified |
| 9 | Cookie banner | none | none | verified |

## Responsive
Breakpoints at 960px, 760px and 600px: feature grid 4 → 2 → 1 columns, hero buttons stack, nav stays visible. Reduced motion is respected in the source (prefers-reduced-motion: reduce).

## What Does Not Exist
Cookie banner, loader, video playback, iframe, second pricing tier, email, address, phone, newsletter form.

## Build
One `index.html`, inline CSS/JS, generic font stacks, CSS-drawn app frames. Sticky demo uses scroll position to switch stage and fill export progress 0% → 78%. FAQ uses `<details>`. Respect prefers-reduced-motion.

## Verify
- One H1 with the exact text "Screen recordings that look designed."
- All eight feature H3s, three use-case H3s, eight testimonial names, five FAQ questions present.
- Price "$35" appears in the hero button and the pricing card.
- No external resources, no video, no iframe.
