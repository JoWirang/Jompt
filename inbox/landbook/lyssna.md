---
title: Clearlisten — User Research in One Platform
sourceUrl: https://www.lyssna.com/
siteType: Tech & SaaS
author: agot
tags: user research, usability testing, surveys, saas, marquee
---
# Clearlisten — User Research in One Platform

## Role

You are a senior front-end engineer building a faithful, self-contained recreation of a bright user-research platform homepage. Work from the measurements in this specification only. Every brand, person, company, number, quotation, and line of copy below is fictional and must be used as written. Do not add real logos, real customer names, real testimonials, external fonts, external images, or links to real services.

## Goal

Build one long marketing homepage for Clearlisten, a fictional platform that combines usability testing, surveys, interviews, and participant recruitment. The page must feel light, precise, and quietly playful: a white and pale-blue field, deep teal-green calls to action, a large serif headline, floating product collage cards in the hero, a very slow logo marquee, numbered method steps, an eight-item stage selector, testimonial cards, role tabs, template cards, a security grid, a closing call to action, and a deep green footer. Motion is part of the identity: gentle infinite float on hero artwork, scroll-triggered rises, per-character button rolls, a springy hover squash on selected controls, image fade-ins, and a marquee that takes almost two minutes to cross.

## Rules

- One self-contained page. No external assets, no web fonts, no icon libraries, no image files. Every visual is a labelled placeholder box, inline SVG shape, or CSS gradient drawn in code.
- Use the exact hex values, pixel sizes, millisecond timings, and easing curves given. Where a rendered value differs from a declared value, the rendered value wins and both are noted.
- Fictional copy only. Contact addresses use the reserved example domain, for example hello@clearlisten.example, and never sit at the end of a sentence before a full stop.
- Prices, if mentioned at all, are written in words, never with currency symbols or currency codes.
- Respect reduced-motion preferences everywhere: infinite float, marquee, drift, and shimmer stop; entrances become instant opacity changes or disappear; hover squash is removed.
- Keep the layout usable at 390px wide with no horizontal scrolling. The measured reference had no horizontal overflow at 390 by 844, with the headline at 40px there and 60px at 1920 by 1000.
- No video element exists on the reference homepage, so add none. No autoplay sound, no chat widget, no cookie banner in the recreation.
- Buttons and tabs must be real buttons with visible focus states. The stage selector and role tabs must work with keyboard arrows as well as pointer input.

## Replica Specification

The reference is a server-rendered marketing page roughly 9710px tall at 1920 by 1000 and 10294px tall at 390 by 844. A fixed header 60px tall on small screens and 89px tall from 1280px up sits over the page and changes its background colour to match the section beneath it. Content is centred in a column up to 1290px wide with 16px side padding on mobile. Sections alternate white, pale blue-grey, mint, butter yellow, and soft pink surfaces. Headlines use a serif display face; interface text uses a grotesque sans. This specification labels every motion row by evidence source: CDP means the animation was recorded rendered in a headless browser session, CSS means the value was measured in served stylesheets but the state was not triggered in that session, and JS means the value was read from served script literals. No live, human-operated browser session was available during measurement, so hover states beyond the scripted pointer pass and menu-open states are labelled CSS rather than claimed as observed.

## §1 Palette and type

Palette, measured from served custom properties:

- Ink navy: #061d29. Secondary ink: #183547. Muted slate: #425d6d. Soft slate: #97abba.
- Pale panel: #e1ebf5. Page tint: #f5fafe. White: #ffffff.
- Deep teal: #072626. Primary green: #006e75. Bright green: #0b978e. Mint wash: #b9ffe8. Pale mint: #d6fff3.
- Deep violet: #21004e and #31046d. Violet accent: #6633c9. Lilac: #d1b9ff. Pale lilac: #f0e8ff.
- Plum: #4d0037. Rose accent: #b03d7d. Pink: #ffa9db. Soft pink: #ffc3e6. Pale pink: #ffdff0.
- Deep blue: #004c65. Sky: #b5f2ff. Pale sky: #daf9ff.
- Ochre ink: #755900. Signal yellow: #ffe300. Pale yellow: #fff59f. Cream: #fffded.
- Rust ink: #731c00 and #992600. Signal red: #e83800. Coral: #ff7658. Pale coral: #ffbbac. Blush panel: #faeae6.
- Pure black #000000 is reserved for shadows and hairlines at low opacity, for example a 12 percent black shadow under the consent-style card and 5 to 39 percent black overlays on artwork.

