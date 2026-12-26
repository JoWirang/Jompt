---
title: Quillstep Care
sourceUrl: https://getnudge.info/
siteType: Health & Wellness
author: agot
tags: behavioral health, between-visit care, remote monitoring, care platform, olive editorial
---

# Quillstep Care

## Role

You are a senior front-end engineer and interaction designer rebuilding a single-page marketing site for a fictional between-visit behavioral-health platform. Work only from this specification. Every name, person, organisation, quotation, number, and contact detail below is invented for the rebuild. Build a polished, accessible, responsive page whose calm olive-and-cream editorial system, pill navigation, product-module stack, testimonial band, and dark footer feel deliberate at every viewport width.

## Goal

Produce one self-contained homepage that explains how small, timed, personalised prompts help people practise coping skills between appointments, how care teams automate journeys and spot risk earlier, and how documented remote monitoring can be reviewed for reimbursement workflows. The page must read as a credible health-technology product site, not a generic template: a large quiet hero, an explanatory introduction with word-by-word scroll emphasis, six product modules, an audience and testimonial section, a closing invitation, and a deep-olive footer with grouped links. Motion is restrained and purposeful: colour and blur transitions on the navigation pill, short staggered entrances, a scrubbed word fade in the introduction, and carousel behaviour where a module needs it.

## Rules

- Use only the fictional brand Quillstep Care and the invented copy directions in this file. Do not reproduce any real company name, logo, person, client, product name, address, or testimonial.
- All imagery is a labelled placeholder box. Draw simple abstract shapes, message cards, charts, and interface mock panels with CSS and inline SVG; never hotlink photography or invent a photographic asset URL.
- Contact links use the reserved example domain, for example hello@quillstep.example inside a mail link, and navigation links point to in-page anchors or clearly fictional paths.
- Never print a currency symbol or currency code. If a saving or revenue idea must be mentioned, describe it in words such as "documented minutes" or "reimbursable time" without an amount.
- Keep the layout usable with JavaScript disabled: every heading, paragraph, module, quote, and footer link must be present in the initial document and readable without animation.
- Respect reduced-motion preferences everywhere. No essential information may depend on hover, scroll position, carousel rotation, or a timed entrance.
- Maintain visible keyboard focus, semantic landmarks, sufficient contrast, and touch targets of at least 44 by 44 pixels.
- Accuracy note: this specification was assembled from served markup, stylesheet and script measurement, and rendered animation capture in a headless browser rather than a live interactive browsing session. States that were not triggered during capture are labelled CSS-measured or JS-measured in the motion table. Mobile behaviour combines a rendered small-viewport pass with stylesheet breakpoints.

# Replica Specification

## §1 Palette and type

The palette is a warm olive scale on cream, with near-black green text and muted grey support tones. Use these exact values as design tokens:

- Page cream: #F3F2EB. This is the dominant background and also appears at reduced opacity over imagery and panels.
- Soft panel cream: #E8E6D9, with #E4E8E4 as a cooler pale panel variant and #D9E5EC as a rare pale blue accent panel.
- Light olive border: #DCD9C9. Mid olive border and disabled tone: #C5C1AF. Muted olive text on cream: #A9A593 for large or decorative text only, #8C8976 for secondary labels, and #6F6C5B for readable secondary copy.
- Primary olive: #545244 for buttons, eyebrows, and active states. Deep olive: #3B392F for hover states and dense panels. Ink olive: #26251E for headings, the footer field, and the darkest text.
- Near-white surface: #FCFDFD for cards lifted from the cream field. Pure white #FFFFFF is reserved for text on deep olive and for small highlights.
- Neutral support greys, used sparingly inside mock interface panels and form-like details: #111827, #1F2937, #374151, #4B5563, #6B7280, #9CA3AF, #D1D5DB, #E5E7EB, and #F3F4F6.
- A single bright blue, #007AFF, may appear only as a tiny link or status accent inside a mock phone panel; it must never become a brand colour.

