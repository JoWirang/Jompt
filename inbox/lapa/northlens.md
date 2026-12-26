---
title: Signalharbor — Web Intelligence for Safer Teams
sourceUrl: https://vetric.io/
siteType: Tech & SaaS
author: agot
tags: security, intelligence, serif, slider, saas
---

# Signalharbor — Web Intelligence for Safer Teams

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for Signalharbor, a fictional web-intelligence platform that helps security, trust, and fraud teams see harmful activity earlier across the open web. You work from this specification alone. Every brand name, person, organisation, place, number, and line of copy in this document is invented for the build; write fresh copy in the same spirit and never lift wording from any real site. Where this specification gives an exact pixel, hex, or millisecond value, use that value. Where it labels a value as measured, rendered, or inferred, respect that label and do not present inferred behaviour as observed fact.

## Goal

Build one self-contained, responsive page that feels calm, editorial, and quietly confident rather than dark or alarmist. The page opens with a fixed navigation bar and a large serif headline over a white background, then moves through a purpose statement with three principle cards, a responsibility section, an expanding set of four use-case panels, a results band, a closing call to action, and a tall white footer. Motion is restrained: a short fade-and-rise entrance for the navigation and the main wrapper, smooth expanding panels, a long-eased slider, and gentle hover transitions. Nothing spins, bounces, or loops decoratively. The finished page must work with a keyboard, honour reduced-motion preferences, and remain fully legible with images replaced by labelled placeholder boxes.

## Rules

- Use only fictional content: the brand is Signalharbor, contact addresses end in .example, and any statistics are written as invented figures in words or plain numerals without any currency symbol or currency code.
- Media is always a labelled placeholder box with a fixed aspect ratio and a short caption such as "Placeholder: analyst dashboard overview". Never hotlink, embed, or imitate real photography, logos, screenshots, or partner marks.
- Keep the palette and type scale from section one. Do not introduce gradients as decoration; the only gradients allowed are the soft white fade masks at the edges of the logo strip and the hero image base.
- Every animation needs a trigger, a from state, a to state, a duration in milliseconds, a delay or stagger where relevant, an easing, a scroll behaviour, and a reduced-motion fallback. Section 8A is the contract; implement it exactly and add no extra motion.
- Interactive elements are real links and buttons with visible focus rings. Slider arrows, dropdown toggles, and expanding panels must be operable by keyboard and must expose their state to assistive technology.
- The page is one document with no routing, no checkout, no login, and no form submission. A contact call to action may open a simple dialog with a fictional address such as hello@signalharbor.example written inside a sentence, never at the end of a sentence.
- Accuracy note for the builder: this specification was assembled from fetched markup and stylesheets, terminal CSS dissection, script inspection, and rendered-motion capture in a headless browser at 1920 by 1000 and 390 by 844. No live human browsing session was used, so hover states that could not be triggered headlessly are labelled honestly in section 8A instead of being guessed.

# Replica Specification

## §1 Palette and type

Colour tokens, all measured from the stylesheet variables:

- Ink, the primary text and button colour: #090a1e.
- Paper, the page and footer background: #ffffff.
- Off-white section tint: #f8f8f8.
- Grey tint for quiet panels: #f3f3f3.
- Grey-dark for hairlines and disabled detail: #d9d9d9.
- Blue, the primary accent: #2969ff.
- Blue-light panel tint: #f1f5ff.
- Transparent blue, a muted slate for secondary text on tinted panels: #8496b8.
- Purple, used for eyebrow labels and small emphasis text: #444557.
- Pink accent: #f75cc3, with pink-light tint #fff3fb.
- Yellow accent: #ffd363, with yellow-light tint #fffdea.
- Green accent: #5ab040, with green-light tint #eaffed.
- A warm cream tint #fff6e8 appears sparingly behind small badges.
- Deep navy #151637 is reserved for one dark band if a dark moment is needed; the default page stays white.

Assign the four pastel tints to the four use-case panels in order: pink-light, blue-light, yellow-light, green-light, each paired with its saturated partner for text and icon colour. Body text is ink on white; secondary text is purple at full opacity rather than a faded ink, which keeps contrast honest on tinted panels.

Type: the primary sans is Manrope with Arial and generic sans-serif fallbacks, used for body copy, navigation, buttons, and labels. The secondary serif is Noto Serif with Times New Roman and generic serif fallbacks, used for every headline. This pairing is the visual signature: quiet geometric sans for interface text, bookish serif for statements.

