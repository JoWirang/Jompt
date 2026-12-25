---
title: Hearthmind — Humanist Superintelligence, Built Around People
sourceUrl: https://microsoft.ai/
siteType: Tech & SaaS
author: agot
tags: artificial intelligence, model platform, warm editorial, serif display, scroll reveals
---

# Hearthmind — Humanist Superintelligence, Built Around People

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page marketing site for a fictional frontier artificial-intelligence laboratory. You work from this specification alone. Every brand, person, product, quotation, date and number below is invented for the replica; do not substitute real companies, real model names or real testimonials. Where this document says placeholder, render a labelled placeholder box rather than fetching or inventing photography of people.

## Goal

Build one long, warm, editorial homepage that presents a family of eight fictional intelligence models, a news rail, partner quotations, a platform band and a careers band, in that order, under a slim utility header and above a dense four-column footer. The page should feel like a printed annual report that happens to move: cream paper, near-black ink, a large serif display face for headlines, a clean sans for interface text, generous white space, hairline rules, and slow, confident reveals in which lines of type rise into place as they enter the viewport. Nothing on the page shouts. There are no gradients in the interface chrome, no drop shadows on cards, no bright accent colour competing with the ink; the warmth comes from the paper tone and the serif.

## Rules

- One page only. Navigation items are in-page anchors or inert links pointing at a fictional address such as https://hearthmind.example/models and never at a real domain.
- Fictional content only: the laboratory is Hearthmind, its models carry the prefix HM, its people and partner companies are invented, and its contact address is written as hello at hearthmind.example in running text where needed.
- No currency symbols or currency codes anywhere. If a price idea is needed, write it in words, for example "a fraction of the cost of the previous generation".
- Media are labelled placeholder boxes with a caption line inside, for example "Placeholder — hero light field" or "Placeholder — model portrait". Never render a photograph of a person and never hot-link an image.
- Motion must match the measured values in the motion table. Do not invent faster, bouncier timing. The house easing is a long ease-out, cubic-bezier(0.43, 0.195, 0.02, 1), and most reveals run well over a second.
- Respect prefers-reduced-motion everywhere: reveals resolve instantly to their final state, marquees and loops stop, and the hero backdrop does not recede.
- Accessibility mode toggle in the header must, when on, force every reveal element to full opacity with no transform and no transition.
- Keep the document self-contained: system font stacks with named fictional families first, inline styles or a single style block, and vanilla script at the end of the body. No external requests of any kind.
- Semantic landmarks: header, nav, main, section with aria-labelledby, footer. Every interactive element is reachable by keyboard and shows a visible focus ring in ink.

## Replica Specification

The page is a vertical stack on a cream ground. A thin utility strip sits at the very top, then the main header row, then a hero that occupies roughly the first viewport, then a news section, a model grid, a quotations section, a platform band, a careers band with a video placeholder, and the footer. Content is centred in a wide column with fluid side padding; headlines are left-aligned and very large, while body copy sits in narrower measures. Cards are separated by hairlines rather than boxes. Pill buttons are the only strongly shaped element. The overall rhythm alternates a pale cream section, a slightly deeper cream section and one dark ink band near the end, so the scroll itself changes temperature.

## §1 Palette and type

Palette, measured from the source stylesheet and renamed for the replica:

- Paper: #FAF8F3, the page ground.
- Paper deep: #F7ECD9, used for the hero tint, button backs and alternating bands.
- Paper card: #FFFDF8, near-white card surface, with pure #FFFFFF reserved for small raised chips.
- Ink: #191919, primary text, primary button fill and focus ring.
- Ink soft: #5D524B, secondary text, captions and the front face of the primary button.
- Ink brown: #27221C and #4A413B for hover states of dark fills; #3B230E for the pressed state.
- Cream inverse: #FEF9ED for text on ink and for the opening veil; #FFFBF3 for text on the primary button.
- Hairline: #E1DBC6 for disabled fills and quiet dividers; ink at fifty percent opacity for action borders.
- Accent rust: #A03A2B, used sparingly for small markers and the update dot; accent ochre #A76F3E for the news update marker.
- Muted grey: #797775 for footer small print only.

