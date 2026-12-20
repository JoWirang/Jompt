---
title: Relayloop
sourceUrl: https://receivio.framer.media/
siteType: SaaS
author: tole
tags: workflow-automation, dashboard-hero, pricing, demo-form, dark-sections
---

# Relayloop

## Role

You are a front-end developer building the website of Relayloop, a business-to-business software service that automates repetitive workflow: onboarding, approvals, and handoffs between tools. It is one long page on a cream off-white ground. A small top navigation carries the wordmark on the left, section links in the centre, and a "Plan demo" button on the right. The hero centres a small label, a large serif-style headline, a short paragraph, and a "Get started" button above a wide bright blue dashboard panel, with small white notification pills floating over the panel. Below come a text-and-dashboard block, a dark deep green-black section explaining why teams choose the service, a three-step "how it works" row, a features grid of placeholder cards, success-story and review placeholder sections, a pricing section with a billing toggle and three plan cards, a demo-booking form section, and a dark footer. Every navigation item, button, toggle, and form control is inert: where any of them leads, whether the toggle changes prices, and whether the form submits were never verified, so nothing navigates, nothing reprices, and nothing sends. No real photography, dashboard screenshot, logo, or moving media is loaded: every image area is a labelled placeholder box, and the floating pills are plain white cards with short fictional labels.

## Goal

The site should feel like a calm, confident product page that makes automation look tidy rather than technical. Cream off-white does most of the work, black carries the text, a saturated bright blue fills the wide dashboard panel, deep green-black grounds the dark sections, white lifts the cards and pills, and small accents of orange, green, and pink appear only inside the floating pills and placeholder fields. A large serif-style display face carries the hero headline and section headings, a plain sans-serif carries navigation, body copy, cards, and buttons, and small uppercase sans-serif labels mark the eyebrows and step numbers. Motion is slow and staged at load, then gentle: the hero label, headline, and paragraph settle down a short distance while fading in over a full second, the dashboard panel and its floating pills rise forty pixels while fading in on a long stagger that finishes a little over three seconds after load, section headings fade and rise a few pixels as they enter view, and small icons answer the pointer with a quick opacity change. Nothing bounces hard, nothing parallaxes, no carousel advances, and every element ends settled and fully readable.

## Rules

- Use only the fictional brand, copy, prices, and labels in this prompt. Invent no further testimonials, customer names, statistics, feature claims, dates, or contact details beyond the single example address in the footer.
- Keep the palette to the five measured hex values below. Add no further hex anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is a named colour word or black or white at partial opacity.
- Motion must follow the motion table: rendered timings first, then measured stylesheet values. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing.
- The load sequence is built as staged hero entrances only. No blank screen, blurred wordmark, or preloader gate is built, even though a slow blurred-wordmark opening was observed before the hero appeared.
- The features grid, success stories, and reviews carry placeholder cards only, because no heading or body copy for those sections was ever verified beyond their place in the page order.
- The pricing toggle rests showing both options and never changes any price; the three prices rest at their stated values.
- The booking form is static: fields accept focus and typing as plain inputs, but the button sends nothing and no confirmation ever appears.
- All navigation items, "Plan demo", "Get started", and every footer item stay inert, their destinations never having been verified.
- Under reduced motion the hero, dashboard, pills, and section headings rest fully visible at once and hover changes are instant.
- No banner, chat widget, award badge, consent prompt, seasonal greeting, or marketing overlay appears anywhere.

# Replica Specification

## §1 Palette and type

Measured colours, and only these five hex values were confidently measured:

- Signal blue #0217fe: saturated bright blue for the wide dashboard panel and the strongest accents.
- Deep pine #022c22: near-black green for the dark "why teams" section and the footer ground.
- Relay green #0cc793: clear green for success accents inside the floating pills and placeholder fields.
- Ember orange #fd5622: warm orange for the smallest alert accents inside the floating pills.
- Soft pink #ffb4f9: pale pink for gentle accent fields inside the placeholder cards.

