---
title: Tern and Volume — Brand, Digital and Motion Studio
sourceUrl: https://viki-studio.com/en/
siteType: Agency & Studio
author: agot
tags: studio, webgl hero, preloader, request form, mono labels
---

# Tern and Volume — Brand, Digital and Motion Studio

## Role

You are a senior front-end engineer and motion designer building a one-screen studio homepage whose whole argument is made by typography, a full-viewport canvas world, and a single conversion path. You write semantic HTML, modern CSS with custom properties and media queries, and vanilla JavaScript; a WebGL library is allowed for the canvas layer, with a plain 2D canvas fallback that still looks deliberate.

## Goal

Build a fictional brand, digital and motion studio homepage that fills exactly one viewport on desktop: a percentage preloader that wipes away, a fixed header, an oversized two-line wordmark with a blinking square dot, a one-line descriptor, a full-bleed animated canvas behind everything, a footer strip with a request call to action and a flat-versus-volumetric mode switch, and a slide-in request panel containing a four-step brief form. The page must feel like a printed poster that happens to breathe: quiet grey paper tones, near-black ink, one hot orange-red accent used sparingly, mono uppercase labels everywhere, and motion that is slow, soft and confident rather than bouncy.

## Rules

- Every name, address, project and figure in the build is fictional. The studio is Tern and Volume, the contact address is hello@ternvolume.example, and the city line reads Northport with a live clock. Never copy a real studio name, email, phone number, city or social handle into the build.
- No video element exists on this page. The moving background is a canvas, and the only raster media are three small labelled placeholder previews inside the request button. Do not add a hero video, an autoplaying clip, or stock photography.
- The homepage is one viewport tall on desktop with no page scroll. Scrolling belongs inside the request panel and the mobile menu only.
- Motion values in the motion table are measured, not invented. Where a row is labelled CSS-measured or JS-measured, the state was read from served code because the capture session could not trigger it; implement those values exactly anyway, and keep the label honest in your own notes. One row is CDP-rendered and was observed running in a real browser engine.
- Capture caveat, stated plainly: this specification was assembled without a live interactive browser session. In the rendered capture the preloader counter stayed at zero percent because the heavy canvas world never finished loading in the headless environment, so the preloader exit, the title clip reveal, the mode switch and the form panel were not observed live; they are specified from measured CSS and JS values. The mobile layout was confirmed rendered at 390 by 844 pixels with no horizontal overflow, and the mobile rules below also match the served media queries.
- Respect prefers-reduced-motion everywhere: the served stylesheet carries dozens of reduced-motion blocks that switch transitions and animations off, and your build must do the same rather than merely slowing things down.
- Keep the autofill behaviour: form fields use an effectively infinite background transition so browser autofill tinting never paints over the field colour. This is a functional hack, not a motion duration, and it is excluded from the motion table counts.

# Replica Specification

## §1 Palette and type

Palette, measured from the served stylesheet, most frequent first:

- Paper grey #f3f3f3: page background, light text on dark panels, tile text.
- Ink #282828: primary text, dark panels, close button background.
- Accent orange-red #ff4211: the single hot colour, used for the blinking title dot's neighbours, active states and small marks. A softer tint of the same family appears as #e7401f at low alpha for glows.
- Warm stone #afaea7: secondary surfaces, the mobile menu button, muted fills.
- Mid grey #616161: dashed upload border, secondary text.
- Charcoal panel #343434: selectable tiles and the upload area inside the dark form.
- Pure black #000000 and white #ffffff appear only in shadows, scrims and blend layers. A scrim of black at thirty percent alpha sits behind popups.
- Hairlines are ink at roughly twenty percent alpha, written as an eight-digit hex such as #28282833.

Type system:

