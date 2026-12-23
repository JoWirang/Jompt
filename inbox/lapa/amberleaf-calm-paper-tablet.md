---
title: Amberleaf — The Calm Paper Tablet
sourceUrl: https://daylightcomputer.com/
siteType: Landing Page
author: tole
tags: tablet, e-reader, calm-tech, product, paper-display
---

# Amberleaf — The Calm Paper Tablet

## Role

You are a senior front-end designer and developer building a single-page product landing site for Amberleaf, a fictional company that makes a calm, paper-like tablet called the Leaf One. You care about warm editorial typography, generous whitespace, slow scroll-driven storytelling, and motion that feels gentle rather than flashy. Everything on the page is fictional placeholder content written for this build: the brand, the product, the people, the quotes, and the prices are all invented, and every image is a labelled placeholder box.

## Goal

Recreate the structure, mood, and interaction patterns of a long, scroll-led hardware landing page: a floating pill navigation over a warm cream canvas, a huge serif hero headline beside a product photograph, a letter-spaced manifesto statement, a sequence of full-height feature chapters (display, apps, outdoor use, eye health), a row of press-style testimonial cards, a founder letter about the company's public-benefit mission, an at-a-glance summary band, and a quiet footer with a newsletter signup. The page should feel like a printed magazine that happens to move: cream paper background, near-black green-tinted ink, one amber accent, serif display type mixed with a clean grotesque sans, and rounded cards with soft shadows. The single conversion action repeated throughout is an "Order now" pill button.

## Rules

- Build one self-contained page; no routing, no backend, no real commerce. The order button is a visual element only.
- All copy is fictional and written for this build. Do not copy real brand names, real people's names, real product names, or real testimonials.
- Every photograph or illustration is a labelled placeholder box (a soft sand-coloured rounded rectangle with a small centred caption describing the intended image). No external image URLs.
- Links are dummy anchors or .example addresses only, for example hello@amberleaf.example. Never link to a real site.
- Do not include a cookie banner, consent dialog, chat widget, or pop-up of any kind.
- Respect prefers-reduced-motion: disable the slow rotating badge, the scroll-scrubbed transforms, and all entrance fades when it is set.
- Keep the palette to the measured values in §1. Do not introduce additional accent colours.
- Motion timings must follow the §8A Motion Table. Where the table says "not recorded", choose a tasteful value yourself and do not present it as measured.

# Replica Specification

## §1 Palette and type

Measured palette (the only hex values used anywhere in this specification):

- Warm cream page background: #faf5f2 — the dominant canvas colour, also the browser theme colour.
- Ink: #18190f — a near-black with a green-olive tint, used for headlines, body text, and the dark summary band; often used at reduced opacity for secondary text.
- Amber accent: #ff9d00 — used sparingly for the rotating badge glow, small highlights, hover shadows, and the night-mode backlight illustration.
- Sand: #e8ded8 — hairline borders, placeholder boxes, card outlines, and divider rules on cream.
- White: #fff — card surfaces, the floating navigation pill, and text on dark sections.
- Pure black: #000 — used only inside soft shadows and image overlays at low opacity, never as a flat fill.

Type system, described by character rather than by name:

- Display serif: a warm, slightly flared serif with soft bracketed serifs and a bookish feel, used for the big headlines, the manifesto statement, and pull quotes. Headlines are set large and tight, roughly 56px and up on desktop, scaling fluidly with viewport width, often with one or two words per line.
- Grotesque sans: a neutral, humanist sans used for navigation, buttons, body copy, captions, and card text. Body copy sits around 16–18px with relaxed line height; small captions and eyebrow labels around 13–14px, sometimes uppercase with letter spacing.
- A wider extended sans variant appears in a few eyebrow labels and the at-a-glance band.
- Fluid type: headline and paragraph sizes scale continuously between minimum and maximum values as the viewport grows from tablet to wide desktop, rather than jumping at breakpoints. Implement with clamp().

