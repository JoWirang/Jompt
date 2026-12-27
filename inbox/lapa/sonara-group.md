---
title: Aurora Cadence — Music Software for Every Creator
sourceUrl: https://www.mu.se/
siteType: Music, Film & Entertainment
author: agot
tags: music, products, sticky-cards, bold-type, ecosystem
---

# Aurora Cadence — Music Software for Every Creator

## Role

You are a senior front-end engineer building a single-page corporate homepage for Aurora Cadence, a fictional music-software group that owns a family of creator tools: a chord-chart library, a score archive, an audio editor, an audio-sharing platform, an app hub, a notation program, and a sheet-music publisher. You reproduce the measured layout, colour blocking, sticky product cards, and motion timing below using entirely fictional product names, fictional statistics, and labelled placeholder media. You never copy a real company name, product name, logo, statistic, photograph, or email address.

## Goal

Build one bold, poster-like homepage. A full-viewport hero image carries an enormous two-line headline. An about block states the group mission in huge type. Then seven full-height product cards stack and stick one over another as the visitor scrolls, each card a different saturated colour with its own logo placeholder, description, statistic row, image carousel, and call to action. A growing banner, careers and news teasers, and a dark footer with an email call to action close the page. Motion is restrained and mechanical: 200ms ease hovers, a 500ms ease-out nav underline, a 300ms ease carousel slide, and scroll-driven reveals; the loudness comes from colour and type scale, not from animation.

## Rules

- Fictional everything: brand, seven product names, statistics, headlines, and footer details are invented in this specification. Keep them fictional and do not import real-world figures.
- Labelled placeholder media only: every hero image, product screenshot, and logo is a flat colour field with a centred caption such as Placeholder image: notation software on a laptop, plus its aspect ratio. No real logos, screenshots, or portraits.
- Palette is limited to the hex values in section 1. Each product card owns exactly one saturated field colour; never blend two card colours in one card.
- Headlines use a grotesque display sans at weight 400 with 82 percent line-height; body copy uses a neutral sans. No serifs anywhere.
- Product cards are sticky: each card is 100vh tall on desktop, sticks at top 0, and the next card scrolls over it. On mobile the cards become auto height and stack normally.
- Motion timings are exact: hovers 200ms ease, nav underline 500ms ease-out, carousel transform 300ms ease, filter and media items 300ms ease. No bounce, no elastic, no autoplaying carousel, no video.
- Respect prefers-reduced-motion: reduce by disabling sticky stacking transforms, carousel animation, and hover translations while keeping all content reachable by normal scrolling.
- No pricing, no currency symbols, no download buttons that trigger real files, no login, no search, and no cookie banner in the replica.
- The page must not overflow horizontally at 1920px, 1440px, 1024px, 768px, or 390px. The measured mobile pass at 390 by 844px showed scroll width equal to inner width and a document height of 7640px.

# Replica Specification

## §1 Palette and type

Measured palette from the stylesheet custom properties:

- Ink black #141413 for text on light fields and for dark section backgrounds; near-black #19191a for one product card field; pure black #000000 only inside placeholder captions.
- Paper white #ffffff and off-whites #f2f2ef, #f2f1f4, #fafafa for light sections.
- Signal yellow #ffd706, the first product card field; sunbeam #fac400 for a later card.
- Cyan #1cf3ff and its near twin #19f3ff for buttons and one card accent; azure #5885ff and deep blue #000076 for the score-archive card.
- Berry #ff3254, coral #ff5703 with orange twin #ff5702, siren violet #a953ff, lavender #735fff, dark aubergine #260c44, aubergine #380054, and space navy #0f004d for the remaining card fields.
- Green #04ff82 and light green #84ff08 as small accents; milk cream #ffefdf for warm text on dark fields; brown #673900 for one publisher-card detail.
- Greys for hairlines and captions: #d9d9d9, #cccccc, #999999, #5e5e5e, #2a2a2a, #1c1c1c.

Typography:

- Display grotesque for headlines, weight 400, line-height 82 percent, letter-spacing tight. Free alternative: Archivo Expanded, Inter Tight, or Space Grotesk at weight 400 to 500.
- Body sans for paragraphs and labels, weight 400. Free alternative: Inter or Archivo.
- Hero headline scale measured from custom properties: base 9.875rem (158px), extra-large 14.375rem (230px), large 12.75rem (204px), medium 7.625rem (122px), small 7.5rem (120px), extra-small 6.25rem (100px). Use clamp so the headline never overflows; at 390px it wraps to three lines.
- Section headline scale: base 100px, extra-large 140px, large 120px, medium 100px, small 60px, extra-small 54px.
- Body text 20px base, 24px at large widths; small body 18px, dropping to 16px on mobile; nav links 18px; card statistic numbers 64px display type with 14px uppercase labels beneath.
- Utility spacing scale measured in the stylesheet: 10px, 14px, 16px, 18px, 20px, 24px, 30px, 40px, 60px, 80px, 120px. Page side padding uses the 20px axis token on desktop, about 40px effective with the container, and 10px on small screens; content max-width token is 2500px, effectively full-bleed.

