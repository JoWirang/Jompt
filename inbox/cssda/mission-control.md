---
title: Anvil & Signal
sourceUrl: https://missioncontrol.co/
siteType: Agency & Studio
author: agot
tags: agency, branding, startups, portfolio, lime
---

# Anvil & Signal

## Role

You are a senior front-end engineer and interaction designer rebuilding a single-page marketing site for a fictional design studio. Reproduce the layout, rhythm, motion, and component behaviour described below as closely as possible, using only the fictional brand, people, clients, and copy in this specification. Every photograph, film frame, logo, and portrait is a labelled placeholder; never use a real person's photograph and never invent a real company.

## Goal

Build one long, light, editorial homepage for Anvil & Signal, an artificial-intelligence-native branding and product-design studio for early-stage companies. The page must feel calm and spacious at rest, then reward scrolling and hovering with precise, measured motion: a short fade on load, a wide studio film that drifts slightly as it passes through the viewport, image reveals that open like shutters, work cards that rise with a small overshoot, stacking client-story cards, a dark team and questions section, and a saturated lime footer. The visitor should understand, in order, what the studio promises, what it has made, what changed for three clients, what it can be hired to do, who leads it, and how to start a conversation.

## Rules

- One page, semantic landmarks: fixed header, main, eight named sections, footer. Add a skip-to-content link as the first focusable element.
- Fictional content only. Contact address is hello@anvilsignal.example and it must appear mid-sentence or inside a link label, never as a bare sentence ending. Any other link uses an .example address mid-sentence in the same way.
- Money and counts in prose are written in words, for example sixty-five million, three times, twenty banks. Never use a currency symbol or a currency code.
- Media are labelled placeholders with descriptive alt text, for example a grey-green panel labelled studio film placeholder, work artwork placeholder, or team photograph placeholder. Do not hotlink stock imagery of people.
- Motion values in the motion table are exact. Do not replace them with a generic fade-up library default. Where a row says not observed, build the stated fallback and do not claim a measured value.
- Honour prefers-reduced-motion: reduce everywhere, as specified in the responsive and motion sections. Content must never depend on an animation finishing in order to become visible or usable.
- Keyboard focus must remain visible, the questions accordion must work with buttons and aria-expanded, and the work rail must be operable with previous and next buttons as well as dragging.
- No live browser observation was available for this capture beyond the fetched document, its stylesheets and scripts, and a rendered animation capture. Hover-only states that could not be operated are labelled honestly in the motion table.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet custom properties:

- Page background warm off-white #f8f8f7.
- Ink near-black green-grey #161716, used for text, the dark sections, and button borders.
- Primary lime #d6ff53, used for the footer field, the interview feature card, and small highlights. Text on lime is always #161716.
- Border grey #d9dbd7; muted panel #edeeeb; muted text #5c6059; focus ring deep olive #536b00.
- Film panel and error panel deep green-black #171b15; section-number disc #343530 with off-white numerals; on dark sections the disc inverts to #d6d8d2 with ink numerals.
- Footer gradient runs #efffbd at the top through #d6ff53 at forty-eight percent to #bce779 at the bottom, on an oversized layer inset by negative twelve percent so its slow drift never exposes an edge.
- Work artwork placeholders may use saturated fictional colour fields, for example violet, coral, cobalt, and amber gradients, but the chrome of the page stays off-white, ink, and lime.
- Hairlines on dark sections are white at roughly sixteen percent opacity; hairlines on light sections are #d9dbd7.

Type:

- One grotesque sans family throughout, in the spirit of a neutral Swiss grotesque: regular four hundred for body, medium five hundred to eight hundred for headings and labels. Fallback stack Arial, Helvetica, sans-serif. A monospace stack is reserved for tiny tabular numerals if needed.
- Body text clamps from sixteen pixels to eighteen pixels; lead text from eighteen to twenty pixels; statement text from twenty-eight to fifty-four pixels. At very wide viewports these clamps step up slightly.
- The hero headline is the largest type on the page, tight letter-spacing around negative two and a half percent, line-height near one, balanced wrapping, two short lines on desktop.
- Section labels are fourteen to eighteen pixels, medium weight, with a twenty-two-pixel circular number disc before the words.
- Buttons are fifteen pixels, medium weight. Questions in the accordion clamp from twenty to twenty-eight pixels.
- Numerals in statistics use tabular figures so columns of figures align.

