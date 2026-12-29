---
title: Velvet Anvil Studio
sourceUrl: https://www.componine.com
siteType: Agency & Studio
author: tole
tags: agency, editorial, cream, serif, pricing
---
# Velvet Anvil Studio

## Role
You are a front-end builder recreating a single-page design-and-development studio homepage as a faithful structural replica with entirely fictional branding and copy. Build one long, warm, editorial page: a slim pill navigation over a cream paper ground, a huge mixed-serif hero statement with a rotating circular badge and collage artwork, a row of client marks, three large case-study cards, a manifesto block with a scattered capability gallery, a numbered services list, a two-card pricing section, and a dark full-height closing call-to-action footer. The tone is confident, playful, and slightly theatrical: oversized type, hand-placed stickers and crowns, paper texture, and constant gentle motion, but the underlying grid stays clean and readable.

## Goal
Reproduce the layout, hierarchy, spacing rhythm, interaction states, and motion of the reference homepage while replacing every brand name, client name, person, number, price, and sentence with the invented equivalents below. A visitor should understand, in order: this fictional studio thinks, designs, and launches products; it is trusted by early-stage founders; here are three proof stories; one studio covers website, product, brand, and motion; here is what that costs per month or per project; and here is how to book the one remaining slot. The page sells a service and ends in a booking prompt. There is no shop, cart, checkout, login, or working form anywhere on it.

## Rules
- Use only the fictional studio name, client names, person, figures, prices, and copy supplied in this specification. Do not copy any real brand, client, product, or person name into the build.
- Every link is a placeholder pointing at an invented `.example` address, for example `https://velvet-anvil.example/work`. Contact-style addresses, if needed, use the same invented domain, for example `hello@velvet-anvil.example`.
- All photography, artwork, logos, and video are labelled placeholder boxes with a warm cream or dark fill, a hairline edge, and a small caption inside naming what would live there, such as `[Placeholder: hero collage artwork — crowned portrait with stickers]`. Never hotlink a real image.
- Do not build any cookie banner, consent dialog, newsletter popup, chat widget, toast, or modal, even as decoration. Booking buttons are plain placeholders that go nowhere.
- Keep the palette to the measured hex values in §1 plus plain-language warm tints derived from them; do not introduce a new saturated hue except the single availability green.
- Corners are mostly soft: full pills for buttons and tags, roughly 12px rounding on cards, and circles for badges and avatars. Avoid hard square marketing panels.
- Motion timings must match the Motion Table exactly where a duration is given. Where the table says "not recorded", use an instant state change or a plainly labelled approximation of your own, but never present an invented timing as measured fact.
- Respect `prefers-reduced-motion`: stop the rotating badge, marquee-style drifts, pulsing dots, and scroll-linked parallax, and show every section statically in its final state.

# Replica Specification

## §1 Palette and type
Measured palette, and the only hex values permitted in the build:
- Warm near-black ink for text, dark panels, and the closing footer ground: `#0c0806`
- Cream paper page background: `#f0efea`
- Paler warm white for raised cards and light text on dark: `#fefdf8`
- Deep warm brown for secondary headings and sticker accents: `#443824`
- Availability green for the single "slot open" dot: `#40b462`
- Pure white for highlights inside artwork placeholders: `#fff`
- Pure black for the deepest shadow edges: `#000`

Everything else is a translucent wash of the ink or cream above — hairlines, card shadows, and hover fills are the ink at low opacity, and light-on-dark hairlines are the cream at low opacity. One accent is described in words only, with no hex published in the build: a warm amber-gold used for a few highlighted words in the hero and section titles, sitting between tan and ochre. Category tags use soft pastel washes described in words — pale sage, pale lilac, pale peach — never saturated fills.

Type has two voices. Display lines use an elegant high-contrast serif with swashy italics, set very large and tight, often mixing roman and italic words inside one headline and occasionally splitting a headline into individually animated characters. Everything else — navigation, body copy, tags, buttons, prices — uses a clean geometric grotesque sans, with small uppercase mono-flavoured labels for eyebrows, indexes, and metadata. Body copy is modest (roughly 15–17px) and generously leaded; eyebrows are tiny, uppercase, and letter-spaced. Use generic serif and sans stacks with the same character rather than loading any named commercial font.

