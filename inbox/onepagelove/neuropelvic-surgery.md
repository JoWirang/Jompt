---
title: Aurelia Nerve Care — Robotic Pelvic Nerve Treatment and Training
sourceUrl: https://neuropelvicsurgery.com
siteType: Healthcare & Medical
author: tole
tags: medical, hero-carousel, accordion, orange-gradient, training-programs
---

# Aurelia Nerve Care — Robotic Pelvic Nerve Treatment and Training

## Role

You are a front-end developer building a single-page marketing and education site for a fictional specialist clinic, Aurelia Nerve Care Institute. The clinic treats deep pelvic nerve pain with minimally invasive, robot-assisted surgery and also runs two training pathways for visiting physicians: a one-year fellowship and a short observership. Every name, person, address, phone number, and outcome claim in this prompt is invented for the build and must be used exactly as written. Placeholder panels stand in for all photography; do not hotlink or invent real imagery.

The page speaks to two audiences at once — patients who have lived with unexplained pelvic pain for years, and doctors who want to learn the specialty — and it alternates between them section by section rather than separating them into different pages. The tone is calm, precise, and quietly confident: large, warm, editorial headlines, generous white space, and one hot orange accent family that carries the energy of the page. Nothing on the page sells a product, takes payment, or books a real appointment; every call to action is a styled link to a fictional destination.

## Goal

Build one long scrolling page, in this exact order: a sticky header with a wordmark, six navigation items (three with dropdown submenus), and a contact link; a full-viewport hero carousel of four slides, each pairing a large headline and short paragraph with a full-bleed photographic placeholder, two pill buttons, and a vertical progress rail of pagination bullets; a list of seven treatment types as large tappable rows with thumbnails and arrow affordances; a "what to expect" section built as a six-question accordion; a two-card training-pathways section; a patient-resources news strip; a request-information panel; a mission section with a long explanatory paragraph; and a footer with navigation, social links, and two fictional clinic locations.

The signature interaction is the hero carousel: slides cross-fade slowly on a long autoplay cycle while a slim runner travels along the pagination rail, and the copy block fades in staggered pieces after each change. The second signature is the scroll reveal: headlines, paragraphs, buttons, and cards fade in from a slight blur as their section enters the viewport, staggered in reading order. Everything else — dropdowns, accordion rows, link underlines, button fills — is small, fast, and tactile.

## Rules

- Fictional content only. Use the invented clinic name, people, addresses, and copy given here; do not substitute any real institution, surgeon, city address, or phone number.
- All links point to fragment anchors on the page or to fictional destinations under a `.example` domain, such as `https://apply.aurelia-care.example/fellowship`. Never link to a real booking, application, or social service.
- Placeholder boxes for all media: flat panels with a subtle diagonal hatch or a soft orange-tinted gradient, each labelled in small caps with what the photograph would show (for example, "Operating theatre, robotic arms"). No external images, no stock URLs, no generated faces.
- No cookie banner, no consent wall, no newsletter popup, no chat widget, no login, and no preloader screen in the finished build. The page must be readable immediately on load.
- One typeface character throughout: a clean, humanist grotesque sans with open apertures, used for both display headlines and body text. Differentiate by size, weight, and tracking only — no serif display face, no monospace accents.
- Colour comes only from the measured palette in §1. The orange gradient is the single decorative device; do not introduce blue, teal, purple, or green anywhere, including icons and focus states.
- Motion follows §8A exactly. Durations and easings listed there are measured; anything marked "not recorded" must be implemented without a timed animation (instant state change) rather than with an invented duration.
- The accordion, dropdowns, and carousel must be fully keyboard operable, with visible focus rings in the orange accent and correct expanded/collapsed states announced to assistive technology.
- Do not add sections that are not specified: no testimonials, no pricing, no doctor directory, no blog grid beyond the single news strip, no map embed, and no form fields anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured palette — use only these seven values, plus tints made by mixing them with transparency:

- Paper white `#ffffff` — page background, header surface, text on orange.
- Ink near-black `#121212` — headline and body text, footer background panels, icon strokes.
- Signal orange `#ff5900` — primary accent: active states, arrows, pagination runner, focus rings.
- Gradient start orange `#fc5800` — deep end of the signature 135-degree gradient.
- Gradient end amber `#ffcc65` — light end of the signature gradient; also used for small highlights on dark panels.
- Mist grey `#f7f7f7` — alternating section background, card fills, accordion row resting state.
- Ember orange `#ff4b00` — the saturated mid-tone inside large radial hero washes, behind placeholder photography.

The signature gradient runs at 135 degrees from `#fc5800` to `#ffcc65` and appears on primary buttons, the pagination runner, thin rules under section eyebrows, and the request-information panel. Large hero washes layer a soft radial glow (pale peach fading to transparent) over a vertical ember-to-amber fall, so the hero feels warm even before the placeholder panel is considered. Text on orange is always paper white; text on mist grey is always ink. Borders are hairlines of ink at roughly 15–20% opacity; there are no drop shadows except a very soft, wide, low-opacity shadow under the sticky header and the two training cards.

Type character: one humanist grotesque sans throughout. Display headlines are large, tight-tracked, and set in a medium weight rather than a heavy black weight, so they feel editorial rather than shouty. The scale, desktop first: hero headline about 84–90px with line-height near 1.02; section headlines about 48px; card and accordion titles about 24–32px; body copy about 18–20px with line-height near 1.55; small labels and eyebrows about 16px, uppercase, letter-spaced, often in signal orange. Buttons are about 16–18px, medium weight, sentence case. On small screens the hero headline steps down to roughly 44px and section headlines to roughly 32px, while body copy stays at 16px minimum. Numbers in dates and phone lines use tabular figures so columns align.

Layout grid: a ten-column grid on desktop with a 40px gutter and 100px side margins at wide widths, collapsing to a single column with 15px side margins below the main breakpoint. Section vertical rhythm is generous — roughly 120–180px between major sections on desktop, about half that on mobile. Corner radii are small and consistent: about 4px on cards and rows, fully pill-shaped (999px) on buttons and pagination bullets, and large arch radii (a fully rounded top) on the two training-card image panels.

## Header and navigation

A sticky header, about 117px tall on desktop including its breathing room, sits over the top of the page with a paper-white surface and a hairline bottom border; it remains pinned while scrolling and its background fades in over the hero. Left: the wordmark "AURELIA" in ink with a small orange dot, followed by the stacked words "Nerve Care Institute" in small caps. Centre-right: six navigation items — Home, Pelvic Nerve Care, Training Programs, Applications, Our Mission, About Us — plus a pill-shaped "Contact Us" button in the orange gradient at the far right. Three items (Pelvic Nerve Care, Training Programs, Applications) carry a small chevron toggle button beside the label.

Activating a chevron, or hovering the item on a fine-pointer device, opens a dropdown panel under the header: a white card with a hairline border listing three sub-links for Pelvic Nerve Care (Robotic Nerve Surgery, Types of Nerve Surgery, FAQ), two for Training Programs (Fellowship Program, Observership Program), and two for Applications (Fellowship Application, Observership Application). The chevron rotates a half-turn while its panel is open. Only one dropdown is open at a time; pressing Escape or moving focus away closes it. Navigation links carry an underline that grows from the left on hover (a background-size transition, §8A), and the current page item, Home, is marked active in signal orange.

On narrow screens the header compresses to a wordmark on the left and a burger button on the right; the navigation becomes a full-height white panel sliding in from the side, with the same six items stacked large and the sub-links indented beneath their parents. The exact open/close timing of this mobile panel was not recorded, so implement it as an instant state change with no timed slide (see §8A).

## Hero carousel

