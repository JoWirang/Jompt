---
title: Noctara — Astrology and Personality in One Chart
sourceUrl: https://mirror-hq.com/
siteType: Mobile App
author: tole
tags: astrology app, birth chart, personality profile, compatibility, dark interface
---

# Noctara — Astrology and Personality in One Chart

## Role

You are a senior front-end engineer and visual designer rebuilding a single marketing homepage for a fictional mobile app called Noctara. The app reads a person's birth chart alongside several personality frameworks and presents the result as one combined profile, with a daily reading, written reports, a daily question ritual for two people, an assistant that answers questions about the profile, and compatibility comparisons between any two people. You work from this specification alone. You do not fetch, copy, or imitate any real company's branding, name, logo, wordmark, app-store listing, ratings, copy, photography, or legal text. Every name and figure in the build is invented or a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static treatment instead and leave the timing unclaimed.

## Goal

Build one self-contained homepage that feels like a quiet night sky rendered as a product page: a near-black page, warm cream text, muted grey secondary copy, a soft sky-blue accent in the hero eyebrow, and gentle pastel tints across cards, decorative orbs, and a scrolling strip of framework names. The page opens with a slim header and a pill-shaped download button, then a full-height hero with a very large plain-sans headline, a supporting paragraph, a cream call-to-action button, a platform line, a star-rating line, and a tall phone-shaped placeholder panel. Below the hero the page walks through daily-reading cards, a three-step explanation, a depth section, numbered reports, a two-person daily-question ritual, an ask-the-engine section, compatibility, a scrolling strip of framework names, a free-guides index, five visible questions and answers, a final call to action, a sticky bottom bar, and a large footer. The mood is calm and nocturnal: big plain type, flat dark panels, rounded rectangles, generous spacing, and slow ambient motion; nothing bounces or gates the page.

## Rules

- Fictionalise everything: the brand is Noctara. Do not name any real app, company, app store, operating system, personality-framework brand, social platform, or person. Generic words such as "birth chart", "natal chart", "transits", "moon phase", "four-letter type code", "nine-point temperament model", "five-trait model", "behaviour-style grid", "energy-type chart", "numerology", and the traditional names of the twelve zodiac signs are fine.
- One page only: the app homepage. Do not build a zodiac-sign page, a type page, a compatibility page, a horoscope page, an insights or articles index, a creators page, or any legal page. Footer and guide links are inert placeholders, not routes to further pages.
- No cookie or consent banner of any kind, in any language. No announcement bar. No intro loader, splash screen, percentage counter, or enter gate: the page loads straight into the header and hero.
- No real photography, logos, wordmark artwork, or app screenshots. The header and footer brand marks are set as text in the page's own type. The hero background, the phone panel, and every section image are labelled placeholder media boxes. Never hotlink an image and never embed an external video; there is no video, canvas, or iframe anywhere on the page.
- All links are inert placeholders pointing at example destinations such as `https://noctara.example/` paths or `#` anchors within the page. Contact details, if any are shown, use `.example` domains only, for example `hello@noctara.example`.
- There is no form anywhere on the page: no email capture, no birth-data entry, no sign-up flow, no search box. Buttons are presentational links to example destinations and must not open a store, start a download, or collect data.
- Use only the measured hex values listed in §1 for brand colour, plus the pastel tints that are described in words there because they are carried as approximations, not as measured values. Do not invent additional brand hexes and present them as measured; secondary tones may be derived by opacity over the listed colours.
- Typography is described by character, not by proprietary family name: a plain, neutral, humanist sans throughout, from system or open font stacks, with weight and size doing all the hierarchy work.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or uses an obviously generic treatment; do not fabricate millisecond values for it.
- Respect `prefers-reduced-motion`: with it set, the orbs, star field, and framework strip stop moving, entrance and reveal motion does not run, and all content is simply visible and still.
- Keep the page accessible: semantic landmarks, a logical heading order with exactly one `h1` (the hero headline), visible focus states on every link and button, sufficient contrast for cream body text on the near-black ground, decorative orbs and stars hidden from assistive technology, duplicated strip content hidden from assistive technology, and placeholder panels that announce what they stand in for.
- The build is a single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript only where the Motion Table requires it. No frameworks, no external requests, no analytics, no tracking pixels.