Type scale, measured from the responsive variables at desktop width: display 88px, then 72px, 56px, 48px, 40px, 30px, 26px, 24px, 22px, 20px, 18px, 16px, 14px, 12px, and 10px. Body copy is 16px with line-height 1.5. The hero headline is 88px serif, weight 400, line-height 93.28px (a ratio of about 1.06), letter-spacing slightly negative. Section headlines are 40px serif, weight 400, line-height 48px (ratio 1.2), letter-spacing -0.04em. Card headlines are 30px serif at line-height 30px, weight 300 for principle cards and weight 500 in the sans for use-case titles. A large closing statement may rise to 72px serif with line-height about 96px, and one results headline uses 56px serif with line-height about 80px. Eyebrow labels are 14px sans, weight 600, uppercase, letter-spacing 0.08em, coloured purple.

Layout constants: content container maximum width 1440px (90rem), centred. Global side padding is 2.5em on desktop, stepping down to 2em and then 1.5em at narrower widths. Spacing scale in pixels: 2, 4, 8, 10, 12, 16, 20, 24, 32, 40, 48, 54, 64, 80, 96, 100, 112, 120, 128, and 192. Section vertical padding is typically 80px, with 128px and 192px reserved for the hero and closing moments. Corner radii: buttons 8px, cards and panels 16px, circular number tags fully round at 48px diameter. Hairline borders are 1px in #d9d9d9 or transparent where a button needs a border box without a visible edge.

Buttons: background ink #090a1e, text white, 16px sans weight 600, line-height about 1.333, padding 12px vertical and 32px horizontal, radius 8px, 1px transparent border, centred text, no underline. The secondary button is white with ink text and a 1px ink border. Text links are ink, underlined only on hover, with a small arrow glyph that shifts 4px right on hover under the timing in section 8A.

## §2 Fixed navigation

The navigation is fixed to the top of the viewport, full width, height 128px on desktop and 96px once the layout compresses, z-index 100, transparent over the white page with a hairline bottom border appearing after the first 24px of scroll. Inside the 1440px container, left to right: a fictional wordmark "Signalharbor" in 20px sans weight 700 with a small circular harbour-light mark drawn as inline SVG; a centre group of six links; and a right group with a quiet text link and one primary button.

The six centre items are invented labels in this order: Platform, Use Cases, Trust, Research, Company, Careers. Two of them, Platform and Use Cases, are dropdown toggles with a 16px chevron icon. Each dropdown panel is a white card, radius 16px, 1px border #d9d9d9, padding 24px, containing four rows; every row is a 16px weight-600 title over a 14px purple description, with a 24px icon placeholder at the left. Dropdown rows highlight with the blue-light tint #f1f5ff on hover and focus. Only one dropdown may be open at a time; Escape closes it and returns focus to the toggle.

The right group holds a "Sign in" text link (a dead link to a fictional path, never a real login) and a primary button labelled with invented copy such as "Request a briefing". On mobile the centre group and right group collapse behind a menu button; the mobile panel expands by animating max-height over 625ms with cubic-bezier(0.77, 0, 0.175, 1), a measured stylesheet value, and its decorative mascot placeholder fades in over 350ms ease-out. The navigation itself enters on page load with the fade-and-rise described in section 8A: from opacity 0 and translateY(-32px) to opacity 1 and translateY(0), 400ms, delay 100ms. That entrance was captured as a genuine rendered animation event, so it is not optional decoration; implement it, with the reduced-motion override in section 8A.

## §3 Notice band and hero

Directly under the fixed navigation, the main wrapper begins with a notice band: a centred, narrow column announcing a fictional partnership in invented words, for example a line saying Signalharbor has joined a fictional alliance, followed by a 40px serif statement about seeing threats sooner. Keep this band quiet: white background, purple eyebrow, one short paragraph, one text link. Its rendered height in capture was roughly 485px including generous vertical padding, so give it 96px top and bottom padding and let content set the rest.

The hero header follows, rendered at roughly 1836px tall in capture because it contains the headline block, a slider, and a logo strip. Structure it as three stacked parts inside the container. First, a centred headline block: purple eyebrow, the 88px serif headline (invented copy along the lines of a promise to close the coverage gap in web intelligence), a 20px supporting paragraph of at most three lines, and two buttons side by side, primary and secondary. Second, a wide media slider: one large placeholder panel with aspect ratio 16 by 9, radius 16px, showing a labelled dashboard placeholder, with previous and next arrow buttons at the lower right. The arrows are 32px tall on desktop and 20px on small screens, ink coloured, with opacity and colour transitions of 300ms; the disabled arrow sits at reduced opacity, and that colour transition on the disabled arrow was captured as a genuine rendered event during interaction, which confirms the disabled state is styled rather than hidden. Third, a logo strip: six fictional organisation names set in 18px sans weight 600 in purple, evenly spaced, masked at both edges by 160px white gradient fades so the strip appears to dissolve into the page. No real logos, no images; typographic placeholders only.

