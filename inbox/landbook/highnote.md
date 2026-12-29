---
title: Arcline — One Payments Platform Built Around You
sourceUrl: https://highnote.com
siteType: Fintech
author: tole
tags: fintech, payments, issuing, platform, landing page
---
# Arcline — One Payments Platform Built Around You

## Role
You are a senior front-end engineer rebuilding a single marketing homepage for a fictional embedded-payments company. Work from this specification alone. Every brand, company, person, product name, quotation, article title and link below is invented for the rebuild; do not substitute any real organisation, real customer, real executive or real publication. Build a polished, production-looking page, not a wireframe, while keeping every image and logo as a clearly labelled placeholder box.

## Goal
Create one long, calm, editorial homepage for “Arcline”, a fictional platform that lets businesses issue cards, accept payments, run credit programmes, move money between rails and keep a real-time ledger in one place. The page should feel spacious and confident: a warm bone-coloured canvas, very large tight display type, small precise body copy, thin ash-coloured rules, white product cards, one vivid mint-green accent family and a single acid-lime spark used sparingly. The visitor journey is: announcement strip and navigation, a centred hero with a rotating capability word over a soft orb graphic, a customer-logo strip, four product cards, a unified-platform argument, an industry grid, customer quotations, a developer section, three insight articles, a large closing call to action and a dense legal footer.

## Rules
- One homepage only. Do not build pricing, documentation, sign-in, dashboard, article or customer-story pages; every link is a placeholder pointing at an `.example` address.
- Use only the seven measured colours listed in §1. Do not introduce additional hex values anywhere, including shadows, gradients, icons, charts or placeholder art; express tints with opacity over those colours.
- Type is described by character only. Use a neutral grotesque sans for display and body and a plain monospace for tiny labels, amounts and code-like fragments. Do not load or name a proprietary typeface.
- All media are labelled placeholder boxes with a short caption inside, for example “[Placeholder: payment-card visual]”. Do not hotlink photographs, logos, screenshots or illustrations.
- Never add a cookie banner, consent dialog, newsletter popup, chat bubble, exit-intent modal or promotional overlay of any kind.
- Motion must follow §8A exactly. Durations there are measured; anything marked “not recorded” must stay static or use a plain instant state change rather than an invented duration.
- Respect reduced-motion preferences: pause looping rotation, drifting, marquee and orbit animation and show the first hero word statically.
- Keep the layout usable with a keyboard: visible focus rings in the mint accent, logical heading order, descriptive link text and alt text for every placeholder graphic.
- Capture note: a rendered CDP capture of the reference was completed at 1440×900 and 390×844 on 26 Dec 2026, and §8A records only motion actually observed in it. Layout below still rests on measured homepage markup, breakpoints and utility classes, so exact pixel positions of decorative artwork are approximate.

# Replica Specification

## §1 Palette and type
Measured palette, seven values and no others:
- Bone canvas `#f5f3eb` — the page background for almost every section; warm, slightly grey cream rather than pure white.
- Ash `#e2e0d6` — hairline rules, card borders, divider lines, quiet panel fills and the logo-strip separators.
- Ink `#0a0a0a` — headline and body text, the dark primary button and the footer wordmark.
- White `#fff` — card surfaces, the secondary button, dropdown panels and text on dark buttons.
- Mint `#55f5a3` — the signature accent: focus rings, small status dots, active tab underlines, chart strokes and the glow inside the hero orb.
- Acid lime `#e1ff25` — a rare spark for tiny badges, one chart segment and the announcement-strip marker; never a large background.
- Clay border `#c8c5bb` — slightly deeper borders where ash would disappear, disabled-looking labels and secondary icon strokes.