Shape: pill buttons at 100vw radius; cards square-cornered and full-bleed; hairline dividers 1px. The primary card call to action is a dark pill with 18px vertical and 32px horizontal padding, 1px border, 16px label. The secondary pill is cyan #1cf3ff with 23px vertical padding, 30px right and 54px left padding, ink text.

## §2 Header and hero

Header: fixed top bar over the hero, transparent, height about 58px. Left: fictional wordmark Aurora Cadence as a text logo placeholder. Right: nav links Products, About, Careers, Events, Newsroom at 18px with 48px to 80px gaps; Products is a submenu toggle. Each nav link carries an underline pseudo-element whose width animates over 500ms ease-out on hover, measured in the rendered capture as four width transitions at 500ms ease-out. Clicking Products opens a full-width submenu panel about 502px tall on desktop listing the seven fictional products with small colour swatches and a close button; the panel backdrop fades with a 300ms ease backdrop-filter and background transition. On mobile the nav becomes a full-height overlay with 80px display links at 73 percent line-height.

Hero: a 100svh image container, overflow clipped, filled with a labelled placeholder image, aspect ratio 16 by 9, caption Placeholder image: musician silhouetted against stage light, object-fit cover, object-position 50 percent 50 percent, shifting to 20 percent 50 percent on narrow screens. Over it, bottom-left, the headline Aurora Cadence. Unleash your sound in the display grotesque at the hero scale, white #ffffff, two lines, with the word sound possibly in cyan #1cf3ff. A scroll cue pill sits bottom-right. The hero has no video, no canvas, and no animated gradient; the served markup contains zero video elements.

## §3 About block

White section, generous padding. Eyebrow About in 14px uppercase. A mission statement in section-headline type: We are a team of creatives, music lovers, and audio obsessives, building tools loved by hundreds of millions of players worldwide. Below, a two-column row: left, a paragraph explaining that the group builds world-leading tools that empower musicians everywhere, with fictional download, tab, and score counts woven into the sentence; right, a Learn more pill button. A hairline rule separates this block from the product stack.

## §4 Seven sticky product cards

Each card: 100vh tall, position sticky top 0, overflow clipped, 40px grid gaps, 48px bottom padding. Card header grid: logo placeholder 280px column, product name headline, and a More link; at wider widths the header uses 214px side columns. Body grid: left column description paragraph at 20px with a Go to product pill; right column an image carousel with labelled placeholder slides, previous and next arrow buttons, and pagination bullets. Statistic row: two or three stats, number in 64px display type, label in 14px uppercase. Cards in order, all fictional:

1. Chord Atlas, yellow #ffd706 field, ink text. The best platform for musicians to learn and play the songs they love. Stats: 2.1M chord charts to play, 30M monthly active users, 102M app downloads. These figures are fictional placeholders in the same shape as the layout requires.
2. Score Vault, deep blue #000076 field, white text. The largest online sheet-music collection in its fictional world. Stats: 3.6M total scores, 1.2M publisher scores, 100M yearly visitors.
3. Waveforge, coral #ff5703 field, ink text. The number one audio recording and editing app. Stats: 100M downloads since launch, 8M downloads of the latest version.
4. Streamline Audio, violet #a953ff field, white text. A fast-growing free platform for music, podcasts, and more. Stats: 5.1M audio tracks, 11M registered users, 12K daily uploads.
5. Cadence Hub, cyan #1cf3ff field, ink text. One hub for all your creative apps. Stats: 8.1M total installs, 2M monthly active users, 25K daily product downloads.
6. Notation Studio, near-black #19191a field, white text. Popular composition and notation software, advanced, easy to use, and completely free. Stats: 12M desktop downloads, 1.5M monthly active users.
7. Heritage Press, milk cream #ffefdf field, ink text with brown #673900 details. A home for music publications. Stats: 5M songs in the collection, 200K original titles, 6K digital books.

Carousel behaviour per card: slides translate horizontally with a 300ms ease transform transition, measured in the rendered capture when the next button was activated; pagination bullets transition all properties over 200ms ease; arrows are 48px circles. No autoplay, no loop requirement, swipe enabled on touch. The call-to-action pill lifts translateY(-4px) on hover over 200ms ease, confirmed in the capture by the computed matrix settling at -4px and two transform transitions at 200ms ease.

