---
title: Dept Nine
sourceUrl: https://pxpush.com/
siteType: Agency & Studio
author: agot
tags: design subscription, dark editorial, marquee, scanlines, pricing
---

# Dept Nine

## Role

You are a senior front-end engineer building a complete, self-contained homepage for Dept Nine, a fictional retained design department that companies hire by the month instead of employing full-time designers. You write semantic HTML, modern CSS, and JavaScript with a small animation library for scroll and reveal work. You do not copy any real studio, client, person, place, photograph, logo, or sentence. Every name, price, package, and line of copy in this specification is invented for the build, and every image or film is a labelled placeholder box with a fixed aspect ratio.

## Goal

Deliver one long, dark, editorial homepage that reads like a department notice board crossed with a film leader: a top overlay strip, a compact header, a giant repeating marquee headline, a welcome notice, numbered sections for intro, works, benefits, membership pricing, and a four-week brand sprint, then a stark footer. The mood is monochrome and mechanical, softened by film grain, a travelling scanline, and huge condensed type. A visitor should grasp the offer in one screen, see the two monthly packages without hunting, and feel the speed of the department through motion that is mostly CSS loops plus short scripted reveals between 100ms and 850ms.

## Rules

1. Keep the palette almost entirely monochrome. Colour appears only inside placeholder boxes and in one small recording-style dot. No coloured buttons, no gradients on text, no tinted section backgrounds.
2. Every price is written in words, for example 3500 US dollars per month, never with a currency symbol or a three-letter currency code.
3. Every email address uses an example domain and is never the last token of a sentence, for example write to desk@deptnine.example for a start date.
4. Media is always a labelled placeholder box: a flat mid-grey fill, a 1px inner border, and a small mono caption naming the intended shot, such as Placeholder: brand boards on a studio table. The one hero film is a placeholder box with a centred play triangle and the caption Placeholder film: department at work, 16 by 9.
5. Motion follows the motion table in section 8A exactly. Ambient loops run on CSS keyframes; scripted reveals use the listed durations and easings only.
6. Respect reduced motion: stop the grain, scanlines, and marquees, and make every reveal instant while keeping content visible.
7. The giant marquee headlines must never cause horizontal page scrolling. Clip every marquee row with overflow hidden and keep the page itself free of sideways scroll at 390px wide.
8. Keep the page usable with a keyboard alone, with a visible 2px focus outline in light grey offset by 3px.
9. Do not add a blog index, case-study pages, a booking calendar, chat, or a newsletter form. The sections listed here are the whole page.
10. Write all copy in plain English with a dry, departmental voice: numbered sections, short notices, and no hype words such as revolutionary or game-changing.

# Replica Specification

## §1 Palette and type

Palette, used exactly as written:

- Near-black #1a1a1a: page background, header background, footer background.
- Light grey #d9d9d9: primary text, headline fill, button borders.
- Mid grey #bababa: secondary text, captions, hairlines at full strength.
- Hairline grey #bab5a6: section dividers and card borders at low emphasis.
- Placeholder grey #71737d: media placeholder fill.
- Recording red #ff001a: the single small dot beside the word Menu and beside live-status labels, 8px diameter, never larger.
- Pale cyan #9fe4f3 and deep blue #03049c: allowed only inside placeholder boxes as flat shapes suggesting artwork, never in interface chrome.
- Soft mauve #a7849d and warm taupe #725b5b: likewise placeholder-only artwork colours.

Type, with three fictional families as local stacks so the build needs no webfont service:

- Condensed display, stack "Dept Condensed", "Arial Narrow", sans-serif. The marquee headline is 230.4px at a 1920px viewport, which is 12vw, weight 400, line-height 221px, letter-spacing negative 1.92px, uppercase, colour #d9d9d9. Section marquee headlines use the same family at 12vw. At 390px wide the marquee headline measures 78px, which is 20vw, so scale it with a clamp between 64px and 230.4px.
- Body sans, stack "Dept Sans", Helvetica, Arial, sans-serif. Body text is 17px, weight 400, line-height 1.5, colour #d9d9d9. Lead paragraphs are 20px with line-height 1.45. Small text is 14px.
- Mono, stack "Dept Mono", "Courier New", monospace. Labels, section numbers, prices, and footer lines are 13px mono, letter-spacing 0.5px, uppercase for labels. The welcome notice is 14px mono uppercase with dashed rules.

