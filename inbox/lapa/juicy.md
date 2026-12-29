---
title: Verdant Cell Battery Companion
sourceUrl: https://getjuicy.app
siteType: Tech & SaaS
author: tole
tags: battery, desktop-app, dark, green, landing-page
---
# Verdant Cell Battery Companion


## Role
You are a front-end builder recreating a single long, playful dark landing page for a fictional desktop battery companion app called Verdant Cell. Build one self-contained page: a slim sticky top bar, a centred hero with an oversized headline and a glowing product stage, a problem-versus-solution comparison, a large feature grid, use-case cards, an indie-maker story, a social-clips strip, a reviews wall, three pricing tiers, an accordion of questions, a final call to action, and a dense multi-column footer. The mood is friendly and native-feeling: rounded glassy cards, soft green glows, floating ambient orbs, pill-shaped notification mock-ups, and small celebratory details everywhere.

## Goal
Reproduce the layout, hierarchy, spacing rhythm, and interaction states of the reference homepage while replacing every brand name, person, number, price, and sentence with the invented equivalents below. The visitor should understand, in order: that the built-in battery warnings on their laptop are limited and annoying, that Verdant Cell lets them set beautiful alerts at any percentage, that it also tracks health, charge limits, energy use, widgets, and every nearby device, that real users love it, that it is sold once rather than by subscription, and how to start a free trial.

## Rules
- Use only the fictional brand, people, prices, and copy supplied here. Do not copy any real company, operating system, device, store, social platform, or product name into the build; refer to hardware generically (laptop, phone, tablet, earbuds, watch, keyboard, trackpad).
- Every link is a placeholder pointing at an invented `.example` address, for example `https://verdant-cell.example/pricing`. Contact addresses use the same invented domain, for example `hello@verdant-cell.example`.
- All screenshots, portraits, app icons, and clip thumbnails are labelled placeholder boxes: a rounded rectangle with a soft border and a small caption inside naming what would live there, such as `[Placeholder: menu-bar battery panel screenshot]`. Never hotlink real imagery.
- Do not build any cookie banner, consent dialog, newsletter popup, chat widget, or exit-intent modal, even as decoration. The email reminder form in the download blocks is a plain inline form that does nothing on submit.
- Keep the palette to the seven measured hex values in §1. Tints must be opacity variants of those values, not new hues.
- Motion timings must match the Motion Table where a duration is given. Where the table says "not recorded", use an instant state change or a plainly labelled approximation, and never present an invented timing as measured fact.
- Respect `prefers-reduced-motion`: stop the drifting orbs, marquee rows, pulsing glows, and entrance rises, and show all content statically in its final state.

# Replica Specification

## §1 Palette and type
Measured palette, and the only hex values permitted in the build:
- Deep page ground: `#131315`
- Near-black blue-grey ink for dark panels and text on light cards: `#111827`
- Primary battery green (calls to action, healthy charge): `#22c55e`
- Leaf green (secondary accents, icon fills): `#76b545`
- Pale lime (highlights, gradient partner to the leaf green): `#a8d15f`
- Alert coral-red (low-battery states, warning pills): `#ff6154`
- White (text on dark, light card surfaces): `#fff`

Type, described by character only: body and interface text in a friendly geometric-humanist sans with open apertures and slightly rounded terminals; display headlines in the same sans at heavy weight with tight tracking, with occasional italic soft-serif accent words inside headlines for warmth; a chunky condensed display face reserved for big playful numerals and badges; and a plain monospace for the one-line install command in the hero and footer. Headlines are large and centred in the hero, then left-aligned or centred per section with generous line spacing in body copy.

## §2 Top bar
A slim sticky bar, roughly one header-height tall, translucent dark with a blur, holding a small rounded battery-glyph logo and the wordmark "Verdant Cell" on the left; centre links "Why Verdant Cell?", "Features", "Use Cases", "Pricing", "FAQ"; and a green pill button on the right reading "Download for Laptop". On narrow screens the centre links collapse behind a menu button; the download pill stays visible as long as it fits.