Layout constants:

- Content shell is full width to a maximum of one thousand nine hundred and twenty pixels, side gutter clamp twenty-four pixels, four viewport-width units, seventy-two pixels.
- Surface corner radius clamps from sixteen to twenty-eight pixels; the film frame, cards, header pill, and buttons share it, with buttons effectively pill-shaped at forty-four pixels tall.
- Several sections use a one-to-two column grid with a forty-pixel gap: a narrow label column on the left, wide content on the right.

## §2 Fixed header

The header is fixed, inset twelve pixels from each side and at least twelve pixels from the top, maximum width one thousand eight hundred and ninety-six pixels, padding fourteen pixels vertical and gutter-minus-twelve horizontal, corner radius matching the surface radius, transparent with a transparent one-pixel border at rest. Left: the Anvil & Signal wordmark as text with a small geometric mark. Centre-right: a primary navigation with two text links, Our experience and Why us, gap clamping from twenty to forty pixels. Right: a pill contact button labelled Let's talk, minimum width one hundred and forty-two pixels, height forty-four pixels, two-pixel ink border, transparent background, fifteen-pixel medium text, with a small arrow glyph.

Each navigation label carries a one-pixel underline that scales from zero to full width on hover, transform origin at the right edge so it appears to draw in from the right, over three hundred and fifty milliseconds with cubic-bezier(0.16, 1, 0.3, 1). The header itself transitions transform over two hundred and eighty milliseconds with cubic-bezier(0.22, 1, 0.36, 1) and opacity over one hundred and eighty milliseconds when it hides or returns on scroll; when focus is inside the header it must snap back fully opaque with no transition, so keyboard users never lose it. The contact button transitions background over two hundred and fifty milliseconds and transform over three hundred and fifty milliseconds with the same ease-out curve, and presses down to scale nought point nine seven while active. On narrow screens the navigation moves to a second row spanning the full header width with a twenty-eight-pixel gap, and the contact button stays on the first row.

## §3 Hero intro

Below the header, the intro section opens with generous top padding so the headline clears the fixed header. The headline reads, on two lines: You are building a company. We are in. Directly beneath, a summary paragraph at lead size, maximum width about forty characters per line, reads: Brand, product, and websites from an artificial-intelligence-native design and branding studio. A detail row follows with two small items separated by wide space: Established two thousand and twenty-five, and From a northern harbour city, together worldwide. Keep the hero almost empty: no hero image, no badge row, no scroll indicator. The emptiness is the design.

On load, under no-preference motion, the headline, summary, and film section run a nine-hundred-millisecond opacity fade from zero to one, fill mode both, plain linear easing as rendered. The summary is delayed sixty milliseconds and the film section one hundred milliseconds, so the eye lands on the headline first. Under reduced motion there is no fade and everything is simply present.

## §4 Studio film

Immediately after the intro sits a wide film frame, side padding fourteen pixels so it nearly touches the viewport edges, aspect ratio about two point nought four to one, corner radius matching the surface radius, background #171b15, white text, overflow hidden. Inside are three layered muted looping inline films, represented in the build by three labelled placeholder layers reading studio film placeholder one, two, and three, cross-fading or cycling so only one layer is active at a time; the first layer loads eagerly with a poster placeholder, the other two are lazy. A large wordmark watermark sits inside the frame at forty-four percent width. A circular playback toggle, forty-four pixels, sits at one corner with a play or pause glyph; its backdrop disc transitions background and border colour over one hundred and eighty milliseconds on hover. If a film fails, an error panel in #171b15 covers the frame with a short message and an underlined retry link.

Scroll behaviour: on viewports at least nine hundred and one pixels wide with a fine pointer and no reduced-motion preference, the active film layer is scaled to one point nought eight and translated vertically by a drift value that moves between negative twelve and positive twelve pixels as the frame crosses the viewport, computed from scroll progress and applied through a custom property with requestAnimationFrame throttling. The drift is subtle parallax, never a jump. On touch devices, narrow screens, or reduced motion, the film is static at scale one. This drift was verified in script logic; its exact rendered pixel path was not sampled frame by frame, so implement the stated range faithfully rather than inventing a larger effect.

