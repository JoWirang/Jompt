---
title: Clearframe Compliance — One Platform for Every Regulation
sourceUrl: https://heydata.eu/en
siteType: Tech & SaaS
author: agot
tags: compliance-platform, mega-menu, tabbed-modules, bento-video, odometer-stats
---

# Clearframe Compliance — One Platform for Every Regulation

## Role

You are a senior front-end engineer building a marketing homepage for a fictional compliance software platform. You are precise about design tokens, mega-menu behaviour, tab systems, and small measured motion values. You write semantic HTML, component CSS with custom properties, and vanilla JavaScript with an animation library for menu and reveal choreography. You do not invent pricing tables with amounts, customer logos you cannot name generically, or product screenshots; product visuals are labelled media placeholders and abstract interface mock panels built from divs.

## Goal

Build a one-page homepage for **Clearframe Compliance**, a fictional platform that helps small and mid-sized companies handle information security, data privacy, and AI governance in one system instead of through scattered consultants and spreadsheets. The page argument: set up your processes once, reuse the same work across several regulatory frameworks, and bring in qualified human experts when things get complex. The page must feel calm, credible, and engineered: whitesmoke background, near-black headlines in a light-weight grotesque, deep teal as the brand colour, hairline borders, rounded cards, a large muted hero video, animated statistics, a tabbed module explorer, bento-style feature panels with short videos, measurable-results testimonials, a security section, a resources strip, and a demo call to action repeated at the end.

The finished page contains, in order: a mega-menu header, a hero with video, a statistics band with odometer counters, a four-tab module explorer, a platform overview with bento video panels, a results section with three testimonial cards, a demo call-to-action band, a security and trust section, a resources section, a final call to action, and a large sitemap footer.

## Rules

- Use the fictional name Clearframe Compliance everywhere. Do not use any real company name, real person name, real customer name, or real email address anywhere in the build.
- Any email shown uses an `.example` address such as `demo@clearframe.example` and is never the last token of a sentence.
- No currency symbols and no prices anywhere. A "Pricing" nav link may exist as a label, but do not invent amounts, plans, or billing periods.
- Every video is a labelled media placeholder, for example `[VIDEO: abstract dashboard panels assembling, muted]`. Videos are muted, inline, decorative, and show no recognisable people. Abstract interface mock panels are built from styled divs, never screenshots of a real product.
- Testimonials use invented quotes attributed only by role and sector, for example "Legal department, food industry, 350+ employees". No real names, no real company names.
- Statistics are plausible invented figures in the same shape as the specification; do not present them as audited facts in copy, just as headline numbers.
- Motion values in the motion table are measured and labelled by evidence tier. Implement them exactly; a 350ms card transition is not "about 300ms".
- Honour `prefers-reduced-motion: reduce` with the fallback column of the motion table. Scroll reveals in the reference build already gate on no-preference and a minimum viewport width; copy that gating.
- The page must remain fully readable with JavaScript disabled: mega-menu panels reachable as plain lists, tab panels all visible in sequence, counters showing final values.
- No cookie banner implementation is required; do not build consent tooling, analytics, or a chat widget.

# Replica Specification

## §1 Palette and type

### Colour tokens

Define these custom properties on `:root`. The rendered body background is whitesmoke and body text is near-black; cards sit on white above it.

| Token | Value | Use |
|---|---|---|
| `--bg` | `#f5f5f5` | Page background (whitesmoke) |
| `--surface` | `#ffffff` | Cards, header bar, panels |
| `--surface-soft` | `#fafafa` | Secondary button face, soft panels |
| `--headline` | `#070000` | Headlines and primary text |
| `--body` | `#3b3b3b` | Body copy |
| `--body-soft` | `#474747` | Secondary copy, captions |
| `--brand` | `#3c7681` | Primary brand teal: primary buttons, accents, links |
| `--brand-dark` | `#2d5962` | Accent-dark text, hover states |
| `--brand-deep` | `#254a51` | Deep panels, footer accents |
| `--brand-deepest` | `#1d393f` | Darkest teal, gradient end stops |
| `--brand-mid` | `#448692` | Mid teal for charts and icon fills |
| `--brand-soft` | `#58a3b1` | Soft teal fills |
| `--brand-pale` | `#6aadb9` | Pale teal fills |
| `--mint` | `#80e0db` | Light mint accent text on dark, highlights |
| `--highlight` | `#3ab1a1` | Highlight green-teal for success states |
| `--highlight-soft` | `#56c8b9` | Softer highlight for badges |
| `--border` | `#d2d8db` | Card borders, hairlines |
| `--border-soft` | `#e5e5e6` | Softer dividers |
| `--navy` | `#001343` | Deep navy for the darkest band |
| `--navy-soft` | `#1c2b56` | Navy panel variant |