- Display and body face: a tight grotesque in the Inter Tight family, weights 400 and 500 only, letter-spacing minus 0.02em throughout. Fallback stack is system-ui, then Segoe UI, Roboto, Helvetica Neue, Arial and generic sans-serif.
- Label face: a mono in the IBM Plex Mono family, weight 400, always uppercase, letter-spacing minus 0.02em. Menu labels are 14px, button labels 15px, descriptor labels 14px, input text 15px, all with line-height 1 or 0.9.
- Hero wordmark: clamp(108px, 13.125vw minus 60px, 150px), weight 400, line-height 0.8 after the tight override, letter-spacing minus 0.02em. In the rendered capture at 1920 by 1000 the computed size was 150px; at 390 by 844 it was 32px.
- Section headline scale for panel titles: clamp(96px, 10vw minus 32px, 128px), line-height 0.8.
- Small headline for form steps and menu items: clamp(18px, 10px plus 0.625vw, 20px), weight 500 for the medium variant, line-height 1.
- Body text 17px, line-height 1.1. A larger descriptor variant is clamp(16px, 8px plus 0.625vw, 18px).

Layout grid: an 18-column grid with 20px gaps on desktop, 20px page offsets on both axes plus safe-area insets, a wrapper maximum width of 3840px, and a header height of 102px that steps down to 84px and then 52px at narrower widths. On mobile the grid collapses to 4 columns with 16px side offsets.

## §2 Preloader

The first paint is a preloader covering the viewport in paper grey. Centred in it, a flex row with a 60px gap holds a percentage counter and a small 30 by 30 pixel decorative mark, with the word Loading repeated as a mono uppercase label positioned near the centre block. The counter starts at zero percent. While loading, the canvas behind is held at opacity 0, blurred by 18px and scaled to 1.045, so the world arrives out of focus and settles.

When loading completes, three things happen together. The preloader centre and its label fade, translate and blur away over 550ms for opacity and transform and 600ms for filter, all with cubic-bezier(0.25, 0.25, 0, 1). The preloader sheet itself clips away upward: clip-path from inset(0) to inset(0 0 100 percent) over 900ms with cubic-bezier(0.77, 0, 0.175, 1) after a 120ms delay, and it stops receiving pointer events. The canvas resolves from blurred and scaled to sharp and natural over 1150ms for opacity and transform and 1250ms for filter, delayed 100ms, same soft easing. A small square loader mark elsewhere in the system uses a fill keyframe: an inset box-shadow growing to minus 48px over 2000ms, linear, infinite, alternate direction. That loader is a component, not the page preloader, and it must not be confused with the percentage counter.

Reduced motion: the clip wipe and the blur resolve are removed; the preloader simply disappears and the canvas appears sharp.

## §3 Header

The header is fixed to the top, full width, height set by the header-height variable (102px desktop), padding-block 20px, z-index 5, content aligned to the start. The left group holds the studio wordmark in mono uppercase and the contact email as a plain text link, hello@ternvolume.example, separated by one grid gap. The right group is pushed to the far side and occupies five grid columns plus four gaps on desktop; it contains a language pair (two short uppercase options, the current one underlined or filled), a row of four social text links labelled generically as Portfolio Network, Design Board, Professional Network and Messenger Channel, and the main navigation of three items: Projects, About Us, Contacts, in mono uppercase 14px.

Nav links use a growing underline: a one-pixel current-colour line whose background-size animates from 0 percent by 100 percent to 100 percent by 100 percent over 400ms with cubic-bezier(0.25, 0.25, 0, 1), while colour and opacity settle over 250ms with the same easing. The reverse variant, used on already-underlined links, shrinks the line on hover instead. On inner pages the right header group starts hidden and only fades in when a volumetric panel is open, over 650ms with cubic-bezier(0.4, 0, 0.2, 1) after a matching 650ms delay; on this homepage it is simply present.

## §4 Hero wordmark and descriptor

