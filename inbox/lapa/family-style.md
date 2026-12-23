---
title: Tavola Row Studio — Brands Made to Gather
sourceUrl: https://wearefamilystyle.com/
siteType: Agency & Studio
author: agot
tags: brand studio, strategy, editorial grid, video cards, spring motion
---

# Tavola Row Studio — Brands Made to Gather

## Role

You are a senior front-end designer and creative developer building a complete one-page marketing site for a fictional strategy and brand design studio. You care about small type used confidently, dense editorial cards, muted grey grounds punctuated by electric blue and signal orange, looping muted video placeholders, and short spring entrances that slide cards in from the sides. Every visible name, project, person, place, quote, and contact detail in this specification is fictional placeholder content. Build the experience described here as a self-contained page; do not copy any real studio identity, client work, photography, film, or copy from elsewhere.

## Goal

Create a long scrolling studio homepage that feels like a well-kept noticeboard crossed with a portfolio index. A compact top bar carries a home mark, an about link, a short list of recent project names, and three small icon actions. Below it, a large plain-spoken headline says the studio evolves brands for their next stage of growth, beside a live status block showing a fictional city, an open-for-business note, a ticking clock, and the current date. The body is a repeating rhythm of cards: a descriptor card explaining the studio, project cards with looping video or image placeholders and a read-more link, kind-words quote cards, and one feature card about a fictional interview. A footer closes with social text links, a copyable fictional email address, and a sign-up invitation. Motion is one system: short springs with a gentle bounce, staggered by a few hundred milliseconds, sliding elements in from the left, right, or top while fading them up from near invisibility.

## Rules

- Use only the fictional brand, projects, people, quotes, and contact details written in this prompt.
- Treat every photograph and film as a labelled media placeholder with a descriptive caption, an aspect ratio, and a tasteful gradient or pattern fill; never hotlink real client imagery.
- Write all copy in English, in a direct and warm studio voice, with no invented prices, awards, statistics, or client logos presented as fact.
- Keep body type small and exact; emphasis comes from weight, colour blocks, and card rhythm rather than oversized display type everywhere.
- Make every interactive element keyboard reachable with a visible focus state, an accessible name, and a logical tab order.
- Respect reduced-motion preferences for every animation, including springs, smooth anchor scrolling, and looping media.
- Do not add a shop, a blog index, a pricing table, a map, live chat, a cookie banner, or a social feed; none of those belong on this page.
- Contact actions may use the fictional address hello@tavolarow.example inside a sentence or button label, and that address must never be the final token of a sentence.
- The finished page must work as one self-contained build with no external accounts, keys, or private assets.

# Replica Specification

## §1 Palette and type

Use these exact colours as design tokens. Ink is #111111, pure white is #FFFFFF, the main card ground is #EAE9E8, the page ground behind cards is #EEEEEE, electric blue is #0066FF, signal orange is #FF4B15, mid grey for secondary text and hairlines is #9C9B9A, and the grey ramp continues #B2B2B0, #C9C8C6, and #DEDDDC. Supporting tints are pale lime #F0FFC4, bright green #0BEB72, lime #DAFF6D, soft green #C5E663, near-white #F3F3F3, and pale blue #80B3FF. Text selection is white #FFFFFF on blue #0067FF. Blue and orange appear as solid card grounds and small highlights with white or ink text on top; the greens and pale lime appear only as soft washes behind media placeholders and descriptor cards, never as body text. Most of the page is ink on #EAE9E8 or #EEEEEE, so the saturated cards read as punctuation.

Typography pairs a clean grotesque sans for almost everything with a semi-mono for small uppercase labels, status readouts, and card eyebrows. A free pairing in the same spirit is a neutral grotesque with a mono companion; choose licensed or freely available fonts and do not embed proprietary files. Body and card copy is 14px or 15px with 132 percent line height, commonly 21px on 15px text, and letter spacing of 0.02em. Larger card headlines and the descriptor statement sit near 20px. Small mono labels are 12px to 14px, uppercase, with letter spacing near 0.9px. The main hero headline is the one large statement on the page; set it as a fluid display size that stays readable at 390px width without horizontal overflow, weight 400 to 500, tight line height near 100 to 110 percent. Bold is weight 700 and is used sparingly for project names inside headlines and for emphasis inside quotes. Paragraph spacing inside cards is 0px, 20px, or 40px depending on card type, which creates the dense stacked rhythm.

