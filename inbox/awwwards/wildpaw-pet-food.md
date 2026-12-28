---
title: Instinct Pantry — Wild-Origin Food for Cats and Dogs
sourceUrl: https://carnilove.ashfall.studio/
siteType: Food & Drink
author: agot
tags: pet food, hero video, scroll storytelling, quiz funnel, plum and cream
---
# Instinct Pantry — Wild-Origin Food for Cats and Dogs

## Role
You are a senior front-end engineer rebuilding a premium pet-food brand homepage as a fictional brand, "Instinct Pantry". You work from measured values: colours, durations, delays and easings below come from the rendered page (browser Animation domain), its served CSS custom properties, and its served JavaScript bundle, in that trust order. Where the reference relies on a licensed display typeface or real product photography, you substitute a free lookalike and labelled placeholders, and the text says so. Do not invent prices, products, claims or pages beyond this specification.

## Goal
Build a single immersive homepage that sells an idea before it sells a product: animals are wild at heart and food should respect that. The page arc is: a full-viewport layered hero with looping video and a huge two-line statement; a manifesto paragraph; a three-chapter numbered philosophy (presence, natural energy, local roots); an ambassadors strip; a five-step quiz funnel that recommends food by species, name, age, weight and protein preference; and a structured footer. Motion is smooth-scroll driven with scroll-triggered reveals, lazy media fading in, and a header that changes state over the hero. No prices, no cart and no checkout exist anywhere on the page.

## Rules
- Fictional brand throughout: "Instinct Pantry". No real brand names, company names, ambassador names, product names or domains anywhere in copy, alt text, class names or comments.
- Media is labelled placeholders: hero video layers, animal imagery, product packshots and ambassador portraits are flat labelled blocks (for example "Hero foreground video placeholder — dog running through tall grass") with correct aspect ratios, unless the builder supplies their own licensed assets. Never reproduce reference photography or video.
- No currency symbols, no prices, no discounts, no star ratings, no review counts. The reference homepage carries none.
- The quiz is a front-end funnel only: answers live in memory, the final step shows a recommendation placeholder panel, and nothing is submitted anywhere. No email capture field exists; do not add one.
- Every animation honours prefers-reduced-motion: reduce — smooth scrolling off, reveals render at final state, hero video replaced by its poster placeholder, lazy fades instant.
- Accuracy labels: CDP means recorded from the rendered page Animation domain; CSS means read from served stylesheets; JS means a literal read from the served script bundle. CDP outranks CSS, which outranks JS, which outranks impression. Scroll-driven library animation runs on requestAnimationFrame and does not surface as Animation-domain events, so its timings are honestly labelled JS, never dressed up as CDP.

# Replica Specification

## §1 Palette and type
Palette (CSS custom properties, exact hex):
- Plum near-black, primary dark ground and text on cream: #4a002a
- Plum mid, secondary dark surface: #74003d
- Signal red, accent for calls to action, quiz drag handle and highlights: #f00037
- Cream light, primary light ground: #fff3e4
- Cream dark, secondary light surface and card ground: #f6e1ce
- Black: #000000
- White: #ffffff
Compose the page as alternating grounds: hero over video with cream type, manifesto on cream light #fff3e4 with plum text, philosophy chapters alternating cream dark #f6e1ce and plum #4a002a, ambassadors on cream light, quiz on plum mid #74003d with cream type and signal-red controls, footer on plum near-black #4a002a. Signal red #f00037 is rationed: primary buttons, the quiz age/weight drag circle, active states and small rules only — never body text, never large backgrounds.