# Replica Specification

## §1 Palette and type

Measured palette — use these values and no other brand hexes:

- Near-black blue-tinted ground `#050507` — the page base and the hero background field, the darkest tone on the page.
- Soft black `#0a0a0a` — raised dark surfaces, the header field, and dark text wherever it sits on a cream panel or button.
- Lifted charcoal `#1a1a1a` — card and panel fills that need to separate gently from the page ground, and hairline edges on dark ground.
- Warm cream `#e6e4d7` — the dominant light tone: headings, primary body text, the main call-to-action buttons, and the one light panel treatment. It is a warm off-white, never a stark white.
- Slightly deeper cream `#dcdac9` — secondary light surfaces and quieter text on dark ground where full cream would be too bright.
- Soft sky blue `#91e6fb` — the hero eyebrow accent and small luminous details; use it sparingly, never as a large flat field behind body text.
- Muted lavender `#b48cde` — one of the pastel accents carried by the decorative orbs, report-card tints, and framework strip.

Further pastel tints were observed in the report cards, the orbs, and the framework strip — a pale pink, a pale mint green, a pale warm yellow, and a paler blue — and are described in words only in this specification. Choose soft, desaturated approximations of those four tints by eye so they sit comfortably beside the sky blue and lavender above, define them once as clearly commented approximations, and never present them as measured values. Muted grey secondary text is likewise described in words: a mid grey, clearly dimmer than the deeper cream, used for captions, platform lines, and footer links. Everything else is near-black, charcoal, cream, or one of the pastel tints. Panels are flat colour with no gradients worth mentioning beyond a gentle fade at the hero's bottom edge, no heavy shadows, and rounded corners throughout: measured corner radii cluster around 20px and 24px for cards and panels, with fully pill-shaped buttons at a 100px radius and circular orbs.

Typography, by character:

- Hero headline: a plain neutral sans at a very large fluid size, measured as a clamp from 3rem up to 5.5rem scaling with viewport width, tight line-height around 1.05, slightly tight letter-spacing, cream on near-black. It is the page's single `h1`, set across two or three lines.
- Section headings: the same plain sans at a large fluid size, measured as a clamp from 2rem up to 3.25rem, tight line-height around 1.15, cream, sentence case with a closing full stop as a stylistic habit.
- Hero supporting paragraph: a slightly enlarged body size, measured as a clamp from 1.05rem up to 1.25rem, line-height around 1.65, in deeper cream or muted grey.
- Body text: the plain sans at roughly 0.9rem to 1.15rem depending on emphasis, line-height around 1.65 to 1.75 for paragraphs, cream for primary copy and muted grey for secondary copy. Sentences are short, direct, and warm rather than mystical.
- Eyebrow labels: small uppercase labels around 0.7rem to 0.85rem with wide letter-spacing, measured up to 0.2em, in sky blue in the hero and in muted grey or a pastel tint in later sections. Every major section opens with one.
- Card titles and step headings: the plain sans at a medium-large size, semibold, cream, with descriptions beneath in smaller muted text.
- Numbers: report numbers and step numbers set in the plain sans as quiet indices, sometimes large and dimmed, never as icons.
- Buttons: medium-weight sans labels, dark text on cream for the primary call to action, cream text on a dark pill for the header download button.

Layout rhythm: a wide content column with modest side margins, sections separated by large vertical padding, and a strong left-aligned grid broken by the full-bleed hero, the framework strip, and the footer. Card groups sit in rows of three on desktop. The reports section pairs one wide featured card with a grid of six. The footer spreads several link columns across the width. Nothing is centred except the final call to action and the sticky bottom bar, which read as centred statements.

## §2 Header