Type:

- Display serif stack: "Hearth Serif", Georgia, "Times New Roman", serif. Headlines use weight 400, line-height 1.0, letter-spacing slightly negative at large sizes.
- Interface sans stack: "Hearth Sans", Arial, Helvetica, sans-serif for navigation, buttons and labels.
- Text sans stack: "Hearth Sans Text", Arial, sans-serif for body copy at 16 to 18 pixels with line-height about 1.33.
- Mono stack for tiny technical labels: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace.
- Hero headline: clamp from about 43 pixels on a 390 pixel phone, measured in the mobile capture, up to roughly 96 pixels on desktop, two lines, serif.
- Section headline: about 56 pixels desktop, 34 pixels phone, serif, line-height 1.0.
- Card headline: about 30 pixels serif. Body: 16 to 18 pixels. Caption and eyebrow: 13 to 14 pixels, uppercase eyebrows with wide tracking.
- Buttons: 14 pixels sans, weight 600, line-height 21 pixels.

Spacing uses a fluid unit that scales with viewport width, so paddings and radii grow gently on large screens. Corner radii are small: about 3 units on button faces, 12 units on the hero backdrop when it rounds during scroll, and a full pill radius on pill buttons.

## §2 Utility strip and header

The top strip is a 34 pixel tall bar in paper deep carrying small links on the left — Source, Signal magazine, Intelligence in Action, The Code of Us — and a right-aligned group: What's new, Innovation, Sustainability, Security, Work and Life. Text is 13 pixels ink soft. Below it, the header row is about 72 pixels tall, paper coloured, with the wordmark "Hearthmind" in serif at left, a primary nav — Models, News, Careers, About, Labs — and at right a Log in text button, an Accessibility Mode toggle showing Off, and a pill button labelled Explore models. The Models item opens a dropdown panel listing eight model families, each row a name plus a one-line description: Transcribe, "Turn audio into precise transcripts"; Voice, "Generate custom voice from text"; Realtime, "Natural speech-to-speech conversations"; Image, "Generate images from text"; Code, "Fast, lightweight agentic coding"; Cyber, "Agentic defence at codebase scale"; Thinking, "Expert reasoning for complex problems"; Custom Models, "Models tuned for your needs". The panel is a white card with hairline border, rows separated by hairlines, opening on hover and on focus-within. On narrow screens the nav collapses behind a burger button whose two lines animate into a close mark; the menu becomes a full-width sheet under the header with the same items stacked, each at least 48 pixels tall. The header is sticky; on scroll it gains a hairline bottom border but no shadow and no background change beyond paper at full opacity.

## §3 Hero

The hero fills the first viewport on paper deep. Behind the type sits a full-bleed light-field placeholder: a soft radial wash from #FEF9ED at upper left to #F7ECD9 at lower right, labelled in small mono type "Placeholder — hero light field". A second copy of that wash fades in over it once the page is ready. On load a cream veil in #FEF9ED covers the whole viewport and fades away, revealing the hero. The headline reads "Humanist" on line one and "Superintelligence" on line two, serif, ink, left-aligned, each line masked and rising into place. Beneath it, a paragraph of about 20 pixels: "Hearthmind builds powerful, efficient models designed to solve real challenges, empower people and organisations, and expand what we can achieve." A primary pill button labelled "Explore models" and a quiet text link "Read our approach" sit below. As the visitor scrolls away, the hero backdrop recedes: it scales down slightly and its corners round to about 12 units, driven directly by scroll position across the first half of the hero's exit, so the hero appears to become a card sliding under the next section. No parallax on the type itself. A small scroll hint, a hairline with the word Scroll, sits at the hero foot and fades out after the first scroll.

## §4 News rail