Geometry is roomy: a wide content column with generous side margins on desktop, very large vertical gaps between chapters, pill buttons with about 12px vertical padding, cards with roughly 12px rounding and soft warm shadows, and a subtle paper-grain texture over the cream ground. The page is long and chaptered, with each chapter announced by a small eyebrow label; do not compress it into a single screen.

## Header navigation
A slim bar floats over the top of the page: on the left a small wordmark reading "Velvet Anvil" with a tiny crown-like glyph; in the centre a pill-shaped cluster of links — "Index", "Work", "Service", "Plan", "Contact" — each label built from individually stacked letters that roll upward on hover, revealing a duplicate of the word beneath; on the right a dark pill button labelled "Book an Intro Call" with a small circular arrow badge that slides across the button on hover. A small live clock-style label and a percentage scroll indicator may sit at the edges as decorative metadata. On scroll the bar compacts, gaining a translucent cream backing and tighter padding. There is no search field, no account control, and no hamburger on desktop; on small screens the centre cluster and shortcut labels disappear and only the wordmark and booking button remain.

## Hero statement
The hero opens with a small pill badge — a pulsing green dot beside the words "Book for next quarter" — above an enormous three-part headline in the display serif: "We Think. We Design. We Launch Your Product", with selected words in italic and one or two words tinted warm amber-gold. Letters reveal in a staggered rise on load. Beneath, a short paragraph in the sans reads: "Trusted by 24+ founders, we craft products, websites, and brands for early-stage startups and B2B teams. One studio for design, development, and motion. Fast, end to end, no drama." Around the headline sits a collage: a large artwork placeholder `[Placeholder: hero collage — crowned founder portrait, stickers, torn paper]`, a slowly rotating circular text badge, a small crown sticker overlapping the artwork corner, and a faint oversized circle outline behind everything that drifts with scroll. A row of thirteen small client-logo placeholders runs under the hero copy, each a muted wordmark-shaped box labelled `[Placeholder: client logo]`, repeating in a slow drift.

## Case studies
Three large case-study cards stack vertically, each a wide rounded panel with a category tag pill at the top ("Web3 & AI", "Agency", "SaaS Productivity"), a big serif title, a two-line summary, a wide artwork placeholder, and a "Read Case Study" pill button whose letters roll on hover. The fictional stories are: "Northloop — a social finance app" with the summary "A Web3 and AI team building social and infrastructure products that turn online presence into real value, not just engagement metrics that look good on a slide." and a stat chip reading "Raised $2.1M pre-seed · 600K+ users"; "Velvet Anvil — our own launch" with the summary "We needed a presence that matched our ambition. No existing brand, no website, no deck. Just a vision and a deadline."; and "Ledgerly — an all-in-one tool for creative teams" with the summary "Agencies and freelancers rarely fail because of bad work; they fail because of broken workflows spread across too many tools." Cards alternate soft pastel-tinted grounds described in words, and their artwork scales very slightly on hover while the card lifts.

## Manifesto and capability gallery
A playful chapter eyebrow reads "The Works, Elevated" above a large serif statement: "Our design studio exists to help you raise funds, grow your company, and secure your customers through our passionate handcrafts." Beside it sits a small founder card: a round avatar placeholder `[Placeholder: founder portrait]`, the fictional name "Mara Voss", and the role "Founder, Velvet Anvil", plus a "View Works" pill button. Below, a scattered gallery of six capability tiles at uneven sizes and slight rotations, each an artwork placeholder with a caption: "Business Card", "Hover Animation", "Dark Dashboard", "Mobile Animation", "Billboard Ads", and "Landing Page". Tiles straighten and lift on hover; two of them may hold short looping motion placeholders instead of stills, labelled as such, with no controls.

## Services list
An eyebrow and a serif heading "One studio to solve everything" introduce a numbered list of seven full-width rows separated by hairlines. Each row shows a large service name in the serif, a two-digit index on the right ("01" to "07"), and on hover a small floating artwork preview follows the row while the name shifts and italicises. The fictional services, in order, are: "Marketing Website", "Digital Product App", "Custom Development", "Brand Strategy", "Brand Identity", "Pitch Deck & Collateral", and "Motion & Launch Video". Rows are not links to real pages; they point at `.example` placeholders. On small screens the floating preview is dropped and each row simply stacks name above index.