Type character: a neutral, tight grotesque. Display headings are large, medium weight, with line-height near 1.05 and slightly negative letter-spacing; they read calm rather than shouty. Body copy is small (roughly 14–16px) with generous 26–30px line-height and ink at reduced opacity for paragraphs. Navigation and button labels are extra-small, about 12px, medium weight. Eyebrow labels, rail names, amounts and footer legal text use a plain monospace or tiny uppercase sans at 10–12px with wide tracking. Section headings step from about 24px on small screens to about 60px on large screens; the hero headline reaches about 100px on large screens and scales with viewport width on small screens. Corners are modest: cards and panels around 10–16px radius, pills fully rounded, buttons pill-shaped or generously rounded. Content sits in a wide centred column with 20px side padding on mobile and up to 40px on desktop; sections breathe with 40–80px vertical padding. Shadows are almost absent — separation comes from ash borders and white-on-bone contrast, with one soft dropdown shadow.

## Announcement strip and navigation
At the very top, a slim strip carries one centred sentence: “Arcline powers the launch of the fictional Marlow Card” with a small acid-lime marker and a trailing arrow link to `https://arcline.example/news`. Below it, a navigation bar on the bone canvas: left, the wordmark “Arcline” in ink beside a simple geometric placeholder mark; centre-left, menu items “Products”, “Platform”, “Use Cases”, “Customers”, “Company”, “Docs” and “Pricing” at 12px with 10px by 12px padding and rounded hover fills in white at 90% opacity. “Products”, “Use Cases” and “Company” open white dropdown panels (about 192px wide, 12px radius, 4px inner padding) listing fictional sub-pages such as “Issue Cards”, “Accept Payments”, “Run a Credit Program”, “Fleet”, “Travel”, “Marketplaces”, “About”, “Careers” and “Blog”, each row with a bone hover fill. Right, a dark pill button “Get Started” and a quiet text link “Sign In”, both pointing to `.example` addresses. On narrow screens the menu collapses to a three-line hamburger button at the right edge with an accessible “Open menu” label; the wordmark stays left and the announcement sentence truncates gracefully.

## Hero
A full-width, centred hero on bone. Behind the text, a large soft orb placeholder graphic: concentric translucent rings and a mint glow, widest at desktop, cropped by the section edges and fading into the canvas at the bottom; on mobile a taller, narrower crop of the same artwork. The headline is two stacked lines. Line one rotates through six capability words — “Issuing”, “Acquiring”, “Credit”, “Money Movement”, “Real-Time Ledgering” (shortened to “Ledgering” on small screens) and finally the fictional brand word “Arcline”. Line two is static: “Built Around You.” Screen readers receive one stable sentence, “The only payments platform built around you.”, while the rotating words are decorative. Underneath, one centred paragraph at most about 576–768px wide: “Launch and grow financial products on one platform for issuing, acquiring, credit, money movement and real-time ledgering. Start where you want, expand as you grow.” Two buttons sit below with about 48px of space above them: a dark pill “Explore the Platform” with white text and a white pill “Talk to an Expert” with ink text and an ash border. Each button hides a small arrow at its right edge that slides in and fades in on hover. On mobile the buttons stack full-width-ish with vertical spacing; from small screens upward they sit side by side.

## Customer logo strip
Directly under the hero, a quiet strip on bone: a centred 12–14px line at 60% opacity, “Trusted by the companies building what comes next in payments”, then a logo grid — three columns on mobile, six columns from small screens upward, inside the wide centred column. Twelve fictional customer marks, each a labelled placeholder box of equal height with a centred invented wordmark such as “Marlow”, “Northloop”, “Petalpay”, “Cargo & Co”, “Fernbank”, “Loopstay”, “Bricklane”, “Ostro”, “Velvetine”, “Harbourly”, “Mintframe” and “Cobalt Club”. Logos are monochrome ink at reduced opacity, no colour, no links required. Generous bottom padding separates the strip from the next section.

