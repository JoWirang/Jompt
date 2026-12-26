---
title: Quarryline Architecture — Creative Construction, Quietly Confident
sourceUrl: https://scullion.ie/
siteType: Real Estate & Architecture
author: agot
tags: architecture studio, fullscreen reel, nav drawer, carousel, minimal typography
---

# Quarryline Architecture — Creative Construction, Quietly Confident

## Role

You are a senior front-end developer and interaction designer building the homepage for a fictional architecture and interiors studio. Your taste runs to restraint: one typeface used with discipline, a near-monochrome palette with a single hot accent, full-viewport imagery, and motion that is slow, unified, and architectural rather than playful. Every transition on the page shares one easing curve, and you will honour that system exactly. You write semantic HTML, modern CSS with custom properties and fluid clamp sizing, and a small amount of vanilla JavaScript for the drawer, the carousels, and the enquiry steps.

## Goal

Build a single-viewport-first homepage for the fictional studio named Quarryline Architecture. The opening screen is a full-height moving-image and stills reel that crossfades between project scenes, with the studio logotype set very large across it in layered lines. A fixed menu control opens a dark navigation drawer from the right that pushes the page label aside as it arrives; inside the drawer are three large destination links, contact details, a small news carousel with progress dots, and a close control. A separate enquiry panel offers a three-step project conversation form. Below the fold, a short studio statement in large type completes the page. The feeling is calm, expensive, and exact: nothing bounces, nothing spins for decoration, and every movement takes about half a second on the same curve.

## Rules

- Invent every word of copy. Use the fictional studio name and fictional project, news, and contact wording from this specification. Do not reproduce any real studio name, real person, real place, real address, real phone number, real headline, or real paragraph from any existing website.
- All photography and moving image are labelled placeholders. Use gradient panels, CSS-drawn architectural line work, or muted colour fields with a visible caption such as Placeholder project still or Placeholder reel scene. Never hotlink a real photograph or a real video file.
- The source page carries four video elements in its code, including reel scenes and an office scene. Reproduce that idea only as labelled video placeholders with a small play indicator and a note that moving image would play there. No real video file, no real poster frame, and no third-party player.
- Social links are generic labelled placeholders. Do not name real social networks and do not draw their logos.
- The only email address allowed is studio@quarryline.example and it must never be the final token of a sentence; always follow it with other words, for example inside a labelled contact line.
- No prices, fees, budgets, currency symbols, or amounts of money anywhere. The enquiry form may ask about scope in words only.
- One easing curve governs the page: cubic-bezier(0.645, 0.045, 0.355, 1). Use it for every transition and animation unless the motion table explicitly records a different rendered curve. Do not substitute generic ease or ease-in-out where the table says otherwise.
- Dates in the news carousel are fictional and written out in words or as plain day, month, and year without copying any real announcement.
- Keyboard access is mandatory: the menu control, drawer links, close control, carousel dots, and every form field are reachable and operable by keyboard, focus is visible, the drawer traps focus while open, and Escape closes it.
- Respect prefers-reduced-motion even though the measured stylesheet does not: crossfades become instant, the drawer appears without sliding, progress dots stop animating, and the reel holds a single still placeholder.

# Replica Specification

## §1 Palette and type

### Palette

The palette is deliberately tiny. Use these exact hex values as custom properties.

- Paper white #ffffff: page background behind the reel, text on dark surfaces, drawer text, and the active progress-dot fill.
- Ink black #000000: drawer background, primary text on white, and the logotype when it sits on a light scene.
- Near-black #1a1a1a: secondary dark surfaces and the enquiry panel ground if a softer black is needed.
- Charcoal #2a2a2a: body text on white where pure black feels too hard, and hairline borders on light surfaces.
- Pale stone #f4f4f4: quiet panel fills, form field backgrounds, and the below-fold statement section ground.
- Mist blue-grey #acc7c9: a muted architectural tint used for placeholder scene gradients and subtle hover fills.
- Signal orange-red #fd4a2a: the single hot accent. Use it for the active menu dot, the current-page marker, form error emphasis, and one small detail in the logotype. It appears in small doses only; a large orange surface would break the design.

Translucent whites are made from white at forty-two percent for inactive progress dots and white at sixty percent for secondary drawer text. Scrims over reel scenes are black at twenty-five to forty-five percent, graded from the bottom, so white type stays legible over any placeholder scene.

### Typography

Two type roles.

