---
title: Nouria
sourceUrl: https://alma.food/
siteType: SaaS
author: tole
tags: nutrition-coach, food-tracking, cream-and-mustard, serif-display, health-app
---

# Nouria

## Role

You are a front-end developer building the marketing homepage of Nouria, a fictional AI nutrition coach and food-tracking product. The page is a warm cream and mustard marketing site with deep green text and buttons, presenting three ways to log a meal — speaking the day aloud, photographing a plate, and letting the product count nutrients automatically — followed by a diet-quality score with outcome statistics, a question-asking section with suggested questions, a scrolling row of wearable partners, member stories, a closing call to action, and a tall dark green footer with a newsletter block. A small round chat-buddy badge sits fixed above one page corner. A second view, reached from the About navigation item, records a founder letter, an advisors list, backers and partners, and a closing coach call to action above the same footer; it is described structurally only and is not built as a full page. Every other navigation item, button, field, and control is inert, because where it leads or what it submits was never verified. No prices appear anywhere, and every photograph, phone graphic, score dial, portrait, and partner logo is a labelled placeholder box.

## Goal

The site should feel like a friendly editorial health magazine that happens to sell an app: generous cream space, mustard-yellow section bands, deep green ink, white cards with extra-large corner rounding, and colourful food photography supplying the richness. Headlines are elegant, high-contrast serif at very large sizes; supporting copy, labels, buttons, and navigation are a clean grotesque sans-serif, with body text near sixteen pixels. Motion is soft and springy rather than mechanical: the navigation pill drops in quickly, hero headline lines rise with a gentle overshoot, hero controls fade in late, sections and cards reveal as they enter the viewport, the three logging modules rise and settle, and links and buttons answer hover with a short emphasis. Nothing spins, parallaxes, or bounces hard, and no element moves without a recorded timing.

## Rules

- Use only the fictional brand name, people, statistics, partners, and copy written in this prompt. Invent no further products, prices, claims, biographies, testimonials, or contact details.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, chart fills, and placeholder fills; every other visible colour is described in words only and set as a named colour word or as black or white at partial opacity, never as a new hex value.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration, delay, or easing is marked not recorded, keep that element settled in its final readable state, or change it instantly, with no invented timing.
- The question field and the newsletter email field are static outlined panels with labels. They accept no typing, submit nothing, and validate nothing, because their behaviour was never verified.
- The chat buddy is a static round badge in the page corner. It does not open, drag, speak, or animate, because its interactive behaviour was never verified.
- Every photograph, phone graphic, score dial, portrait, and partner logo is a labelled placeholder box with a flat named-colour field and a small label. No real media is loaded and no placeholder imitates photographic detail.
- The plan buttons, app buttons, research link, suggested-question chips, language control, appearance control, social links, and every footer link stay inert, because what any of them opens was never verified. Only the About item leads to the structurally described second view, and its wordmark returns to the homepage.
- Respect reduced-motion preferences: under reduced motion every entrance and reveal rests in its final visible state, hover emphasis changes instantly, and no marquee movement runs.
- No banner, consent prompt, award badge, pricing table, comparison table, or marketing overlay appears anywhere on the page. The only floating elements are the pill navigation and the static chat-buddy badge.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values were confidently measured:

- Deep cocoa ink #33140c: the most frequent measured dark value, a near-black warm brown for the darkest text accents and fine graphic detail.
- Warm paper white #fffefc: the measured page ground, an almost-white cream carrying the hero and light sections.
- Soft cream #fffdf5: a second measured cream, slightly warmer, for alternating light panels and card grounds on cream.
- Forest green #3c5627: the measured mid-dark green for buttons, emphasised links, and green graphic fields.
- Deep pine #0c331f: the darkest measured green, for the footer ground, primary button fills, and headline text on light grounds.
- Fresh lime #aadf49: the measured lime accent for score graphics, highlights, ticks, and small celebratory details.
- Pure white #fff: measured white for the brightest cards, chips, and text sitting on the deep green footer and buttons.