The hero fills the first viewport below the header. Four slides rotate in a looping cross-fade carousel with touch-swipe disabled for the slide area itself (links and buttons inside remain tappable) and a pagination rail fixed to the right edge on desktop: four small pill bullets stacked vertically with a slim runner segment that travels along the rail to mark progress. On mobile the rail rotates to horizontal along the bottom of the hero. Each slide is a full-bleed photographic placeholder panel (labelled, warm-tinted) with the copy block overlaid on the left in paper white, protected by a soft dark scrim gradient at roughly 70% ink opacity fading upward.

Slide one, eyebrow "Training": headline "Fellowship in Pelvic Nerve Surgery", paragraph "Embrace a unique opportunity to enter the first fellowship of its kind in minimally invasive and robotic pelvic nerve surgery. Under Dr. Elena Marlowe's leadership, help shape the future of this crucial, underserved specialty." Buttons: "Learn More" (gradient pill) and "Apply" (white outline pill), linking to `https://apply.aurelia-care.example/fellowship`.

Slide two, eyebrow "Training": headline "Observership Program in Pelvic Nerve Care", paragraph "Transform your perspective on pelvic floor dysfunction, pelvic pain, and nerve-related conditions by witnessing advanced robotic procedures — in the operating room and in clinical practice." Buttons: "Learn More" and "Apply", the latter to `https://apply.aurelia-care.example/observership`.

Slide three, eyebrow "The Clinic": headline "A Leader in Robotic Nerve Surgery", sub-headline "Restoring pelvic freedom, one nerve at a time." Buttons: "Learn More" and "Book an Appointment", the latter to `https://book.aurelia-care.example/`.

Slide four, eyebrow "The Clinic": headline "Pelvic Freedom, One Nerve at a Time", paragraph "When it comes to pelvic nerve care, experience, knowledge, precision, and technology all matter — to precisely release nerve inflammation and restore your quality of life. You will find it all at Aurelia." Buttons: "Learn More" and "Book an Appointment".

Slides advance automatically on a long cycle (measured in §8A) and cross-fade slowly; clicking a pagination bullet jumps to that slide and restarts the cycle. The copy block of the incoming slide fades in piece by piece — eyebrow, headline, paragraph, buttons — each step offset from the previous. The carousel pauses its autoplay while the pointer is over a button inside the active slide, and resumes when the pointer leaves. There are no prev/next arrow buttons.

## Treatment types list

Section eyebrow "Procedures", headline "Types of Robotic Nerve Surgeries". Below, seven full-width rows separated by hairlines, each row containing a small thumbnail placeholder panel on the left, the procedure name in large type (about 32px), and a circular arrow button on the right that fills with the orange gradient on hover. The seven rows, in order: Robotic Pudendal Nerve Surgery; Robotic Obturator Nerve Surgery; Robotic Sciatic Nerve Surgery; Robotic Inferior Hypogastric Plexus Surgery; Robotic Genitofemoral Nerve Surgery; Robotic Perforating Cutaneous Nerve Surgery; Robotic Posterior Femoral Cutaneous Nerve Surgery. Each row is a single link to a fragment anchor (for example `#pudendal`). On hover the row background warms from paper white to mist grey and the thumbnail scales very slightly; the timing of the thumbnail scale was not recorded, so keep it instant or omit it. On mobile the thumbnail shrinks and the procedure name wraps to two lines, but the row structure does not change.

## What to expect — accordion

On a mist-grey background. Eyebrow "What to Expect", headline "Restoring Pelvic Freedom, One Nerve at a Time", then six accordion rows. Each row header shows the question in about 24px type with a plus/minus toggle icon at the right; one row is open at a time, and opening a row closes the previous. The six questions and their answers (use this copy, lightly trimmed to two or three sentences each in the build if space demands, but do not change the meaning):