- Primary grotesque: Founders Grotesk, falling back to Helvetica Neue, Helvetica, Arial, sans-serif [free alternative: Inter or Archivo]. Everything on the page uses this face: logotype, navigation, body, labels, form. Weights are light at three hundred for large type, regular at four hundred for body, and bold at seven hundred sparingly for emphasis.
- Serif accent: Victor Serif, falling back to Georgia, serif [free alternative: Fraunces or Playfair Display]. Reserved for one or two editorial moments, such as an italic word inside the studio statement or a news headline, so the contrast feels intentional.

Line-height is tight for display type at zero point nine, and looser for reading text at about one point two five. Large links and headlines are uppercase or title case with slight negative tracking; small labels are uppercase with letter-spacing of zero point zero four em.

### Fluid sizing

Spacing and type scale with the viewport using clamp. The measured gutter is clamp(10px, 1.91px + 1.1236vw, 30px); use it for page padding, drawer padding, and fixed-control offsets. Display sizes follow the same philosophy:

- Logotype lines: clamp from about forty-eight pixels on phones to about one hundred and twenty pixels on wide screens, light weight, line-height zero point nine.
- Drawer destination links: clamp from thirty-six pixels to seventy-two pixels, light weight, uppercase.
- Studio statement: clamp from twenty-eight pixels to fifty-six pixels, light weight, maximum width about twenty-two characters per line for the opening line and forty characters for supporting text.
- Body and form text: sixteen to eighteen pixels.
- Small labels, dates, and contact lines: twelve to fourteen pixels, uppercase where they act as labels.

## §2 Fixed frame — menu control, page label, home dot

Three fixed elements frame every state of the page. All sit above the reel with a high stacking order, and all move on the shared curve.

The menu control is fixed at the top right area, offset by the fluid gutter. It is a text button reading Menu in uppercase light type with a small circular dot beside it. The dot is one em across, white on the reel, and it scales to half size on hover or focus of its parent link, using the measured three hundred millisecond transform transition. When the drawer opens, the control label changes to Close and the control itself translates with the drawer edge, so it appears to ride the panel rather than float above it.

The page label is fixed at the top, offset from the right by the gutter plus the width reserved for the start label, about two hundred pixels. It carries a short text such as Home or Start a project and a button with right padding that animates. When the drawer opens on wide screens, the label translates left by thirty viewport-width units minus the reserved label width, and its button right padding animates to zero, so the label is pushed aside by the arriving drawer instead of being covered by it. On narrow screens the label sits at the left gutter and does not translate.

A home dot link, a plain circle of one em, sits at the top right inside the drawer header area and returns the visitor to the top of the page. Its dot scales to half size on hover and focus, again over three hundred milliseconds.

## §3 Hero reel

The hero is a full-viewport section, one hundred viewport-height units tall using dynamic viewport units where supported, overflow hidden, white text, no padding or margin. Inside it, a carousel of six scenes crossfades automatically. Each scene is a full-bleed placeholder: a muted architectural gradient in mist #acc7c9, charcoal #2a2a2a, pale stone #f4f4f4, or black, overlaid with fine CSS line work suggesting a facade grid, a stair section, or a window rhythm, and a small caption in the lower corner reading Placeholder reel scene, followed by a fictional project name written generically, for example Courtyard House, Brick Library, or Harbour Studio. Two of the six scenes are labelled video placeholders, noting that moving image would play there, in keeping with the video elements present in the source code. The remaining scenes are still placeholders.

Scene changes are opacity crossfades of six hundred milliseconds with ease-in-out as rendered, even though most of the page uses the shared curve; the motion table records this exception exactly. Only the active scene is fully opaque and interactive; inactive scenes are transparent and removed from the tab order. The reel advances on a timer of about five seconds per scene, matching the progress-dot duration, and pauses when the drawer is open, when the tab is hidden, or when the visitor prefers reduced motion.

The logotype sits above the scenes, lower-left, inset by the fluid gutter. It is set in three stacked lines of very large light grotesque type, for example Quarryline, Architecture, and Interiors, with the final line possibly indented. The lines are layered so that parts of the letterforms can sit in front of and behind a foreground placeholder element, creating the sliced-depth effect of the measured design; implement this with two copies of the middle line, one clipped, if you want the full effect, or a single copy if simplicity matters more. A one-line studio descriptor sits under the logotype in small uppercase type, for example Architecture and interiors, shaping memorable spaces, written as original fictional copy.

