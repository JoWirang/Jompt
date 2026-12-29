---
title: Velora Vault — Backdrop Library Landing Page
sourceUrl: https://backgrounds.supply
siteType: Landing Page
author: tole
tags: dark, gradient, library, pricing, marquee
---

# Velora Vault — Backdrop Library Landing Page

## Role

You are a senior front-end engineer rebuilding a dark, product-led landing page for a fictional digital backdrop library called Velora Vault. Recreate the layout, hierarchy, density, and motion character described below with entirely fictional brand, people, copy, collection names, and statistics. Do not copy any real brand name, real collection name, real testimonial, or real contact detail.

## Goal

Produce a single long scrolling marketing page that sells one-time access to a large curated library of gradient art, wallpapers, and animated loops, plus a free browser gradient tool. The page must feel like a vault of vivid artwork presented on a near-black stage: artwork tiles carry almost all of the color, while the interface stays monochrome with one hot-pink accent.

## Rules

- Fictional content only: invented brand, collections, counts, prices, and people. Any email or link uses a `.example` domain, e.g. `hello@veloravault.example`.
- Every artwork, photo, video, avatar, and logo is a labelled placeholder box (for example `[16:9 gradient artwork placeholder]`) filled with a CSS gradient in the palette below; never hotlink real media.
- No cookie banner, consent dialog, newsletter popup, or marketing modal of any kind.
- No proprietary font names anywhere; describe and choose type by character only.
- Motion timings come only from the §8A table; anything marked "not recorded" must not be given an invented millisecond value.
- Keep the page a front-end replica: buttons, accordions, tabs, and toggles may work locally, but there is no real checkout, account, download, or generation backend.

# Replica Specification

## §1 Palette and type

Measured terminal inspection (homepage HTML plus its own three linked stylesheets only, recomputed independently): 1,222 hex occurrences, 196 unique values, dominated by white at many alpha steps over near-black. Use at most these seven measured values: page ground `#010101`, primary text `#ffffff`, hot-pink accent `#f7225b`, and the hero gradient ramp `#080204` → `#7c1024` → `#d8394a` → `#f8a08c`. Everything else is white or black at reduced opacity: hairline borders around 8–14% white, muted text around 55–70% white, card fills around 4–8% white. Type character: a clean geometric-humanist sans for everything structural (regular/medium/bold), an elegant serif italic reserved for single accent words inside headlines, and a monospace for tiny uppercase eyebrow labels, counts, and keyboard hints. Headlines are large, tight-tracked, and sentence-case; body copy is small and muted.

## §2 Announcement strip and navigation

A slim full-width strip sits above the nav with a pulsing dot, one short line announcing a daily style drop, a call-to-action link, and a close button at the far right. Below it, a sticky nav bar: wordmark left; center links Home, Use cases, Discover, Pricing, Freebies, Blog, and a Tools item with a chevron that opens a wide dropdown listing roughly eighteen small browser tools, each with a one-line description; right side has Sign in and a filled pill "Get now" button. A secondary in-page anchor row (Intro, Use cases, Collections, Web app, Create, Gradient tool, Pricing, FAQs) appears under the main bar. On mobile the center links collapse behind a burger button and Tools becomes an accordion row.

## §3 Hero

Centered hero on the near-black ground with a deep red-to-peach radial glow behind the headline. A small pill badge announces the daily drop, then a huge two-to-three-line headline in the spirit of "Jaw-dropping backdrops for your projects" with one serif-italic accent word, a muted subline about a handcrafted plus AI-generated collection, and two buttons: filled accent "Get now" and ghost "Explore". Underneath, a row of overlapping avatar placeholders with "Trusted by 5,900+ creators" (fictional count). Below the fold line, full-bleed marquee tracks of 16:9 artwork placeholder tiles scroll horizontally in opposite-feeling rows, edges faded into the ground.

## §4 Problem section

Eyebrow label "Problems", headline "Are you facing these issues?", three bordered cards with small line icons: inability to make visually striking designs, clients asking for more pop, and struggling to stand out or win awards. A centered resolution line follows ("Not anymore — meet Velora Vault") with a wide showcase placeholder panel beneath it.

## §5 Use cases

Eyebrow "Use cases", headline "See it in action". A tab row — Presentations, Wallpapers, Social media, Banners, Websites and apps — switches a large framed mockup placeholder showing the artwork applied in that context, with a caption line per tab. The active tab is a filled pill; inactive tabs are ghost pills.

