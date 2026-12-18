# Stackline Plus — Healthcare AI company landing page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds sites exactly as observed, without adding, changing or "improving" anything.

## Goal
Build a 1:1 replica of the Stackline Plus homepage (stacklineplus.example), a fictional demo-led B2B healthcare AI product (chart audits, care-gap closure, claims and denials). One self-contained `index.html`, inline CSS and JS. No pricing.

## Rules
- Copy text verbatim; where body text was not recorded, keep short neutral placeholders rather than inventing claims.
- Warm off-white page, crimson accents, peach/coral gradient for "The Problem". Regular/medium weights, not extra-bold. Generic sans-serif stack only.
- Tabs stay tabs, the logo strip is a looping marquee, the hero headline darkens on scroll.
- The embedded CEO video is replaced by a static poster panel with a play glyph; no `<video>` or iframe.
- No external assets. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Stackline Plus. Published palette: #FAF7F6, #9D032F, #80022A, #CD8398, #A20227, #FC9F7D, #E46A5C, #B93ACF, #C26BEB, #AB1A94. Background #FAF7F6; crimson #9D032F / #A20227 / #80022A (Schedule Demo pill); peach/coral #FC9F7D → #E46A5C; active nav orange-red ~#E46A5C. Big rounded cards; pill buttons with an arrow.

## §2 Header (sticky, white)
Logo "Stackline Plus". Menu "HOME" (active, orange-red) / "PLATFORM" (→ #platform) / "PRODUCTS" (dropdown, contents unrecorded). Right: crimson pill "Schedule Demo" with arrow.

## §3 Hero
"Stackline Plus: Redefining Healthcare Quality with AI" — starts pale grey and darkens as you scroll.

## §4 The Problem
Title "The Problem" on a peach/coral gradient. Three large rounded white cards, staggered diagonally, sliding and fading in; each holds a UI mockup: (1) call lists, (2) waveform, (3) diagnosis PDF.

## §5 The Solution (#platform)
Title "The Solution". Four steps: "Monitor" / "Measure" / "Analyze" / "Act".

## §6 Safety, Security, Integrations
Title "Safety, Security, Integrations" with five items.

## §7 Use Cases (tabs)
Tabs "Quality & Risk" / "Performance Improvement" / "Revenue Cycle"; panels "Call Audit", "Pharmacy Audit", "Clinical Guidelines".

## §8 Customer Stories (tabs)
Tabs "Telehealth" / "Billing & Claims" / "Prior Auth"; each panel has "Challenge" / "Solution" / "Results".

## §9 About Us and Team
Titles "About Us" and "Team", with an "Experience from" logo row.

## §10 Backed by leaders from
Label "Backed by leaders from"; looping marquee of fictional wordmarks: "Vaultline", "Bayridge Capital", "Moraine", "Tidewater Security", "Asterion Hospitals" (duplicated for the loop).

## §11 Message from our CEO
Label "Message from our CEO"; poster panel titled "Stackline Plus, Improving Quality of care with AI".

## §12 Final CTA
"See your measures running on your data" with "Schedule Demo". Other site CTAs: "Try Stackline Plus", "Contact Us".

## §13 Newsletter
Email subscribe field near the end.

## §14 Footer
Large type footer. "© 2026 Stackline Plus Inc" and "Privacy policy".

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Hero colour reveal | scroll | Headline pale grey to dark |
| 2 | Problem cards | scroll | Slide and fade in, staggered |
| 3 | Use-case / story tabs | click | Swap panel |
| 4 | Logo marquee | auto | Continuous loop |
| 5 | Parallax | scroll | Light parallax on decorative shapes |
| 6 | Pill hover | hover | Arrow nudges right |
Durations not measured; choose natural values.

## Responsive
Desktop observed. Under 900px: one column, cards un-stagger, tabs wrap.

## What Does Not Exist
No pricing, contact form, cart, login, popups, cookie banner, language switcher, dark mode, search, pagination, audio, map or 3D. PRODUCTS sub-pages are not built.

## Build
One `index.html`, sections in order, imagery as CSS/SVG.

## Verify
Check order, verbatim titles and tab labels, marquee loop, hero scroll reveal, and reduced-motion fallbacks.