Type scale, measured in rem and converted at a 16px root:

- Display title extra large: 60px, line-height 1.05, serif. Mobile: 40px, line-height 1.05.
- Section title large: 46px, line-height 1.2, serif. Mobile: 32px, line-height 1.15.
- Title medium: 34px, line-height 1.2. Mobile: 28px, line-height 1.15.
- Title small: 26px, line-height 1.2. Mobile: 22px, line-height 1.15.
- Body large: 28px, line-height 1.3. Body medium: 24px, line-height 1.3. Body small: 16px, line-height 1.5. Caption: 13px, line-height 1.22. Mobile body small: 14px, line-height 1.4; mobile caption: 11px, line-height 1.5.
- Headline weight is regular 400, never bold. Interface emphasis uses weight 500; strong labels use 700.
- Substitute the serif with a local Georgia-style stack and the grotesque with a local Helvetica-style stack. Do not load the original typefaces.

Spacing rhythm: 4px base unit. Section top padding is typically 56px to 80px on desktop and 60px on mobile; bottom padding 60px to 80px. Cards use 16px to 24px corner radius, 24px to 48px internal padding, and 1px borders in #e1ebf5. Pills use full 999px radius. Buttons are 48px tall with 24px horizontal padding.

## §2 Fixed header and menus

The header is fixed to the top, full width, z-index above content, 60px tall below 1280px and 89px tall at and above it. Its background transitions in colour over 300ms with cubic-bezier(0.4, 0, 0.2, 1) to match the surface passing beneath: white #ffffff by default, #f5fafe, #e1ebf5, #b9ffe8, #006e75 with white text, #fffded, or #ffa9db. Left: a small square logo placeholder labelled with the fictional wordmark Clearlisten in 20px grotesque weight 700. Centre-left navigation: three disclosure buttons labelled Platform, Solutions, and Resources, each with a 16px chevron, plus plain links Customers and Pricing. Right: a quiet Log in link and a filled Sign up pill in #006e75 with white text.

Each disclosure opens a wide white panel under the header. Platform groups links under Research (Card sorting, First click testing, Five second testing, Live website testing, Mobile testing, Preference testing, Prototype testing, Recordings, Surveys, Tree testing, User interviews), Recruitment (Research panel, Screeners, Self recruitment), and Other (Analysis features, Integrations, Research assistant, Spaces and wallets), ending with an Explore platform link. Solutions groups By role (Marketers, Product designers, Product managers, UX researchers), By industry (Financial services, Gaming, Insurance, Retail and commerce, Software, Travel), and By use case (Concept testing, Desirability testing, Enterprise research, Market research, Usability testing, User research). Resources groups Education (Blog, Events, Guides, Reports, Videos), Support (Help centre), and Tools (Assistant skills, Sample size calculator, Templates), ending with Discover all resources. All links point to fragment placeholders on the same page. On mobile the centre navigation collapses behind a menu button; the panel becomes a full-width sheet under the 60px bar.

Header link colour transitions run 100ms on hover to 70 percent ink and 300ms for the bar surface change, both cubic-bezier(0.4, 0, 0.2, 1), recorded rendered. Menu panels fade and translate 150ms with the same curve and use discrete display and overlay transitions of 300ms, measured in CSS.

## §3 Hero

The hero sits on white with a faint blueprint grid: two repeating 1px linear gradients in current colour at very low opacity, plus a soft radial glow. Top padding clears the fixed header, about 140px on desktop. Centred column, maximum 900px for text:

- Headline, serif 60px, balanced wrapping, 24px bottom margin: All your user research. One platform.
- Subcopy, 24px, #425d6d, centred: Move faster and build with confidence, with usability testing, surveys, interviews, and recruitment in one place.
- Button row, 16px gap: a filled pill Sign up for free in #006e75 and an outlined pill Book a demo with 1px #97abba border. Both use the per-character roll described in the motion table.
- Microcopy under the buttons, 13px: No credit card required.
- A rating row: five small star shapes, the text Four point five out of five, four overlapping circular avatar placeholders labelled with initials, and the sentence Trusted by three hundred twenty thousand designers, marketers, researchers, and product leaders to validate their decisions.

