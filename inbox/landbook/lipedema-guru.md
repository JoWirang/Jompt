---
title: Ostara Lymph Guidance
sourceUrl: https://lipedemaguru.com
siteType: Health & Wellness
author: agot
tags: health consultancy, video hero, booking cards, faq accordion, warm editorial
---

# Ostara Lymph Guidance

## Role

You are a senior front-end engineer and motion designer rebuilding the homepage of a fictional health and wellness consultancy as one self-contained page. Work from measured values only: every colour, size, duration, delay and easing below is an exact number taken from a capture pass over the served page, its stylesheets and its scripts, plus a rendered-animation recording made with the Chrome DevTools Protocol. Each motion row in section 8A carries a source label: CDP rendered (recorded from the running page), CSS measured (read from a served stylesheet), JS literal (read from a script), or not recorded. Where a value was not recorded, use the stated fallback and do not invent a flourish. No live browser observation was available for this capture, so hover states, menu opening and accordion behaviour that could not be operated are labelled not recorded rather than described from guesswork.

## Goal

Build the homepage of Ostara Lymph Guidance, a fictional consultancy that offers education-only guidance for women living with a chronic lymphatic fat-distribution condition. The page is warm, cream and deep plum-brown, with very large grotesque display type, full-bleed muted looping background video in five places, a transparent header over the hero, a statistics pair, a six-item "when we can help" list, two consultation booking cards repeated in a slider-like arrangement, a five-item advantages list, a six-question accordion, a closing video call to action, a three-article journal strip and a dark footer. Smooth scrolling, scroll-triggered column entrances, line-by-line headline reveals, an off-canvas menu and a search overlay complete the behaviour. All names, prices, articles and copy in your build are the fictional ones written below.

## Rules

- Fictional content only. Use the name Ostara Lymph Guidance, the invented consultant name, the invented articles and the invented copy exactly as written. Do not substitute real people, real companies or real places.
- No currency symbols and no currency codes anywhere. Every amount is written out in words, for example "one hundred fifty" with no unit after it.
- Media are labelled placeholder boxes, never photographs of people. Portrait and article areas are tinted placeholder panels with centred labels such as "Consultant portrait placeholder, 4:5". Background video areas are muted looping video placeholders: a tinted panel with a slow drifting gradient and a centred label such as "Background video placeholder, 1800 by 700".
- Contact details are fictional. The only email address is hello@ostaralymph.example and it must appear mid-sentence, never at the end of a sentence. No telephone numbers and no postal addresses.
- Health copy stays educational. Every booking and closing area carries the line "Educational only — not medical advice." and the footer carries the longer disclaimer written in the footer section. Never promise diagnosis, treatment or cure.
- Specific numbers only: pixel sizes, hex colours, millisecond durations and named easings from this specification. Do not use vague motion words in code comments or class names.
- Self-contained build: one page, no external design files. The smooth-scroll library named in section 8A may be loaded from a public CDN; everything else is hand-written.
- Respect prefers-reduced-motion: reduce by applying the fallback column of the motion table. The measured stylesheet contains no reduced-motion block of its own, so the fallbacks below are the required behaviour, not an optional extra.
- Keyboard access: every interactive element is reachable by tab, the menu and search overlays trap focus while open and close with Escape, accordion headers are real buttons with aria-expanded, and focus rings use a 2px solid #372426 outline offset by 2px.

# Replica Specification

## §1 Palette and type

Measured palette, in order of frequency in the served stylesheets:

- Ink plum-brown: #372426, the dominant text, heading, button and footer colour, used well over one hundred times.
- Cream ground: #fbf2e9, the page background and the light text colour on dark areas.
- Sand: #efe1d4 for raised panels and card grounds; deeper sand #d8c3b0 for borders, dividers and secondary fills.
- White: #ffffff for card surfaces and text on video. Black: #000000 for overlay scrims at reduced opacity.
- Greys from the underlying component library, used only for form chrome and disabled states: #8d8d8d, #e0e0e0, #333333, #dddddd, #949494, #e6e6e6, #888888, #cccccc, #757575, #444444, #555555, #999999, #111111, #f7f7f7.
- Do not introduce blue, red or green accents; the measured page palette is plum-brown, cream, sand, white and black only. Library colours that never render on the homepage are excluded.

