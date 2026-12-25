---
title: Orbitforge — A Digital Studio With a Space Programme
sourceUrl: https://www.maya.lk/
siteType: Agency & Studio
author: agot
tags: agency homepage, space theme, orange accent, project showcase, custom cursor
---

# Orbitforge — A Digital Studio With a Space Programme

## Role

You are a senior front-end engineer and motion designer rebuilding a single marketing homepage for Orbitforge, a fictional digital studio that presents itself with a playful space-programme metaphor: the client is the hero of the mission, the studio is the sidekick crew, services are mission departments, and selected work is presented as completed flights. You work from measured values only. Every duration, easing, distance, and colour in this specification was captured from rendered animation events, stylesheet declarations, or script literals, and each motion row in section 8A is labelled with its source in that trust order: rendered capture first, then stylesheet measurement, then script literal. Where a state could not be triggered during capture, the row says so plainly instead of presenting it as observed behaviour. You do not invent extra sections, extra animation, stock photography, or decorative effects that are not specified here.

## Goal

Build one self-contained, responsive homepage that reads top to bottom as: a top navigation bar with a floating mascot mark and a full-screen menu, a hero with an oversized two-line headline, a rotating circular text badge, and a vertical social rail; an introduction block with two opposing horizontal text sliders and a trust statement; a client-logo carousel; a services section with four dark cards; a selected-work list of five large project rows with full-bleed media; an expansion announcement panel; a single featured testimonial; a contact form section; and a dark footer. The visual character is bold and poster-like: near-black ink on white, one saturated orange accent, very heavy display type with outlined ghost words, generous vertical spacing, and small playful orbiting and rotating details. All copy is fictional and written for Orbitforge. All imagery and video are labelled placeholder media; never reproduce, hot-link, or imitate real artwork, logos, portraits, or project screenshots.

## Rules

- One page only. No routing, no real authentication, no server form submission, no analytics, no consent banner, no chat widget, and no third-party embeds.
- Fictional brand throughout: the studio is Orbitforge, the contact address is hello@orbitforge.example for general questions, and every client name, project name, person name, place name, and metric in this specification is invented for the build.
- No prices, no currency symbols, and no currency codes anywhere. If a commercial term must be mentioned, describe it in words such as fixed-scope engagement or annual retainer.
- Media is placeholder only: labelled blocks with a flat neutral or orange-tinted fill, a thin border, and a centred caption such as "Placeholder: project film still, 1600 by 900". Video areas are labelled placeholder panels with a play glyph drawn in CSS; do not load real video files. Never use photographs of people.
- Motion must match the table in section 8A exactly: trigger, element and property, from and to values, duration, delay, stagger, easing, scroll behaviour, library, free alternative, and reduced-motion fallback.
- The custom cursor is decorative only. It must never hide the native pointer for keyboard users, must disappear on touch devices, and must not block clicks; keep pointer-events none on the cursor layer at all times.
- Respect prefers-reduced-motion: reduce globally as described in the motion table. Content must never depend on animation to become visible, and infinite rotations must stop rather than merely slow down.
- Keyboard access is mandatory: the menu opens and closes from a real button, menu links are reachable in DOM order, carousel controls are real buttons, form fields have visible labels, and every interactive element shows a visible two-pixel orange focus outline offset by two pixels.
- Text must remain readable at 390px width with no horizontal page overflow. Marquees and text sliders may clip inside their own overflow-hidden tracks only.
- Keep the orange accent scarce: headline emphasis words, overlines, hover states, the rotating badge, small orbiting dots, and primary buttons. Large surfaces stay white, near-black, or dark charcoal.

# Replica Specification

## §1 Palette and type

Measured theme colours, written as hex for direct use:

- Primary accent orange: #ff9000
- On-primary text: #ffffff
- Secondary near-black: #0a0a0a
- On-secondary text: #ffffff
- Body copy grey: #838383
- Page canvas: #ffffff
- Dark card surface: #161616
- Footer surface: #0d0d0d
- Form divider grey: #5d5d5d
- Outline headline stroke: #000000
- Loading glow tint, used only behind the loader mark: rgba(255, 166, 0, 0.4)

Type system:

- Display and headline face: Montserrat, weights 700, 800, and 900. Headlines are weight 900, tight leading, and often mixed with outlined ghost words: transparent fill, one-pixel black text stroke, with the emphasis word filled solid orange and the stroke removed.
- Body and interface face: Ubuntu, weights 300, 400, 500, and 700, with italics available for emphasis inside paragraphs. Body copy is grey #838383 on white; on dark surfaces it becomes white at reduced emphasis through opacity rather than a different grey.
- Hero headline: 84px at desktop, with the final emphasis word at 150 percent of the line size. It steps down through 62px, 56px, 50px, and 48px at the smaller breakpoints listed in the Responsive section. The rendered mobile capture measured a 48px first-level heading at 390px width with no horizontal overflow.
- Section headline: 72px, weight 900, line-height 70px, margin-bottom 12px at desktop; 68px, 62px with 75px line-height, and 54px with 65px line-height at smaller widths.
- Hero overline: 24px, weight 800, near-black. Hero subtitle: 24px, weight 700.
- Section overline: 16px, weight 700, margin-bottom 5px, first letter capitalised, orange.
- Subtitle: 28px, weight 700 at desktop; 21px and 19px at smaller widths. Emphasis inside a subtitle is orange and never italic.
- Navigation links: 18px, weight 700. Full-screen menu links: 32px at desktop, 24px with 25px left padding on small screens.
- Service card headline: 32px, uppercase, centred, margin-top 20px. Card subtitle: 17px, weight 700. Card body display numeral: 72px with 64px line-height. Card body supporting line: 20px, weight 500, max-width 200px.
- Expansion panel headline: 72px with 72px line-height, weight 800 or heavier, margin-top 10px; 54px on small screens. Its supporting lines are 24px with 38px line-height.
- Form labels: 15px, weight 500, line-height 35px, capitalised field rows with 20px vertical padding and a one-pixel #5d5d5d bottom border.
- Circular rotating badge text: 32px, weight 700, uppercase, set on an SVG text path.
- Custom cursor label: 15px, weight 600, centred inside the cursor disc.
- Section vertical rhythm: 75px top and bottom padding at desktop, 40px at tablet widths, 35px on phones. Half-rhythm variants use 75px on one side only, dropping to 25px on phones.

Layout grid: a centred container with twelve-column rows. Service cards sit four across on extra-large screens, two across on medium, and stacked on phones. Project rows are full container width. The contact form and contact details split roughly seven-to-five on large screens and stack below that.

## §2 Navigation, floating mascot, and full-screen menu

The header is a simple top bar, not a sticky glass bar. Inside the container, a flex row 100px tall with 20px vertical margin aligns the logo placeholder at the left, a horizontal link list in the middle, and a round call-to-action button at the right. The link list is 60 percent of the bar width, items spread with space-around, vertically centred, 18px weight 700, with a 1rem top margin. Links are near-black and turn orange #ff9000 on hover over 400ms ease, a transition confirmed in rendered capture. The link list fades in on load through a five-second visibility keyframe animation; implement it as opacity from 0 to 1 across 5000ms linear so the end state is identical, and label that substitution in code comments. On narrower screens the inline list is hidden and the burger control takes over.

A small mascot placeholder, between 100px and 185px wide, floats as a fixed element around the vertical middle of the viewport at a very high stacking level. It drifts continuously on a six-second ease-in-out infinite float: translate 0 and rotate 0deg at the start, translate 8px by 15px and rotate 5deg at the quarter point, then back through the remaining keyframes to the start. Its position changes transition over 2000ms ease when the page state moves it, and the inner image transitions over 250ms ease-out. On hover, a small speech-bubble placeholder scales from zero width and height at 80 percent left offset to 50 percent width and height at full opacity, rotated 4deg; on active press it fades back to opacity 0. Keep the mascot pointer-events none except for that hover target, and hide it entirely below the small breakpoint if it would cover body copy.

The burger control contains two stacked glyphs: a menu glyph offset 11px left and 19px top, 40 percent wide, and an exit glyph offset 9px left and 18.5px top, initially translated up 45px at opacity 0. Opening the menu cross-fades and slides both glyphs over 600ms ease for opacity and transform together; closing reverses the same values. The full-screen menu itself is a fixed near-black #0a0a0a backdrop that starts parked above the viewport at height 0 and sweeps down to cover the screen, with the link list starting at opacity 0 and rising into place. Menu links are white, 32px, in a plain list with no bullets; social buttons inside the menu are 65px circles with a two-pixel white border and 22px glyphs, stepping down to 60px, 50px, and 50px at smaller widths. The menu open and close choreography is script-driven; use the script-measured values in section 8A and keep focus trapped inside the open menu until it closes.

