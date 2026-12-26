---
title: "Northgate Formation — Company Registration Abroad"
sourceUrl: https://br.lk/
siteType: Business & Services
author: tole
tags: company-formation, pricing-tabs, serif-headlines, cream-and-blue, scroll-reveal
---

# Northgate Formation — Company Registration Abroad

## Role

You are a front-end developer rebuilding a single long marketing homepage for a fictional company-formation service as a faithful, self-contained replica. Work from this specification only. Recreate the layout, hierarchy, spacing rhythm, typography character, colour restraint, and motion behaviour described below with fictional placeholder content. Do not fetch, copy, or hot-link any asset, copy, logo, illustration, photograph, review, or price list from the reference; every name, country, person, figure, address, and link in the build is invented for this exercise and points at an `.example` destination or a local placeholder.

## Goal

Build one warm, cream-ground homepage that sells remote company registration to founders in a fictional home country, "the Kestrel Islands", who want a company in one of two fictional destination countries, "Alderland" or "Brinland", or a local Kestrel company. The page opens with a solid blue announcement ribbon, a white sticky header with drop-down menus, and a centred serif hero whose headline ends in a blue phrase, followed by three small price cards, two calls to action, a five-star proof line, and a row of payment-partner placeholder marks. Below that, in order: a four-tile "facts" band of big rounded colour cards; a two-panel "start / run" split; a three-step how-it-works with numbered illustration cards; a pricing section with a three-way country tab pill and three package cards, the middle one flagged popular; a video walkthrough panel beside a checklist; a three-card "who we help" row; a nine-item services grid that collapses behind a show-all button on mobile; a frequently-asked-questions accordion beside an illustration; three blog cards; and a white footer that begins with a cream review banner and a slowly scrolling review marquee before dense link columns. A sticky bottom call-to-action bar on small screens and a round chat button at bottom-left float above everything. Corners are generously rounded — pills for buttons, 16–28px for cards — and the only saturated colour is one clear blue.

## Rules

- Fictional content only. The service is "Northgate Formation", the home country is the fictional "Kestrel Islands", the destinations are the fictional "Alderland" and "Brinland", and every founder, reviewer, author, price, statistic, address, phone number, and email address is invented. Payment, banking, marketplace, messaging, and review-platform names are invented generics (for example "Cardlane", "Paybridge", "Transferly"). Every outbound link uses an `.example` host (for example `https://northgate.example/pricing/`). Never reproduce a real company, country programme, payment brand, marketplace, or person.
- No cookie, consent, privacy, or tracking banner of any kind, and no cookie-settings control. Do not build one, do not reserve space for one, and do not mention one in the UI. The floating chat button and sticky call-to-action bar sit directly against the viewport edges described below, with no banner offset.
- No external fonts, icon fonts, analytics, maps, form services, video hosts, or third-party scripts. Use system font stacks chosen to match the character described in §1, inline SVG for icons, flags, stars, and the wordmark, and CSS/SVG-drawn labelled placeholder boxes for every illustration, partner mark, avatar, and video poster. The walkthrough "video" is a poster placeholder with a play button; it must not stream from anywhere.
- Motion must follow the §8A table exactly: durations, delays, and easings are measured values, not approximations to be "improved". Where the table says "not recorded", do not invent a duration — implement the state change without a timed transition or leave it static.
- Respect `prefers-reduced-motion`: when it is set, sections appear in their final state with no reveal offset, the floating illustration drift, eyebrow entrance, ribbon pulse, icon wiggle, and review marquee stop, and hover lifts become instant or absent.
- The page must work with JavaScript disabled in a degraded but readable form: no section hidden behind a reveal state, pricing readable for the default country, questions readable (answers expanded or reachable), services fully listed, header links usable. JavaScript enhances; it must not gate content.
- Keep the document to one HTML file with embedded CSS and JS unless the host project dictates otherwise. Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), a skip-to-content link, descriptive `alt` text on placeholder artwork, visible keyboard focus rings, and proper `aria-expanded` / tab semantics on menus, the pricing tabs, and the accordion are required.
- Hover-only effects are gated behind a fine-pointer media query (`hover: hover` and `pointer: fine`). On touch devices nothing is hover-exclusive and no first tap is spent emulating hover.