Shape language: pill buttons with a fully rounded 1em radius relative to their font size; cards rounded at about 16px (1rem), feature tiles up to 24px (1.5rem); small chips and icon wells around 10–14px. Shadows are large, soft, and low-opacity, sometimes tinted amber on hover. Borders are 1px sand hairlines. Layout is a centred container with wide side margins on desktop; sections breathe with very large vertical padding, and several chapters are pinned or near full viewport height while their content transforms on scroll.

## Header and floating navigation

A fixed header floats above the page. On desktop it is a white pill-shaped bar with a soft shadow and backdrop blur, holding: a small wordmark logo on the left, centre links (Home, Product, FAQ), and a dark "Order now" pill button on the right. Above or attached to the pill is a slim announcement strip (the "addon") that expands in on load — for example a newsletter line reading "Newsletter · Get updates · No spam" with a Subscribe button and a small close control. The addon animates its height open shortly after load (see §8A) and can be dismissed. As the page scrolls into dark sections, the pill inverts: background darkens, logo and link colours cross-fade to cream, with colour transitions of a few hundred milliseconds. Nav links dim slightly on hover with a fast opacity transition. On mobile the pill collapses to logo, a compact cart/order button, and a menu button that opens a full-height blurred overlay panel (max about 30vw wide on large screens, full width on phones) with large stacked links and a close button in the top corner. A cart count badge ("1") may appear on the order button after it is pressed; this is decorative.

## Hero

The first viewport is cream. Top-left, a small stock line with a check mark: "✓ In stock · Ships in 3–5 business days", followed by an "Order now" pill. The headline is set in the display serif at very large size across two lines, for example "The tablet," / "re-imagined" — short, declarative, with tight leading. Under it, one sentence of sans body copy introduces the product: "Meet Leaf One. A new kind of tablet, designed for deep focus and wellbeing." A second stock line and order button repeat below the sentence. The right half (full width below the text on mobile) is a large product photograph placeholder: the tablet resting on grass, screen showing a calm floral illustration, shot in warm natural light. A circular badge with rotating text or a sun-like mark overlaps the photograph corner and turns extremely slowly and continuously (one full rotation over 80 seconds, linear, infinite — measured). The hero content fades and rises gently on load; exact entrance timing beyond the measured fades in §8A is not recorded.

## Manifesto statement

A full-height cream chapter with a single huge serif statement, set with exaggerated letter spacing so each word feels spaced out and deliberate, for example: "We refuse to accept a future where our devices are exhausting, addictive, and distracting." Words or characters reveal progressively as the reader scrolls — opacity and slight vertical movement scrubbed to scroll position, so the sentence assembles itself. A small footnote-style numeral may sit at the end of the statement. This is followed by a second spaced statement introducing the product: "Introducing Amberleaf — a healthier, more human-friendly tablet." Keep both statements centred or left-aligned in the container with very generous line height; the effect is typographic, with no imagery competing.

## Display chapter

A chapter headed by a two-line serif headline such as "The world's first full-speed paper-like display", with the words stacked one or two per line at display size. Beside or below it, a large placeholder showing the tablet screen mid-scroll with a document and a video frame, demonstrating fluid motion. Three feature columns follow, each with a small icon placeholder, a serif or medium sans title, and two lines of copy:

- "Smooth interactions" — "Scroll, zoom, turn pages — even watch video — without any lag."
- "A calm experience" — "Stay connected with yourself and what's around you."
- "For your health" — "Say goodbye to eye-strain — designed for full sunlight and nighttime."

The three columns appear twice in the scroll sequence in the reference layout (once as the chapter intro, once as a pinned summary while the product image transforms); a single well-spaced row is an acceptable simplification, but the pinned repeat is part of the character if you can manage it. Small badge icons (a "60fps" roundel, a smile, a heart) float near the product image and scale/fade in with a soft ease-out as they enter.

## Learning and creativity chapter

Headline: "A distraction-free space for learning & creativity", set in serif with the last phrase emphasised. A short paragraph explains the display technology in plain language: a new kind of screen that looks and feels like paper but refreshes fast enough for fluid work and everyday apps. Below, three tall cards with rounded corners, each topped by a placeholder image and containing a title and one line of copy:

- "Reading" — "Your new favorite reading app for books and documents."
- "Note-taking" — "Write, draw and annotate on a fast, paper-like surface."
- "Writing" — "A sacred space for focused writing without distraction."