Buttons come in two families. The rectangular primary button has an orange fill layer that sweeps in from above: a pseudo-element translated up by its full height transitions transform over 400ms with cubic-bezier(0.1, 0, 0.3, 1), a second layer follows with a 50ms linear transition delayed 400ms, and the label performs a two-step roll: it exits upward to translateY negative 105 percent with scaleY 2 and opacity 0 over 300ms, then re-enters from translateY 100 percent with scaleY 2 and opacity 0 to rest over a further 300ms after a 300ms delay. The round button uses the same idea at a smaller scale: label exits to translateY negative 125 percent over 200ms, re-enters from 100 percent over 200ms after a 200ms delay, while a circular fill pseudo-element with 100 percent bottom padding and 50 percent border radius scales over 300ms with cubic-bezier(0.7, 0, 0.2, 1). Both rolls were confirmed in rendered capture for the rectangular button; the round button values are stylesheet-measured.

The custom cursor is a 12px disc that follows the pointer, transitioning width and height over 200ms ease-in-out. Over interactive targets it grows into a labelled orange disc with a 15px weight-600 caption centred inside. Rendered capture confirmed the 200ms ease-in-out width and height transitions on both the resting and active states. The native cursor is hidden only on fine-pointer devices and only while the custom cursor is active.

## §3 Hero

The hero section has 75px vertical padding at desktop and clips horizontal overflow. Inside, a minimum height of 400px holds a two-column arrangement: copy on the left, a tall media placeholder on the right whose wrapper keeps a 120 percent top padding aspect ratio. The copy column is a full-height flex column, vertically centred. It opens with a 24px weight-800 overline in near-black, then the headline at 84px with the final word enlarged to 150 percent and filled orange, then a 24px weight-700 subtitle, then a primary rectangular button. Write fictional copy in the same spirit: an overline naming the studio crew, a two-line headline that casts the visitor as the hero, and a subtitle offering the studio as sidekick. Do not reuse any real slogan.

Below the copy, a bottom row with 60px top margin holds the rotating circular badge on one side and the social rail on the other. The badge is an SVG circular text ring, 32px uppercase weight-700 letters on a path, rotating a full turn counter-clockwise over 7000ms linear infinite around its centre. Behind the ring, an orange disc pseudo-element starts at zero width and height, centred, with a 200ms ease-out transition, and expands on hover. Two badge instances exist on the page, one in the hero and one near the work list; both rotate at the same 7000ms linear rate, confirmed in rendered capture. The social rail is a right-aligned horizontal list, weight 700, items separated by 20px margins and a vertical bar divider offset 10px left, coloured near-black, turning orange on hover through the shared 400ms ease link transition. On phones the copy centres, the bottom row margin collapses, and the social list centres.

A small orbiting detail appears near section headings: a 16px orange electron dot that circles its anchor over 2500ms linear infinite, rotating from 0deg to one full turn while held at a 23px horizontal offset and 9px top position. Rendered capture confirmed the 2500ms linear infinite rotation. Use it sparingly, once or twice per page.

Scroll behaviour in the hero is script-driven: headline lines and the media placeholder reveal with the shared reveal system described in section 8A, using 500ms to 1200ms durations and 100ms to 200ms staggers. Nothing in the hero is pinned.

## §4 Introduction, text sliders, and trust carousel

The introduction opens with two opposing horizontal text sliders: oversized outlined words that translate left and right as the visitor scrolls, each row transitioning its left offset over 700ms ease-out. Rendered capture recorded this transition repeatedly during scrolling, eighty-nine events across the two rows, always 700ms ease-out, which is the signature motion of the section. Implement the rows as overflow-hidden tracks whose inner strips move in opposite directions proportional to scroll progress, easing each step with the same 700ms ease-out transition so the movement feels viscous rather than locked to the scrollbar. The words themselves are fictional values language, set in the outlined ghost style with one word filled orange.

Under the sliders, a trust statement pairs a large headline with two paragraphs of grey body copy in a split column. Emphasis phrases inside the paragraphs are orange. The headline mixes solid and outlined words at the 72px section size. A short orange overline sits above it. Copy is fictional: a claim about long-standing client trust, a paragraph about design quality, and a paragraph contrasting a forgettable launch with a properly crewed mission.