Below the text is the collage stage, a relative box about 640px tall on desktop. Placeholder artwork floats forever with negative delays so nothing starts in sync:

- Left image card, hidden below 1024px: absolute, left 2 percent, width 26 percent, aspect ratio 387 by 340, rounded 24px, pale sky gradient, labelled Research session still. It drifts up 8px by the one-third mark and down 5px by two-thirds over 7000ms, delay minus 1500ms, infinite.
- Right image card: absolute, right 2 percent, bottom 6 percent, width 26 percent on desktop and 71 percent on mobile, aspect ratio 374 by 325, pale pink gradient, labelled Prototype still. Same drift shape over 8500ms, delay minus 3000ms.
- Left result card, hidden below 1024px: left 31 percent, top 42 percent, width 27 percent, aspect ratio 390 by 209, white with shadow, labelled Insight card. Rises 6px at midpoint over 6000ms, delay minus 1500ms.
- Right result card: left 60 percent on desktop, top 13 percent, width 17 percent, aspect ratio 217 by 186, mint wash, labelled Score card. Rises 6px at midpoint over 5500ms, delay minus 4000ms.
- Two cursor badges: small pill labels with a pointer triangle, one at left 63 percent top 65 percent, one hidden on mobile at left 32 percent top 23 percent. Each rises 12px at midpoint over 4500ms, delays minus 800ms and minus 2000ms.

Declared easing for the float family is ease-in-out, but the rendered recording reports linear for every hero float, so build them linear. The collage pieces also enter on load: opacity from 0.01 and translate from 30px below to rest over 500ms ease, with delays of 300ms, 700ms, and 1000ms across pieces, recorded rendered. A slow ambient gradient layer behind the stage drifts and scales between 1.1 and 1.22 over 18000ms linear, recorded as a web animation; a subtler 14000ms variant exists in CSS for other surfaces.

## §4 Logo marquee

Directly under the hero, a white band with 32px vertical padding holds a single-row marquee of fictional company wordmarks rendered as grey text placeholders: Northwind, Fieldset, Harborly, Quantia, Brightcart, Loopwire, Saffron, Medley, Pinnacle, Ostara, Fernbank, and Cobalt. The track is a flex row sized to its content, duplicated once for a seamless loop, translating from 0 to minus 50 percent over 111320ms linear infinite. That duration is deliberately glacial; do not shorten it. Edge fade masks use white gradients 120px wide. Under reduced motion the marquee is static and the row wraps. The recording captured two marquee animations at exactly 111320ms linear, one per duplicated track instance in the page structure.

## §5 How it works

White section, centred serif heading 46px: How it works. Three columns on desktop, stacked on mobile, each with a large numeral in #0b978e, a 26px title, and 16px copy:

1. Create your study in minutes. Set up interviews, surveys, or usability tests. Combine multiple methods.
2. Find your target audience with ease. Reach a panel of ten million participants, with targeting and screeners to find exactly the users you need.
3. Get actionable results to share. See feedback in minutes, synthesise insights, and share clear reports to guide your decisions.

Each column sits on a pale panel #f5fafe with 24px radius and 32px padding, and contains a labelled placeholder illustration box 200px tall. Under the columns, a centred outlined pill: Explore the platform. The whole block rises into view on scroll as described in the motion table.

## §6 Stage selector

Pale blue-grey section #f5fafe. Serif heading: User insight, at every stage. Intro copy: Whether you are exploring new ideas, improving usability, or aligning teams, Clearlisten helps you run the right study and make decisions with clarity.

Below, a two-part selector. Left: a vertical list of eight buttons, each 56px tall, left-aligned, 18px text, with a 2px left rule that fills #006e75 on the active item and a pale mint background on hover. Right: a white card 480px tall showing the active stage title, copy, and a labelled placeholder visual tinted per stage. The eight stages and copy:

- Understand users and their context. Move beyond assumptions and build a shared understanding of who your users are and how their world actually works.
- Validate ideas before you build. Test concepts early, compare directions, and make sure you are solving the right problem before investing time and resources.
- Improve usability and remove friction. Identify where users get stuck, test designs in real flows, and create experiences that feel clear, intuitive, and effortless.
- Optimise conversion and performance. Discover why users drop off, refine key journeys, and tune messaging and layout with insight that goes deeper than analytics.
- Shape product and feature prioritisation. Focus your roadmap on the problems worth solving by grounding product decisions in evidence, not opinions.
- Improve messaging and positioning. Test how users respond to your language, value proposition, and differentiation so your product resonates more clearly.
- Evaluate impact after launch. Gather feedback on new releases, uncover unexpected issues, and keep improving based on how users actually respond.
- Align teams around user evidence. Create shared clarity across stakeholders, reduce debates, and bring everyone back to what users need most.