Primary buttons are `--brand` with white text, darkening to `#356973` on hover. Secondary buttons are `--surface-soft` (`#f2f2f2` face) darkening to `#fafafa` borders on hover; keep the exact measured faces: secondary face `#f2f2f2`, hover face `#fafafa`. Accent text on dark backgrounds uses `--mint`.

### Type system

Primary family is a humanist grotesque with light weights available; the measured build uses Archivo with Arial fallback, which is freely available, so use Archivo directly. A mono face (DM Mono or any free mono) is used sparingly for eyebrow labels and small numeric tags. Headlines are light: H1 and H2 weight 200, H3 weight 300, H4 weight 500, all with line-height 1.15 for H1 to H3 and 1.25 for H4 and H5, letter-spacing 0. Fluid sizes use `clamp()` between a minimum and maximum rem; at a 1920px viewport the rendered H1 measures 49px, so tune the clamp to land there (roughly `clamp(2rem, 1.6rem + 1.2vw, 3.0625rem)`). Body text is 1rem with line-height 1.5. Eyebrow labels are uppercase, small (0.75rem to 0.875rem), letter-spaced, in `--brand-dark` or mono. Buttons are uppercase or sentence case consistently; the primary call to action in the hero is uppercase with an arrow icon in a circle.

### Layout

Centred container with a maximum width around 80rem and side padding that grows with viewport. Sections alternate `--bg` and white. Cards have `1px` `--border` borders, generous radius (about 1rem to 1.5rem), and internal padding around 1.5rem to 2rem. A 12-column grid underlies rows; module cards sit three or four across on desktop. Spacing is systematic: section padding about 6rem vertical on desktop, halving on mobile. Icons are outline style, single-colour, in rounded square tiles with soft teal or grey fills.

## §2 Header and mega menu

A sticky header bar on white with a hairline bottom border. Left: the Clearframe wordmark. Centre: nav items "Product", "Solutions", and "Resources", each opening a mega-menu panel, plus plain links "Case studies", "Pricing", and "Partners". Right: a language toggle showing "EN" with "DE" as the inactive option (visual only, no translation required), a "Log in" text link, and a primary "Request a demo" button with an arrow.

Each mega-menu panel is a wide white dropdown under the bar with grouped columns. The Product panel groups links under headings such as "Information security", "AI and governance", "Data privacy", and "Features", where every link has a bold title and a one-line description, for example "Asset management — centrally record and monitor all IT assets". The Solutions panel groups by company size (startup and small business, scale-up and mid-sized business, enterprise), by industry (software and tech, fintech and finance, healthcare and medtech, e-commerce and retail), and expert services. The Resources panel groups learning content (magazine, whitepapers, studies and reports), help (FAQ, comparisons, newsletter), and company links (about, careers, press, contact). Panel footers carry a small proof line such as "Used by 2,400+ companies" and a platform overview link.

Menu behaviour is choreographed, not instant. Hovering a nav item for about 120ms opens its panel: a backdrop fades in, the panel container grows in height, and the panel's links fade and rise in a stagger. Moving sideways to another nav item morphs the container height to the new panel while the old content fades out left and the new content fades in from the right (direction depends on travel). Leaving the menu for about 150ms closes it. Keyboard users open panels with focus or Enter, can tab through links, and close with Escape, returning focus to the toggle. On mobile the header collapses to wordmark, demo button, and a burger; the menu becomes a full-screen sheet with drill-in sub-panels and a back button. Exact timings are in the motion table, rows 10 to 13.

## §3 Hero

