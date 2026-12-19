---
title: Brinecurrent
sourceUrl: https://waverunmedia.com/
siteType: Agency & Studio
author: agot
tags: media agency, video hero, sports culture, dark editorial, scroll animation
---

# Brinecurrent

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for a fictional media agency. You work from measured evidence only: every duration, delay, stagger and easing below is labelled with its source, and anything that was not observed is written as not recorded rather than invented. You reproduce layout, rhythm and behaviour closely while every name, person, partner, story title, place and line of copy is fictional.

## Goal

Build the homepage of Brinecurrent, a media agency that films real stories across sport, culture, property, wellbeing and business. The page opens on a black intro that gives way to a full-viewport moving hero, then moves through a story-card rail, a partner wordmark row, a vision statement, a sticky expanding image slider, social cards, a closing call to action and a footer. A visitor should feel constant forward motion: headlines rise word by word out of blur, sections fade and unblur as they enter, menu items cascade in, and slider panels widen and sharpen as the page scrolls. There is no shop, no pricing and no account system; the only conversion route is a contact form reached from the navigation and the closing call to action.

## Rules

- One homepage, plus simple linked About, Contact, Privacy and Terms pages that reuse the same header and footer. The homepage carries exactly one h1.
- All brand names, people, partners, story titles, places and copy are fictional, exactly as written in this specification. Do not substitute real organisations, leagues, athletes or publications.
- Every photograph and moving image is a labelled placeholder box with a descriptive caption inside it, for example a dark rectangle labelled "Placeholder: athlete leaping in front of a striped shutter". Never hotlink stock imagery and never draw a recognisable person.
- No prices, no currency amounts, no cart, no checkout, no search, no sign-in and no cookie banner anywhere on the site.
- Contact details appear only as the fictional address hello@brinecurrent.example written mid-sentence in the legal pages, and it is not a mailto link. Show no telephone number and no postal address; the legal pages say only that the agency is based in the fictional state of Caldera.
- Motion must match the measured values in the motion table. Where a row says not recorded, build the state change without inventing a timing and note the gap in a code comment.
- Respect prefers-reduced-motion and the in-page behaviour described in the motion section: scroll reveals become instant and fully opaque, with no blur, clipping or translation.
- Keep the page usable with a keyboard: the dropdown opens on focus as well as hover, the hamburger is a real button with an expanded state, and focus outlines are never removed.
- Use semantic landmarks, alt text on every placeholder, and a logical heading order with one h1 and section headings as h2.

# Replica Specification

## §1 Palette and type

Measured palette, taken from the served stylesheets. Near-black ink #181818 is the dominant dark surface and the intro screen colour. Pure white #ffffff carries text on dark sections and the light section background. Violet #9c7ff9 is the signature accent, used for highlights, hover states and small graphic marks. Warm amber #ffb859 is the secondary accent for badges and call-to-action details. Supporting neutrals are slate #32373c for secondary text on light ground, muted blue-grey #6c6c89 for captions, pale sand #ded0bd for warm panel fills, and signal red #dc3232 reserved for form error text only. Pure black #000000 appears in the hero overlay gradient. Do not introduce additional hues; tints are made by overlaying white or black at low opacity on these values.

Type is a single geometric humanist sans throughout, in the spirit of a free grotesque such as Inter or Public Sans; load one family with weights 400, 500 and 700 and use it for everything, including labels and buttons. The hero h1 is lowercase, weight 700, about 96px on desktop with tight line height near 1.0 and slight negative letter spacing, scaling down to a measured 50px at a 390px-wide viewport. Section headings sit near 56px to 72px, weight 700, often lowercase or sentence case. Body copy is 18px to 20px with line height 1.5. Eyebrow labels and partner wordmarks are uppercase, 12px to 14px, letter spacing about 0.12em. Buttons are 16px, weight 500, sentence case, with a small arrow glyph after the label.

Spacing follows an 8px base. Sections breathe with 120px to 160px of vertical padding on desktop and 64px on mobile. Content max width is about 1440px with 40px side gutters on desktop and 20px on mobile. Cards use 16px to 24px corner radius; pills and buttons are fully rounded. Hairlines are 1px white at 16 percent opacity on dark ground and 1px #181818 at 12 percent opacity on light ground.

## §2 Header and navigation