Below the slider, add a row of four small proof points, each a 30px serif numeral over a 14px purple label, using invented figures written plainly, for example a coverage figure, a response-time figure, a retention figure, and a languages figure. Keep numerals honest-looking but clearly fictional, and never attach a currency symbol or code to any of them.

## §4 Purpose and three principles

This section is a centred statement followed by three principle cards. The statement block carries a purple eyebrow, a 40px serif headline about visibility meeting purpose, and a short paragraph. Under it, a three-column grid with 32px gaps holds the cards. Each card is white with a 1px #d9d9d9 border, radius 16px, padding 40px 32px, containing a 48px circular tag in pink-light with a pink numeral at 26px weight 600, a 30px serif headline at weight 300, and a 16px paragraph. Invented card themes: seeing inside the noise, powering the people who protect, and being built to be trusted. Write two or three sentences per card in fresh wording.

A dotted rule separates the statement from the cards: a 2px dotted line in ink at 20 percent opacity, implemented as a repeating radial-gradient mask or a simple dotted border, full container width. Cards lift on hover by translateY(-4px) with a soft shadow, timed in section 8A as a stylesheet-measured transition; the hover itself was not captured headlessly, so the row is labelled accordingly and the lift must stay subtle enough that a static screenshot still looks correct.

## §5 Responsibility and trust

A two-column section, text left and media right, on the off-white tint #f8f8f8 with 96px vertical padding. Left column: purple eyebrow, 40px serif headline about treating access as a responsibility, two paragraphs of invented copy covering vetting, audit trails, and data minimisation, and a checklist of four items with 24px check icons in green #5ab040. Right column: a tall placeholder panel, aspect ratio 4 by 5, radius 16px, labelled as an access-review placeholder, with a small floating badge card overlapping its lower-left corner by 24px; the badge is white, radius 16px, padding 20px, with a 30px serif figure and a 14px purple label, both invented.

Under the columns, a row of three trust markers: each is a 24px icon placeholder beside a 16px weight-600 label and a 14px purple sub-label, covering topics such as independent audits, regional data residency, and human review. Keep every claim generic and fictional; name no real standard, regulator, or certification body.

## §6 Four expanding use-case panels

The signature interaction. A section headline at 40px serif introduces four use cases, then a horizontal flex row of four panels fills the container. Each panel is a link-styled card, radius 16px, padding 40px 32px, column layout with content spaced between top and bottom, coloured from the pastel sequence in section one. Panel themes, invented: global threat mitigation, corporate security and compliance, digital risk protection, and commerce fraud detection. Each panel contains a 24px icon placeholder, a 30px sans weight-500 title, a paragraph, and a text link with an arrow.

At rest on desktop the first panel is expanded, taking roughly half the row width, while the other three are compressed to narrow spines showing only their icon and a vertical title. Hovering or focusing a compressed panel expands it and compresses the previously expanded one. The measured stylesheet timing for this is generous and deliberate: opacity, padding, min-width, and flex all transition over 750ms with cubic-bezier(0.77, 0, 0.175, 1); the inner content fades and rises with opacity over 250ms and transform over 500ms with cubic-bezier(0.165, 0.84, 0.44, 1); the decorative mascot placeholder in each panel fades over 500ms. Compressed panels sit at opacity 0 for their inner content with width collapsing toward zero and horizontal padding removed, exactly as the measured rules describe. Keyboard behaviour: each panel is focusable, arrow keys move between panels, and the expanded panel is announced with aria-expanded. On touch devices the first tap expands and the second tap follows the link. Below 991px the row becomes a vertical stack of four full-width cards, all expanded, with no compression.

A second slider variant belongs to this part of the page family and should be built as a reusable component even if only one instance is visible: a track that translates horizontally over 1250ms with cubic-bezier(0.77, 0, 0.175, 1), dot indicators that transition background colour and width over 300ms, and slides whose margin and transform share the same 1250ms easing. A people-slider variant uses the faster 500ms version of the same easing. These values are stylesheet-measured; the headless capture did not trigger a slide change, so section 8A labels them as measured but untriggered rather than rendered.

