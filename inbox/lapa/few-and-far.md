---
title: Quillmere — Digital Design for Nonprofits With Heart
sourceUrl: https://www.fewandfar.co.uk/
siteType: Agency & Studio
author: agot
tags: nonprofit agency, editorial design, fundraising, case studies, dark theme
---

# Quillmere — Digital Design for Nonprofits With Heart

## Role

You are a senior front-end designer and creative developer building a complete one-page marketing site for a fictional digital agency that serves nonprofit organisations. You care about warm editorial typography, a dark ink ground, cream lettering, generous gutters, word-by-word headline reveals, and calm, confident motion. Every name, project, person, statistic, quote, and contact detail below is fictional placeholder content invented for this build. Treat photographs and film as labelled placeholders, never as real client material.

## Goal

Create a long scrolling homepage that opens with a split-word hero statement and a short introduction, then presents three announcement cards, an impact section with three large figures, three case-study rows, a free-audit offer panel, a testimonial, a partner-programme strip, a contact call to action, a journal list of three articles, a values note, a newsletter panel, and a footer with contact and policy links. A fixed header carries the wordmark, four navigation links, and a menu control that opens a full-screen panel. Motion is one system: expo-out easing, one-second word rises, two-second section fades, and gentle image movement tied to scroll.

## Rules

- Use only the fictional brand, projects, people, figures, and copy written in this prompt.
- Media are labelled placeholders with captions, aspect ratios, and gradient fills; never hotlink real imagery or film.
- Write in warm, plain English. Present figures as fictional sample content, not as verified claims about any real organisation.
- Keep the signature easing cubic-bezier(0.16, 1, 0.3, 1) across interface motion unless a motion-table row names another curve.
- Every interactive element is keyboard reachable with a visible focus ring, an accessible name, and logical tab order.
- Respect reduced-motion preferences for reveals, parallax, the menu, and smooth scrolling.
- Do not add a shop, pricing table, map, live chat, donation checkout, or social feed.
- Contact may use hello@quillmere.example inside a sentence or button label, and that address must never be the final token of a sentence.
- Amounts, if ever needed, are written in words; this page needs none.
- The build is self-contained with no external accounts, keys, or private assets.

# Replica Specification

## §1 Palette and type

Ink black is #211E1C, used for the page ground, header, cards, and footer. Warm cream is #F2EFED for primary text and light panels. Muted grey is #B3B0AE for secondary text, captions, and eyebrow labels. Hairline borders use #32302E on dark and #333333 for section rules. Supporting greys are #DDDDDD, #767676, and #9CA3AF. Accent colours appear sparingly in placeholder washes and small marks: leaf green #158642, soft mint #C9FDC6, warm amber #ECC159, brick red #E35E41, signal red #F72E2E, and sky blue #0F97EB. Pure white #FFFFFF is reserved for tiny highlights. The overall impression is a near-black editorial page where cream type and one accent at a time carry the hierarchy; never place body text in an accent colour.

Typography pairs an elegant serif italic for emphasised words inside headlines with a clean grotesque sans for everything else. A free pairing in the same spirit is a refined serif display face with a neutral grotesque. Headline class h1 is 24px on small screens, 32px from 768px, and 40px from 1024px, line-height 1.1, with a 0.75em bottom margin. Class h2 runs 20px, 28px, then 36px at the same breakpoints, line-height 1.1. Class h3 runs 16px, 20px, then 26px, line-height 1.455. Hero display type is much larger, fluid with viewport width, tight leading near 1.0, and selected words set in serif italic inside parentheses. Body copy is 16px rising to 18px, line-height 1.45 to 1.75 depending on context, measure capped near 26em to 32em. Eyebrow labels are 10px uppercase with wide letter spacing in muted grey. Buttons are pill shaped with 14px to 16px labels.

Layout uses a gutter token: 20px on small screens, 30px from 640px, 60px from 1024px, 110px from 1280px, then centred measures of calc(50vw - 680px) and calc(50vw - 800px) at very wide widths. Sections are separated by one-pixel hairlines inset by the gutter. Corners are mostly square; cards use 8px to 10px radius and buttons are full pills.

## §2 Header and menu