Every remaining colour is described in words only: cream off-white for the page ground; white for cards, pills, and the form panel; black for text and the main buttons; muted grey for secondary copy, hairlines, and soft shadows; pale blue-grey for quiet placeholder fields where the measured blue would be too loud. Placeholders use flat named-colour fields, with the measured blue, green, orange, and pink only as flat accent bands where a label needs contrast. The impression is black editorial type on cream, one confident blue panel, and deep green-black sections bookending the middle and the end of the page.

Typography by character only, never by name. The hero headline and the large section headings use an elegant serif-style display face, large and centred in the hero. Navigation, paragraphs, card text, form labels, and buttons use a plain, friendly sans-serif at small sizes. Eyebrow labels, step numbers, and the pricing toggle use the same sans-serif in small uppercase or compact form. The contrast is a refined serif headline over plain sans-serif explanation, with no monospaced or handwritten character anywhere.

## Header

The header sits at the top of the cream page as a small navigation bar. On the left stands the wordmark reading exactly "Relayloop". In the centre, in exact order, stand the links reading exactly "Dashboard", "Solution", "Why us", "How it works", "Pricing", "Success Stories", "Reviews", and "Book demo". On the right stands a black pill button reading exactly "Plan demo". Every item is inert and opens nothing; no menu, dropdown, or destination was ever verified. Hovering or focusing a link or the button transitions opacity over 200 ms with ease-out, the quick opacity answer recorded thousands of times across small elements in the rendered pass, the exact resting and hovered values not having been captured, so a shift from full opacity to about three-quarter opacity is the build decision, reversing on leave; an earlier observation reported no distinct hover change on the demo button, but the rendered pass settles that opacity transitions are real and the quiet shift is built. The header itself carries no recorded entrance and rests visible from load, above the staged hero sequence below it.

## Hero

The hero is centred on the cream ground and carries, in exact order, the small uppercase label reading exactly "Your workflow, simplified", the large serif headline reading exactly "Make your software the obvious choice", the paragraph reading exactly "Streamline onboarding, approvals, and handoffs so your team moves faster — with fewer tools, fewer meetings, and less busywork.", a black pill button reading exactly "Get started", and beneath them a wide bright blue dashboard panel spanning most of the column width, labelled exactly "Placeholder: workflow dashboard with task lists, approval queues, and progress charts", with small white notification pills floating over its edges. The pills read exactly "Approval sent", "Onboarding complete", and "Handoff ready", each with a tiny accent dot in ember orange, relay green, and soft pink respectively. The label, headline, and paragraph arrive one after another: each fades from invisible to fully visible while settling down from ten pixels above its resting place, over 1,000 ms with cubic-bezier(0.44, 0, 0.56, 1), delayed by 600 ms, 700 ms, and 800 ms in order, recorded identically at both captured sizes. The dashboard panel and its floating pills follow on a longer stagger: each fades in while rising forty pixels to rest, the rise carried by a spring-like easing over 1,200 ms and the fade by a companion linear animation over 1,330 ms, delays running from 1,500 ms to 2,200 ms in steps of 100 ms across the panel and pills, so the whole hero finishes settling a little over three seconds after load; the sampled start was near-invisible forty pixels below rest and the sampled end fully visible at rest, at both captured sizes. No blank screen or blurred wordmark precedes this: the cream ground and header are present from the first moment and the hero assembles over them. "Get started" is inert. Under reduced motion the label, headline, paragraph, panel, and pills rest fully visible at once.

## Make your work run itself

Below the hero stands a two-column block with text on the left and a dashboard placeholder on the right. The heading reads exactly "Make your work run itself" and the paragraph reads exactly "Set up once, and let automation take over the repetitive parts. Relayloop connects your tools, handles the follow-ups, and keeps every task moving — so your team can focus on the work that matters." The right column is a pale blue-grey field labelled exactly "Placeholder: automation builder with connected tool cards and a running workflow". No further copy, button, or list appears in this block. The heading reveals as it enters view by fading in while rising about ten pixels over 1,000 ms with a spring-like easing, its lines staggered by delays from 0 ms to 350 ms in steps of 50 ms, matching the word-and-line rise sampled in the rendered pass; the paragraph and placeholder rest settled once the heading has arrived, no separate entrance having been recorded for them. The placeholder is inert.