Type: the reference uses a condensed, high-contrast display face for headlines (licensed; substitute a free condensed display such as "Archivo Expanded" is wrong direction — use a tall condensed grotesque like "Oswald" or "Anton" at weight 500–600, uppercase, tight leading 0.95, letter-spacing 0), a humanist sans for body (substitute "Inter" or system sans, 16px–18px, line-height 1.5), and a script/spark accent face for handwritten-feeling eyebrow words (substitute a casual script such as "Caveat", used sparingly for words like "unleashed" and "untamed"). Headline scale (reconstruction from layout classes, labelled as such): hero statement clamp(56px, 10vw, 160px); chapter headlines clamp(40px, 6vw, 88px); section eyebrows 13px uppercase letter-spacing 0.12em; body 17px; small print 13px. Monospace is reserved for step counters and technical labels at 12px.

Motion tokens (CSS custom properties, exact):
- --transition-duration-fast: 330ms
- --transition-duration-normal: 450ms
- --transition-duration-smooth: 700ms
- --ease-out: cubic-bezier(0.23, 1, 0.32, 1)
- --ease-alpha: cubic-bezier(0.25, 0.46, 0.45, 0.9)
- Brand ease-out: cubic-bezier(0, 0, 0.01, 1) — an extremely front-loaded curve; use it verbatim where §8A says so, do not soften it.
- Default utility transition duration: 150ms.

## §2 Header
A fixed header, full width, transparent over the hero with cream type, containing: left, the wordmark "Instinct Pantry" in display type; centre-left, primary navigation "Cats", "Dogs", "Mission", "Ambassadors", "Blog", "Contact"; right, a "Search" action and a location selector labelled with a region/language pair such as "UK / EN" (fictionalised; keep the format, invent the pairing). "Cats" and "Dogs" each open a mega-menu panel with four entries — "Dry Food", "Wet Food", "Snacks", "All" — each entry paired with a labelled packshot placeholder. A thin 1px vertical separator sits in the header bar; its background-color and color transition at 150ms with cubic-bezier(0.23, 1, 0.32, 1) when the header changes state (CDP-observed). On scroll past the hero the header gains a solid cream background and plum type, transitioning color at 150ms with the same easing (CDP-observed on the header element itself). Mobile: navigation collapses behind a "Menu" button opening a full-screen plum panel with the same links stacked in display type, a "Close" control, and the Cats/Dogs sub-lists expanded inline. Search opens an overlay panel with an input, a "Popular searches" label and three suggestion chips ("Salmon", "Beef", "Snacks") plus a "Close" control; it performs no real search. The location selector opens a panel titled "Select your location" listing fictional region groups; selecting one only updates the label. None of these overlays may trap the page behind a consent-style wall; all close with Escape and a visible close control.

## §3 Hero
Full-viewport hero (100svh) built from stacked layers: a background video layer (labelled placeholder, autoplay muted loop playsinline in the real build), a foreground subject layer anchored to the bottom centre, wider than the viewport on small screens (200% width, aspect preserved by a 122% top-padding box) and full width on extra-large screens (62.5% padding box), translated -50% on X. Over the layers: an eyebrow line in script accent, a two-line display statement "TRUST THEIR INSTINCT" preceded by the small line "honour the bond", a supporting sentence "Real food that respects who they are — and who they have always been.", and two pill buttons "Explore dog food" (signal red) and "Explore cat food" (cream outline). Two small script words, "unleashed" and "untamed", float at the hero edges as decorative accents. Lazy media layers fade in on load: opacity 0 to 1 over 330ms with cubic-bezier(0.25, 0.46, 0.45, 0.9), delay 0ms for hero layers and 75ms for below-fold lazy images (CDP-observed, 16 events). The hero must remain legible with video replaced by a flat plum placeholder.

## §4 Manifesto
On cream light: a large paragraph, display-adjacent sans at clamp(24px, 3vw, 40px), reading "Guided by nature and crafted with care, Instinct Pantry creates wholesome nutrition to nurture the spirit and vitality of cats and dogs, wherever their paws may roam." Beneath it a text link "Our mission" with an underline that draws in on hover (see §8A). No image, no statistics row, no logos.