The header is fixed at the top, transparent over the hero, with the wordmark at left and navigation at right. Links read Home, About, Work, and Insights, followed by a menu button. The wordmark colour transitions over 500ms with a 200ms delay using cubic-bezier(0.4, 0, 0.2, 1) when the header theme flips between dark and light sections. Opening the menu slides a full-screen ink panel in from the right over 1250ms with an in-out quadratic curve; closing reverses the same movement. Inside, large navigation words rise from translateY(100%) to rest over 1000ms with 75ms stagger between segments, opacity 0 to 1, expo-out easing. A close control and the same four links plus a contact button are present. Escape closes the panel and returns focus to the menu button. A skip-to-content link is first in tab order.

## §3 Hero

The hero fills the first viewport on ink black. A small eyebrow introduces the studio, then a huge statement is split into individual word spans so each word can rise inside a clipped line: a fictional line such as "We help good causes make our world a (better) place", with the parenthesised word in serif italic. Below, a paragraph of at most three lines explains that the studio builds brands, websites, and fundraising campaigns for nonprofits, followed by two pill buttons, About the studio and Book a call. A labelled moving-image placeholder sits behind or beside the type as a calm ambient loop with a caption naming it as placeholder film; it must pause under reduced motion and never carry essential information. Words animate on load over 1000ms, expo-out, 75ms stagger, from opacity 0 and translateY(100%) to opacity 1 and no offset. Supporting copy and buttons follow with longer fades near 1450ms to 2150ms as recorded in the motion table.

## §4 Announcement cards

Three cards sit in a row on desktop and stack on mobile, each 80vw wide on the smallest screens, 60vw from 425px, 50vw from 640px, and auto in the row from 768px. Each card has an eyebrow (Event, Journal, Tools), a headline, two lines of copy, and a text link. Fictional content: a storytelling webinar card, a digital-transformation journal card, and a readiness-scorecard tool card. Cards enter with opacity and filter transitions over 2000ms expo-out when scrolled into view. Hover lifts the link arrow and shifts the card border colour over 300ms.

## §5 Impact figures

A section headed "Our impact" repeats the heading as a split-word reveal, then shows three figures in columns: thirty-plus nonprofit partners, two hundred fifty-plus free weekly audits, and forty-six thousand hours saved for charity teams, each written as a large numeral with a short label and one supporting sentence. These are fictional sample figures. Numerals count or fade in over roughly 1600ms with linear timing as rendered, while labels use the 2150ms long fade. Hairlines separate the columns on desktop.

## §6 Case studies

A heading "Work that is making a difference" introduces three case-study rows. Each row pairs a large labelled image placeholder (aspect ratio near 4:3, caption describing a fictional scene) with an eyebrow reading Case study, a headline, a paragraph, and a See the results link repeated as a pill button. Fictional projects: a housing-support platform for a regional shelter network, an accessible mental-health hub for a county partnership, and a new identity plus fundraising platform for a long-running family-support charity. Rows alternate image side on desktop. Images drift gently with scroll using transform timelines near 1300ms to 1600ms linear, and text blocks fade over 2150ms. Hover scales the placeholder image slightly and moves the arrow.

## §7 Audit offer and testimonial

An offer panel headed "Need a free expert pair of eyes?" explains a complimentary review document with actionable steps, with a Book now pill button. Beside or below it, a large quote in serif italic praises the team as thoughtful and mission-aware, attributed to a fictional chief executive of a fictional civic-participation charity, with a small square portrait placeholder at 8px radius. A strip below invites readers to meet partner organisations on a fictional nurture programme. The panel background may invert to cream with ink text for contrast. Entrance uses the two-second section fade; the quote mark and attribution stagger by 200ms to 300ms delays.

## §8 Contact call to action

A centred section asks "Are we a match?" with split-word reveal, a paragraph about working collaboratively and checking mutual fit, and two pill buttons, Contact us and Book a call. The background returns to ink. Buttons invert on hover over 300ms to 500ms colour transitions.

## §9 Journal, values, and newsletter

A "From the journal" heading introduces three article rows, each with a headline, one-line summary, a fictional date, and a Read link. Fictional articles cover a content-lead diary, a membership-site story spanning several years, and a small charity rebrand completed without a budget. A values note follows, stating the studio is a certified responsible business, pays a living wage, and gives one percent of profits to environmental causes, written as fictional sample copy. A newsletter panel invites sign-ups for digital tips, with an email field and Sign up button; submitting shows an inline confirmation without leaving the page. The newsletter panel itself slides up from translateY(100%) over 1250ms expo-out after a backdrop fades in over 1000ms, matching the recorded overlay pattern; the email field receives focus on open.

## §10 Footer