Switching stages cross-fades the card content over 350ms ease-in-out with a grid-template-rows and opacity transition, measured in CSS from the details-content pattern on the page. On mobile the list becomes a horizontal scroll row of pills above the card.

## §7 Testimonials

White section. Serif heading: Trusted by leading teams. Copy: From startups to global enterprises, leading teams rely on Clearlisten to validate ideas, run studies, and make confident decisions. A rating summary repeats the four point five out of five line.

Four testimonial cards in a two-by-two grid on desktop, one column on mobile. Each card: a quotation in 20px, a headline result in weight 700, a fictional name and role, a circular avatar placeholder, and a Read the full case link with the character roll. Fictional content:

- After a card sort I realised I had designed the navigation completely wrong. The feedback helped us correct it, leading to a more intuitive experience. It was an easy win. Result: Navigation clarity improved across every task. Mara Ellison, UX designer at Fernbank.
- We gained insight into which selling points were most relevant to our users. This informed our strategy for first encounters with our brand. Result: Same-day insight for checkout decisions. Jonas Feld, Research lead at Harborly.
- Not only did we see better engagement, it translated into sales. Result: Engagement up by eighty-nine percent. Priya Nair, Director of commerce at Brightcart.
- It is incredible that I can unblock a decision in just a matter of hours. Result: Onboarding time cut by eighty percent. Tomas Reyes, Lead product manager at Medley.

Card artwork placeholders fade in over 500ms linear when loaded; the recording captured eighty-three such image fade-ins across the page, all 500ms linear, starting at opacity 0.01.

## §8 Role tabs

Mint-tinted section. Serif heading with a rotating final word: Solutions tailored for designers, where the last word cycles through designers, marketers, product managers, and researchers. The rotating word swaps every few seconds with a 500ms translate and opacity transition; the per-character roll applies to the tab labels beneath. Four tabs, each a pill button. Active panel copy for designers: Design better product experiences with real user feedback. Understand user needs and behaviours to inform design decisions. Validate prototypes and design concepts before development. Improve usability so users can navigate and complete tasks with ease. Write equivalent short panels for the other three roles in the same voice, each ending with a Learn more link. The panel visual is a labelled placeholder box tinted #d6fff3 with a simple chart drawn in inline SVG.

## §9 Templates

White section. Serif heading: Skip starting from scratch. Copy: Explore our template library to discover a wide range of pre-designed templates. A See all templates pill sits at the right of the heading row on desktop.

Five template cards in a horizontally scrollable row with snap points, each 320px wide, 24px radius, tinted header area 160px tall, title, one-line description, and a Use this template link:

- Test the online shopping experience. Test how easily users can find specific products and returns information on your commerce site.
- Assess early prototypes. Evaluate and refine early-stage app or website prototypes by gathering valuable user insights.
- Evaluate pricing models for your product. Refine pricing strategies, gauge sensitivity, and maximise revenue with surveys tailored to your target audience.
- Improve information architecture. Assess content categorisation and navigation with closed card sorting.
- Optimise your email subject lines. Uncover the perfect subject lines to improve open rates, sentiment scores, and click-through rates.

Card hover lifts the card 4px and deepens its shadow over 300ms cubic-bezier(0.4, 0, 0.2, 1). Selected primary controls additionally squash with the spring curve in the motion table.

## §10 Security grid

Pale panel section #f5fafe. Serif heading: Security and compliance your stakeholders can trust. Six cards in three columns, each with a small inline SVG glyph, a 20px title, and 16px copy:

- Team management. Easily invite, add, and remove team members from a single location.
- Independent audit. Our software has passed the security review of strict enterprise teams worldwide.
- Privacy regulation. We are committed to protecting the security, confidentiality, and privacy of personal data we process.
- Single sign-on. We offer support for single sign-on through common identity providers.
- Custom password policy. Enforce password complexity rules that apply to all team members on your account.
- Agreements and oversight. Built-in controls for legal agreements, access controls, and budget management.

