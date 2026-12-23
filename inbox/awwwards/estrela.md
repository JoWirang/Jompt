---
title: Sorrel North Studio — People-First Digital Design
sourceUrl: https://estrela.studio/
siteType: Agency & Studio
author: agot
tags: digital studio, branding, portfolio, showreel, editorial serif
---

# Sorrel North Studio — People-First Digital Design

## Role

You are a senior front-end designer and creative developer building a complete, polished one-page marketing site for a fictional digital design studio. You care about editorial typography, generous whitespace, precise motion timing, and small interaction details such as pill navigation, diamond dots, clipped button fills, and giant footer lettering. Every visible name, project, person, place, quote, and contact detail in this specification is fictional placeholder content. Build the experience described here as a self-contained page; do not copy any real studio identity, client work, photography, film, or copy from elsewhere.

## Goal

Create a long scrolling studio homepage that feels warm, confident, and people-first while presenting serious product, website, commerce, and branding capability. The page must open with a full-viewport moving hero, introduce the studio in a short manifesto, show four featured projects, explain who the team is, list three services in large numbered rows, present a testimonial carousel, answer six frequently asked questions, and close with a contact footer whose oversized letters reveal through blur and opacity. A fixed pill navigation, a full-screen menu, a showreel overlay, and a newsletter panel must all work. Motion should feel like one system: a single signature easing curve, short colour and opacity changes for controls, and longer transform and clip reveals for media and headlines.

## Rules

- Use only the fictional brand, projects, people, quotes, and contact details written in this prompt.
- Treat every photograph and film as a labelled media placeholder with a descriptive caption, an aspect ratio, and a tasteful gradient or pattern fill; never hotlink real client imagery.
- Write all copy in English, in a warm and plain-spoken studio voice, with no invented prices, awards, statistics, or client logos presented as fact.
- Keep the signature easing curve consistent across interface motion unless a row in the motion table names a different curve.
- Make every interactive element keyboard reachable with a visible focus state, an accessible name, and a logical tab order.
- Respect reduced-motion preferences for every animation, including smooth scrolling, parallax, carousels, and the footer letter reveal.
- Do not add a shop, a blog index, a pricing table, a map, live chat, a cookie banner, or a social feed; none of those belong on this page.
- Contact actions may use the fictional address hello@sorrelnorth.example inside a sentence or button label, and that address must never be the final token of a sentence.
- The finished page must work as one self-contained build with no external accounts, keys, or private assets.

# Replica Specification

## §1 Palette and type

Use these exact colours as design tokens. Near-black ink is #020202, pure black is #000000, warm paper white is #FBFBF4, pure white is #FFFFFF, mid grey is #666666, dark grey is #0E0E0E, and light grey is #F7F7F7. The neutral ramp runs #222220, #41413D, #807F76, #B2B0A6, #D2D0C4, #E7E6DC, and #F4F4E8. Accent colours are mint #AFFFA8, lilac #D796FF, orange #FF852D, pale yellow #FDFF99, and sky #89C8FF. The page background begins near black behind the hero and alternates between warm paper, near black, and the neutral ramp so that each major section reads as a distinct chapter. Orange is reserved for the footer gradient and small highlights; mint, lilac, yellow, and sky appear only as soft washes behind project placeholders and service rows, never as body text.

Typography pairs a high-contrast editorial serif for display lines with a clean grotesque sans for interface and body copy. A free pairing in the same spirit is a refined serif display face with a neutral sans; choose licensed or freely available fonts and do not embed proprietary files. The root size is fluid: about 0.694444vw on wide desktop, about 1.351351vw in the tablet range, and 2.5vw on small phones, so rem measurements scale with the viewport. Body copy is 1.5rem with 140 percent line height. The largest display lines reach 24rem at 80 percent line height on desktop and 12.4rem in the narrower layout. Section titles are commonly 8.4rem or 5.4rem at 100 to 120 percent line height, service and testimonial titles sit near 5.4rem, secondary headings near 3.8rem and 3.4rem, and interface labels use 1.4rem, 1.6rem, and 1.8rem. Headings use weight 400 only; emphasis comes from size, italic serif words, and line breaks rather than bold weight. Letter spacing stays near zero for display type and slightly open for small uppercase labels.