Type, measured from font-face declarations and repeated font-family values:

- Display grotesque, medium weight, for headlines: a grotesque sans in the style of a neo-grotesque medium, fallback system-ui, sans-serif. Headline sizes are viewport-relative: 6vw for the hero lines, 5vw for section headlines, 3vw for sub-headlines and inline-image text lines, 2vw for card titles, 1.5vw for body copy and list items.
- Text grotesque, regular weight, for paragraphs at 1.5vw with line-height 1.4; small text 14px, meta text 12px to 14px, button text 14px to 20px.
- Compact grotesque for eyebrow labels and footer column headings, uppercase, letter-spacing 0.08em, 12px to 14px.
- A geometric sans at weight 500 appears in a few interface labels; use it only for the search overlay placeholder and the menu close label.
- Headlines use line-height 1.0 and letter-spacing -0.01em. Body copy uses line-height 1.4. Nothing is italic except article category labels, which stay upright in this build.

Spacing and shape, measured from the custom stylesheet:

- Page side padding 4vw on desktop, 6vw under 690px. Section vertical padding 8vw top and bottom on desktop, 14vw on phones.
- Cards have border-radius 24px, buttons are full pills at border-radius 999px, article image placeholders have border-radius 16px, accordion rows are separated by 1px solid #d8c3b0 hairlines with no radius.
- The layout grid breaks at 1300px, 1000px, 999px, 691px and 690px. Desktop rules apply at min-width 1000px, tablet rules between 691px and 999px, phone rules at max-width 690px.

## §2 Header and overlays

The header is transparent and fixed over the hero, 72px tall on desktop, with the wordmark "Ostara Lymph Guidance" at the left in the display grotesque at 20px, and a right-aligned navigation row: Home, About, Consultations with a small "(2)" count badge, Blog, and a pill button "Book and Contact" filled #372426 with cream text. The Consultations item opens a dropdown with two entries, "General Consultation" and "Pre and Post Surgery Consultation". A search icon and a hamburger icon sit after the pill button. On scroll past 80px the header gains a cream background #fbf2e9 and a soft shadow; the measured transition for that state change is background-color 300ms ease, box-shadow 300ms ease, margin 250ms ease (CSS measured).

The hamburger opens a full-screen off-canvas menu in cream #fbf2e9 with five large links at 5vw — Home, About, General Consultation, Pre and Post Surgery Consultation, Blog, Book and Contact — a "Close Menu" label at the top right, and a row of four social text links at the bottom: Facebook, Instagram, YouTube, LinkedIn. The search icon opens a full-screen cream overlay with the prompt "Hit enter to search or ESC to close", a large underlined input with placeholder "Search", and a "Close Search" label. The exact opening animation of both overlays was not recorded; use opacity 0 to 1 and translateY(12px) to translateY(0) over 450ms cubic-bezier(0.25, 1, 0.33, 1) as the fallback, labelled not recorded in section 8A. A skip link "Skip to main content" is the first focusable element and appears only on focus.

Hamburger line hover is measured: the three lines transform over 650ms cubic-bezier(0.3, 1, 0.3, 1) with per-line delays of 0ms, 40ms and 80ms, while background-color and opacity change over 200ms ease (CSS measured, var() resolved: the header hover timing variable resolves to 650ms and the easing variable to cubic-bezier(0.3, 1, 0.3, 1)).

## §3 Hero

