---
title: Brindle & Osprey — An Independent Design Studio
sourceUrl: https://duo-studio.co/
siteType: Agency & Studio
author: agot
tags: design studio, brand identity, editorial typography, scroll animation, portfolio
---

# Brindle & Osprey — An Independent Design Studio

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page marketing site for a fictional independent design studio. You care about typographic scale, hairline rules, masked text reveals, and scroll choreography that feels mechanical and precise rather than soft. You build with semantic HTML, modern CSS custom properties, and a small amount of JavaScript for scroll-driven animation. Every number in this specification is intentional: durations, delays, staggers, easings, sizes, and colours are given exactly, and you reproduce them rather than approximating them with framework defaults.

## Goal

Build one long homepage for Brindle & Osprey, a fictional studio that makes brand strategy, identity systems, websites, and graphic design for organisations ready for their next chapter. The page must read as a printed specimen that happens to move: an enormous condensed uppercase headline, a repeating strip of labelled project cells, a short manifesto, five large work rows with media, a sticky services title with four numbered service cards, a recognition section with award counts, and a footer whose whole width is a scrolling email marquee. The visitor should understand within one screen that this is a studio for building together, and within one scroll that the work is the argument.

## Rules

- Use only fictional names, clients, awards, places, and copy from this specification. Never use a real studio name, a real city presented as the studio home, real client names, or real award bodies.
- All media are labelled placeholders: flat colour blocks or generated abstract gradients with a visible caption such as "Placeholder image: theatre poster wall". One muted looping placeholder video is allowed in the work section; give it a poster frame, no audio track, and a pause control.
- No currency symbols or currency codes anywhere. If a price ever appears, write the amount in words.
- No telephone numbers. The only contact address is hello@brindleosprey.example, always followed by punctuation or further words so it never sits at the very end of a sentence.
- Motion is specified per element in the motion table. Do not add generic fade-up-on-scroll to everything; each movement below has its own trigger and timing.
- Respect prefers-reduced-motion throughout: the reduced-motion column of the motion table is part of the build, not an afterthought.
- Keep the page usable with JavaScript disabled: headline, manifesto, work titles, services, recognition, and footer contact must all be present in the static HTML.
- Focus states must be visible on every link and button, using a two-pixel outline offset by two pixels in the accent green.

# Replica Specification

## §1 Palette and type

The palette is a warm paper ground, near-black ink, one signal red, and one acid green used sparingly for hover and cursor-tag states. Theme sections invert by swapping custom properties rather than by restyling components.

- Paper ground: #f3f4ef. Light panel ground: #eef1ea. Pale grey ground: #fafafa.
- Ink: #0e0e0e. Soft ink for large display on tinted grounds: #0c0b10. True black for the loader ground: #010105.
- Muted text on dark: #cdcdcd. Muted text on paper: #696a65. Hairline grey-blue: #bbd0d0. Dark grey for secondary panels: #3d3d4d.
- Signal red: #d72424, with deep red #cb1914 and bright red #da3938 reserved for the process rail and small markers.
- Acid green: #afff4e. Green hover: #9bef3f. Soft green wash: #b6ff59. Mint tints for pale sections: #edfbf7, #f3fff2, #f4fff0, and #d9f8d8.
- Brown-black for one warm dark section: #2c1a19. Input dark: #292933. Loader dark green-black: #020604. Teal accent, used once: #1cd0cb.

Typography uses three voices. Display type is a heavy condensed grotesque, uppercase, weight nine hundred, letter-spacing minus one hundredth of an em, line-height between 0.8333 and 0.9. The largest display size is one hundred and eighty pixels at the reference width, the standard section display size is one hundred pixels, and the hero headline is capped at the smaller of one hundred pixels or fifteen and a half percent of viewport width with line-height 0.85. Body type is a neutral grotesque in the Helvetica tradition: fourteen pixels for dense labels and meta rows, sixteen pixels for form controls, twenty-eight pixels with thirty-two pixel line-height for lead paragraphs and work-row titles, and thirty-six pixels for the manifesto statement. Small labels are ten pixels, uppercase, with generous tracking. A narrow grotesque at weight seven hundred handles index numbers and bracketed counters such as the service counters. The root font size is ten pixels on wide screens and scales with viewport width on very wide screens, so every rem value in this specification is ten pixels at the reference width: a one-rem page padding is ten pixels, a ten-rem display size is one hundred pixels, and a thirteen-rem marquee band is one hundred and thirty pixels tall.