A fixed header overlays the hero, transparent at the top, with the wordmark "Brinecurrent" at the left and navigation at the right: Home, About, Partners with a dropdown caret, and Contact. A hamburger button is visible even on desktop and opens a fullscreen menu. A small vertical nominee badge sits at the right edge of the viewport, reading "W. Nominee" rotated ninety degrees; it is decorative and not a link. On scroll the header gains a solid dark background and can hide while scrolling down and return on scroll up; the rendered capture shows the header transitioning background colour and transform over 300ms with ease when its hidden and desktop-open states change.

The Partners dropdown opens on hover and on keyboard focus. It is a dark panel listing five fictional partners: Northpier Advisors, Signalhouse Television, Studio Velmont, Dr. Selin Approved and the fictional Continental Basketball League. Items cascade in with the stagger measured in the motion table; at first paint the panel may look almost illegibly dark mid-animation before settling to full contrast, which is expected behaviour and should be preserved by animating opacity and translation together rather than snapping. Each partner item links outward to a fictional address such as partners.brinecurrent.example written as an ordinary link target, and the panel closes when focus or the pointer leaves.

The fullscreen menu, opened from the hamburger, covers the viewport in near-black #181818 with oversized navigation links cascading in, the logo link fading in late, and the hamburger bars morphing into a close cross. Closing reverses the cascade. The menu traps focus while open and returns focus to the hamburger on close.

## §3 Hero and intro

On first load and on every reload the intro replays: the viewport is solid black, then the hero media fades and scales in while the headline rises. The hero is a full-viewport moving image, represented here by a labelled placeholder panel reading "Placeholder: looping hero film, athletes and city movement, muted, no audio". Behind the text, the placeholder cycles through three described frames in the original: legs leaping before a striped shutter, a basketball dunk, and hands meeting over a table. In the replica, crossfade three labelled placeholder frames on a slow loop or show one static labelled frame with a subtle scale; do not fetch real footage. A dark gradient overlay from #000000 at 55 percent opacity at the bottom to transparent at the top keeps text legible.

The h1 reads "where culture moves" in lowercase, split into words that rise from below with blur clearing, as measured in the motion table. Beneath it, the subhead reads "Brinecurrent follows the people whose stories shift markets and remake culture." A pill button labelled "Explore our work" with an arrow sits below the subhead and scrolls to the story rail. The hero text block is left aligned, anchored toward the lower third of the viewport. Nothing in the hero autoplays sound, and there is no play or pause control.

## §4 Stories that move

A dark section headed "Stories That Move" presents four story cards in a row on desktop, each a tall portrait placeholder with a title and a featured name beneath. The fictional cards are: "Heels on the Hardwood" featuring Saskia Lindqvist; "The Ninety-Second Pitch" featuring Ilya Petrov; "Rivals at the Garden" featuring Darius Northpier; and "Tea Break, Official Video" featuring the fictional artist Juno Velmont. Each card links outward to a fictional viewing address. Hovering a card produces no overlay, no play button and no scale change; that absence was tested live and must be preserved, even though unused styles for a play badge exist in the original stylesheets. Cards enter with the scroll reveal described in the motion table, staggered left to right.

## §5 Partner wordmarks

Directly under the story rail, a single row of five partner wordmarks in muted white: NORTHPIER, SIGNALHOUSE, CONTINENTAL LEAGUE, DR. SELIN and VELMONT. They are set in the uppercase label style, evenly spaced, wrapping to two rows on narrow screens. They are plain text wordmarks, not images, and each is a link matching the dropdown destinations. No logos are drawn and no real organisation is named.

## §6 Vision statement

A light section headed "The vision behind the current" carries a large statement paragraph: "We believe in the power of real voices to shape how the world sees itself. From the court to the boardroom, we follow people whose work moves a room, a market and a neighbourhood." A line link labelled "About Brinecurrent" with an animated underline sits below; its text and line slide in opposite directions on hover over 400ms with cubic-bezier(.2,1,.8,1). The About page it leads to carries one h1, "The vision behind the current", a founder paragraph describing Darius Northpier as a former professional basketball player drafted in the second round of a fictional 1996 draft who has spent eighteen years in business, then "What we do" and "What makes us different" sections, and a closing line "Let us build something that moves." All of that copy is fictional and no real league, team or draft is named.

## §7 People slider