Cards lift very slightly and their shadow deepens on hover; images cross-fade between two states on hover where a second placeholder is provided. The hover cross-fade is a measured 200ms opacity transition.

## Apps chapter

Headline: "With all the apps you need", followed by one line: "Use all your favorite apps without the distractions — it's the best of both worlds." A grid of generic app-icon placeholders (rounded squares, about 120px, soft shadow) sits inside or around a large tablet-frame placeholder. Icons scale and rotate a few degrees into place as the chapter scrolls into view, with a measured 500ms ease-out transform/opacity transition, and settle at full opacity. Under the grid, a centred serif statement about the company's vision: building a whole ecosystem of healthier, more humane devices that respect health, attention, and freedom. Do not use real app names or real logos; label each icon placeholder generically ("app icon").

## Outdoor chapter

An eyebrow label in lowercase extended sans, "outdoor computing", then a stacked serif headline with one word per line: "it's a / tablet / you / can use / outside". Copy explains reading in bright sun with the screen using sunlight as its backlight, without reflections. A wide placeholder photograph shows a person on a park bench holding the tablet, flowers on screen. Three stat/feature tiles follow in a row, each with an icon, title, and short line:

- "No eye-strain" — "Flicker-free display is easy on the eyes."
- "Extended battery" — "Days of use on a single charge."
- "Backlight optional" — "Read in direct sunlight, no backlight needed."

This chapter may sit on a slightly deeper cream or sand-tinted background to separate it from the chapters around it.

## Eye-health and night chapter

This chapter darkens. A near-black ink background section with cream text introduces the blue-light argument: a headline such as "Goodbye, blue light", a paragraph explaining that most screens emit harsh blue light that disturbs sleep rhythms even in night mode, and that this tablet does not. A placeholder illustration shows the tablet glowing warm amber in a dark room, like a campfire. Three feature rows or cards follow:

- "Better sleep" — "In sync with your circadian rhythm."
- "Flicker-free" — "PWM-free display means no eye strain."
- "Pure amber" — "Campfire spectrum with zero blue light."

The transition into darkness is handled by a fixed full-screen overlay whose opacity is scrubbed on scroll (measured 500ms opacity transition on the overlay element), so the page appears to dim into night as you scroll, then lightens again afterwards. Text colour cross-fades with the background over about 700ms on mobile widths.

## Explore links chapter

Headline: "Dive deeper into Amberleaf", with a supporting line inviting the reader to explore every section of the site. Four large link rows or cards — Product, Specs, FAQ, Support — each a full-width row with a serif label, a small arrow, and a hairline sand divider. Rows highlight on hover with a background-colour and colour transition (measured around 300–350ms) and the arrow nudges sideways. These are dummy anchors.

## Testimonials

An eyebrow or spaced serif heading, "What people are saying", above a row or masonry of white quote cards with soft shadows and 16px radius. Each card contains: a fictional person's name, a fictional role line, a short quote in serif, and a small timestamp line such as "9:02 PM · May 23, 2026". Invent four quotes in the spirit of calm technology — a founder who lets their kids use it, a designer praising its simplicity, a researcher using it for long-form reading and marking up documents, a writer calling it the device of tomorrow. Keep quotes short, warm, and clearly fictional. Cards fade/slide in on scroll with the measured slide-fade pattern (rise 10px while fading, ease-out).

## Public-benefit letter

A quiet editorial chapter: spaced serif heading "Amberleaf is a Public Benefit Co." followed by a multi-paragraph founder letter in comfortable serif or large sans, telling a story about meeting well-intentioned people in big tech, deciding the business model was the problem, and choosing a double bottom line — profit plus a public-benefit purpose, summarised in one italic line such as "To help technology and humanity live happily after." Signed with a fictional founder name and title, for example "Mara Ellison, Founder & CEO", with a small portrait placeholder. Keep the measure narrow (about 65 characters) and the leading generous; this chapter should feel like a printed letter.

## At-a-glance summary and final call to action