1. "Why do standard treatments often fail?" — Conventional treatments such as physical therapy, medications, nerve blocks, and steroid injections often provide only temporary relief because they do not address the underlying structural and inflammatory causes of nerve compression. Traditional surgery may decompress a single nerve without treating the broader network of affected nerves, so symptoms frequently persist or recur.
2. "What makes robotic surgery different?" — Robot-assisted surgery lets the surgeon reach deep pelvic and sciatic regions from within the abdomen using minimally invasive techniques, with high-definition magnified visualisation for precise identification of nerve structures — access that traditional external approaches cannot achieve.
3. "What does robotic surgery actually treat?" — It removes inflammatory nodules, releases fibrotic adhesions, and frees affected nerves through precise neurolysis, decompresses confined anatomical spaces including restrictive ligaments, and allows associated conditions to be evaluated and treated in the same procedure.
4. "Why is robotic surgery more effective than traditional approaches?" — Traditional transgluteal or transperineal approaches give limited visualisation of deep pelvic structures and often address only part of the problem. The robotic approach evaluates the entire nerve network for a more complete treatment with minimal disruption and reduced blood loss.
5. "Who is the right candidate for this approach?" — People with persistent deep gluteal, buttock, pelvic, or low-back pain that does not respond to standard treatments, especially with complex radiating pain, a history of endometriosis or prior pelvic surgery, or unexplained chronic pelvic pain. A thorough clinical and diagnostic assessment determines candidacy.
6. "Why choose Dr. Marlowe?" — Over twenty years of experience in complex pelvic surgery and a decade focused on pelvic nerve surgery, integrating advanced robotic technology with a deep understanding of pelvic neuroanatomy to treat conditions that are often misdiagnosed or inadequately managed.

The open row's answer panel expands with a height-and-fade transition (measured values in §8A); the toggle icon rotates as the row opens. Rows are buttons for assistive technology, with the answer region labelled by its question.

## Training pathways

Eyebrow "Training Programs", headline "Medical Pathways". Two large cards side by side on desktop, stacked on mobile. Each card has an arch-topped photographic placeholder panel (fully rounded top corners, square bottom corners), a title, a two-sentence description, and a "Learn More" text link with an arrow. Card one: "Fellowship Program" — "This program is intended for physicians preparing for advanced training in pelvic nerve surgery and complex pelvic nerve pathology." Card two: "Observership Program" — "The Aurelia Observership Program is offered once every one to two months, depending on surgical scheduling and case availability." Cards rest on paper white with a hairline border and lift very slightly on hover; the lift timing was not recorded, so implement the hover state without a timed transform.

## Patient resources strip

Eyebrow "Patient Resources", headline "Ideas, Insights, and Updates from Our Team". A single wide news card: a date in small tabular type ("01.01.2026"), a short headline ("Inside our first fellowship cohort"), and a "Read More" link with an arrow, beside a photographic placeholder panel. This is a strip, not a grid — one featured item only, full width of the content column, on mist grey. The card is a single link to `#news`.

## Request information panel

A full-width panel filled with the signature orange gradient, rounded corners of about 40px, containing on the left the headline "Request More Information" in paper white, a sentence — "If you are interested in applying for the Aurelia Observership Program, please contact our team." — and a white pill button "Contact Us" linking to `#contact`; on the right, a photographic placeholder panel with rounded corners. On mobile the panel stacks, image below text. There is no form in this panel; the button is the only interactive element.

## Mission section

Eyebrow "Our Mission", headline "Why is pelvic nerve surgery important?", a long paragraph, and a "Read More" link. The paragraph reads: "Lower back pain, buttock pain, and radiating discomfort into the lower extremities are widespread conditions, particularly among women. While spinal medicine has advanced a great deal, there remains a significant gap in addressing nerve-related pain beyond the spinal column. When nerves exit the spine and travel through the pelvic plexus, they become vulnerable to compression, inflammation, and entrapment — and current approaches often fall short for pathologies deep within the buttock region." A photographic placeholder panel sits beside the text on desktop and above it on mobile.

## Footer

