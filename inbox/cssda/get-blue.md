---
title: Verdine Longevity — Adaptive Health Platform
sourceUrl: https://getblue.com/
siteType: Health & Wellness
author: agot
tags: longevity, health-platform, sticky-scroll, comparison-table, video-hero
---

# Verdine Longevity — Adaptive Health Platform

## Role

You are a senior front-end engineer and motion designer building the marketing homepage for a fictional adaptive health and longevity platform. The page must feel clinical and calm at once: deep ink panels, soft grey surfaces, generous type, slow confident motion, and a narrative that walks the visitor through a five-step system before asking them to start. You will build long scroll storytelling, a sticky step sequence, an interactive comparison table, and a full-screen menu, all driven by one consistent easing curve and one smooth-scroll layer.

## Goal

Build a single long homepage for Verdine, a fictional platform that turns a member's health data into clear daily actions. The page opens with a full-viewport video hero and a two-line headline, introduces a responsive guidance engine with three supporting statements, presents a five-step method as sticky scrolling cards, restates the method as a scroll-driven sequence, compares the platform against four alternative approaches in an interactive table, and closes with a video call-to-action and a parallax footer. Every claim, name, and figure is fictional placeholder copy from this specification. The visitor should finish the page understanding the loop: measure a baseline, receive a protocol, act daily, see what moves, and refine.

## Rules

- One homepage only, with placeholder links for the process, difference, about, questions, insights, contact, login, and start destinations. No account area, checkout, or dashboard is built.
- One typeface family for headings and body, a neutral grotesque with Arial fallback. Hierarchy comes from size, not from a second display face.
- The palette is ink, white, and graded greys, with one deep navy and one slate reserved for rare accents. No bright brand colour washes.
- All media is labelled placeholder material: hero video, call-to-action video, step illustrations, and animated line diagrams are described slots, never real footage of real people.
- One signature easing curve, cubic-bezier(0.65, 0.01, 0.05, 0.99), governs menu, navigation, and default tween motion. Secondary curves are named where they occur and never improvised.
- Smooth scrolling is a layer over native scroll, never a hijack: keyboard scrolling, find-in-page, and anchor jumps must keep working.
- Every scroll-driven animation must have a reduced-motion path that shows final states immediately.
- Comparison content must remain readable as a plain table with scripting disabled; interactivity enhances, never gates, the information.
- No prices, currency amounts, phone numbers, or real medical claims appear anywhere. Copy stays at the level of general wellbeing guidance.
- The full-screen menu, comparison toggles, and accordions must be fully keyboard operable with visible focus and correct expanded states.

# Replica Specification

## §1 Palette and type

Palette tokens, named by role:

- Eclipse ink: `#0b0b0d`, the primary text colour and the darkest panel surface.
- Near-black panel: `#161616`, used for banners, cards on light sections, and primary buttons.
- Secondary dark surface: `#1a1a1a`; tertiary dark surface: `#363636`.
- White: `#ffffff`, page background and text on dark panels, with 70, 50, 30, and 10 percent white overlays for muted text and hairlines on dark ground.
- Grey scale for text and borders: `#222222`, `#545454`, `#676767`, `#8f8f8f`, `#939393`, `#afafaf`, `#c2c2c2`, `#d4d4d4`, `#e2e2e2`, `#e5e5e5`, `#f8f8f8`, and `#fafafa` for the lightest section wash.
- Deep navy accent: `#031542`, used sparingly for depth in dark sections. Slate accent: `#5a7c98` for link hover. Abyss slate: `#2b4452`. Cloud chrome: `#bfc8cc` and silver haze: `#95a3ad` for diagram strokes and muted fills.
- Status colours, form feedback only: success green `#64b513` on dark ground and `#5f7c1c` on light ground; error red `#ff3c3c` on dark ground and `#812c2c` on light ground.
- Form fields on light ground: default background `#e5e5e5`, border `#676767`, hover border `#373737`, focus border `#161616`, placeholder text `#939393`.

Typography:

- Family: one neutral grotesque for headings, paragraphs, and secondary paragraphs alike, Arial and sans-serif as fallbacks.
- Heading sizes: level one 70px, level two 56px, level three 48px, level four 32px, level five 24px, level six 22px. Line-height is 1.0 for levels one to four and 1.2 for levels five and six.
- Body text: 16px with 1.4 line-height. Small text drops to 0.75rem in the narrow desktop band between 992px and 1490px, where table padding also tightens.
- Eyebrow labels are uppercase, small, and tracked out, often paired with a step number.
- Text rendering is antialiased; overscroll behaviour is disabled on the root so the page never rubber-bands past its ends.

## §2 Navigation and full-screen menu

The header is fixed at the top and transforms as the visitor scrolls. At rest it spans the full width with transparent ground; after roughly 80px of scroll it contracts into a floating pill: margins grow on all sides, corners round fully, a translucent background with backdrop blur fades in, and a hairline bottom rule appears. Every property of that contraction, margins, radii, background colour, backdrop filter, and the bottom rule's colour and opacity, transitions over 400ms with the signature curve cubic-bezier(0.65, 0.01, 0.05, 0.99). The header holds the wordmark on the left, centre links for the process and the difference plus a login link, and a start button on the right; centre links hide at tablet width.

A menu button opens a full-screen overlay menu. The overlay layers are: a dimming backdrop, several background panels that wipe in from the right with staggered timing, and a link list with seven numbered destinations, home, about, insights, questions, contact, login, and start, each labelled 01 to 07. Social links and legal links sit at the foot of the menu. Opening locks page scroll without fixing the body position, so scroll-triggered sections behind the menu do not recalculate. The menu button itself is a two-label roller: the words for menu and close roll vertically through each other while a plus icon rotates 315 degrees into a cross. Escape closes the menu, as does choosing any link. Closing fades the backdrop, slides the menu out to 120 percent of its width, rolls the labels back, and unrotates the icon.

## §3 Video hero

The first section fills the viewport. A muted, looping, inline autoplaying placeholder video covers the whole section, object-fit cover, centred at 50 percent horizontal and 50 percent vertical on desktop; a separate mobile crop anchors at 50 percent horizontal and 80 percent vertical so the subject survives the narrow frame. The video starts at opacity 0 and fades to full opacity over 400ms with ease once it can play, so the hero never flashes a half-loaded frame. A poster placeholder frame shows before playback.

Over the video sit two headline lines, set as one level-one heading split into two spans: "Clarity today" and "Longevity tomorrow", the second line offset to the right. Each character of the headline animates in with a blur reveal described in the motion table. Beneath, one supporting sentence: "Verdine decodes your body's data into clear daily actions, powered by clinician-developed, evidence-based guidance." A small chat-style card floats in the hero showing a fictional coach message with a timestamp and a daily check-in prompt, suggesting the product without showing a real interface. The hero has no scroll indicator arrow; the headline and the moving background carry the invitation.

## §4 Introduction and guidance statements

The introduction section states the product in three beats, each a short heading: "Responsive guidance that turns your data into clear, personalised daily direction", "Your always-on advisor decodes your data in real time", "Creates a custom daily action plan", and "Shows how daily actions shape your long-term health". These statements reveal character by character with a blur as the section reaches the centre of the viewport. A longer paragraph follows, explaining that longevity is measurable and trainable, that the fictional engine integrates member data in real time, and that monthly coaching with performance specialists is included. An animated line diagram placeholder plays in two segments: the first sixty percent of its frames when the hero area enters, the remainder at double speed when the introduction reaches centre screen. Under reduced motion the diagram rests on its final frame.

## §5 Five-step sticky method

The method section presents five steps as sticky cards that stack as the visitor scrolls. Each step pairs a numbered eyebrow, step 01 to step 05, a heading, a paragraph, and an animated diagram placeholder. The fictional copy for the five steps:

1. Establish, your quantified baseline. Map a full baseline through a detailed virtual intake covering history, goals, and lifestyle, then connect wearables, lab results, and supplements into one unified view.
2. Prescribe, a protocol rooted in evidence. Receive clinician-developed recommendations grounded in current research and calibrated to personal data, so every decision is precise and actionable.
3. Execute, built around your life. Habits are built into the daily schedule, with timing, dose, and frequency tailored to goals and capacity.
4. Measure, see what is moving the needle. Map habits to biomarkers and see the impact of every action, keeping what delivers results and removing what does not.
5. Refine, a protocol that evolves with you. The plan recalibrates to changes in biology and environment, adapting to travel, stress, and seasonality without starting over.

A progress element and a moving target card travel down the section as the steps pass, scrubbed to scroll position with a slight smoothing lag. A closing line under the steps notes monthly coaching sessions with performance specialists. On mobile the same five steps render as a separate stacked sequence with its own scroll-up margin animation, and only the first item of each sticky list is visible before scripting runs, so the section never shows a broken stack.

## §6 Scroll statement and banner

A large statement section carries one sentence whose characters brighten from 30 percent to full opacity, scrubbed across a short scroll range as the section passes, so reading and scrolling feel like the same gesture. Nearby, a dark banner panel with 12px corner radius tilts in three dimensions under the pointer on wide screens: rotation is capped at 3.5 degrees on each axis, perspective is 900px, a soft shadow shifts opposite the tilt, and a radial highlight follows the pointer position through two custom properties. Leaving the panel returns it flat with no shadow. The tilt transition is 250ms ease-out on transform and shadow. Below 992px the tilt is disabled entirely. A related waitlist panel shares the same dark surface, radius, and tilt treatment, with a form row for an email address on a placeholder domain and a submit button; success and error messages exist as hidden states with the status colours from the palette.

## §7 Comparison table

The difference section compares Verdine against four alternatives: concierge medicine, wearable devices, lab testing platforms, and general health assistants. Seven comparison rows cover coaching sessions, wearable connection, lab and supplement handling, habit precision, plan recalibration, daily check-in, and biomarker mapping. The Verdine column is visually primary, bordered with a 28px radius frame and a subtle gradient edge. On desktop, selecting an alternative through checkbox-style toggles expands that column while the others collapse: width, maximum width, and horizontal padding transition over 400ms with ease after a 200ms delay, while opacity moves over 200ms with ease and no delay, so columns first fade, then resize. The expanding state reverses the choreography, width first with no delay and opacity following. On mobile, a dropdown selects which alternative is shown beside Verdine, and the table wrapper fades between states over 250ms ease-in-out. Cell copy is short and factual in tone, for example monthly coaching against visit-based care, any wearable connected against a single device, seamless upload against manual entry, and daily recalibration against reactive adjustment. A heading above the table reads "The Verdine difference", with a compare label and the column names as controls.

## §8 Call to action and footer

The closing section is a full-width panel with a lazy-loaded placeholder background video, cover-fitted and centred, behind the heading "Build your roadmap to your best future" and a start button. The video loads only when it approaches the viewport, then autoplays muted and looping. The footer below carries the wordmark, links for home, about, insights, questions, contact, and press, legal links for terms, privacy, and cookie policy, social text links, and a copyright line with the year 2026 and the fictional company name. The footer reveals with parallax: its inner content starts offset by negative 25 percent vertically and settles as the footer enters, while a dark overlay fades from 70 percent opacity to clear, both scrubbed linearly to scroll. The parallax is disabled at 767px and below. A back-to-top control appears after 300px of scroll, fading in, and returns to the top over 2500ms with an ease-out cubic curve through the smooth-scroll layer.

## §8A Motion Table

