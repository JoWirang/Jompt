---
title: Milo Vane — Product Designer
sourceUrl: https://uxjovan.com
siteType: Portfolio
author: tole
tags: portfolio, dark-hero, product-designer, case-studies, testimonials
---

# Milo Vane — Product Designer Portfolio Homepage

## Role

You are a senior front-end engineer rebuilding, from scratch, the one-page portfolio homepage of a fictional product and user-experience designer called **Milo Vane**. The reference character is a calm, dark, editorial portfolio: a fixed slim header, a photographic hero with tall window-frame bars behind a portrait placeholder, a short confident headline about making complex products clear, three numbered work cards that widen on hover, a large centred reassurance statement with testimonial cards, two reflective chapters about learning the product and focusing on outcomes, two oversized role statements, three case-study cards, and a closing call to action that explains what happens after booking a short introductory call. Every name, product, quote, address and sentence in the build is the fictional copy supplied here. Do not import any real person's name, product name, employer, email address or sentence from elsewhere.

## Goal

Produce one self-contained, production-quality homepage that reproduces the structure, proportions, palette, type scale and motion character described below at desktop 1440×900 and mobile 390×844. The page should feel precise and quiet rather than showy: near-black ground, off-white ink, muted grey supporting text, one blue accent family, hairline separations, pill and softly rounded controls, generous section spacing, and restrained reveal motion in which lines rise from masks, blocks fade up with a slight blur, underlines draw themselves, and small line icons redraw on hover. A light theme exists in the reference system, but the default presentation is dark; build the dark presentation first and only add a light variant if it can reuse the same seven colours inverted, with no new hues.

## Rules

1. One page only. Navigation may point to in-page anchors or to `https://milo-vane.example/...` placeholder routes; never link to a real third-party site, booking service or social profile.
2. All contact details are placeholders: `hello@milo-vane.example` for email and `https://milo-vane.example/book` for the booking action.
3. No cookie banner, consent bar, privacy pop-up, newsletter modal, chat widget, age gate, promotional overlay or loading gate of any kind. The only overlay allowed is the mobile menu described in §2.
4. No stock-photo URLs and no hotlinked imagery. Every visual is a labelled placeholder box, a CSS gradient panel in the palette colours, or inline SVG line work you draw yourself. Label placeholder media with its intended subject in an `aria-label`; visible captions are only the numbers and titles specified below.
5. Use only the seven measured hex colours in §1 for solid fills, text and borders. Tints and veils must be opacity versions of those colours, never new hex values.
6. Typography comes from locally available system stacks shaped as described in §1: a neutral grotesque sans for display and body, a plain monospace for tiny labels and numbers. Do not load webfonts from a CDN and do not name any real commercial typeface in code or comments.
7. Motion timings in §8A are measured values, not suggestions. Where the table says "not recorded", choose a tasteful equivalent in the same easing family and do not present the guess as measured.
8. Respect `prefers-reduced-motion`: stop the portrait drift and the testimonial belt, replace masked line rises and blur reveals with short opacity fades or final states, and show all content.
9. The page must remain fully readable with JavaScript disabled: reveals end in their final state, testimonial cards form a static grid, and the mobile menu degrades to a visible list of anchor links.
10. Keep the DOM semantic: one `<h1>`, section `<h2>`s, card `<h3>`s where appropriate, real buttons for the menu toggle and testimonial arrows, and lists for navigation and the three closing steps.

# Replica Specification

## §1 Palette and type

### Palette (measured, seven values — use no others)

| Token | Hex | Role |
|---|---|---|
| `--bg` | `#08090a` | Page and hero ground, deepest near-black |
| `--ink` | `#f7f8f8` | Primary text on dark, light-theme ground if built |
| `--muted` | `#8a8f98` | Lede, supporting paragraphs, secondary labels |
| `--faint` | `#62666d` | Tertiary labels, numbers at rest, quiet metadata |
| `--surface` | `#181818` | Raised cards, testimonial panels, soft sections |
| `--accent` | `#0099ff` | Primary action gradient start, links, drawn underlines |
| `--accent-light` | `#75bcff` | Gradient end, headline gradient, sweep highlight |

