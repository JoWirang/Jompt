---
title: Ponderly Pixel Owl Tutor
sourceUrl: https://kizupi.com
siteType: Landing Page
author: tole
tags: education, kids, pixel-art, landing-page, interactive-demo
---

# Ponderly Pixel Owl Tutor

## Role

You are a front-end builder recreating a warm, playful, parent-facing landing page for a fictional children's maths tutor. Build one polished, self-contained page with semantic HTML, modern CSS, and a small amount of vanilla JavaScript for the interactive sample question, the mobile menu, and the FAQ accordion. Use labelled placeholder boxes and simple inline pixel-art style shapes for every mascot, character, screenshot, and illustration; do not hotlink or invent external imagery.

## Goal

Convince a parent, teacher, or school buyer that this tutor teaches reasoning rather than handing over answers. The page must feel like a friendly paper workbook brought to life: cream paper ground, deep green ink, lime and honey highlights, chunky rounded buttons with a hard offset shadow, pixel characters with speech bubbles, and generous white cards. The single conversion goal, repeated throughout, is starting a free trial; secondary goals are trying one sample problem on the page and browsing free parent guides.

## Rules

- Fictional brand throughout: the product is "Ponderly", its mascot is a small pixel owl, and every person, price, guide, and line of copy below is invented for this replica. Contact links use a `.example` address only, for example hello@ponderly.example.
- No cookie banner, consent bar, marketing popup, chat widget, or newsletter modal anywhere on the page.
- No real logos, photographs, screenshots, or proprietary typefaces. Media is always a labelled placeholder box (for example "Placeholder: pixel owl mascot, front-facing, blinking") or a simple CSS/SVG pixel motif.
- Keep the tone gentle and unhurried. Nothing on the page uses countdowns, streak pressure, timers, leaderboards, or speed scores; the design itself should communicate patience.
- Buttons are chunky pills or softly squared rectangles with a solid offset shadow that compresses on press, never flat ghost buttons as the primary action.
- Respect `prefers-reduced-motion`: disable the bobbing bubbles, pop-in, spotlight ring, and peek slide, and make transitions effectively instant.
- Keep all interactive elements keyboard reachable with a visible focus ring, and give the sample question proper button semantics and a polite live region for feedback.

# Replica Specification

## §1 Palette and type

Use only these measured colours, plus tints and shades mixed from them in words (pale lime wash, muted sage text, warm paper shadow) rather than new hues:

- Warm paper cream `#f6f4ec` — page ground, alternating with a slightly deeper paper tint for banded sections.
- Deep green-black ink `#14201a` — headlines, body text, outlines, and the hard offset shadows.
- Pine green `#177a43` — primary buttons, links, ticks, and highlighted words in headlines.
- Bright lime `#c6f36b` — marker-style highlight behind key words, the trial button in the header, and the spotlight ring around the demo card.
- Honey yellow `#ffb930` — the floating "try it" pill, answer chips' accent state, and small star/sparkle motifs.
- Tangerine `#ff7a2f` — sparing warm accent for one buddy character, small badges, and the second speech bubble's tail detail.
- Near-black night green `#111914` — the full-bleed privacy section background, with cream text on top.

White cards sit on the paper ground with a thin warm-grey rule border and a soft, low shadow. Corner radii are friendly: roughly 10–14px on buttons and small cards, 18–22px on large cards, and fully round 999px pills for chips, badges, and the floating try pill. A subtle pixel dither strip (tiny checker of ink dots fading out) edges the top or bottom of a few banded sections, reinforcing the pixel-art identity without imagery.

Type, described by character only: headlines use a chunky, slightly quirky rounded grotesque with tight leading and large optical sizes, set in sentence case with occasional lime or pine marker highlights behind a single word. Body copy uses a highly legible humanist sans with open letterforms and generous line height, sized around 15–17px, with smaller 13–14px captions in muted sage. Speech bubbles and tiny handwritten annotations ("take your time", arrows pointing at the demo) use a casual marker handwriting style. Headline scale is fluid, roughly clamp(42px, 5.6vw, 68px) for the hero and stepping down through the mid-30s for section titles. Layout container is about 1180px maximum with comfortable side padding; reading columns cap near 58–68 characters.

