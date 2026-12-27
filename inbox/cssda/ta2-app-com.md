---
title: Inkloom — Design Tattoos with AI
sourceUrl: https://ta2-app.com/
siteType: Tech & SaaS
author: agot
tags: ai-tattoo-app, lime-on-black, phone-videos, wow-reveals, download-cta
---

# Inkloom — Design Tattoos with AI

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for Inkloom, a fictional mobile app that generates tattoo designs with AI and previews them on the visitor's body. The design language is a dark studio wall lit by one acid-lime accent: near-black fields, off-white display type, grey supporting text, huge pill-shaped image chips embedded inside headlines, phone-shaped video cards, and rounded gallery tiles with names over a bottom gradient. Motion is a slow, uniform reveal system — nearly everything fades or rises over 1500ms when it enters the viewport, sliders stagger their tiles in 300ms steps, and every hover answers in 300ms. You implement measured timings exactly and invent no effect this specification does not name.

## Goal

Build one self-contained page in this order: an absolute header with logo, four anchor links, and a download button; a full-viewport hero with an 88px headline, two QR-code download blocks with store buttons, a background photograph under a bottom fade, and a bouncing scroll mouse; a how-it-works section pairing a four-item step navigation with a phone-shaped video slider that auto-advances as each step video ends; a try-it-on-yourself section with a wide preview visual; a recent-works free-scrolling gallery of nine named design tiles; a reviews section with an oversized mixed-media headline, five review cards with ratings, and four animated counters; a download section repeating the QR blocks; a contact section with a three-field form; and a footer with menu, social icons, copyright, a studio credit, and a privacy link. Every name, review, statistic, and design is fictional.

## Rules

- Use only fictional names, fictional reviews, fictional statistics written in words, and labelled placeholder media. Never name a real download marketplace as a brand in visible copy; label the two store buttons "Download for phone" and "Download for tablet" style generically, or simply "Get the app" on both, distinguished by their QR placeholder.
- Every photograph, video, QR code, and avatar is a placeholder element with a visible label such as "Placeholder — step video" so the page is complete without external assets. The four step videos are muted, inline, non-looping placeholder panels in phone proportions; if real media is wired in later, keep the same boxes and the same advance-on-end behaviour.
- Do not add a cookie banner, a chat widget, pricing, a blog, a language switch, or a sign-in. None of those exist in this design.
- Statistics are written in words, for example "seventeen thousand downloads", and the counters animate through word-free intermediate states only if you render the final value in words; never print a currency symbol or a price.
- Motion values in section 8A are measured values, not suggestions. Rows marked CDP-rendered were observed running in a rendered capture at 1920 by 1000 with a mobile pass at 390 by 844; rows marked CSS-measured or JS-literal were read from the shipped stylesheet and scripts and were not all triggered during capture. Implement every row faithfully without claiming an unobserved row was seen.
- Respect `prefers-reduced-motion: reduce`: the reference animation library already shortens its effects under that setting; additionally show every reveal element at rest, stop the scroll-mouse bounce and header entrance, pause step videos on their first frame, and set counters directly to their final words.
- Keep the page usable with JavaScript disabled: headlines, step descriptions, reviews, and footer links must be visible without any script, so reveal start states are applied by script, not baked into the markup.
- The contact address uses the reserved example domain inside a sentence, for example write to hello@inkloom.example for partnerships, and never end a sentence with that address.

# Replica Specification

## §1 Palette and type

### Palette

Measured colours, in order of role:

- Near-black `#0e0e0e` — the page background and the colour every section fade resolves to. The captured body background is exactly this value.
- Acid lime `#d9ff55` — the single accent: primary buttons, active step borders, hover states, social icons, form input text, the green circle glows behind sections, and link hovers. It is a yellow-green at full saturation; do not mute it toward olive.
- Off-white `#fbfbfb` — headlines and primary text on black.
- Warm paper `#fefbf4` — header and footer link text, and hairline borders at ten percent opacity.
- Mid grey `#aeaeae` — supporting text, placeholders, the resting scroll mouse, and button hover shadow.
- Panel black `#1b1b1b` — raised cards and form surfaces.
- Pure black `#000000` and white `#ffffff` — image gradients, QR placeholder fields, and small details.
- Muted taupe `#625e5c` — the footer studio credit at rest, turning lime on hover.

