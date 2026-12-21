---
title: Lumenwell
sourceUrl: https://www.myhealthprac.com
siteType: Health & Wellness
author: agot
tags: healthcare, biomarkers, waitlist, landing page, functional medicine
---

# Lumenwell

## Role

You are a senior front-end engineer building a marketing homepage for a fictional predictive-health platform. You reproduce layout, motion, and interaction behaviour faithfully from this specification, using only the fictional brand, copy, and placeholder media defined here.

## Goal

Build a single-page homepage for Lumenwell, a predictive, personalised health platform for people and practitioners. The page opens with a full-viewport hero over a muted looping background video and a warm fog-shader wash, then moves through a biomarker marquee, a rotating five-step circle timeline, a conditions catalogue, personal-versus-professional feature columns, a minutes-days-months progression, a long frequently-asked-questions accordion, and a waitlist footer. A fixed header inverts between a pale bar and transparent light text over dark sections, and a full-screen menu plus a waitlist modal sit above everything.

## Rules

- Fictional brand only: the company is Lumenwell. Never use any other company, product, clinic, or person name anywhere in the build.
- No photographs of people. Every portrait, dashboard screenshot, and lifestyle image is a labelled placeholder panel with a soft gradient and a caption such as "Dashboard preview placeholder". Never generate or embed a face.
- Money amounts are written in words, for example "founding-member pricing" with no figure, or "from nine ninety-nine a month" if a figure is ever needed. No currency symbols and no currency codes anywhere.
- Links that would leave the page point to paths on lumenwell.example written mid-sentence, for example "the full conditions list lives at lumenwell.example/conditions for reference", never as the final token of a sentence. The contact address is written as hello at lumenwell.example in running text.
- Motion values in section 8A are measured or rendered values, each labelled with its source. Implement them as written; do not substitute generic smooth defaults.
- Honesty labels: this specification was captured from served HTML, CSS, and JavaScript plus a headless-browser animation capture. No live visual observation was available, so anything marked "not observed" must be built to the stated fallback rather than invented detail.
- Capture outcome, stated plainly: the animation capture succeeded on its first attempt and recorded twenty-three rendered animation events, including the circle-timeline rotation, the marquee, the rotating icon, and header colour transitions. Build those exactly as specified; remaining motion is specified from measured CSS and JavaScript literals.

# Replica Specification

## §1 Palette and type

Palette, measured from the served CSS custom properties and inline styles:

- Pale surface, named white in the source: #f1f1f1. This is the dominant light background and the light text colour on dark sections.
- Near-black ink: #010101, used for the footer background, primary buttons, and header text in its pale state. A softer black token is #1f1f1f.
- Warm grey: #d4d2cf. Beige accent: #c5b197.
- Pure white #ffffff appears for card surfaces and hairlines; a translucent white hairline at thirty-five percent opacity, written as an eight-digit hex in the source, borders the circle timeline.
- Amber highlight for the active timeline dot: #ffb937.
- Fog-shader colours, measured in the JavaScript initialisation: highlight #cab190, midtone #874318, lowlight #170903, base #170903. The hero wash is a slow brown fog between these four values, never a flat gradient.
- Supporting greys measured in the stylesheet: #dddddd, #222222, #333333, #cccccc, #fafafa, #c8c8c8, #999999, and #d8d8d8. Use them only for hairlines, disabled states, and secondary text.

Type, measured:

- Primary face: a neo-grotesque in the Neue Montreal family, loaded in three weights — book at weight 400, medium at weight 500, and bold at weight 700 — falling back to Arial and sans-serif. A free substitute with the same feel is Inter; keep the measured family name first in the stack, or Inter if it is unavailable.
- Display sizes are em-based and fluid: the largest headings use 7em and 6em steps, section headings use 4em, 3.8em, 3.7em, and 3em steps, and sub-headings use 2.5em, 2.15em, 2em, and 1.5em steps. Body copy sits at 1em with small text at 0.9em, 0.85em, and 0.8em; buttons use 0.8em with 0.01em letter-spacing.
- The mobile capture measured the H1 at 44.85px in a 390 by 844 viewport with no horizontal overflow and a total page height of 19752px; treat roughly 45px as the small-screen H1 size and scale up toward the 7em display step on desktop.
- Corner radii: pills and primary buttons are fully rounded at a 100em radius, circles use a 50 percent radius, cards use 14px, 8px, and 6px radii, and small chips use 3px.
- Layout container: full width up to a 100em maximum, centred, with 5em vertical and 6em horizontal padding on desktop. Hero and footer span the full viewport width; the hero is exactly one viewport tall with overflow hidden.
- The scrollbar is hidden entirely: zero width, transparent track and thumb, no buttons. Smooth scrolling replaces the native feel (see section 8A).

## §2 Global chrome, menu, and waitlist modal

- Fixed header pinned to the top of the viewport, stacking order 99, no backdrop blur in either state. Left: the Lumenwell wordmark. Centre or right: links labelled "What's included", "Health conditions", "For you", "For professionals", and "FAQ", each with a small dot marker, then a pill "Join Waitlist" action and a menu toggle labelled with open and close text.
- Header colour state, measured in inline CSS and confirmed by the rendered capture: the default state is a pale #f1f1f1 background with #010101 text, dots, and toggle. When a dark-section trigger element intersects the viewport, a light state applies — transparent background, #f1f1f1 text, dots, and toggle. The switch is driven by an intersection observer with a zero root margin and a 0.1 threshold watching the trigger element (JavaScript literal). Background colour and text colour each transition over 400ms; easing was not stated in the measured rule, so use the default ease and label it as such in code comments. The capture rendered both transitions at 400ms with ease.
- Header links transition all properties over 400ms (CSS measured; rendered as colour transitions at 400ms ease, five events). Hover behaviour beyond the colour change was not observed; keep hover to a colour or opacity shift inside the same 400ms.
- Full-screen menu overlay, present in the served markup: a close control, a "Menu" label, and two link groups. The first group, under "Discover", lists "How it Works", "What's Included", "About Platform", "Quick Answers", and "Secure Your Spot". Then a "Join Waitlist" action, a "Contact" block with the hello address on lumenwell.example written mid-sentence, and a "Social Media" block listing two social networks by generic label only, for example "Photo network" and "Professional network", pointing at lumenwell.example paths mid-sentence. The overlay open and close animation was not captured as rendered events; build it as a fade plus slight rise over 400ms ease, matching the header timing, and mark it as a fallback in code comments.
- Waitlist modal, present in the served markup: heading "Join Lumenwell", line "It's time to take control of your health.", fields "First Name" and "Email Address", both required and marked with an asterisk, a consent line "By signing up, you're agreeing to our terms.", and a submit pill. Success state copy: "You're in, and one step closer to predictive, personalised care." followed by "We'll only reach out when it matters." and "No noise, just insights that move you forward." Error state copy: "Oops! Something went wrong while submitting the form." Inputs and the submit button transition all properties over 400ms (CSS measured); the close control transitions all properties over 500ms (CSS measured). The modal entrance itself was not captured; use the same 400ms ease fade fallback.
- One element on the page carries a measured pre-animation state at tablet and desktop widths: scale 0.7 with opacity 0, set in inline CSS for viewports of 768px and wider. Its reveal is driven by the page builder's interaction engine and was not captured as rendered events; implement it as a scroll-triggered scale from 0.7 to 1 with opacity 0 to 1, and label duration and easing as not observed rather than inventing them.

## §3 Hero