## Pricing
A playful eyebrow reads "The Plan, Elevated" above the serif heading "Good Design Shouldn't Cost a Kidney" and a reassurance line: "No contracts, cancel anytime. You stay in full control — keep us or cancel, no hard feelings." Two large pricing cards sit side by side. The first, on a dark ink ground with cream text, is "Extended Team" at "$4,999 USD per month", described as "Perfect for ongoing design support", with a pill button "Try a Week for $1,299" and a checklist: "Milestone-based delivery", "Fixed monthly costs", "Continuous product optimisation", "Pause whenever you want", "1–2 day turnaround", "1 creative director". The second, on a pale card, is "Project Based" at "$3,999 USD onwards", described as "Ideal if you want a one-shot project", with a pill button "Talk with Founder" and a checklist: "Clear pre-defined scope", "Milestone-based payments", "Zero long-term commitment", "One-time investment", "1–2 day turnaround", "1 creative director". Checklist items carry small tick glyphs; the dark card's button inverts on hover and its circular arrow badge slides across. A short closing line under the cards repeats the no-contracts promise and adds: "Tell us what's broken. We'll listen, we'll think, and we'll come back with something that actually fixes the real thing."

## Closing call to action and footer
The page ends on a full-height dark ink panel with a dimmed looping video placeholder as its ground, labelled `[Placeholder: dark studio video backdrop]`, overlaid with a small pill badge "Book for next quarter", the huge serif headline "1 Spot Available. Book Your Seat Now!", and the lines "Let's get started! Send us your inquiry and we'll get back to you within 24h maximum." A large cream pill button reads "Schedule a Free Call". The footer row beneath carries "Based in Denpasar, Indonesia" on the left, social placeholder links labelled "X", "Studio", "Instagram", and "Linkedin" in the centre, and "· Velvet Anvil Creative © 2026" on the right. All footer links point at `.example` addresses. There is no newsletter field, no sitemap grid, and no back-to-top control.

## §8A Motion Table
Evidence key: rows marked CDP were measured in a rendered desktop and mobile re-capture (animation start events with duration and easing taken directly from the capture); stylesheet values were measured from the page's own linked CSS and script values are literals in the page's own scripts. Anything not measured in the capture, CSS, or script is marked not recorded.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Preloader word stack | Words roll upward out of a mask one after another, each replaced by the next | 750 ms per word, 30 ms stagger | power2.inOut | Script literal |
| Preloader exit | Preloader characters and bars | Characters roll up and out; side bars collapse horizontally | 350 ms, 50 ms stagger; bars 450 ms | power2.in | Script literal |
| Hero entrance | Hero figure and client row | Scale and settle into place as the hero panel opens | 2000 ms, 100 ms stagger | power2.inOut | Script literal |
| Hero entrance | Hero artwork | Scales down to rest size after the panel opens | 2000 ms | power2.inOut | Script literal |
| Hero entrance | Headline lines | Rise from below a mask into place | 1000 ms, 60 ms stagger | power2.inOut | Script literal |
| Hero entrance | Highlighted headline words | Background sweep across the word fill | 1800 ms, 50 ms stagger | power2.inOut | Script literal |
| Page load, continuous | Rotating circular badge | Full counter-clockwise rotation, repeating | 150000 ms, infinite | linear | CDP desktop; script literal and measured CSS agree |
| Page load, continuous | Availability dot | Gentle scale and opacity pulse with an expanding soft shadow ring | 2000 ms, infinite | ease-in-out | Measured CSS |
| Hover | Pill button arrow badge | Circular badge slides across the button from one side to the other; at rest it drifts on a slow loop | 1000 ms on hover; 8000 ms resting loop, infinite | cubic-bezier(.55,-.01,.29,1.01) | CDP desktop confirms the 8000 ms resting loop; hover value measured CSS |
| Hover | Navigation and button label characters | Individual letters roll upward revealing a duplicate word beneath | 350 ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP desktop and mobile |
| Hover / active state | Navigation labels | Label colour and font weight shift | 300 ms | ease | CDP desktop |
| Hover / active state | Navigation indicator | Indicator slides and resizes under the active item (left and width) | 200 ms | ease-out | CDP desktop |
| Hover / active state | Navigation item icon | Icon width, transform, and opacity change together | 400 ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP desktop |
| Hover / press | Pill booking button (small screens) | Button transform and shadow shift; its arrow icon filter changes | 250 ms; icon 500 ms | ease; icon cubic-bezier(0.77, 0, 0.18, 1) | CDP mobile |
| Tap | Mobile header toggle dots | Three dots morph in size, corner radius, and position while their gap changes | 400 ms; gap 250 ms | cubic-bezier(0.4, 0, 0.2, 1); gap ease | CDP mobile |
| Scroll | Hero circle outline and artwork | Slow vertical parallax drift tied to scroll position | not recorded | linear (scroll-linked) | Script literal, no fixed duration |
| Scroll | Client logo row | Slow horizontal drift, direction reversing with scroll direction | not recorded | linear | Script literal, speed varies |
| Hover | Case-study artwork | Slight scale-up inside its frame while the card lifts | not recorded | not recorded | Observed structure only |
| Hover | Services row preview | Floating artwork preview follows the pointer along the row | not recorded | not recorded | Observed structure only |
| Page load, continuous | Gradient accents | Background position sweeps back and forth | 10000 ms, infinite | ease (per keyframe) | CDP desktop |
| Page load, continuous | Typing-style dots | Three dots blink in sequence | 1400 ms, infinite | not recorded | Measured CSS |
| Page load | Main page wrapper | Page fades in from transparent | 250 ms | ease | CDP desktop and mobile |
| Page load, continuous | Expanding ring accents | Concentric rings expand and fade in a repeating cycle | 8000 ms, infinite | ease-in-out (per keyframe) | CDP desktop and mobile |
| Page load, continuous | Four small accent shapes | Shapes fade through an opacity cycle, each with its own easing curve | 5500 ms, infinite | cubic-bezier(0.12, 0.32, 0.68, 0.24); cubic-bezier(0.45, -0.35, 0.16, 1.5); cubic-bezier(0.39, -0.03, 0.75, 0.47) | CDP desktop |