Section headline "The latest news from Hearthmind" with a "View news" pill at right. Four news cards in a row on desktop, each with a placeholder image box at a four-to-three ratio, a date line in mono caption type, a serif headline of about 24 pixels and a "Continue reading" link with an arrow that slides on hover. Invented items: "HM Transcribe in the clinic: powering ten million conversations a month", dated the fourteenth of December; "Governments must now define the safe frontier of intelligence development", dated the eighth of December; "HM Transcribe 2.5: the new frontier of speech recognition", dated the third of December; "Seven new world-class models at scalable price-performance", dated the seventeenth of November. Cards have no border and no shadow; a hairline sits above each card. Hovering a card lifts its placeholder image scale very slightly and underlines the headline with a growing rule.

## §5 Model grid

Section headline "Built to scale. Built for efficiency. Built for maximum capability." set over three lines. Below, a grid of eight model cards, two columns on desktop with hairline dividers, one column on phone. Each card carries an eyebrow — "Foundational model" for seven, "Custom" for one — a serif name, one or two sentences, and a Learn more link. The eight fictional models: HM Realtime 1, a speech-to-speech model for naturally flowing conversation in real enterprise settings; HM Transcribe 2.5, turning noisy audio into precise domain transcripts; HM Thinking 1, built for complex problems with strong reasoning at a mid-weight price described in words only; HM Code 2, helping engineering teams write better code faster inside their editor; HM Image 2.7, creating design-ready images from text or photo prompts; HM Voice 2, expressive low-latency speech across long generations; Custom Models, tuned to a business with full privacy and control, introduced by the line "Your data, your rules"; HM Cyber 2 Flash, a security model inside a multi-agent vulnerability harness. An "All models" pill closes the section. Each card reveals on scroll with its lines rising in stagger. Two cards carry small interactive demos as placeholders: a voice card with a round orb placeholder that pulses while a fake transcript types, and an image card with a spinner placeholder; both are decorative, labelled, and stop under reduced motion.

## §6 Quotations

Section headline "Discover and build with the latest Hearthmind models". Three large quotations, serif, about 32 pixels, each opening with a hanging quote mark, followed by an attribution line in sans: a creative director at a fictional design platform praising room for exploration; a data-science lead at a fictional network operator praising frontier performance at a lower price, written in words; a product director at a fictional creative-software company praising choice across models. Names are invented, for example "Mara Ellison, Creative Director, Weavefield", "Devon Achebe, Data Science Lead, Northlink", "Clara Lindqvist, Senior Director of Product, Paletteworks". Quotations sit in alternating columns with generous vertical gaps and reveal line by line. No logos; partner names are plain text only.

## §7 Platform and careers bands

A band on paper deep with headline "The best intelligence fits into the way teams already work", one paragraph about bringing advanced intelligence into the platforms an organisation already relies on, and a Get started pill. Then the careers band inverts to ink #191919 with cream text: eyebrow "Join the Hearthmind team", headline "We are building the most capable intelligence systems we can, with humanity at the centre of every decision", a paragraph describing a lean, talent-dense team of explorers, researchers and full-stack engineers, an Explore jobs pill in cream, and a sixteen-to-nine video placeholder box labelled "Placeholder — team film, muted, plays inline" with a round play button. The placeholder never autoplays with sound; pressing play swaps the label to a fake progress bar. This band is the only dark section.

## §8 Footer

Four columns on paper: Company — News, About, Careers, Contact, Labs; Models — the eight model names plus All Models; Terms and Policies — Privacy and Cookies, Terms, Trademarks; Data and privacy — a short line and two text buttons, Export your data and Delete all your data, which open a dialog explaining the fictional data controls with Cancel and confirm actions. Below, a bottom row with the line "Hearthmind, 2026", language selector reading "English (United States)", Your Privacy Choices, Consumer Health Privacy, and text links for two fictional social profiles. Footer type is 14 pixels ink soft, column headings 14 pixels weight 600 ink. The data dialog is a centred white card over a dimmed backdrop, with a close button, and its confirm state swaps the copy to a completion message with a Reload page button.

## §8A Motion Table