Section transitions are handled by 188px and 120px linear fades from transparent to `#0e0e0e` at section edges, and soft lime circle glows sit behind the how-it-works, works, and download sections at low opacity. Gallery tiles carry a bottom gradient covering the lower sixty percent so names stay readable. No other hues appear; artwork placeholders supply the rest.

### Type

One humanist sans family carries everything, semibold for display and regular for text, with a plain sans fallback. Substitute a free family such as Inter and keep the sizes below. The captured body text is 16px; display sizes are exact.

- Hero headline: 88px, weight 600, line-height 1.0, off-white, maximum width 600px, centred. It drops to 68px at 767px and below, and 48px at 479px and below; the rendered mobile capture at 390px wide confirms 48px with no horizontal overflow.
- Section titles: 64px, weight 600, line-height 1.0, off-white; 48px at 767px and below, 36px at 479px and below. The reviews title is larger in effect through embedded pill image chips 100px by 64px with 49px radius, translated down 13px so they sit on the text baseline.
- Lead paragraphs: 26px, weight 500, line-height 1.5, maximum widths 570px to 680px, centred; 22px on small screens.
- Gallery names: 24px, weight 600, line-height 1.2, off-white, with a 16px grey city line beneath. Names and cities are fictional.
- Header and footer links: 16px, weight 400, line-height 1.12, warm paper, turning lime on hover; header links grow to 22px inside the mobile menu.
- Buttons: minimum height 56px for the header download button; pill buttons have 7px radius in the base button style and large radius on the store buttons, with a `2px 2px 5px #aeaeae` shadow on hover.
- Form inputs: 14px lime text on white at ten percent opacity, 30px radius, padding 21px 24px, grey placeholders.
- Footer text: 14px grey; the studio credit is 18px, weight 600, uppercase, taupe.

## §2 Header and mobile menu

The header is absolute at the top, full width, z-index 5, with 24px vertical padding, and it enters on load: from top minus 200px at opacity 0 to top 0 at opacity 1 over 2000ms, fill forwards — confirmed in the rendered capture. Inside a container of maximum width 1352px sit the logo (60px by 48px placeholder mark, 100px right margin), a centred menu of four anchor links — How It Works, Our Works, Reviews, Contact Us — and a lime download button. Each link has a lime underline that grows from width 0 at the centre on hover over 300ms; the capture recorded these width transitions repeatedly. A soft lime glow image sits behind the header on smaller screens.

At 1023px and below the desktop logo and download button hide, a mobile logo and a burger appear, and the menu becomes a full-screen panel that slides in over 500ms (1000ms in its resting declaration, 500ms when active) with an overlay fading over 300ms. The burger is an animated line icon: its strokes transition stroke-dasharray and stroke-dashoffset over 600ms with a 300ms delay and transform over 500ms with a 200ms delay; in the open state the cross strokes transition transform over 400ms with a 250ms delay. Opening the menu locks body scroll; tapping the overlay or any menu link closes it. Anchor links scroll to their sections.

## §3 Hero

The hero is a minimum of one viewport tall with 150px vertical padding, centred text, and a background photograph placeholder filling the section behind everything, resolving at the bottom through a 188px fade into the page black. A lime circle glow sits behind the headline. The headline reads, in your own fictional wording, "Create tattoos with AI" across two or three lines at 88px. Beneath it, a line invites the visitor to scan to download the app, followed by two QR blocks side by side: each pairs a square QR placeholder (labelled "Placeholder — QR code") with a store button placeholder, separated by the word "or". On screens 767px and below the QR row hides and a stacked pair of store buttons appears instead.

At the bottom centre, 60px from the edge, sits a scroll mouse: a small mouse outline in grey that turns off-white on hover over 300ms, with an inner arrow dot bouncing between top minus 2px and top 12px over 2000ms, linear, infinite — confirmed rendered with undefined iteration count. The whole hero content reveals with the standard system: headline and background fade in, QR blocks fade from the left and right, and the mouse fades in, each over 1500ms.

## §4 How it works

This section has 100px vertical padding (80px top and 40px bottom on small screens) and a lime circle glow at the right centre, hidden on small screens. The title "How It Works" starts at opacity 0 translated down 40px; when half the section is visible it rises to place over 1500ms ease — confirmed rendered. The layout pairs a step navigation column, maximum width 680px, with a phone-shaped video slider. The four steps, in fictional wording, are: describe a tattoo and choose options; upload a reference if needed; upscale or edit your results; see how tattoos look on your body. Each step item is at most 282px wide with a 56px left offset except the first, an icon, and a content card whose border turns 2px lime on hover and on the active thumbnail, over 300ms.