Hairlines are 1px lines of ink or muted at low opacity on the dark ground. Shadows are soft and dark only, mainly under hovered work posters and testimonial cards; most separation comes from surface contrast and spacing. Corner radius follows element width: about 6px for chips and small controls, 8px for the small hero posters, 12px for cards, 16px for larger pictures and panels, 20px for full-width imagery, and a full pill for buttons.

### Type

- Display and body: a neutral grotesque sans with even stroke weight, tight tracking on headlines, and a calm, product-documentation feel. Headline weight sits just above medium, never black or condensed.
- Labels and numbers: a plain monospace at 11–13px for card numbers, eyebrow-style metadata and small controls.
- Hero headline: 56px, line-height 1.05, weight about 510, letter-spacing about -0.022em, maximum width about 560px, set on two lines.
- Hero lede: 15px on a 24px line, maximum width about 400px, muted.
- Section titles: large and plain, roughly 48–64px on desktop with tight leading; the centred reassurance title is the biggest text on the page, up to about 96px across two lines.
- Body copy: 15–17px with a line-height around 1.6; testimonial quotes about 16px on 25px; card titles 14px semibold with 13px muted supporting lines.
- Buttons: about 16px semibold, generous horizontal padding, pill or 12–16px radius depending on context, never uppercase.

### Layout constants

Content aligns to a maximum width of about 1248px with side gutters of 48px on wide screens, 40px at 1180px and below, and 20px at 760px and below. The fixed header is 64px tall. Sections breathe: roughly 88–128px of vertical separation between major chapters, with the hero pulled up under the header so the portrait composition starts at the very top of the viewport.

## §2 Header and mobile menu

A fixed header, 64px tall, sits above everything with a translucent dark ground and a hairline bottom border. On the left is the wordmark: a small hand-drawn-feeling line mark (three short pen strokes forming an abstract monogram) followed by the first name "Milo" in semibold. The pen strokes draw themselves in sequence on load and redraw, faster, when the wordmark is hovered. On the right, in one row: Home (marked as the current page), Work, Playground, Notes, the placeholder email address, and a pill button labelled "Schedule a Call" with a small calendar line icon. Nav links are 14–15px; on hover a light sweep travels across the link text rather than a simple colour swap, and the current-page link stays fully ink-coloured while siblings sit slightly muted.

On mobile the row collapses to the wordmark and a menu button at the right edge. Tapping it opens a panel directly under the header, sharing the header's blurred surface, containing the same four links stacked at large touch size, then the email address and the booking button. The panel opens by expanding its row height with a fade; the button icon morphs its middle stroke shorter. Closing reverses the same motion. The menu must trap no focus, must close on Escape, and must not cover the whole screen.

## §3 Hero

The hero fills the first viewport on the near-black ground. Behind the copy is a room-like composition built from placeholder shapes: a soft dark backdrop, four tall vertical window-frame bars of uneven width (two thin, two broader) with a horizontal transom bar, and a large portrait placeholder panel on the right side, masked so it fades out toward the bottom. The frames sit behind the portrait and never cross where a face would be. On load there is a rack-focus effect: the portrait placeholder starts blurred and sharpens while the frames soften, then the portrait drifts very slowly, alternating direction, for as long as the page is open. A gradient cover darkens the left and bottom so the copy stays legible.

Copy sits left-aligned inside the 1248px column, vertically centred in the upper two-thirds:

- Headline, two masked lines: "Clear design for" / "Complex Products". The second line may carry the blue gradient treatment with a single pass of light sweeping across it after it lands.
- Lede: "Milo is a product designer. He designs software that combines automated workflows, live data and human input, so the people using it can see what is happening and act quickly."
- Actions: a primary blue-gradient pill button "Schedule a Call" with a calendar icon, a quiet ghost link "See Work", and below or beside them the placeholder email address in muted text.
- A meta row may carry one short muted line such as "Currently booking new product work" — keep it small and factual in tone.