- Full-viewport hero, one hundred percent of viewport width and height, overflow hidden. Behind the copy sits a muted, looping, autoplaying background video with inline playback, cover fit, full width and height, and a minimum width of 66.2em so it never letterboxes; here it is a labelled placeholder panel captioned "Hero background video placeholder" with a slow brown fog gradient. A script forces inline playback and muted state on every video and calls play (JavaScript literal).
- Over or beside the video sits the fog-shader layer: a full-viewport wrapper, position relative, overflow hidden, with the shader canvas absolutely filling it and pointer events enabled. Shader parameters, measured in JavaScript: mouse controls on, touch controls on, gyro controls off, blur factor 1.0, speed 1.5, zoom 1.1, and the four fog colours from section 1. A free alternative is a WebGL fog shader from any open library, or a slowly drifting layered CSS gradient if WebGL is unavailable; the fallback must keep the same four colours and a comparably slow drift.
- H1, split across two lines: "See Beyond." then "Unlock Your Health". The heading uses the split-text letter reveal described in section 8A.
- Three supporting points under or beside the headline, each a title plus one line: "Real-Time Analysis" with "Fast, actionable insights without long wait times."; "Personalized Health Insights" with "Tailored recommendations based on your unique biomarkers."; "Holistic Health Monitoring" with "Combining physical, nutritional, and mental data for a complete picture."
- Primary action: a pill "Join the Waitlist" button in the measured button style — near-black #010101 background, #f1f1f1 text, 100em radius, padding 4px on three sides and 20px on the left, 28px gaps, 0.8em text, with a circular arrow chip at the right end. The arrow icon wrapper transitions transform over 300ms with cubic-bezier(0.165, 0.84, 0.44, 1) (CSS measured); the exact hover transform was not observed, so rotate or nudge the arrow a few pixels inside that timing as a labelled fallback.
- A small rotating shape icon spins continuously: rotate360 keyframes from 0deg to 360deg, 5000ms, linear, infinite (CSS measured and rendered in the capture). Place it as a decorative asterisk-like mark near the hero copy.

## §4 Biomarker marquee and the answers section

- Section heading: "Your body holds the answers — we help you see them." Supporting line: "Ready to see what your body's been trying to tell you?" and "A Predictive, Personalised Health Platform — for People and Practitioners."
- A horizontally scrolling marquee of biomarker cards loops forever. The track is nowrap, will-change transform, and animates with marquee keyframes from translateX(0) to translateX(-50 percent) over 42000ms, linear, infinite (CSS measured and rendered in the capture). Duplicate the card set exactly once so the minus-fifty-percent loop is seamless.
- Seven biomarker cards, repeated twice for the loop. Each card shows a value, a unit, a name, a subtitle, and one explanatory sentence, with a small icon placeholder. The seven, with fictionalised values kept as plain numbers: eighty, unit nmol/L, "Vitamin D", subtitle "(25(OH)D)", line "Regulates your immune system, mood, and bones. Essential in early development."; zero point nine three, unit mmol/L, "Magnesium", subtitle "Serum magnesium", line "Helps regulate your nervous system, supports better sleep, and reduces muscle tension."; seventy-four, unit ng/mL, "Ferritin", subtitle "Serum Ferritin", line "Reflects how much usable iron your body has stored — affecting energy, concentration, and thyroid function."; three hundred ten, unit U/L, "Creatine Kinase", subtitle "CK", line "Tracks how well your body is recovering from exercise, injury, or underlying inflammation."; six point two, unit percent, "Omega-3 Index", subtitle "EPA+DHA", line "Linked to brain health, mental wellbeing, and heart or hormone imbalances."; nine hundred forty-eight, unit µmol/L, "Glutathione", subtitle "GSH", line "Your body's main antioxidant, protecting cells from damage and helping your liver clear out toxins."; five hundred fifty, unit pmol/L, "Vitamin B12", subtitle "Serum Cobalamin", line "Supports red blood cells, energy, memory, and nerve health." Write the numeric values as digits in the cards themselves; the words here only avoid ambiguity in this specification.
- Below the marquee, a four-point strip: "Anyone. Anywhere." with "500+ markers, 250+ patterns."; "No Appointments. No Waiting." with "Get actionable insights in minutes — no needles, no labs, no delays."; "Smarter Than Guesswork" with a line about processing two thousand plus medical references and millions of data points; "Tailored to You" with "Every scan adapts to your biofeedback, lifestyle and unique markers — not generic checklists."; and "Always-On Awareness" with "With each scan, patterns emerge. You see what's changing — and why it matters." That is five points in the captured copy; keep all five in a responsive grid.