## Header

A sticky, paper-cream header with a thin bottom rule. Left: a small pixel-owl placeholder mark beside the wordmark "Ponderly" in the display face. Centre or right: plain text nav links — Parents, Teachers, Schools, Help. Right: a quiet "Sign in" text link, a small account pill with two tiny pixel face placeholders and an arrow, and a lime pill button reading "Try Ponderly FREE for 7 days!" with a tiny pixel owl peeking from behind its edge. On narrow screens the nav collapses behind a hamburger button whose two bars morph into a close cross; the lime trial pill stays visible beside it. The peeking owl slides sideways when the trial pill is hovered or when the page scrolls past the hero, as if ducking out of the way.

## Hero

Two-column hero on desktop, stacked on mobile, on the paper ground. Left column: a huge display headline, "The maths tutor that asks *why*." with "why" on a lime marker highlight and a full stop in pine. Beneath it, a short paragraph: "Ponderly is a pixel owl who helps children think it through: it listens, asks 'how do you know?', and never rushes to the answer." Then a row of two chunky buttons — a pine primary "Try Ponderly FREE for 7 days" and a white secondary "Try a problem" that scrolls to the demo card — followed by a small muted price line: "Then just $7/mo billed yearly, or $12/mo. Cancel anytime." Right column: a large labelled placeholder scene, "Placeholder: pixel owl tutor and a smaller buddy character on a paper-textured stage", with two rounded speech bubbles floating above the characters, each gently bobbing out of phase with the other; one bubble says "How do you know?" and the other "Take your time." Small pixel sparkles and a dither strip decorate the scene's base.

## Trust strip

Directly under the hero, a row of four short reassurance items separated by thin rules, each with a small pixel icon placeholder, a bold label, and a one-line caption: "Years 1–6 / Every lesson, every year group"; "Gentle hints / Only as much help as they need"; "Worlds to explore / Each with its own buddy"; "English and Spanish / Read, captioned and spoken". On mobile this becomes a two-by-two grid.

## Interactive sample question

A banded section on the deeper paper tint. Heading: "It doesn't give the answer. It asks." with "asks" highlighted, and a supporting line explaining that hints arrive one small step at a time. The centrepiece is a white demo card, outlined and ringed with a lime spotlight when it first scrolls into view. Inside the card: a row of small step-progress segments, a status line ("No hints yet · Ponderly waits"), a label "Year 1 sample · Take-away", and the question "Mia gave away 4 marbles. She has 6 left. How many did she start with?" Below, the owl's speech line "Take your time. I'm right here." in the handwriting style, then three large answer chips (3, 6, 10), an "I'm stuck" soft chip, and a "New question" text button. Choosing a wrong answer gets a kind, non-punishing response and an invitation to try again; choosing the right one asks "How did you work that out?" before celebrating; "I'm stuck" reveals one hint at a time and fills a step segment each time. Under the card, a caption notes that a real lesson is about twenty minutes of problems like this, read aloud at the child's level, followed by the trial button row again and a quiet link, "Or print a free Year 1 worksheet".

## How it works

Three white cards in a row, each with a pixel icon placeholder, a bold heading, and two lines of copy: "A maths engine checks every step — exact arithmetic, never guessed by a chatbot."; "Teaching rules decide every move — a fixed plan picks when to wait, hint, or ask 'how did you get that?'"; "Said kindly, out loud — every problem is read aloud; answer by voice or by tapping." Cards lift very slightly on hover with the offset shadow deepening; no other movement.

## Parent control