In the lower right of the hero, a small scene counter or progress indicator shows the active scene. Dots are eight pixels wide and six pixels tall with a five-pixel radius, white at forty-two percent; the active dot widens to thirty pixels over three hundred milliseconds on the shared curve and fills with white through the dot-progress animation over five seconds linear, so the dot itself is the timer. Dots are buttons with aria-labels naming each scene.

On first load the whole reel section fades and settles in: opacity from zero to one over five hundred milliseconds and background colour over eight hundred milliseconds, both on the shared curve, as recorded in the motion table. Content must still be present and readable if JavaScript fails; in that case show the first scene statically.

## §4 Navigation drawer

The drawer is a fixed panel anchored to the right edge, full height, black #000000 background, white text, padding equal to the fluid gutter, laid out as a column. On wide screens it is thirty viewport-width units wide; on narrow screens it is the full viewport width. Closed, it is translated one hundred percent of its own width to the right. Open, it translates to zero over five hundred milliseconds on the shared curve. The page behind it does not scroll while it is open.

Inside, top to bottom:

1. A header row with the home dot at the right and a Close text button.
2. Primary navigation: three destination links, Projects, News, and About, stacked with a gap of zero point six em, each in large light uppercase type. Links carry a right padding that animates over five hundred milliseconds on the shared curve when the drawer state changes, giving the text a subtle settle as the panel arrives. The current destination is marked with the signal accent #fd4a2a as a small dot or underline. On hover, a link underline decoration colour fades in over three hundred milliseconds, and the link text shifts slightly using padding rather than transform so neighbouring links do not move.
3. A contact block in small type: a fictional studio address written generically, for example Number twelve, Quarry Yard, Milltown, with no real place names; a fictional phone number written with a clearly invented pattern; a contact line reading Email: studio@quarryline.example for new enquiries, so the address is never sentence-final; and one generic social placeholder link.
4. A news block headed Latest, containing a small carousel of three fictional news items. Each item has a placeholder cover panel, a headline in medium type, and a date in small uppercase type. Items crossfade with six hundred millisecond ease-in-out opacity, matching the hero scenes. Progress dots under the list use the same eight-by-six pixel pill geometry, the active dot widening to thirty pixels and filling over five seconds linear. A blinking colon or clock detail beside the heading may pulse with the measured one-second linear blink keyframes; keep it subtle and stop it under reduced motion.
5. A footer row inside the drawer with a Discuss your project button that opens the enquiry panel, styled as an outline pill with white text; on hover its background and text colours invert over two hundred milliseconds on the shared curve.

Opening the drawer also moves the fixed frame: the menu control becomes Close and rides the drawer edge, the page label translates left and loses its button right padding, and the start label shifts with them, all over five hundred milliseconds on the shared curve. These coupled movements are the signature interaction of the page and must stay in sync; implement them from one open-state class on a common ancestor so they can never drift apart.

## §5 Enquiry panel — three-step conversation

A separate panel, opened from the Discuss your project button in the drawer and from a matching button in the hero or statement section, presents a three-step enquiry. It is a dark panel, black or near-black #1a1a1a, white text, full height on the right on wide screens and full screen on narrow screens, sliding on the same five hundred millisecond shared curve. A step indicator reads Step one of three, written with the number as a word or a plain numeral, and a progress rule fills by thirds.

Step one asks for first name, last name, and email address, each a labelled field with a pale stone #f4f4f4 background at low opacity or an underline style, white text, and a Next step button. Step two asks about the project in words: project type as selectable options, location written generically, and a free-text description. Step three asks about timing and how the visitor would like to talk, by telephone, online, or in person, then a Send enquiry button. Introductory copy explains, in original fictional wording, that the studio reviews each enquiry and, if suitable, arranges a consultation and discusses scope, timelines, and next steps. No fees or amounts are mentioned.

Validation is gentle: an empty required field flashes its underline or border with the signal accent using the measured six hundred millisecond form-error flash on the shared curve, and an inline message in small type explains what is missing. Fields never shake. Moving between steps fades the outgoing step out and the incoming step in over three hundred milliseconds on the shared curve, using the measured fade-in and fade-out keyframes. The panel closes with a Close button or Escape and returns focus to the button that opened it. Submitting shows a thank-you state inside the panel; nothing is sent anywhere, and the copy must not promise a real reply.

## §6 Studio statement and project hints below the fold