No other hex value was confidently measured, so every remaining visible colour is described in words only: mustard yellow for the wide section bands behind the logging modules and the closing call to action; soft pink and blush tones inside food-photography placeholders and small graphic accents; tomato red, leaf green, turmeric orange, and berry purple described in words inside the photographic placeholder fields; warm grey-brown for secondary text, hairline rules, and placeholder labels; black at partial opacity for the softest card shadows. Placeholder boxes use flat fields in the measured creams, greens, and lime, or in named mustard, blush, and warm grey, with small dark labels. The overall impression is a cream editorial page banded with mustard, inked in deep green, and dotted with lime.

Typography by character only, never by name. Headlines use an elegant high-contrast serif character at very large display sizes, with tight line height and a slightly condensed feel in the biggest statements; the wordmark shares this serif character at a modest size. Supporting paragraphs, navigation links, buttons, chips, labels, statistics captions, testimonial text, and footer links use a clean grotesque sans-serif character, plain and unfussy, with body copy near sixteen pixels and small labels a step below. Statistic numerals are large and serif, so numbers feel editorial rather than dashboard-like. Buttons and chips use medium-weight sans-serif, sentence case, never letterspaced capitals. Nothing on the page is set in a monospace, script, or rounded display face.

## Floating pill navigation

A single pill-shaped navigation bar floats centred above the hero, detached from the top edge with cream space around it, its corners fully round. Inside, from left to right: the serif wordmark "Nouria", then three plain sans-serif links — About, Resources, Pricing — then a deep green pill button labelled "Get your plan" with white text. The pill ground is white or warm paper white with a soft shadow, so it reads as a floating object over both cream and mustard as the page scrolls. The bar stays visible while scrolling. On entry it drops a short distance into place while fading in, using the recorded navigation timing in the motion table. Links answer hover with a short background emphasis; the plan button answers hover with the recorded button emphasis. Only About leads anywhere, to the second view described later; Resources, Pricing, and the plan button are inert.

## Hero

The hero sits on warm paper white with generous top padding below the floating navigation. A very large serif headline reads "Eat well, without the spreadsheet." across two or three lines, set in deep pine with one word or phrase optionally warmed by the mustard described in words. Beneath it, a single supporting sentence in grotesque sans-serif explains the product in plain terms: a coach that listens to what you ate, looks at your plate, and quietly keeps score of how well the day is going. Below the sentence sit two buttons side by side: the deep green pill "Get your plan" and a lighter outlined pill labelled "Get the app". Under the buttons runs a proof line in small sans-serif: a row of five small stars described in words, the fictional rating "4.8", and the fictional count "2.4 million meals logged". The lower half of the hero is a wide food photograph placeholder with extra-large rounded corners, labelled as an overhead table of colourful bowls, greens, grains, and citrus; smaller phone-graphic placeholders may overlap its edge, showing a meal summary card. Headline lines rise on load with the recorded overshoot easing; the buttons and proof line fade in afterwards at their recorded delays. Nothing in the hero autoplays, rotates, or counts up.

## Logging modules

A mustard-yellow band carries the logging section. Its serif heading reads "Logging, minus the logging." with a short supporting line about telling the coach what happened instead of searching a database. Below, three white cards stand in a row, each with extra-large rounding, a photographic or phone-graphic placeholder at its top, a small sans-serif label, a serif card title, and two or three lines of plain copy. The first card covers speaking the day: say what you ate in one sentence and the coach writes it down. The second covers photographing a plate: one picture is enough for the coach to recognise the meal. The third covers automatic counting: fictional "84 nutrients" are tallied without the member touching a form. The cards are tappable in character — they present as selectable modules — but in the build they stay inert, because what selecting one opens was never verified. Beneath the row runs a three-step progress track: three labelled steps with a connecting line and small markers, resting in a partly filled state. When the section enters the viewport the track fill runs once across the steps at the recorded linear timing in the motion table, then rests full; it does not loop. The three cards enter with the recorded rise-and-scale timing and a gentle stagger inside the recorded delay range.

## Diet-quality score