Sources are labelled by trust order: CDP rendered first, then CSS-measured, then JS-literal. Rows marked untriggered were present in code but not fired during capture, usually because they need a click, hover, or a narrower viewport; they are labelled honestly rather than claimed as observed.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---------|----------------------|---------|--------------------------|--------|------------------|------------------------------|----------------|--------|
| 1 | Scroll past roughly 80px, and back | Header wrapper, centre links, brand, right cluster: margins; header overlay: background, backdrop blur, corner radii; bottom rule: colour and opacity | Full-width bar to floating pill and back | 400ms, 0ms delay, no stagger, all properties together | cubic-bezier(0.65, 0.01, 0.05, 0.99) | Scroll-position class toggle; reverses on scroll up | CSS transitions; no library needed | Pill state applies instantly | CDP rendered: twenty-four transition events at 400ms with this curve during scripted scroll |
| 2 | Comparison column selection on desktop | Alternative columns: width, maximum width, horizontal padding; column opacity | Expanded to collapsed and back | Size properties 400ms after 200ms delay; opacity 200ms, 0ms delay | ease | None; click-driven | CSS transitions; free alternative is the same CSS with a class toggle | Instant column swap | CDP rendered: fifteen events across three collapsing columns, sizes at 400ms delayed 200ms, opacity at 200ms |
| 3 | Page load, hero video can play | Hero video, opacity | 0 to 1 | 400ms, 0ms delay | ease | None | CSS transition plus a can-play listener; no library needed | Poster frame shown, video paused | CSS-measured; the fade itself was not isolated in capture |
| 4 | Load, headline in view | Hero headline characters: opacity, vertical offset, blur filter | Opacity 0, offset 6px, blur 4px, to opacity 1, offset 0, blur 0 | 1000ms, 500ms delay, 40ms stagger per character | power2.out | Triggered once when the introduction section top reaches viewport centre | GSAP with SplitText; free alternative: split characters manually and animate with the Web Animations API | Headline shown plainly at once | JS-literal; untriggered as separate events in capture |
| 5 | Introduction reaches centre | Statement heading characters: opacity, offset, blur | As row 4 | 500ms, 0ms delay, 40ms stagger | power2.out | Once, at section top centre | GSAP with SplitText; free alternative as row 4 | Shown plainly | JS-literal, untriggered in capture |
| 6 | Scroll through statement section | Statement characters, opacity | 0.3 to 1 per character | Scrubbed; 40ms stagger across characters | none, linear scrub | Scrubbed between section bottom meeting viewport bottom and 200px beyond | GSAP ScrollTrigger; free alternative: IntersectionObserver plus scroll listener computing progress | Full opacity throughout | JS-literal |
| 7 | Any split heading entering | Lines or words: vertical percent | 115 percent to 0, masked by line | 1000ms, 500ms delay, 10ms stagger | power3.out | Once, trigger top at viewport bottom | GSAP with SplitText; free alternative: overflow-hidden line wrappers with CSS transitions | Text in place immediately | JS-literal |
| 8 | Scrub heading passing centre | Words, opacity | 0.3 to 1 | 400ms nominal, 100ms stagger, scrubbed | power1.out | Scrubbed from top centre to bottom centre | GSAP ScrollTrigger; free alternative as row 6 | Full opacity | JS-literal |
| 9 | Fade-in groups entering | Children: opacity and vertical offset | Opacity 0, offset 1.5rem, to opacity 1, offset 0 | 800ms, 500ms delay, 10ms stagger | power3.out | Once, trigger top at viewport bottom | GSAP ScrollTrigger; free alternative: IntersectionObserver adding a class with CSS transitions | Visible immediately | JS-literal |
| 10 | Menu open click | Menu backdrop opacity; background panels horizontal percent; links vertical percent and rotation; fade targets opacity and offset; button labels and icon | Panels 101 percent to 0; links 140 percent and 10 degrees to 0; labels roll to negative 100 percent; icon rotates 315 degrees | Default tween 700ms; panels 575ms with 120ms stagger; links 50ms stagger starting 350ms in; fades 40ms stagger starting a further 200ms in; labels 200ms stagger | Signature curve cubic-bezier(0.65, 0.01, 0.05, 0.99) as the default ease | Scroll locked while open | GSAP timeline; free alternative: CSS transitions with per-item transition-delay | Menu appears and disappears instantly, fully usable | JS-literal; untriggered in capture because no click was scripted |
| 11 | Menu close click or Escape | Backdrop opacity, menu horizontal percent, labels, icon | Menu to 120 percent, backdrop to 0, labels and icon reset | 700ms default | Signature curve | Scroll unlocked on close | GSAP timeline; free alternative as row 10 | Instant | JS-literal, untriggered in capture |
| 12 | Scrolling the method section | Moving target card, vertical position between step centres | Step centre to next step centre, cumulative | Scrubbed with 250ms smoothing lag | none, linear | Scrubbed from first wrapper centre to last wrapper centre | GSAP ScrollTrigger; free alternative: sticky positioning with a scroll listener | Card rests at the final step | JS-literal |
| 13 | Hero diagram entering, then introduction centred | Animated diagram frames | First segment 0 to 60 percent of frames, then remainder at double speed | Frame-count based, no fixed milliseconds | Linear frame playback | Two scroll triggers, once each | Lottie player; free alternative: a static labelled diagram placeholder with a CSS stroke-draw animation | Final frame shown, no playback | JS-literal |
| 14 | Step diagrams entering | Animated diagram placeholders | Play once on entry | Frame-count based | Linear frame playback | Once per step | Lottie player; free alternative as row 13 | Final frame shown | JS-literal |
| 15 | Footer entering, above 767px | Footer inner vertical percent; dark overlay opacity | Inner negative 25 percent to 0; overlay 0.7 to 0 | Scrubbed across footer entry | linear | Scrubbed from footer top at viewport bottom to footer top at viewport top | GSAP ScrollTrigger; free alternative: scroll listener setting transform and opacity | Footer static, overlay clear | JS-literal |
| 16 | Pointer move over banner, 992px and wider | Banner rotation, shadow, highlight position | Flat to at most 3.5 degrees each axis, perspective 900px | 250ms on transform and shadow | ease-out | None | Plain script and CSS; no library needed | No tilt | CSS-measured transition with JS-literal limits; untriggered in capture |
| 17 | Accordion toggle | Accordion icon dash rotation; panel rows | Dash rotates between 0 and 90 degrees; grid rows expand | Icon 400ms; rows 600ms | cubic-bezier(0.165, 0.84, 0.44, 1) for the icon; cubic-bezier(0.77, 0, 0.175, 1) for rows | None | CSS transitions; no library needed | Instant open and close | CSS-measured, untriggered in capture |
| 18 | Dropdown open | Caret rotation | 0 to 180 degrees | 400ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition | Instant | CSS-measured, untriggered in capture |
| 19 | Image cycle change | Cycling images: opacity and visibility | Active image opacity 1 visible; previous fades out | 400ms opacity; visibility flips with matching timing | ease | None; timer or scroll driven | CSS transitions | Single static image | CSS-measured |
| 20 | Whole page scroll | Scroll position smoothing | Native position eased toward target | Lerp factor 0.15 per frame; wheel multiplier 1; touch smoothing off | Exponential approach | Continuous | Lenis; free alternative: native scrolling with scroll-behavior smooth for anchors only | Native scrolling, no smoothing | JS-literal |
| 21 | Back-to-top click | Scroll position | Current position to 0 | 2500ms | ease-out cubic | Programmatic scroll; control appears after 300px | Lenis scrollTo; free alternative: window scrollTo with smooth behaviour | Instant jump to top | JS-literal, untriggered in capture |
| 22 | Button and link hover | Background, border, and text colours | Resting to hover palette | 250ms colour transitions; some controls 200ms or 300ms | ease | None | CSS transitions | Unchanged; colour cuts are safe | CSS-measured |
| 23 | Mobile menu overlay, 991px and below | Overlay opacity and visibility | Hidden to shown | 700ms | cubic-bezier(0.5, 0.5, 0, 1) | Scroll locked while open | CSS transition | Instant | CSS-measured, untriggered in capture |
| 24 | Mobile comparison change | Table wrapper opacity | 1 to faded and back | 250ms | ease-in-out | None | CSS transition | Instant swap | CSS-measured, untriggered in capture |