The client-logo carousel follows: a slick-style infinite slider of logo placeholders, seven visible at desktop stepping down through five, four, and two at smaller widths, with slide width and colour transitioning over 300ms ease-out as slides enter and leave the active set. Rendered capture confirmed the 300ms ease-out width and colour transitions on active slides. The script configuration uses a 500ms slide speed and infinite looping; autoplay, where enabled, advances on a three-second interval. Logo placeholders are flat labelled boxes with fictional client names in neutral grey, never real marks. Arrows and dots, if shown, are real buttons with orange focus outlines.

## §5 Services

The services section opens with an overline, a two-line headline mixing solid and outlined words, and a subtitle that extends the space metaphor. Below, four dark cards sit in a row. Each card is full height, #161616 background, two-pixel border radius, overflow hidden, flex column, with a background image placeholder behind the content. Card structure from top: an icon placeholder, a 32px uppercase centred headline with 20px top margin, a 17px weight-700 subtitle that grows to fill available space, a body area that either shows a 72px display numeral with 64px line-height or a 20px weight-500 supporting line capped at 200px width, a dotted service list, and a get-started text button. The four fictional departments mirror the measured structure: a digital-presence department with a large numeral, a build department, an apps-and-games department, and a marketing department. Each list has three items separated by bullet glyphs. Emphasis words in subtitles are orange.

Cards reveal on scroll with the shared script reveal: fade and rise over 500ms to 800ms with a 200ms stagger between cards, labelled script-measured in section 8A. Hover states are restrained: the get-started button uses the rectangular button roll from section 2, and card links share the 400ms ease colour transition to orange. No card tilt, no parallax inside cards, and no image zoom beyond the placeholder staying static.

## §6 Selected work

The work section opens with an overline, a headline, a short paragraph, and a show-everything link, followed by five project rows. Each row is a large media panel with content overlaid at the bottom: a category overline, a project title, a view-project link, and an arrow glyph. The media wrapper is absolutely positioned to fill the row, pointer-events none, with the flexible media layer behind the content at a negative stacking level and visible overflow, so the placeholder film still can bleed slightly beyond the row bounds during scroll. Row top padding is generous and breakpoint-dependent: 340px, 360px, 400px, and up to 650px at the widest setting, which is what gives each project its tall cinematic proportion. Titles use the heavy display face; the category is small, uppercase, and orange. Project names, categories, and outcomes are fictional: for example a hospitality platform, an energy dashboard, an ergonomics storefront, a fashion storefront, and a waterfront venue site, each labelled with a fictional category such as full-service digital, commerce, or website.

Rows reveal as they enter the viewport with the script reveal system, and the media layer parallaxes gently under a scrubbed scroll trigger whose script literals are recorded in section 8A: scrub enabled, start at top plus 300px on desktop, end after a further 1100px of scroll, with a mobile variant starting at plus 500px and ending at plus 800px. The view-project link and arrow share the 400ms ease colour transition to orange on hover, confirmed in rendered capture on the project links. A second rotating badge, identical to the hero badge at 7000ms linear infinite, sits at the end of the list beside a view-projects link.

## §7 Expansion panel, testimonial, contact, and footer

The expansion panel is a dark full-width band. Its content column is a full-height flex column, vertically centred, white text, 50px top padding. A small overline pair sets up the announcement, then a 72px weight-800 headline with 72px line-height names the fictional second studio city, with supporting lines at 24px and 38px line-height. The panel background participates in the page-wide background transition system: as sections change, a fixed background layer cross-fades its colour over 1000ms ease and the foreground colour follows over 1000ms ease, both confirmed in rendered capture. The stylesheet also declares a 2000ms ease background transition on the wrapper; the rendered value of 1000ms wins where they differ, and both are recorded in section 8A.

The testimonial section presents one featured quote with an overline, a large quote in the display face with orange emphasis, and an attribution line with a fictional name and role. Decorative glitch and spin keyframes exist in the stylesheet for this component; because they were not triggered during capture, implement them conservatively as a slow 8000ms ease fade-in of the quote block and a static offset outline behind the headline, and label the row stylesheet-measured rather than observed. Do not add chromatic aberration animation that was not measured.