## §5 The studio statement

A two-column section, label column left with disc number one and the words The studio, content column right. The statement headline at statement size reads: We are hungry to make our best work. We work with founders who feel the same. Two body paragraphs follow: the studio works directly with founders to build brands and digital products from first launch to the next stage of growth; its leads sit in one harbour city while a distributed senior team works across time zones. A text link with an arrow, Why we started Anvil & Signal, closes the section. The statement, label, and link each fade from opacity zero to one over three hundred and twenty milliseconds ease-out when they first enter the viewport, the link delayed sixty milliseconds, triggered by an intersection observer with threshold zero and a root margin of negative twenty-four pixels at the bottom. Each element animates once and then stays.

## §6 Selected work rail

Label row: disc number two, Selected work, and a quiet note, Projects created at a previous studio, plus previous and next circular buttons, forty-four pixels each, one and a half pixel border in mid grey #858980, transparent background. Below, a horizontal rail of eleven portrait work cards. Each slide is flex-basis the smaller of seventy-nine viewport-width units and a clamp from three hundred to four hundred and ten pixels, with left padding equal to the work gap, which clamps from fourteen to twenty pixels. Each card has aspect ratio seven hundred and forty-four to one thousand one hundred and sixty, cursor grab, text selection disabled, artwork placeholder filling the card, a small client wordmark placeholder near the top, and a summary line near the bottom, for example A new identity for decentralised finance, A gifting experience that brings brands and fans closer, A redesigned site for payables automation, A site for a longevity investment fund, An artificial-intelligence-first approach to payroll, Redesigned onboarding for a banking application, A platform built to grow a partner ecosystem, A bold identity for the next wave of digital assets, A global mobile experience ready for what is next, A new experience for savings planning, and Brand, website, and product built from zero. Client names on the cards are fictional: Northbeam Finance, Giftloop, Ledgerline, Longview Capital, Paynest, Harbor Bank, Partnergrid, Waveform Assets, Globe Mobile, Nestworth, and Zeroform. Use no real client name anywhere.

Motion: as each card first enters, it runs a six-hundred-and-fifty-millisecond keyframed rise: opacity zero and translateY twenty pixels at offset zero with cubic-bezier(0.22, 1, 0.36, 1), opacity one and translateY negative four pixels at offset sixty percent with ease-in-out, translateY one pixel at offset eighty-two percent with ease-out, settling at zero. Delays stagger by position, capped at one hundred and forty milliseconds; rendered delays of zero, seventy, and one hundred and forty milliseconds were captured. On hover, under hover-capable no-preference conditions, the artwork scales to one point nought three five over eight hundred and fifty milliseconds with cubic-bezier(0.22, 1, 0.36, 1) while the summary lifts four pixels over six hundred milliseconds with the same curve. The rail scrolls or drags horizontally; previous and next buttons move it by one card. The exact drag physics and snap behaviour were not observed live, so implement a native scroll-snap rail with smooth programmatic scrolling and say so in code comments rather than faking measured physics.

## §7 Client milestones

Label row: disc number three, Client milestones, with the line From first launches to funding rounds, industry adoption, and public listings. Three large story cards stack vertically, each a two-column grid, nought point nine two fractions to one fraction, gap thirty-two pixels by a clamp of thirty-two to eighty-eight pixels, padding clamping from twenty-eight to sixty-four pixels, one-pixel border in a per-card highlight colour, corner radius matching the surface radius. Each card carries a client wordmark placeholder, a headline, a short paragraph, a Visit link with an arrow, and three statistics with large tabular numerals and small captions.

Card one, Nestworth: headline From zero to one, to a later funding round. Statistics: sixty-five million raised in a spring funding round; three times annual revenue growth four years running; fifteen trillion in client assets served by its advisory firms, written in words in the caption and as a compact figure only if the figure itself carries no currency symbol. Card two, Ledgerloop: headline Bootstrapped. Adopted by banks. Statistics: more than twenty banks and lenders adopting the white-label product; more than one hundred partners building businesses on it; two billion in combined annual revenue of signed customers and merchants, again in words. Card three, Paybridge: headline Redesigned. Then listed. Statistics: one point two billion initial public offering; four point three billion private valuation in the prior round; one hundred and three percent revenue growth ahead of listing.