Layout is a twelve-column grid on desktop with ten-pixel gutters and ten-pixel page padding, collapsing to six columns on small screens. Hairlines are one pixel. Corners are square everywhere except pills and circular arrow buttons; the image placeholders explicitly use zero border radius.

## §2 Header and menu

The header is fixed to the top of the viewport, full width, with ten pixels of padding on all sides. It renders in two stacked layers, a back layer and a front layer, both coloured by a chrome ink custom property and blended against the page so the header stays legible over paper, dark, and green sections without a background bar. Left sits the wordmark in condensed uppercase. Right sit three text controls: Work, Contact, and Menu. On narrow screens only the wordmark and Menu remain.

Opening Menu replaces the header controls with a Close control and reveals a full-screen overlay panel. The overlay carries a short studio sentence at the top, then five oversized rows: Work, Services, Studio, Contact, and Archive. Each row has a small index number, a bracket glyph on each side of the label, and a right-aligned bracket that slides in on hover. A Roman numeral marker sits beside the Services row. Behind the rows, a visual layer crossfades between labelled placeholder images as rows are hovered or focused, one image per row. The overlay background is the paper colour and the rows are ink; when the page ground beneath is dark, the overlay inverts through the same custom properties.

A skip-to-content link and a motion toggle button exist for accessibility. Both are fixed at the top left, translated up by two hundred percent of their height until focused, then they slide into view. The motion toggle lets a visitor pause all non-essential animation; it is labelled plainly and persists for the session only.

## §3 Hero

The hero fills the first viewport. At the top, two short lines of body text sit in the grid: a studio descriptor with a founding year on one side, and a one-sentence offer on the other, covering brand strategy, graphic design, and websites for organisations ready for their next chapter. Below them, the headline reads WE WORK ON THE, set in the condensed display face at the capped hero size, followed by a rotating word that cycles through three nouns: System, Story, and Experience. The rotating word is set with letterspaced mixed case so it contrasts with the block capitals around it, and each letter is its own span so the word can be masked and staggered character by character. Forty-two character spans make up the full headline, grouped into six lines and six words.

Beneath the headline runs the hero strip: a full-bleed row of project cells, each cell one fifth of the container width with an aspect ratio of three hundred and forty-eight to two hundred and twenty-seven. Each cell contains a placeholder image and a label panel with a masked text line naming a fictional project. The strip repeats its nine project labels many times so the row can travel continuously; ninety-six cells exist in the rendered page. Project labels are fictional: Harbourlight Theatre, Fernway Safaris, Paperplane Goods, Northbound Journal, Aldermere Group, City Film Society, Beacon Consulting, Kiln and Co, and Brightpath Alliance. Cells are focusable links; focusing or hovering a cell lifts its label panel and reveals the project name in full.

On first load on wide screens, a page loader covers the viewport: a dark ground with a grid of four image tiles, a bracketed wordmark built from tile-sized glyphs, and a percentage counter. The loader is shown once per session and never on medium screens. It must not block content for more than the time the hero needs to be ready, and it is removed from the accessibility tree once dismissed.

## §4 Manifesto and selected work

After the hero, a manifesto block opens with the heading "A studio for building together" in display type, followed by a thirty-six-pixel statement: the studio gets behind what a client is building and explores what it could become. Two columns of body text follow. The first argues that a brand should be easy to understand and hard to forget, designed around what sets an organisation apart. The second pair of columns is headed "What we build" and "Who we build for", describing identities, websites, and content for teams that care deeply about their work and the people they serve. A text link invites the visitor to meet the studio.

Selected work follows as five large rows. Each row pairs a wide media panel with a label naming a fictional project: Northbound Journal, Kiln and Co, City Film Society, Brightpath Alliance, and Harbourlight Theatre. One row carries the muted looping placeholder video instead of a still. Media panels use an inner parallax layer that translates against scroll, and on hover-capable devices the inner layer scales slightly. Under the rows, an "All work" link with a rolling text treatment leads to the archive. Work rows also appear in a compact list form elsewhere on the page: year and title at twenty-eight pixels, with a track that rolls up on hover to reveal a second copy of the title.

