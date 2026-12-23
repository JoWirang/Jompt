---
title: Clearmere — Daily Contact Lenses on Subscription
sourceUrl: https://www.dimplecontacts.com/
siteType: Shopping & Retail
author: agot
tags: contact-lenses, subscription, ecommerce, hero-video, rotating-headline
---

# Clearmere — Daily Contact Lenses on Subscription

## Role

You are a senior front-end engineer and visual designer building a complete, self-contained marketing homepage for Clearmere, a fictional daily contact lens subscription brand. You reproduce the layout, rhythm, colour, typography, and motion described below with fictional copy and labelled placeholder media only. You do not copy any real brand, logo, photograph, review, press logo, or product packaging.

## Goal

Build one long, bright, conversion-led homepage that sells a simple idea in under ten seconds: fresh daily lenses arrive on a flexible subscription, starting with a free trial. The page must feel clinical but friendly — lots of white, one confident sky blue, soft serif-light display headlines, pill buttons, generous vertical spacing, a rotating adjective inside the hero headline, a click-to-play film block, a three-step explainer, a lens-quality section with four benefit tiles, a press strip, a reviews band, and a full footer with a newsletter form. Every call to action points at the trial. Nothing on the page requires an account, a checkout, or a real form endpoint to demonstrate.

## Rules

- Fictional everything: the brand is Clearmere, all people, reviews, press names, and statistics are invented placeholders, and all photography and video are labelled placeholder media with descriptive alt text such as "Placeholder: smiling wearer inserting a daily lens".
- No prices anywhere: describe cost only in words such as "a small tracked-delivery fee" and "one flat subscription amount with delivery included". Never write a currency symbol, a currency code, or an amount in words.
- No phone numbers. The only contact address is hello@clearmere.example (placeholder) written mid-sentence, never at the end of a sentence.
- Links are inert placeholders: use "#" for in-page actions and https://clearmere.example/trial (placeholder) style addresses mid-sentence where a destination must be shown.
- Self-contained: one HTML file with embedded CSS and JavaScript is acceptable; a small component framework is also acceptable if the result is a single page with no external assets beyond system fonts or freely licensed font files you bundle yourself.
- Motion values in section 8A are measured values, not suggestions. Implement them as written, including delays and easings, and honour the reduced-motion fallback for every row.
- Accessibility is part of the design: visible focus rings in the deep blue, alt text on every placeholder, a real button for the video play control, aria-expanded on every dropdown and accordion, and body text contrast of at least 4.5 to 1 against its background.

# Replica Specification

## §1 Palette and type

Palette, measured from the reference stylesheet and rendered page:

- Primary sky blue: #0096ff. This is the hero headline colour, the main button fill, link colour, and icon colour. It appears more than any other colour after white.
- Deep blue: #0052d2. Hover and active states, focus rings, secondary headings, and the darker end of any blue gradient.
- Ink: #313030. Body text, navigation text, and footer text on white. Rendered body colour measured as rgb(49, 48, 48) on a white rgb(255, 255, 255) background.
- White: #ffffff. Page background, card background, and text on blue.
- Mist grey: #e8e9eb. Hairline dividers, tile borders, input borders, and the press-strip background tint.
- Pale blue wash: #f0f5ff. Alternating section background behind the three-step explainer and the reviews band.
- Soft periwinkle: #ccdbff. Decorative blobs, badge backgrounds, and the rotating-word underline wash.
- Warm orange accent: #ff7101. Used sparingly, at most twice per viewport: the trial badge dot and one small "cancel anytime" check icon. Never use it for large fills.
- Muted grey text: #878b93 for captions and footer small print; #c1c4c8 for disabled states and placeholder text.

Typography:

- Display face: a light, high-contrast serif with soft terminals, used for the hero headline and section titles. Fallback stack: "Georgia", "Times New Roman", serif. Weight 300 to 400 only; never bold. The hero headline renders at 65px on a 1920px-wide viewport with line-height near 1.08 and letter-spacing near -0.01em, coloured #0096ff.
- Interface face: a rounded geometric sans in light and medium weights for navigation, buttons, labels, and body copy. Fallback stack: "Helvetica Neue", Arial, sans-serif. Body text 17px to 18px, line-height 1.55, colour #313030.
- Eyebrow labels: the sans in medium weight, 12px to 13px, uppercase, letter-spacing 0.14em, colour #0052d2.
- Buttons: sans medium, 14px to 15px, uppercase, letter-spacing 0.08em.
- Section titles: display serif, 40px to 48px on desktop, centred, ink colour, with one word or phrase optionally in #0096ff.
- Small print: sans light, 13px to 14px, #878b93.