The footer repeats the wordmark, a fictional registered-company line, a fictional street address in an invented town, and links for Contact, Privacy, Cookies, and Colophon, plus three social text links. A cookie-preferences panel exists as a fixed bottom sheet with toggles for necessary and analytics cookies and a Save preferences button, plus an Accept all control; it is dismissible and never blocks reading. Footer text is 14px, muted grey, with cream link hovers over 300ms.

## §8A Motion Table

Source labels: CDP means rendered events captured in a headless browser session; CSS means measured in the stylesheet; JS means literal values in scripts. Rendered capture found 376 genuine site-motion events on the commit plus media-block variant after load and commit variants timed out; consent artefacts are excluded from the counts quoted here. Where rendered easing reads linear for long fades, that is the browser-reported value for script-driven timelines whose declared curve is expo-out; build with the declared curve and treat linear as the capture artefact it is.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Hero words, opacity and transform | opacity 0, translateY(100%) to opacity 1, translateY(0) | 1000ms, 75ms stagger | cubic-bezier(0.16, 1, 0.3, 1) | Plays once at top | Motion One timeline; free alternative GSAP or WAAPI | Words appear instantly | JS |
| 2 | Page load | Hero supporting copy and buttons, opacity | 0 to 1 | 1450ms to 2150ms, staggered by block | Declared expo-out, rendered linear | Once | Motion One; free alternative WAAPI | Instant | CDP |
| 3 | Scroll into view | Section containers, opacity | 0 to 1 | 2000ms | cubic-bezier(0.16, 1, 0.3, 1) | Intersection trigger, once | CSS transition; free alternative IntersectionObserver plus CSS | No fade | CDP |
| 4 | Scroll into view | Section containers, opacity (short variant) | 0 to 1 | 1000ms | cubic-bezier(0, 0, 0.2, 1) | Once | CSS transition | No fade | CDP |
| 5 | Scroll into view | Announcement cards, opacity and filter | blurred and transparent to sharp and opaque | 2000ms | cubic-bezier(0.16, 1, 0.3, 1) | Once per card | CSS transition | Instant | CDP |
| 6 | Scroll | Image placeholders, transform drift | small vertical offset to rest | 1300ms, 1450ms, 1600ms variants | Rendered linear | Tied to scroll progress | Motion One scroll timelines; free alternative GSAP ScrollTrigger | No drift | CDP |
| 7 | Scroll into view | Eyebrows, headlines, paragraphs, opacity | 0 to 1 | 2150ms | Rendered linear, declared expo-out | Once | Motion One; free alternative WAAPI | Instant | CDP |
| 8 | Scroll into view | Impact numerals, opacity | 0 to 1 | 1600ms | Rendered linear | Once | Motion One | Instant final figure | CDP |
| 9 | Menu open | Full-screen panel, transform | translateX(100%) to translateX(0) | 1250ms | In-out quadratic | Fixed overlay, locks scroll | Motion One; free alternative CSS transition | Instant panel | JS |
| 10 | Menu close | Full-screen panel, transform | translateX(0) to translateX(100%) | 1250ms | In-out quadratic | Unlocks scroll | Motion One | Instant | JS |
| 11 | Menu open | Menu word segments, opacity and transform | opacity 0, translateY(100%) to rest | 1000ms, 75ms stagger | cubic-bezier(0.16, 1, 0.3, 1) | Inside overlay | Motion One stagger | Instant | JS |
| 12 | Logo intro | Wordmark segment, transform | translateX(-9%) to translateX(0) | 1500ms, starts after 1800ms timer | cubic-bezier(0.87, 0, 0.13, 1) | Once at top | Motion One | Static wordmark | JS |
| 13 | Header theme flip | Wordmark colour | cream to ink or reverse | 500ms, 200ms delay | cubic-bezier(0.4, 0, 0.2, 1) | On section change | CSS transition | Instant colour | CDP |
| 14 | Hover | Links and buttons, colour and background | resting to inverted | 150ms to 500ms | cubic-bezier(0.4, 0, 0.2, 1) | None | CSS transition | Instant | CSS |
| 15 | Newsletter open | Backdrop opacity, then panel transform | opacity 0 to 1; translateY(100%) to 0 | 1000ms backdrop; 1250ms panel offset by minus 800ms overlap | cubic-bezier(0.16, 1, 0.3, 1) | Fixed overlay | Motion One timeline | Instant | JS |
| 16 | Newsletter close | Panel transform and backdrop opacity | rest to translateY(100%); opacity to 0 | 1000ms each | cubic-bezier(0.16, 1, 0.3, 1) | Fixed overlay | Motion One | Instant | JS |
| 17 | Scroll | Decorative outline stroke, stroke-dashoffset and opacity | drawn state change | 1250ms | cubic-bezier(0.76, 0, 0.24, 1) | Scroll-linked | WAAPI; free alternative CSS | Static outline | CDP |
| 18 | Load | Ambient hero film placeholder, opacity | 0 to 1 over dark overlay at half opacity | 1450ms | Rendered linear | Loops quietly, pauses off-screen | Native media element | Static poster placeholder | CDP |
| 19 | Hover | Magnetic button label, transform | follows pointer with small offset, returns on leave | Continuous, opacity fade on leave | Ease-out | None | Motion One; free alternative pointer events plus WAAPI | No magnetism | JS |
| 20 | Scroll | Smooth scrolling inertia | native wheel smoothed | Continuous | Lenis default curve | Whole page | Lenis; free alternative native scroll | Native scroll only | JS |
| 21 | Reveal default | Generic enter blocks, opacity and transform | opacity 0, translateY(-0.5em) to rest | 1250ms, 300ms stagger delay token | cubic-bezier(0.16, 1, 0.3, 1) | Once | Motion One defaults | Instant | JS |
| 22 | Fade helper | Asset blocks, opacity | 0 to 1 on enter, 1 to 0 on leave | 1000ms | In-out cubic | Intersection driven | Motion One | Instant | JS |
| 23 | Small fade | Inline elements, opacity | 1 to 0 | 200ms | cubic-bezier(0.4, 0, 1, 1) | None | Motion One | Instant | JS |
| 24 | Delayed blocks | Long-form text, opacity | 0 to 1 | 3650ms | Rendered linear | Once | Motion One | Instant | CDP |