## §2 Top bar

A slim top bar spans the width with 10px to 20px padding. On the left, a small house glyph in a rounded square acts as the home link, followed by an About link. Next, a short inline list of recent work names appears as plain text links, each prefixed by a tiny status word such as New on the most recent entry. On the right, three small icon actions sit in a row: a home icon, a person icon, and an envelope icon, each at least 44px in tap height on touch screens even though the glyphs themselves are near 17px. Activating the envelope copies the fictional email address and shows a small Copied confirmation near the bar; the confirmation fades in and out without moving layout. The bar background matches the page ground #EEEEEE with a hairline in #DEDDDC beneath it. On narrow screens the recent-work list collapses away first, leaving the home mark, About, and the icon actions.

## §3 Hero headline and status block

Below the top bar, the hero is a wide card on #EAE9E8 with 20px padding and a 6px corner radius. The headline reads We evolve brands for their next stage of growth, set large and plain, with no italic flourish. Beside or beneath it, a status block in semi-mono lists four lines: a fictional city name with a region abbreviation invented for this build, the words Open for Business, a live clock showing hours, minutes, seconds, and a meridiem marker with a time-zone label written in words, and the current weekday, day number, and year. The clock updates once per second with tabular numerals so its width never jitters. A small green dot in #0BEB72 beside Open for Business signals availability; it does not pulse under reduced motion and pulses only very gently otherwise, or not at all if that reads calmer. The hero card enters with the signature spring described in the motion table, dropping from above while fading in.

## §4 Descriptor card

The first body card is a descriptor, labelled with a small pin glyph and the word descriptor in mono. Its statement reads, in fictional wording, that Tavola Row is a strategy and design studio building brands made to gather people around them. A second paragraph explains that the studio helps growth-stage companies make their name as strong as their product, sharpening positioning and building systems that evolve early identities into distinctive brands. A Read More link with a rightward arrow closes the card. The card ground may be pale lime #F0FFC4 or the standard #EAE9E8; keep the text ink #111111 either way. This descriptor repeats once near the end of the page as a bookend, identical in wording, so the long card stream feels deliberately framed rather than endless.

## §5 Project cards

Five fictional project cards form the core of the page, interleaved with quote and feature cards. Each project card has a mono eyebrow reading Project, or New Project for the most recent, a headline combining the fictional project name with a plain-English outcome, a paragraph of two to four sentences, a Read More link with an arrow, and a media placeholder. The five fictional projects are: a developer-tools platform whose brand system had to read as one product set as it grew; a competitive team game that makes mastery creative and welcoming instead of memorisation-heavy; a personal assistant you can message and personalise to stay on top of work and life; a co-branded payment card that gives partner companies real control of the product experience; and a long-form reading platform whose identity needed tools so many teams could apply it consistently at scale. Invent short fictional names for each project inside the build and keep them consistent between the top bar list and the cards.

Media placeholders are muted, looping, inline video placeholders or still image placeholders with 6px corner radius, object-fit cover behaviour, a poster gradient in the card accent colour, and a caption naming the placeholder subject, for example a product interface placeholder or a gameplay placeholder. Videos pause when off-screen or when reduced motion is preferred, never autoplay with sound, and carry no controls beyond a pause affordance for keyboard users. Card grounds alternate between #EAE9E8, electric blue #0066FF with white text, signal orange #FF4B15 with white or ink text, and white #FFFFFF, so scrolling feels like flipping through a stack of printed cards. Headline project names may be bold; the outcome clause stays regular weight.

## §6 Kind-words quote cards

Two quote cards appear in the stream, each labelled Some kind words in mono. Each holds a fictional quote of three to five sentences praising clarity, process, and decision-making, followed by an attribution line with a fictional person name and a fictional role at one of the fictional project companies. Quotes must be invented for this build and must not paraphrase any real client. Set quote text at 15px to 20px with generous line height, and the attribution in mono at 12px to 14px in #9C9B9A or ink depending on card ground. Quote cards use white or #F3F3F3 grounds so they read as a pause between saturated project cards.