## §5 Services

The services section opens with a sticky centred title, Services, at one hundred pixels, which stays pinned while four service cards scroll past it. Each card is a frosted panel five hundred and one pixels tall with a backdrop blur of eleven and a half pixels and a translucent grey fill. Copy sits low on the card, offset from the left, and a link sits near the bottom edge. The four services, each with a bracketed counter, are: Strategy and Positioning, counter one of four, defining what a client stands for, who it must reach, and how it wants to be known; Brand Identity Systems, counter two of four, turning strategy into a recognisable identity of logo, type, colour, imagery, and guidelines; Website Design and Development, counter three of four, custom sites that reflect the organisation and make information easy to find; and Graphic Design and Art Direction, counter four of four, visual direction that keeps campaigns and everyday materials true to the brand. Each card has a Read more link. A tab row above the cards lets visitors jump between the four services; the active tab is ink, inactive tabs are muted, and colour changes are transitioned.

## §6 Recognition

The recognition section states that recognition matters but the work comes first. A lead paragraph at twenty-eight pixels explains the studio focus on thoughtful, lasting work, with awards as part of where that has led. To the right, a hairline rule spans the remaining columns. Below, award rows list fictional honours with counts: Northlight Design Awards, three times; Interface Craft Prize, two times; Studio of the Year Shortlist, once; Client Choice Honours, five times; plus two magazine mentions and one small-business commendation, each named fictionally. Nine placeholder photographs of studio life sit in a loose grid of seven slots beside the list, each photo masked and revealed on scroll. The section ground is one of the mint tints, and entering it triggers the theme transition described in the motion table.

## §7 Footer

The footer begins with the line "Let us build something good" in display type and a short descriptor of the studio. A start-a-conversation link follows. Then the email marquee: a full-width band one hundred and thirty pixels tall in the acid green with ink text, containing the address hello@brindleosprey.example, repeated with a glyph mark between repetitions, travelling horizontally in a continuous loop. The whole band is one large button; activating it copies the address and shows a brief confirmation, and it also remains a normal mail link for keyboard users. Below the marquee, social links for three fictional profiles, a copyright line with the current year and studio name, and links to a privacy policy and cookie preferences complete the page. The footer ground is dark, and as it enters the viewport the fixed header chrome transitions to its over-footer colours.

## §8A Motion Table

Timing sources are labelled per row. CDP rendered means the value was measured from the running page in a browser capture. CSS-measured means the value was read from the served stylesheet declarations. JS-literal means the value was read from script constants. Rows marked untriggered were present in code but did not fire during capture; they are specified from their declarations and labelled honestly. The dominant easing is an ease-out quart, cubic-bezier(0.165, 0.84, 0.44, 1). The secondary easing is an ease-in-out quart, cubic-bezier(0.76, 0, 0.24, 1). Scroll smoothing uses a lerp-based smooth-scroll library; the free alternative is native scrolling with CSS scroll-behaviour disabled and the same reveal triggers.

| Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|
| Image finishes loading | Placeholder image opacity | 0 to 1 | 400ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Fires wherever the image sits in the page | CSS transition; no library needed | Opacity set to 1 immediately | CDP rendered, sixteen events |
| Image finishes loading | Blurred preview layer opacity | 1 to 0, hidden class added | 300ms, delay 400ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition | Preview removed without fade | CDP rendered, nineteen events |
| Section ground changes while scrolling | Root custom properties for background, foreground, display foreground, rule, accent link, chrome ink, chrome muted, marquee colours, overlay colours | Paper theme values to dark or mint theme values | 600ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Driven by which section crosses the viewport centre | CSS custom property transitions with registered properties; free alternative is a class swap with a 600ms background-color transition on sections | Instant swap, no transition | CDP rendered on the footer ground, five properties at 600ms |
| Footer enters viewport | Fixed header layers colour | Chrome ink to over-footer ink | 400ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Scroll-triggered at footer top | CSS transition | Instant colour change | CDP rendered, both layers |
| Clock period toggle changes state | Period button colour | Muted to ink | 300ms, delay 0ms | ease | None | CSS transition | Instant | CDP rendered, one event |
| Script-driven reveal | Unnamed element, web animation | Not captured in detail | 600ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Unknown | Web Animations API; free alternative is the same call, it is native | Skip the animation | CDP rendered, one event, element unidentified |
| Page load, wide screens only | Loader tiles and counter, then loader clip-path | Tiles assemble, counter runs, loader clips away upward | Script-timed, values in JS literals below | power3 and power4 family | Locks scroll until dismissed | GSAP timeline; free alternative is a hand-rolled requestAnimationFrame timeline | Loader never shown | JS-literal, untriggered in capture because the loader is session-gated |
| Hero entrance after loader | Headline character spans, translateY and opacity inside line masks | Characters rise from below the mask to baseline | Durations cluster at 400ms, 450ms, 500ms, and 600ms; stagger 15ms per character in the densest group, 50ms in others | power4, expo, and sine.out variants | Plays once at top of page | GSAP; free alternative is CSS keyframes with per-character animation-delay | Headline shown static | JS-literal |
| Rotating hero word timer | Rotating word letters, masked roll | Current word rolls up and out, next word rolls in | Word dwell then roll; letter stagger 20ms to 25ms | power3.out | Pauses when hero leaves viewport | GSAP; free alternative is CSS keyframes cycling three stacked words | First word shown static | JS-literal, untriggered in capture window |
| Hero strip continuous travel | Strip track translateX | Track moves left by one label set width, then loops seamlessly | Long linear travel, script-timed; hover slows the track | none, meaning linear | Independent of page scroll | GSAP ticker; free alternative is a CSS marquee keyframe translating minus fifty percent | Track static, first five cells visible | JS-literal |
| Scroll through work rows | Work media inner layer translateY | Parallax offset against scroll direction | Scrubbed to scroll position, no fixed duration | none, scrubbed | ScrollTrigger scrub | GSAP ScrollTrigger; free alternative is IntersectionObserver plus transform on scroll with requestAnimationFrame | No parallax | JS-literal |
| Hover on work media, hover-capable devices | Work media inner layer transform | Scale 1 to a slight enlargement | 800ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition inside a hover media query | No scale | CSS-measured, untriggered in capture |
| Hover on service card | Card background colour and copy colour and link colour | Translucent grey to tinted fill, ink copy shifts | 600ms each, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transitions | Instant colour change | CSS-measured, untriggered in capture |
| Service tab selection | Tab colour | Muted to display foreground | 300ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition | Instant | CSS-measured, untriggered in capture |
| Menu open and close | Overlay panel clip and row labels | Panel reveals, rows stagger up | Row stagger 50ms to 100ms, durations 450ms to 600ms | cubic-bezier(0.76, 0, 0.24, 1) family | Locks body scroll while open | GSAP; free alternative is CSS transitions with transition-delay per row | Panel appears without movement | JS-literal, untriggered in capture |
| Menu row hover | Overlay visual layer opacity and bracket translateX | Previous image fades out, next fades in; bracket slides in | 400ms to 500ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS and GSAP mix; free alternative is opacity transitions only | Image swaps instantly | JS-literal, untriggered in capture |
| Link hover, rolling text | Roll box track translateY | First copy rolls up, identical clone rolls into place | 350ms to 450ms | power3.out | None | GSAP or CSS transform transition; free alternative is the CSS version | Colour change only | JS-literal |
| Underline link hover | Underline line scaleX | 0 to 1 from the left | 400ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition | Underline shown statically on focus | CSS-measured family, untriggered in capture |
| Skip link or motion toggle focus | Button translateY | Minus two hundred percent to 0 | 200ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition | Appears instantly | CSS-measured, untriggered in capture |
| Archive tile hover | Pill label opacity | 0 to 1 | 300ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition | Pill always visible | CSS-measured, untriggered in capture |
| Team label reveal | Label opacity | 0 to 1 | 400ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Scroll-triggered | CSS transition with observer class | Visible immediately | CSS-measured, untriggered in capture |
| Contact field focus | Field border colour and chevron rotate | Hairline to ink border; chevron rotates for select fields | 400ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition | Instant | CSS-measured, untriggered in capture |
| Select row hover | Row background colour | Transparent to tinted | 200ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition | Instant | CSS-measured, untriggered in capture |
| Submit button state change | Button opacity | Dimmed to full | 400ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition | Instant | CSS-measured, untriggered in capture |
| Email marquee loop | Marquee track translateX | Continuous leftward travel, seamless repeat | Long linear loop, script-timed | none, meaning linear | Independent of scroll; pauses on hover | GSAP ticker; free alternative is CSS marquee keyframes | Static single address, still a button | JS-literal |
| Recognition photos scroll into view | Photo masks clip and scale | Mask opens, image settles from slight enlargement | 600ms to 900ms, stagger 60ms | expo and power4 | ScrollTrigger once | GSAP ScrollTrigger; free alternative is IntersectionObserver adding a class | Photos shown unmasked | JS-literal, untriggered in capture |
| Back-out accent moments | Small markers and glyphs scale | Overshoot then settle | 450ms to 700ms | back.out with overshoot 1.8 | Scroll or hover triggered | GSAP; free alternative is cubic-bezier(0.34, 1.56, 0.64, 1) | No overshoot | JS-literal |