Two-part hero on `--bg`. Top: an eyebrow "The compliance platform", then the H1 "Compliance that lasts, no matter what comes next." in light weight, then a supporting paragraph: "One platform for information security, data privacy, and AI governance. Set up your processes once, reuse them across frameworks, and bring in qualified experts whenever you need them." Then a button row: primary "Request a demo" and secondary "Discover the platform". Below, a full-width rounded video panel, aspect ratio roughly 1920 by 1102, playing `[VIDEO: abstract compliance dashboard assembling itself, muted loop]`, autoplay, muted, looped, inline. The hero copy block is left-aligned with a maximum width around 44rem; do not centre it. A thin marquee or logo strip is not required; instead the statistics band follows directly.

## §4 Statistics band

Eyebrow: "Compliance that scales with you". H2: "A system for businesses that think ahead". Then four statistics in a row, each a large odometer number over a caption: "2,400+ companies trust the platform", "4,400+ pre-filled vendor assessments", "50+ integrations for your existing systems", "28,000+ completed compliance trainings". Numbers animate as odometer rollers when the band scrolls into view: each digit column rolls through two cycles and settles, digits staggered, whole elements staggered across the row. Final values are present in the DOM for no-JavaScript and screen readers; the roller is a visual layer with `aria-hidden`. Exact odometer timings are in the motion table, row 15.

## §5 Tabbed module explorer

Eyebrow: "A common foundation". H2: "Everything on one platform, from information security to AI governance". A tab bar with four tabs: "Information security", "AI and governance", "Data privacy", "Expert services". Each tab panel is a grid of module cards. Every card has an outline icon in a tile, a title, a one- or two-sentence description, and a "Learn more" link with an arrow that slides on card hover. One card per panel is a highlighted call-to-action card in deep teal with mint text, for example "No security team of your own? Our experts support you with implementation, audits, and communication with authorities." plus a consultation button.

Panel contents, in the same shape throughout (write descriptions in this voice, one or two sentences each):

- **Information security:** information security management system, asset management, vendor management, network and information systems compliance, policy management, plus the highlighted expert card.
- **AI and governance:** AI regulation readiness, whistleblower system, compliance audit, compliance training, integrations, plus a highlighted card "AI governance without the guesswork."
- **Data privacy:** general data protection compliance, regional data protection variants, data protection impact assessments, documentation and technical measures, plus a highlighted card "Data protection that does not end up in a folder" with an "Automate data protection now" button.
- **Expert services:** external data protection officer, compliance audits, platform plus experts, compliance for small and medium businesses, compliance for software companies, plus a highlighted card "Expertise when it counts" with a consultation button.

Tabs support arrow-key navigation, `aria-selected`, and panels labelled by their tabs. Switching tabs fades the new panel in; if an autoplay variant is used, a progress bar under the active tab fills linearly over 5 seconds and then advances. Autoplay must pause on hover, focus, and reduced motion; the simpler non-autoplay version is acceptable and preferred.

## §6 Platform overview and bento panels

Eyebrow: "Platform overview". H2: "One platform. No consultant chaos." Supporting line: "Others sell you consulting hours. We give you a system that grows with you, backed by real experts whenever you need them." Below, a bento grid of four feature panels of unequal sizes: "Multi-framework engine — do the work once and it counts toward every framework; no duplicate effort", "AI-powered automation — impact assessments, risk assessments, and policy drafts handled by the engine, backed by our team", "Qualified experts — a dedicated point of contact who knows your setup; no anonymous hotline", and "Modular by design — start with the framework you need now and add more as you grow". Three of the panels contain short videos, `[VIDEO: bento panel animation, muted, plays once]`, with `preload="none"`; each plays once when scrolled into view and then holds its last frame. They do not loop and do not autoplay off-screen. The experts panel may carry an invented expert quote attributed by role only, for example "Head of domain experts". A marquee strip of small topic cards may run along the bottom of this section, scrolling left linearly and pausing on hover; if included, it must pause for reduced motion and duplicate content must be `aria-hidden`.

## §7 Results, demo band, security, resources