Back on cream, this section pairs a score dial graphic with outcome statistics. The serif heading reads "Quality, not just calories" and the supporting copy explains that the coach grades the overall pattern of eating rather than only counting energy. On one side sits a large dial placeholder: a round gauge labelled as the diet-quality score, its arc described in lime and deep green, with a large fictional score numeral at its centre. On the other side, three statistic cards stack or stand in a row, each with a large serif numeral and a small caption: fictional outcomes such as "31% more fibre within eight weeks", "2.1 extra vegetable servings a day", and "68% of members still logging after ninety days", each captioned as coming from a fictional twelve-week member study. Beneath the statistics sits a plain text link, "Read the research", which is inert. Below or beside the statistics, an advisor quotation card carries a short fictional quote about patterns beating perfection, attributed to a fictional advisor name and role, for example "Dr. Lena Marlowe, nutrition scientist". The dial does not sweep, the numerals do not count up, and no bar shimmers; every figure rests in its final state, because those behaviours were never verified.

## Ask the coach

A light section headed "Know what to eat next" in large serif, with one supporting line inviting the member to ask about a meal, a craving, or a restaurant menu. Four suggested-question chips wrap in a row above a wide rounded field: fictional questions such as "What should I add to this lunch?", "Is this snack actually filling?", "What is a better breakfast for training days?", and "How do I order well at a noodle bar?". The chips are fully round, white or soft cream with a hairline outline and small sans-serif text. The field beneath is a wide, extra-large-rounded outlined panel with the static placeholder-style label "Ask about a meal, a menu, or a craving" and a small round send-style button shape at its right edge. The whole composer is inert: chips do not fill the field, the field accepts no typing, and the send shape sends nothing. No answer, typing indicator, or chat transcript appears anywhere in this section.

## Wearable partners

A section headed "Works with what you already wear" in serif, with a short line explaining that sleep, activity, and recovery data can sit beside the food log. Below the heading, horizontal marquee rows carry partner name chips: fictional wearable and health-platform names such as "Pulseband", "Orbit Watch", "Stride Ring", "Tempo Fit", "Halo Health", and "Northloop", each name set in plain sans-serif inside a white rounded chip or shown as a labelled logo placeholder, repeated in duplicated sets so the row can loop. In the build the rows may drift slowly only if a recorded timing covers them; no marquee timing was recorded, so the rows rest still, fully readable, with the duplicated sets visible as a static strip. No partner chip links anywhere, and no real brand name, logo, or trademark appears.

## Member stories

A mustard or cream band headed "Members say it better" in large serif. Six testimonial cards form a horizontal strip, shown in duplicated sets so the strip reads as a loop, each card white with extra-large rounding, a small portrait placeholder or initials disc at its top, two or three lines of fictional member words in sans-serif, and an attribution line with fictional initials and a source label such as "M. R., member since spring" or "J. T., via the app store". The stories stay concrete and modest: remembering lunch without typing, a coach that noticed missing protein, a score that improved before the scale moved, restaurant orders that stopped feeling like exams, a streak kept through a holiday, and a breakfast that finally sticks. The strip does not auto-scroll, drag, or paginate in the build, because no such behaviour or timing was verified; all six cards rest readable, wrapping or overflowing as a calm static row. No star ratings, verified badges, or dates appear on the cards beyond the attribution line.

## Closing call to action

A final mustard band repeats the invitation. A large serif heading reads "Your next meal is a good place to start." with one supporting sentence, the deep green pill button "Get your plan" centred beneath it, and the same proof line as the hero — five small stars described in words, the fictional "4.8" rating, and "2.4 million meals logged". The band is otherwise empty: no pricing, no countdown, no email field, no app-store badges. The button is inert. This band sits directly above the footer with no gap of cream between them, so the mustard hands over to deep green in one clean horizontal edge.

## Footer

