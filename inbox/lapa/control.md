---
title: Loosehand — Freehand Website Builder for Creatives
sourceUrl: https://cntrl.site
siteType: SaaS
author: tole
tags: website-builder, freehand-canvas, animation, templates, creative-tools
---

# Loosehand — Freehand Website Builder for Creatives

## Role

You are a front-end developer and interaction designer recreating a long, editorial marketing page for a fictional freehand website builder. The page should feel like a printed manifesto that learned to move: oversized serif and condensed display type, monospace labels, hard black rules, a warm pale-grey ground, electric green calls to action, and dense collages of labelled media placeholders standing in for product films, screenshots, shader experiments, and template previews. Build one self-contained page with semantic HTML, modern CSS, and a small amount of vanilla JavaScript for marquees, reveal-on-scroll, accordion behaviour, and hover states. No framework is required.

## Goal

Recreate the structure, rhythm, and persuasive arc of the reference homepage: a compact top bar, a huge statement hero, a capability checklist, a repeating tools marquee, then a sequence of full-width feature chapters — animation, typography, publishing, galleries, grids, shader effects, reusable components, responsive layouts, domains, tutorials, and templates — followed by a long frequently-asked-questions section, a row of help and partnership cards, and a giant closing call to action with footer. Every word of copy, every brand name, person, price, and contact detail in your build must be fictional, as specified below. The result should read as a confident tool made by designers for designers, not as a generic software landing page.

## Rules

- Use only the fictional brand "Loosehand" and the fictional copy supplied in this specification. Invent no real company, product, person, or testimonial.
- All email addresses and external links must use the `.example` suffix, for example `hello@loosehand.example` and `https://loosehand.example/templates`.
- Every photograph, film, screenshot, and shader canvas is a labelled placeholder box with a short caption describing what would appear there. Do not hotlink or fabricate imagery.
- Use only the measured colours listed in §1. Do not introduce additional hex colours anywhere.
- Describe type by character only — an old-style serif, a condensed grotesque, a monospace — and use locally available generic stacks. Do not name or load proprietary typefaces.
- Do not build any cookie banner, consent dialog, newsletter popup, or marketing overlay.
- Motion timings must follow §8A exactly. Anything marked "not recorded" must stay subtle and must not be given an invented duration in comments or documentation.
- Keep the page fully usable with JavaScript disabled: all copy visible, accordion answers readable, marquees readable as static repeated lines.

# Replica Specification

## §1 Palette and type

Measured palette, six colours maximum in the whole build:

- Ink black `#000000` — primary text, rules, footer ground, button text on green.
- Paper white `#ffffff` — card surfaces, reversed text on black, placeholder interiors.
- Signal green `#00ea40` — primary call-to-action fills, active markers, small status dots, selection highlights.
- Mid grey `#c4c4c4` — hairline dividers, placeholder borders, disabled-looking labels.
- Warm taupe `#766f69` — secondary captions, footnote text, muted metadata.
- Charcoal `#2d2d2d` — deep panels behind media placeholders and the darkest card surfaces.

The page ground itself is a warm pale grey, described in words only; mix it from the palette above rather than adding a seventh colour. Large areas alternate between that pale ground, white, and black so the page reads as stacked printed sheets.

Typography has three voices. First, an old-style serif with soft bracketed serifs and a bookish feel, used for the largest headlines, often at viewport-relative sizes that nearly touch both edges of the screen. Second, a tall condensed grotesque in uppercase for chapter labels, buttons, and the giant closing statement, tightly letterspaced. Third, a plain monospace for navigation, checklist items, captions, prices, and footer metadata, usually small and uppercase. Body copy is a neutral humanist sans at a comfortable reading size. Headlines mix roman and italic serif within one line, and several headlines repeat two or three times in stacked rows, fading or offsetting, as a deliberate poster-like device. Numbers, asterisks, and copyright-style symbols are used as graphic punctuation inside headlines.

## §2 Top bar

A slim fixed or sticky bar sits above the hero. On the left, the wordmark "Loosehand" in serif. In the centre or right, monospace uppercase links: "Tutorials", "Templates", and "Log in". On the far right, two pill or rectangular buttons: a quiet outlined "Try free" and a solid signal-green "Sign up". The bar has a hairline bottom rule and the pale page ground behind it, so content scrolling beneath remains readable. On narrow screens the links collapse to the wordmark, "Log in", and the green "Sign up" button only.

## §3 Hero manifesto