## §5 Circle timeline: what if health was

- Section heading: "What If Health Was ..." followed by a large circular timeline. The circle is a bordered ring: one-pixel solid translucent white border, 50 percent radius, full width and height of its square wrapper, absolutely positioned, flex-centred, starting at opacity 0 in inline CSS and fading in as the section arrives.
- Five numbered items sit on the ring: "1 Instant" with "What once took months, now happens in moments."; "2 Predictive" with "So you never had to wait for symptoms."; "3 Accessible" with "No longer limited by geographical location and availability."; "4 Intelligent" with "Where data tells your story — and changes your outcome."; "5 Designed for you" with "Because you're not a checkbox or a protocol."
- Mechanics, measured in JavaScript: each item is rotated around the ring by 360 divided by the item count, so 72 degrees apart for five items. Activating an item rotates the whole ring by the shortest path, clockwise or counter-clockwise, to bring that item to the active position, and marks it current. Items themselves ignore pointer events; their inner links accept them. A section observer with a 0.5 threshold tracks whether the timeline section is in view.
- Motion, reconciled across sources: the ring transitions transform over 600ms with cubic-bezier(0.445, 0.05, 0.55, 0.95) and opacity over 400ms (CSS measured; the capture rendered five transform transitions at 600ms with that exact curve, plus one opacity transition at 400ms). The active item's description fades to opacity 1 over 450ms ease-in-out with a 500ms delay (CSS measured as a 450ms opacity transition plus a 500ms transition-delay on the current item; the capture rendered five such events at 450ms ease-in-out delay 500ms, which wins over any reading of the delay as a duration). The date label transitions opacity over 300ms, and the dot transitions transform over 200ms (CSS measured). Hovering an item link scales its dot to 0.7 and fades its date to opacity 0.7 (inline CSS measured); the active dot turns amber #ffb937.
- What advances the active item during ordinary scrolling was not fully observed: the capture recorded five activations while scrolling, consistent with scroll-driven stepping, but the exact trigger mapping was not in the served code that could be read. Implement scroll-stepping through the five items as the section passes, plus click-to-activate on each item link, and label the scroll mapping as a fallback.
- Closing line for the section: "Everyone. Everywhere." with "Health shouldn't be limited by time, location, or income. Health should be in your hands." and a "Join Waitlist" pill.

## §6 Platform sections

- "Your Health Hub Reimagined": copy explaining that Lumenwell brings lab results, symptoms, and personalised insights into a single dashboard, with a large dashboard preview placeholder panel. Exact dashboard layout was not observed; use a wide rounded panel at 14px radius with a labelled placeholder caption.
- Heading "Designed for You. Built to Evolve with You", line "Your data, your input, your pace — all in one place." and "Finally, care that fits how life actually works." Six feature blocks follow: "What's Healthy — Not Just What's Common" on optimal rather than average ranges; "Instant Feedback. Anywhere. Anytime." on uploading labs or connecting data sources in seconds; "Your Health. Fully Mapped." on combining biomarker data with day-to-day feelings; "Real-Time Trends & Early Signals" on catching dysfunction early; "One System. One Place. Any Scale." on managing one journey or supporting fifty-plus clients; "Progress That Grows With You" on adapting as biology and lifestyle change. Each block keeps its captured two-sentence explanation in spirit, rewritten without any real brand or person name.
- Conditions section heading: "From ADHD to Autoimmunity — We help you make sense of what's happening and what to do next." with a "Full List (Upcoming)" note. Six category columns, each a heading plus a long plain list of condition names: "Gut, Digestion & Microbiome", "Hormones, Fertility & Reproduction", "Brain, Mood & Mental Health", "Immune, Infections & Autoimmunity", "Metabolism, Detox & Chronic Disease", and "Dermatological Health". List roughly fifteen to thirty generic condition names per column in the same spirit; do not reproduce any claim that the platform diagnoses or treats them.
- "Choose what You need, when You need it" with four short labels — "Practice Tools", "Guided Tracking", "Insight Builder", "Self-Care" — and the line "No matter who you're caring for — you're in the right place", plus a "Join Waitlist" pill. Whether these four labels are tabs was not observed; render them as a static labelled row, or as simple tabs with the 400ms ease fallback if interaction is needed, and say which you chose in code comments.

