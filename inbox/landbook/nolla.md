---
title: Stillhaven Health
sourceUrl: https://www.nollahealth.com
siteType: Health & Wellness
author: agot
tags: healthcare, ai assistant, skincare, telehealth, landing page
---

# Stillhaven Health

## Role

You are a senior front-end engineer building a marketing homepage for a fictional digital-health company. You reproduce layout, motion, and interaction behaviour faithfully from this specification, using only the fictional brand, copy, and placeholder media defined here.

## Goal

Build a single-page homepage for Stillhaven Health, a northern-European-inspired healthcare service that pairs a private AI health assistant with licensed physicians. The page presents three product lines — a skin-care line, a women's-health line, and a general health assistant — as a stack of large overlapping rounded panels that drift and shade as the visitor scrolls, each panel carrying a phone mockup with a care-plan interface, condition chips, and a call to action. A frequently-asked-questions accordion and a large footer close the page.

## Rules

- Fictional brand only: the company is Stillhaven Health, the skin line is Stillhaven Skin, the women's line is Stillhaven Women, and the assistant is the Stillhaven Health Assistant. Never use any other company, product, or person name.
- No photographs of people. Every portrait, testimonial image, and before-and-after image is a labelled placeholder panel with a soft gradient and a caption such as "Patient portrait placeholder". Never generate or embed a face.
- Money amounts are written in words, for example "from nine ninety-nine a month". No currency symbols and no currency codes anywhere.
- Links that would leave the page point to paths on stillhaven.example written mid-sentence, for example "the full catalogue lives at stillhaven.example/skin for reference", never as the final token of a sentence.
- Motion values in section 8A are measured or rendered values, each labelled with its source. Implement them as written; do not substitute generic smooth defaults.
- Honesty labels: this specification was captured from served HTML, CSS, and JavaScript plus a headless-browser animation capture. No live visual observation was available, so anything marked "not observed" must be built to the stated fallback rather than invented detail.
- Capture outcome, stated plainly: the animation capture succeeded on its second attempt using a domcontentloaded navigation variant and recorded eight rendered animation events, all scroll-driven panel-parallax events. Build the parallax exactly as specified; other motion is specified from measured CSS and JavaScript literals.

# Replica Specification

## §1 Palette and type

Palette, measured from the served CSS custom properties:

- Page background: #eeeeee (a warm light grey, written in the source as the short hex for the same value).
- Surface: #f6f4f2. Card: #ffffff. Warm off-white used on panels: #fcfaf7.
- Foreground and primary: #2b1809, a very dark warm brown. Dark brown variant: #251b13.
- Secondary text: #251b13 at sixty-five percent opacity. Muted fill: #2b1809 at five percent opacity. Border: #2b1809 at ten percent opacity.
- Chat accent green: #339966. Section accents measured in the stylesheet: leaf green #56a76a, apricot orange #f0873c, rose pink #e37aa9, marigold #f5c926, slate blue #437393, deep slate #162732, and neutral grey #515151.
- Hairline grey: #dedad6. Pale panel grey: #f2f0ed. Destructive red: #ef4444.
- Phone-screen gradient for the assistant panel: a linear gradient at 148.88 degrees from #437393 at 46.39 percent to #162732 at 98.58 percent.

Type, measured:

- Primary face: a humanist sans in the Pretendard family, falling back to system-ui and sans-serif. A free substitute with the same feel is Inter; keep the fallback stack "Pretendard", system-ui, sans-serif in code, or Inter if Pretendard is unavailable.
- Mono face for small labels and timers: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace.
- Heading size token: 30px at line-height 120 percent and letter-spacing minus 0.02em on small screens, rising to 48px at line-height 120 percent on large screens.
- Medium display token: 26px at line-height 140 percent, rising to 32px on large screens. Large display token: 48px.
- Body token: 14px at line-height 140 percent, rising to 16px on large screens. Legal token: 14px at line-height 130 percent. Modal heading token: 20px at line-height 140 percent.
- The mobile capture measured the H1 at 40px in a 390 by 844 viewport with no horizontal overflow; treat 40px as the small-screen H1 size and scale up toward the 48px heading token on desktop.
- Corner radii: panels use a 40px top radius on small screens and an 80px top radius on large screens. Cards and chips use small radii in the 8px to 16px range; pills are fully rounded.
- Spacing rhythm: sections overlap by 40px on small screens and 80px on large screens (negative top margins of minus 40px and minus 80px). Content is centred in a wide container with generous side padding; exact container width was not observed live, so use a 1280px maximum with 24px side padding on mobile and 48px on desktop as the stated fallback.