At the very top, a slim bar on the near-black ground carrying two elements only: the brand on the left, set as the word "Noctara" in the plain sans at a modest semibold size with a small circular mark beside it drawn as a simple ring or disc in cream or sky blue, and a pill-shaped "Download" button on the right, cream text on a dark fill or dark text on cream, with a hairline edge. There is no navigation menu, no menu button, and no list of section links in the header. The bar sits as an ordinary header at the top of the document; it does not need to stick, shrink, or change background on scroll, and no such behaviour is claimed for it. The download button is an inert placeholder link to an example destination. 
## §3 Hero

Directly beneath the header, a full-height hero section on the near-black ground, measured at a minimum height of the full viewport on wide screens and about 85 percent of the viewport height on narrow screens. The background is a dark photographic field in the reference; in the build it is a static near-black panel, optionally captioned as a placeholder for a night-sky photograph, with a gentle fade element at the bottom edge dissolving into the page ground. Three large, soft, circular orbs in pastel tints — lavender, sky blue, and pale pink described in words — float as empty decorative shapes behind the content, blurred or low-opacity so they read as ambient glow rather than objects. A faint star field of tiny dots sits over the background. Both the orbs and the star field are decorative and hidden from assistive technology; their motion, where recorded, is specified in §8A.

The hero content, in order: an eyebrow line in small uppercase sky-blue letters naming the app's three ingredients along the lines of "Astrology, psychology, and a reading engine"; the `h1` headline in the very large plain sans, paraphrased along the lines of "You are not quite who you think you are."; a supporting paragraph in the enlarged body size, paraphrased to say that the natal chart is only the beginning, that the app maps the reader across more than ten personality frameworks at once, and that its reading engine surfaces what any single framework on its own cannot show; a prominent cream pill button with dark text along the lines of "Get your chart free"; a quiet platform line beneath it paraphrased to say the app is free on phones and needs no account to begin; and a rating line carrying invented figures, along the lines of a 4.6-star average from more than 2,400 ratings on its phone storefront listing, set small in muted grey with a row of star glyphs or a simple star mark. Beside or below the text sits a tall phone-shaped placeholder panel, roughly twice as tall as it is wide, with strongly rounded corners and a charcoal fill, captioned "Placeholder: app chart screen" and showing, at most, a few abstract chart rings or pastel dots drawn with plain shapes. The hero holds no form, no email field, and no secondary button.

## §4 Daily section

The first section below the hero opens with an eyebrow label paraphrased as a section for each morning, followed by a large section heading paraphrased along the lines of "Your chart, every day." A supporting paragraph follows, paraphrased to say that opening the app brings the natal chart to life each morning, with today's transits, the current moon phase, and a reading written for the reader's own chart rather than for a sun sign alone. Beneath the paragraph, three cards in a row on desktop, stacking on narrow screens. Each card is a charcoal panel with rounded corners around 20px to 24px, generous internal padding, a small glyph or simple drawn mark at the top, a semibold card title, and a short muted description. The three cards, with paraphrased titles and descriptions:

1. **Moon phases.** A crescent glyph; follow the lunar cycle and learn what each phase means for the placements in your own chart.
2. **Live transits.** A small orbit or planet mark; the aspects reaching your chart right now, described for your placements rather than in generic terms.
3. **A reading for today.** A spark or star mark; a short insight written from the full chart each morning, not recycled from a single sign description.

The cards are not links and do not flip, expand, or reveal hidden copy. Any hover treatment is limited to the quiet shift recorded in §8A; the cards otherwise sit still.

## §5 How it works

An eyebrow label paraphrased as a three-minute path to a full profile, the large heading paraphrased as "How it works.", and three numbered steps in a row on desktop with fine connector lines or arrows between them, stacking vertically on narrow screens. Each step carries a quiet number, a short semibold heading, and a muted description, paraphrased along these lines:

1. **Enter your birth details.** A birth date, time, and place are enough for the app to work out the full natal chart and every personality profile at once.
2. **Read your day.** Horoscopes, transits, and moon phases shaped around your own placements, with no account needed to start.
3. **Bring people in.** Compare charts with friends, open the daily question ritual, and ask the reading engine about any relationship.