Capture honesty note: forty-four animation events were rendered during browser capture, dominated by image fades and theme transitions. The script-driven hero, loader, menu, and marquee movements run on a requestAnimationFrame ticker and do not emit browser animation events, so their timings above come from script literals and are labelled as such rather than presented as rendered measurements.

## Responsive

At one thousand one hundred and eighty pixels and below, the loader is not shown, the grid drops from twelve columns toward six, and image fade-in is disabled for the laptop-and-below variant so images appear immediately. At seven hundred and sixty-eight pixels and below, the header keeps only wordmark and menu, the hero headline cap of fifteen and a half percent of viewport width takes over, the hero strip cells widen so fewer are visible, service cards stack full width with copy no longer offset, the recognition photo grid collapses to two columns, and the marquee band keeps its height while the address text scales down. A three hundred and ninety pixel wide phone viewport shows the headline at one hundred pixels with no horizontal overflow; the strip and marquee must clip their overflow rather than widen the page. Touch devices get no hover scale and no cursor tag; menu rows remain large tap targets of at least forty-four pixels.

## What does not exist

There is no pricing table, no client logo wall, no testimonial carousel, no blog index, no newsletter form, no chat widget, no cookie banner beyond a footer preferences link, no search, no account or login, no e-commerce, and no map. The contact form fields referenced in the motion table belong to a separate contact page; on this homepage the only contact affordance is the email marquee and the start-a-conversation link. There are no star ratings, no statistics counters besides the loader percentage and award counts, and no video with sound.

## Build

Build a single static page with a small JavaScript bundle. Structure: header with two chrome layers, menu overlay, hero with headline and strip, manifesto, selected work, services with sticky title and cards, recognition, footer with marquee. Define the palette and both easings as custom properties on the root, register the theme properties so they can transition, and swap theme values per section with a scroll observer. Use GSAP with ScrollTrigger for reveals, parallax, and the strip and marquee tickers, and a lerp smooth-scroll library for page scroll; if those libraries are unavailable, implement the free alternatives named in the motion table with the same durations and easings. Split the headline into character spans in markup or on load, preserving an accessible label with the full headline text. Repeat strip and marquee content in markup enough times for a seamless loop and mark repeats aria-hidden. Placeholder media are generated blocks with captions; the one video placeholder is muted, looping, inline, and preloads nothing until near the viewport.

## Verify

Check the page at one thousand nine hundred and twenty by one thousand and at three hundred and ninety by eight hundred and forty-four. Confirm the headline cap, the strip cell ratio, the sticky services title, the marquee loop with no visible seam, and no horizontal overflow on the phone size. Tab through the page: skip link appears, menu opens and closes with Escape, strip cells and cards show focus outlines. Toggle reduced motion in the operating system and confirm the loader, strip travel, marquee travel, parallax, and character staggers are gone while all content remains. Disable JavaScript and confirm the full text of every section is present. Measure the image fade at four hundred milliseconds and the theme transition at six hundred milliseconds in browser tooling, and confirm the header chrome changes colour over the footer.