When the navigation reveals, its items fade in one by one: opacity over 500ms ease with delays of 0ms, 300ms, 600ms, and 900ms, while three connector lines fade at 600ms, 900ms, and 1200ms — all confirmed rendered. The video slider shows one phone card at a time, 300px by 650px in the rendered capture, each holding a muted inline step video placeholder. On wide screens the slider is thumbnail-synced to the step navigation with speed 0, so selecting a step swaps the video instantly; the active video plays, and when it ends the slider advances to the next step and plays that video, pausing and rewinding the previous one. Playback starts when half the slider is visible. On screens 768px and below the step navigation hides, the slider becomes a swipeable row, and each video plays while half visible and pauses when scrolled away. The slider container itself reveals over 1500ms, and its slides transition width and transform over 1000ms.

## §5 Try it, recent works

The try-it section centres a 64px title in the spirit of "Try it on yourself" and a 26px lead line, maximum width 570px, saying the visitor can watch a future tattoo come to life on their own body with AI help, in your own wording. Below, a wide preview visual placeholder spans the container with gradient fades at its edges, revealing with a fade-up over 1500ms. Vertical padding is 100px, 40px on small screens.

The recent-works section centres its title and a 26px lead line, maximum width 680px, inviting visitors to discover an endless variety of designs and share their own. The gallery is a free-scrolling horizontal rail with 20px gaps (10px at the smallest breakpoint), slides sized automatically. Nine tiles are visible in the reference set; each tile is 216px wide and at least 500px tall, its content card at least 400px tall with 50px radius, overflow hidden, name and fictional city anchored at the bottom over the sixty-percent gradient. On small screens tiles shrink to 100px minimum width and 190px minimum height with 23px radius. Tiles reveal in sequence: each content card transitions over 700ms ease with a delay of 300ms multiplied by its position — the capture confirmed delays of 300ms, 600ms, 900ms, 1200ms, and 1500ms on the first five. The stylesheet carries this stagger rule out to one hundred positions, so a longer rail keeps the same 300ms step; cap your rail at the nine named tiles plus optional unlabelled extras only if you keep the stagger formula. Names are fictional first names with ages written in words and invented cities.

## §6 Reviews and counters

The reviews section opens with a small sticker label in the spirit of "Where art meets algorithm", then an oversized headline mixing text with pill image chips: design, customise, and personalise your perfect tattoo with the precision and artistry of AI, in your own wording, with two or three 100px by 64px pill placeholders inline. The title has a 200px bottom margin on desktop, 80px at tablet width, and 34px type on small screens. Below, five review cards sit in a slider showing five at desktop width, two at 768px, and one at 300px, with 20px gaps and previous/next controls. Each card shows a round 70px avatar placeholder with a 3px transparent border that turns lime on hover, a text box that fades in on hover over 300ms, a fictional reviewer name, a rating written in words such as "four point nine", and a two-sentence invented review praising style exploration, client collaboration, or previewing a design on skin before committing. Cards stagger in with the same 700ms duration and 300ms-per-position delay as the gallery.

Beneath the reviews, four counters animate when they enter the viewport, each once: downloads, positive reviews, monthly active users, and generated designs. The reference counting speeds are 50ms, 100ms, 150ms, and 1ms per step of one unit respectively; because final values are written in words in this build, animate a lime progress figure or count through neutral intermediate marks and settle on the worded value, preserving the relative speeds so the designs counter finishes fastest and the users counter slowest. Counter labels are 16px grey beneath each value.

## §7 Download, contact, footer

The download section repeats the conversion block: a centred title in the spirit of "Try a tattoo now", the two QR-and-button blocks separated by "Or", 100px vertical padding, and 120px edge fades top and bottom (50px on small screens). QR blocks reveal from the left and right over 1500ms.

The contact section has 200px vertical padding (60px on small screens) and a two-column block with an 80px gap (30px at tablet width, stacked and centred on small screens). The left column holds a title in the spirit of "Let's talk", a line saying the team is open to discussions and suggestions, and the example-domain address inside a sentence. The right column is a form card with three fields — name, email, and message — styled as 30px-radius inputs with lime text, and a lime submit button. Submitting is out of scope; the form must not send anything. An image placeholder anchors the section background.