The footer is a tall deep pine panel with white and cream text. At its left, the serif wordmark "Nouria" sits above four link columns headed Explore, Support, Legal, and a fourth column of company links; column links include About, Resources, Pricing, Help, Contact, Terms, and similar plain labels, all inert. Social links labelled Instagram and LinkedIn appear as plain text links, inert, with no icons drawn from any real brand. At the right of the footer sits the newsletter block headed "Join the newsletter" in serif, one supporting line about a short weekly letter on eating well, a static outlined email panel labelled "Email address", and a lime or white pill button labelled "Submit"; the panel accepts no typing and the button submits nothing. Below the columns run two small controls: a language control listing fictional options such as English, Deutsch, and Français as plain text, and an appearance control with light and dark options shown as small radio-style shapes; both are inert and change nothing. The bottom line carries a fictional copyright notice, "© 2026 Nouria", and a contact address on a reserved example domain, hello@nouria.example. No address, phone number, registration number, or real contact detail appears.

## Chat-buddy badge

A small round badge sits fixed above one bottom corner of the viewport, overlapping the page edge, in lime or deep green with a simple smiling-face or leaf mark described in words. It is present from load and stays in place while scrolling. It does not open a panel, follow the pointer, drag, bounce, pulse, or show a notification count, because none of that behaviour was verified. It carries no label text and no unread indicator.

## About second view

Reached only from the About navigation item, and returning home from its wordmark. It opens with the same floating pill navigation, then a large serif headline about feeding people well without turning food into homework, a supporting line, the plan button, and the same proof line. Below sits a founder letter: several paragraphs of fictional letter copy beside a portrait placeholder labelled as the founder, signed with a fictional founder name. Then an advisors list of six fictional people, each with a name and a role such as nutrition scientist, behavioural researcher, chef, clinician, data lead, and community lead, presented as a plain list with small portrait placeholders. Then a backers and partners block naming fictional supporters as plain text chips. The view closes with a coach call to action repeating the plan button above the same dark green footer. This view is recorded structurally: build it as a simple stacked page reusing the homepage navigation, palette, type, and footer, with the letter, advisor list, and backer chips in the order given, and no motion beyond the navigation entrance already recorded.

## §8A Motion Table

Rendered capture at desktop and mobile widths confirmed the timings below; where capture and measured stylesheet values agree, one value is given. Durations and delays are exact recorded values, never rounded impressions.

| # | Animation | Trigger | Element | Duration | Delay | Easing |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Navigation pill entrance drop and fade | Page load | Floating pill navigation | 280ms | 0ms | cubic-bezier(0.23, 1, 0.32, 1) |
| 2 | Hero headline line rise | Page load | Hero headline lines, staggered | 900ms | 150ms and 300ms | cubic-bezier(0.34, 1.05, 0.64, 1) |
| 3 | Hero call-to-action fade | Page load | Hero plan button | 700ms | 750ms | ease |
| 4 | Hero proof-line fade | Page load | Rating and meals-logged proof line | 700ms | 100ms | ease |
| 5 | Logging module entrance rise and scale | Section enters viewport | Three logging cards, staggered | 700ms | 900ms, 1020ms, and 1140ms | cubic-bezier(0.34, 1.05, 0.64, 1) |
| 6 | Progress-track fill | Section enters viewport | Three-step track fill, runs once, rests full | 4200ms | 0ms | linear |
| 7 | Section and card reveal | Scroll into view | Headings, leads, quotation, composer, and marked cards | transform 800ms, opacity 600ms | 0ms to 120ms observed; wider per-element delays up to 1140ms measured in stylesheet | transform cubic-bezier(0.34, 1.05, 0.64, 1), opacity ease |
| 8 | Navigation and button hover emphasis | Hover | Navigation links and plan buttons: background, shadow, transform, opacity | 180ms | 0ms | ease |
| 9 | Logging card hover shift | Hover, desktop width | Three logging cards, small translate | 420ms | 0ms | cubic-bezier(0.34, 1.05, 0.64, 1) |
| 10 | Mobile menu overlay entrance | Menu button tap, mobile width | Folded navigation overlay | 200ms | 0ms | ease |

Everything not listed rests still: the wearable partner strip, testimonial strip, score dial, statistic numerals, question chips, chat-buddy badge, and footer controls have no recorded motion timing, so their movement is not recorded and must not be invented. Reduced-motion preferences rest every listed animation in its final visible state.