## §11 Closing call to action and footer

Closing band on deep teal #072626 with mint text. Serif heading 46px in #b9ffe8: Wondering what your users will say? Just ask. Button row repeats Sign up for free as a mint pill with deep teal text and Book a demo as an outlined mint pill. Microcopy: No credit card required, plus the four point five rating line.

Footer on #006e75 with #b9ffe8 text, five link columns headed Company, Platform, Solutions for, Support, and Resources, using the same fictionalised labels as the header menus, plus an Integrations row listing generic categories rather than real products: Design tools, Calendar, Video calls, Team chat. Bottom row: a fictional copyright line with the year written as two thousand twenty-six, a Privacy policy link, a Terms link, and the contact address hello@clearlisten.example placed mid-sentence, for example Write to hello@clearlisten.example for a guided tour of the platform. Footer links transition colour over 200ms ease-out.

## §8A Motion Table

Evidence key: CDP rows were recorded rendered in a headless browser at 1920 by 1000 with scripted hover and scroll, plus a 390 by 844 mobile pass. CSS rows were measured in served stylesheets; the state was not triggered in the recording. JS rows come from served script literals. The recording totalled 233 animation events; none were consent, loader, spinner, or skeleton artefacts, and none are excluded. Image fade-ins account for 83 events, scroll rises for 60, character rolls for 27, and the remainder are hero floats, marquee, squash, colour transitions, and ambient drift.