Easing tokens measured in scripts: expo-out cubic-bezier(0.16, 1, 0.3, 1), expo in-out cubic-bezier(0.87, 0, 0.13, 1), a bounce-leaning cubic-bezier(0.48, 0.48, 0.36, 1.31), and in-out cubic. Stylesheet durations measured include 150ms, 200ms, 300ms, 400ms, 450ms, 500ms, 600ms, 700ms, 800ms, 1000ms, 1250ms, 1550ms, and 2000ms, with delays of 200ms, 250ms, 300ms, 400ms, 500ms, and 1250ms. No keyframe animations and no reduced-motion block were found in the stylesheet, so the reduced-motion column above is a build requirement, not a measured behaviour. Smooth scrolling is provided by Lenis and scripted timelines by Motion One; no GSAP was present.

## Responsive

Breakpoints measured in the stylesheet: 425px, 640px, 768px, 1024px, 1280px, 1660px, and 1820px, plus height queries at 650px, 800px, and 900px for hero sizing. Below 768px the header collapses to wordmark plus menu button, announcement cards stack at 80vw to 50vw widths, impact figures stack, case-study rows become single column with image first, and the journal rows wrap. Rendered mobile capture at 390 by 844 reported the h1 at 32px with no horizontal overflow. Gutter is 20px on phones. Touch targets stay at least 44px tall, and hover-only effects have focus equivalents.

## What does not exist

No shop, donation checkout, pricing, map, live chat, blog index page, search, account area, or social feed. No real client logos, real photography, real film, or real statistics. The cookie panel and newsletter panel are the only overlays besides the menu. There is no dark-light theme toggle; the page is dark throughout with occasional cream panels.

## Build

Build one self-contained page with semantic landmarks: header, main with labelled sections, and footer. Split hero and section headings into word spans with clipped line wrappers for the rise effect, keeping the full sentence available to assistive technology as one string. Use IntersectionObserver to add enter classes for the two-second section fades. Use WAAPI or Motion One for word staggers, menu, and newsletter timelines, and Lenis or native scrolling for smoothness. Placeholder media are divs with role img, aria-label captions, aspect-ratio boxes, and gradient fills in the accent palette. The email field validates locally and shows an inline confirmation. All copy is the fictional copy specified here.

## Verify

Check that hero words rise once with 75ms stagger, sections fade over 2000ms expo-out, the menu slides in 1250ms and traps focus, the newsletter panel overlaps its backdrop as specified, and the wordmark colour flips with a 200ms delay. Confirm no horizontal overflow at 390px, h1 near 32px there, gutters follow the token scale, every placeholder is labelled, reduced motion removes reveals and drift, and keyboard order runs skip link, header, hero buttons, cards, then sections in reading order.