Results section. Eyebrow: "Measurable results". H2: "What companies achieve with Clearframe". Three testimonial cards, each led by a big metric, then an invented quote, then sector, role, and company size: "Under 24 hours — response time for urgent compliance concerns" with a quote about a pragmatic, solution-oriented platform from a legal department in the food industry, 350+ employees; "About 40% — estimated cost efficiency versus an in-house full-time role" from a co-founder at a software company, 50+ employees; "About 70% — less time spent on data protection topics" from a founder in IT services, 20 employees. A "Discover all stories" link closes the section. Do not attach currency amounts to the efficiency claim.

Demo band. H2: "Is your compliance ready for whatever comes next?" Copy: "In a 30-minute demo, we will show you how the platform fits into your existing processes, frameworks, and responsibilities." Buttons: primary "Request a demo", secondary "View pricing", and a small reassurance line "Free and no obligation". This band may sit on deep teal or navy with white text and mint accents.

Security section. H2: "Securely developed. Operated in Europe." A line noting that compliance software handles sensitive information, so security is part of the technical foundation rather than an add-on, plus a "200+ reviews" proof chip. Four trust items in a grid, each icon, title, one line: "Encryption and access control — encrypted data, strictly regulated access"; "European provider — European company, European law, no access by outside authorities"; "Regular security audits — continuously tested and securely maintained"; "Certified experts — deep expertise in information security, data privacy, and AI compliance".

Resources section. H2: "Understand compliance. Make confident decisions." Three resource cards: "Whitepapers and guides", "Compliance blog", "Customer stories", each with a short description and arrow link. Then a final call-to-action block: "Lay the groundwork today for tomorrow's requirements. Start with the framework you need today; add more as your business grows." with "Request a demo" and "Discover the platform" buttons, and the line "One platform. Every regulation."

## §8 Footer

A large footer on white or deep teal with a sitemap: columns for Platform (data privacy, information security, AI and governance module lists), Solutions (by company size, by industry, expert services), Resources (learn and find answers, magazine, whitepapers, studies, FAQ, comparisons, newsletter), and Company (about, press, partners, careers, contact, pricing). Above the columns, the wordmark and the line "Compliance platform for small and medium-sized enterprises." with framework chips. Bottom row: copyright with the current year and the fictional company name, "Legal notice" and "Privacy policy" links, the EN/DE toggle, and trust chips such as "Certified information security", "Data protection compliant", and "Hosted in Europe". Footer links are plain text links with a subtle opacity hover.

## §8A Motion Table

Evidence tiers: **CDP** means the animation was recorded starting in a real browser session via the DevTools Animation domain; **CSS** means measured from the served stylesheet; **JS** means a literal in the served JavaScript. CDP wins where tiers disagree. The reference build combines CSS transitions for cards and buttons with GSAP timelines for the mega menu, scroll reveals, and odometer counters. Implement with GSAP, or with the free alternatives named per row (Web Animations API plus IntersectionObserver covers everything).