## §2 Global chrome and sidebar navigation

The page has one navigation element and a slide-in sidebar rather than a conventional top bar.

- A centred logo mark sits at the top, translated minus fifty percent on the X axis to centre it, and carries a view-transition name so it can morph between routes; the sidebar toggle carries its own view-transition name.
- The sidebar is 264px wide. Its closed state, measured in inline style, is opacity 0 and transform translateX(-100 percent); opening slides it in from the left. The exact open trigger (a menu button) was present in the served markup but its live behaviour was not observed; implement a plain button that toggles the sidebar.
- Sidebar content, in order: a "Sign In" link; a section labelled "Health Assistant" with a "Beta" badge, a "New Chat" action, and a "Chat with Stillhaven" action; a section labelled "Specialty Care" with two entries — "Stillhaven Skin" described as "AI skincare and prescriptions" and "Stillhaven Women" described as "Track women's health"; a section labelled "Company" with entries "AI Prescriptions", "About", "Blog", and "Help"; and a final "Sign In" action at the bottom.
- Sidebar panel motion, measured in CSS: when the sidebar content state changes, margin, width, height, and clip-path each transition over 500ms with a spring-shaped linear easing curve whose stops run 0, 0.02, 0.0705, 0.1399, 0.2195, 0.3031, 0.3863, 0.466, 0.5404, 0.6084, 0.6695, 0.7235, 0.7707, 0.8115, 0.8464, 0.8759, 0.9007, 0.9213, 0.9383, 0.9522, and onward to 1. Use that curve verbatim as a CSS linear() timing function.
- Route changes use view transitions: the old and new main-content snapshots each animate over 300ms. Easing for the view transition was not stated in the measured rule; use the default ease and label it as such in code comments.
- Generic interactive elements (buttons, links, chips) use the measured default transition: 150ms with cubic-bezier(0.4, 0, 0.2, 1). Duration utility steps present in the stylesheet are 75ms, 150ms, 200ms, 250ms, 300ms, 400ms, and 500ms; use 150ms unless a section below states otherwise.

## §3 Hero panel

The hero is the first of the overlapping panels and the only one with a fade-out parallax variant.

- A small announcement line reads "AI prescriptions now live in one western state" above the headline. (The captured copy named a real place; the fictional version keeps it generic.)
- H1: "Personal Doctors For Everyone", set large, dark brown #2b1809 on the warm off-white panel.
- Sub-line: "Northern-European-inspired healthcare."
- A wide hero image area follows, with a person-and-dog-at-sunset scene in the original; here it is a labelled placeholder panel, caption "Hero lifestyle image placeholder", keeping the same wide aspect. The hero image wrapper carries a vertical offset custom property of 22 percent used by the parallax.
- The hero panel participates in the scroll-driven parallax described in section 8A with a lag factor of 0.22 and a fade to opacity 0 as it exits; the panels after it use a lag factor of 0.4 and a darkening shade instead of a fade.
- Entrance choreography for hero text was not captured as rendered events (the capture recorded only parallax events), so no entrance animation is specified beyond the parallax; do not invent a staggered hero reveal. JavaScript literals in the bundle (section 8A) suggest spring-based reveals elsewhere on the page, but their element mapping was not observed.

## §4 Skin-care panel

- H2: "Stillhaven Skin". Supporting line: "Intelligent, AI-powered healthcare and custom prescriptions that adapt to your skin."
- Condition chips, in order: Acne, Hyperpigmentation, Rosacea, Redness, Melasma, Wrinkles. Chips are pills with the muted fill and dark-brown text; hover uses the 150ms default transition.
- Actions: an "Explore" link and a "Download Stillhaven Skin" button, with the price note "From nine ninety-nine a month" written in words.
- A phone mockup, 402px by 874px at natural size and scaled down by a zoom custom property to fit its column, shows a status time of 8:18, the product name, the heading "My custom care plan.", and a short questionnaire: "Skin goal" with the answer "Fewer breakouts, less redness, more even tone."; "Combination" with "Oily in areas, dry in others"; "Very sensitive" with "Easily irritated, reactive"; and a full-width "Continue" button. Selected answers are shown as filled cards; unselected as outlined cards. The phone frame is a rounded rectangle with a thin dark border and a soft shadow.
- The panel background is the warm off-white #fcfaf7 with the leaf-green accent #56a76a used for small highlights; exact accent placement was not observed live, so confine the accent to the chip selected state and the download button.