Along the bottom of the hero, left-aligned, is a rail of three numbered work cards in a horizontal row with 16px gaps, bottom-aligned. Each card is a 16:9 poster placeholder (8px radius, dark blue-grey gradient fill) with a mono number above a short title: "01 Northcall", "02 Fernbase", "03 Routely". The first card is active and wider (about 192px against 140px for the others). On hover, the hovered card widens to the active width while the previously active card gives way to the narrow width; non-hovered posters desaturate and darken slightly, and the hovered poster gains a soft shadow and hairline ring. The whole rail may scroll horizontally on narrow screens with the scrollbar hidden. Cards link to the case-study section anchors.

## §4 Reassurance and testimonials

The next chapter is centred. A very large two-line title reads "You can" / "relax now", with the second line optionally in the blue gradient. Under it, a centred paragraph of about two lines: "I help founders and product teams design new products and improve existing ones, from the first wireframe to the shipped interface."

Below are three testimonial cards on the raised surface colour, 12–20px radius, hairline border, about 24px padding, each holding a quote, then a footer row with two-letter initials in a small disc, a fictional name and a role:

1. "Fantastic work. So accommodating, and very clear when explaining the technical side of his designs." — Dana R., Agency Director.
2. "One of the best product designers we have worked with. Fast, on time, and he knows his craft inside out." — Peter L., Product Manager.
3. "We built our investment startup's website together and the whole process was smooth from start to finish." — Marco S., Founder.

A quiet line under the cards reads "+ much more…" and a wide centred booking button follows. On wide screens the cards may sit in a slowly moving horizontal belt that loops seamlessly; provide previous/next arrow buttons and three dot indicators that pause or step the belt, with the active dot widening into a small pill. On mobile the belt becomes a single-column stack and the arrows and dots may be hidden. Quotes must never auto-advance so fast that they cannot be read, and the belt must pause on hover and on focus within.

## §5 Choosing a designer

A reflective chapter with the title "Choosing a designer can be difficult". Beneath it, a large quoted question whose words rise in one by one: "Will they understand our users, product and problems?" Then two short paragraphs in a narrower measure: first, an honest admission in the spirit of "Not as well as you do, at least not at first, and I know it."; second, an explanation that he learns while working — using the product himself, watching the people who rely on it, digging into the data and testing rough ideas early, so findings shape the design as it happens rather than afterwards. Keep the layout asymmetric: title and question wide, paragraphs in a column of roughly 640px, with strong words carrying a drawn blue underline that sweeps in when the block enters the viewport.

## §6 Focusing on the goal

Title: "Focusing on the goal", again with an optional gradient word and drawn underline. One paragraph: "You want results, not just nice-looking pixels. The purpose of design is not only to make something beautiful; it is to help you reach the goal you set." Then a long testimonial presented as an editorial blockquote with a large quote mark, on the surface colour or plain ground: a fictional chief executive praising a research-led approach, saying the designer focuses primarily on whether the product works for its users, does a great deal of research unprompted, and is easy to recommend to other product teams. Attribute it to "Jonas K., Chief Executive and Founder". Close the chapter with another booking button. The blockquote text is larger than body copy, around 20–24px, with a comfortable measure.

## §7 What he does, and case studies

Two oversized role statements, each introduced by a small mono eyebrow. First eyebrow "as a user-experience designer", statement "I design products that are obvious to the people using them." with a supporting line: "A lot of people have opinions about a product. The one that matters most belongs to the person using it." Second eyebrow "as a product designer", statement "I find the trade-offs that last between users, business and engineering." with the supporting line: "Sometimes the right call leaves everyone a little unhappy. That is usually the one that holds." Statements are set at roughly 36–48px, each line rising from its own mask on entry, with key words underlined by the drawn accent line.

Then a "Case studies" chapter: a header row with the title on the left and an "All work" link on the right, and three cards in a row (each about 30% wide on desktop, full width stacked on mobile). Each card is a 16:9 poster placeholder with a thick dark frame, a title and a one-line outcome:

1. "Northcall" — "A voice agent that makes phone calls for busy teams".
2. "Fernbase" — "Knowledge-base redesign, satisfaction up 40%".
3. "Routely" — "Assign drivers and deliver on time".