The cards use a stacking scroll effect on desktop: each card sticks briefly while the next slides over it, with a slight scale or offset difference per index. Under reduced motion the stacking is removed entirely, cards return to normal flow, and transforms are forced off. The precise stacking offsets were present in style rules but not sampled in the rendered capture, so keep the effect restrained: sticky top offset increasing by a few pixels per card, no rotation.

## §8 Capabilities

A two-column section on the light background: label disc number four, Capabilities, with the statement Brand, product, and web. Built for early-stage companies, and a paragraph about flexible engagements from focused brand sprints to ongoing design support. The right column lists five capability rows separated by hairlines, each with a heading and one sentence: Brand identity, visual identities and brand systems that give a company a distinct, consistent presence. Digital products, user flows, interfaces, and design systems that make complex products intuitive. Websites, web experiences that explain the product, build trust, and help people take the next step. Development, custom, low-code, and artificial-intelligence-assisted builds for websites and digital products. Content, two- and three-dimensional visuals, illustration, icons, film, social content, and pitch decks. Rows fade in over three hundred and twenty milliseconds ease-out on first entry, statement first, supporting copy delayed sixty milliseconds.

Between the studio and capabilities sections, photographic placeholders use a shutter reveal: a window whose clip-path and transform animate over one thousand and fifty milliseconds with cubic-bezier(0.22, 1, 0.36, 1) while opacity animates over five hundred and fifty milliseconds, all delayed by a per-item reveal delay of zero, eighty, one hundred and sixty, or two hundred and twenty milliseconds. The image inside settles from a slight scale over nine hundred milliseconds with the same curve, and on hover scales to one point nought three five with the delay removed. Under reduced motion the clip is removed, opacity is one, and there is no transform.

## §9 The team

A dark section, ink background, off-white text, top padding clamping from forty-eight to ninety-six pixels, bottom from sixty to one hundred and twelve. Label disc number five, inverted disc, The team. Statement: Fifteen-plus years of experience. Hands-on from day one, with the plus written as a word or a plain numeral, never as decoration. Copy names the fictional founders, Elena Rook and Jonas Feld, design directors with more than fifteen years of experience whose earlier work spanned search, messaging, social, and payments products at a previous studio; invent no real employer. A lime interview feature card, maximum width forty-three rem, padding twenty-four by twenty-eight pixels, radius matching the surface radius, contains a short line about reading an interview with the founders and an arrow action; its background transitions over one hundred and eighty milliseconds on hover and the arrow translates three pixels right and three pixels up over four hundred milliseconds with cubic-bezier(0.22, 1, 0.36, 1).

Below, a twelve-column photograph grid, row gap clamping from twenty-four to forty-eight pixels, column gap from sixteen to thirty-two. Four labelled placeholders: a main studio photograph spanning columns one to seven at eighty-five percent width, a detail photograph columns eight to twelve, a tote-bag detail lower left columns two to six, and an orbit detail lower right columns eight to twelve pushed down by a sixteen-percent top margin. On fine-pointer viewports at least seven hundred and sixty-one pixels wide with no reduced-motion preference, each photograph drifts vertically by a small per-photo offset as the section scrolls. On mobile the grid collapses to one column with twenty-four-pixel gaps. No faces: every placeholder is labelled team photograph placeholder with a neutral panel.

## §10 Questions

Still on the dark background, label disc number six, FAQ, in a one-to-two grid with a forty-pixel gap and a top hairline. Six accordion items, each separated by a hairline: Why Anvil & Signal, When should we bring you in, How do you use artificial intelligence, Who will we work with, Do we need to be in your city, and How do we get started. Answers are two to four short paragraphs in fictional copy: senior leadership and human creativity lead, intelligent tools support exploration, research, and project operations, the founders stay hands-on, remote collaboration is normal, and getting started means writing to hello@anvilsignal.example with a little about the company, the help needed, and the launch timing, with that address mid-sentence. Question buttons are full width, padding twenty-five pixels vertical, text clamping from twenty to twenty-eight pixels, colour transitioning over one hundred and eighty milliseconds on hover, with a chevron that swaps between down and up states. Panels animate height from zero to their measured content height over two hundred milliseconds ease-out using the standard accordion keyframes, and reverse on close. Under reduced motion, panel animation and transitions are removed and panels open instantly. Only one panel needs to be open at a time; whether the original allows several open at once was not observed, so single-open is the stated build choice.