Source labels rank rendered capture first, then stylesheet measurement, then script literals. Rows marked CSS were measured in the stylesheet but not triggered during capture; rows marked CDP were observed rendered. Where rendered easing differed from the declared easing, both are recorded.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page ready | Full-viewport cream veil, opacity | 1 to 0, then pointer-events none | 1000ms, delay 0 | Declared ease-out-cubic; rendered cubic-bezier(0.4, 0, 0.2, 1) | None, load only | Vanilla CSS transition; no library needed | Veil removed instantly | CDP |
| 2 | Page ready | Hero light-field second layer, opacity | 0 to 1 | 700ms, delay 0 | cubic-bezier(0.43, 0.195, 0.02, 1) | None | Vanilla CSS | Final state immediately | CDP |
| 3 | Scroll, hero exiting | Hero backdrop, scale and border-radius | scale 1 to about 0.96; radius 0 to 12 units | Scroll-driven across exit to exit 50 percent; rendered sample 25ms linear per frame step | Declared cubic-bezier(0.33, 0, 0.67, 1); rendered linear | Scroll timeline, scrubbed | CSS scroll-driven animation; free alternative is a scroll listener setting transform | No recede, backdrop static | CDP |
| 4 | Section enters viewport | Split headline lines, opacity and translateY | opacity 0, translateY 100 percent to opacity 1, translateY 0 | 1300ms, stagger 70ms per line plus per-block delay | cubic-bezier(0.43, 0.195, 0.02, 1) | IntersectionObserver, once | Vanilla observer plus CSS; free alternative GSAP ScrollTrigger | Lines visible, no transform | CSS |
| 5 | Section enters viewport | Split words, opacity and translateY | As row 4 | 1300ms, stagger 50ms per word | cubic-bezier(0.43, 0.195, 0.02, 1) | Observer, once | Vanilla; alternative GSAP | Instant | CSS |
| 6 | Section enters viewport | Split letters, opacity and translateY | As row 4 | 1300ms, stagger 30ms per letter plus 150ms per line | cubic-bezier(0.43, 0.195, 0.02, 1) | Observer, once | Vanilla; alternative GSAP | Instant | CSS |
| 7 | Section enters viewport | Slide-up blocks, opacity and translateY | opacity 0, translateY about 40 units to rest | 1800ms, per-block delay variable | cubic-bezier(0.43, 0.195, 0.02, 1) | Observer, once | Vanilla CSS | Instant | CSS |
| 8 | Section enters viewport | Slide-left blocks, opacity and translateX | opacity 0, translateX 100 units to rest | 1800ms, delay variable | cubic-bezier(0.43, 0.195, 0.02, 1) | Observer, once | Vanilla CSS | Instant | CSS |
| 9 | Section enters viewport | Blur-focus blocks, filter and translateY | blur 8px and translateY 24px to blur 0 at rest, opacity 0 to 1 | 1800ms | cubic-bezier(0.43, 0.195, 0.02, 1) | Observer, once | Vanilla CSS | No blur, instant | CSS |
| 10 | Theme or section change | Body background-colour | paper to paper deep and back | 1100ms | cubic-bezier(0.43, 0.195, 0.02, 1) | Follows section in view | Vanilla CSS | Instant swap | CSS |
| 11 | Hover or focus | Primary button twin faces, transform and colour | Back face slides, front face colour deepens | 600ms | cubic-bezier(0.215, 0.61, 0.355, 1) | None | Vanilla CSS | Colour change only | CSS |
| 12 | Hover or focus | Pill button arrow slot, width, margin, opacity | width 0, opacity 0 to width 11px, opacity 1 | 300ms | cubic-bezier(0.215, 0.61, 0.355, 1) | None | Vanilla CSS | Arrow always visible | CSS |
| 13 | Hover | Text link underline, scaleX | 0 to 1, origin left | 1800ms on active state; 300ms for plain nav links | cubic-bezier(0.43, 0.195, 0.02, 1) | None | Vanilla CSS | Underline instant | CSS |
| 14 | Menu open or close | Burger lines, transform | Two lines to close mark | 300ms | ease-out | None | Vanilla CSS | Instant swap | CSS |
| 15 | Dropdown open | Models panel, opacity and translateY | opacity 0, translateY 8px to rest | 200ms | ease-out | None | Vanilla CSS | Instant | CSS |
| 16 | Demo running | Voice orb placeholder, scale pulse | scale 1 to 1.06 and back, looping | 900ms loop | linear | None | Vanilla CSS keyframes | Static orb | CSS |
| 17 | Demo loading | Spinner placeholder, rotate | 0 to 360 degrees, looping | 900ms loop | linear | None | Vanilla CSS | Static label, no spin | CSS |
| 18 | Transcript demo | Caret blink, opacity | 1 to 0 steps | 1000ms loop | steps | None | Vanilla CSS | Steady caret | CSS |
| 19 | Dialog open or close | Data dialog card, opacity and scale | opacity 0, scale 0.98 to rest | 240ms | ease-out | None | Vanilla CSS | Instant | CSS |
| 20 | Banner cycle | Promo strip roll in and out, translateY and opacity | translateY minus 100 percent to 0, then out | 600ms each way | ease-out | None | Vanilla CSS | Static strip | CSS |