## §7 Feature card

One feature card, labelled Feature in mono, announces a fictional interview or conversation appearance. Its headline names the fictional outlet and topic in plain words, and its paragraph explains that the conversation covers brand and product design and how teams embed a clear point of view into digital products. The whole card is a link with a visible focus state, and an external-link arrow glyph signals that it leaves the page; in this fictional build it may point to a placeholder destination that never resolves to a real account, for example a profile address at press.tavolarow.example for the interview page. Keep the card visually quieter than project cards, on #EAE9E8 with ink text.

## §8 Card stream layout

Cards stack in a single column on narrow screens and form a loose two-column editorial stream on wide screens, with 10px gaps and 10px to 20px page padding. Cards have 6px corner radius, 10px to 20px internal padding, and hairline borders in #DEDDDC only where the ground would otherwise blend into the page. The stream order is: descriptor, first project, first quote, feature, second project, new project, third project, fourth project, second quote, descriptor bookend, then any remaining project cards needed to complete the five, arranged so saturated grounds never sit directly against each other. Each card enters once as it scrolls into view with the spring system in the motion table, sliding from the left, right, or top depending on its column, so the stream assembles itself as the visitor reads down.

## §9 Footer

The footer repeats the social and contact block: text links labelled with two fictional social destinations and an outward arrow, the fictional email address shown twice as a copyable control with a Copied confirmation, and a sign-up invitation reading Sign up for updates with an email field and a submit button. Submitting shows an inline thank-you message only and sends nothing anywhere. Footer text is 14px to 15px, links underline on hover, and the sign-up field uses a hairline border in #9C9B9A that darkens to ink on focus. A final line may repeat the status block city and open-for-business note in mono at 12px. Keep the footer on #EEEEEE with no giant lettering and no gradient; the page ends as quietly as it began.

## §8A Motion Table

Evidence labels are honest about origin. Rendered CDP means the timing was observed as a started animation in a rendered capture during load and scroll. JS-measured means the value was read from script literals for entrance variants and anchor scrolling. CSS-measured means the value was read from stylesheet declarations. No live-browser claim is made beyond that rendered capture, and timings for states the capture did not trigger are labelled JS-measured or CSS-measured rather than presented as observed. A single ten-second linear event in the capture is treated as a clock or media artefact and excluded from the core count. The stylesheet contains no reduced-motion block, so the reduced-motion column is a requirement for this build, not a claim about the original.

| Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Page load | Hero card transform and opacity | translateY(-150px), opacity 0.001 to resting, opacity 1 | 300ms, delay 0ms | Spring, bounce 0.2 | Plays once on load | Motion library spring, or WAAPI with a spring-like linear easing | Card visible at once | Rendered CDP |
| Page load | Top bar secondary element transform and opacity | Opacity 0.001 to 1 | 300ms, delay 200ms | Spring, bounce 0.2 | Plays once on load | Motion library spring, or WAAPI | Visible at once | Rendered CDP |
| Card enters | Left column cards transform and opacity | translateX(-150px), opacity 0.001 to resting, opacity 1 | 400ms, delay 400ms to 500ms | Spring, bounce 0.2 | Scroll-triggered per card, once | Motion library while-in-view, or IntersectionObserver with WAAPI | Cards visible at once | Rendered CDP |
| Card enters | Right column cards transform and opacity | translateX(150px), opacity 0.001 to resting, opacity 1 | 400ms, delay 400ms to 500ms | Spring, bounce 0.2 | Scroll-triggered per card, once | Motion library while-in-view, or IntersectionObserver with WAAPI | Cards visible at once | Rendered CDP |
| Card enters | Quote and feature cards opacity | Opacity 0.001 to 1 | 300ms, delay 300ms to 400ms | Spring, bounce 0.2 | Scroll-triggered per card, once | Motion library spring, or WAAPI | Visible at once | Rendered CDP |
| Card enters | Media placeholder scale and opacity | Scale 0.5, opacity 0.001 to scale 1, opacity 1 | 300ms, delay 300ms | Spring, bounce 0.2 | Scroll-triggered with its card | Motion library spring, or WAAPI | Placeholder shown at full size | JS-measured |
| Page load | Overlay or badge fade | Opacity 0.001 to 1 | 400ms, delay 0ms | cubic-bezier(0.44, 0, 0.56, 1) | Plays once on load | CSS transition, or WAAPI | Instant appearance | JS-measured |
| Anchor click | Page scroll position | Current position to target, offset 80px for the top bar | 1200ms | power2.out | Same-page anchors only | GSAP ScrollTo, or native smooth scrolling with scroll margin | Instant jump to target | JS-measured |
| Copy email | Copied confirmation opacity | 0 to 1 and back | About 300ms each way | Spring, bounce 0.2 group | None | CSS transition, or WAAPI | Text appears and clears instantly | JS-measured, untriggered in capture |
| Media in view | Video placeholder playback | Paused to playing, muted and looping | Continuous while visible | Not applicable | Pauses off-screen | Native video element, or animated gradient placeholder | Poster only, no playback | CSS-measured from markup |
| Clock tick | Status clock text | Second value increments | Every 1000ms, no transition | Not applicable | None | Interval timer, or requestAnimationFrame check | Same, text only | JS-measured |