## §7 Results, closing call to action, and footer

The results band is centred: a 56px serif headline about stable results in a shifting world, a paragraph, and a grid of four invented outcome figures in 40px serif over 14px purple labels, separated by hairline dividers. Figures are plain numerals with words for units where needed, never currency.

The closing block repeats the purpose statement at larger scale: a 72px serif headline, line-height about 96px, one supporting sentence, and the two-button pair from the hero. Behind it, a very light blue-light tint panel with radius 16px spans the container, padding 96px 64px, so the page ends on colour rather than plain white.

The footer is white, rendered at roughly 1003px tall in capture, and is deliberately generous. Top area: four link columns with 14px weight-600 purple headings and 16px ink links, plus a brand column with the wordmark, a two-sentence fictional description, and the contact address hello@signalharbor.example placed mid-sentence inside a line of text. Middle area: a two-step inquiry strip with numbered circular tags, step one submitting an inquiry and step two booking an optional call, each step a link card with a 20px heading. Bottom area: a hairline divider, then a row with an invented copyright line, three quiet legal links, and a language selector placeholder. Footer links transition colour over 200ms on hover, consistent with the button timing family.

## §8A Motion Table

Source labels follow this trust order: CDP rendered means the animation was captured as a genuine browser animation event during headless capture at 1920 by 1000 with scrolling and interaction; CSS measured means the value was read from the fetched stylesheet or inline style block but the state was not triggered during capture; JS literal means the value was read from script source and its visual result was not rendered in capture. Consent-banner, loader, spinner, and player artefacts were excluded from the genuine count. Three genuine rendered events were captured and confirmed across two runs: the navigation entrance, the main-wrapper entrance, and the disabled slider-arrow colour transition. Everything else below is labelled honestly at its own level.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---------|----------------------|---------|--------------------------|--------|------------------|------------------------------|----------------|--------|
| 1 | Page load | Navigation, opacity and transform | opacity 0, translateY(-32px) to opacity 1, translateY(0) | 400ms, delay 100ms, no stagger | ease-out in stylesheet; capture reported the event with linear timing, so implement ease-out and note the discrepancy | Runs once on load, unaffected by scroll | Plain CSS keyframes; no library needed | Animation none, opacity 1, transform none | CDP rendered |
| 2 | Page load | Main wrapper, opacity and transform | opacity 0, translateY(24px) to opacity 1, translateY(0) | 400ms, delay 200ms, no stagger | ease-out in stylesheet; capture reported linear, same note as row 1 | Runs once on load | Plain CSS keyframes; no library needed | Animation none, opacity 1, transform none | CDP rendered |
| 3 | Slider reaches an end, or arrow state changes | Slider arrow, colour and opacity | Ink at full opacity to muted ink at reduced opacity when disabled | 300ms, delay 0ms | ease | None | Plain CSS transition; no library needed | Transition none, state still visible by opacity | CDP rendered |
| 4 | Hover or focus on a compressed panel | Use-case panel, flex, min-width, padding, opacity | Compressed spine to expanded panel, siblings compress | 750ms, delay 0ms | cubic-bezier(0.77, 0, 0.175, 1) | None; panels are in normal flow | Plain CSS transitions; free alternative is the same CSS with a small script toggling a class | Transition none; panels switch instantly, all content reachable | CSS measured, untriggered in capture |
| 5 | Panel expansion | Panel inner content, opacity and transform | opacity 0, translateY(12px) to opacity 1, translateY(0) | opacity 250ms, transform 500ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) for transform | None | Plain CSS transitions | Transition none, content simply present | CSS measured, untriggered in capture |
| 6 | Panel expansion | Panel mascot placeholder, opacity | opacity 0 to opacity 1 | 500ms, delay 0ms | ease (default, not stated in the rule) | None | Plain CSS transition | Transition none | CSS measured, untriggered in capture |
| 7 | Slider arrow or dot activation | Slider track, transform | translateX of current slide to translateX of next slide | 1250ms, delay 0ms | cubic-bezier(0.77, 0, 0.175, 1) | None | A slider library; free alternative is a hand-rolled track with the same transition and buttons | Transition none; slide changes instantly | CSS measured, untriggered in capture |
| 8 | Slider activation, people variant | Slider track, transform | Current slide to next slide | 500ms, delay 0ms | cubic-bezier(0.77, 0, 0.175, 1) | None | Same slider component with a duration prop | Transition none | CSS measured, untriggered in capture |
| 9 | Slide change | Dot indicators, background colour and width | 8px grey dot to 24px ink pill | 300ms, delay 0ms | ease (default) | None | Plain CSS transition | Transition none | CSS measured, untriggered in capture |
| 10 | Hover or focus | Primary and secondary buttons, colour, border colour, background colour | Ink background to blue #2969ff background, white text held | 200ms, delay 0ms | ease (default) | None | Plain CSS transition | Transition none | CSS measured, untriggered in capture |
| 11 | Hover or focus | Dropdown row, border colour and background | White to blue-light #f1f5ff | 200ms, delay 0ms | ease (default) | None | Plain CSS transition | Transition none | CSS measured, untriggered in capture |
| 12 | Mobile menu toggle | Mobile navigation panel, max-height | 0 to full menu height | 625ms, delay 0ms | cubic-bezier(0.77, 0, 0.175, 1) | None; panel overlays content below the bar | Plain CSS transition with a measured max-height | Transition none; menu opens instantly | CSS measured, untriggered in capture |
| 13 | Mobile menu opens | Mobile mascot placeholder, opacity | opacity 0 to opacity 1 | 350ms, delay 0ms | ease-out | None | Plain CSS transition | Transition none | CSS measured, untriggered in capture |
| 14 | Scroll into view | Section headline groups, opacity and transform | opacity 0, translateY(24px) to opacity 1, translateY(0) | 800ms to 1200ms depending on the group, stagger 100ms between children where grouped | power2.out or power3.out | Triggered once when the group enters the viewport; no scrubbing | GSAP with ScrollTrigger; free alternative is IntersectionObserver adding a class with the same CSS transition | No reveal; content visible immediately | JS literal, not rendered in capture |
| 15 | Scroll through the hero | Hero header media, opacity | opacity 1 to opacity 0 as the hero leaves, returning on scroll back | 1000ms, delay 0ms | power2.out | Tied to scroll position thresholds, not continuous scrub | GSAP; free alternative is a scroll listener toggling a class | Header media stays at opacity 1 | JS literal, not rendered in capture |
| 16 | Decorative orbit element in the responsibility section | Orbiting callout markers, rotation | 0 degrees to a settled angle per marker | 1200ms total, callouts starting at 90 percent of the cycle, inner moves 750ms and 800ms | power2.inOut family | Starts on scroll into view, plays once | GSAP timeline; free alternative is CSS keyframes with the same timings | Markers placed at final angles with no rotation | JS literal, not rendered in capture |
| 17 | Hover | Principle card, transform and shadow | translateY(0) to translateY(-4px) with soft shadow | 300ms, delay 0ms | ease (default) | None | Plain CSS transition | Transition none | CSS measured family value; exact card rule not isolated, treat as inferred |
| 18 | Any state | Timeline-style card content, max-height and max-width | Collapsed to expanded | 200ms, delay 0ms | ease (default) | None | Plain CSS transition | Transition none | CSS measured, component not present on this page; do not build it |