## §6 Collections vault

Eyebrow "Collections", headline "Peek into the vault". A dense masonry-like grid of collection cards; each card is a 16:9 artwork placeholder with the fictional collection name and piece count overlaid or beneath (for example "Prismfall — 19 pieces", invent roughly forty such names with counts between 11 and 165). Cards lift slightly and brighten on hover. The grid ends with a "View collection" prompt and a muted "More coming soon…" line.

## §7 Web-app showcase

Eyebrow "Web app", headline "Browse all 2,629 pieces in one web app" (fictional count). Copy explains browsing, filtering images versus videos, saving favourites, and full-resolution downloads. A large browser-frame mockup placeholder shows a miniature library UI: sidebar of collections with counts, ordering and type filters, and a tile grid. Four feature rows with icons follow: every collection, images and videos, save favourites, full-res downloads. Two buttons: "Browse the library" and "Start with freebies".

## §8 Create with AI

Eyebrow "Create", headline "Generate new pieces in any collection's style". A composer mockup: style chips (six fictional style names plus "70 more styles"), a prompt field with sample text and blinking caret, aspect-ratio segmented control (16:9 / 9:16 / 1:1), resolution toggle (1K / 2K), and a credit cost note. A result placeholder panel sits beside it with a caption that results are unedited with the prompt shown. Copy notes it is included with the full pack and runs on one-time credit packs.

## §9 Free gradient tool

Eyebrow "Free tool", headline naming a free animated gradient generator. Copy: pick one of 20+ live modes, shape it on canvas, export still image, MP4/WebM, or share link, free up to 1920×1080, no sign-up, no watermark. A wide editor mockup placeholder with preset chips (fictional preset names), mode and color rows, and export buttons. A feature checklist (20+ live modes, draw mode, free to 1080p, video export, embed/share) and an "Open the tool" button.

## §10 Free tools grid

Eyebrow "More free tools", headline "Free tools: meeting backdrops, wallpapers, gradients and more". A grid of about eight tool cards with icon, name, and one-line description (meeting backdrop maker, wallpaper maker, image-to-gradient, animated generator, free gradients, color picker, galaxy generator, sky generator), ending in a "See all tools" link.

## §11 Pricing

Eyebrow "Pricing", headline "Pay once. Keep everything." One dominant full-pack card: "Everything, one payment", early-bird price $49 against a struck-through $139, a save badge, deadline note, six checkmarked inclusions (full library, future drops, commercial license, animated files, all tools, lifetime access), a large accent button, and a one-time-payment note. Beside or below it, two smaller cards: the gradient tool alone ($25) and tool-plus-every-tool ($39), plus a line that single collections start from $5. All prices and terms are fictional presentation copy.

## §12 Social proof

Eyebrow "Trusted", headline "Creators already use it every day". A stats row (creators signed up, pieces downloaded, pro members, library size), then audience cards for product, motion, and graphic designers with short fictional quotes and avatar placeholders. No real names or logos.

## §13 FAQ

Eyebrow "FAQs", headline "Questions answered". An accordion of roughly fourteen questions covering what the product is, what is included, subscription versus one-time, access after purchase, commercial license, formats and resolutions, free pieces, AI generation credits, the gradient tool, animated loops, wallpaper/meeting use, future updates, refunds, required software, and contact via a `.example` email. One item open at a time; chevron rotates on toggle.

## §14 Final call to action and footer

A closing panel over the red gradient ramp: "Unlock the biggest vault of stunning artwork" with an "Unlock now" button, then an email capture row for new-drop notifications (local only, `.example` placeholder text). Footer: short library summary, creator credit line with a fictional name, link columns (Browse, Tools, Information, Legal), copyright line, social text links, and a persistent bottom bar repeating "Get everything for $49" with a button.

## §8A Motion Table