Layout constants: content column max-width 1240px with 24px side padding on desktop and 20px on mobile; section vertical padding 96px desktop, 56px mobile; card corner radius 16px; pill button radius 999px; hairlines 1px solid #e8e9eb; soft shadow only on the video block and dropdown panels, 0 18px 48px rgba(0, 82, 210, 0.14).

## §2 Top utility bar and header

A slim utility bar sits above the header on desktop: left-aligned small text reading "The country's favourite contact lens subscription" in 13px sans, and a right-aligned region selector showing four fictional region names with a chevron. The region selector opens a dropdown panel listing the same regions, each row with a small circular flag placeholder and a tooltip that fades in beside the hovered row. The dropdown panel and its tooltip both transition all properties over 300ms with ease-in-out. The panel is white, radius 12px, shadow as above, and closes on outside click or Escape.

The main header is sticky. Left: the Clearmere wordmark in lowercase rounded sans medium, 26px, ink colour, with the dot of any letter replaced by a small #0096ff circle. Centre or right: navigation links "About", "Our Story", "Recycling", "Our Lenses", "Colour Contacts", "Reviews", and "Help", each 15px sans medium, ink, with a 2px #0096ff underline that scales in on hover. "About" and "Our Lenses" carry dropdowns whose panels transition all properties over 400ms with cubic-bezier(0.46, 0.01, 0.32, 1), sliding down 8px while fading in. Far right: a "Log in" text link and a pill button "Try Now" filled #0096ff with white uppercase text, padding 12px 26px. The header itself transitions transform over 250ms ease; when the page scrolls past the header's natural position, a compact sticky state shrinks vertical padding from 22px to 12px and fades the utility bar out over 300ms ease. A hidden skip link appears on focus with no transition.

On mobile the navigation collapses behind a hamburger at the right. The mobile drawer slides in from the right over 450ms with cubic-bezier(0.29, 0.63, 0.44, 1), covering 86 percent of the viewport width, white background, links stacked at 20px with expandable sub-menus that open and close with the same 450ms curve. A dimmed overlay fades in behind it over the same duration. The page container shifts with the drawer using the same 450ms cubic-bezier(0.29, 0.63, 0.44, 1) transition.

## §3 Hero with rotating headline

The hero is a full-width white section, minimum height roughly 88vh on desktop, with a large soft periwinkle blob and a pale blue wash shape behind the right half. A labelled placeholder photograph occupies the right 46 percent: a bright lifestyle image of a wearer, rounded corners 24px, with a small floating badge card overlapping its lower-left corner reading "10 pairs free to start" with an orange dot. The left column carries, top to bottom: an eyebrow "Daily lenses, delivered"; the display headline; a supporting line; the primary call to action; and a reassurance line.

The headline reads "Gentle daily contacts, delivered to you." with the first word rotating. The rotating word cycles through three adjectives — "Gentle", "Affordable", "High-quality" — using a letter-by-letter three-dimensional flip. Each letter is wrapped in its own inline element with transform-style preserve-3d and backface-visibility hidden. The incoming word's letters animate from opacity 0 and translateZ(-20px) rotateX(90deg), through 60 percent at opacity 1 and rotateX(-10deg), to opacity 1 and rotateX(0deg), over 400ms forwards. Letters stagger by 50ms each. The outgoing word flips away with the mirrored 400ms keyframes. A new word arrives every 3000ms. The rotating word is right-aligned inside an inline-block wrapper so the rest of the line does not jump; reserve width for the longest word. This rotation was confirmed in rendered capture: the flip-in keyframes started ten times at 400ms during a short session.

Below the headline, supporting copy in 18px sans: "No contracts, no fine print — just high-quality daily lenses on a personalised subscription you control." Then the primary pill button "Start your free trial", filled #0096ff, white text, padding 18px 38px, transitioning all properties over 300ms ease; on hover it deepens to #0052d2 and lifts 2px. Under it, a reassurance line in 14px muted grey: "Ten pairs free to start. Just cover tracked delivery. Cancel anytime." The hero text block, badge, and button reveal on load with the scroll-reveal fade described in section 8A, the button delayed by 300ms.

## §4 How the subscription works