## §5 Philosophy chapters
Three numbered chapters, each a full-width band with a large index numeral (1, 2, 3), an eyebrow, a display headline and a short paragraph, plus one labelled animal-image placeholder per chapter:
1. Eyebrow "Pure presence in motion". Headline "PROTEIN FOR GUT, MUSCLE, REFLEX — NOT SHELF LIFE". Body: "Real nourishment is not dusty, meat-flavoured pellets. We do not make food that weighs animals down. We make food that moves with them."
2. Eyebrow "Sharpened by natural energy". Headline "BALANCED SUPERFOODS WITH ZERO ADDITIVES". Body: "Grains, potatoes and GMOs are a hit of artificial highs. We do not touch any of it. Only wild-origin plants that stimulate focus, agility and a pulse that keeps up."
3. Eyebrow "Free to be fiercely alive". Headline "ROOTED IN LOCAL FARMS AND WORLD-CLASS METHODS". Body: "We studied animal biochemistry for decades to create our advanced, certified food preparation methods and strict quality checks. A long process, for long-term health."
Chapter numerals and headlines reveal on scroll (JS-driven, §8A rows 8–10). Alternate grounds cream dark, plum, cream light so the scroll rhythm is visible even with placeholders.

## §6 Ambassadors and mission band
A band headed eyebrow "Committed to change", headline "LEADING THE WAY SIDE BY SIDE", body "Across the globe, people are breaking old habits for their animals. We are proud to introduce them.", and a link "Our Ambassadors". Below, a horizontally scrollable strip of five ambassador cards, each a labelled portrait placeholder with a fictional caption in the pattern "Meet [Name] and [Animal]" — invent five name pairs, never reuse real ones. Cards are cream dark on cream light, 24px radius, no shadow. The strip scrolls natively with scroll-snap; no autoplay carousel, no arrows that fake pagination.

## §7 Quiz funnel
A section headed "Let us help", headline "Find their favourite food", body "Take a quick quiz and we will provide you with the perfect recipes." and a "Take the quiz" button that opens the funnel as a full-screen overlay on plum mid. Five steps, with a "Step N of 5" counter in monospace and a "Back to previous" control from step 2 onward:
1. "Team cat or team dog?" — two large selectable cards, Cat and Dog. Helper text "Please select one option below".
2. "What is your pet name?" — a text input. Helper text "Please enter your pet name below".
3. "How old is [name]?" — a drag control: a signal-red circle dragged along a track marked 0, 4, 8, 12, readout "[N] years old". Helper text "Drag the red circle to enter the age".
4. "How much does [name] weigh?" — the same drag control marked 0, 5, 10, 15, readout "[N] kilograms".
5. "What suits [name]?" — multi-select protein chips: Beef, Buffalo, Chicken, Duck, Lamb, Mackerel, Salmon, Sardine, Trout, Turkey.
Primary action per step: "Start now" on step 1, "Continue" on steps 2–4, "Find products" on step 5, ending on a recommendation placeholder panel summarising the answers with a "Start again" reset. The pet name interpolates into steps 3–5 exactly as typed, defaulting to "your companion" when blank. Validation is gentle: step 1 requires a species, other steps may proceed with defaults. Also include the landscape-phone guard message "Rotate your device to portrait mode." shown only in short landscape viewports. The funnel never asks for email, phone or payment.

## §8 Footer
Footer on plum near-black with cream type: two link columns — Cats (Dry Food, Wet Food, Snacks, All) and Dogs (Dry Food, Wet Food, Snacks, All) — a Company column (Mission, Ambassadors, Blog, Contact), a "Take the quiz" call to action, and a bottom row with a fictional copyright line "© 2026 Instinct Pantry. All rights reserved." plus "Privacy Policy" and "Terms and Conditions" placeholder links. No address, no phone, no email, no social icons row beyond labelled placeholders if the builder insists; the reference bottom row is text only.