The hero fills the first viewport. Behind everything sits a muted, looping, autoplaying background video placeholder, 1800 by 700 intrinsic ratio, object-fit cover, with a cream-to-transparent gradient scrim so the plum-brown type stays readable; the video layer itself fades in with opacity 250ms ease and its colour overlay with opacity 400ms ease (both CDP rendered). Over it, left-aligned at 4vw padding, the headline stacks in four display lines at 6vw: "Health and Wellness", "Consultancy", "specialising in lymphatic", "condition management". The last two lines also exist as one combined line, "specialising in lymphatic condition management", used at narrower widths; render only one version per breakpoint and hide the other from assistive technology. Under the headline, a pill button "Book a consultation" in #372426 with cream text and a small arrow glyph, duplicated once for the mobile layout and hidden per breakpoint. The hero text block enters with the column entrance described in section 8A: opacity 0 to 1 and translateY(40px) to 0 over 1000ms cubic-bezier(0.25, 0.46, 0.45, 0.94) (CDP rendered).

## §4 Introduction and statistics

A cream section with two large paragraphs at 3vw, each repeated once in the markup for a desktop and a mobile variant; show one per breakpoint. First paragraph: "Ostara Lymph Guidance supports women navigating swelling, pain and mobility challenges, alongside emotional struggles like frustration or self-image concerns." Second paragraph: "Our science-informed education helps you understand your body's unique signals, manage symptoms through holistic strategies like nutrition and movement, and build resilience to navigate your journey with strength." A text link "more about Ostara" with an underline effect follows; the underline link text transitions opacity over 200ms ease (CDP rendered, twelve instances recorded across the 3vw and 6vw variants). Inline image chips sit inside the headline-scale text lines, rounded 999px, height equal to the cap height; they are labelled placeholder chips, never photographs.

Below, a statistics pair on sand #efe1d4: "90%" with the label "Patients reported symptoms relief", and "324" with the label "Happy and thriving patients". Figures are display grotesque at 5vw, labels 1.5vw. Whether the figures count up was not recorded; render them static as the fallback and label the row not recorded.

## §5 When we can help

A section over a second muted looping background video placeholder with a dark plum-brown scrim. Headline "When we can help" at 5vw in cream. Six items in two columns of three on desktop, one column on phones, each a cream card at border-radius 24px with a numbered eyebrow and a 2vw title: "Receiving a formal diagnosis", "Physical symptoms and discomfort", "Lack of awareness and misdiagnosis", "Desire for non-surgical management", "Emotional and psychological challenges", "Need for proper compression garments". Cards enter with the 1000ms column entrance from section 8A when scrolled into view. A pill button "Book a Consultation" in cream with plum-brown text closes the section.

## §6 Consultation booking cards

Headline "Book a Consultation" at 5vw over a third background video placeholder. Two white cards side by side on desktop, stacked on phones, each with border-radius 24px and 40px padding. Card one: title "General Consultation" at 2vw, price line "one hundred fifty" at 3vw with no currency unit, then a list: "One hour consultation", "Video call or phone call", "Optional: food sensitivity test with report", "Optional: hormone panel test with report". Card two: title "Pre and Post Surgery Consultation", price line "one hundred fifty", the same four list items. A second pair of the same two cards follows in the markup as a slider arrangement, with prices "one hundred fifty" and "two hundred fifty" and list items ending "with report and follow up"; render the second pair as a horizontally scrollable row with snap points, or as a second stacked pair under 999px. Each card ends with a pill button "book now" in lowercase. The slider track transition is measured at transform 300ms cubic-bezier(0.2, 0.6, 0.3, 1) (CDP rendered, three instances, including one 0ms instance on load). Card hover lift was not recorded; use translateY(-4px) over 450ms cubic-bezier(0.15, 0.75, 0.5, 1) as the fallback.

## §7 Advantages