## Product suite
A section headed by a large display line, “Everything you need to launch fast, stand apart and keep innovating”, followed by two short supporting lines: “Each product is powerful on its own. Together, they unlock what legacy systems cannot.” Below, four large white cards in a two-by-two grid on desktop, stacked on mobile, each with an ash border, 16px radius and a labelled placeholder visual occupying the upper half. Card one, “Issuing”: “Launch and manage card programmes with full control”, visual placeholder showing a fictional payment card and spend controls. Card two, “Acquiring”: “Accept and process payments with flexibility and at scale”, visual placeholder showing a checkout panel. Card three, “Credit”: “Create branded credit programmes with underwriting and rewards”, visual placeholder showing an approval flow. Card four, “Money Movement”: “Move funds across rails with speed and full visibility”, visual placeholder showing a rail diagram with pill labels for fictionalised rails: “Check”, “Wire”, “ACH”, “Instant”, “Card Payout”, “Stablecoin”, “Payouts”. Beneath the cards, a wrapping row of small pill labels naming platform capabilities: “Unified Ledger”, “Instant Payments”, “Virtual Card Express”, “Capital Connect”, “Data Share”, “Spend Controls”, “Fraud Tools”. Pills are white with ash borders and 12px text; the row may scroll slowly sideways on wide screens as described in §8A, otherwise it simply wraps.

## Unified platform
A centred section: heading “Built on a Unified Platform”, sub-line “Most platforms were assembled. Arcline was built as one.” Three columns on desktop, stacked on mobile, each with a small mint status dot or numbered marker, a 20px heading and a short paragraph. “Launch Faster” — “Go live without coordinating multiple providers or waiting on fragmented systems.” “Stand Apart Easily” — “Design experiences around your customers, not platform constraints.” “Keep Innovating” — “Add new capabilities and expand into new products without rebuilding your foundation.” Thin ash rules separate the columns on desktop; keep the text left-aligned inside each column while the section heading stays centred.

## Industries
Heading “Built for your industry” with the sub-line “Explore solutions designed for how your business operates.” An eight-item grid, four columns on large screens, two on tablet, one on mobile. Each cell is a white card with a small labelled placeholder image at top, a 16–18px title and one sentence: “Payables & Bill Pay” (raise virtual-card adoption and streamline supplier payments), “Spend Management” (modern controls and real-time visibility), “Fleet” (granular controls and operational flexibility), “Travel and Marketplaces for Trips” (better economics, acceptance and reconciliation for payouts), “Platforms and Marketplaces” (embed financial products that drive engagement), “Embedded Finance” (launch financial experiences without legacy constraints), “Branded Credit” (programmes that deepen loyalty), and “Vertical Software” (embed and monetise payments inside a platform). Cards lift only by border darkening on hover; no invented shadow or scale effect.

## Customer stories
Heading “Built with the companies leading what comes next”, sub-line “Real products. Real scale. Real outcomes.” and a text link “View Customer Stories” to `https://arcline.example/customers`. Four quotation cards in a row on desktop, stacked or horizontally scrollable on mobile. Each card: a large quotation mark in mint, a short invented quote, then a fictional name, role and company. Examples: “Arcline helped us solve business problems we could not solve elsewhere.” — Priya Anand, Head of Payments, Marlow. “Arcline is a partner that accelerates our growth.” — Daniel Osei, Chief Operating Officer, Northloop. “The platform offers the flexibility, scalability and security we needed.” — Marta Vidal, VP Finance, Loopstay. “With Arcline, we can reliably expand our payment offerings.” — June Park, Director of Product, Fernbank. Keep quotes short, cards equal height, attribution in 12px muted text.

## Developer platform
Heading “A developer platform built for the future”, paragraph “Build and ship financial products without the infrastructure overhead. Focus on your product experience while Arcline handles the rest.” and a link “View the docs” to `https://docs.arcline.example`. Four feature rows or a two-by-two grid: “GraphQL API” (one API for cards, ledgers and payments), “Real-Time Webhooks” (events for transactions, authorisations and state changes), “Robust Sandbox” (a production-mirroring sandbox for safer builds), “Enterprise-Ready Security” (built-in security and compliance that scale with a programme). Include one dark code-panel placeholder box with monospace fictional request lines, mint syntax accents on ink, and a caption “[Placeholder: API request example]”; the code must be invented and must not contain real keys, tokens or endpoints beyond `.example` hosts.

## Insights
Heading “Insights for builders”, sub-line “Learn how modern companies are designing, launching and scaling financial products.” and a link “Explore Resources” to `https://arcline.example/resources`. Three article cards, three columns on desktop, stacked on mobile, each with a labelled placeholder cover image, a tiny uppercase category label, an invented title and a muted date. Titles in the same spirit but fictional: “When Enterprise Meets Fintech: Payments as a Competitive Advantage”, “A New Era of Commercial Card Issuing for Online Travel”, and “Unified Platform or Payout API? How to Choose”. Dates are fictional and recent-looking; do not attribute articles to real people or publications.