A dark ink band with cream text. Left: a stacked serif heading, "Leaf One at a glance". Right: a list of five short feature lines, each with a small amber or cream icon: "Fast, paper-like display", "Read, write, take notes", "Use all your apps", "Sunlight readable", "Blue-light free backlight". Below, a large cream or amber "Order now" pill with a supporting line "Ships within 3–5 business days" and a fictional price line such as "From $749, or four payments of $187." The band's background and text colours transition smoothly from the preceding cream chapter.

## Footer

Cream background, hairline sand top border. Columns: the wordmark with a one-line description ("A more caring tablet company"), a Navigation column (Home, Product, Blog, FAQ), a legal column (Privacy Policy, Terms of Service), and a newsletter block headed "Get updates" with an email input and Subscribe button. The newsletter button inverts colours on hover (measured background 300ms, colour 350ms). Bottom row: a copyright line with a fictional year and company name, a note that the company operates as a public benefit corporation, and social links as text labels. The email field is decorative; submitting shows a simple thank-you state locally, with no network call. Contact address, if shown, is hello@amberleaf.example.

## §8A Motion Table

Timings below are reconciled in this order of trust: rendered capture first, then measured stylesheet values, then script literals, then visual impression. Anything not observed is marked "not recorded" — do not invent a number for it.

| Element / trigger | Effect | Duration | Easing | Source |
| --- | --- | --- | --- | --- |
| Circular badge in hero, continuous | Full 360° rotation, infinite | 80000ms per turn | linear | Rendered capture, both viewports |
| Header announcement strip, on load | Height expands from 0 to full, fill forwards, 200ms delay | 400ms | linear (effect level) | Rendered capture |
| Nav links, hover | Opacity dim | 150ms | cubic-bezier(0.4, 0, 1, 1) | Rendered capture |
| Order pill button, hover/state | Background and text colour swap | 200ms | ease-in-out | Rendered capture |
| Order pill button, hover | Shadow deepens, opacity | 300ms | ease-out | Rendered capture + stylesheet |
| Newsletter subscribe button, hover | Background colour | 300ms | cubic-bezier(0, 0, 0.2, 1) | Rendered capture |
| Newsletter subscribe button, hover | Text colour | 350ms | cubic-bezier(0, 0, 0.2, 1) | Rendered capture |
| Header pill, scrolling into dark sections | Background, logo, and link colour cross-fade | 400ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Feature cards / link rows, hover and entrance | Transform and opacity (all properties) | 400ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| App icons, scroll into view | Scale/rotate settle, opacity to full | 500ms | cubic-bezier(0, 0, 0.2, 1) | Rendered capture |
| Night overlay, scroll | Full-screen dim layer opacity | 500ms | cubic-bezier(0, 0, 0.2, 1) | Rendered capture |
| Dark-section text, scroll | Colour cross-fade (mobile) | 700ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Card image, hover | Cross-fade between two image states | 200ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Generic fade-in utility | Opacity 0 to 1, fill forwards | 1000ms default, variable | ease-out | Stylesheet keyframes |
| Slide-fade-in utility | Rise 10px while fading in | 1000ms default, variable | ease-out | Stylesheet keyframes |
| Scale-fade-in utility | Scale 0.9 to 1 while fading in | 1000ms default, variable | ease-out | Stylesheet keyframes |
| Accordion / submenu open-close | Height slide down/up | 300ms | ease-out | Stylesheet keyframes |
| Pulsing indicator | Opacity pulse, infinite | 2000ms | cubic-bezier(0.4, 0, 0.6, 1) | Stylesheet keyframes |
| Scroll-scrubbed chapters (manifesto reveal, pinned product transforms, notification mock) | Opacity, transform, and position scrubbed to scroll; script tween literals range 100–600ms with power2/power3/expo/sine easings | not recorded as wall-clock time (scroll-driven) | power2.out / power3.out / expo.in / sine.in literals | Script literals |
| Hero entrance on load | Headline and image fade/rise | not recorded | not recorded | Not observed separately |
| Mobile menu overlay open/close | Panel fade/slide | not recorded | not recorded | Not observed separately |
| Testimonial cards entrance | Slide-fade pattern assumed from utility class | not recorded per card | ease-out | Stylesheet pattern only |