A pale blue wash section, #f0f5ff, titled "How our subscription works?" in centred display serif, with a short centred intro line. Three cards in a row on desktop, stacked on mobile, each white, radius 16px, padding 36px, with a numbered circle in #0096ff, a small line-icon placeholder, a 22px sans-medium title, and two to three lines of body copy:

1. "Start with ten days free" — ten free pairs to get started; you only cover tracked delivery.
2. "Never run out again" — after the trial, a thirty-day supply arrives every four, six, eight, or twelve weeks, delivery included.
3. "Control your subscription" — change the schedule, pause, or cancel at any time from your account.

Cards reveal with a fade as they enter the viewport, staggered by their position. Under the cards, a centred pill button repeats "Start your free trial" in the outline style: white fill, 2px #0096ff border, blue text, filling blue with white text on hover over 300ms ease. A small text link under it reads "See how the trial works" and smooth-scrolls to the film block.

## §5 Film block

A full-bleed video section follows. The video area spans the content width edge to edge on desktop — in rendered capture it measured 1920px wide by 771px tall at a 1920px viewport, roughly a 2.5 to 1 ratio — with a labelled placeholder poster frame showing a wearer at a bathroom mirror. The video does not autoplay, is not muted by default, and does not loop; it waits paused behind a large circular play button centred on the poster, 88px diameter, white fill at 92 percent opacity, blue triangle glyph, and the word "Play" in uppercase sans beneath it. The play button transitions all properties over 300ms ease and scales to 1.06 on hover. Clicking swaps the poster for the playing video with native controls, a sound on/off toggle in the corner, and the poster fades out. While the video loads, a spinner ring rotates with a 650ms linear infinite spin animation; the spinner is a loading artefact and must never be the only motion on the page. The whole block reveals with the standard fade on scroll into view. Provide a captions track placeholder and a transcript link under the block for accessibility.

## §6 Our lenses

A white section titled "Our lenses" with the standfirst "Certified, disposable daily contacts." in display serif. Body copy explains, in fictional terms, that the lenses meet high global standards, are made locally, are free of a named class of unwanted chemicals, and that the manufacturing partner has decades of experience. Four benefit tiles sit in a row below, each with a circular pale-blue icon placeholder, a 17px sans-medium label, and one line of supporting text: "Daily lenses", "Locally made", "UV protection", and "Moisture-rich". Tiles have a 1px #e8e9eb border, radius 16px, padding 28px, and lift 4px with a soft blue shadow on hover over 300ms ease. A centred outline button "Learn more" follows. A wide placeholder photograph of lens blister packs on a blue background sits above or beside the copy, radius 24px, revealing with the standard fade.

## §7 Press strip and reviews

A mist-grey strip carries the eyebrow "Featured by" centred above a row of six fictional press wordmarks in muted grey serif and sans mixes, evenly spaced, wrapping to two rows on mobile. The wordmarks are text placeholders only, never real publication logos, and they sit at 55 percent opacity, rising to full opacity on hover over 300ms ease.

The reviews band returns to the pale blue wash. Title: "Happy Clearmere wearers" in display serif. A carousel or grid of review cards follows: each card white, radius 16px, padding 30px, five blue star glyphs, a two-to-three sentence invented review, and a fictional first name with a suburb. Show at least six reviews; on desktop a three-card view with previous and next arrow buttons and dot indicators, the dots transitioning all properties over 200ms. Slide changes cross-fade over 600ms with cubic-bezier(0.44, 0.13, 0.48, 0.87) and the incoming text block delays 300ms, matching the slideshow timing measured in the stylesheet. A centred outline button "Read all reviews" sits below. No review may claim a medical outcome; keep them about comfort, convenience, and delivery.

## §8 Footer and newsletter

The footer is white with a top hairline, four columns on desktop. Column one, "Browse": links to the fictional regional stores, "Contact Us", "Returns", "Delivery", and "Help". Column two, "Company": "Partner With Us", "Health Funds", "Student Discounts", "Blog", "Terms of Service", and "Refund Policy". Column three, "The Clearmere Digest": one line inviting sign-up for product tips and offers, an email input, and a pill submit button; input and button both transition all properties over 300ms ease-in-out, the input border turning #0096ff on focus. Column four, "Reach Out": the address hello@clearmere.example (placeholder) mid-sentence in a line such as "Write to hello@clearmere.example (placeholder) and we reply within one business day", plus text links for two social profiles. A bottom row carries "Privacy Policy" and "Terms of Use" in 13px muted grey, a copyright line with a fictional year, and a note that the page is a design demonstration with placeholder media. The footer columns stack on mobile with the newsletter first.