The signature easing token is cubic-bezier(0.16, 1, 0.3, 1). Define it once and reuse it for transforms, opacity, colour, clip paths, and filter changes so the whole page decelerates with the same soft landing.

## §2 Fixed pill navigation

The navigation is fixed across the top, 7.2rem tall as a layout allowance, and built from three floating pills: a logo pill on the left, a links pill in the centre, and a menu toggle pill on the right. Each pill is 4rem tall, separated by 0.15rem gaps, with a 0.2rem corner radius and a translucent background made from the current navigation colour at ten percent opacity. The logo pill contains a simple wordmark for the fictional studio and a small diamond mark. The centre pill holds four links labelled Home, Work, About, and Services, each with 0.4rem padding. The toggle pill holds a 1.9rem square icon made from four 0.3rem diamond dots, capped at 3.5px so the dots stay crisp at large sizes.

At the very top of the page the logo and toggle pills start translated down by 4.4rem, then settle to zero once the visitor scrolls, with the background changing over 400ms and the transform over 600ms after a 50ms delay. Navigation colour inverts between warm paper on dark sections and near black on light sections; link colour, icon fill, and pill background all cross-fade rather than snapping. On hover, the four toggle dots spread and rotate slightly while their opacity settles, giving the menu button a quiet mechanical feel. A contact button and a showreel button appear as stacked blocks on smaller screens, described in the responsive section.

## §3 Full-screen menu and newsletter panel

Activating the toggle opens a full-screen menu over a dark grey #0E0E0E ground. Large menu links stack vertically, each row sliding its inner label up by its full height on hover over 1000ms while a 1.2rem square bullet rotates forty-five degrees, scales from zero to one, and centres itself beside the label over 400ms. The top of the menu carries two tall blocks, each 13.3rem high with a 0.2rem radius, one for the showreel with a muted looping video placeholder and one for contact; their height and background animate over 800ms. A close control mirrors the toggle, its dots transitioning transform, background, and opacity over 600ms. The bottom of the menu lists social destinations as plain text links, a live local clock with a time-zone label in words, and a newsletter invitation.

The newsletter panel is a modal sheet with first name, last name, and email fields and a submit button labelled Submit Details. Its background disc scales from zero to one over 600ms, the header wash follows the same curve, and a small close mark fades in over 800ms once the panel is active. Form fields use hairline borders that change colour over 1000ms on focus, with labels above each field and generous tap targets. Submitting the form in this fictional build shows an inline thank-you message only; it sends nothing anywhere. The same newsletter invitation also appears in the footer, and both instances share identical fields and behaviour.

## §4 Hero with moving media

The hero fills the viewport. A muted, looping, inline video placeholder covers the whole frame as a labelled placeholder with a poster gradient in deep neutral tones, a caption naming it as a studio showreel placeholder, and playback that pauses when the hero leaves the viewport or when reduced motion is preferred. Over the media, a centred headline sits near the bottom, 2rem from the lower edge, at 5.4rem with 120 percent line height, split into two lines reading A people-first and digital studio, with the second line in italic serif. Above the headline, a small line invites the visitor to scroll to discover the studio world, and a showreel button with a play triangle sits within reach of the thumb on mobile and near the headline on desktop.

Headline lines reveal with masked line rises: each line starts translated down by one hundred and ten percent inside an overflow-hidden wrapper and rises to place over about 1000ms with the signature curve, staggered by roughly 80ms per line. The hero media itself fades from zero opacity over 1000ms as it becomes ready, and a very slow scale settle from 1.06 to 1.0 over about 1600ms keeps the opening calm rather than flashy. A thin scroll cue and the clock-free, uncluttered frame keep attention on the headline and the moving placeholder.

## §5 Showreel overlay

Choosing Showreel opens a full-screen overlay whose background fades to near black over 1000ms while its visibility toggles after an 800ms delay on close, so the fade-out completes before the layer disappears. Inside, a sixteen-by-nine video placeholder centres itself with play and pause controls, a progress hairline, and a close button labelled Close. The toggle label cross-fades over 600ms when the state changes. While the overlay is open, page scrolling locks, focus moves to the close control, and pressing Escape closes the overlay and returns focus to the button that opened it. The placeholder must be clearly labelled as a showreel placeholder and must never autoplay with sound.