The hero occupies the viewport. The wordmark is two stacked lines, Tern on the first line with a 10 by 10 pixel square dot after it, and Volume on the second line, each line inside an overflow-hidden mask so the glyphs can clip-reveal from below. Under the wordmark sits the descriptor line, Brand, digital, motion studio, set in the small headline size, also masked and clipped. The whole block is left-aligned to the page offset and sits in the lower-middle of the screen so the canvas world has room above it.

The dot blinks hard: keyframes hold opacity 1 from 0 to 49 percent and opacity 0 from 50 to 100 percent, running 1000ms, step-end timing, infinite. This is the one animation confirmed in rendered capture, reported there with linear easing because step-end keyframe jumps are reported by the browser as a linear timing function with discrete keyframe values; implement it as step-end so the blink stays a hard cut, never a fade. The same blink drives the colon of the footer clock.

Title lines reveal by transform: each clip starts translated down out of its mask and moves to translateY(0) over 600ms with cubic-bezier(0.65, 0, 0.35, 1). When the reveal is chained to the preloader exit, an extra 220ms is added to each line delay on top of a per-line custom delay variable, so the lines cascade. The descriptor line participates in the same cascade.

## §5 Canvas world and mode switch

Behind the type sits a fixed full-viewport canvas container, width 100vw, height 100 percent, touch-action none, holding two canvas elements: the main world canvas and a secondary layer. The world is a volumetric scene, abstract sculptural forms with soft shading in the paper, stone and ink palette with the orange-red accent appearing as a small emissive element. Pointer movement parallaxes the scene with lerped damping; the served code uses requestAnimationFrame loops and linear interpolation helpers throughout, and a scramble-text effect on labels. Implement the scene with a WebGL library if available; otherwise draw layered gradient blobs on a 2D canvas with the same parallax. Either way the canvas must never block text selection of the header or footer, and it must pause its loop when the tab is hidden.

In the footer area sits the mode switch with two options, Flat mode and Volumetric mode. The active option shows a filled dot; the volumetric option is drawn as a small prism with front and back faces and four edges, its dot outlined rather than filled, and it can appear disabled while the world is still loading. Switching modes cross-fades the canvas treatment and the label opacity over 250ms with cubic-bezier(0.25, 0.25, 0, 1). The switch is a real control with pressed state, not decoration.

## §6 Footer strip

The footer sits at the bottom of the viewport on the homepage, a flex row aligned to the end, gap one grid gap, bottom padding equal to the 20px page offset. From left to right: the mode switch, the Leave a request call to action, and a meta group pushed right occupying five columns plus four gaps, holding a Privacy link at forty percent opacity, the copyright line reading the studio name and the current year, the city line Northport, and a live clock in mono figures whose colon blinks with the same 1000ms step-end keyframe as the title dot. On inner pages the footer becomes fixed and centred, and its meta group fades to opacity 0 over 650ms with cubic-bezier(0.4, 0, 0.2, 1) while an overlay is closing; on the homepage it stays in flow.

The request button is a rich button: a frosted pill with backdrop blur of 15px, a translucent grey fill, ink text in mono uppercase, and a small 70 by 55 pixel preview thumbnail at its side. Three placeholder previews cycle inside that thumbnail, each absolutely stacked, object-fit cover, cross-fading opacity over 800ms ease-in-out, one active at a time. Label the placeholders Preview One, Preview Two and Preview Three in their alt text. On dark surfaces the same button inverts to paper text on a ten-percent white fill.

## §7 Request panel and four-step form

Activating Leave a request opens a slide-in panel from the right. The panel system is built on a native dialog-style popup: a scrim of black at thirty percent alpha fades in, and the panel shell translates from its own width offset to zero over 650ms with cubic-bezier(0.4, 0, 0.2, 1). A generic popup variant uses a 300ms duration variable with ease for opacity and visibility, plus discrete display and overlay transitions; the large panel overrides the duration variable to 650ms. The close button is a square ink block with a paper plus-mark that rotates into a cross; its transform transitions over 160ms ease-out, and the four arms of the plus-mark transition transform over 250ms with cubic-bezier(0.25, 0.25, 0, 1). The close control fades in over the panel duration and has a faster 200ms opacity variant on inner pages.