Cards lift by a few pixels on hover with a soft shadow; poster placeholders may unclip with a clip-path reveal and slight scale settle when the section first enters. Titles are semibold ink, outcome lines muted.

## §8 Closing call to action and footer

The closing chapter returns to the hero's room composition in a quieter form: the same frame bars and a soft backdrop, no portrait. A large two-line title asks "Building something" / "complex?" followed by a paragraph of about 440px maximum width: "Tell me about the product and the people who rely on it. Thirty minutes is enough to see if I can help." Actions: the primary booking button, the word "or" in muted text, and the placeholder email address.

Underneath, a "What happens next" subheading and three steps in a row (stacked on mobile), each with a small line icon that draws itself on entry, a bold step title and one muted sentence:

1. "Pick a time" — "A 30-minute call, whenever suits you."
2. "Tell me about the product" — "Your goals, the people using it and what is in the way."
3. "Know if it is a fit" — "You will leave knowing whether I am the right designer for it."

The footer repeats the header navigation in one wrapping row — Home, Work, Playground, Notes, the placeholder email and the booking button (the button may drop to its own line on phones) — above a hairline, with generous bottom padding. No social icon row, no newsletter field, no legal column beyond a single quiet copyright line if needed.

## §8A Motion Table

Timings below are measured from the live page's animation events and its own stylesheets, in that priority order. Easing family throughout is a soft ease-out curve, `cubic-bezier(.16,1,.3,1)`, unless another curve is named. Scroll reveals trigger once, when an element comes within about 88% of the viewport height, staggered in reading order.

| Trigger | Element | Effect | Duration | Delay / notes |
|---|---|---|---|---|
| Load | Header | Fades down from a small upward offset | 500ms | No delay |
| Load | Hero backdrop | Slow fade in | 1800ms | Ease |
| Load | Portrait placeholder | Sharpens from blur (rack focus) | 1300ms | 350ms delay, `cubic-bezier(.65,0,.35,1)` |
| Load | Window frames | Soften into blur | 1300ms | 350ms delay |
| Load | Portrait placeholder | Very slow alternating drift | 30000ms | Infinite alternate, ease-in-out |
| Load | Hero title, lede, actions, meta, card rail | Rise and fade in sequence | 1100ms each | Delays about 120 / 220 / 320 / 420 / 550ms |
| Load | Wordmark pen strokes | Three strokes draw in turn | 500ms, then 200ms, then 200ms | Delays about 300 / 880 / 1140ms |
| Hover | Wordmark | Pen strokes redraw faster | 500ms, then 200ms, then 200ms | Delays about 0 / 580 / 840ms, desktop only |
| Hover | Nav links | Light sweep across text (background position) | 800ms | `cubic-bezier(.4,0,.2,1)` |
| Hover | Hero work cards | Width swap between active and hovered card, colour shift | 450ms width, 200ms colour | `cubic-bezier(.22,1,.36,1)`; poster shadow 300ms |
| Scroll into view | Reveal blocks | Fade, rise about 16px, unblur | 700ms | Stagger steps of about 70ms in reading order |
| Scroll into view | Headline lines | Rise from behind a mask | 850ms | Small per-line offsets, about 90ms apart |
| Scroll into view | Drawn underlines | Background size grows under strong words | 700ms | Delays roughly 420–620ms within a sequence |
| Scroll into view | Gradient headline | One pass of light sweeps across | 1100ms | `cubic-bezier(.4,0,.2,1)`, once |
| Scroll into view | Case-study poster frame | Clip-path opens while scaling down to rest | 1000ms clip, 1200ms scale | About 70ms delay |
| Hover | Case-study cards | Lift about 4px | 300ms | Only after the entry reveal completes |
| Ambient | Testimonial belt | Continuous horizontal loop | 42000ms | Linear, infinite, desktop; static grid on mobile |
| Scroll into view / hover | Small line icons | Stroke draw, pop and drop micro-animations | Draw 550ms, pop 450ms, drop 450ms | Sequenced delays inside each icon |
| Tap | Mobile menu panel | Row height expands with fade | 320ms | `cubic-bezier(.2,.8,.2,1)`; opacity about 200–250ms |
| Hover | Primary buttons | Small bounce on hover, wide screens only | 400ms | Ease-in-out, forwards |
| Any | Theme switch, if built | Colour crossfade | not recorded | Choose a short ease in the same family |
| Any | Testimonial arrow step distance | Belt jump per arrow press | not recorded | Step by one card width |