Typography is a clean humanist sans throughout, in the Inter family with system sans fallbacks. Headings use weight 500 to 600, tight letter spacing around -0.02em, and line height between 1.02 and 1.12. The hero headline is approximately 72 pixels on a wide desktop, stepping down through roughly 56 pixels on tablet to 32 pixels on a 390-pixel phone, where the rendered capture measured a 32-pixel first-level heading. Section headings sit near 44 to 52 pixels on desktop and 30 to 34 pixels on mobile. Body copy is 17 to 18 pixels with 1.55 line height; module copy is 16 pixels with 1.6 line height. Eyebrows and footer group labels are 12 to 13 pixels, uppercase, weight 600, letter spacing 0.08em. Small print is 13 to 14 pixels. Use tabular numerals in any mock chart or minute counter so digits do not jitter.

Spacing follows an eight-pixel rhythm. The content column is at most 1280 pixels wide with 24-pixel gutters on mobile, 40 pixels on tablet, and 64 pixels on desktop. Section padding is 96 to 128 pixels vertically on desktop and 64 to 80 pixels on mobile. Cards use 24-pixel corner radius, hairline borders in #DCD9C9, and very soft shadows only where a card overlaps another surface. Buttons are fully rounded pills, 48 pixels tall, with 24 pixels of horizontal padding.

## §2 Header and pill navigation

The header is fixed or sticky at the top, transparent over the cream hero, and centred on a wide pill bar. On medium screens and above the pill is at most 896 pixels wide, fully rounded, filled with a translucent pale olive surface at about fifty percent opacity, and backed by a medium backdrop blur. On hover over the pill, the blur is removed and the fill becomes the solid pale tone; this exact change was captured in rendered animation events as two simultaneous transitions, background colour and backdrop filter, each 300 milliseconds with cubic-bezier(0.4, 0, 0.2, 1) and no delay. Reproduce that behaviour precisely, and keep a solid fallback fill for browsers without backdrop-filter support.

Inside the pill, from left to right: a compact wordmark made of a simple stepped-quill glyph in a rounded square plus the words Quillstep Care; three primary items labelled Platform, Use Cases, and Resources, each with a small chevron; a Contact link; and a dark pill button labelled Get in touch. Above or beside the pill on wide screens, a slim announcement strip carries a short invented message such as "New: estimate documented monitoring minutes" with a right-pointing arrow; keep it quiet, one line, and dismissible only if dismissal does not shift the hero. Navigation link colour transitions on hover over 150 milliseconds with cubic-bezier(0.4, 0, 0.2, 1), moving from ink olive #26251E toward deep olive #3B392F; rendered capture recorded this colour transition twice during hover probing.

Dropdown panels for Platform, Use Cases, and Resources open below the pill as cream cards with grouped links, a one-line description per group, and a chevron that rotates 180 degrees when its panel is open. Menu items enter with a short stagger: each item delayed by its index multiplied by 30 milliseconds, duration 300 milliseconds, triggered when the panel opens; group headings use delays of 0, 100, 200, and 250 milliseconds with a 500-millisecond duration for the panel shell. These values are JS-measured from the served script rather than rendered capture, so implement them as entrance-only effects and remove them under reduced motion. On mobile the pill collapses to wordmark, announcement text truncated to one line, and a menu button; the opened menu is a full-width cream sheet with large 30-pixel links, grouped sub-links at 16 pixels, and the contact button pinned at the bottom of the sheet.

## §3 Hero

The hero fills the first viewport on cream #F3F2EB with generous top padding clearing the fixed pill. A small eyebrow reads "Between-session care, rebuilt around behaviour change" or an equally invented equivalent. The headline is short and declarative, in the spirit of "Change begins between visits", set in ink olive with one word or phrase emphasised in primary olive #545244. Beneath it, a supporting paragraph of two lines explains that adaptive micro-interventions help people practise skills, build habits, and stay engaged with a care plan between appointments. A dark pill button labelled Get in touch sits beside a quiet text link labelled See how it works, which anchors to the module stack.

