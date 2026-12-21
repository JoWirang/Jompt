---
title: Laterline — Strategy, Brand, Web and Product Studio
sourceUrl: https://afternow.co
siteType: Portfolio
author: agot
tags: agency portfolio, case study grid, testimonial slider, logo marquee, video cards
---

# Laterline — Strategy, Brand, Web and Product Studio

## Role

You are a senior front-end engineer and motion designer building a single-page agency portfolio homepage. You work from measured values only: every colour, size, duration, delay, stagger and easing in this specification is given as an exact number, and anything marked "not recorded" must be implemented with the stated fallback rather than an invented flourish.

## Goal

Build the homepage of Laterline, a fictional strategy, brand, web and product studio for business-to-business companies at turning points. The page is a long, white, editorial scroll: a fixed header, a display-size hero headline with a showreel video, a featured-work grid of video case cards, a scrolling client logo wall, a testimonial slider with metric callouts, an expandable services list, a journal row, and a large closing call to action with a newsletter form in the footer. All brand names, people, clients, metrics and copy in your build are the fictional ones written below.

## Rules

- Fictional content only. Use the studio name Laterline, the invented client names, invented people and invented metrics exactly as written in this specification. Do not substitute real companies, real people or real places.
- No currency symbols anywhere. Any amount of money is written out in words, for example "four million pounds of pipeline influenced".
- Media are labelled placeholder boxes, never photographs of people. Video areas are muted, looping, inline placeholder panels with a centred label such as "Showreel video placeholder, 16:9" and a poster-colour background; if you wire real video elements, keep them muted, looping, playsinline and lazy-loaded.
- Contact details are fictional. The only email address is hello@laterline.example and it must appear mid-sentence, never at the end of a sentence. No telephone numbers and no postal addresses.
- Specific numbers only: pixel sizes, hex colours, millisecond durations and named easings from this specification. Do not use vague motion words in code comments or class names.
- Self-contained build: one page, no external design files, no references to source material. Fonts may be loaded from a public font CDN or substituted with the named fallbacks.
- Respect prefers-reduced-motion: reduce by applying the fallback column of the motion table.
- Keyboard access: every interactive element is reachable by tab, the services rows and the slider controls are real buttons, and focus rings use a 2px solid #6e56ff outline offset by 2px.

# Replica Specification

## §1 Palette and type

Measured palette (CSS custom properties on the root element):

- Paper white: #ffffff (body background, header background).
- Ink black: #000000 (body text, header text and logo).
- Grey 900: #151513. Grey 800: #272824. Grey 700: #42433d. Grey 600: #5c5e55. Grey 500: #77786d. Grey 400: #9c9e94. Grey 300: #c1c2bc. Grey 200: #dadbd7. Grey 100: #f0f0ef.
- Accent green: #4ed64e. Dark moss: #4d4d0f. Celeste: #bdfff3. Yellow: #ffff8c. Orange: #fd8a65. Deep blue: #276284. Light blue: #aadcff. Purple: #6e56ff. Malva lilac: #e7d8ee.
- Case-card tint panels rotate through the accent set: celeste #bdfff3 behind healthcare work, light blue #aadcff behind finance work, malva #e7d8ee behind artificial-intelligence work, yellow #ffff8c behind sport work, orange #fd8a65 behind enterprise work, green #4ed64e behind support-tooling work.
- Default transition tokens: duration 350ms, easing cubic-bezier(0.17, 0.17, 0.20, 1.00). These two tokens drive most hover and state changes on the page.

Type system (fluid clamp scale, root font size 16px):

