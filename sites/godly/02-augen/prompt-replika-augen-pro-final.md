# Metrik Collective — Wearable / Neural-Tech Company Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer with deep experience in visual hierarchy, interaction design, responsive layout and accessibility. You rebuild existing websites faithfully rather than redesigning them.

## Goal
Rebuild the Metrik Collective Pro homepage (metrikcollective.example) so it matches the observed site 1:1: layout, verbatim copy, colours, type weight, components and motion. Product pages are shells only.

## Rules
- Copy text verbatim. "Beyond Humanware." keeps its final full stop; the wordmark "metrik collective" stays lowercase.
- Do not change numbers or dates ("© 2026").
- Add nothing: no extra sections, buttons, forms, popups, cookie banners, newsletters, eyebrow labels, marquees or decorative arrows.
- Keep the interaction model: a floating pill nav with a "Wearable" dropdown, a blur-to-sharp word reveal that ends as crisp readable text, and a round "Scroll to next section" control.
- The hero statement is light-weight, never bold.
- The 3D head is copyrighted: replace it with a gradient/silhouette stand-in with the same composition and mood.
- If a detail is uncertain, choose the version closest to the source and do not invent content.

---

# Replica Specification

## §1 Identity
Metrik Collective Pro — company profile / landing page for a wearable and neural-tech brand. Tagline: "Beyond Humanware." Style: minimal, clean, big background image, large type, long scrolling. Light theme only, English only, no login.

## §2 Header (floating pill, fixed, top-centre)
- A separate light grey circle on the left holding an asterisk logo.
- One light grey (~#EDEDE8) fully rounded pill, centred, containing in order: "Wearable" / "Neural" / "Programs" / "Updates" / "Search".
- "Wearable" opens a panel below the nav listing "A1 Sense", "B1 Eye", with "A1 Neuro" / "Neural" beside them; the page behind blurs; a ✕ closes it.
- No CTA button, cart, account icon, language switcher or clock.

## §3 Hero
- Off-white background (~#FAFAF7). A very large dark brown-black head in profile (~#241A12 to #3A2C1E), eyes closed, fading softly to white at the neck, fills the right side.
- Bottom-left, verbatim: small lowercase wordmark "metrik collective"; "Beyond Humanware."; then "Explore:" followed by pill links "A¹ Sense", "B¹ Eye", "A¹ Neuro".
- A small round button bottom-left labelled for screen readers "Scroll to next section".
- No other CTA in the hero.

## §4 Statement section (white)
- Large light-weight sentence, verbatim: "Metrik Collective Pro is the first to engineer AI-driven, general-purpose Computing designed to improve people's life."
- The final phrase "to improve people's life." is light blue (~#8FBCE8).
- Words reveal blur-to-sharp on scroll and end fully legible.
- A blue outlined pill (~#5B9BD5 border): "Research Insight".

## §5 Black section — "Meet Our"
- Black (~#0A0A0A) section with white text opening with "Meet Our" and the products A¹ Sense, B¹ Eye, A¹ Neuro. Further copy was not captured; do not invent marketing text.

## §6 Footer
- Numbered groups "1.0 Pages" and "2.0 Follow" (Linkline, Chirper).
- "Privacy Policy" and "Terms" (link out to an external file host), "© 2026", "Italy".

## §7 Colour and Type
- Colours: off-white #FAFAF7, ink #111111, secondary grey #6B6B6B, pill grey #EDEDE8, logo circle #E3E3DE, light blue #8FBCE8, outline blue #5B9BD5, black #0A0A0A.
- One clean grotesque sans family (generic sans stack; no named font). Small labels in small caps. Large radii: fully rounded pills and round buttons.

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Blur-to-sharp word reveal | scroll | Statement words start blurred and sharpen as they enter; final state readable, last phrase light blue |
| 2 | Section fade/blur-in | scroll | Sections fade in on entering the viewport |
| 3 | Persistent pill nav | scroll | Nav stays visible while scrolling |
| 4 | Wearable dropdown | click | Panel opens below nav, page behind blurs, ✕ closes |
| 5 | Scroll button | click | Smoothly scrolls to the next section |
| 6 | No preloader | load | Hero is visible immediately |

## Responsive
Viewports were not recorded. Keep the pill nav centred and allow it to wrap on narrow screens; stack hero text below the head image under 720px.

## What Does Not Exist
No live prices, stock or feeds; no video, audio, map, interactive 3D or embeds; no forms; no popup, modal or cookie banner; no login; no dark toggle; no language switcher; no pagination.

## Build
A single self-contained HTML file with inline CSS and JS. The head is drawn with CSS gradients. Respect prefers-reduced-motion by showing the statement sharp with no transitions.

## Verify
Scroll the replica top to bottom and compare section by section against this spec: header pill order, hero copy and position, statement text and blue phrase, "Research Insight" pill, black "Meet Our" section, footer groups. Log differences ordered by severity (architecture, missing/invented elements, paraphrased copy, minor detail).