| # | Source | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback |
|---|---|---|---|---|---|---|---|---|---|
| 1 | CDP | Page load, infinite | Hero left image card transform | translateY 0 to minus 8px at 33 percent to plus 5px at 66 percent to 0, rotate 0.02deg throughout | 7000ms, delay minus 1500ms, infinite | linear rendered, ease-in-out declared | Runs regardless of scroll | CSS keyframes; free alternative is the same keyframes with no library | Animation removed, card at rest |
| 2 | CDP | Page load, infinite | Hero right image card transform | Same drift shape as row 1 | 8500ms, delay minus 3000ms, infinite | linear rendered, ease-in-out declared | Runs regardless of scroll | CSS keyframes | Animation removed |
| 3 | CDP | Page load, infinite | Hero result cards transform | translateY 0 to minus 6px at 50 percent to 0 | 6000ms delay minus 1500ms and 5500ms delay minus 4000ms, infinite | linear rendered, ease-in-out declared | Runs regardless of scroll | CSS keyframes | Animation removed |
| 4 | CDP | Page load, infinite | Cursor badges transform | translateY 0 to minus 12px at 50 percent to 0 | 4500ms, delays minus 800ms and minus 2000ms, infinite | linear rendered, ease-in-out declared | Runs regardless of scroll | CSS keyframes | Animation removed |
| 5 | CDP | Page load | Hero collage pieces opacity and translate | opacity 0.01 to 1, translateY 30px to 0 | 500ms, delays 300ms, 700ms, 1000ms across pieces | ease | Load only, once | CSS transition with an in-view class; free alternative IntersectionObserver plus CSS | Instant, fully visible |
| 6 | CDP | Page load, infinite | Ambient gradient layer transform | translate 0 scale 1.1 to translate 4 percent minus 4 percent scale 1.22 to translate minus 4 percent 3 percent scale 1.16 | 18000ms, no delay, infinite, seven recorded instances | linear | Runs regardless of scroll | Web Animations API; free alternative CSS keyframes | Static gradient |
| 7 | CDP | Page load, infinite | Logo marquee track translate | 0 to minus 50 percent | 111320ms, no delay, infinite, two recorded tracks | linear | Runs regardless of scroll | CSS keyframes; free alternative requestAnimationFrame loop | Static wrapped row |
| 8 | CDP | Scroll into view | Section blocks opacity and translate | opacity 0.01 to 1, translateY 30px to 0 | 500ms, per-block delay variable default 0ms, thirty blocks recorded | ease | Triggered once when the block enters, at viewport widths of 1024px and up; fade-only variant 800ms | IntersectionObserver plus CSS transition; free alternative scroll-driven CSS animation where supported | Blocks visible with no transform |
| 9 | CDP | Hover on pill buttons and text links | Per-character spans translate | Each character rolls up by 50px line height, duplicated label beneath | 500ms declared, recorded partial durations 85ms to 483ms because hover ended mid-roll, stagger delay index times 5ms | cubic-bezier(0.4, 0, 0.2, 1) | Hover only, desktop widths | CSS transition with per-character delay custom property; free alternative a single translate on the whole label | No roll, colour change only |
| 10 | CDP | Hover on selected controls | Control scale | scale 1 to 1.04 horizontal and 0.98 vertical | 550ms, no delay, six recorded | linear spring points 0, 0.29 at 4.6 percent, 0.79 at 10.4 percent, 1.16 at 16.4 percent, 1.27 at 19.8 percent, 1.24 at 23.8 percent, 1.09 at 30.9 percent, 0.98 at 38.4 percent, 0.94 at 42.8 percent, 0.96 at 50.6 percent, 1.01 at 62.5 percent, 1 | Hover only, fine pointers | CSS transition with linear easing function; free alternative cubic-bezier(0.34, 1.56, 0.64, 1) approximation | No scale change |
| 11 | CDP | Image load | Artwork placeholders opacity | 0.01 to 1 | 500ms, no delay, eighty-three recorded | linear | As each image loads, any scroll position | CSS animation on a loaded class; free alternative opacity transition | Instant |
| 12 | CDP | Scroll, section change under header | Header background colour and text colour | Surface colour to surface colour | 300ms, no delay | cubic-bezier(0.4, 0, 0.2, 1) | Continuous with scroll position | CSS transition plus IntersectionObserver; free alternative scroll listener | Colour still changes, transition removed |
| 13 | CDP | Hover | Header links colour | Ink to 70 percent ink | 100ms, no delay, five recorded | cubic-bezier(0.4, 0, 0.2, 1) | Hover only | CSS transition | Colour change kept, no transition needed |
| 14 | CSS | Menu open and close | Disclosure panel opacity and translate | opacity 0 to 1, translateY 8px to 0, discrete display and overlay | 150ms fade, 300ms discrete, no delay | cubic-bezier(0.4, 0, 0.2, 1) | Fixed under header | CSS transitions with allow-discrete; free alternative class toggle with visibility | Instant show and hide |
| 15 | CSS | Stage switch, accordion style | Panel grid-template-rows, opacity, visibility | Rows 0fr to 1fr, opacity 0 to 1 | 350ms, visibility flips after 350ms | cubic-bezier(0.42, 0, 0.58, 1) | In place | CSS transition; free alternative max-height transition | Instant swap |
| 16 | CSS | Collage spread on first view | Collage pieces transform | Spread offset custom properties to 0 | 1400ms, delay 200ms | cubic-bezier(0.22, 1, 0.36, 1) | Once on load at desktop widths | CSS transition; free alternative Web Animations API | Pieces at rest positions |
| 17 | CSS | Tooltip show | Tooltip opacity | 0 to 1 with discrete display | 150ms | ease, the browser default, since none is declared | Hover or focus | CSS transition; free alternative title attribute | Instant |
| 18 | CSS | Modal open | Dialog backdrop opacity | 0 to 1 with discrete display and overlay | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Fixed overlay | Native dialog element plus CSS; free alternative a plain overlay div | Instant |
| 19 | CSS | Prompt field focus glow | Glow opacity and scale | Hidden to visible, backwards fill | 800ms, delay 150ms | cubic-bezier(0.16, 1, 0.3, 1) | In place | CSS animation; free alternative box-shadow transition | Static ring |
| 20 | CSS | Prompt suggestion enter | Suggestion card transform and opacity | Raised and transparent to rest | 450ms, optional 60ms delay utility | cubic-bezier(0.16, 1, 0.3, 1) | In place | CSS animation | Instant |
| 21 | CSS | Loading shimmer on text | Background position shimmer | Sweep across text | 2200ms infinite | linear | In place | CSS keyframes | Static text |
| 22 | CSS | Generic utility transitions | Colour, background, border, opacity, transform | State to state | 150ms default, with 100ms, 200ms, 250ms, 300ms, 350ms, 500ms, and 700ms duration utilities and a 200ms delay utility | cubic-bezier(0.4, 0, 0.2, 1) default, cubic-bezier(0, 0, 0.2, 1) for ease-out utility, linear utility available | Any | Utility CSS; free alternative hand-written classes | Transitions shortened to 0ms |
| 23 | JS | Route change | Page transition scope | Old page to new page | Duration not exposed in literals; view-transition animations are disabled by a none rule in the served CSS, so treat navigation as instant | Not stated | Navigation only | Framework router; free alternative plain links | Instant, already the case |