## Responsive
Three measured breakpoints reshape the page: around 1280px the pricing section drops its fixed aspect ratio and its cancel-anytime note moves into the card grid; around 1024px the navigation compacts, the centre shortcut cluster and clock labels are hidden, hero type steps down, and multi-column chapters stack; around 520px everything is single-column, the services preview is removed, gallery tiles form one column, pricing cards stack full width, and the footer row wraps into stacked lines. Headlines scale fluidly between breakpoints rather than jumping, artwork placeholders keep their aspect ratios, and no horizontal scrolling occurs at any width. Touch targets for pill buttons stay at least about 44px tall on small screens.

## What does not exist
There is no cookie or consent banner, no newsletter popup, no chat widget, no login or account area, no shop, cart, or checkout, no blog index, no search, no language switcher, no working contact form, and no real client logos, photography, or video. Pricing is display-only; nothing can be purchased, booked, or submitted. Social links, case-study links, and booking buttons are placeholders that lead nowhere real.

## Build
Build one self-contained page with semantic landmarks — header, main with one section per chapter, footer — using the fictional copy above verbatim. Implement the letter-roll hover by duplicating each label inside an overflow-hidden mask, the rotating badge and pulsing dot as CSS keyframe animations, the hero reveal and scroll-linked drifts with a small script using the timings in the Motion Table, and the services preview as a pointer-following placeholder that only appears on fine-pointer devices. Keep all artwork as labelled placeholder boxes, all links on `.example` addresses, and the palette limited to §1. The result should read as a warm, theatrical studio homepage, not a generic SaaS template.

## Verify
Check at desktop and mobile widths that: the navigation compacts on scroll and its labels roll on hover; the hero headline reveals in stagger and the badge rotates continuously; case-study artwork scales slightly on hover; services rows show the floating preview on desktop and stack cleanly on mobile; both pricing cards and checklists are fully legible with no overlap; the dark closing panel fills the viewport height with its headline and button centred; no horizontal scrollbar appears; reduced-motion stops all looping and scroll-linked motion; and no real brand name, real link, cookie banner, or unlabelled image appears anywhere.