## §7 Personal and professional columns, progression, FAQ, footer

- Two large columns. "Personal", subtitled "For individuals seeking clarity and balance", with eleven feature rows: Accessible Expert Care; Instant Reporting; Early Risk Detection; Precise Insights; Proactive Guidance; Personalised Actionable Plans; Dynamic Feedback; Real-Time Adjustments; Quantifiable & Trackable; Predictive Health Forecasts; Secure Health Data. Each row carries its captured one-line explanation, for example "Upload labs and get results within minutes." under Instant Reporting.
- "Professional", subtitled "For practitioners delivering truly personalised care", with twelve feature rows: Comprehensive Screening; Intelligent Reporting; Health Alerts; Data-Driven Insights; Predictive Analytics; Overall Health Index; Client Progress Tracking; Scheduled Check-Ins; Sharable Resource Library; and the remaining rows in the same pattern, each with a one-line explanation mentioning markers, patterns, alerts, dashboards, or reports in generic terms. Keep the two columns visually parallel: same row height rhythm, hairline separators in #dddddd, titles at the 1.5em step.
- Progression section heading: "The most powerful health platform ever built, designed to evolve with you". Three stages: "Within Minutes" with "Get started. See deeper." and steps "Upload labs instantly", "Get a full health index", "Start your personal plan"; "Within Days" with "Clarity kicks in." and steps "Notice clarity on key issues", "Add daily inputs for deeper insights", "Start understanding trends"; "Within Months" with "Your health, in motion." and steps "Platform adapts to your data", "Receive evolving recommendations", "See long-term, sustained progress".
- FAQ section heading: "Quick Answers". A long accordion of questions; include at least these, with answers rewritten generically and without real figures presented as fact: "How do I join Lumenwell?"; "Who is Lumenwell for?"; "What is Functional Medicine?"; "Where is Lumenwell available?"; "When's the best time to start using Lumenwell?"; "Do I need to be a doctor to use Lumenwell?"; "What makes Lumenwell different from other health platforms?"; "What features are included in Lumenwell?"; "Can Lumenwell diagnose conditions?" answered plainly that it does not diagnose; "How does Lumenwell protect my information?"; "Can I pause or cancel my subscription anytime?" The question rows span ninety percent width in the measured CSS. Accordion open and close motion was not captured; use a height and opacity transition over 400ms ease as the labelled fallback, one item open at a time.
- Closing banner heading: "Backed by Data. Built for Complexity. Designed for You." with "Join the waitlist for early access, founding member benefits, and exclusive launch offers." and a "Join Waitlist" pill.
- Footer on #010101, full viewport width: the Lumenwell wordmark, "Be the first to know", "We'll send you only what matters — no noise, no spam.", an email capture field with success copy "You're in — as a founding member, you'll get early access, priority onboarding, and exclusive launch pricing." and error copy "Oops! Something went wrong ...Please, try again." Link columns: "Information" with "What's included", "Health conditions", "For you", "For professionals", "FAQ"; "Social Media" with two generic network labels; "Contact" with the hello address on lumenwell.example written mid-sentence. Legal row: "Privacy Policy", "Cookie Policy", and a copyright line with the year range computed from a start year to the current year (JavaScript literal: if the current year is later than the start year, show start–current, otherwise the current year alone). Footer links transition all properties over 400ms (CSS measured).

## §8A Motion Table

Trust order used for reconciliation: rendered capture first, then CSS measured, then JavaScript literal, then visual impression. No live visual observation was available. Durations below are the reconciled values; where sources disagreed, the winning source is named.