Evidence priority: CDP rendered events first, then measured CSS, then JS literals. Durations below are measured; unobserved behaviour is "not recorded".

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Announcement strip | Slides/fades in | 420 ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP |
| Idle loop | Announcement dot | Pulse ring | 2000 ms, infinite | ease-out | CDP |
| Scroll into view | Headline words | Staggered word rise/fade, 60 ms stagger steps | 700 ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP WebAnimation |
| Scroll into view | Showcase panels | Spring settle with slight overshoot | 800 ms | sampled spring curve (linear() approximation) | CDP WebAnimation |
| Image load / scroll | Artwork tiles | Fade in from scale 1.04 | 900 ms | ease | CDP |
| Idle loop | Marquee tracks | Translate 0 → −50%, duration scales with track width (observed ≈33.7 s–176.9 s) | width-dependent | linear, infinite | CDP |
| Idle loop | Hero banner frames | Crossfade cycle, three frames offset by 0 / 2700 / 5400 ms delays | 8100 ms | ease-in-out | CDP |
| Idle loop | Tool still image | Slow drift, scale 1.02→1.09 with slight translate, alternate | 16000 ms | ease-in-out | CDP |
| Idle loop | Floating mock chips | Float translateY −6 px→8 px with ±0.4° rotation, alternate | 7000–8000 ms | ease-in-out | CDP |
| Idle loop | Glow behind tool panel | Breathe scale 0.94→1.04, alternate; initial glow-in 1100 ms | 7000 ms | ease-in-out | CDP |
| Idle loop | Rotating role words | Vertical word carousel | 7500 ms, infinite | cubic-bezier(0.7, 0, 0.3, 1) | CDP |
| Idle loop | Composer caret | Blink | 1100 ms, infinite | steps(1) | CDP |
| Page load | Segmented pill in mockup | Type/glide across segments, 500 ms delay | 2800 ms | cubic-bezier(0.65, 0, 0.35, 1) | CDP |
| Page load | Checkmark badge | Pop in, 1100 ms delay | 2400 ms | cubic-bezier(0.34, 1.4, 0.64, 1) | CDP |
| Style change | Generator label | Swap fade | 360 ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP |
| Hover | Links and buttons | Color / background-color shift | 160 ms (some 300 ms) | ease | CDP transition |
| Hover | Cards and icons | Transform lift/scale | 200 ms (some 500 ms) | cubic-bezier(0.22, 1, 0.36, 1) | CDP transition |
| Hover | Logo / cursor pill | Opacity shift | 200 ms | ease | CDP transition |
| Scroll | Sticky nav wrapper | Top offset shift | 280 ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP transition |
| Idle loop | Ticker strip | Translate 0 → −50% | 36000 ms default | linear, infinite | Measured CSS |
| Click | FAQ accordion expand/collapse | Height animation | not recorded | not recorded | — |
| Click | Tools dropdown open/close | Panel reveal | not recorded | not recorded | — |
| Click | Use-case tab switch | Panel crossfade | not recorded | not recorded | — |

## Responsive

Verified at desktop 1440×900 (page height ≈20,970 px) and mobile 390×844 (page height ≈32,369 px) via rendered capture. Measured CSS breakpoints cluster at max-width 640 px, max-width 1023 px / min-width 1024 px, and max-width about 810 px and 1200 px, with reduced-motion rules present. On mobile: nav collapses to burger plus accordion Tools, grids stack to one or two columns, headline scales down, pricing cards stack with the full pack first, and the bottom price bar remains. Exact column counts at intermediate widths and tablet behaviour were not separately rendered and are not recorded; choose sensible collapses at the measured breakpoints. Honour `prefers-reduced-motion` by stilling marquees, drift, float, and pulse loops.

## What does not exist

No light theme, no cookie or consent banner, no account dashboard, no real checkout or payment form, no search input in the hero, no blog article body on this page, no video with sound, no portrait-orientation artwork versions, and no subscription pricing tier. The library, composer, and gradient editor appear only as framed mockup placeholders, not working apps.

## Build

Build one static page (semantic sections in the order above) with a small amount of vanilla JS or a component framework for the accordion, tabs, dropdown, mobile menu, marquee duplication, and scroll-triggered word reveals. Use CSS custom properties for the seven palette values and white-alpha steps. All artwork is gradient placeholder boxes with labels and 16:9 aspect ratio. Keep the sticky nav, announcement strip, and bottom price bar as separate layers with clear z-order.

## Verify

Check at 1440×900 and 390×844: no horizontal scroll, marquee loops seamlessly, headline accent word uses serif italic, only the seven palette hex values appear, no proprietary font names, no real brand or collection names, no plural form of the source brand word and no source brand word outside the sourceUrl, emails/links are `.example` only, FAQ opens one item at a time, mobile burger and Tools accordion work, motion matches §8A with nothing invented for "not recorded" rows, and reduced-motion stills the loops.