Headline "Our Advantages" at 5vw on cream. Five rows, each with a 3vw title and a 1.5vw sentence, separated by 1px solid #d8c3b0 hairlines: "Educational empowerment" — "No prescriptions or diagnoses, only clarity and knowledge."; "Personalised approach" — "Every consultation is built around your unique situation."; "Holistic perspective" — "Nutrition, movement, lifestyle and mindset, all integrated."; "Specialised focus" — "Over seventeen years working exclusively with this condition."; "Step-by-step guidance" — "Every consultation is built around your unique situation." Rows reveal line by line: the measured markup carries a line-reveal attribute on forty-one elements across the page, and the rendered recording shows thirty-five inner-line transforms at 1200ms cubic-bezier(0.25, 1, 0.5, 1) (CDP rendered). Apply that timing to each row title line, staggered by 90ms per row (JS literal: the script computes a stagger of 500 divided by the number of child spans, and a fixed 90ms stagger appears for post grids; use 90ms here and label it JS literal). A pill button "Book a consultation" closes the section.

## §8 Popular questions accordion

Headline "Popular Questions" at 5vw. Six accordion rows, each a button header at 2vw with a circular plus/minus icon at the right, and a panel of 1.5vw text. The questions and answers, fictionalised: "How does Ostara Lymph Guidance help me understand my condition?" — "We offer research-based insights to clarify your body's signals, like hormonal triggers, helping you navigate symptoms with knowledge and resilience."; "Are consultations in person or virtual?" — "All consultations are virtual by video call, ensuring accessibility and convenience with emailed details."; "What options are available for general consultations?" — "Choose a one-hour session with a personalised report, or one with a hair-sample sensitivity test including an additional report and a thirty-minute follow-up."; "How do I know if the pre- and post-surgery consultation is right for me?" — "If you are preparing for or recovering from surgery, this consultation provides education to manage symptoms, tailored to your surgical phase."; "What is the Ostara report?" — "A report based on the pre-consultation quiz and consultation offers tailored insights on managing symptoms, created only with your consent."; "Can general consultations diagnose my condition?" — "No. Consultations provide education, not diagnoses. Consult a healthcare provider for medical diagnosis." Two further rows cover consent and daily-life support with the same pattern; eight rows total is acceptable if the copy stays educational.

Accordion motion is partly rendered: the open row's border colours transition over 150ms ease, the circular icon transforms over 450ms cubic-bezier(0.3, 0.4, 0.2, 1), and the panel max-height transitions over 500ms ease (all CDP rendered). Only one row is open at a time; the first row starts open, matching the recorded open state.

## §8A Motion Table

Capture outcome, stated plainly: the rendered-animation recording succeeded and captured 95 animation events on the homepage (load plus stepped scroll plus a 390 by 844 mobile pass, no horizontal overflow, mobile headline size 48px). Trust order applied below: CDP rendered first, then CSS measured, then JS literal. The video check in the served markup found five video elements, all muted looping background videos; there is no canvas and no iframe. No source maps were present for the site's own scripts. Libraries verified from the served scripts: a smooth-scroll library, a waypoint scroll-trigger helper, an animation helper with stagger support, a slider library, a lightbox library and a vector-animation player. Free alternatives: the smooth-scroll library can be replaced by native CSS scroll-behaviour plus a small lerp loop; the waypoint helper by IntersectionObserver; the slider by CSS scroll-snap; the animation helper by the Web Animations API.