Layout constants: content column maximum 1600px with 40px side padding at desktop and 20px below 600px. Sections are separated by 1px hairlines in #bab5a6 at 35 percent opacity. Vertical section padding is 120px desktop and 72px mobile. Cards have 0px radius; this page is square-cornered everywhere except the recording dot and pill-free rectangular buttons 48px tall with 24px horizontal padding and a 1px #d9d9d9 border.

## §2 Top overlay and header

A top overlay strip sits above the header, full width, 40px tall, background #1a1a1a with a hairline bottom border, holding two mono labels: Click to close on the left and Hold to skim on the right, each 12px uppercase in #bababa. The strip fades its opacity over 300ms ease when it becomes visible on load and again when dismissed, then removes itself from layout. Holding a pointer down on the page body is a skim gesture: while held, the page auto-scrolls at a steady pace and a thin progress line grows along the top edge; releasing stops both. This gesture is an enhancement only and must not block normal scrolling, text selection, or keyboard use.

The header is 72px tall, sticky, background #1a1a1a at 92 percent opacity with a hairline bottom border. Left is the fictional wordmark Dept Nine in condensed display at 28px uppercase. Centre navigation holds Index, About, and Journal at 14px uppercase. Right holds a Get started text link and, below 1300px, a Menu button with the 8px red dot before the word Menu. Hovering a navigation link fades colour from #bababa to #d9d9d9 over 100ms ease. The mobile menu opens as a full-screen near-black panel with the three links at 56px condensed, a Get Started link with a north-east arrow, and a Close button; the panel fades in over 300ms ease and its links rise with the scripted reveal in the motion table.

## §3 Hero marquee and welcome notice

The hero opens with a marquee row repeating the phrase On-demand design department, each repetition preceded by a small filled circle, set at 12vw condensed uppercase, clipped to one line, translating steadily so the phrase streams past. Eight repetitions are present in the row so the loop never shows a gap. Under it, a mono line reads Scroll down to access department, left aligned, with a second line at the right reading Version 02. A welcome notice follows inside hairline rules: a dashed separator, the line Welcome to Dept Nine, another dashed separator, then a mono paragraph in uppercase: The department is open. We operate as a retained creative department, structured, accountable, and productive from day one. A flat monthly rate, a dedicated team, and work that moves at speed. The hero film placeholder sits below the notice at 16 by 9, full content width, with grain and scanline overlays described in the motion table. Behind the hero, three canvas layers are permitted for grain and scanline rendering, but the build must still read correctly with canvas disabled, because the overlays are decoration only.

A second marquee row repeating the wordmark Dept Nine with circle separators closes the hero block, same size and speed as the first, so the hero is bookended by streaming type.

## §4 Intro and works

Section Nº001 Intro opens with a mono label and a lead question at 32px: Do you need senior creative talent without the headaches. Three paragraphs follow at 17px, at most 720px wide, explaining in invented copy that full-time designers are costly, freelancers are unreliable, and typical agencies mismatch pace and pricing, then presenting Dept Nine as the creative backbone for startups and established companies, with unlimited requests at predictable cost, starting at 4000 US dollars per month. Two rectangular buttons follow: Get Started and View Pricing, each with a north-east arrow, transparent fill, light border, filling with #d9d9d9 and turning text #1a1a1a on hover over 350ms ease for the background.

Section Nº002 Works opens with a paragraph about working across categories and stages, then a heading Our Works at 56px condensed, then a grid of six work placeholders, three per row at desktop and one per row below 600px, 24px gaps, each at 4 by 3 with a mono caption naming a fictional project type, such as Placeholder: identity system for a fictional ferry company. Captions sit under each box with a project number and a discipline line. Hovering a work box fades its caption from #bababa to #d9d9d9 over 250ms ease and scales the placeholder artwork shape from 1 to 1.03 over 700ms with the signature cubic-bezier easing in the motion table. A closing paragraph explains that work moves across brand systems, websites, interfaces, and campaigns.

