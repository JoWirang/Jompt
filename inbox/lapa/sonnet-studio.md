---
title: Verdant Verse — Handcrafted Brand Design Studio
sourceUrl: https://musestudio.uk/
siteType: Agency & Studio
author: agot
tags: branding, editorial, serif, marquee, studio
---

# Verdant Verse — Handcrafted Brand Design Studio

## Role

You are a senior front-end engineer and brand designer building a single-page marketing site for Verdant Verse, a fictional independent brand design studio. You reproduce the layout rhythm, typography, colour blocking, and motion timing specified below with entirely fictional copy, fictional client names, and labelled placeholder media. You do not copy any real studio name, client name, testimonial, logo, photograph, or social handle.

## Goal

Build one long, warm, editorial homepage that sells handcrafted brand identity packages to small creative businesses. The page opens with a pale sage hero and an oversized serif headline, explains a four-step working process, runs a repeating serif marquee band, presents three service packages, shows a client gallery, prints three short love-note testimonials, and closes with a dark brown footer carrying one enormous wordmark line. Every block fades or slides up as it enters the viewport, images fade in over 600ms, and the whole page feels like printed stationery: cream paper, deep brown ink, sage green fields, and one coral-red accent used sparingly.

## Rules

- Use fictional copy only. Every headline, paragraph, package name, testimonial, and client label in this specification is invented; keep that spirit and invent fresh equivalents rather than importing real-world text.
- Use labelled placeholder media everywhere a photograph or illustration would sit. Each placeholder is a flat colour field with a centred caption such as Placeholder image: studio desk with printed proofs, plus its aspect ratio. Never hotlink a real image and never reproduce a real logo or portrait.
- Keep the palette to the hex values in section 1. Do not introduce gradients except the marquee edge fade mask described in section 5.
- Headings are a high-contrast serif with tight letter spacing; body copy is an uppercase mono with wide tracking. Never set body paragraphs in the serif and never set headlines in the mono.
- Motion is scroll-triggered and gentle: 800ms ease fades and slide-ups with small stagger delays, 600ms image fades, 100ms linear button colour swaps. No bouncing, no parallax zoom, no autoplaying video, and no carousel autoplay.
- Respect prefers-reduced-motion: reduce by removing transforms, marquee travel, and stagger delays while keeping content fully visible.
- The layout must work at 1920px, 1440px, 1024px, 768px, and 390px widths with no horizontal overflow. The mobile pass measured a 60.7px hero headline and a 5673px tall document at 390 by 844px.
- Interactive elements are real links and buttons with visible focus states. The enquiry call to action scrolls to the footer contact block; it does not open a modal, a chat widget, or a payment flow.
- Do not add pricing figures, currency symbols, booking calendars, login forms, search, or a shop. Packages are described by contents only.

# Replica Specification

## §1 Palette and type

Measured palette, converted from the source custom properties and stylesheet census:

- Paper cream, the page ground: #dee6bf is the pale sage-cream used for light sections; pair it with deep brown ink #533724.
- Deep brown ink: #533724 for headlines, body text, rules, and the footer field. On the footer, text flips to #dee6bf.
- Accent wash: #d8e6f0, a pale blue-grey derived from the accent token, used for one bright section band and hover fills.
- Pure white #ffffff for card surfaces inside cream sections and for gallery placeholder fields.
- Soft grey #f6f6f6 and hairline #e7e7e7 for card borders and dividers; mid grey #a9a9a9 for captions; charcoal #272727 for small interface labels.
- Coral red #f0523d appears only as a tiny accent: asterisk marks, the enquiry pill dot, and one underline stroke. Never use it as a section background.
- Button hover wash #d2deea, measured from the custom stylesheet hover rule.

Typography:

- Display serif: Instrument Serif, weight 400, letter-spacing -0.06em, line-height 1.1. Free alternative: Playfair Display or Fraunces from a public font library, same weight and tracking.
- Body mono: PT Mono, weight 400, text-transform uppercase, letter-spacing 0.1em, line-height 1.3. Free alternative: IBM Plex Mono or Space Mono.
- Secondary sans for tiny interface labels only: Montserrat, weight 400 to 600. Free alternative: Inter.
- Hero headline: clamp from 60.7px at 390px viewport to about 118px at 1440px, serif, sentence case, two to three lines, max-width 12ch.
- Section headlines: 64px desktop, 44px tablet, 36px mobile, serif, letter-spacing -0.04em.
- Package names: 40px serif. Testimonial quotes: 28px serif, line-height 1.25, not uppercase.
- Body copy: 13px to 15px mono uppercase, line-height 1.6 for paragraphs so the tracking stays readable.
- Eyebrow labels: 11px mono uppercase, letter-spacing 0.18em, coral asterisk before the text.