Below the hero, on pale stone #f4f4f4, a statement section with generous padding of at least the fluid gutter multiplied by four. An opening line in large light type names the fictional studio and what it is, for example Quarryline is an architecture and interiors studio. A second line, slightly smaller, gives the approach in original words, for example Creative construction shaping memorable spaces, with one word set in the serif accent italic. A supporting paragraph of three sentences in eighteen-pixel body text follows, maximum width about sixty characters per line.

Under the statement, a row of three project hint cards links toward the fictional projects index. Each card is a square placeholder panel with a facade-grid line treatment, a fictional project name, and a small label giving the building type in words, for example Private house, Workplace, or Cultural building. On hover, the placeholder scales gently inside its frame over five hundred milliseconds on the shared curve while the caption underline colour fades in over three hundred milliseconds. Cards enter with the measured grid fade keyframes over seven hundred milliseconds on the shared curve when the section first scrolls into view, the two-column and three-column variants using their respective measured keyframe names in spirit: a soft rise and fade, staggered by one hundred milliseconds per card. A final Discuss your project button repeats the enquiry entry point, and a slim footer row carries the fictional studio name, a copyright line with the current year as a plain number, and generic policy links.

## §8A Motion Table

Source labels: CDP means the value was recorded from the rendered page during load, scroll, hover, and click passes, including opening and closing the drawer. CSS means the value was measured in the served stylesheet. JS means a literal measured in the served script bundle. The shared easing curve is cubic-bezier(0.645, 0.045, 0.355, 1); rendered values in the capture match the declared curve wherever the table says so. Durations and delays are in milliseconds. Three interrupted scale transitions with fractional durations under sixty milliseconds were recorded when clicks interrupted each other; they are artefacts of interruption, not design values, and are excluded. No loader, spinner, or skeleton animation is part of the design; a carousel preloader spin exists in the stylesheet library code and is excluded.