| # | Element / trigger | Property, from → to | Duration | Delay / stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Circle timeline ring, item activation on scroll or click | transform rotate by multiples of 72deg, shortest path | 600ms | 0ms | cubic-bezier(0.445, 0.05, 0.55, 0.95) | rendered capture, five events; agrees with CSS |
| 2 | Circle timeline ring, section arrival | opacity 0 → 1 | 400ms | 0ms | not stated, use default ease | rendered capture plus CSS |
| 3 | Active timeline item description | opacity 0 → 1 | 450ms | 500ms delay | ease-in-out | rendered capture, five events; CSS delay rule agrees |
| 4 | Timeline date label | opacity, hover to 0.7 | 300ms | 0ms | not stated, use default ease | CSS measured |
| 5 | Timeline dot | transform scale 1 → 0.7 on link hover; active dot colour #ffb937 | 200ms | 0ms | not stated, use default ease | CSS measured plus inline CSS |
| 6 | Biomarker marquee track, continuous | transform translateX(0) → translateX(-50 percent), loop | 42000ms | 0ms | linear | rendered capture plus CSS keyframes |
| 7 | Decorative shape icon, continuous | transform rotate 0deg → 360deg, loop | 5000ms | 0ms | linear | rendered capture plus CSS keyframes |
| 8 | Fixed header, dark-section trigger intersects at threshold 0.1 | background-color #f1f1f1 → transparent; color #010101 → #f1f1f1 | 400ms | 0ms | ease | rendered capture; trigger from JavaScript literal |
| 9 | Header links | color and related properties | 400ms | 0ms | ease | rendered capture, five events; CSS agrees |
| 10 | Split-text headings, scroll into view at top ninety percent | each character yPercent 100 → 0 inside an overflow-hidden word mask | 350ms per character | stagger amount 600ms across the heading | power1.out | JavaScript literal |
| 11 | Split-text reset, scroll back past the section | timeline progress returns to 0 and pauses | not a timed transition | 0ms | not applicable | JavaScript literal |
| 12 | Smooth scrolling, whole page | eased scroll position, vertical, mouse multiplier 1, touch multiplier 2, smooth touch off | 1200ms | 0ms | custom curve: minimum of 1 and 1.001 minus 2 to the power of minus 10t | JavaScript literal |
| 13 | Fog shader hero wash, continuous, mouse and touch reactive | WebGL fog, blur factor 1.0, speed 1.5, zoom 1.1 | continuous, no fixed duration | 0ms | not applicable | JavaScript literal |
| 14 | Hero background video | muted autoplay loop, inline playback forced by script | continuous loop | 0ms | not applicable | served HTML plus JavaScript literal |
| 15 | Buttons, inputs, submit, footer links | all properties | 400ms | 0ms | not stated, use default ease | CSS measured |
| 16 | Button arrow icon wrapper | transform, exact hover value not observed | 300ms | 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | CSS measured |
| 17 | Modal close control | all properties | 500ms | 0ms | not stated, use default ease | CSS measured |
| 18 | Slider dots and lightbox controls, if those components are built | background-color and color 100ms; all properties 300ms; spinner rotate loop 800ms linear | 100ms / 300ms / 800ms | 0ms | linear for the spinner, otherwise not stated | CSS measured; components not confirmed on this page |
| 19 | Pre-scaled element at 768px and wider | scale 0.7 and opacity 0 before reveal | not observed | not observed | not observed | inline CSS measured; reveal not captured |
| 20 | Menu overlay, waitlist modal entrance, FAQ accordion | fade and rise fallback | 400ms fallback | 0ms | ease fallback | not observed; stated fallback only |

Notes on reconciliation: the active-description rule is a 500ms transition-delay, not a 500ms duration; the rendered events prove 450ms duration with 500ms delay, and that reading wins. Two extra rendered opacity events on the same description measured roughly 1ms and 82ms; these are treated as interrupted-transition artefacts of rapid scroll stepping, not as separate designed timings. No reduced-motion rules were found in the served CSS, so the fallback in the Responsive section is a requirement of this specification, not a captured behaviour. Library mapping: smooth scrolling, split-text, and scroll-triggered timelines were verified from the served script tags and inline code; free alternatives are any open smooth-scroll helper, a hand-rolled character splitter, and an intersection-observer reveal, provided the measured values above are kept.