The footer reveals with a fade-up over 1500ms. Its top block, between hairline borders of warm paper at ten percent, holds the logo, the four menu links with 48px gaps, and four social icons in lime that turn warm paper on hover over 300ms. The bottom row holds the copyright line with the current year, an uppercase studio credit in taupe that turns lime on hover, and a privacy link. On small screens the footer stacks, the menu centres in a column, and the bottom row reverses into a column.

## §8A Motion Table

Trust order: CDP-rendered values win over CSS-measured, which win over JS-literal. The reveal system is a scroll-triggered class addition: elements carrying the reveal classes start hidden only once scripting runs, then animate when they enter the viewport. "Scroll" states the trigger for each row.

| # | Element / trigger | From → to | Duration / delay / stagger | Easing | Scroll | Library + free alternative | Source |
|---|---|---|---|---|---|---|---|
| 1 | Header entrance on load | top -200px opacity 0 → top 0 opacity 1 | 2000ms, fill forwards | linear as rendered | independent | CSS keyframes; free: same | CDP-rendered |
| 2 | Hero headline, background, mouse fade in | opacity 0 → 1 | 1500ms | linear as rendered | independent on load | WOW + Animate.css fadeIn; free: IntersectionObserver + CSS | CDP-rendered |
| 3 | Section titles and lead text fade up | opacity 0, translateY up → opacity 1 at rest | 1500ms | linear as rendered | scroll into view | WOW + Animate.css fadeInUp; free: IntersectionObserver + CSS | CDP-rendered, 9 events |
| 4 | Side blocks fade from left / right (QR blocks, form, contact image, store buttons) | opacity 0, offset X → opacity 1 at rest | 1500ms | linear as rendered | scroll into view | WOW + Animate.css fadeInLeft / fadeInRight; free: IntersectionObserver + CSS | CDP-rendered |
| 5 | How-it-works title reveal | opacity 0 translateY(40px) → opacity 1 translateY(0) | 1500ms | ease | scroll, 50 percent visible threshold | IntersectionObserver adding a show class + CSS; free: same | CDP-rendered |
| 6 | Step navigation items reveal | opacity 0 → 1, four items | 500ms each, delays 0 / 300 / 600 / 900ms | ease | scroll, with row 5 | CSS nth-child delays; free: same | CDP-rendered |
| 7 | Step connector lines reveal | opacity 0 → 1, three lines | 500ms each, delays 600 / 900 / 1200ms | ease | scroll, with row 5 | CSS nth-child delays; free: same | CDP-rendered |
| 8 | Step video slider reveal and slide change | container opacity/transform → rest; slide width and transform | container 1500ms; slides 1000ms; thumbnail swap speed 0 | ease | scroll reveal; click or video-end advance | Swiper with thumbs; free: Embla or hand-rolled | CDP-rendered + JS-literal |
| 9 | Step videos playback | paused → playing; on end advance and play next, previous rewound | video length; start at 50 percent visibility | n/a | scroll into view; mobile plays per-video at 50 percent | IntersectionObserver + media events; free: same | JS-literal |
| 10 | Gallery and review tiles stagger in | opacity 0 → 1 per tile | 700ms each, delay 300ms × position | ease | scroll into view | CSS nth-child delays to 100 positions; free: same formula | CDP-rendered |
| 11 | Header link underline and colour hover | underline width 0 → full from centre; colour to lime | 300ms | ease | independent, hover | CSS; free: same | CDP-rendered |
| 12 | Buttons, step cards, review avatars, footer links hover | shadow, 2px or 3px lime border, colour and fill swaps | 300ms | ease | independent, hover | CSS; free: same | CDP-rendered |
| 13 | Scroll mouse arrow bounce | top -2px → top 12px, alternating | 2000ms, infinite | linear | independent | CSS keyframes; free: same | CDP-rendered |
| 14 | Mobile menu panel and overlay | panel off-canvas → in; overlay opacity 0 → 1 | panel 500ms active (1000ms resting declaration); overlay 300ms | ease | independent, burger click | CSS classes + body scroll lock; free: same | CSS-measured |
| 15 | Burger icon morph | lines → cross, stroke dash draw | dash 600ms delay 300ms; transform 500ms delay 200ms; open cross 400ms delay 250ms | ease as declared | independent, click | CSS; free: same | CSS-measured |
| 16 | Counters | zero → final worded value, once | step intervals 50 / 100 / 150 / 1ms per unit | linear steps | scroll into view, once | IntersectionObserver + interval; free: same | JS-literal |
| 17 | Works rail free scroll | horizontal drag / scroll with momentum | user-driven, 20px gaps | n/a | independent | Swiper free-mode; free: native overflow scroll with snap off | JS-literal |
| 18 | Reviews slider | five / two / one slides per view with prev-next | library default speed, 20px gaps | library default | independent, buttons and swipe | Swiper navigation; free: Embla | JS-literal |