The hero visual is a composed placeholder scene, not a photograph: a large rounded panel in soft cream #E8E6D9 containing a mock phone card with a friendly check-in message, three reply chips, a streak row of seven small circles, and a clinician summary card overlapping its lower right corner with a tiny line chart and the label "Documented minutes this week". Behind the panel, draw a faint branching path of dots and lines suggesting a journey tree, echoing the decorative tree motif that appears behind later sections on mobile. Keep all mock text generic and invented. The visual must not contain a real face, a real logo, or readable clinical data.

Entrance motion is gentle: headline, paragraph, and actions rise 16 pixels while fading in, staggered by 80 milliseconds, each over 500 milliseconds with an ease-out curve. This entrance is JS-measured in spirit from the script stagger values; if the capture environment cannot confirm it, label it accordingly in code comments and ensure the final state is the resting state. On a 390-pixel viewport the headline measures 32 pixels, the actions stack full width, and the mock phone card moves below the copy with the summary card overlapping by 24 pixels rather than beside it.

## §4 Introduction with scroll word fade

Below the hero, an About-style introduction opens with the eyebrow "About" and a large statement paragraph, roughly 34 to 40 pixels on desktop, explaining that the platform delivers adaptive micro-interventions that help people practise skills, build habits, and stay engaged between visits. Each word of the statement begins at twenty percent opacity and brightens to full opacity as the reader scrolls, scrubbed to scroll position with a 50-millisecond stagger between words and a linear ease, starting when the block top reaches eighty percent of the viewport height and completing when it reaches twenty percent. These parameters are JS-measured: initial opacity 0.2, target opacity 1, stagger 0.05 seconds, ease none, scroll trigger start "top 80 percent" and end "top 20 percent", scrub enabled. Implement with a scroll-linked animation library or a hand-written scroll progress calculation; under reduced motion, and when scripting is unavailable, every word is simply full opacity.

A supporting row under the statement carries three short proof points with invented, non-numeric wording such as "Timed to real routines", "Reviewed by the care team", and "No app download required". Do not invent outcome statistics, percentages, or clinical claims. Keep the section on cream with a hairline rule above it.

## §5 How it works overview

A section headed "How Quillstep Care works" introduces the module stack with one sentence about strengthening engagement, adherence, and between-visit care, plus a Get in touch button aligned to the right on desktop. The six modules that follow alternate text and visual columns on desktop and stack on mobile. Each module has an eyebrow naming the module, a heading, a paragraph of two to three sentences, an Explore link with an arrow, and a placeholder visual panel. Alternate panel tints between #E8E6D9, #E4E8E4, #D9E5EC, and #FCFDFD so the stack feels varied without leaving the palette. Module headings are 28 to 32 pixels; explore links are 16 pixels, weight 600, primary olive, with the arrow translating four pixels right on hover over 150 milliseconds.

## §6 Module one: personal prompts

Eyebrow: Prompts. Heading in the spirit of "Support tailored to each individual". Copy explains that personalised micro-interventions are shaped by behaviour, timing, and context so each message feels relevant and actionable between visits. The visual is a stack of three message cards at slight rotations, the front card showing an invented morning check-in with reply chips labelled "Steady", "Wobbly", and "Need support". Cards lift two pixels and straighten on hover over 200 milliseconds with cubic-bezier(0, 0, 0.2, 1); this hover is CSS-measured from the utility duration scale rather than captured, so keep it subtle and disable it for touch and reduced motion.

## §7 Module two: workflow journeys

Eyebrow: Workflows. Heading in the spirit of "Automate journeys with precision". Copy describes structured care journeys built from delays, schedules, and branching logic that adapt to behaviour and arrive at the right moment without manual follow-up. The visual is a branching diagram: a start node, a delay node labelled "Wait two days", a decision diamond labelled "Replied?", and two outcome nodes. Draw it with SVG lines and rounded rectangles in olive tones. On scroll into view the path may draw itself over 900 milliseconds, but the complete diagram must be visible without scripting and static under reduced motion; treat the draw-on as an enhancement, not a measured requirement.

## §8 Module three: insights