Spacing and shape:

- Page side padding: 6 percent of viewport width, minimum 20px, maximum 120px.
- Section vertical padding: 120px desktop, 80px tablet, 56px mobile.
- Cards have 0px corner radius; the design is square-cornered except for pill buttons at 999px radius.
- Hairline rules are 1px solid #533724 at 25 percent opacity, full content width.
- Buttons: pill, 18px vertical padding, 36px horizontal padding, 1px solid #533724 border, transparent fill, mono uppercase 13px label with a coral dot or asterisk.

## §2 Header and hero

Header: a fixed top bar, transparent over the hero, 72px tall on desktop and 60px on mobile. Left: the fictional wordmark Verdant Verse in 20px serif with a coral asterisk. Centre or right: five mono uppercase links labelled Home, Services, Enquire, About, Clients, Creations at 12px with 32px gaps. Far right: an enquiry pill reading Enquire today with a sparkle glyph on both sides. On mobile the links collapse behind a Menu button that opens a full-height cream panel with 40px serif links stacked at 16px gaps and a Close button at the top right; the panel itself fades in over 300ms ease.

Hero section, light sage-cream #dee6bf field: an eyebrow line reading Unique, hand-crafted, in 13px mono, then the headline Creative, intentional brand design studio set in the serif across three lines with the word intentional italicised. Below, a two-column row: left column a paragraph in mono uppercase, maximum 46ch, explaining that the studio collaborates with passionate founders to bring ideas to life and specialises in timeless, one-of-a-kind branding with meaning in every decision; right column a labelled placeholder image, aspect ratio 4 by 5, caption Placeholder image: printed brand proofs fanned on a desk. Under the paragraph sits the enquiry pill button. A thin hairline rule closes the section. The hero content reveals with the standard 800ms slide-up and stagger delays between 61ms and 300ms.

## §3 How it works

White #ffffff section. Eyebrow: How it works. Four numbered steps in a four-column grid on desktop, two columns at 768px, one column on mobile, each column separated by a vertical hairline. Steps, all fictional: 01 Enquire — after reading the services, send the enquiry form with as much detail as possible; the more detail, the merrier. 02 Proposal — the studio replies with a project proposal outlining scope, timeline, and process. 03 Onboarding — once the proposal is approved, a contract secures the project and discovery research begins. 04 Design — research and mood gathering produce two creative directions to choose from, followed by the first identity concepts. Step numbers are 14px mono in coral; step titles are 28px serif; step copy is 13px mono uppercase at line-height 1.6. Each column slides up 800ms ease with delays stepping roughly 55ms apart.

## §4 Marquee band

A full-bleed band on the accent wash #d8e6f0 carrying a repeating horizontal marquee of short serif phrases separated by coral asterisks. Fictional phrases: Why blend in, Born to stand out, Give your brand some love, From first sketch to full identity, Dreams made visible, And everything in between, The Verdant way, Authentic and consistent, Let us bring your vision to life. Type size is 3.3rem on desktop and 4rem in the large variant, item spacing 1.9em, and the track is masked with a linear gradient fade at both edges: transparent at 0 percent, solid at 15 percent, solid at 85 percent, transparent at 100 percent. The track loops seamlessly by duplicating the phrase list twice and translating from 0 to -50 percent. Measured source values give font-size factor 3.3, spacing 1.9em, and the fade mask; the travel duration was not exposed as a CSS animation event, so implement a 30000ms linear infinite loop and label it as an implementation choice, not a measured value. Pause the marquee on hover and stop it entirely under reduced motion, showing the first phrases statically.

## §5 Service packages

Cream #dee6bf section. Eyebrow: Packages. Three cards in a row on desktop, stacked on mobile, each white #ffffff with a 1px #e7e7e7 border, 40px padding, and a labelled placeholder image at the top with aspect ratio 4 by 3. Card one, Sprout: all the basics to start with a cohesive foundation, from a logo suite to typography and a custom colour palette. Card two, Essentials: a step up, with custom illustrations and a full brand guidelines document. Card three, Social: full branding plus feed and story templates for an impactful social presence. Under the cards, a centred mono line asks Looking for more detail, followed by a pill button reading See our services. Card titles are 40px serif; card copy is 13px mono uppercase. Cards slide up 800ms ease with stagger delays near 316ms, 350ms, and 383ms, matching the measured delay ladder.

## §6 Client gallery