## §6 Manifesto introduction

Below the hero, a light section carries the line Crafting competitive digital experiences as a large serif heading, followed by a short paragraph explaining that the fictional studio designs brands, websites, and digital products for ambitious teams in several time zones. A small overline reads Inside the studio. Beside the text, a portrait-format image placeholder in a six-hundred-by-eight-hundred-and-ten ratio represents the team at work. Paragraph lines fade and rise gently as they enter the viewport, and a View project style button is not used here; instead a quiet text link leads down to the featured work. Keep this section airy, with the heading allowed to break across three lines on desktop and the paragraph held to a readable measure of about thirty-eight characters per line at most widths.

## §7 Featured work

The featured work section opens with a huge two-word heading, Featured Work, set across the full width, then a supporting line about design without compromise and a blend of product, website, and branding work. Four fictional projects follow in an alternating editorial grid. Each project card contains a media placeholder, a two-digit index number whose characters rise from one hundred and ten percent translation over 1000ms with 60ms and 120ms delays on the second pass, a project title, a one-line outcome, and two or three service tags. The fictional projects are a payments app redesign for a fictional finance brand, a packaging website for a fictional paper goods maker, a wellbeing platform refresh for a fictional health guide, and a commerce website for a fictional homeware label. Titles, outcomes, and tags are invented for this build and must not resemble real client names.

Work text blocks start slightly lowered and transparent, then settle over 400ms for transform and opacity as each card enters. Hovering a card reveals a centred pill button labelled View project, fading in over 400ms on desktop and taking up to 1000ms in the active state, while the media placeholder scales very slightly inside its clipped frame. A final All Work button closes the section. Card backgrounds borrow the accent washes sparingly: mint for the payments app, pale yellow for packaging, sky for wellbeing, and lilac for commerce, each wash softened by the warm paper ground so the grid still feels calm.

## §8 Who we are

A dark section titled Who we are presents three short paragraphs about honesty, collaboration, and steady guidance, ending with an invitation to discover the studio spark. To one side, a carousel of six portrait image placeholders in the same six-hundred-by-eight-hundred-and-ten ratio cycles through studio moments, each slide labelled as a placeholder with a caption such as sketching, prototyping, or reviewing work together. Carousel items transition their inner transform over 1300ms with the signature curve, and previous and next arrows sit at the sides on desktop, fading their opacity over 600ms when they become available. The carousel advances only when the visitor uses the arrows, swipes, or focuses it and presses arrow keys; it must not auto-advance in a way that fights reading. Text and media swap sides on alternating viewports only if the reading order stays logical for assistive technology.

## §9 What we do — three services

The services section lists three numbered rows. Row one is Digital Product Design, covering mobile apps, software platforms, dashboards, portals, and design systems. Row two is Website and Commerce Design, covering marketing sites and online stores. Row three is Branding Design and Strategy, covering positioning, naming support, logos, and visual identity systems. Each row shows its number in large serif, its title at about 5.4rem, and a paragraph of two or three sentences. Rows are separated by hairlines, and hovering or focusing a row washes its background with one accent colour through a clip reveal that grows from the top over 600ms, mirroring the button-block fill described in the motion table.

Below the rows, a wide statement invites the visitor to discover the services in full, paired with a button labelled What We Do. That button uses the standard button construction: a 3rem tall pill with 1rem horizontal padding, a 0.4rem radius, an inner background layer at one hundred and two percent size that starts translated up by one hundred and two percent and drops into place over 300ms on hover, or 400ms in the active state, while the label and a small rotated diamond dot shift over 600ms and the dot background changes over 600ms.

## §10 Testimonials

A testimonial carousel presents eleven short fictional quotes, each with a quote, a fictional person name, and a fictional role such as founder, marketing lead, or product director at an invented company. Quotes praise clarity, collaboration, craft, and calm delivery in varied wording; none may quote or paraphrase a real client. The active quote, name, and role each fade over 1300ms with the signature curve as slides change, and the outgoing text fades at the same rate so the exchange feels like a dissolve rather than a cut. Arrows and a position indicator such as three of eleven keep the carousel operable, and the region announces slide changes politely. The section heading reads Some words from our valued clients, with a small overline above it. Keep one quote visible at a time on all screen sizes so the typography can stay large.