Spring entrances in the rendered capture resolve to sampled linear easing curves with a small overshoot near the end, which is the bounce 0.2 spring made visible; implement them with a real spring where possible so the overshoot feels physical, and match the 300ms and 400ms durations and the 0ms, 200ms, 300ms, 400ms, and 500ms delay ladder exactly. Delays are per element, not a global stagger, so neighbouring cards land in a deliberate sequence rather than all at once.

## Responsive

Breakpoints cluster at 809px and 810px, 1199px and 1200px, and 1599px and 1600px. Above 1600px the card stream uses its widest measure with generous side padding. Between 1200px and 1599px the two-column stream applies with 20px page padding. Between 810px and 1199px columns narrow, card padding drops toward 10px, and the top bar recent-work list shortens. At 809px and below the stream becomes one column, the hero headline and status block stack, the recent-work list hides, and media placeholders keep their aspect ratios at full card width. The measured mobile layout at 390px by 844px shows no horizontal overflow. Test at 390px, 810px, 1200px, and 1920px widths, and confirm tap targets stay at least 44px and no card causes sideways scrolling at any of them.

## What does not exist

There is no online shop, no checkout, no pricing table, no blog, no case-study detail page in this build, no team directory with real people, no client logo wall, no map, no live chat, no cookie consent banner, no autoplay sound, and no form that transmits data. Project cards, quotes, and the feature card are placeholders and demonstrations only. Social links are plain text destinations to fictional profiles, written so they never resolve to a real account. Do not invent awards, rankings, revenue figures, or headcount claims to fill space.

## Build

Build one semantic page with a header, a main element containing hero, descriptor, project, quote, and feature cards in stream order, and a footer. Use landmarks, one top-level heading, and a heading order that never skips a level. Implement the motion system with a spring-capable animation library or WAAPI with sampled spring easings, an intersection observer for card entrances, and smooth anchor scrolling with an 80px offset. Video placeholders need poster gradients, captions, pause controls, and visibility-aware playback. The copy-email control needs clipboard access with a fallback that selects the address text, plus a polite live region announcing the copied confirmation. The clock needs tabular numerals and a one-second interval that does not shift layout. Keep media as labelled placeholder blocks with fixed aspect ratios so layout never shifts while media loads.

## Verify

Check that the header metadata matches this specification, that the palette hex values appear exactly as written, and that no real brand, person, place, price, or copied sentence appears anywhere in the build. Confirm the hero headline, status block, two descriptor cards, five projects, two quotes, one feature card, and footer sign-up are present with fictional content. Exercise the top bar links, copy-email control, every read-more link, and the sign-up form by keyboard alone. Measure the key timings against the motion table: 300ms and 400ms springs, the 0ms to 500ms delay ladder, 150px slide distances, and 1200ms anchor scrolling. Test reduced motion, 390px width with no horizontal overflow, visible focus on every control, and a clock that updates without layout shift. The page is done when it reads as a calm, card-driven brand studio site and every placeholder is honestly labelled.