## §3 Hero
Centred stack on the deep ground with three large, very soft green orbs drifting slowly behind the content. A small availability pill ("Available for desktop") sits above a huge two-line headline: "The Battery App" on one line and "your laptop should have shipped with." on the next, with one word set in the italic serif accent. Below, a two-sentence subhead promising beautiful custom alerts at any battery level, health tracking, and app-usage monitoring from a menu-bar icon. Then a large green download pill, a reassurance line ("Free 3-day trial · No card required · 12,000+ downloads"), a rating cluster (4.8 stars, "240+ ratings", a short quoted review marked as verified), and a monospace install-command chip with a copy affordance: `verdant install cell`. Under the copy, a wide glowing product stage: a labelled placeholder for the app screenshot framed by floating notification pills at several percentages, a small lightning badge, and a rotating set of short praise quotes that cross-fade in place. An email reminder block follows for visitors on the wrong device: one email field, a "Send my download link" button, and a no-spam reassurance line.

## §4 Problem versus solution
A centred headline: "Your built-in battery alerts are… limited and annoying." Two side-by-side glass cards. The left card, "Without Verdant Cell", lists four pains with muted coral markers: alerts only at two fixed low percentages, repeated nagging every minute until plugged in, no health, temperature, or lifecycle insight, and fragile home-made scripts that break on every system update. The right card, "With Verdant Cell", answers with five green-checked wins: notifications at 3%, 20%, or 80% — any level, as many as wanted; health, cycle count, and temperature tracking with service guidance; lifecycle alerts for charging, unplugging, and the 80% mark; a compact, better menu-bar icon; and per-app energy insights across live, 24-hour, 7-day, and 30-day windows. A closing line under the cards declares the app is everything a battery tool should have been, followed by one fan-mail quote card with a flag, a fictional first name, and a "Customer email" label.

## §5 Feature grid
An eyebrow "Everything you need", a headline "Complete battery control for your desktop", and a one-line summary. Then a bento-style grid of nine feature cards, each with a small eyebrow label, a bold title, two or three sentences, and a labelled placeholder visual: beautiful alerts with a screen-glow effect; health tracking from the menu bar; themeable compact menu-bar icons with the percentage inside; lifecycle alerts with custom sounds; every device's battery in one ranked, colour-coded list; auto-dismissal of the system's own pop-ups; a charge limit with a healthy 50–80% band, sailing mode, automatic discharge, and one-tap top-up; energy insights with sparklines and callouts when an app misbehaves; and desktop widgets in rings, list, or bars from small to extra-large. Cards are rounded, glassy, hairline-bordered, and lift slightly on hover.

## §6 Beyond the laptop, use cases, and maker story
A wide banner card: "Beyond your laptop — phone and tablet battery health, right inside Verdant Cell", explaining that plugging a phone in reveals its real health, cycle count, temperature, and lifetime stats, with a second fan-mail quote and a repeated download block. Next, "Built for how you actually work": four use-case cards (working from cafés with no outlet; keeping the battery healthy by unplugging at 80%; deep-focus warnings at 20% and 15%; never dying mid-presentation with early alerts at 25% and 15%), each with a placeholder visual, plus one highlighted review card. Then a "Made with care for desktop" section: three value cards (native and fast, under 0.1% processor use; carefully crafted to feel at home; indie made by one person) and a maker card with a portrait placeholder, the heading "Hi, I'm Mara", a short first-person note about building the app after one too many badly timed shutdowns, and a follow-me placeholder link.

## §7 Social clips, reviews, pricing, questions, finale, and footer
A "Seen in the wild" strip: short vertical clip placeholders in a horizontally scrolling or marquee row, each with a like count, a fictional creator handle, and a one-line caption about custom low-battery alerts. Then "Real people. Real feedback.": a masonry-style wall of review cards with star rows, quoted praise, flags, fictional names, and source labels, headed by a "Trusted by thousands" line. Pricing follows under "Pay once. Own forever." with three tiers: Free Trial at $0 for three days with full features and no card; Pro License at $16.99 one-time, one year of updates, two laptops; and Lifetime License at $27.99 one-time, badged "Most popular", lifetime updates, two laptops, support for indie development. Each tier lists four check-marked features and its own button, with the email reminder block repeated beneath. A guarantee line promises a 14-day money-back refund, and a note invites teams to email for extra licences. The questions section, "Questions? We've got answers.", is an accordion of nine questions covering compatibility, how it beats the built-in indicator, comparisons with rival utilities (described generically, never named), edition differences between direct and store versions, watch support, processor use, the trial, refunds, and local-only privacy. A finale section repeats the promise under the headline "Don't run out of charge." with the download pill and reassurance line, followed by a gift card ("Give Verdant Cell to a friend"). The footer is dense: brand blurb, download pill, install-command chip, social placeholder links, and four link columns (Product, Get the App, Licence & Support, Paperwork), plus free-tools and resources columns and a language row, closing with a copyright line and compatibility note.