Reduced motion: replace masked rises and blur reveals with a 250ms opacity fade, remove the drift, belt loop and sweep, and leave underlines fully drawn.

## Responsive

- At 1180px and below, side gutters shrink from 48px to 40px; the hero portrait placeholder scales down and shifts left so copy keeps its measure.
- At 1100px and below, section side padding steps down (96px to 64px to 32px to 16px across the 1100 / 768 / 481px breakpoints) and the case-study row begins to wrap.
- At 800px and below, the desktop nav row is replaced by the menu button and expanding panel; the header stays 64px.
- At 768px and below, the hero headline steps down from 56px, section titles from their desktop size toward 32px, the testimonial belt becomes a single-column stack, case-study cards go full width, and the three closing steps stack.
- At 760px and below, gutters become 20px (the home hero keeps a 40px tablet margin between 601px and 760px); the hero card rail scrolls horizontally with hidden scrollbar, cards at about 112px narrow and 150px active.
- At 481px and below, body text steps to about 14px, the portrait placeholder is wider relative to the screen and cropped by the hero mask, buttons may go full width in the reassurance chapter, and the footer booking button takes its own line.
- Hover-only effects (card widening, nav sweep, icon redraws, button bounce) must be gated behind a hover-capable media query so touch devices get clean tap targets with no stuck states.

## What does not exist

- No cookie banner, consent bar, privacy notice, newsletter modal, chat widget, age gate or promotional pop-up.
- No loading screen, intro gate, "enter" splash or scroll-jacking; the hero animates on first paint and the page scrolls normally.
- No pricing table, services grid with prices, client logo wall, awards list, statistics band, blog preview cards, contact form, map, or social feed embed on this homepage.
- No custom cursor, magnetic buttons, page-transition overlay, sound, autoplay video with audio, or infinite headline gradient loop; the gradient sweep passes once.
- No real photography, real product screenshots, real names or real quotes — placeholders and the fictional copy above only.

## Build

Build a single self-contained page with semantic HTML, one stylesheet using the seven colour tokens and the radius and gutter constants from §1, and a small script for three behaviours only: (1) an intersection observer that adds an in-view class once per reveal element, applying the 70ms reading-order stagger; (2) the mobile menu toggle with `aria-expanded`, Escape to close, and focus returned to the button; (3) the testimonial belt controls (arrows and dots) that pause the loop while interacting. Hero load motion is CSS-only and starts at first paint, with content visible if animations are disabled. Icons are inline SVG strokes that draw via stroke-dashoffset; the wordmark mark is three paths with the timings in §8A. Placeholder posters and the portrait are gradient panels with `aria-label`s naming their intended subject, for example "Portrait placeholder" and "Northcall product poster placeholder". Keep all copy exactly as fictionalised above, with placeholder links and email only.

## Verify

Check at 1440×900 and 390×844: header is 64px with the wordmark strokes drawing on load and redrawing on hover; hero headline is two masked lines at about 56px with the portrait rack-focus and slow drift; the three hero cards swap widths on hover without layout jump in the copy above; the reassurance title is centred and largest on the page; testimonial cards, arrows and dots work and pause on hover; word-by-word question, drawn underlines and the one-pass gradient sweep fire once on scroll; case-study cards lift on hover; the closing steps' icons draw on entry; the mobile menu expands in about 320ms and closes on Escape; no consent or promotional overlay appears at any size; with reduced motion enabled everything is readable in final state; with JavaScript disabled all sections remain visible and navigable. Honest limitations: exact portrait cropping, frame-bar positions and poster artwork are approximated with placeholders; the light theme, theme-switch timing and testimonial arrow step distance were not recorded and must not be presented as measured; icon micro-animation internals beyond the draw, pop and drop timings in §8A are simplified.