Ink near-black background, paper-white text. Four zones: the wordmark in white with the orange dot; a "Navigation" column (Home, Pelvic Nerve Care, Training Programs, Applications, Our Mission, About Us); a "Social" column (Facebook, Instagram, YouTube as text links to `https://social.aurelia-care.example/` paths); and a "Location" column with two fictional clinics — "Aurelia Nerve Care, Northgate: phone (appointments) 555-014-2200, 14 Meridian Square, Suite 402, Northgate" and "Aurelia Nerve Care, Harbor City: phone (appointments) 555-014-3310, 88 Lantern Avenue, Harbor City". A bottom hairline row carries "© Copyright 2026 Aurelia Nerve Care Institute", a "Privacy Policy" link, and the credit line "Site by Studio Example". Footer links use the same growing-underline hover as the header.

## §8A Motion Table

All durations below are measured values from the live page's own styles, scripts, and observed animation events. Anything not observed is marked "not recorded" and must not be given an invented timing.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Autoplay / bullet click | Hero slide (incoming and outgoing) | Cross-fade of opacity between slides | 1200 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Autoplay cycle | Hero carousel | Time each slide rests before advancing | 6500 ms delay | — |
| Slide change | Pagination runner (desktop, vertical rail) | Travels along the rail (top/height) to the active bullet | 800 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Slide change | Pagination runner (mobile, horizontal rail) | Travels along the rail (left) to the active bullet | 800 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Slide change | Hero copy pieces (eyebrow, headline, paragraph, buttons) | Staggered opacity fade-in | 300 ms and 450 ms steps | ease |
| Section enters viewport (top at 85% of viewport height, once) | Headlines split into lines | Line-by-line fade from blur to sharp, 100 ms stagger between lines | 1000 ms per line | power2.out (decelerating) |
| Section enters viewport (once) | Paragraphs, eyebrows, buttons, cards | Fade from blur to sharp, staggered 120 ms apart in reading order | 800 ms | power2.out (decelerating) |
| Hover / focus | Header and footer text links | Underline grows via background-size | 250 ms | ease (default) |
| Hover / click | Dropdown submenu panel | Opacity, visibility, and slight transform settle | 200 ms | ease |
| Dropdown open/close | Chevron toggle icon | Rotation of the chevron | 300 ms | ease |
| Accordion row toggle | Answer panel | Height and opacity expansion | 500 ms | ease |
| Accordion row toggle | Row background / icon state | Opacity settle | 250 ms | ease |
| Hover | Buttons and arrow circles | Background and colour fill swap | 250–300 ms | ease |
| Hover | Generic interactive elements | All-property micro-transition | 300 ms, some 400 ms and 500 ms | ease |
| Anchor link click | Page scroll to target section | Smooth scroll, fixed duration regardless of distance | 650 ms | not recorded |
| Secondary carousel autoplay (resources strip, if treated as carousel) | Slide advance | Cross-fade | 3000 ms delay; fade duration not recorded | not recorded |
| Mobile navigation panel | Open/close slide | not recorded — implement as instant state change | not recorded | not recorded |
| Treatment-row thumbnail | Hover scale | not recorded — instant or omit | not recorded | not recorded |
| Training card | Hover lift | not recorded — instant or omit | not recorded | not recorded |
| Header background | Fade-in over hero on scroll | Opacity | 150 ms | ease (default) |
| Any looping or ambient animation | — | None observed; no keyframe animations exist on the page | not recorded | not recorded |

Notes for the builder: there are no CSS keyframe animations anywhere in the design — every movement is a transition or a scripted tween. Respect `prefers-reduced-motion` by disabling the hero autoplay, the blur reveals, and the smooth scroll, showing all content in its final state immediately. Reveal animations run once per section and never re-hide content on scroll-up.

## Responsive