Honest caveats for the builder: rows 1 to 3 are the only rendered-confirmed motion. Rows 4 to 13 are exact stylesheet values whose triggers were not fired during headless capture, largely because the expanding panels and sliders respond to pointer position and the capture environment could not reproduce a trustworthy hover. Rows 14 to 16 come from script literals, including durations of 300ms, 400ms, 500ms, 800ms, 1000ms, and 1200ms with power2 and power3 easings, and describe scroll-triggered behaviour that produced no browser animation events because it is driven by script timers rather than CSS or WAAPI animations. Row 17 is inferred from the shared 300ms hover family and is marked as such. Row 18 is recorded only to prevent invention: the rule exists in the shared stylesheet but the component does not appear on this page.

## Responsive

Breakpoints measured from the stylesheet: 1441px and 1681px for very wide refinements, 992px and 991px for the main tablet collapse, 768px and 767px for small tablets, and 480px and 479px for phones. The container stays at 1440px maximum with global side padding stepping from 2.5em to 2em to 1.5em.

At or below 991px: the navigation centre group hides behind the menu button and the bar height becomes 96px; the use-case row becomes a vertical stack with every panel expanded; the responsibility columns stack with media after text; principle cards go from three columns to one; footer link columns wrap to two per row. Type variables compress: the 88px, 72px, and 56px display sizes all step down to 40px, 48px becomes 30px, 40px becomes 30px, 30px becomes 22px, and 20px and 18px become 16px, while 16px body copy is unchanged. Spacing variables compress in parallel, for example 192px becomes 96px, 128px becomes 80px, 96px becomes 64px, and 64px becomes 48px.