The hero opens with a full-width manifesto paragraph in large serif, set almost like a poster: "Create websites intuitively, moving things with your hands, using your eyes to make a judgement and your imagination to lead the way." Small superscript-style symbols trail the words "hands", "eyes", and "imagination". Beneath it, the brand name appears again at enormous scale, letters spaced widely across the full width, followed by the strapline "Freehand website builder for creatives, by creatives." Two calls to action sit below: a green "Get started" button and a text link "Browse templates", with the reassurance "No credit card required" in small monospace. A wide labelled placeholder box, captioned "Product film — dragging layers on a freehand canvas", anchors the bottom of the hero, slightly overlapping the next section's rule.

## §4 Capability checklist

Directly under the hero, a two-column checklist of nine short capabilities, each prefixed with a small green square or asterisk marker, in monospace: design from scratch; custom animations and interactions; unique visual effects; custom grids and breakpoints; typography without constraints; collaboration with design and engineering teams; prompted image effects; reusable symbols and groups; and easy iteration before or after launch. The list is divided by hairlines, reads like a specification sheet, and collapses to one column on mobile. A side note reads "Design in a familiar freehand environment."

## §5 Tools marquee

A full-width marquee band repeats the sentence "Unique set of tools, designed for your convenience as a creative." in large serif, scrolling horizontally in a continuous loop, with the repeated phrases separated by asterisks. A second row may scroll in the opposite direction at a different scale. The band is bordered above and below by black rules. If motion is reduced or JavaScript is off, the sentence simply sits still and remains fully legible.

## §6 Feature chapters

The middle of the page is a sequence of editorial chapters, each with a monospace index label such as "01 — Motion", a huge serif headline repeated in two stacked rows, one or two sentences of body copy, a text call to action such as "Watch tutorial", and one or more labelled media placeholders arranged as an asymmetric collage. Alternate the alignment left and right, and vary placeholder aspect ratios so the page feels hand-placed rather than gridded. The chapters, in order, are:

- Animation: headline "Animate. Intuitively. With ease." Copy explains keyframes and timed animations for kick and precision. Placeholder captioned "Timeline editor with keyframed layers". Call to action "Animate now".
- Typography: headline "Experiment with typography." Copy about bespoke layouts that stand out. Placeholder captioned "Oversized specimen letters being dragged into place".
- Publishing: headline "Create beautiful journal entries." Copy about a built-in content system showcasing writing across the site. Placeholder captioned "Article index with large serif headlines".
- Galleries: headline "No more boring sliders." Copy about organising photos into interactive galleries. Placeholder captioned "Scattered photo cards fanning out on hover".
- Grids and lists: headline "Start from grids and lists." Copy about building an immersive showcase for media. Placeholder captioned "Masonry grid of project thumbnails".
- Shader effects: headline "Add a new layer to your visual game. Meet shaders." Placeholder captioned "Distorted portrait with grain and chromatic offset". Call to action "Watch tutorial".
- Components: headline "Use components." Copy: easy to modify, free to use, impossible not to fall in love with. Placeholder captioned "Library of reusable blocks and symbols".
- Responsive layouts: headline "Layouts that behave on every screen." Copy about custom breakpoints performing as intended across devices. Placeholder captioned "Same page at desktop, tablet, and phone widths".
- Domains: headline "Connect your domain and share it with the world." Copy: it is that easy. Placeholder captioned "Domain settings panel with a green status dot".
- Tutorials: headline "Need guidance?" Copy about a tutorial library full of advice, tips, and know-how. Call to action "Browse tutorials".
- Templates: headline "Oh yes, we have templates. Beautiful ones." Copy about jumpstarting a site and only adding what matters. A row of three template placeholder cards with fictional names such as "Atelier Fern", "Mono Journal", and "Studio Parcel", each with a monospace category label. Call to action "Browse templates".

## §7 Frequently asked questions

A section headed "Frequently Asked Questions" in two stacked serif lines, followed by an accordion of at least seven questions with fictional answers written in a plain, friendly voice. Cover: how this builder differs from other design tools; whether coding experience is needed; whether it is free, mentioning a fictional one-month trial and fictional plans "Sketch" at 14 credits a month and "Studio" at 29 credits a month; whether components cost extra; team collaboration; hosting; domain limits; adding pages to an existing website; and whether charging is automatic after a trial. Each row has a plus marker that rotates or flips when open, a hairline divider, and generous padding. Only one answer needs to be open at a time, and answers must be readable without JavaScript.

## §8 Help cards and closing statement

Below the questions, a row of four bordered cards with monospace headings: "Choosing the right builder for your project?", "Need advice?", "Hire a pro", and "Looking to invest?" Each card carries two or three sentences of fictional copy and a text link such as "Reach out" pointing to a `.example` address. A repeated line runs above the cards: "Not sure if Loosehand is right for you? Reach out to our design and engineering team." Then the closing block: the giant condensed uppercase statement "Make your website happen" stacked across the full width, a green "Start now" button, and the line "Let us design a better web together. Start designing today."