## §11 Footer

The footer field is lime with the animated gradient layer described in the palette section drifting behind the content: on entry the gradient layer runs a three-thousand-two-hundred-millisecond transform from translateY four percent scale one point nought four to rest, cubic-bezier(0.22, 1, 0.36, 1), fill both. A huge closing line reads We would love to hear from you, followed by a contact action showing hello@anvilsignal.example inside the link, with an arrow that translates three pixels right on hover over four hundred milliseconds. The contact action fades in over three hundred and twenty milliseconds ease-out delayed sixty milliseconds. The bottom row carries the year two thousand and twenty-six, the studio name, a privacy policy link, social links labelled Instagram, Facebook, and LinkedIn pointing to .example addresses mid-sentence in any surrounding text, and the sign-off line From a northern harbour city, and everywhere. Footer side padding matches the shell gutter, top padding clamps from sixty-four to one hundred and four pixels minus twenty-four, bottom padding thirty-two pixels.

## §8A Motion Table

| Trigger | Element and property | From to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|
| Page load | Hero headline opacity | 0 to 1 | 900ms, delay 0ms | linear as rendered | CDP rendered |
| Page load | Hero summary opacity | 0 to 1 | 900ms, delay 60ms | linear as rendered | CDP rendered |
| Page load | Film section opacity | 0 to 1 | 900ms, delay 100ms | linear as rendered | CDP rendered |
| Scroll down and up | Fixed header transform and opacity | shown to hidden and back | 280ms transform, 180ms opacity, delay 0ms | cubic-bezier(0.22, 1, 0.36, 1) and ease | CDP rendered |
| Hover | Navigation label underline scaleX | 0 to 1, origin right | 350ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS measured, hover not operated live |
| Hover and press | Contact button background, transform | transparent to filled, scale 1 to 0.97 active | 250ms background, 350ms transform | ease and cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| Scroll through viewport | Studio film layer translateY and scale | drift negative 12px to positive 12px, scale 1.08 held | scroll-linked, no fixed duration | linear with scroll progress | JS literal, pixel path not sampled |
| Hover | Film playback disc background and border | resting to highlighted | 180ms | ease | CSS measured |
| First viewport entry | Section labels, statements, rows opacity | 0 to 1 | 320ms, delays 0ms or 60ms | ease-out | CDP rendered |
| First viewport entry | Paragraph blocks opacity | 0 to 1 | 900ms where marked as paragraph type | ease | JS literal |
| First viewport entry | Work card opacity and translateY | 0 and 20px, through negative 4px at 60 percent and 1px at 82 percent, to 1 and 0 | 650ms, stagger delays 0ms, 70ms, 140ms capped | cubic-bezier(0.22, 1, 0.36, 1), then ease-in-out, then ease-out | CDP rendered and JS literal |
| Hover | Work artwork scale | 1 to 1.035 | 850ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| Hover | Work summary translateY | 0 to negative 4px | 600ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| First viewport entry | Image reveal window clip-path and transform | shutter closed to open | 1050ms, delays 0ms, 80ms, 160ms, 220ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered |
| First viewport entry | Image reveal window opacity | 0 to 1 | 550ms, same delays | ease | CDP rendered |
| First viewport entry and hover | Reveal image transform scale | settle to 1, hover to 1.035 with delay removed | 900ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered |
| Scroll | Milestone cards stacking position | normal flow to stuck under next card | scroll-linked | not recorded | CSS measured, offsets not sampled |
| Hover | Interview card background and arrow translate | resting to highlighted, arrow 0 to 3px right and 3px up | 180ms background, 400ms arrow | ease and cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| Scroll | Team photographs translateY drift | small per-photo offset | scroll-linked | not recorded | CSS and JS measured, path not sampled |
| Click | Questions panel height | 0 to measured content height and back | 200ms | ease-out | CSS measured |
| Hover | Question text colour | off-white to brighter | 180ms | ease | CSS measured |
| First viewport entry | Footer gradient transform | translateY 4 percent scale 1.04 to rest | 3200ms, delay 0ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered |
| Hover | Footer contact arrow translateX | 0 to 3px | 400ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| Not observed | Work rail drag physics and snap | not recorded | not recorded | not recorded | Not observed, use native scroll-snap fallback |