The steps are static text, with no demo, form, or progress indicator.

## §6 Depth section — many frameworks, one profile

An eyebrow label paraphrased as going beyond the horoscope, a large heading paraphrased along the lines of "More than ten frameworks in one profile.", and two paragraphs. The first paragraph names the territory in generic terms, paraphrased: western and vedic astrology, chinese and mayan calendrical traditions, a four-letter type code, a nine-point temperament model, a five-trait model, a behaviour-style grid, an energy-type chart, and numerology — every framework worked out from a single short onboarding, then read together by the engine rather than left as separate results. The second paragraph gives the flavour of the combined reading, paraphrased: one framework's result explains why certain transits land harder than others, and a moon sign adds context to a five-trait emotional-steadiness score. Beside or below the text sits a wide placeholder media panel captioned "Placeholder: combined profile charts", charcoal with abstract pastel chart rings, bars, or dots drawn as plain shapes. No framework logos, badges, or certification marks appear anywhere in the section; the framework names are plain text.

## §7 Reports

An eyebrow label paraphrased as long-form readings written for one person, a large heading paraphrased along the lines of "Reports that read you like a book.", and a supporting paragraph paraphrased to say that the engine turns charts and personality records into long written readouts that feel personal, as if written by someone who has known the reader for years. Then one wide featured report card, followed by a grid of six report cards, numbered 01 to 07 in total. Every card is a rounded charcoal panel with a pastel tint accent, a quiet number, a small badge paraphrased as "for one person" or "for two people", a semibold title, and a muted description. The featured card is visibly larger than the six and carries a badge paraphrased as the featured or most-read report. The seven reports, with invented titles in the same spirit and paraphrased descriptions:

1. **01 — The whole of you, for one person (featured).** Every chart and personality score distilled into one clear, human readout: how you are wired, how you operate, what fuels you, and what drains you, written so it can be shared with anyone who needs to understand you.
2. **02 — The two of you in love, for two people.** Whether a pairing is built on chemistry and purpose or on old wounds, and the patterns that draw the two together or drive them apart.
3. **03 — The shape of a friendship, for two people.** Whether a friendship runs deep, stays light, or exists to teach something, and why it is the kind it is.
4. **04 — Working side by side, for two people.** How one person thinks, decides, and talks, set beside a colleague's style so the pair can work well together.
5. **05 — Desire and pattern, for one person.** The kind of chemistry a person is built to experience, and the patterns that keep repeating around it.
6. **06 — Triggers and repair, for one person.** What sets a person off, how they shut down, and the way back from disconnection to clarity.
7. **07 — A playbook to share, for one person.** Strengths, stress points, and collaboration style in a form that can be sent to a team.

No prices appear on any card, no card is a link, and no sample report opens from this section. Hover behaviour, where recorded, is the quiet shift in §8A only.

## §8 Daily question for two

An eyebrow label paraphrased as a feature found only in this app, a large heading paraphrased along the lines of "Between you two.", and two paragraphs. The first explains the ritual, paraphrased: one question a day, the reader answers, the other person answers, and only then does each see the other's response. The second adds the flavour, paraphrased: a small daily ritual for partners and close friends, built around questions that surface what no one would think to ask, showing sides of a person the reader believed they already knew. Beneath the paragraphs, three small pill-shaped tags naming the relationships it suits, paraphrased as "for romantic partners", "for best friends", and "for work colleagues". Then two stacked or side-by-side cards: a question card labelled along the lines of "Question of the day" carrying an invented quoted question about something never shared before that shaped who the reader became, and an answer card labelled along the lines of "Their answer" whose text is paraphrased to say the answer appears once both people have responded, rendered dimmed or blurred as a locked state. The cards are static; there is no answer field, no send button, and no working reveal.

## §9 Ask the engine