## §5 Results strip

- H2: "Real people. Real Progress." Supporting line: "Custom formulas, delivered to you. Track your progress over time."
- Seven before-and-after pairs in a horizontal strip, each pair labelled "Before" and "After". Every image is a labelled placeholder: two side-by-side gradient panels captioned "Before placeholder" and "After placeholder". No faces, no skin close-ups, no generated people.
- Whether the strip auto-scrolls, drags, or is a static overflow row was not observed; implement a horizontally scrollable row with snap points and no autoplay, and hide the scrollbar. Do not add a marquee animation, since none was measured.
- Testimonial portrait placeholders from the original markup (named patient portraits) become anonymous placeholder tiles captioned "Patient portrait placeholder"; do not invent patient names.

## §6 Women's-health panel

- H2: "Stillhaven Women". Supporting line: "Personalized care for women, built around your body and changing health needs over time."
- Condition chips, in order: Birth Control, UTI, Yeast Infection and BV, Cycle concerns, Menopause, Sexual Health.
- Actions: an "Explore" link and a "Coming soon" disabled state in place of a download button; the disabled button must not be focusable as an action and should read as unavailable.
- A second phone mockup, same 402 by 874 frame, shows a status time of 9:41, the product name "Stillhaven Women", the heading "My custom care plan.", and questionnaire rows: "Goals" with "Reliable contraception", "Lighter, more regular periods", "Clearer skin"; "Needs privacy" with "Keep all details discreet"; "Prefers daily-pill" with "Happy with a daily schedule"; and a "Continue" button.
- The rose accent #e37aa9 is the measured pink in the palette; use it sparingly for this panel's selected states, mirroring the skin panel's use of green.

## §7 Health-assistant panel

- H2: "Health Assistant". A large display line spells "How are you feeling?" — in the served markup each letter is its own element, which indicates a per-letter animation. The letter animation itself was not captured as a rendered event and no matching keyframes were measured, so implement the line as plain text with each letter wrapped in a span but no animation, and note the unobserved state in a code comment. Do not invent per-letter timing.
- An "Analyze Image" action sits with the display line, suggesting photo upload into the chat; it is a button with a camera-style icon drawn as inline SVG.
- Supporting line: "Your private health assistant for symptoms, next steps, prescriptions, and on-demand medical care."
- Concern chips: "Hard to explain symptoms", "Sensitive concerns", "Prescriptions", "Finding the best specialists". A "Learn More" link follows.
- The phone mockup for this panel uses the slate gradient from #437393 to #162732 as its screen background, with light text. Chat bubbles inside use the measured chat keyframes: a bubble enters from opacity 0 and translateY(8px) to opacity 1 and translateY(0); typing dots cycle opacity 0.3 to 0.9 with a minus 3px lift at thirty-five percent of the cycle, resting at opacity 0.3 at zero, seventy, and one hundred percent. Durations for these two keyframe sets were not present in the measured CSS (the keyframes exist without a measured animation shorthand on the homepage), so apply 300ms ease-out for bubble entry and a 1200ms infinite loop for typing dots as stated fallbacks, and label them as fallbacks in code.
- Chat accent colour for sent bubbles and the send affordance: #339966.

## §8 End-to-end care and roadmap

- H2: "End-to-End Care". Supporting line: "From symptoms to full recovery, the Stillhaven Health Assistant guides you to the care you need now and helps you plan for the future."
- A roadmap list with status badges, in order: "Virtual Urgent Care and Rx" — Live; "In-person Specialist Care" — Developing; "Lab Testing and Bloodwork" — Roadmap; "Wearables and Health Data" — Roadmap; "Skin" — Live; "Women's Health" — Developing; "Cardiovascular" — Roadmap; "Metabolic" — Roadmap; "And more" — Roadmap.
- Live badges use the leaf green #56a76a; Developing badges use the marigold #f5c926; Roadmap badges use the muted fill with secondary text. Badge colour mapping was not observed live; this mapping is the stated fallback, chosen from measured palette values only.
- Rows are separated by hairlines in #dedad6. Row hover, if any, uses the 150ms default transition on background colour.

## §9 Guided by doctors, FAQ, and footer