Heading "You're in charge. Without hovering." with a short intro about seeing what was learned and where it was hard. A two-column layout: left, a labelled placeholder panel, "Placeholder: parent progress dashboard with weekly summary and skill groups"; right, a stacked list of four items with small tick or icon placeholders — "A weekly note" (what they learned, in their own words, every Monday morning), "A Progress page" (this week at a glance, skills by group, ideas to try at home), "Settings behind a PIN" (lesson length, tracks, and language stay yours to change), and "Private by default" (a nickname, not a name; no ads, no trackers) with a small Privacy link. A pine button "Set up your family" closes the section.

## Homework guides

Heading "Homework tonight? Free help for parents." with copy about short guides to current classroom methods, each with a worked example, plus free worksheets for every year group. A row of pill links for Year 1 through Year 6, then "All parent guides" and "Free worksheets" links. Below, a grid of six guide cards, each a white card with a small pixel motif placeholder, a title, and a one-line description: "How to do long division", "Subtraction with regrouping", "The area model for multiplication", "Equivalent fractions", "Number bonds", and "Help with word problems". Cards are links with a small arrow that nudges right on hover.

## Classroom section

A banded section aimed at teachers. Heading "Practice at home that sounds like your classroom." Copy explains the tutor asks "how do you know?", waits before hinting, and never hands over the answer, giving children a place to practise reasoning between lessons. Two buttons: "Try it yourself" (white) and "Talk to us" (pine). Beneath, four short feature items in a two-by-two or four-across arrangement: "Reasoning first", "Hints, not answers", "Room for every learner" (read aloud with captions, a dyslexia-friendly type option, help in Spanish), and "Families stay in the loop".

## Privacy section

Full-bleed night-green section with cream text. Heading "Ready for your families. Private by design." Copy notes it runs in the browser on tablets families already have and keeps children's data to the least a tutor can work with. Two buttons, one lime and one outlined cream: "Talk to us" and "Read the privacy policy". Four items in a grid with small lime ticks: "No child accounts" (children never sign in or type an email), "No ads, no trackers" (children never see prices or anything to buy), "Parents in control" (see, export, and delete everything at any time), and "Nothing to install" (works in the browser, or add it to the home screen).

## FAQ

Heading "The things parents ask first." with a line that every family starts with a free trial and an invitation to write to hello@ponderly.example. A numbered accordion list, numbers in muted sage (01, 02, 03 …), each row separated by a thin rule, question in bold display type, answer expanding beneath. Include around eight invented questions covering: price and what is included; why a card is asked for at trial start; what device is needed; whether it is a chatbot (it is not — a checked engine and prepared lines); how it teaches; whether it drills number facts (a little, never timed); how long a lesson runs; and whether a second parent can follow along. Only one answer open at a time; the plus marker rotates into a cross.

## Final call to action

Centred closing block on paper: a medium pixel-owl placeholder, heading "Say hello to Ponderly." and the line "Set up your family in a minute. Ponderly takes it from there." The pine trial button and a white "Contact us" button side by side, the muted price line beneath, and a row of three small ticked reassurances: "7-day free trial", "Years 1–6", "No ads, no trackers".

## Footer

Simple footer on the deeper paper tint with a top rule: left, the wordmark and "© Ponderly · Made for curious kids."; right, two or three columns of small text links — About, Pricing, Guides, Free worksheets, Help, Privacy, Terms, Changelog, Contact. Links are muted sage and turn pine on hover. Nothing else: no social icon row, no newsletter form, no badges.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load / new speech line | Owl speech text | Fades in while rising a few pixels (pop) | 220ms | ease-out |
| Ambient loop | Two speech bubbles above hero characters | Gentle vertical bob, second bubble offset by a negative delay so they alternate | 2400ms, infinite, second delayed −1200ms | ease-in-out |
| Hover / scroll state change | Peeking owl behind header trial pill | Slides sideways out from behind the pill | 420ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Hover | Header trial pill and primary/white/lime/ink buttons | Background colour shifts | 120ms | ease |
| Press | Chunky buttons | Offset shadow compresses and button settles down | 80ms | not recorded |
| Hint requested | Step-progress segments in demo card | Segment fills with colour | 160ms | ease |
| Tap | Mobile menu icon bars | Bars rotate/morph into a close cross | 160ms | ease |
| Demo card scrolls into view | Demo card spotlight ring | Lime ring expands and fades around the card | 1600ms | ease-out |
| Next hint / next question | "Next" row inside demo card | Fades in rising a few pixels | 260ms | ease-out |
| Hover | Pixel character placeholders in cast row | Slight scale/translate lift | 120ms | not recorded |
| Hover | Account pill arrow in header | Arrow nudges sideways | 150ms | not recorded |
| Scroll reveal of ordinary sections | Section headings and cards | not recorded | not recorded | not recorded |
| FAQ open/close | Answer panel height | not recorded | not recorded | not recorded |