White section. Eyebrow: Explore our clients. A gallery reel of six labelled placeholder images in a horizontal strip on desktop, each 420px wide with aspect ratio 3 by 4, captions such as Placeholder image: coffee bag packaging, Placeholder image: clinic appointment cards, Placeholder image: bakery signage, Placeholder image: candle labels, Placeholder image: studio stationery, Placeholder image: market stall banner. Images fade in with the measured image-fade-in animation: opacity 0 to 1 over 600ms. On mobile the strip becomes a two-column grid. Left and right arrow buttons, 48px circles with 1px brown borders, scroll the strip by one card; the arrows themselves reveal with an 800ms slide-up at delays near 439ms and 444ms, and their hover state transitions over 300ms ease. No autoplay and no lightbox.

## §7 Love notes and footer

Love notes section on cream: a repeated serif heading Love Notes appears three times in a row as a decorative triptych at 64px, then three testimonial cards. Fictional testimonials: a coffee roaster who gets giddy every time the new branding goes on a bag; a clinician who chose the studio over a local designer and praises the communication; a wellness practitioner who found the rebrand process clear from the first call. Each card shows the quote in 28px serif, then a fictional client name and trade in 12px mono. Cards fade in 800ms ease.

Closing call to action: a bright band with the serif line Got a question, a mono paragraph inviting a message through the studio social profile, and a pill button reading Message us.

Footer on deep brown #533724 with cream #dee6bf text: top row with three mono link columns labelled Services, About, Enquire and a Creations link; a line reading Everything your branding should be in 13px mono; then one enormous serif wordmark Verdant Verse spanning the full width at about 11vw, letter-spacing -0.04em; bottom row with a fictional copyright line and the words All rights reserved. Footer blocks fade in with the same 800ms ease reveal.

## §8A Motion Table

Evidence labels: CDP means a rendered animation event captured from the live page; CSS means a measured stylesheet declaration; JS means a script literal. CDP outranks CSS, which outranks JS. The standard capture recorded 162 animation events; excluding two video-player spinner artefacts and fourteen hideContent anti-flash holds leaves 146 genuine events, dominated by 800ms ease opacity and transform transitions.

| # | Trigger | Element | From to | Duration and delay | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Evidence |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Block enters viewport | Headlines, cards, buttons with slide reveal | opacity 0 and translateY(30 percent) to opacity 1 and translateY(0) | 800ms, delays 61ms to 594ms in roughly 5.6ms ladder steps | ease | IntersectionObserver threshold near 0.15, once only | Native CSS transitions plus IntersectionObserver; free alternative is the same native approach, no library needed | No transform, opacity 1 immediately | CDP 42 transform and 71 opacity events at 800ms ease; CSS preSlide opacity 0 translate(0,30 percent) |
| 2 | Block enters viewport | Paragraphs and labels with fade reveal | opacity 0 to opacity 1 | 800ms, delays 100ms to 594ms | ease | Same observer, once only | Native CSS transition; free alternative identical | Opacity 1 immediately | CDP opacity 800ms ease; CSS preFade opacity 0 |
| 3 | Image loads or enters viewport | Gallery and placeholder images | opacity 0 to opacity 1 | 600ms, delay 0ms | linear as rendered; stylesheet declares cubic-bezier(0.4,0,0.2,1) | Fires on load, repeats when reel items re-enter | CSS keyframe image-fade-in; free alternative native keyframes | No fade, image visible | CDP 18 image-fade-in events 600ms; CSS image-fade-in 600ms cubic-bezier(.4,0,.2,1) forwards |
| 4 | Image finishes loading | Thumbnail images | opacity 0 to opacity 1 | 1000ms, delay 0ms | ease | Load-triggered, not scroll | CSS opacity transition 1s ease; free alternative identical | Instant | CDP 4 opacity events 1000ms ease; CSS opacity 1s ease |
| 5 | Hover or focus | Secondary pill button | background-color and color swap toward #d2deea wash | 100ms, delay 0ms; an interrupted 66.7ms partial was also captured | linear | None | CSS transition background-color .1s linear, color .1s linear; free alternative identical | Instant colour swap | CDP background-color and color 100ms linear; CSS custom hover rule |
| 6 | Carousel initialises and arrows hover | Gallery arrow buttons | opacity and transform settle; hover emphasis | 300ms, delay 0ms for the settle; reveal uses row 1 timing | ease | None | CSS transition; free alternative identical | Instant | CDP transform and opacity 300ms ease on both arrows |
| 7 | Page load | Video placeholder overlay pseudo-element | opacity toggle | 400ms, delay 0ms | ease-in-out | None | CSS transition opacity .4s ease-in-out; free alternative identical | Instant | CDP 2 opacity events 400ms ease-in-out; CSS native-video player before rule |
| 8 | Continuous | Marquee track | translateX(0) to translateX(-50 percent), duplicated content | 30000ms implementation choice, infinite | linear | None; pause on hover | CSS keyframes; free alternative native keyframes | Static, no travel | CSS marquee font-size factor 3.3, spacing 1.9em, fade mask; duration not measured, labelled as choice |
| 9 | Hover | Text links with underline | background-size underline sweep | 600ms colour, 300ms background-size | cubic-bezier(0.19,1,0.22,1) | None | CSS transition; free alternative identical | Instant underline | CSS color .6s and background-size .3s cubic-bezier(.19,1,.22,1) |
| 10 | Accordion toggle, if used | Plus and arrow icons | rotate 0deg to 45deg or 180deg | 250ms, delay 0ms | ease as written, timing keyword omitted in source | None | CSS transition transform .25s; free alternative identical | Instant rotation | CSS accordion icon transform .25s |
| 11 | Hover | Social icon wrappers | fill, background-color, opacity | 170ms, delay 0ms | ease-in-out | None | CSS transition; free alternative identical | Instant | CSS fill .17s ease-in-out and background-color .17s ease-in-out |
| 12 | Focus | Form field, if an enquiry field is added | background wash in | 100ms, delay 0ms | ease-in | None | CSS transition background .1s ease-in; free alternative identical | Instant | CSS field focus background .1s ease-in |