A region-suggestion popup may appear once per session in the lower-right corner: a white card, radius 16px, shadow, heading "Visiting from another region?", two buttons "Go to your regional store" and "Continue here", and a close cross. It slides up 16px while fading in over 400ms with cubic-bezier(0.46, 0.01, 0.32, 1) and is dismissible permanently for the session. It must never block the hero call to action.

## §8A Motion Table

Sources are ranked: rendered CDP capture first, then measured CSS, then JavaScript literals. Durations below are the rendered or stylesheet values exactly as measured. Every row needs the reduced-motion fallback in the final column.

| # | Trigger | Element and property | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---------|----------------------|-----------|----------------------------|--------|------------------|------------------------------|-------------------------|--------|
| 1 | Page load, then every 3000ms | Rotating hero word letters, opacity and transform | opacity 0, translateZ(-20px) rotateX(90deg) → 60 percent opacity 1 rotateX(-10deg) → opacity 1 rotateX(0deg) | 400ms per letter, 50ms letter stagger, 3000ms word interval | linear keyframe timing as authored | None; runs in hero only | Hand-rolled letter splitter; free alternative is plain CSS keyframes with per-letter animation-delay | Show one static adjective, no flipping | CDP: flip-in started 10 times at 400ms; CSS keyframes; JS interval and stagger literals |
| 2 | Scroll into view | Section titles, cards, tiles, video block, buttons with reveal class, opacity and visibility | visibility hidden, opacity 0 → visible, opacity 1 | Fade keyframes authored at 1000ms both-fill; rendered starts reported 0ms duration with delays of 0ms, 200ms on one section title, and 300ms on the hero button — implement the 1000ms fade and keep the 0/200/300ms delay pattern | ease-out family as authored | Reveal once when the element enters the viewport; never re-hide | Scroll-reveal library pattern; free alternative is IntersectionObserver adding a class | Elements visible immediately, no fade | CDP: fade starts on items, titles, content, video holder, buttons; CSS fade keyframes opacity 0 → 1 |
| 3 | Hover | All pill and outline buttons, background, border colour, opacity, transform | Resting fill → deepened fill, 2px lift | 300ms, no delay | ease | None | CSS transitions; no library needed | Instant colour change, no lift | CDP: background, border, and opacity transitions at 300ms ease on the banner button; CSS button transition 300ms ease |
| 4 | Hover or click | Header dropdown panels, opacity and transform | opacity 0, translateY(8px) → opacity 1, translateY(0) | 400ms | cubic-bezier(0.46, 0.01, 0.32, 1) | None | CSS transitions with a small toggle script; free alternative is details/summary styling | Panel appears instantly | CSS measured |
| 5 | Click | Mobile drawer, overlay, and page container, transform and opacity | Drawer off-canvas right → in place; overlay opacity 0 → 1 | 450ms | cubic-bezier(0.29, 0.63, 0.44, 1) | Body scroll locked while open | CSS transitions; free alternative is the native dialog element | Drawer appears instantly | CSS measured |
| 6 | Scroll past header | Sticky header, transform and padding; utility bar opacity | Tall header → compact header | Header transform 250ms; bar fade 300ms | ease | Triggered by scroll position, reverses at top | Scroll listener toggling a class; free alternative is position sticky alone | Compact state applies instantly | CSS measured; JS sticky-header scroll handler |
| 7 | Hover | Region dropdown panel and tooltip, opacity and transform | Hidden → visible beside the row | 300ms | ease-in-out | None | CSS transitions | Instant show | CSS measured |
| 8 | Click play | Film poster and play button, opacity and scale | Poster visible, button scale 1 → poster faded out, video playing; hover scale 1.06 | Button 300ms; poster fade 200ms | ease for button, ease-in for poster | None | Native video element; free alternative is any accessible custom player | No scale; poster swaps instantly | CSS measured; rendered video paused, not autoplaying, 1920 by 771 |
| 9 | Reviews carousel advance | Review slide image and text, opacity and transform | Outgoing opacity 1 → 0; incoming text delayed | Slide 800ms; text 600ms with 300ms delay; dots 200ms | cubic-bezier(0.44, 0.13, 0.48, 0.87) | None; pause auto-advance on hover or focus | Hand-rolled carousel; free alternative is scroll-snap with buttons | Instant slide change, no auto-advance | CSS slideshow timings measured |
| 10 | Focus or hover | Newsletter input and submit button, border colour and background | Mist border → blue border; button deepens | 300ms | ease-in-out | None | CSS transitions | Instant change | CSS measured |
| 11 | Session start, once | Region popup card, opacity and transform | opacity 0, translateY(16px) → opacity 1, translateY(0) | 400ms | cubic-bezier(0.46, 0.01, 0.32, 1) | Fixed corner; never covers the hero button | Small script with session storage; free alternative is a static banner | Card appears without movement | CSS scroller and popup timings measured |
| 12 | Click | Accordion rows in help or footer areas, height | Closed → open, one row at a time | 400ms class-based slide | cubic-bezier(0.46, 0.01, 0.32, 1) | Scrolls the opened row into view with a 100px offset | Script slide toggle; free alternative is details/summary | Instant open and close | CSS measured; JS accordion handler |