All ambient and entrance motion is removed under `prefers-reduced-motion`. No parallax, marquee, autoplaying carousel, or scroll-jacking exists anywhere on the page.

## Responsive

Breakpoints cluster around 960px, 900px, 720px, 560px, 520px, 420px, and 360px. Above roughly 900px the hero, parent-control, and classroom sections use two columns and card rows run three or four across. At and below about 900px those columns stack, the hero scene moves under the copy at a reduced height, and guide cards go two across. At and below about 720px the header nav collapses into the hamburger menu while the trial pill remains, buttons in a row stretch full width and stack, and the trust strip becomes two-by-two. At 560px and below, guide and feature grids become single column, FAQ numbers shrink, and section padding tightens. At 420px and 360px the hero headline steps down further, answer chips stay three-across but narrower, and the trial pill label shortens so nothing overflows; the page must never scroll horizontally at 390px or 360px wide. Touch targets stay at least about 44px tall, with primary buttons around 50px.

## What does not exist

- No cookie or consent banner, popup, modal, toast, or chat bubble.
- No pricing table on this page; price appears only as a one-line note under trial buttons.
- No testimonials, star ratings, press logos, school logos, or user counts.
- No video, autoplay media, carousel, marquee, countdown, or animated counter.
- No sign-up form, email capture, or account creation flow on the page itself; buttons are links.
- No blog feed, search box, language switcher in the header, or dark-mode toggle; the single dark section is the privacy band.
- No timer, score, streak, or leaderboard anywhere in the demo card.

## Build

Build a single page with semantic landmarks (header, nav, main, section, footer), one `h1`, and section headings in order. Implement the palette as CSS custom properties using only the seven colours above, deriving tints with `color-mix` in words rather than extra hex values. Draw pixel motifs with small inline SVG rects or CSS box-shadow pixel art, and use labelled placeholder boxes with dashed warm-grey borders for the owl, buddy, dashboard, and guide motifs. Wire the demo card with a tiny state machine: three answer chips, a hint ladder of at most three hints filling the step segments, kind feedback text in a polite live region, and a "New question" reset that swaps in a second invented problem. Add the spotlight ring once, when the demo card first enters the viewport, and the peeking-owl slide on trial-pill hover and after scrolling past the hero. The FAQ is a single-open accordion with buttons, `aria-expanded`, and rotating plus markers. Everything must work with JavaScript disabled except the demo interactions and accordion, which should degrade to readable static content.

## Verify

- Check at 1440×900 and 390×844: header, hero, trust strip, demo card, all sections, FAQ, final call to action, and footer render in order with no horizontal scroll and no overlapping bubbles.
- Confirm only the seven specified hex colours appear in the stylesheet, and no real brand names, real prices, real people, or non-`.example` contact addresses appear anywhere.
- Exercise the demo: wrong answer, right answer, three hints filling the segments, and new-question reset all update the live region politely.
- Hover and press every button type to confirm the 120ms colour shift and 80ms shadow compression; confirm the peeking owl slides at 420ms with the overshoot curve and the bubbles bob at 2400ms out of phase.
- Toggle reduced motion and confirm bobbing, pop, spotlight, and peek motion stop.
- Open the mobile menu and each FAQ item by keyboard alone, with visible focus throughout.
- Confirm there is no banner, popup, form, pricing table, testimonial, or social row anywhere on the page.