The single main breakpoint is 1024px: at and above it, the ten-column desktop grid, horizontal header navigation with dropdowns, vertical hero pagination rail, two-column training cards, and side-by-side mission layout apply. Below 1024px the grid collapses to one column with 15px side margins, the header switches to wordmark plus burger, the hero pagination rail becomes horizontal at the bottom of the hero, training cards stack, and the request-information panel stacks image under text. A secondary refinement exists around 1240px (side margins and type scale ease in between 1024px and 1239px) and a small-screen refinement at 576px and below (tighter hero copy, smaller procedure names). Hover-only affordances (dropdown on hover, underline growth, arrow fill) are gated to devices with a fine pointer; on touch devices the same states are reached by tap and focus instead.

Verified viewports: the layout and motion above were checked at 1440×900 and 390×844, where the hero carousel, pagination runner, dropdowns, and accordion all behaved as specified. Widths between those points, very short landscape viewports, and widths above 1920px were not verified; the fluid type scale and the 1024px breakpoint should carry them, but treat exact spacing there as the builder's judgement rather than measured fact. The page height is roughly 6800px on desktop and 6500px on mobile at those viewports.

## What does not exist

- No cookie or consent banner, and no consent settings link.
- No newsletter signup, popup, modal, or exit-intent overlay of any kind.
- No contact form, application form, or any input field on the page.
- No online booking widget, calendar, payment, or pricing information.
- No testimonials, ratings, before/after galleries, or patient stories.
- No doctor directory, staff grid, or individual profile pages.
- No blog index or article grid — only the single patient-resources strip.
- No search box, language switcher, or accessibility toolbar widget.
- No chat widget, live-chat bubble, or sticky call button.
- No map embed; locations are text only.
- No video player or autoplaying media.
- No keyframe/looping ambient animation, parallax, or scroll-jacking.
- No preloader or splash screen in the finished build.

## Build

Build as a single self-contained page with semantic landmarks: header, main with one section per block above in order, and footer. Use the palette and type character from §1, the copy exactly as given, placeholder panels with small-caps labels for every photograph, and `.example` destinations for every outbound link. Implement the hero carousel with the measured 1200 ms cross-fade, 6500 ms autoplay delay, and 800 ms pagination runner; pause autoplay while a button inside the active slide is hovered or focused, and stop it entirely under reduced-motion. Implement scroll reveals as one-time blur-to-sharp fades (1000 ms for headline lines with 100 ms stagger, 800 ms for other elements with 120 ms stagger, decelerating ease), triggered when a section top reaches 85% of the viewport height, with content fully visible if scripting fails. Dropdowns and the accordion follow the timings in §8A and are keyboard operable with Escape-to-close and visible orange focus rings. Anchor links smooth-scroll over a fixed 650 ms. Everything marked "not recorded" in §8A is an instant state change. No external fonts, images, scripts, or stylesheets may be loaded; the page must render identically offline.

## Verify

- Header is sticky, shows six nav items plus Contact pill, and three dropdowns open one at a time with rotating chevrons; Escape closes them.
- Hero shows four slides in order with correct headlines, buttons, and `.example` links; slides cross-fade in about 1200 ms after roughly 6500 ms at rest; the pagination runner travels in about 800 ms, vertical on desktop and horizontal on mobile.
- Seven treatment rows appear in the specified order with thumbnails and arrow buttons.
- Accordion has six questions, one open at a time, expanding in about 500 ms, fully keyboard operable.
- Training cards, resources strip, orange request panel, mission section, and ink footer all appear in order with the specified copy and fictional locations.
- Only the seven palette values from §1 are used; no blue, teal, purple, or green anywhere.
- No cookie banner, popup, form, chat widget, map, video, or preloader exists; no external resources load; every outbound link uses a `.example` domain or a fragment anchor.
- At 390×844 the layout is single-column with burger navigation and a horizontal hero rail; at 1440×900 it uses the ten-column grid with dropdown navigation and a vertical rail.
- With reduced motion enabled, autoplay and blur reveals are off and all content is immediately visible.
- No real institution, person, address, phone number, or brand name appears anywhere in the build.