## §5 Growing banner, careers, news

After the last card, a white section with the headline And we are still growing in section type, the word growing letterspaced playfully across the line. Two teaser blocks side by side: Join the Aurora team with a See all vacancies pill, and Explore news and features with a See all news pill. Each teaser has a labelled placeholder image, aspect ratio 4 by 3. Upcoming and archive list items, if shown, transition all properties over 300ms ease on hover, and the archive button lifts over 200ms ease like the card call to action.

## §6 Footer

Dark ink #141413 footer, white text. Top: an Email us headline at section scale with a copy-email pill; clicking copies a fictional address at a placeholder domain written mid-sentence so it never ends a sentence, for example write to hello at aurora-cadence dot example for partnerships, and shows a small Copied confirmation. Link columns: Careers, Partnerships, Press, Back to top; then the seven product names as external-style links with small arrow icons whose colour transitions over 200ms ease, measured as three colour transitions at 200ms ease in the capture. Social row: three text links labelled Facebook, Instagram, LinkedIn as plain fictional links. Bottom row: a fictional copyright line spanning 1998 to 2025, Download press kit, Privacy policy, Terms of service. Footer link underlines animate width over 500ms ease-out, same as the nav.

## §8A Motion Table

Evidence labels: CDP means a rendered animation event captured from the live page; CSS means a measured stylesheet declaration; JS means a script literal. CDP outranks CSS, which outranks JS. Standard, media-blocked, and load-plus-long-wait captures each recorded only one consent-banner animation, which is excluded as an artefact. The interact capture, after accepting consent and hovering and clicking real controls, recorded 20 events; excluding the two consent artefacts leaves 18 genuine events listed below. Scroll-driven headline and card reveals are driven by a script animation library using requestAnimationFrame, so they produce no CDP animation events; their absence from the event list is recorded honestly and their timing is specified from CSS and JS evidence instead of being invented as CDP values.

| # | Trigger | Element | From to | Duration and delay | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Evidence |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Hover or focus | Nav link underline pseudo-element | width 0 to width 100 percent | 500ms, delay 0ms | ease-out | None | CSS transition width 0.5s ease-out; free alternative identical native CSS | Instant underline | CDP 4 width transitions 500ms ease-out; CSS nav-link after width 0.5s ease-out |
| 2 | Hover or focus | Footer link underline | width 0 to width 100 percent | 500ms, delay 0ms | ease-out | None | CSS transition; free alternative identical | Instant | CSS footer link after width 0.5s ease-out, same rule family as row 1 |
| 3 | Hover | Product call-to-action pill | translateY(0) to translateY(-4px) | 200ms, delay 0ms | ease | None | CSS transition transform .2s; free alternative identical | No lift | CDP 2 transform transitions 200ms ease and computed matrix at -4px; CSS product-cta-button transition transform .2s, hover translateY(-4px) |
| 4 | Hover | Secondary cyan pill and load-more pill | colour and background swap | 200ms, delay 0ms | ease | None | CSS transition all .2s; free alternative identical | Instant swap | CSS btn-secondary and btn-secondary-load transition all .2s with hover colour rules |
| 5 | Carousel next, previous, or bullet click | Product carousel track | translateX between slides | 300ms, delay 0ms | ease | None; swipe on touch | Swiper 12 bundle measured in page assets; free alternative is a hand-rolled scroll-snap track with the same 300ms ease | Instant slide change | CDP 1 transform transition 300ms ease on the carousel wrapper; JS carousel bundle present |
| 6 | Slide change or hover | Carousel pagination bullets | size and opacity emphasis | 200ms, delay 0ms | ease | None | CSS transition all .2s on bullets; free alternative identical | Instant | CSS swiper-bullet transition all .2s |
| 7 | Hover | Footer external-link arrow icons | colour grey to yellow accent | 200ms, delay 0ms | ease | None | CSS transition all .2s; free alternative identical | Instant | CDP 3 colour transitions 200ms ease; CSS footer-ext-link icon transition all .2s |
| 8 | Products toggle click | Submenu backdrop | backdrop-filter blur and background fade in | 300ms, delay 0ms; captured opacity partials settled in 10ms steps during interruption | ease | Locks page scroll while open | CSS transition backdrop-filter 0.3s ease, background 0.3s ease; free alternative identical | Instant panel, no blur animation | CDP 8 backdrop opacity transitions; CSS backdrop transition 0.3s ease |
| 9 | Hover | Filter items, media items, upcoming items | background and opacity emphasis | 300ms, delay 0ms | ease | None | CSS transition all .3s; free alternative identical | Instant | CSS filter item, media item, upcoming item transition all .3s |
| 10 | Hover | Archive button and media download button | translateY lift and colour swap | 200ms, delay 0ms | ease | None | CSS transition all .2s; free alternative identical | No lift | CSS archive-button and media download button transition all .2s |
| 11 | Scroll into view | Headlines and card content | opacity 0 and translateY(40px) to opacity 1 and translateY(0), split-line headline reveal | 500ms to 600ms typical script durations, stagger near 80ms per line | Power ease-out family from script defaults | ScrollTrigger-style start at 80 percent viewport height, once | GSAP with ScrollTrigger and SplitText measured in page assets, plus Lenis smooth scroll; free alternative is IntersectionObserver plus CSS transitions at the same durations | Content visible, no transform, native scroll | JS gsap, ScrollTrigger, SplitText, lenis bundles present; JS duration literals 500ms x82, 300ms x20, 200ms x7, 600ms x2; no CDP events because rAF-driven |
| 12 | Scroll | Sticky product cards | next card covers previous, previous scales to 0.98 | scrubbed to scroll position | linear scrub | Sticky top 0 stacking, 100vh each | CSS position sticky plus optional script scale; free alternative sticky alone | Normal stacking, no scale | CSS home-products card height 100vh, position sticky, top 0, overflow clip |
| 13 | Hover | Product link rows in submenu | background colour sweep | 200ms, delay 0ms | ease | None | CSS transition all .2s; free alternative identical | Instant | CSS link-product and link-product-item transition all .2s |