## §5 Benefits

Section Nº003 Benefits opens with the line It is a whole new level, set at 40px condensed, followed by five numbered benefit rows. Each row is a hairline-topped block with a mono number, a 24px heading, and two sentences. The five fictional benefits are: Nº001 Totally async, about requests and approvals moving in writing; Nº002 Fixed monthly rate, about one flat rate with no surprise charges; Nº003 Lightning fast delivery, about one request at a time delivered in 72 hours on average; Nº004 Workspace, about a shared board where active, queued, and completed tasks sit in plain view; Nº005 Flexible and scalable, about scaling up or down and pausing or cancelling. Rows reveal on scroll entry with opacity over 500ms and transform over 420ms using the paired timing in the motion table, staggered by 80ms per row. On desktop the number sits in a 120px left column and the text in the remaining width; below 600px they stack.

## §6 Membership pricing

A marquee row repeating the word Packages with circle separators introduces section Nº004 Membership. An intro paragraph states that pricing is simple and transparent, with senior talent at a fraction of agency cost, starting at 4000 US dollars per month with no hidden fees. Two package cards sit side by side at desktop and stack below 900px, each with a 1px hairline border, 32px padding, and square corners.

The first card is labelled Standard.PKG in mono, shows a struck-through former price line reading 4000 US dollars, then the current price 3500 US dollars per month at 48px condensed, then the line One request at a time, first come first served. Its feature list, each item with a small square marker, reads: 1 request at a time; Average 72 hour delivery; Unlimited stock photos and video; Unlimited revisions; Unlimited brands; Invite your whole team; Pause or cancel anytime. A full-width rectangular button reads Get started with Standard with a north-east arrow.

The second card is labelled Pro.PKG with a Popular tag in a small bordered chip, price 6500 US dollars per month, line Double the requests, for brands ready to go from zero to one and beyond. Its list reads: 2 requests at a time; Average 72 hour delivery; Site build included; Unlimited stock photos and video; Unlimited revisions; Invite your whole team; Pause or cancel anytime. Its button reads Get started with Pro. Under the cards, two text links read About Dept Nine and Terms of Service, each with an arrow. A closing mono paragraph in uppercase explains choosing Standard for a steady partner and Pro for a faster roadmap. Hovering a card brightens its border from hairline to #d9d9d9 over 300ms ease, and its button background fills over 350ms ease.

## §7 Brand sprint and footer

A marquee row repeating Brand Sprint with circle separators introduces the sprint block. A lead paragraph explains a complete creative foundation in four weeks, from strategy and identity to guidelines. One wide card follows, labelled Brand Sprint, price From 12000 US dollars, with a two-column checklist of twelve deliverables: Logo; Logo animation; Colour palette; Typography; Supergraphics; Brand elements; Business cards and collateral; Merch and shirts; Landing page design; Presentation templates; Brand guidelines; Launch support. Each item has a square marker. A button reads Get started with Brand Sprint. A closing mono uppercase paragraph describes moving from strategy to identity to practical assets.

The footer is stark: a mono block with the fictional legal line Dept Nine Studio Limited, a fictional registration line, and a fictional address written as 14 Meridian Row, North Vale, followed by a time-zone line reading GMT plus two hours. Link columns hold LinkedIn, Instagram, and X as text links with arrows, plus Get in Touch, Terms of Service, and Privacy Policy. Write to desk@deptnine.example for a start date appears above the columns, phrased so the address is never sentence-final. The footer bottom carries the copyright line with the fictional name and year. No social icons, only text links, matching the departmental voice.

## §8A Motion Table