A dark section headed "Moving with the people" with the line "Where creativity meets movement, and every current finds its level. #Brinecurrent" contains a horizontal slider of five tall image placeholders labelled with scenes of crowds, training, street style, studio work and celebration. There are no previous or next buttons anywhere in this section. The slider is scroll driven and sticky: as the visitor scrolls through the section, panels widen, sharpen from blur, gain margin and slide horizontally, with the active panel widest and fully opaque and its neighbours narrower and dimmer. Rendered capture confirms transform, opacity, width, margin and filter all transitioning over 300ms with ease, repeatedly, as scroll position changes. Dragging was tested live and produced no clear change in image order, so do not add drag navigation; scrolling is the only input. On mobile the panels stack in a simple vertical list with the same reveal.

## §8 Social cards and closing call to action

A section headed "A Seamless Digital Current" shows three social cards labelled LinkedIn, Facebook and Instagram, each a dark panel with the platform name, a short fictional caption about a recent post, and an arrow. Each card links to a fictional post address on the matching platform domain pattern, written as an ordinary outbound link; they point to specific posts, not profile homepages, mirroring the original behaviour. Platform names are text only; draw no logos.

Below, a full-width cover call to action headed "Ready to move with us?" with a large pill button labelled "Let us talk" linking to the contact page. The heading, supporting line and button rise together out of blur with a 100ms stagger when the section enters, as measured in the motion table. The contact page carries one h1, "Let Us Create Movement Together", the line "Working Worldwide", and a form with required Name, required Email, optional Phone, a Message area, a terms checkbox with a link to the terms page, and a Send button. The form is not wired to any service in the replica; on submit it shows an inline confirmation message without sending anything. Validation and success behaviour of the original were not tested, so keep the replica behaviour simple and clearly local.

## §9 Footer and legal pages

The footer is near-black with a large "Get in touch" link to the contact page, small links to Privacy Policy and Terms of Use, and the line "Copyright 2026 Brinecurrent. All rights reserved." plus a credit line "Design by Studio Velmont". The copyright link, if linked, transitions colour over 200ms with easing not recorded. Privacy and Terms pages each carry one h1 matching their titles, a "Last updated" line, body copy stating the agency is based in the fictional state of Caldera, a short list of the information a contact form collects, and the sentence "Questions about this policy can be sent to hello@brinecurrent.example and will be answered within five working days." The address sits mid-sentence and is plain text, not a link. No postal address, telephone number or booking link appears anywhere.

## §8A Motion Table

Sources are labelled per row. Trust order: CDP rendered first, then CSS measured, then JS literal, then live observation. Unobserved behaviour is written as not recorded. The likely library for scroll and hero work is a GSAP-style tween engine with a scroll trigger plugin, plus a Swiper-style slider and a Lenis-style smooth scroller; free alternatives are the Web Animations API with IntersectionObserver, a hand-rolled scroll-linked panel slider, and native scrolling with CSS scroll behaviour. Every row must honour prefers-reduced-motion by removing translation, blur and clip, and by showing final states immediately.