Script-side literals found in the bundle corroborate the stylesheet: durations of 1300, 400, 320, 240, 200, 160 and 120 milliseconds appear as numbers, and a stagger value of 0.06 seconds appears once; no easing arrays were present in script, so easing authority rests with the stylesheet and the rendered capture. Reveal rows were not triggered during the media-blocked capture pass because the page is heavy and the capture budget was spent on load; they are labelled CSS honestly rather than claimed as rendered.

## Responsive

At 1920 by 1000 the content column is wide with fluid padding, the hero headline spans two lines, news cards sit four across and model cards two across. At 390 by 844, measured in capture, the hero headline renders at about 42.7 pixels, there is no horizontal overflow, and the page is roughly 11915 pixels tall. Between those poles: below 1024 pixels the news rail becomes two columns and quotations stack; below 720 pixels everything is one column, the header collapses to wordmark plus burger, the utility strip scrolls horizontally without a visible scrollbar, pill buttons stretch to full width in the hero, and the footer columns become two, then one below 480 pixels. Tap targets stay at least 44 pixels. The hero backdrop recede still runs on phone but with a smaller scale change. Type uses clamp throughout so no breakpoint produces a jump larger than a few pixels.

## What does not exist

There is no pricing table, no checkout, no search overlay, no chat widget, no cookie banner in the replica, no real logo, no photography, no map, no form beyond the fictional data dialog, and no second page. The eight model detail pages, news articles and careers listings are inert links. The voice and image demos are labelled placeholders, not working models. Nothing autoplays with sound. If a feature is not described above, do not add it.

## Build

Build a single HTML file with embedded style and script. Structure the script in four small modules: split-text preparation that wraps lines, words or letters according to a data attribute and sets index custom properties; an IntersectionObserver that adds the in-view class once per block; the hero recede, using a scroll-driven animation where supported and a passive scroll listener otherwise; and the header menu, dropdown and dialog toggles with focus trapping in the dialog. Gate every animation behind a reduced-motion check and the accessibility-mode toggle. Use CSS custom properties for palette, easings and the fluid unit so the motion table values appear once, by name. Placeholder boxes are divs with a dashed hairline border, paper-deep fill and centred mono caption. Keep total script under about six hundred lines and avoid any dependency.

## Verify

Check, in order: the veil fades in about one second and never blocks clicks afterwards; the hero light layer cross-fades at 700 milliseconds; scrolling the hero away scales and rounds the backdrop smoothly and reverses on scroll back; each headline rises line by line at 1300 milliseconds with 70 millisecond stagger, once only; pill arrows grow on hover and focus; the models dropdown opens by keyboard; the burger morphs and the mobile sheet traps focus; at 390 pixels wide there is no horizontal scroll and the hero headline is near 43 pixels; with reduced motion emulated, all content is visible immediately with no loops running; with accessibility mode on, reveals are forced visible; the data dialog opens, confirms and closes by keyboard; and a text search of the file finds no currency symbol, no real brand name and no external address other than fictional example addresses.