Eyebrow: Insights. Heading in the spirit of "Spot patterns before issues escalate". Copy explains that built-in analytics track engagement and behaviour across programmes and surface early signals so care teams can act before problems grow. The visual is a mock dashboard panel with a soft area chart, three signal rows with status dots in olive, amber-grey, and muted red-grey, and a label reading "Early signal review". Never show invented patient names or clinical values; use generic labels such as "Programme A" and "Check-in rhythm".

## §9 Module four: rewards and check-ins

Eyebrow: Rewards. Heading in the spirit of "Reinforce progress with feedback and check-ins". Copy covers streaks, small rewards, supportive feedback, and an assistant that guides check-ins inside the portal with handoff to the care team when extra support is needed. The visual shows a seven-day streak row, a badge medallion drawn as a simple rosette, and a chat card with an invented supportive exchange of two short messages. The badge may scale from 0.96 to 1 on hover over 200 milliseconds; nothing may pulse continuously.

## §10 Module five: remote monitoring

Eyebrow: Remote monitoring. Heading in the spirit of "Documented monitoring between visits". Copy explains tracking symptoms, documenting clinical time, and preparing structured records for reimbursement workflows, with a provider dashboard and immutable review records. Avoid naming any real billing code, payer, or regulation. The visual is a review table mock: rows labelled by invented week names, columns for check-ins, minutes, and review status, with a checked seal icon. Keep numbers as words or small invented counts of check-ins only; never show money.

## §11 Module six: patient portal

Eyebrow: Patient portal. Heading in the spirit of "A simple experience for patients and caregivers". Copy explains access through text message, email, or secure links with no app or login required, an assistant that greets each person by first name, guides check-ins, and answers programme questions in a branded, low-friction portal. The visual is a phone-shaped placeholder with a greeting, one question, and three large reply buttons. Buttons darken on hover over 150 milliseconds with the standard colour transition.

## §12 Audience, testimonial, and trust band

A section headed in the spirit of "Who it is for" introduces real-world-style examples across healthcare, with a See all link. Below it, a wide testimonial card in deep olive #3B392F carries an invented quotation about extending care beyond therapy sessions without increasing workload, attributed to an invented founder of an invented partner practice, with a simple initial-based avatar placeholder. The quote is set at 26 to 30 pixels in cream. Under the card, a trust line reads "Trusted by leaders advancing behavioural healthcare" above a row of five invented wordmark placeholders in muted olive, each a simple geometric glyph plus an invented name; never imitate a real logo. A final audience card describes supporting caregivers with timely guidance, emotional-support strategies, and pathways to mental-health care, linking to the contact section.

If a carousel is used for audience examples, it must follow the measured carousel stylesheet behaviour: slides translate on the transform property, the wrapper transitions transform with a timing function supplied by a custom property falling back to the initial value, and a lazy preloader, if shown at all, spins with a one-second linear infinite rotation. The preloader is a loading artefact, not a design feature: prefer omitting it, and never let it block content. Carousel controls must be real buttons with labels, keyboard reachable, and must not auto-advance under reduced motion. Slide presence in the served markup was not confirmed for the homepage, so a static grid of three audience cards is an equally faithful choice.

## §13 Closing invitation and footer

The closing section, headed in the spirit of "Let us talk", invites the reader to explore how the platform can strengthen engagement, adherence, and between-visit support, with a Get in touch button and a secondary link writing to hello@quillstep.example in the middle of a sentence so the address is never followed by sentence punctuation. The background returns to soft cream with the faint branching-dot motif at low opacity.