## Closing call to action and footer
A final centred section with extra bottom padding (about 160px) so the page ends airily: huge display heading “Build what comes next”, one line “Arcline gives you the foundation to launch faster, stand apart and keep moving.”, and the same two buttons as the hero, “Explore the Platform” and “Talk to an Expert”. Then the footer on bone with an ash top rule: left, the Arcline wordmark and a one-line fictional description; then four link columns — “Products” (Platform, Issuing, Acquiring, Credit, Money Movement), “Use Cases” (Payables, Spend Management, Fleet, Travel, Marketplaces, Embedded Finance, Branded Credit, Vertical Software), “Resources” (Playbooks, Support, Privacy, Terms, Message Terms) and “Developers” (Documentation, API Reference, Changelog, Status) plus “Company” (About, Press, Careers, Brand, Blog). Every footer link points to an `.example` address. At the very bottom, a copyright line “© 2026 Arcline Platform, Inc.” and a dense block of tiny muted legal text describing, in fictional terms, a subsidiary providing money services through bank sponsorship while licences are pursued; invent the wording, include no real registration numbers, regulator names tied to a real entity, or real addresses. A contact line may read `hello@arcline.example`.

## §8A Motion Table
Evidence: rendered CDP capture completed at 1440×900 and 390×844 on 26 Dec 2026. Every duration, delay and easing below was actually observed in that capture (loader artifacts excluded); anything not observed in the capture is marked “not recorded” rather than carried over from stylesheet values.
| Trigger | Element | Effect | Duration | Easing / delay |
|---|---|---|---|---|
| Page load, looping | Hero rotating capability word (six words, last word separate) | Words cycle vertically, one visible at a time, ending on the brand word | 15000ms | cubic-bezier(0.16, 1, 0.3, 1), infinite, delays 0ms, 2500ms, 5000ms, 7500ms, 10000ms and 12500ms for the last word |
| Ambient, looping | Background blob shapes in product visuals | Slow drift back and forth | 12000ms, 14000ms and 16000ms | ease-in-out, alternate, infinite |
| Ambient, looping | Capability pill track | Slow sideways scroll | 45000ms | linear, infinite |
| Ambient, looping | Orbit circles around a centre | Orbit | 7000ms, 8000ms, 9000ms, 11000ms and 13000ms | ease-in-out, infinite |
| Ambient, looping | Same orbit circles and centre background | Pulsing | 3500ms, 4000ms, 5000ms, 6000ms, 7000ms and 12000ms | ease-in-out, alternate (centre background not alternate), infinite |
| Page load | Diagram connector lines (desktop set) | Lines draw themselves once | 800ms, 1200ms and 1500ms | cubic-bezier(0.22, 1, 0.36, 1), delays 0ms–1050ms in staggered steps |
| Page load | Diagram connector lines (mobile set) | Lines draw themselves once | 750ms and 1350ms | cubic-bezier(0.22, 1, 0.36, 1), delays 0ms, 80ms and 120ms |
| Ambient, looping | Diagram flow paths (desktop set) | Dashes travel along paths | 2400ms and 3500ms | linear, infinite, delays 0ms–8800ms in staggered steps |
| Ambient, looping | Diagram flow paths (mobile set) | Dashes travel along paths | 2400ms and 3200ms | linear, infinite, delays 0ms, 450ms and 1100ms |
| Ambient, looping | Figure in a product visual | Steps out and returns | 2500ms | ease-in-out, infinite |
| Ambient, looping | Hand / pointer shape in a product visual | Sweeping motion | 2000ms | cubic-bezier(0.4, 0, 0.2, 1), infinite |
| Ambient, looping | Star shape in a product visual | Rotation | 5000ms | linear, infinite |
| Ambient, looping | Text cursor in a product visual | Blinking | 800ms | steps(1), infinite |
| State change | Lines beside that cursor | Opacity change | 200ms (one event measured 153.8725127450955ms) | ease-out |
| Hover / interaction | Primary button | Padding, background, shadow, transform and outline change together | 300ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / interaction | Arrow icon inside the primary button | Translate and fade in | 200ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / interaction | Announcement-strip link and its arrow | Background colour and arrow margin change | 200ms | ease |
| Click | Mobile menu panel | Opacity and scale change on open | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Page load | Hero and section entrances | Fade and rise | not recorded | not recorded |
| Scroll reveal | Supporting blocks | Fade up | not recorded | not recorded |
| Hover / focus | Navigation dropdown panel | Fade / translate | not recorded | not recorded |
| Ambient, looping | Product-card visual cycle | Slides cycle through states | not recorded | not recorded |
| Ambient, looping | Invoice / glow / paid-badge visual | State cycle | not recorded | not recorded |
| State change | Panels and cards | Transform settle | not recorded | not recorded |
| State change | Fading overlays inside visuals | Opacity cross-fade | not recorded | not recorded |
| Scroll | Parallax depth of the hero orb | not recorded | not recorded | not recorded |
| Hover | Industry and article cards | Lift or scale amount | not recorded | not recorded |