| # | Element / trigger | From → to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced-motion fallback | Tier |
|---|---|---|---|---|---|---|---|---|
| 1 | Module card background, hover | background-color rest → hover tint | 350ms | ease | None | CSS transition | Instant tint | CDP |
| 2 | Card arrow icon, card hover | transform translateX 0 → shifted right | 400ms | ease | None | CSS transition; matches the stylesheet rule for card icons | No shift | CDP |
| 3 | Card link cover and panel link, hover/focus | visibility, outline-width, text-underline-offset transitions | 350ms each | ease | None | CSS transition (all-properties shorthand in effect) | Instant | CDP |
| 4 | Button background and border, hover | background-color and border-color swap | 300ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition | Instant swap | CSS |
| 5 | Card background (base card), hover | background-color swap | 300ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition | Instant swap | CSS |
| 6 | Accordion trigger colour and icon, toggle | color swap; icon rotate | 300ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition | Instant | CSS |
| 7 | Button arrow circle and background, hover | transform and background-color; border-color and background-color | transform 700ms, background-color 400ms, border-color 700ms | cubic-bezier(0.625, 0.05, 0, 1) | None | CSS transition | Instant | CSS |
| 8 | Button text colour, hover | color swap | 700ms | cubic-bezier(0.625, 0.05, 0, 1) | None | CSS transition | Instant | CSS |
| 9 | Button icon inner, hover | transform slide | 450ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition | No slide | CSS |
| 10 | Mega menu open, hover intent 120ms | backdrop opacity 0 → 1; container height 0 → panel height; links opacity 0, y 8px → opacity 1, y 0 | backdrop 300ms; height 350ms; content 300ms starting at 100ms, stagger amount 250ms across links | power2.out backdrop; power3.out height and content | Header sticky; page scroll unchanged | GSAP timeline; WAAPI alternative | Panel appears instantly, links visible | JS |
| 11 | Mega menu close, leave intent 150ms | links opacity 1 → 0, y 0 → -4px; container height → 0; backdrop opacity → 0 | content 140ms; height 250ms starting at 50ms; backdrop 200ms | power2.in content and height; power2.out backdrop | None | GSAP timeline; WAAPI alternative | Instant hide | JS |
| 12 | Mega menu panel switch, move sideways | old links x 0 → out, opacity → 0; container height morphs; new links x in → 0, opacity 0 → 1 | content out 200ms; height morph 400ms starting at 50ms; content in 300ms starting at 120ms, stagger amount 250ms | power2.in out; power3.out morph and in | None | GSAP timeline; WAAPI alternative | Instant panel swap | JS |
| 13 | Solutions tab content inside menu, switch | opacity 0 → 1 | 200ms | ease | None | CSS transition | Instant | CSS |
| 14 | Scroll reveal, sections and cards entering | autoAlpha 0, y 24px → autoAlpha 1, y 0 | 600ms, stagger 80ms per item in a group | power2.out | IntersectionObserver root margin 100000px top, -10% bottom; only items below the fold at load are hidden; desktop ≥992px and no-preference only | GSAP plus IntersectionObserver; WAAPI plus IntersectionObserver as free alternative | No hiding, no reveal; content static | JS |
| 15 | Odometer statistics, band enters | digit rollers roll two cycles and settle; group reveal opacity 0 → 1 | roll 1000ms per element, element stagger 100ms, digit stagger 40ms; reveal 500ms | power3.out roll; power2.out reveal | ScrollTrigger start "top 80%", once | GSAP ScrollTrigger; WAAPI plus IntersectionObserver alternative | Final numbers shown immediately | JS |
| 16 | Tab panel switch | panel opacity 0 → 1 | 500ms | ease | None | CSS keyframe animation on the active panel | Instant switch | CSS |
| 17 | Tab autoplay progress (if autoplay used) | progress bar scaleX 0 → 1 | 5000ms default | linear | Pauses on hover and focus | CSS animation | No autoplay | CSS |
| 18 | Marquee strip, continuous | translateX 0 → -50% loop, duplicated content | duration set per instance via custom property; choose 30000ms | linear, infinite | Pauses on hover | CSS keyframes | Static row, no scroll | CSS |
| 19 | Bento videos, scroll into view | play once, hold last frame | clip length; preload none until near viewport | n/a | IntersectionObserver trigger, once | Native video plus IntersectionObserver | Poster frame only | JS |
| 20 | Skip link, focus | opacity and margin reveal | 300ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition | Instant reveal | CSS |
| 21 | Footer social / footer link hover | opacity shift | 300ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition | Instant | CSS |
| 22 | Directional button hover fill | fill circle scales from entry point | 300ms to 700ms band per rows 7 to 9 | cubic-bezier(0.625, 0.05, 0, 1) | None | CSS transitions with JS-set origin custom properties | Instant fill | CSS |

Honest caveats. The CDP session recorded 63 genuine animation events during load, scroll, and hover interaction; the grouped results are rows 1 to 3 (card background 350ms, card icon transform 400ms, link-cover visibility and outline transitions 350ms, all ease). Note the card background records at 350ms, matching the `.card-01` stylesheet rule, while the base `.card` rule is 300ms with cubic-bezier(0.165, 0.84, 0.44, 1); both are listed because both exist, and which one wins depends on the card variant. Mega-menu, reveal, and odometer motion is JavaScript-driven and does not surface as CSS or WAAPI events, so rows 10 to 12, 14, and 15 are JS-tier literals: the menu duration set is background morph 400ms, content in 300ms, content out 200ms, stagger amount 250ms, backdrop in 300ms, backdrop out 200ms, open scale 350ms, close scale 250ms, with 120ms hover-enter and 150ms hover-leave intent delays. The marquee duration is a per-instance custom property with no single measured value, so 30000ms is a chosen default, not a measurement. The tab autoplay progress duration defaults to 5000ms in CSS; whether autoplay is enabled on this page could not be confirmed, hence the conditional wording. A consent tool loads on the reference page and its animations were excluded from the genuine count; do not build it.