- H2: "Guided by Doctors". Supporting line: "Every diagnosis and prescription is guided by a licensed medical provider." An "About Us" link follows. A clinician portrait in the original becomes a labelled placeholder, caption "Clinician portrait placeholder", and two compliance badges become neutral placeholder badges captioned "Privacy compliance badge placeholder" and "Data protection badge placeholder". Do not name real regulations or real people.
- FAQ heading: "Frequently Asked Questions". Five questions, in order: "What types of treatments does Stillhaven offer?", "Can I cancel anytime?", "Is a real clinician looking at it?", "What does Stillhaven use AI for?", "Does Stillhaven accept insurance?". A "View All" link follows the list. Answers were not present in the captured homepage text, so write one or two plain fictional sentences per answer, consistent with the product description, and keep them free of medical promises.
- The FAQ is an accordion. Measured motion: opening animates height from 0 to the content height over 350ms with cubic-bezier(0.76, 0, 0.24, 1); closing animates height from the content height to 0 over the same 350ms and easing. A collapsible variant measured at 200ms ease-out also exists in the stylesheet; use the 350ms accordion values for the FAQ.
- Footer columns: "Explore" with Health Assistant, Stillhaven Skin, Stillhaven Women; "Company" with Account, About, FAQ, Careers, Blog, Media Inquiries; "Learnings" with Lifestyle and Skin Triggers, Products and Ingredients, Skincare Basics, Treatment 101, Science of Skin; and a treatments column headed "Stillhaven Treatments" with a "View All" link.
- Footer base: a large "615" numeral appears in the captured text near the footer; its meaning was not observed, so render it as a large decorative numeral "615" in the footer without inventing a label, or omit it if it breaks the layout — if omitted, note the omission in a code comment. Copyright line: "Stillhaven Health, 2023 to 2026", with links "Privacy Policy", "Terms of Use", and "Cookie preferences".

## §8A Motion Table

Reconciliation order applied throughout: rendered capture values first, then measured CSS, then JavaScript literals, then unobserved fallbacks. The capture recorded eight rendered events, all scroll-driven parallax; no entrance, hover, or accordion event was rendered during capture, so those rows rest on measured CSS or JavaScript literals and say so.

| # | Element and trigger | Property, from to | Duration, delay, stagger | Easing | Source |
| --- | --- | --- | --- | --- | --- |
| 1 | Hero panel, scroll exit | transform translateY from 0 to the smaller of 100 percent and 100dvh multiplied by lag 0.22 | scroll-driven, no wall-clock duration; rendered events reported scaled durations near 35ms to 45ms because the timeline is scroll position, not time | linear | CDP rendered, 8 events total across rows 1 to 3, plus CSS measured keyframes |
| 2 | Hero panel, scroll exit | opacity from 1 to 0 | scroll-driven, same timeline as row 1 | linear | CDP rendered and CSS measured |
| 3 | Each later panel, scroll exit, with an overlay shade panel | panel translateY with lag 0.4; shade opacity 0 at 0 and 30 percent, rising to 0.85 at 95 and 100 percent | scroll-driven; animation range runs from contain 100 percent to exit at 100 percent minus the panel overlap (40px small screens, 80px large) | linear | CDP rendered and CSS measured |
| 4 | Sidebar content, open and close | margin, width, height, clip-path between closed (264px wide, opacity 0, translateX(-100 percent)) and open states | 500ms each property, no delay | spring-shaped linear() curve listed in section 2 | CSS measured; trigger not observed live |
| 5 | FAQ accordion item, open | height 0 to content height | 350ms | cubic-bezier(0.76, 0, 0.24, 1) | CSS measured |
| 6 | FAQ accordion item, close | height content height to 0 | 350ms | cubic-bezier(0.76, 0, 0.24, 1) | CSS measured |
| 7 | Collapsible region, open and close | height between 0 and content height | 200ms | ease-out | CSS measured; element mapping not observed |
| 8 | Overlay and menu enter or exit (generic) | opacity and transform via enter and exit keyframes with variable-driven offsets | 150ms, delay 0 | ease | CSS measured; specific overlay not observed |
| 9 | Buttons, links, chips, hover and focus | colour, background, border, opacity, transform as applicable | 150ms default; utility steps 75ms, 200ms, 250ms, 300ms, 400ms, 500ms where a component opts in | cubic-bezier(0.4, 0, 0.2, 1) | CSS measured |
| 10 | Route change, main content | view-transition snapshot crossfade | 300ms | not stated in measured rule; use ease | CSS measured |
| 11 | Chat bubble, message arrival in phone mockup | opacity 0 to 1, translateY(8px) to translateY(0) | keyframes measured; duration not measured, fallback 300ms | fallback ease-out | CSS measured keyframes, duration not observed |
| 12 | Chat typing dots, waiting state | opacity 0.3 to 0.9 and translateY(0) to translateY(-3px) at 35 percent, resting at 0.3 at 0, 70, and 100 percent | keyframes measured; duration not measured, fallback 1200ms infinite | fallback ease-in-out | CSS measured keyframes, duration not observed |
| 13 | Shimmer overlay, loading state | translateX(-100 percent) to translateX(100 percent) | 1000ms, infinite | linear | CSS measured; homepage presence not observed |
| 14 | Shimmer background, loading state | background-position 200 percent to minus 200 percent | 4000ms, infinite | linear | CSS measured; homepage presence not observed |
| 15 | Spinner, loading state | rotate 0 to 360 degrees | 1000ms, infinite | linear | CSS measured; homepage presence not observed |
| 16 | Pulse, status indicator | opacity to 0.5 at 50 percent | 2000ms, infinite | cubic-bezier(0.4, 0, 0.6, 1) | CSS measured; homepage presence not observed |
| 17 | Spring reveals in page sections | transform and opacity, element mapping not observed | JavaScript literals: springs with stiffness 250 and damping 28; stiffness 380 and damping 22; stiffness 420 and damping 18; stiffness 300 and damping 25; stiffness 400 and damping 37 | spring physics, no bezier | JS literal; not observed live, apply to section headings and cards as the stated fallback |
| 18 | Timed reveals in page sections | transform and opacity, element mapping not observed | JavaScript literals: durations 800ms, 700ms, 650ms, 600ms, 450ms, 300ms, and 250ms in the main page chunk | ease arrays cubic-bezier(0.25, 0.1, 0.35, 1) and cubic-bezier(0.4, 0, 0.1, 1) measured in a shared chunk | JS literal; not observed live |
| 19 | Staggered groups | children entering in sequence | staggerChildren literals 10ms, 18ms, 50ms, 70ms, 80ms, 120ms, and 140ms measured across chunks | inherits parent spring or ease | JS literal; group mapping not observed, use 70ms for chip groups and 120ms for roadmap rows as fallbacks |