Notes on honesty: the loading spinner (650ms linear infinite) and any consent or chat-widget motion are artefacts of third-party tooling and are excluded from the genuine motion count. The rendered capture also showed the page taking a long time to reach a full load event because of many third-party scripts; the replica must load fast and must not reproduce that behaviour. The fade row records a real discrepancy between the authored 1000ms duration and the 0ms duration reported at animation start in capture; implement the authored fade with the captured delay pattern and verify visually.

## Responsive

Breakpoints measured in the stylesheet cluster at 1024px, 850px, 767px, and 600px. Implement: at or below 1024px, hero columns narrow and section padding drops to 72px; at or below 850px, the desktop navigation hides, the hamburger appears, the hero stacks with copy first and the placeholder photograph below at full width, and the three explainer cards stack; at or below 767px, section titles drop to 32px, the hero headline to roughly 40px, benefit tiles become two columns, and footer columns stack with the newsletter first; at or below 600px, buttons become full-width, benefit tiles become one column, review cards show one at a time, and the region popup spans the viewport width with 16px margins. The rotating headline word must never cause horizontal overflow: reserve width for the longest adjective at every size and test at 390px wide. The video block keeps its ratio with an aspect-ratio rule instead of fixed height. Tap targets are at least 44px tall.

## What does not exist

There is no checkout, cart drawer with real products, account dashboard, prescription upload flow, or payment form on this homepage, and none should be invented beyond inert placeholder links. There is no autoplay hero video; the film waits for a click. There is no dark mode, no cookie-consent banner design to copy, no live chat widget, no search overlay with real results, and no blog index. Prices, discount codes, and delivery amounts do not appear in the replica at all, even though a real store would show them. Press logos, review photographs, and packaging shots are labelled placeholders, never reproductions.

## Build

Build a single page with semantic landmarks: header, nav, main with one section per numbered part above, and footer. Use CSS custom properties for the palette so the blue, deep blue, ink, mist, wash, periwinkle, and orange values appear once. Implement the rotating headline with a small script that splits each adjective into letter spans, cycles every 3000ms, and pauses when the tab is hidden or reduced motion is preferred. Implement scroll reveals with IntersectionObserver adding a visible class once per element, applying the 0ms, 200ms, and 300ms delay pattern from the motion table. Implement dropdowns, the mobile drawer, the region popup, the accordion, and the reviews carousel with buttons, keyboard support, Escape to close, and focus return. The video uses a poster placeholder, preload set to metadata, and native controls after play is pressed. Keep total JavaScript small and dependency-free; no third-party trackers, chat widgets, or review widgets.

## Verify

Check each item before calling the page done. One: the hero headline renders near 65px on a 1920px viewport in sky blue #0096ff, and the rotating word flips letter by letter over 400ms with 50ms stagger every 3000ms. Two: scroll the full page and confirm every reveal element fades in once, with the hero button delayed about 300ms. Three: hover every button and confirm a 300ms ease transition with no layout shift. Four: open each dropdown and the mobile drawer and confirm the 400ms and 450ms curves feel distinct from the button timing. Five: click play and confirm the poster fades, the video plays with sound available, and pausing works. Six: resize through 1024px, 850px, 767px, and 600px and confirm no horizontal scrollbar, especially around the rotating word at 390px. Seven: enable reduced motion and confirm the headline is static, reveals are instant, and the carousel does not auto-advance. Eight: search the finished file for any currency symbol, currency code, phone number, or non-fictional brand name and confirm zero matches; confirm every image and the video poster are labelled placeholders with alt text. Nine: keyboard through the page and confirm visible focus, logical order, and that Escape closes every panel.