## Why teams choose Relayloop

This section stands on the deep pine ground with white text. It carries the heading reading exactly "Why teams choose Relayloop", the line reading exactly "Automate your workflow in hours, not weeks", and four items in exact order reading exactly "From weeks to hours", "No code required", "Human support, always", and "Scale with confidence", arranged as a quiet row of four text blocks with small accent dots in signal blue, relay green, ember orange, and soft pink. No further copy appears; no statistics, logos, or quotes are shown. The heading reveals with the same 1,000 ms spring-like fade-and-rise of about ten pixels, staggered by 50 ms steps, and the four items rest settled beneath it. The items are inert and carry no hover behaviour beyond the general 200 ms opacity answer.

## How Relayloop works

This section returns to the cream ground and carries the heading reading exactly "How Relayloop works" above three numbered steps in a row, in exact order: "01" with "Connect your tools", "02" with "Automate your workflow", and "03" with "Improve on autopilot". Each step is a white card with its number in small uppercase sans-serif, its title beneath, and a labelled placeholder field: exactly "Placeholder: tool connections panel", "Placeholder: workflow rules editor", and "Placeholder: improvement suggestions panel", in pale blue-grey, soft pink, and pale blue-grey fields. No further step copy appears. The heading reveals with the 1,000 ms spring-like fade-and-rise, and the three cards rest settled in order. The steps are inert.

## Features grid

A features grid stands between the steps and the success stories, as a grid of six white placeholder cards in two rows of three. Each card is a flat named-colour field with a small accent band and a label, in exact order: "Placeholder: feature card one", "Placeholder: feature card two", "Placeholder: feature card three", "Placeholder: feature card four", "Placeholder: feature card five", and "Placeholder: feature card six". No feature heading, title, or claim is shown, because none was ever verified; the grid's presence and position are the whole of this section. The cards rest settled, carry no hover lift or zoom, and are inert.

## Success stories

The success-stories section carries the heading reading exactly "Success Stories" above three wide white placeholder cards in a row, labelled exactly "Placeholder: customer story card", each repeated three times with no names, companies, quotes, or results, none of that copy having been verified. The heading reveals with the 1,000 ms spring-like fade-and-rise and the cards rest settled. No carousel, arrow, or automatic movement exists here.

## Reviews

The reviews section carries the heading reading exactly "Reviews" above three white placeholder cards in a row, labelled exactly "Placeholder: review card", each repeated three times with no reviewer names, star ratings, or quote text, none of that copy having been verified. The heading reveals with the 1,000 ms spring-like fade-and-rise and the cards rest settled. Nothing slides, sweeps, or changes.

## The right plan for your team

The pricing section carries the heading reading exactly "The right plan for your team", a centred billing toggle above three plan cards, and nothing else. The toggle shows two options in exact order, reading exactly "Yearly -20%" and "Monthly", resting with "Monthly" shown as the selected option in black on white and "Yearly -20%" in muted grey; activating either option changes nothing, whether the toggle ever repriced the plans never having been verified. The three white cards stand in a row in exact order: the first reads exactly "Starter" above "$24", the second reads exactly "Growth" above "$120", and the third reads exactly "Scale" above "Custom", each price set large in the serif-style display face with no period, feature list, or button beneath it, no further card copy having been verified. The middle card carries a thin signal-blue accent band at its top as the only distinction. The heading reveals with the 1,000 ms spring-like fade-and-rise; the toggle and cards rest settled, and the prices never count, flip, or change.

## Try Relayloop for free

The booking section carries the heading reading exactly "Try Relayloop for free" and the line reading exactly "Get your free demo" above a white form panel. The panel holds three labelled fields in exact order, reading exactly "Your name", "Email", and "Company", then three quiet step lines in exact order reading exactly "Select a date & time", "Add your team members", and "Confirm your booking", and finally a black pill button reading exactly "Book demo". The fields are plain inputs that accept typing and nothing more; the button is inert, sends nothing, and no confirmation, error, or calendar ever appears, whether the form ever submitted never having been verified. The heading reveals with the 1,000 ms spring-like fade-and-rise and the panel rests settled.