Sources are labelled honestly. CDP rendered means the timing was observed starting in a real browser session. CSS measured means the value was read from stylesheet declarations. JS literal means a duration or easing read from script code, where scripted animation runs on requestAnimationFrame and therefore does not appear as a browser animation event. Rendered easing matched declared easing in every captured case. Two 100ms loading-indicator transitions are framework artefacts and are excluded from this table and from the build. The captured session was thin on scripted reveals because they run outside the animation timeline, so scripted rows are labelled JS literal rather than overstated.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Grain overlay transform | translate3d steps through nine offset positions, for example 0,9rem then negative 1rem,negative 4rem then negative 8rem,2rem | 500ms, delay 0ms, infinite | steps(1) | Fixed overlay, pointer-events none | Plain CSS keyframes | Grain still | CDP rendered |
| 2 | Page load | Scanlines background position | 0 50 percent shifting in fine steps | 1000ms, delay 0ms, infinite | steps(60) | Fixed overlay | Plain CSS keyframes | Still | CDP rendered |
| 3 | Page load | Travelling scanline transform | translate3d 0,110vh,0 to 0,negative 200vh,0 | 8000ms, delay 0ms, infinite | linear | Fixed overlay | Plain CSS keyframes | Hidden | CDP rendered |
| 4 | Page load and dismiss | Top overlay opacity | 0 to 1, then 1 to 0 | 300ms, delay 0ms | ease | Strip leaves layout after fade | Plain CSS | Instant | CDP rendered |
| 5 | Page load | Hero marquee translateX | 0 to negative 50 percent of track | 20000ms, delay 0ms, infinite | linear | Row clipped, no page scroll | Plain CSS keyframes, or a scripted tween | Static first phrase | JS literal |
| 6 | Hover | Work placeholder artwork scale | 1 to 1.03 | 700ms, delay 0ms | cubic-bezier(0.19,1,0.22,1) | None | Plain CSS | No scale | CSS measured |
| 7 | Scroll entry | Benefit row opacity and transform | Opacity 0 to 1, translateY 24px to 0 | Opacity 420ms, transform 420ms, stagger 80ms | cubic-bezier(0.19,1,0.22,1) for opacity, ease for transform | Triggered once at 15 percent visibility | Scripted reveal library, free alternative IntersectionObserver plus CSS | Visible immediately | CSS measured |
| 8 | Scroll entry | Section label opacity | 0 to 1 | 500ms, delay 0ms | cubic-bezier(0.19,1,0.22,1) | Triggered once | IntersectionObserver | Visible immediately | CSS measured |
| 9 | Hover | Button background | Transparent to #d9d9d9 | 350ms, delay 0ms | ease | None | Plain CSS | Instant | CSS measured |
| 10 | Hover | Navigation link colour | #bababa to #d9d9d9 | 100ms, delay 0ms | ease | Header sticky | Plain CSS | Instant | CSS measured |
| 11 | Hover | Card border colour | Hairline to #d9d9d9 | 300ms, delay 0ms | ease | None | Plain CSS | Instant | CSS measured |
| 12 | Hover | Work caption opacity and colour | #bababa to #d9d9d9 | 250ms, delay 0ms | ease | None | Plain CSS | Instant | CSS measured |
| 13 | Menu open | Mobile menu panel opacity | 0 to 1 | 300ms, delay 0ms | ease | Body scroll locked | Plain CSS | Instant | CSS measured |
| 14 | Menu open | Menu link rise | translateY 32px to 0 with opacity | 600ms, stagger 60ms | expo.out | None | Scripted tween library, free alternative WAAPI | Visible immediately | JS literal |
| 15 | Journal-style overlay close | Circular reveal scale | Scale 0 to 1 | 700ms, delay 250ms, fill backwards | cubic-bezier(0.19,1,0.22,1) | Overlay only | Plain CSS keyframes | Instant | CSS measured |
| 16 | Overlay article swap | Article slot opacity | 0 to 1 | 350ms, delay 0ms | power1.out | None | Scripted tween, free alternative WAAPI | Instant | JS literal |
| 17 | Overlay exit | Overlay opacity | 1 to 0 | 850ms, delay 0ms | expo.inOut | None | Scripted tween, free alternative WAAPI | Instant | JS literal |
| 18 | Scroll entry | Headline line reveal | translateY 100 percent to 0 inside a clipped line | 1000ms, stagger 90ms | expo.out | Triggered once | Scripted tween with split lines, free alternative CSS clip plus transition | Visible immediately | JS literal |
| 19 | Scroll | Smooth scrolling glide | Native position eased toward target | Continuous, lerp based | Linear interpolation | Whole page, disabled for keyboard jumps | Smooth-scroll library, free alternative native scrolling | Native scrolling only | JS literal |
| 20 | Hover | Header link padding shift | Padding-left 0 to 8px | 300ms, delay 0ms | ease | None | Plain CSS | No shift | CSS measured |