Library note: the JavaScript literals use the Motion library API shape (stiffness, damping, staggerChildren, ease arrays). The library name itself was not verified in plain text in the chunks, so treat Motion as the probable library; a free alternative with the same API shape is the open-source Motion package for React, and a dependency-free fallback is the Web Animations API with the spring rows approximated by the linear() curve in section 2. No scroll library, slider library, or WebGL was verified in the chunks; the parallax is native CSS scroll-driven animation, and that is how it must be built.

Scroll behaviour summary: panels overlap with negative top margins, each panel is position relative with an increasing z-index (hero 0, then 1, 2, and 10 measured), the outgoing panel lags behind the scroll by its lag factor and either fades (hero) or darkens under a black shade reaching opacity 0.85, and the incoming panel slides over it with a 40px or 80px top radius. Implement with animation-timeline: view() and an animation range from contain 100 percent to exit calc(100 percent minus the overlap). Where scroll-driven animations are unsupported, panels must simply stack with the same overlap and radius and no drift; content must never depend on the animation to become visible.

Reduced motion: the measured CSS contains no prefers-reduced-motion reduce block (two no-preference blocks were measured, which are normal-play CSS). That absence is recorded honestly; the build must still add a reduced-motion fallback: disable the parallax drift, fade, and shade, disable shimmer, pulse, and typing-dot loops, make accordion and sidebar changes instant or 1ms, and render all content in its final state. This fallback is a build requirement, not a captured behaviour.

Video check: the served homepage contains no video element. Two moving-image references exist in code only — a webm file referenced by the web app manifest and an mp4 referenced as a social-preview asset — and neither is a page hero video. Build no video element; the hero is a placeholder panel as specified in section 3. No canvas element and no iframe were present in the served markup. No source maps were referenced by the downloaded chunks.

## Responsive

Breakpoints measured in the stylesheet: 40rem, 48rem, 64rem, 80rem, and 96rem min-width steps, plus 768px and 1024px rules for specific components. The capture's mobile pass at 390 by 844 measured the H1 at 40px with no horizontal overflow.