An eyebrow label paraphrased as an assistant that holds the whole chart, a large heading paraphrased along the lines of "Ask anything. Get answers about you.", and a paragraph paraphrased to say that the assistant holds the whole birth chart and the full personality profile, so questions about love, work, friends, or the self receive guidance shaped around how the reader is wired. Beneath it, three prompt chips — rounded pill or card shapes with a short invented question each, paraphrased along the lines of why the same kind of person keeps showing up, how to handle conflict with a partner whose temperament type is the assertive one, and what this week's transit means for work. Beside or below the chips sits a placeholder media panel captioned "Placeholder: assistant conversation", charcoal with abstract chat bubbles in cream and pastel tints drawn as plain shapes and no readable invented conversation beyond, at most, a greeting. The chips are not buttons that open a chat; there is no chat window, no text input, and no typing indicator anywhere on the page.

## §10 Compatibility

An eyebrow label paraphrased as a section for anyone in your life, a large heading paraphrased along the lines of "Compatibility across every framework.", and a paragraph paraphrased to say that the reader can choose any two people and the app compares them across every framework it knows, then writes up the analysis; people who do not use the app can be added from their birth details alone. Beside or below the text sits a placeholder media panel captioned "Placeholder: two charts compared", showing two abstract chart rings in different pastel tints drawn as plain shapes. No scores, percentages, sign pairings, or named example couples appear in this section; it is an invitation, not a results table.

## §11 Framework strip

A full-width strip carrying the names of ten frameworks in a single row, paraphrased into generic terms: western astrology, four-letter type code, nine-point temperament, five-trait model, behaviour-style grid, energy-type chart, vedic astrology, chinese astrology, mayan calendar, and numerology. In the reference the list is duplicated so the strip can drift continuously sideways in a seamless loop, each name separated by a small star, dot, or diamond mark in a pastel tint, set in the plain sans at a modest size in cream or muted grey on the near-black ground. In the build, render the names repeated enough times to fill at least twice the viewport width, mark the duplicates as decorative for assistive technology so each name is announced once, and let the strip move as specified in §8A. The strip never pauses for a menu, carries no close button, and is not a banner of any kind; under reduced motion it sits still with the names readable in a single clipped line. No framework logos or icons appear; the names are plain text.

## §12 Free guides

An eyebrow label paraphrased as a set of free reference pages, a large heading paraphrased along the lines of "Look up any sign or type.", and a paragraph paraphrased to say that each sign and type has its own page covering traits, love life, work, and the way the frameworks fit together. Beneath it, four guide groups in columns on desktop, stacking on narrow screens, each with a small semibold group heading and a plain list of inert placeholder links in muted grey:

- **The twelve zodiac signs** — Aries, Taurus, Gemini, Cancer, Leo, Virgo, Libra, Scorpio, Sagittarius, Capricorn, Aquarius, Pisces.
- **Sixteen type codes** — sixteen invented-looking four-letter codes listed as plain text, or a single line noting sixteen entries; do not reproduce any real type taxonomy's names or descriptions.
- **Nine temperament types** — nine entries numbered one to nine with invented short epithets, or a single line noting nine entries.
- **Compatibility and the year ahead** — four links paraphrased as sign compatibility, the coming year's horoscope, a retrograde season guide, and an eclipse guide, with an invented future year.

Every link points at an example destination. No guide content, article text, or sign description appears on this page; the section is an index only.

## §13 Frequently asked questions

A large heading paraphrased along the lines of "About the app.", followed by five questions, each with its answer fully visible beneath it as static text. There is no accordion, no expand-and-collapse control, and no hidden answer; the whole section reads top to bottom. Questions are set semibold in cream, answers in muted body text, with generous spacing and, at most, hairline dividers between pairs. The five questions and answers, paraphrased:

1. **What is this app?** A mobile personality and astrology app that brings the type code, temperament model, five-trait model, behaviour grid, energy-type chart, and astrology together in a single profile, then uses its reading engine to show where the frameworks agree about the reader and where they pull apart, for the reader and the people around them.
2. **Which frameworks are included?** Western astrology with natal chart, transits, and compatibility; the energy-type chart; the behaviour-style grid; the five-trait model; the nine-point temperament model with wings and subtypes; and the sixteen type codes; plus vedic, chinese, and mayan traditions and numerology — everything in one profile rather than many separate tests.
3. **Is it free?** Free to download, with the personality profile and natal chart free; compatibility, assistant chat, reports, and horoscope predictions belong to a paid plan with monthly and yearly options. No prices are stated anywhere.
4. **How does the social reading work?** Pick anyone in your life and the app explains how the two of you get on: why you click, where you rub each other the wrong way, and how to talk to each other, looking across every framework and covering partners, friends, family, and coworkers.
5. **How do astrology and personality science combine?** The app treats astrological systems and personality assessments as a single profile, and the engine looks for patterns that appear only when the frameworks sit side by side, such as a moon sign adding context to a five-trait emotional-steadiness score.

## §14 Final call to action and sticky bar

A centred closing section: a large heading paraphrased along the lines of "Stop reading horoscopes. Start reading your chart.", a paragraph paraphrased to gather the whole offer — daily transits, more than ten frameworks, an engine that knows the reader, compatibility reports, and the daily question ritual, all in one app — a large cream pill button with dark text along the lines of "Get your chart free", and the same invented rating line as the hero, small in muted grey beneath the button. Separately, a sticky call-to-action bar fixed to the bottom of the viewport carries the same cream pill button, centred, on a translucent near-black field with a hairline top edge, so the invitation stays reachable while scrolling. The sticky bar must not cover footer content: add bottom padding to the page so the footer's last line can scroll clear of it. Both buttons are inert placeholder links to example destinations. There is no countdown, no discount badge, and no store badge artwork anywhere in this section.

## §15 Footer

A large footer on the near-black ground with generous padding. At the top, the brand again — the small circular mark and the word "Noctara" set as text — with a tagline beneath it paraphrased along the lines of knowing yourself and the people around you. Below, several link columns in small muted text with quiet column headings, every link an inert placeholder to an example destination:

- **Product** — Download the app, Insights, Creators.
- **Resources** — Personality types, Temperament types, Zodiac signs, Sign compatibility, Year-ahead horoscope, Personality frameworks, Type-code guide, The science of compatibility, Five-trait model.
- **Popular** — a handful of invented sign-and-type combination labels, written generically.
- **Latest insights** — eight invented article titles in the same territory as the app, paraphrased and clearly fictional.
- **Company** — Terms, Privacy, Methodology, Editorial policy, as inert text only; no legal copy is reproduced or invented in detail.

A final quiet line carries a copyright notice for the fictional brand with an invented company name and the current year, and a small link paraphrased as an "AI-friendly" policy note, pointing at an example destination. The footer is one fluid block at every width; do not build separate desktop and mobile footer copies. No social platform names, handles, or follower counts appear; if social links are shown at all, label them generically by kind and point them at example destinations.

## §8A Motion Table