## §8A Motion Table
Capture summary: the standard load pass timed out waiting for full load because of hero video weight, so capture used a domcontentloaded variant with a 6s settle, header hover, and 40 wheel-scroll steps with pointer sweeps. That pass recorded 19 genuine Animation-domain events, excluding consent, loader, spinner, skeleton, player and challenge artefacts (none counted). Served CSS holds 17 transition declarations and zero keyframe animations; the bulk of scroll motion is a GSAP plus ScrollTrigger plus Lenis smooth-scroll stack in the JS bundle (hundreds of references), whose requestAnimationFrame tweens do not appear as Animation-domain events and are therefore labelled JS. Easing names in the bundle: expo.out (10 uses), power2.out (9), a custom brand ease (9), a custom alpha ease (8), plus single uses of power4, expo and a brand ease-in-out. Duration literals cluster at 100ms, 200ms, 300ms, 350ms, 400ms, 500ms, 600ms, 660ms, 700ms, 800ms, 860ms, 1000ms and 1300ms; stagger literals are 30ms and 50ms.

| # | Element / trigger | Property, from → to | Duration | Delay | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Hero lazy video/media layers, on load | Opacity 0 → 1 | 330ms | 0ms | cubic-bezier(0.25, 0.46, 0.45, 0.9) | CDP, 2 events |
| 2 | Below-fold lazy images (contain and cover variants), entering viewport | Opacity 0 → 1 | 330ms | 75ms | cubic-bezier(0.25, 0.46, 0.45, 0.9) | CDP, 14 events |
| 3 | Header separator, header state change on scroll | background-color and color, transparent-hero values → solid-header values | 150ms | 0ms | cubic-bezier(0.23, 1, 0.32, 1) | CDP, 2 events |
| 4 | Header bar, scroll past hero | Color, cream → plum (with background swap) | 150ms | 0ms | cubic-bezier(0.23, 1, 0.32, 1) | CDP, 1 event |
| 5 | Primary buttons and interactive chips, hover | background-color and scale 1 → 1.03 | 450ms | 0ms | cubic-bezier(0.23, 1, 0.32, 1) | CSS, --transition-duration-normal with --ease-out |
| 6 | Menu and panel items, hover/open | Scale with opacity held then released (opacity transition 0ms linear at 0ms or 80ms delay per variant) | 330ms | 0ms / 80ms | cubic-bezier(0, 0, 0.01, 1) | CSS, --transition-duration-fast with brand ease-out |
| 7 | Link underline / icon stroke draw | stroke-dashoffset, full offset → 0 | 330ms fast variant; 700ms smooth variant | 0ms | cubic-bezier(0.23, 1, 0.32, 1) | CSS, both variants served |
| 8 | Chapter headlines and numerals, scroll into view | TranslateY 40px → 0 with opacity 0 → 1 | 860ms | 0ms | expo.out | JS literals (duration 860ms cluster, expo.out ×10) |
| 9 | Manifesto and body blocks, scroll into view | TranslateY 24px → 0 with opacity 0 → 1 | 660ms | 0ms | power2.out | JS literals (660ms cluster, power2.out ×9) |
| 10 | Card and chip groups, scroll into view | Opacity/translateY reveal, staggered per item | 500ms | stagger 50ms (30ms tight variant) | Custom brand ease, cubic-bezier(0, 0, 0.01, 1) equivalent | JS literals (stagger 50ms ×2, 30ms ×1) |
| 11 | Page scroll itself | Lenis smooth scrolling, wheel input eased toward target | continuous | — | Library default easing | JS (Lenis present in bundle) |
| 12 | Quiz step change | Panel translateX/opacity crossfade between steps | 350ms | 0ms | power2.out | JS literal cluster, applied to funnel |
Filled rows: 12 of 12 carry a measured or literal-backed duration; rows 1–4 are CDP-measured on the rendered page, rows 5–7 are CSS-measured, rows 8–12 are JS-literal-backed and labelled as such. Libraries: GSAP with ScrollTrigger for rows 8–10 and 12, Lenis for row 11 — or the free equivalents: CSS scroll-driven animations plus IntersectionObserver reveals and native smooth scroll, keeping every number identical. Do not add parallax beyond the hero layering; none was measured. Reduced motion: rows 1–2 instant, rows 3–7 duration 0ms, rows 8–10 and 12 render final states with no transform, row 11 disabled, hero video paused on poster.