| # | Element and trigger | From to | Duration | Delay or stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Column entrance on scroll into view, many sections | opacity 0 to 1, translateY(40px) to 0 | 1000ms | 0ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | CDP rendered |
| 2 | Headline inner lines, line reveal on scroll | translateY(100%) to 0 inside overflow hidden | 1200ms | 0ms, 35 instances | cubic-bezier(0.25, 1, 0.5, 1) | CDP rendered |
| 3 | Underline text links, 3vw and 6vw variants | opacity change on hover and reveal | 200ms | 0ms | ease | CDP rendered |
| 4 | Background video layer fade-in | opacity 0 to 1 | 250ms | 0ms | ease | CDP rendered |
| 5 | Video colour overlay fade-in | opacity 0 to 1 | 400ms | 0ms | ease | CDP rendered |
| 6 | Article card background media, lazy load complete | opacity 0 to 1 | 600ms | 120ms | ease | CDP rendered |
| 7 | Booking slider track movement | transform translateX between slides | 300ms | 0ms | cubic-bezier(0.2, 0.6, 0.3, 1) | CDP rendered |
| 8 | Accordion open row border colours | border colour to accent | 150ms | 0ms | ease | CDP rendered |
| 9 | Accordion circular icon | transform rotate and scale | 450ms | 0ms | cubic-bezier(0.3, 0.4, 0.2, 1) | CDP rendered |
| 10 | Accordion panel | max-height 0 to open height | 500ms | 0ms | ease | CDP rendered |
| 11 | Loading spinner, page load | rotate, dash and colour keyframes, infinite | 1400ms rotate and dash, 1800ms colour | 0ms | linear | CDP rendered |
| 12 | Header scrolled state | background-color, box-shadow, margin | 300ms, 300ms, 250ms | 0ms | ease | CSS measured |
| 13 | Hamburger lines on hover | transform per line | 650ms | 0ms, 40ms, 80ms per line | cubic-bezier(0.3, 1, 0.3, 1) | CSS measured |
| 14 | Column border draw, bordered columns | transform scaleX and scaleY 0 to 1 | 1000ms | 0ms | cubic-bezier(0.19, 1, 0.22, 1) | CSS measured |
| 15 | Slider arrow buttons | all properties on hover | 250ms | 0ms | cubic-bezier(0.12, 0.75, 0.4, 1) | CSS measured |
| 16 | Slider arrow glyphs, overlaid controls | transform | 450ms | 0ms | cubic-bezier(0.15, 0.75, 0.5, 1) | CSS measured |
| 17 | Footer links | all properties on hover | 200ms | 0ms | ease | CSS measured |
| 18 | Post grid stagger step | per-item entrance offset | not recorded | 90ms | not recorded | JS literal |
| 19 | Headline word stagger | per-word entrance offset | not recorded | 500ms divided by word count | not recorded | JS literal |
| 20 | Menu and search overlay opening | opacity 0 to 1, translateY(12px) to 0 | 450ms fallback | 0ms | cubic-bezier(0.25, 1, 0.33, 1) fallback | not recorded |
| 21 | Statistic count-up | figure value | static fallback | 0ms | none | not recorded |
| 22 | Booking card hover lift | translateY(0) to translateY(-4px) | 450ms fallback | 0ms | cubic-bezier(0.15, 0.75, 0.5, 1) fallback | not recorded |

Reduced-motion fallback for every row: durations become 0ms, transforms are removed, opacity end states apply immediately, background videos pause on their first frame, the spinner is hidden, and smooth scrolling is disabled. Scroll behaviour: entrances trigger once when the element crosses 85 percent of the viewport height and never reverse; the slider responds to drag and to arrow buttons; nothing is pinned and there is no parallax beyond the background video layers, whose scroll offset was not recorded and must stay at zero in this build.

## §9 Closing call to action

A full-width section over the fifth background video placeholder with a plum-brown scrim. Headline "Start your fearless transformation" at 5vw in cream, the line "Educational only — not medical advice." at 1.5vw, and a cream pill button "Book a Consultation". A duplicated lowercase pill "book a consultation" exists in the markup for the mobile variant; show one per breakpoint.

## §10 Journal strip

Headline "Latest articles" at 5vw with an "all" text link at the right, duplicated once in the markup. Category filter labels: All, Hormonal Harmony, Movement Mastery, Nourish Your Body, Smart Supplementation. Three article cards, each with a 4:3 placeholder panel, a category label, a 2vw title and a reading time: "How food sensitivities and inflammation affect swelling" — Smart Supplementation — three minutes; "Wear your relief: the role of compression garments" — Movement Mastery — four minutes; "The surprising link between food hypersensitivities and symptoms" — Nourish Your Body — four minutes. Card background media fades in at opacity 600ms ease with 120ms delay once loaded (CDP rendered). Filter behaviour was not recorded; clicking a category may filter the three cards client-side with the 300ms slider easing as fallback, labelled not recorded.