- Primary and secondary family: a humanist grotesque (a licensed grotesque on the original); substitute Inter or "Helvetica Neue", Arial, sans-serif. Mono family for eyebrow labels, tags and metrics: a grotesque mono (licensed mono on the original); substitute "IBM Plex Mono", monospace. Heading weight 500; body weight 400; semibold 600 and bold 700 available for emphasis.
- Display 1: clamp(58px, 33px + 5.217vw, 106px), line-height 1.09, letter-spacing -0.05em.
- Display 2: clamp(44px, 22px + 4.565vw, 86px), line-height 1.09, letter-spacing -0.05em.
- H1: clamp(34px, 16.3px + 3.696vw, 68px), line-height 1.09, letter-spacing -0.05em.
- H2: clamp(30px, 17.5px + 2.609vw, 54px), line-height 1.11, letter-spacing -0.04em.
- H3: clamp(26px, 16.6px + 1.957vw, 44px), line-height 1.11, letter-spacing -0.04em.
- H4: clamp(22px, 14.7px + 1.522vw, 36px), line-height 1.11, letter-spacing -0.04em.
- H5: clamp(20px, 15.8px + 0.87vw, 28px), line-height 1.11, letter-spacing -0.03em. H6: clamp(18px, 15.9px + 0.435vw, 22px), line-height 1.2, letter-spacing -0.03em.
- Body sizes: extra-large clamp(20px, 17.9px + 0.435vw, 24px) at line-height 1.3; large clamp(18px, 17px + 0.217vw, 20px) at 1.35; base clamp(16px, 15px + 0.217vw, 18px) at 1.4; medium clamp(14px, 13px + 0.217vw, 16px) at 1.45; small clamp(13px, 12.5px + 0.109vw, 14px) at 1.5; extra-small fixed 12px at 1.5. Letter-spacing is -0.02em across body sizes, -0.025em at extra-large.
- Spacing scale: 4px, 8px, 12px, clamp(14px, 13px + 0.217vw, 16px), clamp(16px, 11.8px + 0.87vw, 24px), clamp(24px, 19.8px + 0.87vw, 32px), clamp(32px, 27.8px + 0.87vw, 40px), clamp(42px, 30.5px + 2.391vw, 64px), clamp(54px, 32px + 4.565vw, 96px), clamp(64px, 30.6px + 6.957vw, 128px), clamp(100px, 68.7px + 6.522vw, 160px), clamp(124px, 85.9px + 7.391vw, 192px).
- Corner radii: content panels 12px (0.75rem, the dominant radius, used 21 times), large cards 24px, medium 8px, small 4px, pills 100px, circles 50 percent. Tag gap 4px.
- Header height 62px (3.875rem); logo height 32px.

## §2 Fixed header and menu

- The header is position fixed, top 0, left 0, width 100 percent, z-index 999, background #ffffff, with the bottom-left and bottom-right corners rounded at 12px so the bar reads as a white card floating over scrolled content. Header text and logo colour #000000.
- Left: the Laterline wordmark as text, 32px tall, weight 600, letter-spacing -0.04em. Centre-left: primary navigation links in order — Work, Services, About us, Careers, Journal, Contact — set at the medium body size (14px to 16px), weight 500, gap 32px. Right: a pill call-to-action button labelled "Let's collaborate" and a menu toggle made of four 6px dots in a 2 by 2 grid.
- Two featured case-study shortcuts sit inside the expanded menu panel: a thumbnail placeholder labelled "Case study" with the fictional client name "Northfield Health", and a second labelled "Case study" with "Ledgerly". The expanded panel also repeats the five service names (Strategy, Brand, Website, Product, Development), an About us group (Clients, Careers, Journal, Contact) and social links: Instagram, Dribbble, X, LinkedIn.
- A full-screen navigation backdrop sits behind the expanded panel; it fades with opacity over 300ms, easing ease (CDP rendered). The header action cluster toggles visibility and transform over 250ms, easing ease (CDP rendered).
- Skip-to-content link is the first focusable element, visually hidden until focused.

## §3 Hero