## §8A Motion Table
Live-capture evidence: a CDP animation capture of the reference homepage was completed at desktop (1440x900) and mobile (390x844) widths. Genuine started animation/transition events with a duration above zero, excluding canceled events and loader artifacts, numbered 418 on desktop and 347 on mobile. The rows marked "live CDP" are measured from that capture only; no duration has been invented. A reviews overlay opened during the capture and covered much of the later hover pass, so the live hover-transition rows were measured on cards and links inside that overlay and are applied here to cards and links generally; do not build the overlay itself. Rows marked "stylesheet" are measured stylesheet rules that were not separately observed live. Anything else is "not recorded".

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load (live CDP) | Hero copy blocks | Rise and fade in, staggered | 800 ms, delays 300 / 500 / 700 ms on desktop; 300 / 500 / 700 / 1200 ms on mobile | cubic-bezier(.22,1,.36,1) per keyframe, fill both |
| Page load (live CDP) | Hero secondary copy | Fade in | 800 ms, delays 800 / 900 ms on desktop; 600 / 900 ms on mobile | cubic-bezier(.22,1,.36,1) per keyframe, fill both |
| Page load (live CDP) | Hero product stage | Pop scale-in with fade | 800 ms, 100 ms delay, both widths | cubic-bezier(.22,1,.36,1) per keyframe, fill both |
| Page load (live CDP) | Hero media block below the stage | Rise and fade in | 1000 ms, no delay, both widths | cubic-bezier(.22,1,.36,1) per keyframe, fill both |
| Page load (live CDP) | Soft glow discs behind the hero | Glow fades in | 1000 ms, 300 ms delay, both widths | ease-out, fill backwards |
| Ambient loop (live CDP) | Reviews / clips marquee rows (16 tracks observed) | Continuous linear scroll, pausing on group hover | 60000 ms per loop | linear, infinite |
| Ambient loop (live CDP, desktop) | Rotating headline word | Word leaves, next word enters | 600 ms each | ease-in-out, fill forwards |
| Ambient loop (live CDP, desktop) | Rotating praise-quote words and letters | Word fades in; letters fade in staggered | 300 ms per word; 200 ms per letter, delays 0 / 50 / 100 ms | ease, fill forwards |
| Ambient loop (live CDP, desktop) | Scroll-down arrow under the hero | Pulse | 2000 ms | cubic-bezier(.4,0,.6,1), infinite |
| Hover (live CDP) | Text links | Colour transition | 150 ms | cubic-bezier(.4,0,.2,1) |
| Hover (live CDP) | Review cards | Border-colour and transform transition | 200 ms | cubic-bezier(.4,0,.2,1) |
| State change (live CDP) | Overlay / panel fade | Opacity transition | 300 ms | cubic-bezier(0,0,.2,1) |
| Ambient loop (stylesheet) | Three background orbs | Slow drift on separate paths | 18000 ms / 22000 ms / 15000 ms | ease-in-out, infinite; not separately observed live |
| Ambient loop (stylesheet) | Notification pill mock-ups | Entrance pop, one variant adds a shake | 600 ms entrance; 500 ms shake after 100 ms | cubic-bezier(.34,1.56,.64,1) entrance; ease shake; not separately observed live |
| Ambient loop (stylesheet) | Alert glow / green glow | Pulsing halo | 2000 ms / 1000 ms | ease-in-out, infinite; not separately observed live |
| Ambient loop (stylesheet) | Lightning badge | Blink | 800 ms | ease-in-out, infinite; not separately observed live |
| Ambient loop (stylesheet) | Charging indicator | Pulse | 1000 ms | ease-in-out, infinite; not separately observed live |
| Ambient loop (stylesheet) | Dead-battery indicator | Slow warning pulse | 2500 ms | ease-in-out, infinite; not separately observed live |
| Ambient loop (stylesheet) | Emoji accents | Wobble | 3000 ms | ease-in-out, infinite; not separately observed live |
| Ambient loop (stylesheet) | Hero praise quotes | Cross-fade cycle through quotes | 12000 ms cycle | ease-in-out, infinite; letter/word fades above were observed live, full cycle not recorded live |
| Scroll into view (stylesheet) | Section content blocks | Rise and fade | 500 ms; one variant 800 ms after 300 ms delay | cubic-bezier(.22,1,.36,1), fill both; not separately observed live |
| Hover (stylesheet) | Cards and buttons generally | Opacity, colour, shadow, and small transform shifts | 100-500 ms depending on element (150, 180, 200, 400, 450, 500, 600 ms rules measured) | mostly ease / ease-out; card lift uses cubic-bezier(.22,1,.36,1) |
| Click (stylesheet) | Question accordion rows | Height expands, content fades in | 550 ms height; 450 ms opacity after 100 ms | cubic-bezier(.22,1,.36,1); ease-out; not separately observed live |
| State change (stylesheet) | Battery level bars | Width animates to level | 1000 ms | ease-out; not separately observed live |
| Ambient loop (stylesheet) | Launch sheen sweep | Diagonal shine across a call to action | 6000 ms | ease-in-out, infinite; not separately observed live |
| Any | Sparkle accents | Float | not recorded (rule declares a linear infinite loop with no duration in the shorthand) | linear, infinite |
| Any | Scroll-reveal, accordion, and below-hero hover behaviour in a real browser | - | not recorded | the reviews overlay covered much of the later capture pass |