Absent from the homepage, measured in CSS but with no matching element in the served markup, so do not build them: a binoculars mascot blink and look cycle at 7600ms linear infinite, a floating badge at 6000ms ease-in-out, a caret blink at 1000ms step-end, waveform line circles at 900ms, 1000ms, and 1100ms ease-in-out, a recording pulse at 1000ms ease-out, a tally light pulse at 1200ms ease-out, a skeleton shimmer at 4500ms linear, a slow spin at 6000ms linear, and a grow-x progress bar at 2900ms linear. These belong to other pages of the reference site.

## Responsive

Breakpoints measured in served CSS, converted from rem: 375px, 480px, 640px, 768px, 1024px, 1114px, 1250px, 1375px, and 1440px. Key behaviours:

- Below 1024px the scroll-rise entrance is disabled entirely; content is simply visible. The left hero image card, left result card, and one cursor badge are hidden; the right image card grows to 71 percent width.
- Headline drops from 60px to 40px, section titles from 46px to 32px, body large from 28px to 22px. The mobile recording confirmed a 40px headline, 390px scroll width with no overflow, and a page height of 10294px.
- Header height drops from 89px to 60px below 1280px; centre navigation collapses to a menu button.
- Stage selector becomes a horizontal pill row; testimonial grid becomes one column; security grid becomes one column; template row keeps horizontal snap scrolling at every width.
- Hover-only motion, the character roll and squash, applies only where the pointer can hover; touch devices get plain colour feedback.

## What does not exist

- No video, no audio, no canvas scene, no three-dimensional viewer.
- No pricing table on this homepage, no checkout, no account dashboard, no working sign-up form; buttons are links to fragment placeholders.
- No chat widget, no cookie banner, no pop-up modal in the recreation, even though modal and tooltip styles exist in the served CSS.
- No real customer logos, no real names, no real quotations, no external links.
- No dark mode toggle. The deep teal bands are fixed design surfaces, not a theme.
- No search box, no language switcher, no breadcrumb trail.

## Build

Build a single HTML file with embedded CSS and a small script. Structure: fixed header with three disclosure menus, main element containing hero, marquee, how-it-works, stage selector, testimonials, role tabs, templates, security grid, and closing band, then footer. Use CSS custom properties for the palette and type scale exactly as listed. Implement scroll rises with one IntersectionObserver adding an in-view class, gated behind a minimum width of 1024px and a no-preference reduced-motion query. Implement the character roll by splitting button labels into spans with an index custom property, duplicating the label for the roll, and hiding the duplicate from assistive technology. Implement the marquee as two identical tracks inside an overflow-hidden mask. Implement stage and role switching with buttons, arrow-key support, and aria-selected states. Header surface colour follows the section under it via IntersectionObserver with a root margin that samples just below the header. All artwork is placeholder boxes with visible labels and the tint gradients named per card. Keep total script small; no libraries are required, and the free alternatives named in the motion table are the intended implementation.

## Verify

- Header is 89px at 1920px wide and 60px at 390px; headline measures 60px and 40px at those widths; no horizontal scrollbar at 390px.
- Hero floats run at 7000ms, 8500ms, 6000ms, 5500ms, and 4500ms with the negative delays listed, easing linear, and stop under reduced motion.
- Marquee period measures 111320ms linear and loops without a jump.
- Scroll rises run 500ms ease from 30px below and 0.01 opacity, only at 1024px and wider.
- Character roll stagger is index times 5ms over a 500ms roll with cubic-bezier(0.4, 0, 0.2, 1).
- Squash hover reaches scale 1.04 by 0.98 over 550ms with the spring linear points listed.
- Image placeholders fade in over 500ms linear from opacity 0.01.
- Every hex value in the palette section appears in the stylesheet; no currency symbols or codes appear anywhere; the only email address uses the example domain and is not sentence-final.
- Keyboard-only pass: menus, stage selector, and role tabs are reachable and operable, focus is always visible.
- Reduced-motion pass: no infinite animation runs, entrances are instant, and all content is visible without scrolling.