## Responsive

Breakpoints at 991px, 767px, and 479px. Below 992px: the mega menu becomes the burger sheet with drill-in panels; scroll reveals are disabled entirely (the reveal system only arms at 992px and wider, so mobile content is simply present); module cards go two across; the statistics band goes two by two; bento panels stack with videos full-width. Below 768px: tabs become a horizontally scrollable tab bar with panels stacked below; testimonial and trust grids go single column; hero buttons stack full-width; the demo band centres its copy. Below 480px: H1 sits near its clamp minimum, card padding tightens to about 1.25rem, footer columns collapse to two, then one, and the header keeps only wordmark, demo button, and burger. No horizontal scrolling at any width except the deliberate tab bar and optional marquee, both inside overflow-hidden wrappers. Touch targets are at least 44px.

## What does not exist

Do not build any of the following. No pricing amounts, plan comparison table, or billing toggle; "Pricing" is a nav label only. No login form, signup flow, or product application screens. No real customer logos, named case studies, or named people. No blog article pages; resources are cards only. No live chat, support widget, or cookie consent implementation. No language translation; the EN/DE toggle is a visual control. No search. No newsletter form with an email field in the footer; a newsletter link label is enough. No dark-mode toggle. No currency amounts anywhere, including in testimonial metrics. No stock photography of people; visuals are abstract panels, icons, and labelled video placeholders.

## Build

Single HTML file or a small static site. Semantic landmarks: header with nav, main with labelled sections, footer with sitemap nav. CSS custom properties for every token in §1; component classes by role (`.mega-nav`, `.module-card`, `.tab-bar`, `.bento-panel`, `.stat`, `.testimonial-card`). JavaScript modules: mega menu with hover intent, direction-aware panel switching, keyboard support and mobile drill-in; tabs with arrow-key support; scroll reveals gated on `(min-width: 992px) and (prefers-reduced-motion: no-preference)` using IntersectionObserver with the measured root margin; odometer counters triggered once at 80% viewport height; bento video play-once observer; directional button hover origin tracking. Use GSAP from a CDN for menu and counter timelines, or the WAAPI alternatives in the table; durations and easings stay identical either way. Videos are muted and inline; the hero loops, bento clips preload none and play once. Focus states are visible 2px outlines; the skip link is the first focusable element. Keep the header sticky with a subtle shadow once scrolled.

## Verify

Check each item before calling the build done. One: mega menu opens after roughly 120ms hover intent, morphs height in 400ms when switching panels sideways, staggers links over a 250ms amount, and closes after roughly 150ms leave intent; Escape closes and returns focus. Two: card hover runs background at 350ms and arrow shift at 400ms, both ease. Three: button hover fills use the 700ms and 400ms cubic-bezier(0.625, 0.05, 0, 1) pairing. Four: scroll reveals run 600ms power2.out with 80ms stagger on desktop only, and content above the fold at load never flashes hidden. Five: odometer numbers roll for 1000ms with 100ms element stagger and 40ms digit stagger, once, landing on the exact final values that are also in the DOM. Six: tabs switch with a 500ms fade, support arrow keys, and all four panels are readable with JavaScript disabled. Seven: bento videos preload nothing, play once when visible, and hold their last frame. Eight: at 390px wide there is no horizontal overflow, the burger sheet drills in and back, and statistics sit two by two. Nine: with reduced motion, no reveals, no odometer roll, no marquee movement, menus and tabs switch instantly, and videos show posters. Ten: search the built files for any real brand name, real person name, currency symbol, or non-example email address and confirm zero matches. Eleven: the H1 measures about 49px at a 1920px viewport and the body background is `#f5f5f5` with headline text `#070000`. Twelve: every video is muted, labelled as a placeholder in comments, and free of recognisable people.