## Responsive
Breakpoints measured in the stylesheet cluster around 640px, 768px, 1024px, 1280px and 1536px, with a layout switch at 1024px for navigation and several grids. Large screens (1024px and up): full navigation, hero headline about 100px, six-column logo grid, two-by-two product cards, three-column unified-platform and insights rows, four-column industries and quotations. Medium screens (768px–1023px): hero headline about 60px, the long rotating word still shown, grids drop to two columns, navigation may already be collapsed. Small screens (below 640px): hamburger navigation, hero headline scales with viewport width at about 11vw with the shortened rotating word, buttons stack, logo grid is three columns, every card grid becomes one column, side padding is 20px and section padding tightens. Treat exact stacking order at intermediate widths as derived from measured classes rather than visually confirmed, and test 390px and 1440px widths before delivery. Nothing may overflow horizontally; the pill row and quotation row either wrap or scroll inside their own container.

## What does not exist
- No pricing table, plan comparison or currency amounts anywhere on the page.
- No sign-up form, email capture field, newsletter box or account creation flow.
- No cookie banner, consent dialog, chat widget or promotional popup.
- No real customer logos, photographs, screenshots, videos or downloadable assets; placeholders only.
- No blog index, article body, documentation content, status page or dashboard behind any link.
- No search box, language switcher, currency switcher or dark-mode toggle.
- No testimonial carousel controls, star ratings, review scores or press-logo wall beyond the twelve fictional marks.
- No map, office address, phone number or real legal registration detail.

## Build
Build a single static homepage with semantic landmarks: header with announcement and navigation, main with one section per heading above, and a footer. Use the seven §1 colours as design tokens and no others. Implement the rotating hero word with a 15000ms cycle that pauses under reduced-motion and never traps keyboard focus. Dropdowns open on hover and on focus-within, close on Escape, and are reachable by keyboard. Every placeholder box has a visible caption and an accessible label. All links use `.example` hosts and the single contact address uses the same fictional domain. Keep JavaScript minimal: menu toggle, dropdown behaviour and the hero word cycle; everything else is layout and stylesheet motion from §8A. Do not add analytics, trackers, external fonts, external images or third-party embeds.

## Verify
- Search the finished files: the fictional brand is consistent, no real company, customer, person or publication name appears, and every link or email uses an `.example` host.
- Count distinct hex values in the build: seven or fewer, each one from §1.
- Check the hero at desktop and mobile widths: rotating word cycles in 15000ms, shortened word on small screens, static first word under reduced-motion, buttons stack then sit side by side.
- Tab through the page: navigation dropdowns, buttons, cards and footer links all show a mint focus ring and follow a logical order.
- Confirm no cookie banner, popup, chat bubble or email form exists at any width or after any delay.
- Confirm every image area is a labelled placeholder and no external asset is requested.
- Resize through 390px, 768px, 1024px and 1440px: no horizontal scrolling, logo grid changes three to six columns, card grids collapse as specified, footer columns wrap cleanly.