## §11 Frequently asked questions

Six questions appear as an accordion with hairline dividers: what types of projects the studio takes on, which industries it works with, how pricing is structured in words without any amounts, whether development is handled in-house or with partners, what the design process looks like, and how long a typical project takes, answered in weeks as words and numerals for duration only. Each toggle shows a plus mark in parentheses style that rotates into a close mark when open. Panels expand with a height and opacity transition in the 600ms to 800ms family, only one panel needs to stay open at a time, and every toggle is a real button with an expanded state announced to assistive technology. Answers are two to four sentences each, honest about scope, and free of invented guarantees.

## §12 Contact footer

The footer begins with a site index, social text links, and a contact invitation reading Tell us about your project and Let us collaborate, followed by a Write Us button and the fictional email address placed mid-sentence, for example by writing to hello@sorrelnorth.example for new business enquiries. A newsletter block repeats the invitation to join for studio updates. A live clock shows the local time with a time-zone label written in words, updating once per second without animation.

The final visual is a row of giant footer letters spelling the fictional studio name across the full width. Each letter starts at zero opacity with a 2rem blur and resolves to full opacity and no blur over 1310ms with the signature curve when the footer enters the viewport, staggered letter by letter. Behind the letters, a gradient overlay running from the neutral #E7E6DC to orange #FF852D reveals through a clip path over 600ms, extending to 900ms in the active state, so colour sweeps upward as the letters sharpen. Footer icons fade their fill over 600ms on hover, and footer links sit at fifty percent opacity, rising to full opacity over 600ms on hover or focus, with an underline that draws across over 1400ms using cubic-bezier(0.19, 1, 0.22, 1).

## §8A Motion Table

Evidence labels are honest about origin. Rendered CDP means the timing was observed as a started transition in a rendered capture during load and scroll. CSS-measured means the value was read from stylesheet declarations. JS-measured means the value was read from script literals for scroll-driven and split-text work. No live-browser claim is made beyond that rendered capture, and timings for states the capture did not trigger are labelled CSS-measured or JS-measured rather than presented as observed. Lazy media fades and media-player chrome transitions are excluded from the core count because they are loading and player artefacts, even though the media fade itself is specified for the build. The stylesheet contains no reduced-motion block, so the reduced-motion column is a requirement for this build, not a claim about the original.

| Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Page load and scroll | Link opacity | 0.5 to 1 | 600ms, no delay | cubic-bezier(0.16, 1, 0.3, 1) | Fires as sections enter | CSS transitions, or WAAPI | Instant change | Rendered CDP |
| Hover or active | Button background transform | translateY(-102 percent) to 0 | 300ms hover, 400ms active | cubic-bezier(0.16, 1, 0.3, 1) | None | CSS transitions, or WAAPI | Instant fill | Rendered CDP |
| Hover | Button label and diamond dot transform and background | Resting to shifted, dot colour swaps | 600ms | cubic-bezier(0.16, 1, 0.3, 1) | None | CSS transitions, or WAAPI | Instant change | Rendered CDP |
| Scroll past hero | Navigation pills background and transform | translateY(4.4rem) to 0 | Background 400ms, transform 600ms, delay 50ms | cubic-bezier(0.16, 1, 0.3, 1) | Triggered once after scrolling | CSS class toggle, or IntersectionObserver | Pills start in place | CSS-measured |
| Section change | Navigation link colour and icon fill | Paper to ink or reverse | Colour 600ms, fill 400ms | cubic-bezier(0.16, 1, 0.3, 1) | Follows section theme | CSS transitions, or WAAPI | Instant swap | Rendered CDP |
| Hover | Menu toggle dots transform and opacity | Grid to spread diamonds | Transform 600ms, opacity 100ms to 400ms | cubic-bezier(0.16, 1, 0.3, 1) | None | CSS transitions, or WAAPI | No spread | Rendered CDP |
| Hover | Menu link inner label and bullet | Label rises one row, bullet scale 0 to 1 rotate 45 degrees | Label 1000ms, bullet 400ms | cubic-bezier(0.16, 1, 0.3, 1) | None | CSS transitions, or WAAPI | Instant label | CSS-measured |
| Menu open | Menu top blocks height and background | Compact to 13.3rem blocks | 800ms | cubic-bezier(0.16, 1, 0.3, 1) | Locks page scroll | CSS transitions, or WAAPI | Instant open | Rendered CDP |
| Load | Hero headline masked lines transform | translateY(110 percent) to 0 | About 1000ms, stagger about 80ms | cubic-bezier(0.16, 1, 0.3, 1) | Plays once on load | Split-text helper, or manual line wrappers | Lines visible at once | JS-measured |
| Media ready | Hero and card media opacity | 0 to 1 | 1000ms | ease | As media enters | CSS transitions, or WAAPI | Instant appearance | Rendered CDP, excluded from core count as lazy artefact |
| Showreel open and close | Overlay background and visibility | Transparent to near black, visibility after close | Background 1000ms, visibility 0ms delay 800ms | cubic-bezier(0.16, 1, 0.3, 1) | Locks page scroll | CSS transitions, or WAAPI | Instant show and hide | Rendered CDP |
| Showreel toggle | Toggle label opacity | Play label to pause label | 600ms | cubic-bezier(0.16, 1, 0.3, 1) | None | CSS transitions, or WAAPI | Instant swap | Rendered CDP |
| Card enters | Work title, client, and service text transform and opacity | Lowered and transparent to resting | 400ms each | cubic-bezier(0.16, 1, 0.3, 1) | Scroll-triggered per card | Scroll library, or IntersectionObserver with CSS | Text visible at once | Rendered CDP |
| Card enters | Work index characters transform | translateY(110 percent) to 0 | 1000ms, delays 0ms, 60ms, 120ms across passes | cubic-bezier(0.16, 1, 0.3, 1) | Scroll-triggered | CSS transitions with delays, or WAAPI | Numbers visible at once | CSS-measured |
| Card hover | View project button opacity | 0 to 1 | 400ms, up to 1000ms active | cubic-bezier(0.16, 1, 0.3, 1) | None | CSS transitions, or WAAPI | Button always visible on touch | Rendered CDP |
| Carousel change | Studio carousel item inner transform | Outgoing to incoming slide | 1300ms | cubic-bezier(0.16, 1, 0.3, 1) | Manual arrows, swipe, keys | Carousel helper, or scroll-snap with buttons | Instant slide swap | Rendered CDP |
| Carousel change | Testimonial text, name, and role opacity | 1 to 0 and 0 to 1 dissolve | 1300ms each | cubic-bezier(0.16, 1, 0.3, 1) | Manual only | CSS transitions, or WAAPI | Instant quote swap | Rendered CDP |
| Row hover | Service and button-block clip reveal | clip-path inset top 102 percent to 0 | 600ms | cubic-bezier(0.16, 1, 0.3, 1) | None | CSS clip-path, or background fade fallback | Instant wash | CSS-measured |
| Split headline hover | Split line transform | Resting to rolled line | 800ms | cubic-bezier(0.16, 1, 0.3, 1) | None | Split-text helper, or manual wrappers | No roll | CSS-measured |
| Newsletter open | Panel background disc transform and close mark opacity | Scale 0 to 1, close 0 to 1 | Disc 600ms, close 800ms | cubic-bezier(0.16, 1, 0.3, 1) | Locks page scroll | CSS transitions, or WAAPI | Instant panel | Rendered CDP |
| Form focus | Input border colour, all four sides | Hairline grey to ink | 1000ms | cubic-bezier(0.16, 1, 0.3, 1) | None | CSS transitions, or WAAPI | Instant border | Rendered CDP |
| Footer enters | Footer letters opacity and filter blur | Opacity 0 blur 2rem to opacity 1 blur 0 | 1310ms, letter stagger | cubic-bezier(0.16, 1, 0.3, 1) | Scroll-triggered once | Scroll library, or IntersectionObserver with CSS | Letters sharp at once | Rendered CDP |
| Footer enters | Footer gradient overlay clip path | Hidden polygon to full rectangle | 600ms, 900ms active | cubic-bezier(0.16, 1, 0.3, 1) | Scroll-triggered once | CSS clip-path, or opacity fallback | Gradient shown at once | CSS-measured |
| Link hover | Footer and contact underline transform | ScaleX 0 to 1 | 1400ms | cubic-bezier(0.19, 1, 0.22, 1) | None | CSS transitions, or WAAPI | Underline appears instantly | CSS-measured |
| Scroll | Split-text and parallax reveals, script driven | Offset and transparent to resting | Commonly 600ms, 800ms, 1000ms, 1400ms; stagger 30ms to 70ms | power3.out family, expo.out for large moves | Scrubbed or triggered on entry | GSAP with ScrollTrigger, or IntersectionObserver plus WAAPI | No parallax, content shown | JS-measured |
| Scroll | Smooth scrolling inertia | Native scroll eased | Continuous, no fixed duration | Library default smoothing | Whole page | Lenis style smoother, or native scrolling | Native scrolling only | JS-measured |

