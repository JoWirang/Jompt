---
title: Amberglow — Liquid Peptide Beauty Supplements and Skincare
sourceUrl: https://www.absolutecollagen.com
siteType: Fashion & Beauty
author: agot
tags: peptide supplements, cream and yellow palette, product carousel, stats counters, subscription commerce
---

# Amberglow — Liquid Peptide Beauty Supplements and Skincare

## Role

You are a senior front-end engineer and motion designer building a single-page e-commerce homepage for a fictional beauty supplement brand. Work only from the measured values in this specification: exact hex colours, pixel sizes, millisecond durations, delays, staggers and named easings. Every timing carries a source label. Rendered capture values outrank measured stylesheet values, and measured stylesheet values outrank script literals. Anything marked not recorded must use the stated fallback, never an invented flourish. No live visual observation was available for this build, so drawer, menu and carousel states that could not be operated are labelled honestly instead of being described as seen.

## Goal

Build the homepage of Amberglow, a fictional brand selling ready-to-drink liquid peptide sachets, peptide powders, skincare and haircare on subscription. The page is a warm cream and signal-yellow commerce scroll with near-black ink text. A rotating announcement bar and countdown sit above a header with shop, gifting, science and about navigation. A full-width hero carousel carries a forty-percent-off subscription offer over a film placeholder. Below it sit a gifting banner, a product carousel with five supplement cards and prices, a party-themed feature, gift category cards, a statistics band with counting numbers, a science split section, a quiz invitation, customer story films, an ambassador feature, an awards band, a community film row, a newsletter form and a large footer. Account, bag, country-picker and menu drawers exist as overlays. All brand names, products, people, prices and copy are the fictional ones written here.

## Rules

- Fictional content only. Use the name Amberglow and the invented product names below exactly as written. Do not substitute real companies, real people, real publications or real places.
- No currency symbols and no currency codes anywhere. Every price is written in words, for example from twenty-seven pounds and nineteen pence. Percentages in visible copy are also written in words, for example forty percent off.
- Media are labelled placeholder panels, never photographs of people. Film areas are muted, inline placeholder panels with poster-colour backgrounds, preload-none behaviour and play and sound toggle buttons drawn as icons.
- Contact details are fictional. Write to hello@amberglow.example for order help and expect a reply within two working days. No telephone numbers and no postal addresses.
- Specific numbers only: pixel sizes, hex colours, millisecond durations and named easings from this specification. Do not use vague motion language in code comments or class names.
- Self-contained build: one page, no external design files and no references to source material. Carousels may use a free slider library or native scroll snapping, provided the measured transition values still hold.
- Respect prefers-reduced-motion: reduce by applying the reduced-motion column of the motion table. The measured stylesheet zeroes menu entry durations, stops the logo marquee, footer rise and statistics counting, and removes drawer transitions under that setting.
- Keyboard access: menu, account, bag, carousel controls, quiz options and form controls are real buttons or inputs. Focus rings are 2px solid #14171a offset by 3px on cream, and 2px solid #ffeb0e offset by 3px on dark fields.
- Capture status, stated plainly: rendered-motion capture succeeded on the fourth attempt using a commit-ready variant, after two document-ready attempts timed out on the mobile pass and one load attempt failed at the proxy. The successful capture recorded twelve animation events: eight 500ms linear arrow-slide animations, two 500ms ease opacity transitions on a consent dialog, and two scroll-driven footer animations. Every other timing below is measured CSS or a script literal and is labelled as such.

# Replica Specification

## §1 Palette and type

Measured palette:

- Ink: #14171a, the dominant text, header, button and footer colour, used hundreds of times in the stylesheet.
- Cream: #f5f2e0 for page fields. Pale cream: #fffdf0 for cards and raised panels. Warm white: #fffdf5 and #fffefa for the lightest surfaces.
- Signal yellow: #ffeb0e for offer badges, primary call-to-action fills and highlight bands. Pale yellow: #fff9b7 for soft highlight panels. Deep yellow accent: #a89a00 for small text on cream where signal yellow would fail contrast.
- Sand: #cdc8ad for borders, dividers and secondary panels. Stone: #e3dfc9 and #ebe9e2 for quiet backgrounds. Taupe text: #8a8575. Warm brown-grey: #37352f.
- Grey scale for utility text and disabled states: #8a8a8a, #4e4e4e, #5b5b5b, #bdbdbd, #f0f0f0 and #eeeeee.
- Sale red: #ce3e18, used sparingly for discount labels. Copper accents #b06634, #8a5029 and #73471c appear in small product and rating details.
- Radius: pills at 999px for buttons and badges, 16px on product cards, 24px on large feature panels, 8px on inputs. Section spacing defaults to 96px top and bottom on desktop.