Excluded artefacts, recorded honestly and not to be rebuilt: two video-player loading spinner animations at 2000ms and 1500ms linear, and fourteen hideContent 2000ms linear holds that keep sections hidden during first paint. The homepage contains no video element and no embedded player in the served markup; the video component styles exist in the bundle but no playable media is part of this page, so the replica has no video either. Script literals in the bundle include generic durations of 0.2s, 0.25s, 0.28s, 0.3s, 0.35s, 0.5s, 0.6s, and 0.75s and easing curves such as cubic-bezier(0.19,1,0.22,1); these are platform defaults, labelled JS, and they do not override the CDP values above.

## Responsive

Breakpoints measured in the stylesheet: 767px and 768px form the main mobile boundary, with 432px and 433px as a small-phone boundary and a 700px rule for one component. At or below 767px: header links collapse to the Menu button; hero stacks with the placeholder image after the paragraph; process steps and package cards stack in one column; gallery becomes a two-column grid; marquee type stays large and crops at the edges; footer wordmark scales with viewport width. The 390 by 844px mobile pass showed no horizontal overflow, scroll width equal to the 390px inner width, hero headline 60.7px, document height 5673px. Touch targets are at least 44px tall. Images keep their aspect ratios and never exceed the content width.

## What does not exist

No video hero, no embedded player, no audio, no pricing table, no currency figures, no checkout, no account login, no search box, no blog feed, no newsletter modal, no chat widget, no cookie banner in the replica, no cursor follower, no page-transition overlay, and no dark-mode toggle. Testimonials are static text, not a rotating carousel. The marquee is the only continuously moving element.

## Build

Build a single static page with semantic header, main, section, and footer elements. Use one stylesheet with custom properties for the palette: --ink #533724, --paper #dee6bf, --wash #d8e6f0, --white #ffffff, --coral #f0523d, --hover #d2deea. Load Instrument Serif, PT Mono, and Montserrat or their free alternatives with font-display swap. Implement reveals with an IntersectionObserver that adds a visible class; the hidden state is opacity 0 plus translateY(30 percent) for slide items and opacity 0 for fade items, transitioning over 800ms ease with per-element transition-delay set from a data attribute in the 61ms to 594ms ladder. Images use a 600ms image-fade-in keyframe. The marquee duplicates its phrase list in markup with aria-hidden on the copy. All placeholder media are divs with role img, an aria-label, a flat field colour, and a visible caption. Keep JavaScript under a few kilobytes: observer, mobile menu toggle, gallery arrow scrolling, and marquee pause on hover.

## Verify

Check at 1920px, 1440px, 1024px, 768px, and 390px that nothing overflows horizontally and the hero headline measures about 60.7px at 390px. Scroll the full page and confirm every block reveals once with an 800ms ease fade or slide-up and small stagger delays, images fade over 600ms, and the button hover swap completes in 100ms linear. Confirm the marquee loops seamlessly, pauses on hover, and stops under prefers-reduced-motion, with all content visible when motion is reduced or JavaScript is disabled. Confirm no real names, logos, photographs, prices, or currency symbols appear anywhere, every image is a labelled placeholder, focus states are visible on all links and buttons, and the footer wordmark spans the full width without clipping.