## Footer

The footer stands on the deep pine ground with white text. It carries the large wordmark reading exactly "RELAYLOOP", the line reading exactly "Built for busy teams", and the contact line reading exactly "hello@relayloop.example", in that order, and nothing else: no link columns, social row, newsletter field, or legal line was ever verified, so none is built. The footer rests settled and every item in it is inert.

## §8A Motion Table

Rendered capture at 1440 by 900 and 390 by 844 scrolled the page and hovered controls at each step, clicking nothing that could consent to anything. The desktop page measured 10,827 px tall and the mobile page 12,355 px tall, with no errors at either size. On desktop, 2,537 animations were recorded as started and 2,576 as cancelled or otherwise ended; on mobile, 1,787 started and 1,731 cancelled or ended. Headline findings against the earlier observation-and-stylesheet table, in which every duration was unrecorded: first, the slow opening is now timed precisely as a staged hero entrance rather than a single blurred wordmark — the hero text settles over 1,000 ms with delays of 600 to 800 ms, then the dashboard panel and floating pills rise forty pixels and fade in over 1,200 and 1,330 ms companion animations with delays from 1,500 to 2,200 ms, confirming the observed several-second assembly and replacing the untimed description; the blank screen and blurred wordmark themselves are not built. Second, the scroll fade-and-slide is timed as a word-and-line rise of about ten pixels over 1,000 ms with a spring-like easing and delays staggered in 50 ms steps to 350 ms, where the earlier table could only say about a second, smooth; that timing is built for section headings, while the rest of each section rests settled. Third, hover is real after all: opacity transitions at 200 ms with ease-out were recorded 2,198 times on desktop and 1,607 times on mobile across small elements and icons, contradicting the earlier no-distinct-change observation on the demo button; a quiet opacity shift is built for links and buttons, its exact endpoints not having been captured. Fourth, a 400 ms spring-like animation repeated 136 times on desktop and 24 times on mobile on a handful of elements, sampled with a stretched scale transform, could not be identified with any verified control, so it stays recorded only and no scaling element is built. Fifth, the stylesheet's measured 150 ms and 400 ms shorthand durations and its single measured easing were only partly seen rendered: the 400 ms value appears in the unidentified spring animation and a few colour transitions, the measured easing appears exactly in the hero text entrance, and no 150 ms transition was recorded at all. Finally, hundreds of short fractional-duration opacity transitions, a single 10,000 ms linear animation at load, and a few colour transitions were recorded with no verified identity; all stay recorded only, and the pricing toggle and booking form showed no recorded motion at all, so both rest static.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hero text settle | Load | Hero label, headline, paragraph | Each fades from invisible to fully visible while settling down from 10 px above rest; sampled from near-invisible at a −10 px offset to full opacity at rest | 1,000 ms | 600, 700, 800 ms in order | cubic-bezier(0.44, 0, 0.56, 1) | Opacity and transform; one iteration, fill both | Rendered identically at both sizes; built |
| Dashboard and pills rise | Load | Wide dashboard panel and floating notification pills | Each fades in while rising 40 px to rest; sampled from near-invisible 40 px below rest to fully visible at rest | 1,200 ms rise with 1,330 ms fade companion | 1,500 to 2,200 ms, steps of 100 ms | Spring-like easing for the rise, linear for the fade | Opacity and transform; one iteration, fill both | Rendered at both sizes, fourteen elements; built, replacing the untimed progressive appearance |
| Section heading rise | Scroll into view | Section headings, word and line spans | Fades in while rising about 10 px to rest; sampled from near-invisible at about a 10 px offset to full opacity | 1,000 ms | 0 to 350 ms, steps of 50 ms | Spring-like easing | Opacity and transform; one iteration | Rendered at both sizes; built for headings, sections otherwise settled |
| Control opacity answer | Hover or focus | Navigation links, buttons, small icons | Opacity shifts quietly and reverses on leave; exact endpoints not captured, built as full to about three-quarter opacity | 200 ms | 0 ms | ease-out | Opacity only | Rendered 2,198 starts desktop, 1,607 mobile; built, contradicting the earlier no-hover observation |
| Unidentified scale spring | Not recorded, repeated during scroll and hover | A handful of unidentified elements | Spring-like movement sampled with a stretched scale transform, about 1.75 by 0.63 settling toward rest; identity and purpose unverified | 400 ms | 0 ms | Spring-like easing | Transform and opacity | Rendered 136 starts desktop, 24 mobile; recorded only, nothing built |
| Colour transitions | Hover or focus | A few text links | Colour and underline colour shift; endpoints not captured | 400 ms, with a few shorter remnants | 0 ms | cubic-bezier(0.44, 0, 0.56, 1) | Colour | Rendered a handful of times, more on mobile; recorded only, the opacity answer is built instead |
| Interrupted transition remnants | Scroll and hover churn | Small elements and icons | Short fractional opacity transitions, the remains of interrupted or reversed changes | About 27 to 198 ms, varying | 0 ms | ease-out | Opacity | Rendered hundreds of times; recorded only |
| Load timeline placeholder | Load | One hero-area element | A single long linear animation with no sampled visual change identified | 10,000 ms | 0 ms | linear | Not recorded | Rendered once at each size; recorded only, no gate or preloader built |
| Stylesheet-only durations | Not recorded | Unidentified | Measured shorthand durations of 150 ms and 400 ms; the 400 ms value rendered in the rows above, the 150 ms value never rendered | 150, 400 ms | Not recorded | cubic-bezier(0.44, 0, 0.56, 1) measured | Not recorded | Stylesheet only for 150 ms; not built |
| Pricing toggle and booking form | Activation, never verified | Billing toggle, form fields, booking button | No recorded motion; prices and form rest static | Not recorded | Not recorded | Not recorded | Not recorded | Build mechanism; toggle and button inert, nothing submits |