The contact section pairs the form with contact details on a dark surface. The form has right padding of 70px on desktop, collapsing to 50px bottom padding when stacked. Four field groups, each a flex row with a one-pixel #5d5d5d bottom border, 20px vertical padding, and capitalised labels at 15px weight 500 with 35px line-height: name, email, phone, and a message field with a playful fictional prompt. Inputs are transparent with white text and no visible box border; focus moves the label colour to orange through the shared 400ms ease transition. The submit control is the rectangular primary button with its roll animation. The form must not submit anywhere; on submit, show an inline fictional confirmation message. Contact details beside the form list fictional phone numbers in words-safe placeholder format, the hello@orbitforge.example address, and a fictional studio address. Never print a real phone number, real email domain, or real street address.

The footer is #0d0d0d, overflow hidden, high stacking level, with a horizontal rule at 35px top and 20px bottom margin in #838383. Columns hold a contact summary, a links list mirroring the main navigation plus privacy and learning links, and a closing line with fictional copyright text and a self-referential credit line. Footer links share the 400ms ease colour transition to orange. Social buttons reuse the round button family.

A loading state exists in the stylesheet: a 50px white circular mark with an orange glow shadow, scaling from three times size while fading in over 1000ms ease-out, with two expanding wave rings at 4000ms ease-out infinite, the second delayed 1500ms. Because loader artefacts are excluded from the genuine motion count, implement the loader only as a brief first-paint state that never blocks content for more than the fade, and remove it entirely under reduced motion.

## §8A Motion Table