Excluded artefacts, recorded honestly and not to be rebuilt: a consent banner slide-down at 350ms ease-out with 300ms delay and a consent icon fade-in at 300ms, plus consent toggle transitions at 150ms ease-out, a lightbox spinner at 800ms linear infinite, and a carousel preloader spin at 1000ms linear infinite. The served homepage contains no video element, no mp4 or webm source, and no canvas; do not add any. Script easing literals in the bundle are the standard quadratic and quartic families, for example cubic-bezier(0.25,0.46,0.45,0.94) and cubic-bezier(0.215,0.61,0.355,1), labelled JS.

## Responsive

Measured breakpoints: 479px, 767px, 991px, 1280px, and 1440px, plus carousel breakpoints at 600px, 768px, 992px. At or below 991px the desktop nav hides and the mobile overlay nav appears with 80px links; product card headers collapse to two columns with 20px side padding; cards become auto height with 64px bottom padding and stop sticking; the secondary cyan pill hides and its compact variant shows. At or below 767px the hero headline uses the 120px small token wrapping to three lines, statistic numbers drop to 40px, and carousel slides show one at a time. At or below 479px side padding is 10px and buttons stretch full width. The 390 by 844px pass measured no horizontal overflow and a 7640px document height. Touch targets stay at least 44px.

## What does not exist

No video hero, no audio player, no canvas visualiser, no pricing, no currency figures, no checkout, no account login, no search, no blog article bodies, no newsletter modal, no chat widget, no cookie banner in the replica, no cursor follower, no dark-mode toggle, and no autoplay anywhere. Statistics are static text and do not count up. The submenu is the only overlay.

## Build

Build a single static page with semantic header, main, section, and footer elements. Custom properties: --ink #141413, --yellow #ffd706, --cyan #1cf3ff, --berry #ff3254, --coral #ff5703, --violet #a953ff, --blue #000076, --cream #ffefdf. Load a grotesque display sans and a neutral sans with font-display swap. Product cards use position sticky with top 0 and height 100vh on desktop. Carousels may use Swiper 12 from a public CDN or a scroll-snap track; either way the slide transition is 300ms ease and bullets transition 200ms ease. Scroll reveals use GSAP ScrollTrigger with SplitText and Lenis, or the free IntersectionObserver alternative at 500ms to 600ms with 80ms line stagger. Nav and footer underlines are pseudo-elements transitioning width 500ms ease-out. All media are labelled placeholder divs with role img and aria-labels. The copy-email button uses the clipboard API with a visible confirmation and a fallback that selects the text.

## Verify

Check 1920px, 1440px, 1024px, 768px, and 390px for zero horizontal overflow and confirm the mobile document height is near 7640px at 390 by 844px. Hover every nav link and confirm the underline sweeps in 500ms ease-out; hover a product pill and confirm it lifts exactly 4px over 200ms ease; advance each carousel and confirm a 300ms ease slide with 200ms bullet transitions; open and close the Products submenu and confirm the 300ms backdrop fade. Scroll the product stack and confirm each 100vh card sticks while the next covers it, then confirm reduced-motion mode removes transforms and smooth scrolling while keeping every card reachable. Confirm no real names, logos, statistics, photographs, prices, or currency symbols appear, every image is a labelled placeholder, and focus states are visible on all interactive elements.