Excluded from the table: consent-banner animations from a third-party script, a loading spinner keyframe at 800ms linear infinite, and a carousel preloader spin at 1000ms linear infinite. None of these belong to the page design and none should be rebuilt. Default tween settings for scripted animation are 700ms duration with the signature curve, which is why menu rows inherit those values where no override is listed.

## Responsive

Breakpoints at 1440px, 1490px, 991px, 767px, and the narrow desktop band between 992px and 1490px:

- At 1440px and wider, split-section background imagery extends to the viewport edge using a calculated offset, so panels bleed full width while text keeps its measure.
- Between 992px and 1490px, small text drops to 0.75rem and comparison table cell padding tightens to 2rem vertical and 1rem horizontal, keeping seven rows and five columns legible without horizontal scrolling.
- At 991px and below, centre navigation links hide, the menu becomes the primary navigation with its 700ms overlay fade, the comparison table switches to the dropdown selector with 250ms wrapper fades, and the banner tilt disables.
- At 767px and below, the method section swaps to its mobile stacked sequence, the footer parallax disables, the hero uses the mobile video crop anchored at 80 percent vertical, and heading sizes step down from the desktop scale while keeping the same hierarchy ratios.
- The hero headline's second line offset reduces on narrow screens so both lines fit without wrapping mid-word; character animation settings are unchanged.
- No horizontal scrolling at any width; sticky cards, the comparison table, and the menu panels are contained within the viewport.