Source labels: CDP means confirmed in rendered capture, CSS means stylesheet-measured, JS means script-literal-measured. Rendered easing wins over declared easing where they differ. The capture pass recorded 189 animation events; excluding two zero-duration marquee artefacts, 187 genuine events remain, dominated by the introduction text sliders.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Navigation link list, opacity and visibility | opacity 0 to 1, hidden to visible | 5000ms, delay 0 | linear rendered | None | CSS keyframes; free alternative is the same native CSS | Show immediately at opacity 1 | CDP |
| 2 | Continuous | Floating mascot, transform | translate 0 rotate 0deg to translate 8px 15px rotate 5deg and back | 6000ms infinite | ease-in-out | Fixed position, ignores scroll | CSS keyframes; native CSS is the free option | Stop the float, rest at start position | CDP |
| 3 | State change | Floating mascot wrapper, position properties | Previous offset to next offset | 2000ms, delay 0 | ease | Follows page state | CSS transition; native CSS | Jump instantly | CSS |
| 4 | Hover | Mascot speech bubble, width, height, opacity | 0 by 0 opacity 0 to 50 percent by 50 percent opacity 1, rotate 4deg | 250ms inner image transition | ease-out | None | CSS transition; native CSS | Show bubble without scaling | CSS |
| 5 | Continuous | Circular text badge ring, transform rotate | 0deg to negative 360deg | 7000ms infinite, two instances | linear | None | CSS keyframes on SVG text path; native CSS | Stop rotation, keep text readable | CDP |
| 6 | Hover | Badge centre disc, width and height | 0 by 0 to full disc | 200ms, delay 0 | ease-out | None | CSS transition; native CSS | Disc appears instantly | CSS |
| 7 | Continuous | Orbit electron dot, transform rotate with 23px offset | 0deg to 360deg at top 9px | 2500ms infinite | linear | None | CSS keyframes; native CSS | Stop, park dot at start | CDP |
| 8 | Scroll | Introduction text slider rows, left offset | Opposite directions proportional to scroll | 700ms per step, no delay | ease-out | Scroll-linked, viscous easing | Script scroll listener plus CSS transition; free alternative is native scroll-driven animation with a script fallback | Rows static at rest offset | CDP |
| 9 | Hover and focus | Navigation, footer, social, and project links, colour | Near-black or white to #ff9000 | 400ms, delay 0 | ease | None | CSS transition; native CSS | Colour change instant | CDP |
| 10 | Section change | Fixed background layer, background-color | Previous section colour to next | 1000ms rendered, 2000ms declared on wrapper | ease | Triggered by section entering viewport | Script intersection observer plus CSS transition; free alternative is the same observer pattern hand-written | Instant colour swap | CDP |
| 11 | Section change | Page foreground, colour | Previous ink to next ink | 1000ms, delay 0 | ease | With row 10 | CSS transition; native CSS | Instant | CDP |
| 12 | Hover | Rectangular button fill layers, transform | translateY negative 100 percent to 0, second layer follows | 400ms, second layer 50ms after 400ms delay | cubic-bezier(0.1, 0, 0.3, 1), then linear | None | CSS pseudo-elements; native CSS | Fill appears instantly | CDP |
| 13 | Hover | Rectangular button label, transform and opacity | Exit to translateY negative 105 percent scaleY 2 opacity 0, re-enter from 100 percent scaleY 2 opacity 0 to rest | 300ms exit, 300ms enter after 300ms delay | linear rendered | None | CSS keyframes; native CSS | Label static | CDP |
| 14 | Hover | Round button label, transform | Exit to translateY negative 125 percent, re-enter from 100 percent to rest | 200ms exit, 200ms enter after 200ms delay | ease declared | None | CSS keyframes; native CSS | Label static | CSS |
| 15 | Hover | Round button circular fill, transform scale | Rest to filled circle | 300ms, delay 0 | cubic-bezier(0.7, 0, 0.2, 1) | None | CSS pseudo-element; native CSS | Fill instant | CSS |
| 16 | Pointer move and hover target | Custom cursor disc, width and height | 12px disc to labelled orange disc and back | 200ms, delay 0 | ease-in-out | Follows pointer, fixed layer | Script pointer tracking plus CSS transition; free alternative is the same hand-written tracker | Cursor hidden, native pointer restored | CDP |
| 17 | Menu toggle | Burger and exit glyphs, opacity and transform | Menu glyph visible at rest, exit glyph up 45px opacity 0; swapped when open | 600ms both properties | ease | None | CSS transition; native CSS | Instant glyph swap | CSS |
| 18 | Menu open and close | Full-screen menu backdrop and link list, transform and opacity | Backdrop parked above viewport height 0 to full cover; list opacity 0 rising to 1 | 500ms to 1000ms, stagger 200ms on links | Script ease, power curves in bundle | Locks body scroll while open | GSAP; free alternative is the Web Animations API with the same timings | Menu appears instantly, links visible | JS |
| 19 | Carousel advance | Logo carousel slides, width and colour | Leaving slide to entering slide active state | 300ms transitions, 500ms slide speed, 3000ms autoplay interval where enabled | ease-out transitions, ease slide | Infinite loop, seven to two visible by width | Slick-style slider; free alternative is a hand-written transform track with the same timings | No autoplay, manual buttons only | CDP and JS |
| 20 | Scroll into view | Headlines, cards, project rows, form groups, opacity and transform | Opacity 0 rise 24px to opacity 1 at rest | 500ms, 800ms, and 1200ms variants, stagger 100ms to 200ms | Script ease curves | Once per element on entry | GSAP with ScrollTrigger; free alternative is IntersectionObserver plus CSS transitions at the same durations | Elements visible at rest immediately | JS |
| 21 | Scroll scrub | Project media layer, transform | Slight vertical drift across the row | Scrubbed, start top plus 300px, end plus 1100px; mobile start plus 500px, end plus 800px | linear scrub | Directly tied to scroll position | GSAP ScrollTrigger; free alternative is native scroll-driven animation | Media static | JS |
| 22 | Page load | Loader mark and wave rings, transform and opacity | Mark scale 3 fade in; rings expand and fade | Mark 1000ms; rings 4000ms infinite, second delayed 1500ms | ease-out | Blocks nothing after first paint | CSS keyframes; native CSS | Loader removed | CSS |
| 23 | Scroll into view | Testimonial quote block, opacity | Opacity 0 to 1 | 8000ms declared fade, implement capped at 1200ms for usability and note the cap | ease | Once on entry | CSS animation; native CSS | Quote visible immediately | CSS |
| 24 | Hover | Service card get-started link, colour | White to #ff9000 | 400ms, delay 0 | ease | None | CSS transition; native CSS | Instant | CDP |

Notes on honesty: the standard load capture timed out, so the successful pass used domcontentloaded plus scripted scrolling, mouse movement, and hover, followed by a mobile pass. Menu choreography, reveal timings, and scrub values are script-literal measurements, not rendered events, because the script engine drives transforms through requestAnimationFrame. Testimonial glitch keyframes and loader rings are stylesheet measurements only. Two zero-duration marquee events are artefacts, excluded from the genuine count.

## Responsive