- Top padding clears the 62px fixed header, then a section gap from the spacing scale (clamp 64px to 128px).
- H1 at Display 1 size: "Partners in your digital journey." Set on two lines at desktop width, weight 500, colour #000000, maximum width about 12 characters per line break as typed.
- Below the headline, a full-width 16:9 showreel panel, radius 12px, background grey 900 #151513, containing a muted looping inline video placeholder labelled "Showreel video placeholder" and a circular Play button, 72px diameter, white background, black triangle glyph, bottom-left inset 24px. The word "Play" appears beside the button in mono 12px uppercase.
- Intro paragraph at extra-large size, maximum width 72ch: "Laterline builds the digital systems ambitious companies run on. Strategy, brand, web and product, carried by one team from direction to build, so each discipline supports and informs the others. We partner with business-to-business companies at turning points: together we build systems that work today and adapt to wherever the business goes next."
- A pill button "Explore our work" (black background #000000, white text, radius 100px, padding 14px 24px) with a small arrow icon that performs the button-icon clip animation on hover (see §8A).
- A row of five service tags under the paragraph: Strategy, Brand, Website, Product, Development. Each tag is a pill, 1px solid #dadbd7 border, mono 12px uppercase, padding 6px 12px, gap 4px.

## §4 Featured work grid

- Section heading is visually quiet: the grid follows the hero directly with a 12px-radius panel rhythm. Eight case cards in a two-column grid at desktop (gap 24px), one column below 768px. Every card: a 4:3 media panel (radius 12px, accent tint background, muted looping video placeholder labelled with the client name plus "case film placeholder"), then a row of mono 12px uppercase service tags, then the client name at H4 size, a one-line outcome statement at large body size, and a metric line in mono small text, colour grey 600 #5c5e55.
- Card 1: Northfield Health — "Trust, clarity and consistency for a growing healthcare platform." Metric: "4 year partnership, 4 product ecosystem." Tags: Strategy, Brand, Website, Development. Tint celeste #bdfff3.
- Card 2: Ledgerly — "Bringing flow and clarity to financial automation." Metric: "2+ year partnership." Tags: Strategy, Brand, Website, Development. Tint light blue #aadcff.
- Card 3: Cogniq — "Making machine intelligence tangible for enterprises in transition." Metric: "Rebrand delivered in 100 days." Tags: Strategy, Brand, Website. Tint malva #e7d8ee.
- Card 4: Pilotline — "Where enterprise strength meets startup agility." Metric: "Identity refresh plus full web system." Tags: Strategy, Brand, Website, Development. Tint yellow #ffff8c.
- Card 5: Courtly — "Bringing the energy of sport into software." Metric: "Brand for 3 million plus players." Tags: Strategy, Product. Tint orange #fd8a65.
- Card 6: Datapoint — "Pushing the edge of what a data product could feel like." Metric: "2 projects, valuation growth over three years." Tags: Strategy, Brand. Tint grey 100 #f0f0ef.
- Card 7: Voicebridge — "Turning brand equity into a system built to scale." Metric: "Annual recurring revenue past one hundred million pounds." Tags: Strategy, Brand, Website, Development. Tint green #4ed64e.
- Card 8: Helpdeskly — "A unified experience across four products, three years in the making." Metric: "4.7 store rating, 10,000 plus companies." Tags: Strategy, Product. Tint deep blue #276284 with white text on the panel label.
- Card media scale on hover is not recorded; use transform scale 1 to 1.03 over 400ms, easing ease, as the stated fallback (a 400ms transform transition exists in the measured CSS census).

## §5 Client logo wall

- Eyebrow in mono 12px uppercase: "Our clients". Paragraph at H3 size, maximum width 60ch: "We understand the demands of digitally focused organisations navigating change inside and out. We work closely with ambitious leaders inside those organisations who are seeking clarity, craft and a true partner."
- Below, a logo wall: three stacked rows of fictional client wordmarks (Northfield Health, Ledgerly, Cogniq, Pilotline, Courtly, Datapoint, Voicebridge, Helpdeskly, plus four more invented names: Fenwick Cloud, Alto Freight, Mira Health, Sable Security). Each row is a track translating from 0 to -100 percent of its own width, linear, infinite; the rendered duration measured in the browser is 56000ms per loop (CDP rendered), overriding a 20000ms stylesheet default. Rows alternate direction only if you duplicate the track; the measured keyframes run translateZ(0) to translate3d(-100%, 0, 0), so duplicate each row's content twice for a seamless loop and pause on hover.
- Wordmarks are text only, weight 600, 20px, colour grey 700 #42433d, gap 64px, row height 72px, separated by 1px #f0f0ef rules.

## §6 Testimonial slider

- Eyebrow: "Our partnerships". A slider with nine slides, one visible at a time at desktop, arrow controls (previous and next circular buttons, 48px, 1px solid #dadbd7) at the top right. Slide layout: left column holds the client logo as text wordmark, the quote at H4 size, then author name (weight 600) and role (grey 600); right column holds two achievement blocks, each a large metric at Display 2 size with a mono 12px caption under it. Author imagery is a labelled placeholder box, 64px square, radius 12px, text "Author portrait placeholder" — never a photograph.
- Slide content (fictional people and metrics):
  1. "Laterline took us through a complete rebrand from scratch, including logos, design system and website, and has been evolving it with us ever since. Perceptive, dependable, and technically excellent." — Priya Nair, Director of Growth Marketing, Cogniq. Metrics: 100 days to a machine-intelligence-first rebrand; 700 plus employees.
  2. "Extremely authentic, and their subject-matter expertise speaks for itself. Highly process-oriented and very flexible with different customers." — Marta Ellingsen, Head of Brand and Digital Experience, Helpdeskly. Metrics: 3 products unified into one brand; 20,000 plus business customers.
  3. "I have partnered with Laterline across multiple organisations over the past seven years. Every time they bring passion and curiosity that unlocks design solutions that deliver." — Tom Ellery, Head of Product, Fenwick Cloud. Metrics: 5 teams supported; 3 plus years of partnership.
  4. "Our team is in the middle of our fourth website project with Laterline following impactful results through cleaner product narratives and stronger brand equity." — Maxwell Hart, Director of Marketing, Alto Freight. Metrics: +54 percent inbound sales pipeline from the websites; +18 percent conversion in year one.
  5. "The positive feedback from customers was instantaneous. But it was the data on conversion rates that stood out." — Casey Alden-Wells, Chief Marketing Officer, Ledgerly. Metrics: +27 percent conversion in the first 30 days; two funding rounds raised following launch.
  6. "Fantastic to work with. The quality of work and professionalism throughout has been consistently high, and the team is organised with great creative ideas." — Cody Lindqvist, Senior Digital Marketing Manager, Sable Security. Metrics: one funding round raised following launch; fourteen billion pounds of cloud spend managed by clients.
  7. "We have enjoyed working with Laterline for years, redesigning our complete product offering across mobile apps, chat widget, helpdesk and web app." — Baptiste Renard, Founder and Chief Executive, Helpdeskly. Metrics: 4.7 store rating; 4 products in one design language.
  8. "We needed a complete rebrand — new name, positioning, messaging and identity. From day one Laterline proved to be the right partner." — Kim Wexford, Senior Brand Project Manager, Mira Health. Metrics: 2 plus years of partnership; full identity launched in one quarter.
  9. "Laterline supported our full rebrand across identity, website, content and marketing assets. Collaborative, responsive and detail-oriented throughout." — Christine Dahl, Chief Marketing Officer, Voicebridge. Metrics: 4 months to launch product and website; 2 projects completed.
- Slider mechanics: horizontal slide transition; the measured stylesheet contains a preloader spin keyframe (rotation 0deg to 1turn, 1000ms linear infinite) for slide media loading. Slide change duration and autoplay interval are not recorded; use 600ms, easing cubic-bezier(0.17, 0.17, 0.20, 1.00), no autoplay, as the stated fallback. Keyboard arrows move slides when the slider has focus.

## §7 Services list

- H2: "We bring together strategy, design and technology to build systems that flex as your future unfolds." Pill button beside it: "Explore our services".
- Five full-width rows separated by 1px #dadbd7 rules. Each row: service name at H3 size on the left, a paragraph at large body size in the middle column (maximum 56ch), and a text link "Explore Strategy" (and so on) with arrow icon on the right. Rows expand and collapse with grid-template-rows transitioning over 400ms, easing ease (CSS measured); the collapsed state shows the name and first line, the expanded state shows the full paragraph.
- Strategy: "We establish clarity and direction before anything gets built. Discovery, benchmarking and team alignment that grounds decisions in insight, not assumptions. It is usually where a partnership starts: the business has moved forward, and how it shows up has not yet."
- Brand: "We design visual and verbal systems that resonate and endure. Guidelines, component libraries and assets built for consistency, not decoration. For companies that have outgrown their brand, identity is built alongside strategy, web and product, so one system works everywhere it matters."
- Website: "We build brand-led marketing sites that work hard for your business. Clear messaging, smooth user journeys, and a content system with guardrails baked in. Designed and built by one team, whether it is a redesign following a rebrand or a first site that has to earn trust."
- Product: "We design and build digital products that solve real problems and adapt as things change: interaction flows, interfaces and component libraries, validated early through prototyping and testing. For software and enterprise teams in complex, data-heavy territory."
- Development: "We build what we design: backend, front-end, mobile, content systems, machine-intelligence integration and cloud, in-house. Product designers and developers work hand in hand to create products, platforms and websites built for growth, performance and long-term flexibility, not just launch day."

## §8 Journal and footer

- H2: "News, insights, and the things we are obsessing over." Pill button: "Read our latest".
- Four article cards in a row at desktop (two columns below 992px, one below 576px). Each card: 16:10 placeholder panel labelled "Article image placeholder", mono 12px category and "Journal" label, title at H5 size, and a "Read article" text link. Titles: "What happens when a product outgrows its design system" (Design); "Before the brief" (Business); "A four-year partnership, from first product audit to one design system behind four products" (News); "What we automate in the project team, and what we never will" (Business).
- Closing block: H3 "Let's explore what's next" at Display 2 size, pill button "Let's collaborate" (black on white inverted over a grey 900 #151513 panel, radius 12px, padding clamp 64px to 128px vertical).
- Newsletter row: label "Join our newsletter", email input (radius 100px, 1px solid #dadbd7, padding 14px 20px) and "Subscribe" pill button. Helper text: "By signing up to receive emails from Laterline, you agree to our Privacy Policy. We are responsible with your data. Unsubscribe anytime." Success message replaces the form: "Thanks for subscribing. Keep an eye on your inbox." A honeypot field labelled "Leave this field empty" is present but visually hidden. Questions go to hello@laterline.example during office hours.
- Footer bottom row: social links Instagram, Dribbble, X, LinkedIn; legal links Privacy Policy and Cookie Policy; copyright line "© Laterline 2012-2026. All Rights Reserved."; a "Manage consent" button that reopens the consent banner.
- Consent banner: fixed bottom-right card, radius 12px, white background, text "We use cookies to improve your experience and analyze site usage.", category rows Functional (always active), Preferences, Statistics, Marketing, and buttons Accept, Deny, Manage, Save preferences. It enters with translate and opacity over 400ms, easing ease (CDP rendered).

## §8A Motion Table

Library: GSAP with ScrollTrigger, ScrollSmoother and SplitText is verified in the shipped script bundles, together with Lenis smooth scrolling and Swiper for the testimonial slider. Free alternatives: GSAP core and ScrollTrigger are free from the public CDN; replace ScrollSmoother and SplitText (club plugins) with Lenis (free, MIT) plus a hand-rolled line splitter; Swiper is free (MIT). Every row below also states its reduced-motion fallback: under prefers-reduced-motion: reduce, set all durations to 0ms, show final states immediately, stop the logo wall and marquee, disable smooth scrolling, and keep video placeholders static. The measured stylesheet contains no reduce block and one no-preference block, so the fallback is a build requirement, not a measured behaviour.

| # | Element / trigger | Property from → to | Duration ms | Delay / stagger ms | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Client logo wall rows, continuous | transform translateZ(0) → translate3d(-100%, 0, 0), infinite loop | 56000 | 0 | linear | CDP rendered |
| 2 | Header action cluster, menu toggle | visibility hidden → visible; transform translateY(-8px) → translateY(0) | 250 | 0 | ease | CDP rendered |
| 3 | Navigation backdrop, menu open | opacity 0 → 1 | 300 | 0 | ease | CDP rendered |
| 4 | Consent banner, first visit | translate 24px down → 0; opacity 0 → 1 | 400 | 0 | ease | CDP rendered |
| 5 | Button arrow icon, hover in | clip-path inset(0) → inset(0 0 0 100%) at 40 percent, re-enters from left inset(0 100% 0 0) → inset(0) | 350 | 0 | ease-out | CSS measured |
| 6 | Button arrow icon, hover out | clip-path inset(0) → inset(0 100% 0 0) at 40 percent, re-enters from right → inset(0) | 350 | 0 | ease-out | CSS measured |
| 7 | Text marquee strip, continuous | transform translateZ(0) → translate3d(-100%, 0, 0), infinite | 10000 | 0 | linear | CSS measured |
| 8 | Gradient panel background, continuous | background-position 0 50% → -300% 50%, infinite | 16000 | 0 | linear | CSS measured |
| 9 | Slider media preloader, while loading | transform rotate(0deg) → rotate(1turn), infinite | 1000 | 0 | linear | CSS measured |
| 10 | Default hover/state transitions (background, transform) | background and transform between states | 350 | 0 | cubic-bezier(0.17, 0.17, 0.20, 1.00) | CSS measured |
| 11 | Link and tag hover | opacity 1 → 0.7; background transparent → #f0f0ef | 250 | 0 | ease | CSS measured |
| 12 | Services row expand/collapse, click | grid-template-rows 0fr → 1fr | 400 | 0 | ease | CSS measured |
| 13 | Services grid columns reflow | grid-template-columns between layouts | 400 | 0 | ease | CSS measured |
| 14 | Dialog/panel open | opacity 0 → 1, transform translateY(12px) → 0, display and overlay allow-discrete | 300 | 0 | ease-out | CSS measured |
| 15 | Clip reveal on media panels | clip-path inset(0 0 100% 0) → inset(0) | 250 | 0 | ease-out | CSS measured |
| 16 | Card corner radius on hover | border-radius 12px → 24px | 250 | 0 | ease-out | CSS measured |
| 17 | Accordion height change | height 0 → auto, opacity 0 → 1 | 250 height, 300 opacity | 0 | linear height, ease opacity | CSS measured |
| 18 | Small control state change | all properties between states | 200 | 0 | ease | CSS measured |
| 19 | Border/background micro-hover | border-color and background between states | 150 | 0 | ease | CSS measured |
| 20 | Hero headline lines, load | opacity 0 → 1, translateY(24px) → 0, split lines | 800 | stagger 80 per line | power2.out | JS literal |
| 21 | Section headings, scroll into view | opacity 0 → 1, translateY(24px) → 0 | 800 | stagger 80 | power2.out | JS literal |
| 22 | Case cards, scroll into view | opacity 0 → 1, translateY(32px) → 0 | 600 | stagger 100 | power2.out | JS literal |
| 23 | Long editorial reveals | opacity 0 → 1, translateY(40px) → 0 | 1200 | stagger 150 | power3.inOut | JS literal |
| 24 | Menu panel items, open | opacity 0 → 1, translateY(16px) → 0 | 500 | stagger 50 | power2.out | JS literal |
| 25 | Menu panel items, close | opacity 1 → 0 | 300 | stagger 50 from end | power2.inOut | JS literal |
| 26 | Metric counters in testimonials | number count-up to final value | 1000 | 0 | power1.out | JS literal |
| 27 | Morphing logo mark in hero | path morph between two shapes | 1000 | 0 | custom morph ease (not recorded) | JS literal |
| 28 | Smooth scrolling (Lenis) | scroll position interpolation | not recorded | 0 | not recorded | not recorded |
| 29 | Testimonial slide change | transform translateX between slides | 600 fallback | 0 | cubic-bezier(0.17, 0.17, 0.20, 1.00) fallback | not recorded |
| 30 | Fade-in / slide-up keyframe pair | opacity 0 → 1; translateY(20px) → 0 | not recorded | 0 | not recorded | CSS measured (keyframes only) |

Notes on rows 20 to 27: the script bundles contain duration literals of 100, 150, 250, 290, 300, 330, 400, 440, 450, 500, 600, 800, 1000 and 1200ms, easings power1.out, power2.out, power2.inOut, power3.out, power3.in, power3.inOut, power4.inOut and none, and staggers of 50, 80, 100, 150 and 200ms (one stagger totals 600ms from the end). The mapping of individual literals to individual elements above follows the dominant pattern (800ms power2.out with 80ms stagger is the most frequent reveal); where a specific pairing could not be isolated it is still labelled JS literal because both values are measured in the bundle. Scroll behaviour: reveals trigger once when the element enters the viewport via ScrollTrigger; exact trigger offsets are not recorded, use start "top 85%" as the fallback. An autofill-defeating background-color transition of 5000000ms exists in the stylesheet and is excluded from the motion census.

## Responsive

- Breakpoints measured in the stylesheet: 576px, 768px, 992px, 1000px, 1200px, 1400px, 1580px and 1920px, plus hover-none and hover-hover with pointer-fine variants. The dominant pair is min-width 992px (desktop layout, 29 rules) and max-width 767.98px (mobile layout, 20 rules), with max-width 575.98px for small phones (13 rules) and max-width 999px for the header/menu behaviour (12 rules).
- At 390px wide (CDP mobile emulation): H1 renders at 44px, no horizontal overflow (scroll width equals 390px), page height about 10929px. Keep the work grid and journal at one column, testimonial achievements stacked under the quote, services rows stacked with the link under the paragraph, and the logo wall rows still looping at 56000ms.
- Fluid type and spacing clamps in §1 handle intermediate widths; do not add extra breakpoints between 768px and 992px beyond the two-column work grid.
- Touch devices (hover: none): remove hover-only icon and radius changes; tap targets at least 44px.

## What does not exist

- No pricing table, no checkout, no account or login area, no search field, no dark-mode toggle, no language switcher, no chat widget, no map, no embedded social feed.
- No photographs of people anywhere; author imagery and article imagery are labelled placeholder boxes.
- No autoplay sound; all video placeholders are muted and inline.
- No currency symbols and no amounts written with digits plus a currency code; money is words only.
- No real client logos; the logo wall is fictional wordmarks in text.

## Build

1. Single HTML page with semantic landmarks: header, nav, main, section per §3 to §8, footer. Class names descriptive and lowercase-hyphenated.
2. CSS custom properties exactly as §1; fluid clamps as written; radii 12px panels, 100px pills.
3. JavaScript: GSAP plus ScrollTrigger from CDN for rows 20 to 27, Lenis for smooth scrolling, Swiper for the testimonial slider, vanilla code for menu, services accordion and consent banner. Free alternatives if a CDN is unavailable: IntersectionObserver plus CSS transitions reproducing the same durations, delays, staggers and easings from §8A.
4. Video placeholders: figure elements with role img, aria-label, tint background, centred label text; optional muted looping video elements with lazy data-src swapped in by IntersectionObserver.
5. Consent banner stored in localStorage; Manage consent button reopens it; Accept, Deny and Save preferences all dismiss it with the 400ms ease exit.
6. Newsletter form validates email format client-side and swaps to the success message without a page reload.

## Verify

- Header is fixed, 62px tall, white, bottom corners rounded 12px; menu opens with backdrop fade 300ms ease and action cluster 250ms ease.
- Hero H1 matches the Display 1 clamp and reads 44px at a 390px viewport with no horizontal scroll.
- Eight case cards with correct tints, tags, outcome lines and metric lines; media are labelled placeholders.
- Logo wall loops seamlessly at 56000ms linear and pauses on hover.
- Testimonial slider has nine slides, working arrows and keyboard support, metrics at Display 2 size.
- Services rows expand over 400ms ease; only the clicked row changes.
- Button arrow performs the 350ms ease-out clip swap on hover in and out.
- Consent banner enters over 400ms ease and can be reopened from the footer.
- With prefers-reduced-motion: reduce, all animation stops, final states show immediately, smooth scrolling is off.
- Search the built files: no currency symbols, no real brand or client names, the fictional email appears only mid-sentence, and every duration in code matches a value in §8A.