## §8A Motion Table

Evidence priority used for this table: rendered capture first, then measured stylesheet values, then script literals, then live impression. Anything not observed is marked "not recorded" and must not be assigned an invented timing.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load and scroll into view | Headlines, checklist rows, media placeholders | Opacity fades in from transparent | 200ms, after a 100ms delay | linear | Measured stylesheet transition |
| Hover | Buttons, links, cards | Colour, background, border, transform, and shadow shift together | 250ms | ease where specified, otherwise default | Rendered capture and measured stylesheet transition |
| Hover | Top-bar button labels | Label rolls vertically: stacked copies shift in top position, transform, and opacity together | 250ms | not recorded | Rendered capture |
| Hover | Small interactive tiles and markers | Transform nudge or scale | 120ms | not recorded | Measured stylesheet transition |
| Hover | Media placeholders | Filter change, such as a slight desaturation lift | 300ms | ease | Measured stylesheet transition |
| Continuous | Tools marquee rows | Horizontal translation, looping, opposite directions per row; the loop is very slow because the track is long | 81717ms for one desktop track, 78996ms for the second; 270121ms for the mobile track | linear, infinite iteration | Rendered capture |
| Scroll | Feature chapter collages | Gentle parallax offset between placeholders | not recorded | not recorded | Live impression only |
| Click and hover | Accordion question rows | Text colour, background, and border colour shift; answer expands | 250ms for the colour shifts; expansion not recorded | not recorded | Rendered capture for colours, live impression for expansion |
| Continuous | Shader placeholder | Animated grain and distortion | not recorded | not recorded | Live impression only |

Respect `prefers-reduced-motion`: stop the marquee, remove parallax, and show all revealed content immediately.

## §9 Footer

A black footer with white and taupe text. Left: the wordmark and "© Loosehand Studio" with a fictional year. Centre: contact link `hello@loosehand.example`. Right: monospace uppercase links "Instagram", "Discord", "Privacy policy", and "Terms of service", all pointing to `.example` addresses, plus the line "Built with Loosehand". A final oversized serif line repeats the invitation to design a better web together.

## Responsive

Two layout regimes govern the page, switching at a wide breakpoint around desktop width. Above it, headlines scale with viewport width, chapters use asymmetric multi-column collages, the checklist runs in two columns, template cards sit three across, and help cards sit four across. Below it, everything stacks into a single column: the top bar simplifies, manifesto and headline sizes step down but stay poster-large, checklist and cards go full width, collage placeholders stack with small offsets preserved, and the closing statement wraps over several lines without overflowing. At phone width around 390px there must be no horizontal scrolling except inside the marquee band, tap targets stay comfortable, and monospace labels never shrink below legibility. Media placeholders keep their aspect ratios at every width.

## What does not exist

There is no pricing table beyond the fictional plan mentions inside the questions, no testimonial carousel, no logo wall of real companies, no search field, no shopping cart, no account dashboard, no blog index, and no comment system. There are no real photographs, films, or shader canvases — only labelled placeholders. There is no cookie or consent banner and no popup of any kind. Do not add any of these.

## Build

Build a single page with semantic landmarks: header, main with one section per chapter, and footer. Use CSS custom properties for the six palette colours and reuse them everywhere. Use fluid type with `clamp()` for headlines, CSS grid for collages and card rows, and aspect-ratio boxes for placeholders, each containing its caption in monospace. Implement the marquee by duplicating its content once and translating the track in a linear infinite loop, pausing on hover. Implement reveal-on-scroll with an intersection observer adding a class that runs the 200ms linear opacity transition after its 100ms delay; content must be visible by default if the observer never runs. Implement the accordion with buttons, `aria-expanded`, and hidden regions. Keep all fictional copy exactly as specified, keep `.example` on every link and email, and keep the six-colour limit.

## Verify

Check the finished page at a desktop viewport around 1440×900 and a phone viewport around 390×844. Confirm: the top bar, manifesto hero, checklist, marquee, all eleven feature chapters, questions, help cards, closing statement, and footer appear in order; no horizontal overflow on the phone; the marquee loops smoothly and pauses on hover; reveal fades match the 200ms linear timing with its delay; hover shifts feel like 250ms; the accordion opens and closes with correct ARIA state; reduced-motion settings still the marquee and reveals; every link and email uses `.example`; only the six listed hex colours appear in the stylesheet; and no real brand, person, price, or proprietary typeface name appears anywhere in the build.