# Replica Specification

## §1 Palette and type

### Palette (measured, seven values maximum)

The reference is a warm cream ground with white and ivory cards, blue-black ink, and one saturated blue accent. Use only these measured values for interface chrome, text, borders, and fills; placeholder artwork may contain its own muted colours because it is imagery, not interface colour. The four facts tiles and a few status tints (a deep green, an amber, a soft red) exist as solid fills — render those tiles in muted green, sand, blue, and ink tones described in words, derived from or sitting beside the tokens below, without adding new hex values to the interface CSS.

| Token | Value | Measured role |
|---|---|---|
| Cream ground | `#f3ede6` | Page background for most sections; footer review banner fill |
| Ivory raised | `#f9f7f3` | Raised card fill on cream (service rows, menu hovers) |
| White surface | `#fff` | Header, pricing and blog cards, services and footer sections |
| Ink | `#222c36` | Primary text, dark buttons, popular-package ribbon |
| Muted | `#4b5c72` | Secondary text, descriptions, footer links |
| Accent blue | `#0161fe` | Announcement ribbon, headline phrase, eyebrows, primary buttons, focus rings, links on hover |
| Hairline | `#e3dccf` | Card and divider borders on cream grounds |

Shadows are soft and warm-neutral: a small two-layer pop shadow for menus and floating controls, and a deeper lift shadow that appears under cards on hover. Focus is a 2px accent ring with a 2px offset. Star ratings are a warm amber described in words; do not add an eighth hex for them — an amber from the placeholder-artwork palette is fine.

### Type character

Two voices: a high-contrast display serif for headlines and a geometric humanist sans for everything else. Substitute system stacks that preserve the character; do not load webfonts.

**Display serif** — an elegant, slightly condensed serif with fine hairlines and sturdy bracketed serifs, set bold-looking at headline sizes with letter-spacing −0.01em and tight leading. It carries the hero headline, every section heading, card titles in the start/run and who-we-help panels, and the footer review headline. Fallback stack: `Georgia, "Times New Roman", serif`, weight 600–700. Never set it in uppercase and never use it for body copy or buttons.

**Geometric sans** — a rounded-geometric sans with near-circular letterforms, single-storey feel, and even stroke, used at 400/500/600/700 for navigation, body copy, buttons, prices, eyebrows, and footer links. Fallback stack: `ui-sans-serif, system-ui, "Helvetica Neue", Arial, sans-serif`. Eyebrows are this sans at 12px, weight 500–600, uppercase, letter-spacing 0.12em, in accent blue or muted.

### Type scale (measured steps)

- Hero headline: 32px on small screens, 48px from 640px, 60px from 768px, line-height about 1.25, serif, centred, with the destination phrase in accent blue.
- Anchor section headings (pricing): fluid `clamp(36px, 3.5vw + 16px, 56px)` serif. Body section headings: `clamp(28px, 2vw + 12px, 40px)` serif. Card headings: `clamp(20px, 1vw + 12px, 24px)`.
- Body copy: 16px, rising to 18px at 768px in hero and section introductions, line-height 1.6–1.75, muted or ink.
- Small text: 14px for card descriptions, footer links, and buttons; 13px and 12px for meta, tabs on large screens, and eyebrows; 11px and 10px uppercase labels inside facts tiles and the popular ribbon.
- Prices: large sans numerals around 40–48px semibold with a small muted qualifier beside or beneath.
- Container: maximum width 1200px, side padding `clamp(16px, 3vw, 32px)`, centred. Section padding: anchor sections `clamp(64px, 6vw + 16px, 112px)` block, body sections `clamp(48px, 4vw + 8px, 64px)`, tight sections `clamp(32px, 3vw, 48px)`.

## §2 Announcement ribbon, header, and menus