## Responsive

Breakpoints cluster at 499px, 767px, 768px, 1024px, 1099px, and 1100px, with an additional 480px step for small refinements. Above 1100px the full editorial grid applies, the centre navigation pill is visible, and carousel arrows sit outside the media. Between 768px and 1099px the root size steps up, headings drop from the 24rem and 12.4rem scale toward 8.4rem and 5.4rem, and the work grid becomes two columns with alternating offsets reduced. At 767px and below, the centre links pill hides, contact and showreel become stacked full-width blocks, the hero headline centres at the bottom of the frame, and service rows stack number above title above paragraph. At 499px and below, display type uses the 2.5vw root step, the measured mobile headline size is about 52.65px with no horizontal overflow, buttons stretch to comfortable tap heights of at least 44px, and the footer letters wrap or scale so the full fictional name remains readable without sideways scrolling. Test at 390px by 844px, 768px, 1024px, and 1920px widths, and confirm that no section causes horizontal scrolling at any of them.

## What does not exist

There is no online shop, no checkout, no pricing table, no blog, no case-study detail page in this build, no team directory with real people, no client logo wall, no map, no live chat, no cookie consent banner, no autoplay sound, and no form that transmits data. Project cards, quotes, and the showreel are placeholders and demonstrations only. Social links are plain text destinations to fictional profiles, written so they never resolve to a real account, for example a profile address at profiles.sorrelnorth.example for the studio page. Do not invent awards, rankings, revenue figures, or headcount claims to fill space.

## Build

Build one semantic page with a header, a main element containing hero, manifesto, work, about, services, testimonials, and questions sections in that order, and a footer. Use landmarks, one top-level heading, and a heading order that never skips a level. Implement the motion system with CSS custom properties for the palette and the signature easing curve, class toggles for scroll states, and an intersection observer for enter animations; a scroll animation library is acceptable for split lines and parallax if a free alternative with the same timings is also documented in code comments. Video placeholders need poster gradients, captions, pause controls, and visibility-aware playback. Carousels need buttons, keyboard support, swipe support, and polite announcements. The menu, showreel, and newsletter overlays need focus trapping, Escape handling, scroll locking, and focus return. Keep images as labelled placeholder blocks with fixed aspect ratios so layout never shifts while media loads.

## Verify

Check that the header metadata matches this specification, that the palette hex values appear exactly as written, and that no real brand, person, place, price, or copied sentence appears anywhere in the build. Confirm the hero headline, four projects, three services, eleven testimonials, and six questions are present with fictional content. Exercise the menu, showreel, newsletter panel, both carousels, and every accordion toggle by keyboard alone. Measure the key timings against the motion table: 400ms navigation and work text, 600ms links and dots, 1000ms media and index characters, 1300ms carousel and testimonial dissolves, and 1310ms footer letters. Test reduced motion, 390px width with no horizontal overflow, visible focus on every control, and a clock that updates without layout shift. The page is done when it reads as a calm, people-first studio site and every placeholder is honestly labelled.