No other motion exists in the build: no parallax, carousel, counter, image zoom, marquee, or decorative loop. The kinetic character is a slow, confident assembly at load — text settling, then the dashboard rising into place pill by pill — followed by gentle heading rises and quick, quiet answers under the pointer.

## Responsive

The page was captured rendered at 1440 by 900 on desktop, 10,827 px tall, and at 390 by 844 on mobile, 12,355 px tall; earlier observation covered one desktop size only, so small-screen arrangement beyond the recorded facts is a build decision. Recorded facts: the hero text settle, the dashboard-and-pills rise with its full delay stagger, and the section heading rise recorded identical timings on mobile; the 200 ms opacity transitions recorded at both sizes, hover not being a touch behaviour but the transitions themselves being present; the unidentified 400 ms scale spring recorded far fewer times on mobile; and the page stays one long scroll at both sizes, taller on mobile. Build decisions for narrow screens: keep the wordmark left and the "Plan demo" button right, letting the eight centre links wrap onto a second centred row beneath them rather than building an unverified menu; keep the hero centred in one column at a smaller serif scale, the dashboard panel full width with its pills tucked over its corners; stack the text-and-dashboard block with text above the placeholder; let the four dark-section items wrap two per row; stack the three steps, the feature cards, the story cards, the review cards, and the three pricing cards in one column in order, keeping the toggle centred above the prices; and keep the form panel full width with its fields stacked. Every recorded timing stays identical, and nothing scrolls horizontally.

## What does not exist

- No blank screen, blurred wordmark, preloader, or intro gate; the hero assembles over the cream ground from the first moment.
- No unidentified scaling element; the repeated 400 ms spring could not be tied to any verified control.
- No colour-change hover; only the quiet 200 ms opacity answer is built.
- No 150 ms transition anywhere; measured in the stylesheet, never rendered.
- No feature titles or claims, customer names, story results, reviewer names, ratings, or quote text; those sections are placeholder cards only.
- No working pricing toggle; both options rest shown and the prices never change.
- No working booking submission, calendar, confirmation, or error state; the form is static.
- No navigation destinations, menus, or dropdowns; every link and button is inert.
- No link columns, social row, newsletter field, or legal line in the footer.
- No parallax, carousel, marquee, counter, image zoom, or decorative loop.
- No real photography, dashboard screenshot, logo artwork, or moving media; every image area is a labelled placeholder box.
- No banner, chat widget, award badge, consent prompt, or marketing overlay anywhere.