At the very top, a full-width accent-blue ribbon with white text: a small mascot placeholder illustration at the left (about 46px tall, 56px from 768px, slightly overlapping the ribbon's top and bottom edges), the line "Registering a company abroad? **Chat with our team** in Kestrel, Brin or Alder", and a white pill button labelled "Message us →" pointing at `https://northgate.example/chat/`. On mobile the text wraps to two lines at 15px with the mascot mirrored at the right edge, partly cropped; from 640px it is one centred row at 13px, rising to 16px at 768px. The ribbon scrolls away; it is not sticky.

Below it, a white sticky header (`position: sticky`, top 0, above content) with 12px block padding, 16px from 768px, 20px from 1280px. Inside the 1200px container: the fictional wordmark at the left (inline SVG, ink with a blue mark), then a centred nav — Home, Services, Tools, Resources, Pricing, Contact — at 15px medium ink, then "Log In" as a quiet text link and "Get Started" as a blue pill button at the right. Services, Tools, and Resources open drop-down panels on hover or focus: white, 16px radius, hairline border, pop shadow, a two-or-three-column list of 14px links with small icons, each row gaining an ivory fill and blue text on hover; the Tools panel groups its links under small uppercase headings ("Business setup", "Local tax", "Payroll", "Fee calculators") and ends with a "Browse all tools →" link. On scroll the header gains a soft shadow; the background/shadow change runs 200ms. Below 768px the nav collapses to a "Pricing" text link and a hamburger button opening a left slide-in drawer (320px wide, at most 85vw, white, full height) with accordion groups for Services and Tools and plain links for the rest; the drawer translate runs 300ms on the drawer curve `cubic-bezier(0.32, 0.72, 0, 1)`. Menu open/close timing beyond the drawer is in §8A only where measured.

## §3 Hero — headline, price cards, proof

The hero sits on the cream ground, centred, minimum height close to one viewport on desktop including the ribbon and header, with generous bottom padding (32px, 40px from 768px). Content column is centred text: a blue uppercase eyebrow "Company registration from the Kestrel Islands" that animates in on load (see §8A), the serif headline "Register Your Company in the **Alderland, Brinland or Kestrel Islands**" with the bold phrase in accent blue, and one muted paragraph: "We handle the paperwork and guide your card payments, payouts, transfers and bank setup, in Kestrel or Brin." Maximum paragraph width about 576px.

Beneath, three price cards in a row (one column stacked on the smallest screens, three across from 640px), each a white or ivory rounded-16px card, whole-card link, with a small flag placeholder, the product name ("Alderland company", "Brinland company", "Kestrel private company"), the word "from", a large price ("$89", "$275", "Ks. 29,500" — invented figures), and a muted qualifier such as "+ state fee" on the first. Cards lift 4px with a deepening shadow on hover over 300ms. Then the primary blue pill "Get Started →" (28px horizontal, 12px vertical padding, semibold white text, arrow nudging 4px right on hover) and a quieter text link "Not sure yet? Book a free call →". Under that, a proof row: five amber stars, "42 five-star reviews", and "Trusted by Ana Maris, Tomas Vale and 4,800+ founders" (invented names and figure), then a muted line "Alderland & Brinland in 24–48 hours · Kestrel Islands in 3–5 days". At the hero's foot, a row of payment-partner placeholder marks — three to five labelled grey wordmark boxes at 40–56px tall, evenly spaced, muted until hovered. Decorative floating icon placeholders (small document, calculator, and card glyphs in soft circles) drift gently around the hero edges on desktop; they are `aria-hidden` and stop under reduced motion.

## §4 Facts band — four colour tiles

On cream with tight top padding, a centred eyebrow "Facts and numbers" and serif heading "A track record you can check", then a grid of four large tiles: two columns on mobile, four from 1024px, 12px gaps (20px from 768px). Each tile is a whole-card link, minimum height 180px (240px from 768px), 28px radius, 20px padding (28px from 768px), content spread between top and bottom: a small uppercase label at top-left in white at 80% opacity, and a huge numeral with a caption beneath. The four tiles, left to right: a deep-green tile, label "Founders", numeral "4,800+", caption "Kestrel founders have started with Northgate"; a sand/cream tile with ink text, label "Speed", numeral "24–48 hrs", caption "to register an Alderland or Brinland company"; a blue tile, label "Payments and banking", a row of three small partner placeholder marks, caption "We guide your setup with" above them; an ink tile, label "Reviews", numeral "42 ★", caption "five-star reviews on two review platforms" with a "→" affordance. Tiles lift on hover like the hero cards (300ms, −4px, shadow). The whole band reveals on scroll (see §8A).

## §5 Start / run split

A cream section: eyebrow "What we do", serif heading "One team for every stage of your company" (two lines on desktop), then two large side-by-side panels (stacked on mobile), each white or ivory, 28–36px radius, generous padding, with a line-illustration placeholder at the top (a founder at a laptop with approved documents; a team member with a calculator and folder), a serif card heading with the first word in blue — "**Start** my company" and "**Run** my company" — a two-sentence muted description, and a vertical list of pill-shaped link rows (ivory fill, 16px radius, icon at left, label, blue arrow at right) that lift and gain a blue-tinted border on hover. Start lists the three registrations; Run lists card payments, business bank account, tax IDs, and bookkeeping. Each row links to its `.example` service page.

## §6 How it works — three steps

A cream section, centred: eyebrow "How it works", serif heading "Register Your Company in Three Simple Steps", muted line "Pick a package, send your details, and get your company documents." Three step cards in a row (stacked on mobile, with a duplicated stacked rendering acceptable if it keeps one accessible list): each card white, 16px radius, soft shadow, a square illustration placeholder at top (labelled, line-drawn style), then a semibold heading "1. Choose Your Package", "2. Submit Your Details", "3. Receive Confirmation and Documents", each with a two-line muted description. Step icons gently float (see §8A) and wiggle once when their card is hovered on a fine pointer. Below the cards, a blue pill "Choose your package →" scrolling to the pricing section.

## §7 Pricing — country tabs and packages

The anchor section on cream: eyebrow "Pricing", large serif heading "Choose Your Success Package", and (desktop only) a muted introduction naming the three registrations and inviting the visitor to pick a country, then a package. The country selector is a pill track — white or ivory, fully rounded, three equal segments, each with a small flag placeholder and label ("Alderland", "Brinland", "Kestrel Islands", with a sub-label such as "Company formation" on wider screens). A blue sliding thumb sits behind the active segment; moving it runs 250ms on `cubic-bezier(0.77, 0, 0.175, 1)`, and the active label turns white. It is a real tab list: arrow keys move between countries, panels are labelled accordingly.

Below, three package cards (stacked on mobile, three across from 768px), white, 16px radius, hairline border, 28–40px padding, centred text: package name in serif ("Basic", "Growth", "Enterprise"), large price with a muted qualifier line ("+ state fee (North Province $95)" — invented), a one-line description, a left-aligned checklist with blue tick icons, and a full-width pill "Get Started" button — outline ink on the outer cards, solid blue on the middle. The middle card is emphasised: slightly raised, blue-tinted border, and a diagonal ink ribbon across its top-left corner reading "POPULAR" in 10px letterspaced white, which pulses once shortly after it first appears (see §8A). Invent believable checklists: formation documents, registered-agent service for a year, a physical address, compliance alerts, then priority processing, fast tax-ID handling, ownership-report filing, and banking/payment setup guidance in the higher tiers. Switching country swaps prices, qualifiers, and checklist details with no invented cross-fade timing — if a fade is used, its duration is "not recorded" and must be omitted. A quiet "See how it works" link sits under the cards.

## §8 Walkthrough video and who we help

A white section split in two on desktop: left, eyebrow-free serif heading "Why Kestrel founders trust us to go global", muted line "Watch the full walkthrough before you decide. No sign-up needed.", and a three-item checklist (how an Alderland company works for a Kestrel founder; what you need for card payments, transfers, and a business bank account; what Northgate does for you, step by step) with blue ticks and a "Talk to our team →" pill. Right, a 16:9 video-poster placeholder, 24px radius, labelled as a walkthrough poster, with a centred circular play button (64px, 80px from 768px, white at 90% opacity, blue triangle) that scales slightly on hover over 200ms. Activating it may swap in a locally drawn animated placeholder; it must not load an external player, and any open/close timing is not recorded.

Next, on cream: eyebrow "Who we help", serif heading "For Kestrel founders who earn from the world", and three cards (stacked on mobile, three across from 1024px), each with a line-illustration placeholder, a semibold title, and a muted sentence: "Freelancers and creators" who want overseas clients to pay them without workarounds; "Online sellers" who need an Alderland or Brinland company for marketplaces and card payments; "Agencies and startups" ready to invoice global customers. Cards lift on hover (300ms) and their illustrations float gently.

## §9 Services grid

A white section: eyebrow "Services", serif heading "Everything after registration, in one place", then a grid of nine service rows — one column on mobile showing the first few, two columns from 768px, three from 1280px. Each row is a whole-card link: ivory fill, 16px radius, hairline-transparent border, 20px horizontal and 16px vertical padding, a 48px icon placeholder at left, semibold 16px title, 14px muted one-line description, and a blue arrow at right that nudges on hover. The nine invented-generic services: card-payment account setup, business bank account help, registered-agent service, tax ID number, Alderland company formation, personal tax ID service, bookkeeping, annual reports, ownership-report filing. Rows lift 4px with shadow and border-colour change over 300ms on hover. On mobile a full-width outline pill "Show all 9 services" reveals the hidden rows; beneath the grid at all sizes, an outline pill "See all services →" that fills ink with white text on hover over 150ms.

## §10 Questions and blog

A cream section split on desktop: left (second on mobile), a question-mark illustration placeholder above the serif heading "Your Questions, Our Expertise" and the muted line "Short answers to what founders ask us most before they start." Right (first on mobile), an accordion of five questions — how long registration takes, whether foreign tax applies while living at home, which documents are needed, whether registration from home is possible at all, and how to get started — each a white rounded row with a semibold question, a chevron or plus icon, and an answer paragraph in muted 14–16px text. Only one answer needs to be open at a time; the expand/collapse uses a grid-rows transition whose duration was not separately recorded for this accordion (see §8A), so implement it without inventing a bespoke timing beyond the measured UI durations. Answers are invented, helpful, and free of real jurisdictions, forms, or authorities.

Then a white blog section: serif heading "Read our Blog", muted introduction, an outline pill "All articles →" at the right, and three article cards (stacked on mobile, three across from 768px): a 16:9 illustration placeholder that scales to 1.03 inside its clipped 24px-radius frame on hover over 300ms, a small blue uppercase category ("Brinland company", "Alderland company"), a semibold two-line title, and a muted meta line with an invented date and author ("7 December 2026 · by Renata Kestrel" style, all invented).

## §11 Footer, review marquee, and floating controls

The footer is white with 40px block padding (56px from 768px). First, inside the container, a cream 16px-radius banner: five amber stars, serif heading "Loved by 4,800+ Kestrel founders", a muted line about verified reviews, and an outline pill "Read our reviews →". Beneath it, two rows of review cards scrolling slowly in opposite directions as marquees — one row translating left over 70s linear, the other right over 80s linear, looping seamlessly with duplicated content marked `aria-hidden`. Each card is white or ivory, 16px radius, hairline border, with five stars, a two-to-three-line invented quote, and an invented reviewer name and role. The marquee pauses on hover if that can be done without inventing timing, and stops entirely under reduced motion, where the rows become a static wrapped grid.

Below, a link area in columns (stacked on mobile, up to five columns on desktop): a brand column with wordmark, one-line description, and contact rows (an invented `hello@northgate.example` email, a hotline, and a mobile number, all clearly fictional); "Services", "More services", "Free tools", and "Company" columns of 14px muted links that turn blue on hover over 150ms; a "Legal" group; and a "From the blog" list ending in "All articles →". A bottom row carries "© 2026 Northgate Formation — All rights reserved" and a small "Get a summary of Northgate" pill. Two floating controls overlay the page: a round white chat button (48px, blue speech-bubble icon, soft shadow, backdrop blur) fixed 20px from the left and 24px from the bottom, scaling to 1.05 on hover over 150ms, which opens a small white speech card above it (240px wide, 16px radius) with a greeting and a close button — its entrance runs 400ms ease-out, and a larger assistant panel variant enters over 450ms on `cubic-bezier(0.16, 1, 0.3, 1)`; and, on small screens only, a sticky bottom call-to-action bar with a primary "Get Started" pill and a secondary "Chat" pill, which appears after scrolling past the hero (appearance timing not recorded). Neither control ever overlaps a consent banner, because none exists.

## §8A Motion Table

Evidence priority: live rendered capture first, then measured stylesheet values, then script literals, then visual observation. "Not recorded" means no timed value was observed in any source; do not invent one. Consent-banner, spinner, skeleton-pulse, and zero-duration artifacts observed during capture are excluded from this table and from the build. Fractional durations seen in capture are interrupted transitions caught mid-flight; the table lists the full authored durations. The dominant rhythm is 300ms card lifts and 200ms arrow/colour changes on the out-quart curve `cubic-bezier(0.25, 1, 0.5, 1)`, 150ms colour hovers on `cubic-bezier(0.4, 0, 0.2, 1)`, and 600ms scroll reveals (400ms on small screens) on `cubic-bezier(0.23, 1, 0.32, 1)`.

| # | Trigger | Element | Effect | Duration | Delay | Easing | Source |
|---|---|---|---|---|---|---|---|
| 1 | Page load | Hero eyebrow | Opacity 0 → 1, rises 4px, letter-spacing settles 0.05em → 0.1em | 500ms | 0ms | cubic-bezier(0.25, 1, 0.5, 1) | CDP + CSS |
| 2 | Scroll into view | Section wrappers | Reveal fade-up: opacity 0 → 1, translateY 24px → 0 (variants from left/right 24px, or scale 0.95 → 1), once, threshold about 1% with −10% bottom margin | 600ms desktop / 400ms under 640px | 0ms (stagger delays where authored) | cubic-bezier(0.23, 1, 0.32, 1) | CDP + JS |
| 3 | Scroll / header state | Sticky header | Background and shadow settle when scrolled | 200ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP |
| 4 | Hover card (fine pointer) | Price, facts, service, article cards | Lift translateY −4px (−6px flagship), shadow deepens, border colour shifts | 300ms | 0ms | cubic-bezier(0.25, 1, 0.5, 1) | CDP + CSS |
| 5 | Hover call-to-action | Arrow glyph in pill/row | TranslateX 0 → 4px | 200ms | 0ms | cubic-bezier(0.25, 1, 0.5, 1) | CDP + CSS |
| 6 | Press button | Pill buttons | Scale to 0.97 while active; shadow/background settle | 120ms transform / 200ms colour | 0ms | cubic-bezier(0.25, 1, 0.5, 1) | CSS |
| 7 | Hover link / outline pill | Nav, footer, outline buttons | Colour and background swap (muted → blue; outline → ink fill, white text) | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP |
| 8 | Switch pricing country | Tab thumb | Blue pill slides behind active segment | 250ms | 0ms | cubic-bezier(0.77, 0, 0.175, 1) | CDP |
| 9 | Pricing card appears | "POPULAR" ribbon | Rotated −45deg, scale 0.92 → 1.06 → 1, once | 1200ms | 400ms | cubic-bezier(0.25, 1, 0.5, 1) | CDP + CSS |
| 10 | Ambient | Step, service, and hero icon placeholders | Gentle float: translateY 0 → −3px → 0, infinite | 5000ms | 0ms | ease-in-out | CDP + CSS |
| 11 | Hover step card | Step illustration | Wiggle: rotate 0 → −6deg scale 1.06 → 6deg scale 1.06 → 0, once | 600ms | 0ms | ease-in-out | CDP + CSS |
| 12 | Hover article card | Article artwork | Scale 1 → 1.03 inside clipped frame | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP |
| 13 | Hover play button / chat button | Circular controls | Scale to about 1.05 | 200ms play / 150ms chat | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP |
| 14 | Open chat card | Speech card above chat button | Entrance fade/rise | 400ms | 0ms | ease-out | CDP |
| 15 | Open assistant panel | Larger chat panel | Entrance settle | 450ms | 0ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP |
| 16 | Ambient | Review marquee rows | Row one translates left, row two right, linear loop | 70000ms / 80000ms | 0ms | linear | CDP |
| 17 | Open mobile drawer | Left navigation drawer | TranslateX from off-canvas to 0 | 300ms | 0ms | cubic-bezier(0.32, 0.72, 0, 1) | CDP + CSS |
| 18 | Open accordion / menu panel | Answer or drop-down | Height/opacity change | not recorded | not recorded | not recorded | — |
| 19 | Switch pricing country | Package card contents | Price/checklist swap | not recorded — swap plainly | — | — | — |
| 20 | Scroll | Sticky mobile call-to-action bar | Appears after hero | not recorded | not recorded | not recorded | — |
| 21 | Reduced motion | Reveals, float, wiggle, pulse, marquee | Final states immediately; ambient motion off | n/a | n/a | n/a | CSS + JS |

Notes: live capture at 1440×900 and 390×844 confirms the 500ms eyebrow entrance, 600/400ms reveals, 300ms lifts, 200ms arrows and header settle, 150ms colour hovers, 250ms tab thumb, 1200ms/400ms ribbon pulse, 5000ms icon float, 600ms wiggle, and the 70s/80s review marquees. A 240ms opacity/transform transition on a small overlay element was also captured; its surface could not be identified confidently, so it is not assigned to any component above. Script and stylesheet duration tokens of 120ms, 140ms, 180ms, 200ms, 240ms, 300ms, 500ms, and 700ms exist for other surfaces; only the rows above are homepage-observed or homepage-stylesheet values. Where capture and stylesheet disagree, capture wins.

## Responsive

Breakpoints measured in the stylesheet: 640px, 768px, 1024px, 1280px, and 1536px, with 768px doing most of the homepage work, plus hover/pointer queries gating hover effects and a reduced-motion query disabling ambient animation. Both a 1440×900 desktop and a 390×844 mobile rendering were captured successfully, so the behaviours below are observed, not assumed.

- **<640px:** single column throughout; hero headline 32px; price cards stack (three across from 640px); facts tiles two columns; start/run, steps, pricing, who-we-help, and blog cards stack; services one column behind "Show all 9 services"; header is wordmark, Pricing link, and hamburger with slide-in drawer; sticky bottom call-to-action bar present; reveal duration 400ms.
- **640–767px:** hero headline 48px; price cards three across; ribbon text one row at 13px; most card grids still stacked or two-column.
- **≥768px:** hero headline 60px, body introductions 18px, section headings at their fluid maxima; pricing cards three across; services two columns; questions split with illustration left; footer banner and link columns spread; header padding grows; reveal duration 600ms.
- **≥1024px:** facts tiles four across; who-we-help three across; walkthrough split two columns; nav fully expanded with drop-downs.
- **≥1280px:** services three columns; header padding 20px; container caps at 1200px so margins simply widen. No layout change at 1536px beyond spacing.
- **Touch:** lifts, arrow nudges, wiggle, and artwork scaling do not trigger; tabs, accordion, drawer, and show-all work by tap; nothing is hover-exclusive.
- **Reduced motion:** no reveal offsets, no float/wiggle/pulse/marquee, eyebrow present immediately, drawer and tab thumb move instantly.

Verify at 390×844, 640×900, 768×1024, 1024×768, 1440×900, and 1920×1080, checking the 640px and 768px boundaries from both sides.

## What does not exist

- No cookie/consent banner, privacy notice bar, tracking prompt, or cookie-settings control — excluded deliberately; do not build one.
- No hero photograph, background video, search box, language switcher, or currency converter; the hero is type, price cards, and proof lines on flat cream.
- No client logo wall beyond the small payment-partner placeholder row, no testimonial carousel (the review marquee is the only moving strip), no statistics counters that count up.
- No contact form, newsletter field, map, or live-chat transcript; the chat button opens only a greeting card.
- No dark theme or theme toggle; the cream/white/blue scheme is fixed.
- No pricing toggle for monthly/yearly billing — the country tabs are the only pricing switch.
- No breadcrumbs, sidebar, table of contents, or back-to-top button.
- No drop shadows at rest on flat cards beyond the soft card shadow, no sharp-cornered buttons (pills throughout), no gradients in the chrome.
- No real names, real countries' programmes, real payment brands, real addresses, real phone numbers, or links to real domains — everything is fictional and `.example`-based.

## Build

1. Scaffold: skip link, blue ribbon, sticky white header with drop-downs and mobile drawer, `main` with hero, facts, start/run, steps, pricing, walkthrough, who-we-help, services, questions, blog, then footer with review banner and marquee, plus chat button and mobile sticky bar. Reveal wrappers start visible when JS is absent.
2. Tokens: seven palette values, serif/sans system stacks, 1200px container with fluid side padding, fluid section padding and heading sizes, pill/16px/28px radii.
3. Hero: eyebrow entrance, serif headline with blue phrase, three price cards, dual calls to action, star proof row, partner placeholder marks, drifting icon placeholders.
4. Facts, start/run, steps: colour tiles, split panels with pill link rows, numbered illustration cards with float and hover wiggle.
5. Pricing: accessible three-country tab pill with 250ms sliding thumb, three package cards, emphasised middle card with pulsing diagonal ribbon, plain content swap per country.
6. Walkthrough poster with play button, who-we-help cards, nine-row services grid with mobile show-all, questions accordion, blog cards with artwork scale.
7. Footer: cream review banner, dual-direction 70s/80s review marquees with duplicated aria-hidden content, link columns, contact rows, copyright row.
8. Floating controls: chat button with 400ms greeting card, mobile sticky call-to-action bar, both clear of content and keyboard reachable.
9. Motion: implement §8A exactly — 600/400ms reveals once on scroll, 300ms lifts, 200ms arrows, 150ms colour hovers, 120ms press scale — with reduced-motion final states.
10. Responsive steps at 640/768/1024/1280px; verify both sides of 640px and 768px and the drawer, tabs, and accordion by keyboard.

## Verify

- Load at 1440×900: blue ribbon, white sticky header, centred serif hero with blue phrase, three price cards, dual calls to action, star proof, partner marks. No banner of any kind appears.
- Scroll the full page: each section reveals once with a 24px fade-up over about 600ms; the header gains its shadow; facts tiles, start/run panels, steps, pricing, walkthrough, who-we-help, services, questions, blog, and footer arrive in order.
- Hover cards and calls to action with a mouse: cards lift 4px with deepening shadow over about 300ms, arrows nudge 4px over 200ms, outline pills fill ink over 150ms, step illustrations wiggle once, article artwork scales to 1.03. Press a pill: it scales to 0.97.
- Switch pricing countries by click and arrow keys: the blue thumb slides in 250ms, prices and checklists swap, the middle card keeps its pulsing-once "POPULAR" ribbon.
- Open Services/Tools/Resources menus and the questions accordion by mouse and keyboard; `aria-expanded` tracks state and focus stays visible.
- At 390×844: single column, 32px headline, two-column facts, drawer navigation sliding in over 300ms, services behind "Show all 9 services", sticky bottom call-to-action bar, reveals over 400ms, no horizontal scrolling from the marquee or ribbon mascot.
- Watch the footer: review rows drift left over 70s and right over 80s; under reduced motion they are static, reveals are instant, and icons do not float.
- Disable JavaScript: all sections, default-country pricing, answers, and services are readable with nothing hidden behind a reveal state.
- Inspect the source: only the seven palette values appear in interface CSS, every link is `.example`, no real names, brands, countries' programmes, or domains appear anywhere, and no external assets are requested.