## Responsive

Only two viewport widths were captured for this specification: a desktop width of 1440 by 900 and a mobile width of 390 by 844. At the desktop width the layout is the centred column described above: three logging cards in a row, statistic cards beside the dial, testimonial cards in a horizontal strip, and footer columns at the left with the newsletter block at the right. At the mobile width the pill navigation compacts to the wordmark and plan button with the section links folded behind a menu button whose overlay enters at the recorded mobile-menu timing, the hero headline steps down but stays serif and large, the three logging cards stack vertically, the dial sits above the statistics, question chips wrap onto several lines, marquee rows keep their horizontal strip character, testimonial cards stack or scroll as a single column of readable cards, and the footer columns wrap with the newsletter block below them. Behaviour at widths between or beyond the two captured sizes was not verified; interpolate conservatively, keeping every card readable, every button tappable, and no text overlapping the floating navigation or the chat-buddy badge. Hover emphasis applies only where a pointer can hover; on touch widths nothing depends on hover to be read or reached.

## What does not exist

- No pricing figures, pricing table, plan comparison, discount, trial countdown, or checkout anywhere on the page, even though a Pricing link sits in the navigation.
- No press-logo strip, award badge, or "as seen in" row.
- No frequently-asked-questions accordion, expandable row, or disclosure widget; the question section is a static composer only.
- No working form: the question field, newsletter email panel, language control, and appearance control accept no input and change nothing.
- No chat window, typing indicator, message transcript, or draggable buddy; only the static corner badge.
- No video, audio, embedded frame, map, or live data of any kind.
- No cookie banner, consent prompt, or marketing overlay of any kind.
- No real brand name, partner logo, portrait, photograph, statistic, testimonial, advisor, founder, or contact detail; every name, number, and story in this prompt is fictional, and the only contact address uses a reserved example domain.
- No account creation, sign-in, dashboard, meal log, or score history; the page is a marketing homepage with one structural second view.
- No auto-advancing carousel, counting numerals, sweeping dial, or scrolling marquee timing; the only long fill is the recorded progress-track fill, and anything without a recorded timing rests still.

## Build

Build a single self-contained page, homepage first, in the exact section order given: floating pill navigation, hero, logging modules on mustard, diet-quality score, ask-the-coach composer, wearable partners, member stories, closing call to action on mustard, dark green footer, and the fixed chat-buddy badge. Reuse the same navigation and footer for the structural About view. Use only the seven measured hex values; every other colour is a named colour word or black or white at partial opacity. Set headlines in an elegant high-contrast serif character and everything else in a clean grotesque sans-serif character, chosen by character only. Every photograph, phone graphic, dial, portrait, and logo is a labelled placeholder box with a flat field and a small label. Implement exactly the motions in the motion table at their recorded durations, delays, and easings, triggered as recorded; everything else rests in its final readable state. Keep all copy exactly as written in this prompt, including the fictional statistics, questions, testimonials, and attributions. Honour reduced-motion preferences by resting every animated element in its final state.

## Verify

Check the finished page against this prompt section by section: the pill navigation floats centred with wordmark, three links, and plan button; the hero carries the serif headline, supporting line, two buttons, proof line, and wide photographic placeholder; the mustard logging band holds three cards above a static three-step track; the score section pairs the dial placeholder with three statistic cards, the research link, and the advisor quotation; the question section shows four chips above an inert rounded field; wearable partner chips rest as a readable strip; six testimonial cards rest readable in duplicated sets; the closing mustard band repeats the plan button and proof line; the deep green footer holds four link columns, social labels, the newsletter block with inert email panel, language and appearance controls, the copyright line, and the example-domain contact. Confirm only the seven measured hex values appear, no proprietary font is named, no price appears, no banner or overlay appears, the chat badge is static, and every motion matches the motion table with nothing invented where a value is marked not recorded. Confirm the About view stacks navigation, headline, founder letter, six advisors, backers, closing call to action, and footer in that order, and that its wordmark returns home.