## Build

Build one self-contained page with no external requests: no web fonts, image files, libraries, or audio or video files. Use a generic elegant serif-style stack for the hero headline, section headings, and prices, and a generic plain sans-serif stack for navigation, body, cards, labels, and buttons. Hold the five measured hex values — #0217fe, #022c22, #0cc793, #fd5622, and #ffb4f9 — as the only hex values, describing cream, white, black, muted grey, and pale blue-grey in words. Lay out the page in exact order: small header with wordmark, eight centre links, and black "Plan demo" pill, links and button answering hover with a 200 ms ease-out opacity shift, all inert; centred hero with "Your workflow, simplified", "Make your software the obvious choice", its paragraph, and inert "Get started", the three text pieces settling down ten pixels while fading in over 1,000 ms with cubic-bezier(0.44, 0, 0.56, 1) at delays of 600, 700, and 800 ms, then the wide signal-blue dashboard placeholder and its three white pills rising forty pixels and fading in over the 1,200 and 1,330 ms companion animations with delays from 1,500 to 2,200 ms; "Make your work run itself" with text left and placeholder right; the deep pine "Why teams choose Relayloop" section with its line and four items; "How Relayloop works" with its three numbered white cards; the six-card features grid; "Success Stories" and "Reviews" with three placeholder cards each; "The right plan for your team" with the inert "Yearly -20%" and "Monthly" toggle above the "Starter" $24, "Growth" $120, and "Scale" Custom cards; "Try Relayloop for free" with "Get your free demo", the three fields, three step lines, and inert "Book demo" button; and the deep pine footer with "RELAYLOOP", "Built for busy teams", and "hello@relayloop.example". Section headings reveal by fading in while rising about ten pixels over 1,000 ms with a spring-like easing and 50 ms stagger steps; everything else rests settled. At narrow widths wrap the navigation, stack every row into one column in order, and keep timings identical. Under reduced motion rest everything fully visible at once and make hover changes instant.

## Verify

- The header shows the "Relayloop" wordmark, the eight centre links, and the black "Plan demo" pill in order, each answering hover with a 200 ms opacity shift and none navigating anywhere.
- The hero label, headline, and paragraph settle in over 1,000 ms at delays of 600, 700, and 800 ms, then the blue dashboard placeholder and its three pills rise forty pixels and fade in on the 1,500 to 2,200 ms stagger, with no blank screen or blurred wordmark before them.
- "Make your work run itself" shows its heading and paragraph beside the labelled automation placeholder, the heading rising about ten pixels over 1,000 ms as it enters view.
- The deep pine section shows "Why teams choose Relayloop", "Automate your workflow in hours, not weeks", and the four items in order with no statistics or logos.
- "How Relayloop works" shows the three numbered steps and their labelled fields in order.
- The features grid shows six labelled placeholder cards with no titles or claims, and "Success Stories" and "Reviews" each show three labelled placeholder cards with no names or quotes.
- "The right plan for your team" shows the "Yearly -20%" and "Monthly" toggle above "Starter" $24, "Growth" $120, and "Scale" Custom, and activating the toggle changes no price.
- "Try Relayloop for free" shows "Get your free demo", the "Your name", "Email", and "Company" fields, the three step lines, and the "Book demo" button, and activating it sends nothing and shows no confirmation.
- The deep pine footer shows "RELAYLOOP", "Built for busy teams", and "hello@relayloop.example" and nothing else.
- At 390 by 844 the navigation wraps, every row stacks in one column in order, the dashboard pills stay over the panel corners, and timings match desktop.
- No preloader, scaling element, colour hover, carousel, counter, banner, consent prompt, marketing overlay, or real media appears anywhere.