Type:

- Primary sans: a neutral grotesque text sans, falling back to Arial, Helvetica, sans-serif. It carries navigation, product names, prices and body copy.
- Display face: a high-contrast display serif for statistics numerals, large deck headlines and quotation marks, falling back to Georgia, serif.
- Body text runs 14px to 16px with line-height 1.4 to 1.5. Small labels and eyebrows are 11px, weight 500, uppercase, letter-spacing minus 0.06px. Navigation links are 14px to 16px.
- Hero headline: large grotesque uppercase, roughly 56px to 72px on desktop and 36px to 44px on mobile, line-height 1.0, tight tracking. The exact hero size was not isolated from the utility classes; use 64px desktop and 40px mobile as the stated fallback.
- Section headings: 32px to 48px grotesque, line-height 1.1. Statistics numerals: display face at 96px on desktop with letter-spacing minus 1.44px and line-height 1.0, unit labels at 24px with letter-spacing minus 0.36px.
- Breakpoint tokens: small mobile 375px, tablet 768px, desktop 1024px, wide 1280px. The stylesheet leans heavily on the 1024px query, with 768px secondary.

## §2 Announcement bar, header and menu

A rotating announcement bar sits at the very top on an ink #14171a or signal-yellow field. Messages rotate as slides with opacity transitions of 600ms ease-in-out, measured CSS. Messages include free next-day delivery with an order-by time written in words, and a gift deadline countdown showing days, hours, minutes and seconds as two-digit groups separated by colons. The countdown updates once per second; its exact start value is campaign data and is not recorded, so seed it to three days from first load in this build.

The header below is sticky, cream #f5f2e0, and transitions transform over 300ms when it hides or returns on scroll, measured CSS, easing not stated. A newer header variant transitions background-color and color over 300ms with cubic-bezier(0.25, 0.1, 0.25, 1), and its tab underline transitions transform over the same 300ms curve. Left: a menu toggle of two lines. Centre: the Amberglow wordmark. Right: search, account and bag icon buttons, the bag showing a count in parentheses, starting at zero. Primary navigation links are Shop, Gifting, Science and About Us, each with an animated underline: on hover the underline slides through with a 500ms animation and a 100ms delay component, measured CSS; the link colour itself transitions over 200ms.

The menu is the most choreographed component on the page, all measured CSS. Desktop: the panel grows in over 800ms with cubic-bezier(0.5, 0, 0, 1), the backdrop fades over 800ms ease on entry and 800ms cubic-bezier(0.25, 0.1, 0.25, 1) on exit, panel width resizes over 550ms multiplied by the panel span with cubic-bezier(0.5, 0, 0, 1), and exit clip-path runs 800ms cubic-bezier(0.18, 0.71, 0.11, 1). Drill-in screens leave with a 250ms ease-in fade and enter over 500ms with delays of 250ms plus 20ms per item index on desktop and 150ms plus 20ms per index on the alternate pattern. The selected tab underline animates over 800ms cubic-bezier(0.5, 0, 0, 1) after a 100ms delay. The logo and utility icons fade out over 350ms ease with a 200ms delay when the menu opens, and return over 500ms cubic-bezier(0.5, 0, 0, 1) after a 440ms delay. The toggle lines translate and rotate over 500ms cubic-bezier(0.5, 0, 0, 1), with the translate delayed 140ms on close and the rotate delayed 140ms on open, so the two lines cross into an X in sequence.