Reduced motion: under `prefers-reduced-motion: reduce`, rows 2 to 7 and 10 show final states immediately, row 1 places the header at rest, row 13 stops, row 9 leaves videos paused on a labelled first frame with a play control, row 16 shows final values, and rows 11, 12, 14, and 15 collapse to 1ms. Rows 17 and 18 remain user-driven without autoplay.

## Responsive

Breakpoints are 1199px, 1100px, 1023px, 767px, and 479px, with slider breakpoints at 300px, 768px, and 1024px. At 1023px and below the header switches to the mobile logo and burger, the download button hides, the reviews title margin drops to 80px, review cards become statically positioned, and the contact gap narrows to 30px. At 767px and below the hero headline is 68px, section titles 48px, the QR row hides in favour of stacked store buttons, the step navigation hides and step videos play per visibility, the how-it-works glow hides, and the contact block stacks centred. At 479px and below the hero headline is 48px, section titles 36px, lead text 22px, section padding drops to 40px (60px for download, 80px top for how-it-works), gallery tiles shrink to 100px by 190px with 23px radius, and the download edge fades shrink to 50px. The rendered mobile capture at 390 by 844 confirms a 48px headline, a page height of about 6805px against 7057px on desktop, and no horizontal overflow. The container maximum is 1352px with 16px side padding on smaller screens.

## What does not exist

No pricing, subscription tiers, blog, sign-in, language switch, cookie banner, chat widget, search, FAQ accordion, team section, press logos, or app screenshots beyond the step videos and preview placeholder. No hero video — the hero background is a still image; video exists only in the four step cards. No ratings summary widget; ratings live inside review cards as worded values. No map, no office address, no telephone number. The form has exactly three fields and no file upload. Store destinations, privacy page, and social profiles are out of scope; their controls are present as labelled placeholders.

## Build

Build a single self-contained page with semantic landmarks: header, main with hero, how-it-works, try-it, works, reviews, download, and contact sections, and footer. Apply reveal start states from script so no-JavaScript visitors see everything. Use one IntersectionObserver at 50 percent threshold for the how-it-works show class and video start, and a standard reveal observer for the 1500ms fade system; a free reveal library is acceptable if durations stay 1500ms and directions match. Implement the step slider as a thumbnail-synced pair on wide screens with instant swap, advance-on-video-end, and per-video visibility playback at 768px and below. The works rail is free-scrolling with momentum; the reviews slider shows five, two, then one card with working previous and next buttons. Counters run once with the stated relative speeds and settle on worded values. All media are labelled placeholder panels at the stated sizes and radii; no external requests are required for the page to look complete. The burger is a button with expanded state, menu links close the menu, and every control is keyboard reachable with a visible lime focus outline.

## Verify

Check at 1920 by 1000 and 390 by 844. The header drops in over 2000ms on load. Hero content fades in over 1500ms and the scroll mouse arrow bounces every 2000ms. Scrolling to how-it-works rises its title over 1500ms, fades the four steps in at 300ms intervals, starts the first step video, and advances steps as videos end; selecting a step swaps instantly and its border turns lime. Gallery and review tiles fade in with 300ms-per-position delays over 700ms. Hover states answer in 300ms everywhere: underlines grow from the centre, borders turn lime, footer icons swap fill. Counters run once and settle on worded values. At mobile width the burger opens the menu over 500ms with the icon morphing to a cross, the headline is 48px, and nothing scrolls horizontally. With reduced motion emulated, all content is at rest, videos are paused with play controls, and counters show final values. With JavaScript disabled, every headline, step, review, and footer link is readable. No real brand, person, or store is named, no price or currency appears, and no placeholder panel is left unlabelled.