## Responsive

- Breakpoints measured in the served CSS: 991px, 767px, and 479px maximum-width steps, plus the 768px and 992px minimum-width steps for the pre-scaled element. Build mobile-first below 479px, adjust at 767px, and use the full container padding of 5em by 6em only on wide screens; reduce horizontal padding to roughly 1.5em on small screens as a stated fallback, since the exact small-screen container padding was not isolated.
- Mobile capture facts: 390 by 844 viewport, H1 at 44.85px, no horizontal overflow, page height 19752px. The hero video minimum width of 66.2em must be clipped by the hero overflow hidden so it never causes horizontal scrolling.
- Header links collapse behind the menu toggle on small screens; the exact collapse breakpoint was not isolated, so use 991px as the stated fallback. The full-screen menu and waitlist modal must remain fully usable at 390px width, with fields stacked and tap targets at least 44px tall.
- The circle timeline stays square and centred at every width; on small screens the five descriptions may move below the ring rather than beside it, provided the 600ms rotation, 450ms description fade, and 500ms delay are unchanged. The biomarker marquee keeps its 42000ms loop at every width. Feature columns and condition columns stack to one column below 767px.
- Reduced motion: no reduced-motion block was measured in the source, so add one as a specification requirement. Under prefers-reduced-motion, stop the marquee, the rotating icon, the fog drift, and smooth scrolling; show split-text headings fully revealed with no character travel; make circle activation instant with descriptions visible; and keep header colour changes instant. Content must never depend on animation to become visible.

## What does not exist

- No pricing table, no plan comparison, and no checkout: the only conversion path is the waitlist modal and the footer email capture.
- No login, account area, or dashboard product surface on this page; dashboard imagery is a placeholder panel only.
- No blog index, article cards, or news section on the homepage.
- No testimonials with named people, no star ratings, and no logos strip were present in the captured copy; do not invent them.
- No chat widget, cookie banner copy, or language switcher was captured; do not add them.
- No photographs of people anywhere, and no real condition imagery; icons and panels are placeholders.
- The slider and lightbox styles exist in the shared stylesheet, but no slider or lightbox component was confirmed in the homepage markup; do not build them unless a section above asks for them.

## Build

Build one static page with semantic sections in the order given: fixed header, menu overlay, waitlist modal, hero, biomarker marquee and answers, circle timeline, platform sections, conditions, personal and professional columns, progression, FAQ, closing banner, and footer. Use the measured palette and type steps from section 1, placeholder panels for all media, and the motion table values exactly, each traceable to its labelled source. Keep the fictional brand Lumenwell everywhere, write amounts in words, and place every external-looking link on lumenwell.example mid-sentence. Prefer small hand-rolled scripts for the header observer, circle timeline, split-text reveal, and smooth scrolling; a WebGL fog layer is optional if the four-colour drifting gradient fallback is used. No build step, framework, or network dependency is required.

## Verify

- Search the finished build for any real brand, person, clinic, or place name from outside this specification; the only company name present is Lumenwell.
- Confirm no currency symbol or currency code appears, and every amount is written in words.
- Confirm every external-looking link sits on lumenwell.example and appears mid-sentence, never as the final token of a sentence.
- Confirm no photograph or generated face of a person appears; every media area is a labelled placeholder.
- Check the circle timeline: five items at 72 degree spacing, 600ms rotation with cubic-bezier(0.445, 0.05, 0.55, 0.95), description fade 450ms ease-in-out after a 500ms delay, amber active dot.
- Check the marquee loops seamlessly at 42000ms linear and the shape icon rotates at 5000ms linear.
- Check the header inverts over dark sections with 400ms colour transitions, and split-text headings reveal characters over 350ms with a 600ms stagger amount when scrolled into view.
- Check at 390px width: H1 near 45px, no horizontal overflow, menu and modal fully usable, and reduced-motion mode shows all content without animation.