Mobile menu: the surface clip-path transitions over 600ms cubic-bezier(0.5, 0, 0, 1) closing and 800ms opening, entry blocks fade and rise over 800ms with the same curve, and tabs enter over 800ms with a 30ms stagger per tab index. An older mobile menu pattern also exists in the stylesheet: the whole menu transitions all properties over 600ms cubic-bezier(0.18, 0.71, 0.11, 1), opening stretches to 1500ms with the same curve, and inner links, secondaries, hero links, products and cards transition over 500ms after a 300ms delay. Implement the newer pattern; keep the older values only as a comment. Menu content columns are Shop with Trending, Supplements, Skincare and Haircare, Gifting, Offers and By Concern; Gifting with Gift Sets, Gifts Under Thirty Pounds, Bundles and E-Gift Cards; Science with Clinical Studies, Success Stories, The Amberglow Difference, Meet the Experts, The Peptide Lab, Blog and FAQs; About Us with Our Story, Rewards, Refer a Friend, Community and Sustainability. Each column carries a short descriptive sentence under its heading, written in the fictional voice of this specification. Under reduced motion every menu entry duration and delay variable is set to zero and the toggle lines lose their transitions.

## §3 Hero carousel and offer

The hero is a full-width carousel module on a light field. Each slide pairs a film or image placeholder with an offer panel. The lead slide headline reads Up to forty percent off, with the supporting line Your glow-up starts here, a Loved by one hundred thousand plus customers badge, and two calls to action: Shop Peptides and Find Your Match. Slide changes are measured CSS keyframes at 500ms ease, fill both: the leaving media fades from opacity one to zero, the leaving inner panel translates to minus one hundred percent going forward or plus one hundred percent going backward, and the entering inner panel starts at plus or minus one hundred percent and settles at zero. Direction matters: forward and backward use mirrored keyframes. Autoplay timing for the hero carousel was not recorded; advance every six seconds as the stated fallback, pause on hover, focus and reduced motion. The hero frame is sixteen-by-nine at 768px and above, and a tall one-to-two ratio below 768px for the non-overlay variant.

Beneath the hero copy, a scrolling logo strip may appear: the track translates from zero to negative scroll distance over 30000ms linear, infinite, measured CSS, and stops entirely under reduced motion. Use fictional press names as plain text wordmarks, never real logos. Product and feature films elsewhere on the page are sixteen-by-nine on desktop and four-to-five portrait on mobile, muted and inline, with poster placeholders and small circular play and sound buttons whose colour, background and opacity transition over 200ms.

## §4 Gifting banner and product carousel

A gifting banner follows the hero: heading A gift that keeps on giving, supporting line Whatever your budget, find thoughtful gifts for the beauty lovers in your life, and two buttons, Shop Bundles and E-Gift Card. Then a section header reads Shop our award-winning peptide supplements, above a product carousel with previous and next arrow buttons, a progress bar and thumbnail indicators. Carousel controls fade with opacity and visibility over 400ms linear. The progress bar fill transitions width over 300ms. Indicator track pieces transition over a measured duration with cubic-bezier(0.83, 0, 0.17, 1) easing, and thumbs transition all properties over 300ms ease-in-out. Arrow buttons use the signature action-button motion: the arrow glyph slides through on hover over 750ms cubic-bezier(0.4, 0, 0, 1), with a keyframe that moves it to one hundred percent, hides it at the midpoint, re-enters from minus one hundred percent and settles at zero; at rest the reverse slide runs over 500ms cubic-bezier(0.6, 0, 0, 1). Rendered capture recorded eight 500ms linear arrow-slide animations on load, confirming the rest-state slide; the stylesheet easing for the same keyframes is cubic-bezier(0.6, 0, 0, 1) on the transition, so implement the keyframe at 500ms and note the rendered linear timing in a comment.

Five product cards, each with a labelled pack placeholder, badge, name, one-line benefit, servings line, star rating with review count in parentheses, and a price line written in words:

- Ocean Peptide Drink, badge Bestseller, from fourteen servings, ready-to-drink fruity sachets, visibly reduces fine lines and wrinkles, two thousand four hundred and ninety-nine reviews, from twenty-seven pounds and nineteen pence against thirty-three pounds and ninety-nine pence.
- Hydrate and Glow Peptide Powder, badge New, from fourteen servings, mixable fruity powder with electrolytes for daily hydration, one hundred and forty-eight reviews, from twenty-seven pounds and eighteen pence against thirty-three pounds and ninety-eight pence.
- Peptide Powder Pouch, badge Bestseller, twenty-eight servings, mixable neutral powder, fifty-eight reviews, from thirty-nine pounds and nineteen pence against fifty-five pounds and ninety-eight pence.
- Skin Pro Liquid Peptide, from fourteen servings, ready-to-drink tropical sachets with targeted skin actives, fifty-five reviews, from thirty pounds and seventy-nine pence against thirty-eight pounds and forty-nine pence.
- Hair Pro Liquid Peptide, from fourteen servings, ready-to-drink tropical sachets with targeted hair actives, fifty-seven reviews, same price line as Skin Pro.

Card image hover swaps to a second placeholder with a 200ms opacity transition. Card headings underline through text-decoration-color over 200ms. A sixth feature card, Hydrate, Glow, Party, carries party copy and a Try Hydrate and Glow button. Subscription framing appears in the bag drawer copy: save up to thirty percent on recurring orders, free fast delivery, a ninety-day money-back guarantee, and edit, skip or cancel anytime.

## §5 Gift categories, statistics and science

A gift section headed Christmas shopping? Sorted. offers four category cards: Gift Sets, Gifts Under Thirty Pounds, Bundles and E-Gift Cards, each a labelled placeholder with a short line and an arrow link using the 750ms hover slide. Card grid is four columns on desktop, two on tablet and a swipeable row on mobile; the exact grid gap was not isolated, so use 24px as the stated fallback.

The statistics band is headed The stats do not lie, with the subheading Results. Guaranteed. Four statistics count up when the band enters the viewport: one hundred percent saw fewer lines and wrinkles, eight thousand milligrams of peptide per dose, one hundred and thirty women over twelve weeks in the clinical study, and one hundred thousand plus happy customers. Counting is measured CSS: a registered custom property animates over 1500ms with a linear easing function sampled at eleven stops, from zero through 0.00016 at ten percent, 0.00512 at twenty, 0.03888 at thirty, 0.16384 at forty, 0.5 at fifty, 0.83616 at sixty, 0.96112 at seventy, 0.99488 at eighty, 0.99984 at ninety and one at one hundred percent, a smooth ease-in-out count. A fade-in companion animation runs with it. Under reduced motion the final number is shown at full opacity with no counting. Footnotes state the study basis in words: thirty thousand data points, thirteen clinical measurements, one hundred and thirty participants.

A science split section pairs a film placeholder with the heading The gold standard of peptide clinical trials and copy about an independent, double-blind, placebo-controlled study. A repeating marquee line reads See proof, not promises, twice across the band; its scroll duration was not recorded, so run it at 20000ms linear infinite as the stated fallback and stop it under reduced motion. A quality split follows: heading Quality. Hydrolysed. Peptides. Copy explains that once hydrolysed, peptide quality is what matters, with an Explore the Range button. Split sections are two columns on desktop with a 24px gutter and stack on mobile.

## §6 Quiz, stories, ambassador and awards

A quiz module asks Which peptide is right for me, explains that a one-minute quiz finds the right supplement, and offers a Start Quiz button. Quiz options transition all properties over 200ms on hover and selection, measured CSS. The quiz itself is a placeholder panel in this build; selecting an option highlights it with a 2px ink outline and reveals a fictional recommendation card.

Customer stories run as a carousel of portrait film placeholders, four-to-five ratio, each with a name, age written in words, product used and a short quotation. Fictional stories: Amara, age forty-two, powder supplement, loves how easy it is to mix and sees results in skin and especially hair. Karen, age fifty-one, liquid supplement, calls it another thing that keeps her face plump and loves the taste. Anna, age forty-four, liquid supplement, would never go without it. Nisha, age forty-four, liquid supplement, likes the convenience and the best skin condition she has had. Quote items transition over 500ms and navigation items fade over 300ms ease-in-out, measured CSS. A timeline variant auto-plays with a 5000ms progress slide on the active navigation item and 500ms opacity crossfades between items; navigation underlines transition width over 300ms.