Motion is limited to the rows below. Durations and easings are measured values where stated; anything marked "not recorded" must not be given an invented millisecond value presented as measured.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
|---|---|---|---|---|---|---|---|
| 1 | Hero orbs float | Page load, continuous | The three decorative hero orbs | 20000ms per cycle, infinite | 0ms, -7000ms, and -14000ms respectively, so the three orbs are permanently out of step | ease-in-out between keyframes | Each orb drifts from its resting place to about 30px right and 40px up while swelling to about 1.05 scale at one third of the cycle, then to about 20px left and 20px down at about 0.95 scale at two thirds, then home. Slow, weightless, and never synchronised. Still under reduced motion. |
| 2 | Hero star field twinkles | Page load, continuous | The decorative hero star field | 8000ms, infinite, alternating direction | 0ms | ease-in-out | The whole star field breathes between about 0.6 opacity and full opacity and back, as one layer rather than star by star. Still under reduced motion, at a steady mid opacity. |
| 3 | Framework strip scrolls | Page load, continuous | The framework-name strip track (duplicated list) | 30000ms per cycle, infinite | 0ms | linear | Constant-speed drift to the left, translating the track by half its width before looping seamlessly through the duplicated names. Runs whether or not it is watched, at the same cycle length on desktop and phone widths. Still under reduced motion, names readable in a single clipped line. |
| 4 | Header download button shifts | Hover or focus | The header download pill | 300ms | 0ms | ease | Background and border colour shift quietly; no movement, no scale. Focus must remain clearly visible. |
| 5 | Primary buttons lift | Hover or focus | The cream call-to-action buttons in the hero, final section, and sticky bar | 350ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | A small transform lift with a softening shadow; the exact lift distance was not recorded, so keep it to a few pixels and do not claim a measured value. |
| 6 | Daily and report cards lift | Hover or focus | The three daily cards and the six numbered report cards | 400ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Transform, border colour, background tint, and shadow shift together as one quiet lift. The exact lift distance was not recorded; keep it small. Cards do not flip, expand, or reveal hidden copy. |
| 7 | Featured report lifts | Hover or focus | The wide featured report card | 500ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | The same quiet lift as the smaller report cards, a touch slower to match its size. |
| 8 | Prompt chips shift | Hover or focus | The three ask-the-engine prompt chips | 300ms | 0ms | ease | Border colour and text colour shift; no movement and no chat opens. |
| 9 | Footer and guide link colour | Hover or focus | Footer link columns and free-guide lists | 300ms | 0ms | ease | A quiet colour shift from muted grey toward cream. No underline sweep, no movement. |
| 10 | Section content appears on scroll | Scrolling into view | Below-hero sections | Not recorded | Not recorded | Not recorded | Content was seen to appear as it is scrolled into view, but no measured appear timing exists, so do not invent one: either present sections statically or use an obviously generic, gentle fade that is not claimed as measured. Under reduced motion everything is simply present. |
| 11 | Hero entrance | Page load | Hero eyebrow, headline, paragraph, button, and phone panel | Not recorded | Not recorded | Not recorded | No hero entrance timing was recorded beyond the ambient orbs and stars in rows 1 and 2; the hero content is present on load. Do not add a claimed entrance sequence. |

General motion character: slow and ambient. Decorative shapes drift and breathe, one strip of names travels sideways, content settles in as it is reached, and everything else is still. There is no parallax, no scroll-jacking, no pinned sequence, and no hover choreography beyond quiet shifts on cards, chips, and buttons.

## Responsive

The layout is fluid, with measured breakpoints in the reference at 480px and 768px, a middle band from 769px to 1024px, and wider steps beyond. Treat those as sensible places to change the layout. The reference rendered separate desktop and mobile footer copies per breakpoint; the build collapses them into one fluid footer, and the hero is full-height on wide screens and about 85 percent of viewport height on narrow screens, with reduced padding at narrow widths.

- At desktop widths around 1440px: the header bar spans the top; the hero text and phone placeholder sit comfortably in the full-height field; the three daily cards, three steps, and guide groups sit in rows; the featured report spans wide above a grid of six; the framework strip drifts edge to edge; the footer columns spread across the width.
- At phone widths around 390px: everything stacks in one column. The hero headline scales down fluidly and never overflows; the phone placeholder sits below the hero text; daily cards, steps, report cards, guide groups, and footer columns stack one per row; the framework strip still drifts or rests clipped at the edges; buttons are full-width or generously sized with touch targets at least 44px tall; the sticky bottom bar remains reachable without covering content.
- Between those sizes, use fluid type scaling and the breakpoints above: card rows and footer columns simplify below roughly 768px, and the middle band keeps two-column arrangements where three would crowd. Treat intermediate behaviours as engineering choices, not verified observations.
- No horizontal scrollbar at any width; the drifting strip is clipped by the page, and its duplicated content never widens the document.

## What does not exist