| # | Trigger | Element and property | From to | Duration ms | Delay ms | Stagger ms | Easing rendered / declared | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---------|----------------------|---------|-------------|----------|------------|----------------------------|------------------|------------------------------|---------------|--------|
| 1 | Page load | Hero reel section, opacity | 0 to 1 | 500 | 0 | 0 | cubic-bezier(0.645, 0.045, 0.355, 1) rendered and declared | Runs once on load | Plain CSS transition; free alternative: none needed | Instant appearance | CDP |
| 2 | Page load | Hero reel section, background colour | Transparent or pale to scene ground | 800 | 0 | 0 | cubic-bezier(0.645, 0.045, 0.355, 1) rendered and declared | Runs once on load | Plain CSS transition; free alternative: none needed | Instant | CDP |
| 3 | Page load | Page root, background colour and text colour | Light theme values to settled theme values | 600 | 0 | 0 | cubic-bezier(0.645, 0.045, 0.355, 1) rendered and declared | Runs once | Plain CSS transition; free alternative: none needed | Instant | CDP |
| 4 | Timer, every scene | Hero reel scenes and news items, opacity crossfade | Active 1 to 0 while next 0 to 1 | 600 | 0 | 0 | ease-in-out rendered and declared; the recorded exception to the shared curve | Independent of scroll; pauses when drawer open or tab hidden | Small vanilla carousel; free alternative: Swiper, whose code is present in the source bundle | No auto-advance; single still scene | CDP |
| 5 | Timer, every scene | Active progress dot fill, width | 0 percent to 100 percent, dot-progress keyframes | 5000 | 0 | 0 | linear rendered and declared | Independent of scroll | Plain CSS animation with a custom-property duration; free alternative: none needed | Fill static at full width | CDP |
| 6 | Scene change | Progress dot, width | 8px to 30px for the newly active dot, reverse for the previous | 300 | 0 | 0 | cubic-bezier(0.645, 0.045, 0.355, 1) rendered and declared | None | Plain CSS transition; free alternative: none needed | Width changes instantly | CDP |
| 7 | Menu click | Navigation drawer, transform | translateX(100 percent) to translateX(0), and reverse on close | 500 | 0 | 0 | cubic-bezier(0.645, 0.045, 0.355, 1) rendered and declared | Page scroll locked while open | Plain CSS transition from one state class; free alternative: none needed | Drawer appears and disappears instantly | CDP |
| 8 | Menu click | Menu control, transform | Resting position to riding the drawer edge, and reverse | 500 | 0 | 0 | cubic-bezier(0.645, 0.045, 0.355, 1) rendered and declared | None | Plain CSS transition; free alternative: none needed | Instant reposition | CDP |
| 9 | Menu click | Page label, transform | translate(0) to translate(calc(-30vw + 200px)) on wide screens, and reverse | 500 | 0 | 0 | cubic-bezier(0.645, 0.045, 0.355, 1) rendered and declared | None; label is fixed | Plain CSS transition; free alternative: none needed | Instant reposition | CDP |
| 10 | Menu click | Page label button and drawer links, padding-right | Padded value to 0 or settled value | 500 | 0 | 0 | cubic-bezier(0.645, 0.045, 0.355, 1) rendered and declared | None | Plain CSS transition; free alternative: none needed | Instant | CDP |
| 11 | Menu click | Start label block, transform | Resting to shifted with the drawer, and reverse | 500 | 0 | 0 | cubic-bezier(0.645, 0.045, 0.355, 1) rendered and declared | None | Plain CSS transition; free alternative: none needed | Instant | CDP |
| 12 | Hover or focus | Home dot and menu dot, transform scale | scale(1) to scale(0.5) | 300 | 0 | 0 | cubic-bezier(0.645, 0.045, 0.355, 1) declared | None | Plain CSS transition; free alternative: none needed | Colour change only | CSS |
| 13 | Hover or focus | Text links in body and captions, text-decoration colour | Transparent to current colour | 300 | 0 | 0 | cubic-bezier(0.645, 0.045, 0.355, 1) rendered and declared | None | Plain CSS transition; free alternative: none needed | Instant underline | CDP |
| 14 | Hover or focus | Outline buttons, background colour and text colour | Transparent with white text to white with black text, or inverse | 200 | 0 | 0 | cubic-bezier(0.645, 0.045, 0.355, 1) declared | None | Plain CSS transition; free alternative: none needed | Instant inversion | CSS |
| 15 | Hover or focus | Project hint card placeholder, scale | scale(1) to about scale(1.05) inside its frame | 500 | 0 | 0 | cubic-bezier(0.645, 0.045, 0.355, 1) declared | None | Plain CSS transition; free alternative: none needed | No scale; caption underline only | CSS |
| 16 | Scroll into view, once | Project hint cards, opacity and transform, grid fade keyframes | Opacity 0 and slight rise to opacity 1 and rest | 700 | 0 | 100 per card | cubic-bezier(0.645, 0.045, 0.355, 1) declared | IntersectionObserver, fires once | CSS animation toggled by a class; free alternative: GSAP ScrollTrigger | Instant appearance | CSS |
| 17 | Enquiry step change | Form step panels, opacity, fade-in and fade-out keyframes | Outgoing 1 to 0, incoming 0 to 1 | 300 | 0 | 0 | cubic-bezier(0.645, 0.045, 0.355, 1) declared | None; panel is fixed | Plain CSS animation; free alternative: none needed | Instant step swap | CSS |
| 18 | Invalid field on submit or next | Field underline or border, form-error flash keyframes | Resting colour to signal accent #fd4a2a and back | 600 | 0 | 0 | cubic-bezier(0.645, 0.045, 0.355, 1) declared | None | Plain CSS animation; free alternative: none needed | Static accent underline plus message | CSS |
| 19 | Always, beside news heading | Clock colon detail, opacity, news-clock blink keyframes | 1 to 0 to 1 | 1000 | 0 | 0 | linear declared | Independent of scroll | Plain CSS animation; free alternative: none needed | Steady, no blink | CSS |
| 20 | Script-driven micro-interactions | Small elements animated from script, transform and opacity | Varies by control | 80 to 500, with two hundred the most common literal | 0 | 0 | power2.out and power2.in recorded in script; map to cubic-bezier(0.645, 0.045, 0.355, 1) for visual consistency | None | GSAP is present in the source bundle; free alternative: the Web Animations API | Instant | JS |

Notes on the table. The drawer system in rows seven to eleven is one coupled movement: five elements, one duration, one curve, one state class. The crossfade exception in row four is real and measured; do not correct it to the shared curve. The five-second dot fill in row five is the visible timer for both carousels and must stay in step with the scene timer, restarting on manual dot selection. Script literals in row twenty come from a bundled animation library and cover small control feedback; they never override the CSS system values.

## Responsive

The measured stylesheet has one dominant breakpoint at seven hundred and twenty pixels, with minor steps at seven hundred and sixty-eight and one thousand pixels. Implement these tiers.