An ambassador feature pairs a large labelled placeholder with the quotation game changer, a line about fitting a busy routine with nothing to measure, an attribution to a fictional presenter named Emma Hartley, Chief Glow Officer, and a Shop Emma's Favourites button. An awards band headed Not to brag but we need a bigger trophy cabinet carries award badge placeholders and a Subscribe Now button. A community row shows nine small portrait film placeholders under Follow our community. A refer-a-friend panel enters with a 900ms ease fade after a 200ms delay, measured CSS, and is fully visible with no animation under reduced motion.

## §7 Drawers, account, bag and footer

Drawers slide from the right over an overlay. Measured CSS: the overlay fades in over 500ms cubic-bezier(0.25, 0.1, 0.25, 1) and out over 800ms with the same curve, visibility flipping at the ends; the drawer panel transforms over 800ms cubic-bezier(0.18, 0.71, 0.11, 1); inner content slides with the same 800ms curve forwards. A dialog variant transitions its backdrop opacity over 800ms, tightening to 500ms when expanded. Under reduced motion drawer, backdrop and inner transitions are removed entirely.

The account drawer holds login and forgot-password forms: email, password with a show and hide toggle whose icons crossfade over 200ms, a Login button, a Create account link and a password-reset flow. The bag drawer shows an empty state, Your bag is empty, subscription savings copy, a Checkout button and a Continue Shopping link. A country picker offers seven fictionalised region choices with a Continue button. Form inputs are 48px tall with 8px radius and sand #cdc8ad borders; primary buttons are ink #14171a pills with cream text, transitioning all properties over 200ms, while the larger action buttons transition background, colour, border and opacity over 500ms cubic-bezier(0.4, 0, 0, 1), stretching to 750ms on hover, with inner text spans translating over 750ms on the same curve.

The newsletter block invites sign-up for news, special offers and first looks, with an email input, a Sign Up button, and success and error messages. The footer is ink #14171a with cream text: a header row with the wordmark, link columns headed Products, Help and Support, About and Social, a shipping-to selector, legal links for terms, privacy and cookies, and a copyright line with the year as a numeral and the fictional company name Amberglow Beauty Limited. Footer entrance is scroll-driven, measured CSS with rendered confirmation: the background fades and the inner content rises on a view timeline entering from twenty percent to fifty percent of the viewport, which rendered capture recorded as two linear animations of roughly ten and sixteen milliseconds of timeline time. Implement with a scroll-driven animation where supported and a plain 600ms ease fade-up fallback elsewhere. Under reduced motion the footer is simply present at full opacity. Mobile collapsible footer sections expand with grid-template-rows transitions: 600ms class timings closed, 800ms open, icon rotating over 400ms and its strokes over 300ms.

## §8A Motion Table