Inside, the form is dark: ink background, paper text. A header row shows Request form, the city and clock again, and a Back to home action. Then four numbered steps, each with a mono step number, a rule line, a small-headline title, a descriptor sentence, and its controls:

1. Project type. Choose a project type below. Five selectable tiles: Website, Branding, Mobile App, Design Support, Other.
2. Budget. Choose a project budget below. Four tiles labelled in words and plain figures without any currency symbol or code: Up to 500k, 500k to 999k, 1M to 3M, Over 3M.
3. Brief. Upload your technical brief. A dashed-border drop area reading Click or drop files, accepting click and drag and drop, listing chosen files with a round 30px remove button whose icon rotates over 300ms and whose colours settle over 250ms, both cubic-bezier(0.25, 0.25, 0, 1).
4. Information. Fill in your company details. Fields for Name (required), Company, Phone (required), Email (required), and Tell us about your project, followed by a consent checkbox reading I agree to the privacy policy, and a Submit button.

Tiles are charcoal #343434 blocks, minimum height 100px, paper text, background transitioning over 250ms; the selected tile inverts or takes the accent. Inputs are pill-shaped with radius equal to their height (50px standard, 70px large variant), translucent fills, one-pixel borders in ink at twenty percent alpha on light surfaces, uppercase mono text, and border-colour transitions over 250ms. The checkbox row fades opacity over 250ms when disabled. Validation messages appear as small mono descriptors under fields. On submit, a result panel replaces the form: a Send another request action, contact rows for email, phone and messenger handle using fictional details only (hello@ternvolume.example and a clearly fictional number), a To projects link, and a footer row. Result actions transition background, colour and border over 250ms with the soft easing.

## §8 Mobile menu and cursor

On narrow screens the header collapses to the wordmark and a menu button: a stone-filled pill with backdrop blur removed, padding 7px by 10px. The menu opens as a full-screen overlay listing four numbered items, Home, Projects, About, Contacts, each with a mono index and a small-headline label, followed by a Links group with the four generic social labels, an Email row with hello@ternvolume.example, and a Leave a request button. Menu items reveal with the standard reveal treatment.

A custom cursor is present on fine pointers: a fixed element, z-index 9999, pointer-events none, blend-mode difference, opacity transitioning over 250ms with cubic-bezier(0.25, 0.25, 0, 1), hidden until the pointer first moves and hidden entirely on coarse pointers. It must never hide the native cursor in a way that harms usability; keep the native cursor visible unless the custom one is proven to track perfectly.

Reveal system: elements marked for reveal start at opacity 0.001 and translateY(30px), then settle to opacity 1 and no transform over 800ms with cubic-bezier(0.25, 0.25, 0, 1) after a 100ms delay. A chrome variant for header and footer furniture starts at translateY(1.1em) and runs 1000ms with no delay, or, when chained to the preloader exit, 1000ms for opacity and transform and 1100ms for filter after a 180ms delay. An IntersectionObserver with a 50ms interval check in the served code drives which elements get revealed; a simple observer threshold is an acceptable equivalent.

## §8A Motion Table

Source labels: CDP means observed running in rendered browser capture; CSS means measured in the served stylesheet; JS means measured in served script. Durations and delays are milliseconds. The autofill background hack is excluded as functional, not motion.