## §11 Footer

Dark plum-brown #372426 ground, cream text. Four columns: Expertise — General Consultation, Pre and Post Surgery Consultation; Company — About, Blog, Book and Contact; Social — LinkedIn, Instagram, Facebook, YouTube; Legal — Privacy Policy and Legal. A contact column carries the sentence "Write to hello@ostaralymph.example for booking questions and we reply within two working days." with the address mid-sentence. A pill button "book a consultation" appears twice in the markup; render once. Below, the disclaimer at 14px: "Ostara Lymph Guidance consultations are educational only. They are not a substitute for medical advice, diagnosis or treatment. For health-related decisions, please consult your healthcare provider." Then the line "Copyright 2025 Ostara Lymph Guidance. All rights reserved." and a small credit line "Made by Northhaven Studio". Footer links transition all properties over 200ms ease on hover (CSS measured).

## Responsive

Breakpoints measured in the stylesheet: 1425px, 1300px, 1000px, 999px, 782px, 691px, 690px and 600px. At max-width 999px the navigation row collapses to the hamburger, booking cards stack, the six help items go to one column, and headline sizes step from 6vw to 9vw. At max-width 690px side padding becomes 6vw, section padding becomes 14vw, body copy becomes 16px fixed instead of 1.5vw, and the duplicated mobile variants of the hero button, introduction paragraphs and closing button replace the desktop ones. The rendered mobile pass at 390 by 844 showed a headline size of 48px and no horizontal overflow; match that. Entrance animations marked mobile-disabled in the markup must not run under 999px: elements appear in their end state immediately. The off-canvas menu is full-screen at every width. Touch targets are at least 44px tall.

## What does not exist

No canvas element, no iframe, no audio, no testimonial carousel, no pricing toggle, no currency selector, no live chat, no cookie banner in the served markup, no dark-mode toggle, no language switcher, no account or login area, no checkout, and no map. The search overlay, dropdown and off-canvas menu exist in markup but their opening motion was not recorded. No photograph of a person is reproduced anywhere; every portrait, article and inline-image area is a labelled placeholder. The five background videos are placeholders with labels, not real footage.

## Build

Build one self-contained page with semantic landmarks: header, nav, main, section elements with aria-labelledby, and footer. Use CSS custom properties for the palette: --ink #372426, --cream #fbf2e9, --sand #efe1d4, --sand-deep #d8c3b0, --white #ffffff. Implement entrances with IntersectionObserver adding a class that runs the 1000ms column transition and the 1200ms line reveal; implement the accordion with buttons and max-height transitions at the measured timings; implement the booking slider with scroll-snap and arrow buttons scrolling by one card width. Smooth scrolling may use the named library from a public CDN or a hand-written lerp; it must disable under reduced motion and on touch devices. Background video placeholders are divs with an animated gradient drift of 8000ms linear infinite alternate, paused under reduced motion, each with a centred label. Keep the duplicated desktop and mobile copy variants but hide the inactive one with display none and aria-hidden.

## Verify

Check at 1920 by 1000, 1024 by 768 and 390 by 844. Confirm: no horizontal overflow at any width; mobile headline computes to 48px at 390px wide; header background appears after 80px of scroll with the 300ms transition; accordion first row starts open, opening another row closes the first, icon rotates over 450ms; booking slider arrows move one card with a 300ms track transition; column entrances run once at 1000ms cubic-bezier(0.25, 0.46, 0.45, 0.94); headline lines reveal at 1200ms; article media fades at 600ms with 120ms delay; every price is written in words with no currency symbol or code; the only email address sits mid-sentence; the educational disclaimer appears in the closing section and the footer; with reduced motion emulated, all durations compute to 0ms and videos are paused; keyboard tab order reaches skip link, navigation, dropdown, search, hamburger, every button and every accordion header, and Escape closes both overlays.