| # | Element and trigger | From to | Duration, delay, stagger | Easing | Source | Reduced motion |
|---|---|---|---|---|---|---|
| 1 | Action-button arrow at rest, page load | translate 0 to minus one hundred percent and back through hidden midpoint | 500ms | linear as rendered; cubic-bezier(0.6, 0, 0, 1) on the stylesheet transition | rendered capture, twelve events total, eight in this row | no slide, arrow static |
| 2 | Action-button arrow on hover | translate 0 to plus one hundred percent, hidden midpoint, re-enter from minus one hundred percent | 750ms | cubic-bezier(0.4, 0, 0, 1) | measured CSS | no slide |
| 3 | Consent dialog opacity | hidden to shown | 500ms | ease | rendered capture, two events | shown without fade |
| 4 | Footer background fade and inner rise on scroll entry | opacity and translateY from lowered to natural | scroll timeline, entry twenty to fifty percent of viewport; rendered as roughly 10ms and 16ms of timeline time | linear | rendered capture; measured CSS agrees | present at full opacity, no animation |
| 5 | Hero carousel slide change, forward and backward | leaving panel to plus or minus one hundred percent, entering from the opposite side, media fades out | 500ms, fill both | ease | measured CSS | instant swap, no autoplay |
| 6 | Hero logo marquee | translate 0 to negative scroll distance, infinite | 30000ms | linear | measured CSS | animation none |
| 7 | Announcement bar message rotation | opacity between messages | 600ms | ease-in-out | measured CSS | static first message |
| 8 | Header hide and return on scroll | transform up and down | 300ms | not stated | measured CSS | keep, it is positional |
| 9 | Header bar colour change and tab underline | background, colour and underline transform | 300ms | cubic-bezier(0.25, 0.1, 0.25, 1) | measured CSS | instant |
| 10 | Navigation link underline on hover | slide through | 500ms with 100ms delay component; link colour 200ms | not stated | measured CSS | underline appears instantly |
| 11 | Menu panel grow, desktop open | scaled panel to full | 800ms | cubic-bezier(0.5, 0, 0, 1) | measured CSS | duration zero |
| 12 | Menu backdrop fade | opacity 0 to 1 and back | 800ms in, 800ms out | ease in; cubic-bezier(0.25, 0.1, 0.25, 1) out | measured CSS | instant |
| 13 | Menu panel width resize between columns | width by span | 550ms times span | cubic-bezier(0.5, 0, 0, 1) | measured CSS | instant |
| 14 | Menu exit clip-path | clipped to closed | 800ms | cubic-bezier(0.18, 0.71, 0.11, 1) | measured CSS | instant |
| 15 | Menu drill screens enter and leave | fade and rise in, fade out | enter 500ms, delay 250ms plus 20ms per index; leave 250ms | ease-in on leave | measured CSS | durations and delays zero |
| 16 | Menu tab underline on entry | scaleX 0 to 1 | 800ms after 100ms delay | cubic-bezier(0.5, 0, 0, 1) | measured CSS | shown complete |
| 17 | Logo and utilities fade with menu | opacity 1 to 0 and back | out 350ms after 200ms delay; in 500ms after 440ms delay | ease out; cubic-bezier(0.5, 0, 0, 1) in | measured CSS | instant |
| 18 | Menu toggle lines to X | translate then rotate, sequenced | 500ms each, 140ms sequence delay | cubic-bezier(0.5, 0, 0, 1) | measured CSS | duration and delay zero |
| 19 | Mobile menu surface and entry blocks | clip-path open; blocks fade and rise | surface 800ms open, 600ms close; blocks 800ms; tabs 800ms with 30ms stagger | cubic-bezier(0.5, 0, 0, 1) | measured CSS | instant |
| 20 | Drawer overlay and panel | overlay opacity; panel translateX | overlay 500ms in, 800ms out; panel and inner 800ms | cubic-bezier(0.25, 0.1, 0.25, 1) overlay; cubic-bezier(0.18, 0.71, 0.11, 1) panel | measured CSS | transition none |
| 21 | Product card image hover swap | opacity between two placeholders | 200ms | not stated | measured CSS | instant swap |
| 22 | Carousel controls, progress and indicators | controls fade; progress width; thumbs | controls 400ms; progress 300ms; thumbs 300ms; track pieces cubic-bezier(0.83, 0, 0.17, 1) | linear controls; ease-in-out thumbs | measured CSS | instant |
| 23 | Statistics counting on scroll entry | custom property 0 to final value | 1500ms | eleven-stop linear easing sampled in section five | measured CSS | final value, no count |
| 24 | Story quote and timeline navigation | quote crossfade; active progress slide | quote 500ms; navigation fade 300ms; progress 5000ms | ease-in-out navigation | measured CSS | static, manual navigation only |
| 25 | Refer-a-friend panel entry | opacity 0 to 1 | 900ms after 200ms delay | ease | measured CSS | visible, no animation |
| 26 | Accordion and mobile collapsible sections | grid rows closed to open; icon rotate | closed timings 600ms, 300ms, 600ms, 600ms; open 800ms; icon 400ms, strokes 300ms | not stated | measured CSS | instant open |
| 27 | Buttons and links, base states | all properties; link colour | buttons 200ms; action buttons 500ms stretching to 750ms on hover; links 200ms | cubic-bezier(0.4, 0, 0, 1) on action buttons | measured CSS | keep short state changes |
| 28 | Film play and sound buttons | colour, background, opacity | 200ms | not stated | measured CSS | keep |
| 29 | Password visibility icons | opacity crossfade | 200ms | not stated | measured CSS | instant |
| 30 | Loader spinner, if a form submits | rotation, infinite | 1000ms | linear | measured CSS | static label instead |