At 390 by 844, the captured mobile viewport, the hero headline rendered at about 39.07px with no horizontal overflow: the document scroll width equalled the 390px viewport width. Reproduce that result: headline wraps to three or four lines, buttons stack full width with 16px gaps, the slider keeps its 16 by 9 ratio with 20px arrows, proof points form a two-by-two grid, and the logo strip shows three names with the edge fades intact. Touch targets are at least 44px tall everywhere, including footer links and dot indicators, whose visible dot may stay small inside a larger button.

## What does not exist

- No dark theme, theme toggle, or inverted section beyond the single optional navy band token; the page is white from top to bottom.
- No video element, autoplay media, canvas scene, or WebGL anywhere on the page; all media is labelled placeholder boxes.
- No pricing table, plan comparison, checkout, cart, or payment flow, and no currency figure of any kind.
- No real login, account area, search box, or working form submission; the inquiry steps are link cards only.
- No blog index, article cards, testimonial carousel with named people, or customer logo images; the logo strip is fictional typography.
- No cookie or consent banner in the build, even though such artefacts exist on many real pages; they were excluded from the motion evidence and must not be recreated.
- No timeline component, despite a timeline-card transition existing in the shared stylesheet family; see row 18 of the motion table.
- No infinite looping decorative animation, marquee, parallax background, custom cursor, or page-transition overlay.
- No second language version, language switcher functionality, or right-to-left layout; the selector in the footer is a visual placeholder.

## Build

Build a single self-contained page with semantic landmarks: header for the navigation, main for the wrapper that carries the entrance animation, section elements with aria-labelledby pointing at their headlines, and footer. Use CSS custom properties for every token in section one so the responsive variable compression is a single media-query override block. Implement the entrance keyframes once and apply them to the navigation and main wrapper with their measured delays and starting offsets, including the reduced-motion override that removes the animation and forces opacity 1 and transform none.

The expanding panels are a flex row where the active panel has a larger flex-grow and the inactive panels collapse; drive the active state from hover, focus, and tap through one small script that toggles a class and aria-expanded, letting the measured 750ms transitions do the visual work. The slider is a track with transform transitions at 1250ms, or 500ms for the people variant, with arrow buttons that disable at the ends and dots that widen to 24px when active. Scroll reveals use IntersectionObserver adding a class, with the script-literal durations and easings from rows 14 to 16 translated into CSS transitions, so the page needs no animation library at all; if a library is preferred, GSAP with ScrollTrigger is the measured family and its free tier covers everything specified here.

Fonts: load Manrope and Noto Serif from a public font service with display swap, or fall back to Arial and Times New Roman stacks exactly as specified; layout must not shift between the two. Icons are inline SVG placeholders drawn as simple geometric marks, never copied brand glyphs. All placeholder media boxes carry role img with an aria-label matching their visible caption.

## Verify

- Load the page at 1920 by 1000 and confirm the navigation fades and rises over 400ms after a 100ms delay, the main wrapper follows over 400ms after 200ms, and no other element animates on load.
- Scroll the full page and confirm each section reveal plays once, the hero media fade behaves per row 15, and nothing loops.
- Hover and keyboard-focus each use-case panel and confirm expansion takes 750ms with the specified easing, inner content settles by 500ms, and only one panel is expanded at a time.
- Advance the slider to both ends and confirm the 1250ms track movement, the widening dots, and the disabled arrow colour transition over 300ms.
- Resize to 991px, 767px, and 390 by 844; confirm the menu button appears, panels stack fully expanded, the hero headline is about 39px at 390px wide, and there is no horizontal scrollbar.
- Enable reduced motion in the operating system or browser and confirm the entrance, reveals, panel transitions, and slider transitions are all removed while every state remains reachable and legible.
- Tab through the whole page and confirm visible focus on every link, button, dropdown toggle, panel, and dot, with Escape closing dropdowns and the mobile menu.
- Search the finished source for any real brand name, real domain, currency symbol, or non-example email address; the only external reference allowed is the sourceUrl in the document header of this specification, which must not appear in the built page.
- Confirm every media area is a labelled placeholder box, every statistic is invented, and the page reads correctly with images, fonts, and scripts disabled in turn.