## Responsive
Reference mobile viewport 390 by 844: no horizontal overflow measured. Header collapses to wordmark, Search and Menu. Hero foreground layer is 200% wide anchored bottom-centre so the subject stays large; statement clamp floor 56px; buttons stack full-width. Chapters stack numeral above headline; ambassador strip remains a snap-scrolling row with cards at 78vw. Quiz overlay is full-screen with the drag track full width and a 56px red drag circle for touch. The landscape guard message appears only when viewport height is under 500px and width exceeds height. Desktop from 1280px: mega-menus, four-column footer, hero layer full width with the 62.5% box, chapter layout numeral left and text right. Timings in §8A are identical across widths; no separate mobile motion set was measured.

## What does not exist
No prices, no product grid with buy buttons, no cart, no checkout, no account or login, no subscription plan picker, no star ratings or reviews, no blog article list on the homepage (Blog is a nav link only), no store locator, no newsletter form, no email capture in the quiz, no cookie banner in this build, no chat widget, no dark-mode toggle, no currency switcher, no countdown, no pop-up discount. Search and location panels are presentational only. If a component is not named in §2–§8, it does not exist and must not be added.

## Build
Build as a static page with semantic landmarks: header with nav, main with hero, manifesto, chapters as articles, ambassadors, quiz section, footer. Use CSS custom properties for every §1 token so grounds and timings stay consistent. Lazy-load below-fold media with an IntersectionObserver adding the entered/loaded states that drive the 330ms opacity fade at 75ms delay; hero layers use delay 0ms. Implement the header state change with a scroll listener toggling one class; the 150ms color and separator transitions do the rest. Quiz state is a small in-memory object; drag controls are pointer-event driven with keyboard arrow support and aria-valuenow. Fonts from a public CDN with swap. Keep images as labelled placeholders with fixed aspect-ratio boxes so layout never shifts when real assets arrive. Validate contrast: cream on plum and plum on cream pass AA; signal red is for large controls and graphics, not small text.

## Verify
1. Load with network throttling: hero layers fade in over 330ms with cubic-bezier(0.25, 0.46, 0.45, 0.9) at 0ms delay; below-fold images fade at the same duration and easing with 75ms delay as they enter.
2. Scroll past the hero: header background and type colour swap with a 150ms cubic-bezier(0.23, 1, 0.32, 1) transition, separator included; scroll back and confirm the reverse.
3. Hover a primary button: background-color and scale transition together over 450ms; hover a menu item and confirm the front-loaded cubic-bezier(0, 0, 0.01, 1) snap over 330ms.
4. Scroll through the chapters: headlines rise 40px over 860ms expo.out, body blocks 24px over 660ms power2.out, card groups stagger at 50ms; scrolling feels smoothed by Lenis with no scroll-jacking or pinning surprises.
5. Run the quiz end to end: species, name interpolation into steps 3–5, red drag circles for age (0–12) and weight (0–15), protein chips multi-select, step counter correct, back control works, final panel summarises answers, nothing is submitted.
6. Resize to 390px: no horizontal scrollbar, menu overlay opens and closes with Escape, hero statement legible, quiz drag circle at least 56px.
7. Enable prefers-reduced-motion: smooth scroll off, reveals at final state, fades instant, hero shows poster placeholder.
8. Search built files for real brand, company and ambassador names, external domains, email addresses, phone numbers and currency symbols: zero hits outside the sourceUrl header line of this specification.
9. Confirm §1 hex tokens and motion tokens match the stylesheet exactly, including brand ease cubic-bezier(0, 0, 0.01, 1) unsoftened.