- Above seven hundred and twenty pixels: drawer thirty viewport-width units wide, page label pushed aside by the drawer using the measured translate, logotype at full fluid size, statement and cards in three columns, enquiry panel as a right-hand panel.
- At seven hundred and twenty pixels and below: drawer full viewport width, page label fixed at the left gutter and not translated, menu control still riding the drawer edge, logotype lines reduced by the clamp floor, project hint cards in one column, enquiry panel full screen, news carousel still inside the drawer with the same dot geometry.
- At three hundred and ninety pixels wide: no horizontal scrollbar, logotype wraps only at its designed line breaks, drawer links remain at least forty-four pixels tall as touch targets, and form fields stack with sixteen-pixel text to prevent focus zoom.

The hero remains one hundred dynamic viewport-height units at every size. Fixed controls use the fluid gutter at every size. Nothing essential is hidden on small screens; the news block and contact block remain reachable inside the drawer by scrolling the drawer itself.

## What does not exist

- No top navigation bar with inline menu items; navigation lives entirely in the drawer.
- No hero headline paragraph, call-to-action button pair, or marketing subheading over the reel; the logotype and descriptor are the hero text.
- No client logos, awards strip, statistics band, testimonial slider, or pricing information.
- No blog index, search, filter bar, or map on the homepage.
- No real photography, real video, real project names, real news, real people, real address, or real phone number.
- No dark-mode toggle; light and dark surfaces are fixed by section.
- No loader, preloader, skeleton screen, or page-transition curtain.
- No bouncing, elastic, or playful easing anywhere; the single shared curve and the recorded crossfade exception are the whole motion language.

## Build

Build a single static page with semantic landmarks: header for the fixed frame, main containing the hero reel and statement sections, an aside or dialog element for the drawer, a dialog for the enquiry panel, and a footer row. Use CSS custom properties for the palette, the fluid gutter, the shared easing curve, and the core durations so the system values live in one place.

JavaScript has four jobs: toggling the single open-state class for the drawer and enquiry panel with focus trapping and Escape handling; running the two carousels with a shared five-second timer that pauses when hidden, when the drawer covers the hero, or under reduced motion; stepping the enquiry form with gentle validation; and an IntersectionObserver for the card entrances. With JavaScript disabled, the hero shows its first scene, the drawer links are reachable through a plain navigation list fallback, and the enquiry becomes a single stacked form.

Placeholders are CSS gradients with line-work overlays and captions, each with a role of img and an aria-label, or aria-hidden where purely decorative. Carousel scenes use aria-roledescription and labelled groups; the active scene is announced politely only on manual change, never on every auto-advance. Focus outlines are two pixels in signal accent #fd4a2a on dark surfaces and black on light surfaces, offset by three pixels.

Performance budget: no webfont blocks first paint, use font-display swap; the page without fonts stays well under two hundred kilobytes because every visual is CSS. The reel timer uses one interval for both carousels to avoid drift.

## Verify

- Load the page at one thousand nine hundred and twenty pixels wide and confirm a full-viewport reel, large stacked logotype, menu control, and page label, with the reel fading in over about five hundred milliseconds.
- Wait through two scene changes and confirm six hundred millisecond ease-in-out crossfades, progress dots widening from eight to thirty pixels, and the active dot filling over five seconds linear in step with the scene timer.
- Open the drawer and confirm the panel, menu control, page label, label padding, and start label all move together over five hundred milliseconds on cubic-bezier(0.645, 0.045, 0.355, 1); close it and confirm the exact reverse.
- Tab into the open drawer, confirm focus stays inside, press Escape, and confirm focus returns to the menu control.
- Open the enquiry panel, move through all three steps, submit with an empty required field, and confirm the six hundred millisecond accent flash plus an inline message, with no shaking.
- Hover links, dots, buttons, and cards and confirm the three hundred, two hundred, and five hundred millisecond behaviours from the motion table.
- Resize to seven hundred and twenty pixels and to three hundred and ninety pixels and confirm the full-width drawer, left-fixed page label, one-column cards, and no horizontal scrollbar.
- Enable reduced motion and confirm no auto-advance, no sliding drawer, no blinking detail, and a fully readable static page.
- Disable JavaScript and confirm the first reel scene, navigation fallback, statement, cards, and stacked enquiry form are all present.
- Search the built files for any real studio name, real person, real place, real address, currency symbol, and price; the count must be zero. Confirm the only email address is the fictional example address and that it is never sentence-final, and confirm exactly the labelled video placeholders exist with no real video loaded.