| # | Element and trigger | From to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Title square dot, always | opacity 1 held to 49 percent, then 0 to 100 percent, hard cut | 1000ms, delay 0, infinite | step-end declared; rendered capture reports linear with discrete keyframes | CDP |
| 2 | Footer clock colon, always | same blink keyframes as row 1 | 1000ms, delay 0, infinite | step-end | CSS |
| 3 | Preloader sheet, loading complete | clip-path inset(0) to inset(0 0 100 percent), pointer events off | 900ms, delay 120ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS |
| 4 | Preloader centre and label, loading complete | opacity 1 to 0, translate and blur away | 550ms opacity and transform, 600ms filter, delay 0 | cubic-bezier(0.25, 0.25, 0, 1) | CSS |
| 5 | Canvas world, preloader leaving | opacity 0 to 1, scale 1.045 to 1, blur 18px to none | 1150ms opacity and transform, 1250ms filter, delay 100ms | cubic-bezier(0.25, 0.25, 0, 1) | CSS |
| 6 | Title lines and descriptor, preloader leaving | translateY below mask to translateY(0) | 600ms, delay 220ms plus per-line variable stagger | cubic-bezier(0.65, 0, 0.35, 1) | CSS |
| 7 | Reveal elements, entering view | opacity 0.001 and translateY(30px) to opacity 1 and none | 800ms, delay 100ms | cubic-bezier(0.25, 0.25, 0, 1) | CSS |
| 8 | Chrome reveal, page ready | opacity 0.001 and translateY(1.1em) to natural | 1000ms, delay 0; chained variant 1000ms and 1100ms filter, delay 180ms | cubic-bezier(0.25, 0.25, 0, 1) | CSS |
| 9 | Nav and text links, hover | underline background-size 0 to 100 percent width, colour and opacity settle | 400ms underline, 250ms colour and opacity, delay 0 | cubic-bezier(0.25, 0.25, 0, 1) | CSS |
| 10 | Request panel shell, open and close | translateX panel width to 0, scrim fade | 650ms, delay 0 | cubic-bezier(0.4, 0, 0.2, 1) | CSS |
| 11 | Generic popup and backdrop, open and close | opacity and visibility toggle with discrete display | 300ms, delay 0 | ease, backdrop ease-out | CSS |
| 12 | Inner panel view transition, navigation | slide in and out by grid-derived offsets, mobile from 100dvh below | 650ms, delay 0 | cubic-bezier(0.4, 0, 0.2, 1) | CSS |
| 13 | Close button and plus-mark arms, hover and state | transform rotate and settle | 160ms button, 250ms arms, delay 0 | ease-out button; cubic-bezier(0.25, 0.25, 0, 1) arms | CSS |
| 14 | Request button previews, timer cycle | stacked thumbnails opacity 0 to 1, one active | 800ms cross-fade, delay 0 | ease-in-out | CSS |
| 15 | Form tiles, hover and select | background colour change | 250ms, delay 0 | default ease as declared | CSS |
| 16 | Inputs, focus | border colour change | 250ms, delay 0 | cubic-bezier(0.25, 0.25, 0, 1) | CSS |
| 17 | Upload area and file remove, hover | background and opacity; remove icon rotate | 250ms colours, 300ms icon, delay 0 | cubic-bezier(0.25, 0.25, 0, 1) | CSS |
| 18 | Mode switch label and cursor, state and pointer | opacity toggle | 250ms, delay 0 | cubic-bezier(0.25, 0.25, 0, 1) | CSS |
| 19 | Footer meta and header right, overlay states | opacity 1 to 0 or 0 to 1 | 650ms, delay 0 or 650ms for header right | cubic-bezier(0.4, 0, 0.2, 1) | CSS |
| 20 | Square loader mark, component loading | inset shadow fill to minus 48px | 2000ms, delay 0, infinite alternate | linear | CSS |
| 21 | Page transition fades and slides, navigation | opacity fades; slides translateX plus or minus 100 percent | duration set by router, delay 0 | not stated in keyframes | CSS |
| 22 | Canvas parallax and scramble labels, pointer and hover | lerped scene offset; label characters scramble then settle | frame-driven, no fixed duration; observer interval 50ms | damping by interpolation, no easing curve | JS |
| 23 | Panel duration literal in script | matches the 650ms panel transition | 650ms, delay 0 | cubic-bezier(0.4, 0, 0.2, 1) in code | JS |