Breakpoints follow the measured grid: 1400px, 1200px, 992px, 768px, 576px, and a small 400px tier. Section padding is 75px vertical at desktop, 40px in the tablet band, and 35px on phones; half-rhythm spacing drops from 75px to 25px. The hero headline steps 84px, 62px, 56px, 50px, then 48px, and the rendered mobile pass at 390 by 844 measured a 48px heading with no horizontal overflow. Section headlines step 72px, 68px, 62px, then 54px. Subtitles step 28px, 21px, then 19px. The inline navigation list hides below the large breakpoint and the burger plus full-screen menu take over; menu links drop from 32px to 24px with 25px left padding, and menu social buttons step 65px, 60px, 50px, then 50px. Service cards go four across, then two, then stacked, keeping full height within each row. The logo carousel shows seven, five, four, then two logos. Project row top padding steps through 340px, 360px, 400px, and 650px at the widest tier, so rows stay cinematic without crushing the overlaid title on phones. The contact form loses its 70px right padding when stacked and gains 50px bottom padding; form field groups switch from row to column. The expansion headline drops from 72px to 54px. The floating mascot shrinks toward its 100px minimum and must not cover copy; the custom cursor is disabled on touch. Text sliders keep their 700ms ease-out step at every width but travel a shorter distance on phones.

## What does not exist

- No pricing table, no plan comparison, and no checkout.
- No blog index, article pages, or news feed on this homepage.
- No team grid with real portraits; people appear only as fictional names in text.
- No client logo artwork; logos are labelled placeholder boxes with fictional names.
- No real video playback; every film area is a labelled placeholder panel.
- No map embed, no chat widget, no consent banner, and no newsletter popup.
- No dark-mode toggle; dark sections are fixed bands in the layout.
- No search field and no language switcher.
- No sticky shrinking header; the top bar scrolls away and the mascot float is the only persistent element besides the menu.
- No cursor trail, magnetic buttons, or page-transition curtain beyond the menu sweep and background cross-fade specified here.

## Build

Build as a single page with semantic landmarks: header, nav, main with one section per numbered block, and footer. Use CSS custom properties for the palette in section 1 so the background system can swap section colours by toggling a data attribute on the body and letting the 1000ms ease transitions run. Implement reveals with an IntersectionObserver adding a visible class at the durations and staggers in rows 20 and 23, or GSAP with ScrollTrigger if already included; end states must match either way. Implement the introduction sliders with a passive scroll listener computing progress per row, keeping the 700ms ease-out transition on the strips. Implement the logo carousel as a transform track with cloned end slides, 500ms slide speed, and manual buttons. The menu is a fixed overlay with focus trap, escape to close, and body scroll lock. The custom cursor uses throttled pointermove, grows over marked targets, and is removed for coarse pointers and reduced motion. Placeholder media are divs with role img and an aria-label. Fonts load with display swap and a heavy system sans fallback. No framework is required.

## Verify

- Header check: title is the fictional studio name, sourceUrl matches the queue entry exactly, siteType is Agency and Studio, author is agot, and tags are five comma-separated values on one line.
- Copy sweep: no real brand, person, client, project, city, or country names anywhere outside the sourceUrl; no currency symbols or codes; no real phone numbers or email domains; the only email domain is the example domain and it never ends a sentence.
- Motion check: badge rotation 7000ms linear, orbit dot 2500ms linear, mascot float 6000ms ease-in-out, text sliders 700ms ease-out, link colour 400ms ease, background cross-fade 1000ms ease, button label roll 300ms plus 300ms after a 300ms delay, cursor resize 200ms ease-in-out, carousel slide transitions 300ms ease-out with 500ms slide speed.
- Layout check at 1920px, 1280px, 768px, and 390px: no horizontal overflow, hero heading 48px at 390px, service cards four, two, then one across, carousel seven, five, four, then two visible.
- Interaction check: menu opens and closes by button and escape key with focus trapped, form validates inline and shows the fictional confirmation without network traffic, carousel buttons advance and retreat, cursor grows only over marked targets and never blocks a click.
- Reduced-motion check: with prefers-reduced-motion reduce, rotations stop, sliders rest, reveals show final state immediately, background swaps instantly, and the loader never appears.
- Accessibility check: every interactive element is reachable by keyboard with a visible two-pixel orange outline, placeholder media have text alternatives, and colour contrast for body grey on white and white on near-black passes for large text and interface labels.