## What does not exist

Absent by design and not to be added: pricing tables or any monetary amounts; a checkout, cart, or payment form; member dashboards, charts of real data, or login functionality beyond a placeholder link; doctor profiles with photographs or names; testimonials with real-seeming identities; before-and-after imagery; app store badges; a blog grid on the homepage beyond an insights link; chat widgets; pop-up offers or exit-intent modals; countdown timers; a cookie banner designed into the page, since consent tooling is external; carousels with autoplay outside the labelled media slots; and any medical diagnosis, treatment promise, or quantified health outcome claim. If a feature is not described here, it does not belong on the page.

## Build

Build one static page with semantic sections in the order hero, introduction, method, scroll statement, comparison, call to action, footer, plus the fixed header and full-screen menu overlay. Use GSAP with ScrollTrigger, SplitText, and CustomEase for text and scroll animation, Lenis for smooth scrolling at lerp 0.15, and a Lottie-style player for the diagram placeholders; free alternatives for each are named in the motion table and must produce the same timings. Register the signature curve once as the default ease with a 700ms default duration. Split headings only after fonts load, and re-split on width change. Videos are muted, looping, inline, with poster placeholders; the hero video fades in on can-play, and the closing video lazy-loads through an intersection observer. The comparison table is real table markup enhanced by toggles on desktop and a dropdown on mobile. All copy is the fictional text in this specification, all links point to placeholder destinations, and all media slots are labelled placeholders. Form fields use the palette's form tokens, with success and error states present but hidden.

## Verify

Confirm the following before delivery. The header contracts into a pill after about 80px of scroll with all properties moving over 400ms on the signature curve, and expands again at the top. The hero video fades in over 400ms once playable, and the headline characters blur in with 40ms stagger. The five method steps stack stickily with the moving card travelling between them, and the mobile sequence replaces them below 768px. Comparison columns collapse and expand with size changes at 400ms after a 200ms delay and opacity at 200ms, and the mobile dropdown fades the table over 250ms. The menu opens with staggered panel wipes, rolling labels, and a 315 degree icon rotation, locks scroll, and closes on Escape. The banner tilts at most 3.5 degrees on wide screens and stays flat below 992px. The footer parallax scrubs on desktop and is absent on mobile. With reduced motion, every section shows its final state immediately, diagrams rest on their last frame, and scrolling is native. With scripting disabled, all copy including the full comparison table is readable. No price, currency, phone number, real person, real company, or real medical claim appears anywhere. Keyboard focus is visible on every control, and the page has no horizontal scrollbar at 360px, 768px, 1024px, 1440px, and 1920px widths.