Filled count: 23 of 23 rows carry a measured duration or a measured frame-driven behaviour; only row 1 was observed rendered, the rest are honestly labelled CSS-measured or JS-measured because the capture preloader never completed.

## Responsive

Breakpoints measured in the stylesheet: 1366px and below for minor tightening; 1199px and below, where the header right group and footer meta stop taking five grid columns and size to content, and the header height steps down; 767px and below, or 900px and below in landscape, the main mobile regime used by roughly fifty-nine media blocks. In the mobile regime the grid becomes 4 columns, side offsets become 16px, the header height becomes 52px, the footer meta group is hidden, the footer centres its remaining controls, a menu button appears, the request panel becomes full width and its slide offset becomes vertical, entering from 100dvh below, and form steps stack in a column with 20px gaps. The hero wordmark computed to 32px at 390 by 844 in rendered capture with no horizontal overflow and a body height of 925px, slightly taller than the viewport because of mobile browser chrome handling; reproduce that by using dynamic viewport units and allowing the footer to sit below the fold line rather than compressing the wordmark. Hover styles are gated behind any-hover hover and fine pointer media so touch devices never get stuck hover states. Landscape phones at 900px and below get the mobile layout too, which matters for the wordmark mask heights.

## What does not exist

- No video element, no hero film, no background clip of any kind.
- No project grid, case list or portfolio thumbnails on the homepage; Projects is a navigation destination only.
- No pricing table, no team section, no testimonials, no blog, no newsletter field.
- No cookie banner in the measured markup, and no chat widget.
- No scrollable homepage content on desktop; anything below the fold belongs to other pages or to the panel.
- No light and dark theme toggle; the dark treatment belongs to the form panel only.
- No real social handles, real email, real phone number or real city anywhere in the build.

## Build

Build a single page with semantic landmarks: header, main containing the hero, footer, a dialog element for the request panel, and a nav overlay for the mobile menu. Put the canvas container first in the body, fixed and aria-hidden, then the preloader, then the chrome. Drive state with classes on the html element for preloading, preloader-leaving and ready states, mirroring the measured transitions, and remove the preloader from the accessibility tree once it has clipped away. The counter should reflect real asset progress if you load a WebGL scene, and must reach one hundred percent and exit even if the scene fails, with a timeout fallback so the page is never trapped behind the loader; the capture session showed exactly that failure mode and the build must not reproduce it. Implement the form with native inputs, radio behaviour for tile groups, a file input enhanced for drag and drop, required validation on name, phone and email, and a result state that swaps in place. Keep all fictional contact details on the example domain. Use CSS custom properties for palette, grid, offsets and durations so the mobile overrides are variable changes, not rewritten rules. A WebGL library is permitted for the world; a 2D canvas fallback with gradient forms and the same parallax is required for environments without WebGL, and the flat mode should render the same composition without depth. Free alternative for every library choice: plain canvas and CSS, which is sufficient for a faithful result.

## Verify

Check at 1920 by 1000: wordmark computes to 150px, dot blinks with a hard cut every second, header height 102px, no page scroll, footer meta visible with a blinking clock colon. Check the preloader exits on a slow network and on a blocked canvas, and that title lines cascade with the 220ms base delay. Open and close the request panel and confirm the 650ms slide, scrim fade, focus trap and Escape handling; submit with missing required fields and confirm messages; select tiles in steps one and two; drop a file and remove it. Toggle flat and volumetric modes and confirm label and canvas changes. Check at 390 by 844: wordmark near 32px, no horizontal overflow, menu button present, footer meta hidden, panel enters from below, form steps stack. Enable reduced motion and confirm transitions and the blink are off and content is simply present. Tab through everything with a keyboard and confirm visible focus. Finally, search the build for any real studio name, real city, currency symbol or non-example email and confirm zero matches.