Library note: no third-party motion library was verified in the scripts. Reveals use the Web Animations API driven by an intersection observer, threshold zero, root margin negative twenty-four pixels at the bottom, each animation paused until its element intersects, then played once and cancelled after finishing so no fill lingers. A free alternative is the same native approach; if a framework is used, any animation helper must reproduce the exact durations and curves above. Accordion height uses measured content height, equivalent to a radix-style accordion primitive.

Reduced-motion fallback: remove the load fades, film drift, image shutter, card rise, stacking, photograph drift, and footer gradient drift; show all content at final opacity and position; accordion panels open instantly; header stays visible; hover colour changes may remain but without transform.

## Responsive

Breakpoints measured in the stylesheet include one thousand and one pixels, one thousand pixels, nine hundred and one, nine hundred, seven hundred and sixty-one, seven hundred and sixty, six hundred and forty, five hundred and sixty-one, and five hundred and sixty pixels, plus rem-based steps at forty and forty-eight rem. At and below one thousand pixels the two-column label grids collapse toward a single column and the work rail cards widen relative to the viewport. At and below seven hundred and sixty pixels the team photograph grid becomes one column, the header navigation wraps to its own row, and statement type approaches its twenty-eight-pixel floor. The film frame keeps its wide aspect ratio but its side padding stays fourteen pixels, so on a three-hundred-and-ninety-pixel phone it is a short cinematic strip; the captured mobile headline size was forty-three pixels with no horizontal overflow, which the build must match at three hundred and ninety by eight hundred and forty-four. Gutter bottoms out at twenty-four pixels. Touch targets stay at least forty-four pixels. The questions grid collapses to one column with an eighteen-pixel gap. Statistics stack vertically inside milestone cards, and the milestone grid becomes one column with the wordmark first.

## What does not exist

- No pricing table, no booking calendar, no contact form on the homepage; contact is an email link only.
- No testimonial carousel, no logo marquee, no newsletter signup, no cookie banner described in the captured document, and no chat widget.
- No dark-mode toggle; dark sections are fixed design choices, not a theme.
- No video sound by default; films are muted, looping, and inline, with an explicit playback toggle.
- No real client logos, no real founder photographs, and no real social profiles; all are fictional placeholders.
- The experience and why pages linked from the navigation are out of scope; build the homepage only and point those links to .example addresses mid-sentence where they appear in prose, or to in-page anchors.

## Build

Build a single static page with semantic HTML, one stylesheet using the custom properties in the palette section, and a small script for the intersection-observer reveals, film drift, work rail buttons, and accordion. Use the Web Animations API for the three-hundred-and-twenty-millisecond fades, the six-hundred-and-fifty-millisecond card rise, and the three-thousand-two-hundred-millisecond footer gradient, matching the keyframe offsets exactly. Use CSS transitions for header, underline, buttons, work hover, image reveal, and arrows. Keep the film layers as labelled placeholder panels with a cycling active class if real film files are unavailable. Ensure the page works with scripts disabled: all content visible, accordion panels reachable, rail scrollable. Write copy exactly as specified, with fictional names throughout.

## Verify

- Header fences present, fictional title, real source address only in the header, valid site type, at most five tags on one comma-separated line.
- Search the finished page for every real brand, person, client, city, and employer name from the source and confirm zero hits outside the source address, including uppercase and lowercase address forms.
- Confirm no currency symbol, no currency code, and no bare sentence ending in an .example address.
- Measure the load fade at nine hundred milliseconds, card rise at six hundred and fifty, image shutter at one thousand and fifty, and footer gradient at three thousand two hundred, in a rendered capture rather than by eye.
- Check three hundred and ninety by eight hundred and forty-four for a forty-three-pixel headline and zero horizontal overflow.
- Toggle reduced motion and confirm no drift, no shutter, no stacking, and instantly opening accordion panels.
- Tab through the page: skip link first, header returns on focus, accordion buttons announce expanded state, rail buttons reachable.