## Responsive
Measured breakpoints in the linked stylesheets: 640 px, 768 px, 1024 px, 1280 px, and 1536 px, plus a below-640 px range and reduced-motion and forced-colours variants. At desktop width the comparison cards sit side by side, the feature grid runs multi-column bento, pricing is three columns, and the footer spreads into many columns. On a phone-width viewport everything stacks to a single column: hero type scales down but stays centred, the comparison and pricing cards stack, the feature grid becomes one card per row, marquee rows keep scrolling horizontally, the accordion stays full-width, and the top bar keeps logo, menu button, and download pill. Exact per-breakpoint column counts beyond this stacking behaviour were not live-verified and are not recorded.

## What does not exist
There is no cookie or consent banner, no account or sign-in flow, no checkout or cart on the page itself, no blog index, no video player with controls (clips are thumbnail placeholders), no live chat, no search, no dark/light theme toggle in the visible page chrome, and no second page: every section lives on this one long homepage, with footer links pointing off-page as placeholders. There are no real screenshots, portraits, or brand logos anywhere in the build — only labelled placeholder boxes.

## Build
Build a single self-contained page with semantic sections in the order above. Use CSS custom properties for the seven palette values and opacity variants for tints, glass cards with hairline borders and backdrop blur, pill buttons, and the drifting-orb, glow, marquee, and entrance animations from the Motion Table. Implement the accordion with button rows that expand one answer at a time, the rotating hero word and quote cycle with timers that pause under reduced motion, copy-to-clipboard on the install-command chip, and hover lifts on cards. All copy, names, prices, and numbers come from this specification; all links point at `verdant-cell.example` placeholders; all imagery is labelled placeholder boxes.

## Verify
Check that the page contains, in order: sticky top bar, hero with orbs and product stage, comparison cards, nine-card feature grid, beyond-the-laptop banner, four use-case cards, maker story, clips strip, reviews wall, three pricing tiers, nine-question accordion, finale with gift card, and the dense footer. Confirm only the seven permitted hex values appear, no real brand, device, store, platform, or person names appear anywhere, every link uses a `.example` address, every image is a labelled placeholder, no consent banner exists, motion durations match the Motion Table, reduced-motion disables the loops, and the layout stacks cleanly at phone width without horizontal scrolling.