General motion rules: the signature easing is cubic-bezier(0.19,1,0.22,1) for large movements at 420ms to 700ms, plain ease for small colour and opacity changes at 100ms to 350ms, steps easing for film artefacts, and expo.out as the dominant scripted easing, with power2.out for secondary reveals and expo.inOut reserved for the long 850ms overlay exit. Scripted durations cluster at 200ms, 400ms, 500ms, and 1000ms. Ambient loops are the 500ms grain, 1000ms scanlines, 8000ms travelling scanline, and the marquees. Nothing bounces and nothing springs.

## Responsive

Breakpoints are 600px and 1300px, matching the measured stylesheet, with a practical stacking point at 900px for the pricing cards. Below 600px: side padding 20px, marquee headline 78px at 390px wide through the clamp in section 1, body text 16px, works grid one column, benefit rows stack with the number above the text, pricing cards stack, sprint checklist one column, and footer columns stack. Between 600px and 1299px: works grid two columns, navigation collapsed to the Menu button with its red dot, pricing cards side by side from 900px. From 1300px: full navigation, works grid three columns, content column to 1600px. At 390px wide there must be no horizontal page scrolling; marquee rows clip internally, the welcome notice wraps, and long package names break cleanly. The captured reference showed sideways overflow at mobile width; this replica must fix that with overflow hidden on every marquee row and on the page root, while keeping the 78px headline size. Touch targets are at least 44px tall, and the hold-to-skim gesture must not trigger on touch scrolling.

## What does not exist

No case-study pages, no journal index, no about page, no booking calendar, no contact form, no newsletter form, no chat widget, no cookie banner, no client logo wall, no testimonial carousel, no pricing toggle, no currency switcher, no dark and light theme toggle, and no search. The hero film is a placeholder box, not a playing video, and the grain and scanline overlays are decoration that can be removed without losing content. The mobile menu and the top overlay strip are the only overlays.

## Build

Build as a single page with four script modules: marquee and overlay control, scroll reveals, menu control, and the hold-to-skim gesture. Use CSS custom properties for the palette and for the close-reveal delay of 250ms. Marquee tracks are duplicated once and marked aria-hidden, with a visually hidden static phrase for screen readers. Grain and scanline overlays are fixed, pointer-events none, and sit below the header. Reveal elements start visible in markup and are hidden only by script once it runs, so no-JavaScript visitors still read everything. Prices are plain text in words. The menu traps focus while open, closes on Escape, and returns focus to the Menu button. Placeholder boxes carry role img and an aria-label naming the intended shot.

## Verify

Check these points before calling the build done. One, the grain steps every 500ms, scanlines step over 1000ms, and the travelling scanline crosses in 8000ms linear, all stopping under reduced motion. Two, the top overlay fades in 300ms ease and dismisses cleanly. Three, marquee headlines measure about 230px at 1920px wide and 78px at 390px wide, with no horizontal page scroll at either width. Four, benefit rows reveal with 420ms paired timing and 80ms stagger, once only. Five, work placeholders scale to 1.03 over 700ms cubic-bezier(0.19,1,0.22,1) on hover. Six, both package cards show prices only in words, the Popular chip sits on the second card, and buttons fill over 350ms ease. Seven, the sprint checklist shows twelve items in two columns at desktop and one column on mobile. Eight, no real studio, client, person, or place name appears, and the only email address uses an example domain mid-sentence. Nine, keyboard-only use reaches every link and button with a visible focus outline, and the menu closes on Escape. Ten, with script disabled, all copy, prices, and placeholders remain readable.