General motion character: everything is slow and soft. Colour changes take 200–700ms, entrances around a second, the badge turns almost imperceptibly. Nothing bounces; there is no spring overshoot in the measured values. Scroll-driven chapters scrub linearly with scroll position rather than playing on a timer.

## Responsive

Measured breakpoints in the stylesheet: 640px, 768px, 1024px, 1280px, 1440px, 1536px, 1920px, and 2000px, with the heaviest use at 1024px (desktop layout) and 768px (tablet). Type scales fluidly between breakpoints via clamp(), with the fluid range anchored roughly between 1024px and 1920px viewport widths. Behaviour to implement:

- Desktop (1024px and up): two-column hero, three-column feature rows, floating pill navigation with centre links, wide container margins, pinned scroll chapters.
- Tablet (768–1023px): hero stacks with image below text, feature columns become two-up or stacked, navigation pill remains but tighter.
- Mobile (below 768px, verified at 390px wide): single column throughout, headline words stack one per line, navigation collapses to logo plus order button plus menu button opening the blurred overlay, cards full width, testimonial cards stack, footer columns stack with the newsletter block first or last.
- The mobile capture showed the page as a long single column with the same chapter order; pinned scroll effects simplify to plain fades on small screens. Exact mobile pinned behaviour beyond that is not recorded — keep it simple and robust rather than replicating desktop pinning on phones.
- Images use object-cover inside their placeholder boxes with aspect ratios preserved; the hero image has a dedicated mobile crop.

## What does not exist

- No cookie banner, consent dialog, or privacy pop-up.
- No chat widget, support bubble, or live-chat launcher.
- No real checkout, cart drawer with real products, account login, or search.
- No video player chrome in the final build (a labelled placeholder stands in for any video); no autoplaying media with sound.
- No real brand names, real app logos, real people's names or photographs, or real testimonials.
- No dark-mode toggle; the dark chapters are part of the scroll story, not a theme switch.
- No pricing table with multiple tiers, comparison chart, or specification table on this page (specs live behind a dummy link).
- No blog index, article pages, or FAQ accordion content on this page; those are dummy links only. If an accordion pattern is needed for the mobile menu, use the measured 300ms height slide.

## Build

Build a single static page with semantic HTML, one stylesheet, and a small script for scroll effects. Structure: fixed header (announcement strip, pill nav, mobile overlay), main with one section per chapter in the order above, footer. Use CSS custom properties for the six palette values and the fluid type scale. Implement scroll reveals with IntersectionObserver adding a class that runs the measured fade/slide/scale keyframes; implement the manifesto word reveal and the night-dim overlay with a scroll listener mapping scroll progress to opacity/transform, throttled with requestAnimationFrame. The rotating badge is a pure CSS animation at 80000ms linear infinite, disabled under prefers-reduced-motion. Placeholder boxes are divs with the sand background, 16px radius, and a centred small caption. Buttons are pill-shaped with the measured hover transitions. No external fonts, images, or libraries are required; use local serif and sans stacks that match the described character (a warm book serif for display, a neutral grotesque for UI). Keep the whole build dependency-free so it runs from a single file or a small static folder.

## Verify

- Open the page at 1440×900 and 390×844. At desktop width the pill nav floats, the hero is two columns, and feature rows are three across; at mobile width everything stacks, the menu button opens the blurred overlay, and no horizontal scrolling occurs.
- Scroll the full page: the manifesto words assemble, the header pill inverts over dark chapters, the night overlay dims and lifts, app icons settle, and testimonial cards rise in. The badge rotates imperceptibly slowly.
- Hover every button, nav link, card, and link row; colour and shadow changes should feel soft, in the 150–400ms range, with no snapping.
- Check that only the six palette hex values from §1 appear in the stylesheet, that all copy is fictional, that every image is a labelled placeholder, and that no cookie banner or pop-up exists.
- Enable prefers-reduced-motion and reload: the badge is still, entrances are instant or simple fades, and all content is readable without scrolling effects.
- Confirm the newsletter form and order buttons perform no network requests, and that the only email address anywhere is an .example address.