| # | Movement | Trigger | Element and property, from to | Duration, delay, stagger | Easing | Scroll behaviour | Source |
|---|---|---|---|---|---|---|---|
| 1 | Intro black screen to hero | Page load and reload | Hero media placeholder, opacity 0 to 1, scale about 1.08 to 1, corner radius to 0 | 700ms, no delay recorded | power1 easeOut | None; replays on reload | JS literal, live |
| 2 | Hero headline words | After hero media starts | Each h1 word, translateY 100 percent to 0, blur 12px to 0, opacity 0 to 1 | Duration not recorded per word, stagger 100ms, starts 250ms into the hero tween | power1 easeOut | None | JS literal |
| 3 | Hero subhead and button | After headline | Hero fade elements, opacity 0 to 1, translateY 24px to 0 | 500ms, stagger 200ms | power1 easeOut | None | JS literal |
| 4 | Header state change | Scroll down and up, desktop menu state | Header, background colour and translateY between shown and hidden | 300ms, no delay | ease | Direction aware hide and return | CDP rendered |
| 5 | Navigation items on load | Page load | Menu items, opacity 0 to 1, translateY 12px to 0 | 200ms, delays 150ms, 300ms, 450ms, 600ms in order | ease-out | None | CDP rendered |
| 6 | Logo link on load | Page load, desktop menu state | Logo link, opacity, transform and filter to rest | 300ms, delay 500ms | ease-out | None | CDP rendered |
| 7 | Nav link hover | Hover and focus | Navigation anchor colour to violet #9c7ff9 | 200ms | ease | None | CSS measured |
| 8 | Dropdown caret | Partners hover or focus | Caret, rotate 0 to 180 degrees | 200ms hover state, 300ms active state | ease-out, then ease-in-out | None | CSS measured, live |
| 9 | Dropdown panel open | Partners hover or focus | Sub-menu, max-height 0 to full, opacity 0 to 1 | 500ms max-height, 300ms opacity | ease | None | CSS measured, live |
| 10 | Dropdown items cascade | Partners hover or focus | Each item, opacity 0 to 1, translateY 10px to 0 | 200ms, delays 150ms to 1500ms in 150ms steps for up to ten items; active state 300ms with the same delays | ease-out | None | CSS measured, live |
| 11 | Fullscreen menu open | Hamburger click | Navigation overlay, opacity and clip to full viewport | 200ms, delay 200ms | ease | Locks page scroll while open | CSS measured |
| 12 | Fullscreen menu items | Hamburger click | Menu items, opacity 0 to 1, translateY 16px to 0 | 250ms, delays 100ms to 1000ms in 100ms steps; desktop variant 200ms, delays 150ms to 1500ms in 150ms steps | ease-out | None | CSS measured |
| 13 | Fullscreen logo link | Hamburger click at desktop width | Logo link, opacity and transform to rest | 300ms, delay 500ms | ease-out | None | CSS measured, CDP rendered |
| 14 | Hamburger button and bars | Hover and click | Button state, then bars rotate and translate into a cross | Button 300ms with 100ms delay; bars 300ms | ease-in-out; bars cubic-bezier(.68,.85,.17,1) | None | CSS measured |
| 15 | Button colours | Hover and focus | Pill button background colour and text colour swap | 100ms each | ease | None | CSS measured |
| 16 | Button arrow | Hover and focus | Arrow container and arrow glyph, translateX 0 to 6px, filter shift | 300ms transform, 100ms filter | cubic-bezier(.04,.05,.12,1.52) overshoot; filter ease | None | CSS measured |
| 17 | Line link | Hover and focus | Link text and underline, translateX in opposite directions, line scaleX 0 to 1 | 400ms | cubic-bezier(.2,1,.8,1) | None | CSS measured |
| 18 | Section scroll reveal, generic | Section enters viewport | Reveal elements, opacity 0 to 1, translateY or translateX to 0, scale to 1, blur 20px to 0 | 400ms for single elements; 600ms for staggered groups | power1 easeOut | Scroll triggered once per element | JS literal, live |
| 19 | Staggered group reveal | Group enters viewport | Group children, opacity 0 to 1, blur 20px to 0, translateY 100 percent to 0 for cover call to action | 500ms, stagger 100ms; group variant 600ms with per-item stagger not recorded | power1 easeOut | Scroll triggered | JS literal |
| 20 | Clip fade-in family | Section enters viewport | Fade-in variants, clip inset from full to none, opacity to 1 | 1500ms, delay 1500ms | cubic-bezier(0.4,0,0,1) | Scroll triggered; disabled under reduced motion | CSS measured, live |
| 21 | Story card hover | Hover | Card, no visible change; no overlay and no play badge appears | Not recorded, because nothing moves | Not recorded | None | Live |
| 22 | People slider panels | Page scroll through sticky section | Each panel, transform, opacity, width, margin and filter between narrow dim and wide sharp states | 300ms per state change, repeated as scroll advances | ease | Sticky, scroll driven; no buttons, drag not recorded as effective | CDP rendered, live |
| 23 | Tabs style slider slide | Click or scroll into the tabbed slider block | Slide flex-grow, image and overlay opacity and transform | 300ms each | ease | Present in the original block set; use only if a tabbed block is added | CSS measured |
| 24 | Footer copyright link | Hover and focus | Link colour | 200ms | Not recorded | None | CSS measured |
| 25 | Smooth scrolling | Wheel and touch scroll | Whole page scroll position eased toward target | 1200ms duration parameter, lerp based | Library default | Smooth wheel on, touch sync off | JS literal |
| 26 | Magnetic social icons | Pointer move over footer social icon | Icon, translate toward pointer up to 7px for social icons and 20px for other sticky items, scale 1 to 1.2; return on leave | 300ms toward, 400ms return | power2 out toward, power3 out return | None | JS literal |
| 27 | Preloader panels | Page load, if a preloader is built | Stacked panels, translateY 0 to minus 110 percent in reverse order | 1000ms, stagger 80ms each | expo inOut within a power3 inOut timeline | None; the observed intro is the black hero fade in row 1 | JS literal |
| 28 | Slider engine speed | Any programmatic slide change | Slide track transform | 300ms speed parameter | Library default | Matches row 22 timing | JS literal |
| 29 | Contact form spinner | Form submit | Spinner rotation | 1000ms linear rotation in styles; submit never tested live, so behaviour not recorded | linear | None | CSS measured, not recorded live |
| 30 | Reduced motion | Operating system setting | All reveal, clip and slider motion removed; final states shown at once | Instant | None | Native scroll only | CSS measured |