The footer is deep ink olive #26251E with cream text. The top row carries the wordmark, a one-line invented summary, and the contact button. Below, four link columns are grouped as Platform, Use Cases, Who it is for, and Company. Platform links cover an overview, a prompt builder, a workflow engine, monitoring, insights, rewards, the portal, custom branding, and compliance. Use-case links cover mental wellness, caregivers, sleep-device adherence, provider activation, medication adherence, post-procedure recovery, and remote monitoring. Audience links cover practices, therapists, primary care, health plans, and patients. Company links cover partners, a journal, contact, and support. Footer links are 16 pixels in a muted cream that brightens on hover over 150 milliseconds with the standard colour transition; column headings are small uppercase labels. Footer items may enter with the same index-times-30-millisecond stagger and 300-millisecond duration when the footer scrolls into view, with the legal row delayed 500 milliseconds over a 500-millisecond duration, exactly as JS-measured in the served script; under reduced motion they appear immediately. The legal row carries an invented company line, Privacy and Terms links, and a copyright line with an invented year range. A decorative branching tree motif may sit behind the mobile footer, positioned sixty pixels from the top and centred, at very low opacity, marked decorative for assistive technology.

## §8A Motion Table

Source labels follow this trust order: CDP means rendered animation capture in a headless browser and wins over CSS, which wins over JS literals. Durations are milliseconds. Every row lists trigger, element and property, from-to values, duration, delay and stagger, easing, scroll behaviour, library with a free alternative, and the reduced-motion fallback.

| # | Source | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion |
|---|---|---|---|---|---|---|---|---|---|
| 1 | CDP rendered | Pointer hover over header pill | Pill background colour and backdrop filter | Translucent pale fill with medium blur to solid pale fill with no blur | 300 / 0 / none | cubic-bezier(0.4, 0, 0.2, 1) | None; header stays fixed | Plain CSS transition; no library needed | Instant fill change, blur state still switches |
| 2 | CDP rendered | Pointer hover over navigation link | Link colour | #26251E to #3B392F | 150 / 0 / none | cubic-bezier(0.4, 0, 0.2, 1) | None | Plain CSS transition-colors utility | Instant colour change |
| 3 | JS-measured | Dropdown panel opens | Menu items opacity and translateY | Opacity 0 and 8px below to opacity 1 at rest | 300 / index times 30 / 30 per item | Library default ease-out; declare cubic-bezier(0, 0, 0.2, 1) | None; panel anchored to header | Scroll-trigger library entrance directive; free alternative is CSS keyframes with per-item delay | Items appear immediately |
| 4 | JS-measured | Dropdown panel opens | Panel shell and group headings opacity | Opacity 0 to 1 | 500 / 0, 100, 200, or 250 by group / none | Ease-out | None | Same entrance directive; free alternative is a CSS opacity transition | Immediate |
| 5 | JS-measured | Introduction scrolls through viewport | Statement words opacity | 0.2 to 1 per word | Scrubbed; stagger 50 between words | Linear, ease none | Starts at block top 80 percent of viewport, ends at 20 percent, scrubbed both directions | GSAP with ScrollTrigger; free alternative is IntersectionObserver plus scroll progress maths | All words at full opacity |
| 6 | JS-measured | Footer scrolls into view | Footer links opacity and translateY | Opacity 0 and 8px below to rest | 300 / index times 30 / 30 per item | Ease-out | Trigger start at top of footer reaching viewport bottom | GSAP ScrollTrigger; free alternative is IntersectionObserver adding a class | Immediate |
| 7 | JS-measured | Footer scrolls into view | Legal row opacity | 0 to 1 | 500 / 500 / none | Ease-out | Same footer trigger | GSAP ScrollTrigger; free alternative is a delayed CSS transition | Immediate |
| 8 | CSS-measured | Hover on buttons, cards, and links | Colour, background, border, shadow, transform, filter | Resting token to hover token | 150 default; 100, 200, 250, and 300 variants exist in the utility scale / 0 / none | cubic-bezier(0.4, 0, 0.2, 1); ease-in cubic-bezier(0.4, 0, 1, 1) and ease-out cubic-bezier(0, 0, 0.2, 1) also defined | None | Tailwind-style transition utilities; free alternative is hand-written CSS | Transition property removed; state change is instant |
| 9 | CSS-measured | Accordion or expanding row toggles | Grid template rows | 0fr to 1fr | 150 / 0 / none | cubic-bezier(0.4, 0, 0.2, 1) | None; content pushes following content | CSS grid-rows transition; free alternative is max-height with care | Instant open and close |
| 10 | CSS-measured | Carousel slide change, if a carousel is built | Slide wrapper transform | Current slide offset to next slide offset | Library-controlled; declare 400 / 0 / none | Custom property with initial fallback; declare cubic-bezier(0.4, 0, 0.2, 1) | None; manual controls only under reduced motion | Swiper; free alternative is CSS scroll snap with buttons | No auto-advance; instant slide change |
| 11 | CSS-measured, artefact | Lazy slide loading | Preloader rotation | 0 degrees to 360 degrees, infinite | 1000 / 0 / none | Linear | None | Swiper preloader; free alternative is a static loading label | Do not render the spinner; show a text label |