- No cookie, consent, or privacy banner, in any language, at any point.
- No navigation menu, menu button, or menu overlay; the header carries only the brand and a download pill.
- No intro loader, splash screen, preloader percentage, or enter gate.
- No second page of any kind: no zodiac-sign page, type page, compatibility page, horoscope page, insights index, creators page, or legal page.
- No form of any kind: no email capture, birth-data entry, sign-up, search box, or chat input.
- No working download, store link, account flow, or purchase; every button is an inert placeholder.
- No real logos, wordmark artwork, photographs, app screenshots, or store badges; placeholder panels and set type only.
- No testimonial carousel, review block, press logo row, statistics band, or awards strip.
- No prices anywhere, including on report cards and in the frequently asked questions.
- No accordion in the frequently asked questions; every answer is visible static text.
- No chat widget, support bubble, pop-up, exit-intent modal, or timed overlay of any kind.
- No parallax, scroll-jacking, pinned scroll sequences, canvas scenes, or animated gradient backgrounds.
- No real company, app, platform, framework-brand, or person names; no real legal text or privacy policy.
- No external fonts from a proprietary foundry, no icon font, no third-party scripts, analytics, or tracking.

## Build

Deliver one self-contained HTML file. Structure it semantically: a header element for the brand bar, a main element containing the hero, daily, how-it-works, depth, reports, daily-question, ask, compatibility, framework strip, guides, questions, and final call-to-action sections with labelled headings, followed by a footer, plus the sticky bottom bar as a complementary landmark. Exactly one `h1`, the hero headline. Style with embedded CSS using custom properties for the seven measured hex values from §1, with the four word-described pastel tints and the muted grey defined once as clearly commented approximations, not as measured values. Set all type in a plain neutral system or open sans stack, using fluid clamp sizing for the hero headline, section headings, and hero paragraph at the measured ranges in §1. Build the orbs and star field as decorative absolutely positioned shapes hidden from assistive technology, the framework strip as a clipped track with duplicated content, and every image area as a placeholder media box: a flat charcoal or near-black fill, rounded corners, a hairline edge where needed, abstract pastel shapes at most, and a centred caption naming what it stands in for. Implement motion exactly as the Motion Table specifies, using CSS animations and transitions and, only where a row requires it, a small script with an intersection observer for scroll-triggered rows; remove or still all of it under `prefers-reduced-motion`. All links point to `#` anchors or `https://noctara.example/` paths; the only email shown, if any, is `hello@noctara.example`. No external requests of any kind.

## Verify

Before finishing, check the build against this list:

- The page loads straight into the header and hero with no loader, banner, gate, or menu.
- The header carries only the brand set as text and a pill-shaped download button.
- The hero is full-height on desktop, with the sky-blue eyebrow, the very large headline as the page's only `h1`, the supporting paragraph, the cream pill button, the platform line, the invented rating line, and the tall phone placeholder panel.
- The orbs and star field are decorative, hidden from assistive technology, and move only as the Motion Table specifies.
- The daily section shows three cards; how-it-works shows three numbered steps with connectors; the depth section names the frameworks in generic terms beside a placeholder panel.
- The reports section shows one wide featured card and six numbered cards, badges reading for one person or for two people, and no prices anywhere.
- The daily-question section shows three tags, a question card, and a dimmed answer card; the ask section shows three chips and a placeholder panel; compatibility shows no scores or named couples; none has an input.
- The framework strip lists ten generic framework names, drifts as specified, hides duplicates from assistive technology, and never causes horizontal scrolling.
- The guides section shows four groups of inert links and no guide content.
- The five questions show their answers in full, with no accordion behaviour.
- The final call to action and the sticky bottom bar both carry the cream pill button, and the sticky bar never covers the footer's last line.
- The footer shows the brand as text, the tagline, the link columns, and the fictional copyright line, as one fluid block at every width.
- Only the seven measured hex values from §1 appear as brand colours, plus the word-described pastel tints and muted grey clearly treated as approximations.
- All type is a plain neutral sans; no proprietary font is named or loaded.
- Every image area is a captioned placeholder box or set type; there are no external image, font, script, or stylesheet requests.
- No real brand, app, platform, framework-brand, or person names appear anywhere; the fictional brand is Noctara throughout, figures are invented, and contacts use `.example`.
- At desktop width the card rows and footer columns hold; at phone width everything stacks in one column with touch targets of at least 44px.
- There is no cookie banner, menu, chat widget, pop-up, form, or second page anywhere in the build.