Rows that exist in the original stylesheets but must not be built as visible motion: a video play badge fade of 200ms ease-out that never appeared on card hover, a header transition that produced no change on slow scroll in live testing beyond row 4, tab text slides whose elements are absent, a carousel slide transition with no controls, product image zoom with no shop, and a scroll-slider keyframe animation with no matching section. Mention none of these in the interface.

## Responsive

At 390px wide the hero h1 measures 50px, the page shows no horizontal overflow, and the full page height is about 5648px in the rendered capture. Below 1024px the inline navigation collapses behind the hamburger, story cards stack one per row, partner wordmarks wrap, the people slider becomes a vertical stack, and social cards stack. Between 480px and 1024px story cards may sit two per row. Section padding drops to 64px, gutters to 20px, and headings scale with viewport width while never dropping below 32px. The nominee badge hides on small screens so it never overlaps text. Touch targets stay at least 44px tall, the dropdown becomes part of the fullscreen menu on mobile, and hover-only effects gain focus and tap equivalents. Above 1921px content stays capped at the 1440px measure and centred.

## What does not exist

No shop, cart, checkout, pricing, currency amount, search, sign-in, account, booking system, telephone number, postal address, mailto link, cookie banner, accordion, tab set on the homepage, carousel previous or next control, slider drag navigation, story card hover overlay, play button on cards, audio, or real photography. No real league, team, athlete, partner, publication or place is named. The nominee badge is not a link. The contact form sends nothing. If a component is not described in this specification, do not invent it.

## Build

Build a static site with semantic HTML, one stylesheet and one script, or the same structure inside a component framework. Use CSS custom properties for the palette in section 1. Implement reveals with IntersectionObserver adding a visible class, or with a GSAP-style tween engine and scroll trigger plugin if available; the free alternative is the Web Animations API driven by the same observer. Implement the people slider as a sticky section whose scroll progress maps to panel width, opacity, margin and filter with 300ms ease transitions between states, matching the rendered capture. Implement smooth scrolling with a Lenis-style library using a 1200ms duration parameter, or fall back to native scrolling; disable it entirely under reduced motion. Hero media is three labelled placeholder frames crossfading, or one labelled frame with a slow scale. All copy, names and destinations come from this specification. Keep the header, dropdown and fullscreen menu fully keyboard operable, and give every placeholder a visible label and an accessible name.

## Verify

Check that exactly one h1 exists and reads "where culture moves" in lowercase. Reload and confirm the black intro replays, hero words rise with a 100ms stagger, and the subhead follows at 500ms with a 200ms stagger. Hover and tab to Partners and confirm the caret rotates, the panel opens over 500ms and items cascade from a 150ms delay in 150ms steps. Open the fullscreen menu and confirm items cascade and the bars form a cross. Hover a story card and confirm nothing appears. Scroll the people section and confirm panels widen and sharpen over 300ms with ease, with no buttons present. Confirm no prices, no currency symbols, no telephone number, no postal address and no cookie banner appear anywhere. Resize to 390px wide and confirm the h1 is about 50px with no horizontal scrolling. Enable reduced motion and confirm every section is immediately visible with no blur, clipping or translation. Finally, search the finished pages for any real organisation, athlete, league or place name and confirm the count is zero.