Rendered capture notes: the successful capture variant used an early commit navigation with media, font, and image requests blocked, then a long no-block variant with hover probing and stepped scrolling; the long variant recorded four genuine events, namely the two pill transitions and the colour transition twice. Standard load and document-ready waits timed out, which is why the commit variants were used. No consent banner, challenge, skeleton, or player artefact was counted. The stylesheet also defines a reduced-motion utility that removes transition property entirely, and the build must honour it. No keyframe animation other than the carousel preloader spin exists in the measured stylesheet, so do not invent looping decorative keyframes.

## Responsive

Breakpoints measured in the stylesheet are 640, 768, 1024, 1280, and 1536 pixels, all minimum-width. Below 640 pixels: single column, 24-pixel gutters, hero headline 32 pixels as rendered on a 390-pixel viewport with no horizontal overflow, actions stacked, module visuals below copy, footer columns in two groups then one. From 640 pixels: proof points and audience cards form two columns, hero actions sit side by side. From 768 pixels: the pill navigation shows its full item row with blur and hover behaviour, module rows alternate two columns, and the testimonial quote grows. From 1024 pixels: content gutters reach 64 pixels, the hero visual overlaps its summary card, and footer columns spread to four. From 1280 pixels the column caps at 1280 and centres. From 1536 pixels only background motifs extend; text measure does not grow. The mobile menu sheet, dropdown panels, and carousel must remain fully operable by touch and keyboard at every width, and no element may cause horizontal scrolling at 360 pixels.

## What does not exist

There is no pricing table, no plan comparison, no checkout, no login form, no patient data, no real testimonial, no real client logo, no photograph, no video, no map, no blog index on this page, and no live chat widget. There are no currency amounts, no billing codes, no named regulations, and no clinical outcome statistics. The carousel preloader and any loading spinner are artefacts, not features to showcase. Do not add a cookie banner, an app-store badge, or a newsletter form; none belongs to this specification.

## Build

Build a single static page with semantic header, main, section, and footer landmarks, one first-level heading, and a logical heading order. Implement design tokens as CSS custom properties using the exact hex values above. Use CSS transitions for rows one, two, eight, and nine of the motion table. Use GSAP with ScrollTrigger, or the free IntersectionObserver alternative, for the word fade and footer stagger; guard every animation behind a reduced-motion check and a scripting-available class so the no-script page is complete. If a carousel is included, use Swiper or CSS scroll snap with labelled buttons. All visuals are CSS and inline SVG placeholder compositions with accessible labels or decorative hiding as appropriate. Keep the announcement strip, dropdowns, and mobile menu functional with buttons, aria-expanded state, escape-to-close, and focus return.

## Verify

Check that the page renders completely with scripting disabled and with reduced motion enabled. Hover the pill and confirm background colour and backdrop filter transition together over 300 milliseconds, and that navigation links change colour over 150 milliseconds. Open each dropdown by keyboard and pointer, confirm the chevron rotates and items stagger by 30 milliseconds, and close with escape. Scroll the introduction slowly and confirm words brighten from twenty percent to full opacity between the eighty and twenty percent viewport marks, then reverse on scroll up. Scroll to the footer and confirm link stagger and the delayed legal row. Test at 360, 390, 768, 1024, and 1440 pixel widths for overflow, overlap, and target size. Confirm every image-like area is a labelled placeholder, every contact address uses the example domain, no currency symbol or code appears, and no real brand, person, or client name appears anywhere.