Library notes: fetched script bundles contain a keen-slider class reference for the announcement rotation and requestAnimationFrame usage, but no animation-library, spring, stiffness or damping literals were found; motion is CSS-driven. Verified by script grep: one duration literal of zero and no ease arrays. The build should therefore use CSS transitions, keyframes and scroll-driven animations, with a free slider library or scroll snapping for carousels. Experiment sections fade opacity over 200ms ease-in when assigned, measured CSS; ignore that in the build and render the final variant directly.

## Responsive

At 1024px and above: four-column product and gift grids, two-column splits, 96px section spacing, statistics numerals at 96px, hero at sixteen-by-nine, desktop menu panel behaviour. Between 768px and 1023px: two-column grids, hero still sixteen-by-nine, menu switches to the mobile surface pattern, statistics numerals step down. Below 768px: hero ratio becomes one-to-two for the non-overlay variant, product carousel shows one card with a peek of the next, gift cards swipe horizontally, splits stack, footer columns become collapsible sections with the 600ms to 800ms grid-row timings, and the header keeps menu, wordmark, search, account and bag on one row. At 375px and below, headline and price lines must wrap without overflow; prices written in words are long, so allow two lines. Rendered capture on the mobile pass returned no heading measurement because the page had not finished settling, so mobile sizes above come from media queries only and are labelled as such. Hover-only behaviours, card image swap and arrow slides, must also trigger on focus and must not hide content on touch devices.

## What does not exist

- No checkout, payment form or order confirmation in this homepage build; the bag drawer is a visual state only.
- No real account system; login and reset forms validate format only and never submit anywhere.
- No live chat widget, despite a chat loader reference in the fetched markup.
- No search results page; the search control opens a placeholder panel.
- No spring physics, parallax, smooth-scroll library or canvas behaviour was found in code, and none should be invented.
- No photographs of people; every portrait and product area is a labelled placeholder panel.
- No currency symbols or codes; every amount is written in words.
- No cookie consent copy is specified beyond the dialog fade timing; if a banner is required, keep it one line with Accept and Decline buttons.

## Build

Build one self-contained page with semantic landmarks: announcement bar, sticky header with navigation, main containing hero carousel, gifting banner, product carousel, gift categories, statistics, science splits, quiz, stories, ambassador, awards, community and newsletter sections in the order specified, footer, and menu, account, bag and country-picker overlays. Use CSS custom properties for the palette, breakpoints at 768px and 1024px, keyframes for hero slides, arrow slides, marquee and statistics counting, and a registered custom property for the count where supported with a script fallback using the same 1500ms sampled easing. Carousels use scroll snapping plus buttons that scroll by one card, keeping the measured control fades and progress timings. All copy is the fictional copy in this specification, prices and percentages in words, and the only email address is the fictional one in the rules, placed mid-sentence.

## Verify

- Header fences, title, source address, site type, author and one comma-separated tag line with five tags are present.
- Hero slides change over 500ms ease with mirrored forward and backward keyframes, and autoplay pauses on hover, focus and reduced motion.
- Arrow buttons slide over 750ms cubic-bezier(0.4, 0, 0, 1) on hover and settle with the 500ms rest slide.
- Menu opens with the 800ms cubic-bezier(0.5, 0, 0, 1) panel grow, 20ms drill stagger and 140ms toggle-line sequencing; reduced motion zeroes every menu duration.
- Drawers fade their overlay in over 500ms and out over 800ms, panels sliding over 800ms cubic-bezier(0.18, 0.71, 0.11, 1).
- Statistics count over 1500ms with the eleven-stop easing and show final values under reduced motion.
- Logo marquee runs 30000ms linear infinite and stops under reduced motion.
- At 390px width there is no horizontal overflow, the hero is tall-format, cards swipe, and footer sections collapse with the measured grid-row timings.
- No currency symbols, no currency codes, no real names, no photographs of people, and the fictional email appears only mid-sentence.