- Below 64rem: heading token 30px, medium token 26px, body token 14px; panel overlap 40px; panel top radius 40px; phone mockups scale down through the zoom custom property so the 402px frame fits the column; condition chips wrap onto multiple lines; the before-and-after strip scrolls horizontally; footer columns stack two per row, then one per row on the narrowest screens.
- At and above 64rem: heading token 48px, medium token 32px, body token 16px; panel overlap 80px; panel top radius 80px; text and phone mockup sit side by side in each product panel; footer columns sit in one row.
- The sidebar is 264px wide at every size and overlays content when open; it must not push the page sideways on small screens. Exact sidebar behaviour on desktop was not observed; overlay behaviour at all sizes is the stated fallback.
- Touch targets for chips and buttons must stay at least 44px tall on small screens even where the visual chip is smaller; add padding rather than shrinking text.

## What does not exist

- No video element, no canvas, no WebGL scene, and no iframe on the homepage.
- No pricing table, no checkout, and no account dashboard; sign-in and chat are links and buttons only, with no working authentication or chat backend in this build.
- No blog index, article body, careers list, or help centre content; footer and sidebar entries for those areas are inert links.
- No real patient names, clinician names, testimonials with attribution, or photographs of people anywhere.
- No cookie banner was present in the captured homepage text; a cookie-preferences link exists in the footer only. Do not add a banner.
- No dark-mode toggle was observed; the measured palette is a single light theme. Do not add a theme switcher.
- No search field, language switcher, or currency switcher.
- No autoplay carousel and no marquee; the results strip is a plain scrollable row.
- No entrance animation was rendered during capture; beyond the rows in section 8A, do not add load-in choreography.

## Build

Build a single static page (one HTML file with embedded or linked CSS and a small script) implementing sections 2 to 9 in order: sidebar chrome, hero panel, skin panel, results strip, women's panel, assistant panel, roadmap, guided-by-doctors block, FAQ accordion, and footer. Use semantic landmarks: one nav for the sidebar, one main, sections per panel, one footer, one H1 in the hero, and H2 for each panel heading. Phone mockups are built with HTML and CSS inside a 402 by 874 frame scaled by a zoom custom property, never as images. Placeholder media are gradient panels with visible captions. The accordion uses buttons with aria-expanded and regions with measured height animation at 350ms cubic-bezier(0.76, 0, 0.24, 1). The sidebar toggle uses aria-expanded and closes on Escape. Parallax uses native scroll-driven animations with the lag factors, shade, fade, overlap, and radii from sections 3 and 8A, with the unsupported-browser and reduced-motion fallbacks stated there. Spring and stagger rows from section 8A may be implemented with the Motion library or the Web Animations API fallback; either way the numeric values must match the table. All copy is the fictional copy in this specification; amounts stay in words; outbound-looking links use stillhaven.example paths mid-sentence only.

## Verify

- Header check: title, sourceUrl, siteType, author, and a single comma-separated tags line with at most five tags are present between the fences.
- Brand check: searching the built page for any real company, product, patient, clinician, place, or regulation name returns nothing; only Stillhaven names appear.
- Media check: no photograph of a person is embedded; every portrait, testimonial, hero, and before-and-after slot is a labelled placeholder; there is no video, canvas, or iframe element.
- Money check: every amount is written in words; no currency symbol or code appears anywhere.
- Motion check: scrolling shows the hero fading and lagging at 0.22, later panels lagging at 0.4 under a shade that reaches opacity 0.85, overlaps of 40px and 80px, and top radii of 40px and 80px; the FAQ opens and closes in 350ms with cubic-bezier(0.76, 0, 0.24, 1); generic hovers run at 150ms cubic-bezier(0.4, 0, 0.2, 1); the sidebar slides over 500ms with the spring-shaped linear curve.
- Capture honesty check: the specification states the capture outcome and its eight rendered parallax events, labels CSS-measured and JavaScript-literal rows as such, and marks unobserved behaviour instead of presenting it as seen.
- Responsive check: at 390 by 844 the H1 measures about 40px, nothing overflows horizontally, chips wrap, phone mockups scale to fit, and the footer stacks; at desktop width the heading token reaches 48px and panels sit side by side with their phone mockups.
- Reduced-motion check: with prefers-reduced-motion set to reduce, parallax, shimmer, pulse, and typing loops stop, accordion and sidebar changes are effectively instant, and all content is visible in its final state.
- Accessibility check: one H1, logical heading order, visible focus states, aria-expanded on the sidebar toggle and every FAQ button, Escape closes the sidebar, and colour contrast of body text on panel backgrounds meets WCAG AA.
