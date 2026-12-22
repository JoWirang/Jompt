---
title: Dullcraft Studio — Branding for the Industries That Keep the World Running
sourceUrl: https://www.boring.industries/
siteType: Agency & Studio
author: agot
tags: branding-agency, video-hero, scroll-storytelling, lime-accent, editorial-typography
---

# Dullcraft Studio — Branding for the Industries That Keep the World Running

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for a fictional branding studio. You care about exact typography, oversized type, full-bleed muted video, and scroll choreography that feels physical rather than decorative. You write semantic HTML, modern CSS with custom properties, and vanilla JavaScript enhanced by an animation library. You do not invent extra pages, pricing, a blog, or a contact form that the specification does not ask for.

## Goal

Build a one-page site for **Dullcraft Studio**, a fictional branding agency that specialises in unglamorous, essential industries: manufacturing, haulage, cleaning, logistics, telecoms, warehousing, security, storage, raw materials, construction, utilities, supply chain, accounting, insurance, fulfilment, and infrastructure. The argument of the page is simple and repeated at several scales: these companies are bigger and more important than snack and trainer brands, so they deserve equally confident brands. The page must feel like a manifesto printed on warm paper, interrupted by industrial video, giant words, numbered lists, and one acid-lime accent. A visitor should leave remembering three things: the studio transforms brands in dull industries, it brings consumer-grade creativity into business-to-business work, and the next step is one email address shown very large.

The finished page contains, in order: a short video loader, a fixed comma-separated navigation bar, a tap-to-transform hero, a positioning statement, a numbered industries index with cursor-following video previews, a "why us" manifesto with a sticky video, a five-item services accordion, a reasons-to-rebrand teaser, and a giant contact footer. Everything lives on one scrolling page with smooth scrolling on desktop.

## Rules

- Use the fictional name Dullcraft Studio everywhere. Do not use any real company name, real person name, real email address, or real client name anywhere in the build.
- The only contact address is `hello@dullcraft.example` and it must never be the last token of a sentence; always follow it with other words or punctuation inside a longer line.
- Every video is a labelled media placeholder in your build notes and markup comments, for example `[VIDEO: molten metal pouring, muted loop]`. Use poster frames or generated abstract industrial loops; never hotlink third-party footage and never show recognisable people.
- All videos are muted, looping, inline, and decorative (`aria-hidden="true"`, no controls, no audio track). Nothing on the page may autoplay with sound.
- Keep the palette to warm off-white paper, black ink, white, stone greys, and the single lime accent `#c6fb50`. Do not introduce gradients as decoration; colour comes from video and type.
- Headings are tight, large, and left-aligned with negative letter-spacing. Body copy is short, plain, and confident. No lorem ipsum anywhere.
- Motion values in the motion table are measured values, labelled by evidence tier. Implement them as written; do not round a 400ms transition to "about half a second" and do not swap a named easing for a generic one.
- Honour `prefers-reduced-motion: reduce` even where the reference implementation does not: the fallback column in the motion table is part of the build, not an optional extra.
- The page must work with JavaScript disabled as a readable document: all copy visible, accordion panels expanded, loader absent, videos replaced by their posters.
- No currency symbols, no prices, no analytics, no cookie banner, no chat widget, no newsletter form.

# Replica Specification

## §1 Palette and type

### Colour tokens

Define these custom properties on `:root` and use them everywhere; do not hard-code the hex values a second time in component rules.

| Token | Value | Use |
|---|---|---|
| `--paper` | `#f5f4ed` | Page background, warm off-white |
| `--ink` | `#000000` | Primary text, rules, footer background in inverted sections |
| `--white` | `#ffffff` | Text on black, button faces |
| `--lime` | `#c6fb50` | The single brand accent: primary button face, highlights, selection accents |
| `--stone` | `#afaba3` | Muted panels, inactive list text, video placeholder fill |
| `--stone-light` | `#dbdad3` | Hairline fills, inactive tracks, placeholder gradients |
| `--border-faded` | `#353233` at 10% opacity | Hairline borders on paper |
| `--border-light-faded` | `#ffffff` at 10% opacity | Hairline borders on black |

Body background is `--paper` and body text is `--ink`. Text selection is black background with white text. The lime is used sparingly: a primary button is lime with black text and inverts to black with white text on hover; on dark sections the same button inverts to white on hover. If lime appears more than roughly five times in a viewport, remove some.

### Type system

Two families. Display and heading text uses a grotesque in the spirit of a neo-grotesque display face; body text uses a neutral neo-grotesque. Free substitutes that preserve the look: **Inter Tight** for headings and **Inter** for body, both with Arial as fallback. A mono face is not used; numbers are set in the heading face with tabular figures where available.

Fluid sizes use `clamp()` exactly as measured:

| Style | Size | Line-height | Letter-spacing | Weight |
|---|---|---|---|---|
| Display | `clamp(4rem, 3.164rem + 3.429vw, 6.25rem)` | 0.88 | -1.8px | 500 |
| H1 | `clamp(4.375rem, 3.911rem + 1.905vw, 5.625rem)` | 0.88 | -1.8px | 500 |
| H2 | `clamp(2.688rem, 2.061rem + 2.571vw, 4.375rem)` | 0.85 | -2.8px | 500 |
| H3 | `clamp(2.875rem, 2.55rem + 1.333vw, 3.75rem)` | 1.0 | -2.4px | 500 |
| H4 | `clamp(1.875rem, 1.643rem + 0.952vw, 2.5rem)` | 1.0 | -1.6px | 500 |
| H5 | `clamp(1.5rem, 1.407rem + 0.381vw, 1.75rem)` | 1.0 | -0.8px | 500 |
| Large text | `1.125rem` | 1.1 | 0 | 400 |
| Main text | `1rem` | 1.0 to 1.2 | 0 | 400 |
| Small text | `0.875rem` | 1.2 | 0 | 400 |

At a 1920px-wide desktop viewport the rendered H1 measures 100px; at a 390px phone viewport it measures 64px with no horizontal overflow. Match those two anchor points when tuning the clamps. Headings use `text-wrap: balance` only where it does not break the deliberate line breaks in the hero; hero lines are broken by hand.

### Layout grid

A 12-column fluid grid with a site margin of `clamp(1rem, 0.428rem + 2.86vw, 3rem)`. Content containers are the viewport width minus twice the margin. Sections use generous vertical padding (main section space around 8rem on desktop, scaling down on mobile). Hairline rules (`1px`, `--border-faded`) separate list rows and section headers. Corner radius is used only on media: `0.625rem` on project video frames and `1.25rem` on hero and cursor-preview media. Buttons and cards are square-cornered.

## §2 Loader

On first load, a full-viewport loader on `--paper` shows a centred stack: a small wordmark, then a video window roughly 40vw wide (max 720px) with `1.25rem` radius playing `[VIDEO: three quick industrial transformation clips in sequence, muted]`, then a percentage or word counter in H5. The loader is a brand moment, not a progress bar: three short clips cycle while assets settle, then the whole loader slides or fades away and the hero type animates in. Total loader time must stay under about 2.5 seconds on a fast connection and it must dismiss on a timer even if a video stalls; never gate the page on video readiness. While the loader is up, scrolling is locked; on dismissal, scrolling unlocks and the hero entrance begins. With reduced motion, skip the loader entirely and show the hero in its final state. With JavaScript disabled, the loader never renders.

## §3 Navigation

A fixed top bar, transparent over the hero, with three zones. Left: a small square logo mark (an asterisk-like glyph in a box) that flips on hover (see motion table). Centre: the menu as a single comma-separated sentence in H5: "people, work, reasons, questions," followed by a lime-highlighted "tasters" item marked "(coming soon)" in small text. Right: a "contact" link and, on the home state, a "home" indicator. Each menu word is a rollover: the word sits in an overflow-hidden mask with a duplicate beneath it, and on hover the pair translates up by `calc(-100% - 0.3em)` so the duplicate rolls into place. The comma stays put. Links smooth-scroll to their sections on this page; "tasters" is inert and shows a small "coming soon" tag on hover rather than navigating.

On mobile (below 992px) the centre sentence collapses to a "menu" button. Tapping it opens a full-screen paper-coloured overlay, clipped in from the top with a `1.25rem` bottom radius, listing the same words at display size, comma-separated, plus "contact" and a "close" control. The overlay traps focus while open and closes on Escape.

## §4 Hero

The hero fills the first viewport. Background: `--paper`. Foreground, bottom-left aligned, a hand-broken display headline:

"We transform brands in the world's dullest industries."

The word "transform" is the interactive element. It carries an underline stroke (a 3px black line across its middle height, clipped) and a small "(Tap)" hint in small text beside it. Behind and around the headline sits a large muted video panel, `[VIDEO: a dull industrial object transforming into something gleaming, muted loop]`, initially scaled down to about 15% and rotated 0 degrees as a small tile near the headline. Tapping or clicking "transform" (or the tile) runs the hero transformation: the video tile scales up to fill most of the viewport, the headline words split into characters and stagger out, then a second statement staggers in: "A branding agency for the workhorses. The corporate monoliths. The big roaring machines that keep the world running." A second tap reverses or advances to a third line: "We bring consumer creativity into the deepest corners of business-to-business. Because stronger brands can charge more, grow faster, and get the best out of their people." Each state is a full sentence at display size, maximum about 17 characters per line on desktop. The interaction must also work by keyboard: the word is a real `<button>`, Enter and Space advance the state, and an `aria-live="polite"` region announces the new sentence.

On mobile the same sequence runs with the video tile above the text and three stacked mobile video tiles, `[VIDEO: spring inflating]`, `[VIDEO: concrete block]`, `[VIDEO: rock transforming]`, each full-width with `1.25rem` radius. In landscape phones below 992px wide with a coarse pointer, show a simple full-screen message, "Please turn phone around", on paper, and hide the page behind it.

## §5 Industries index

Section header, small text in parentheses: "(The industries)". Then a short lead line at H4: "We get our hands dirty in the industries fighting to be seen". Below, a numbered index of sixteen rows, each row a hairline top border, a number in parentheses such as "( 001 )", the industry name at H1-to-H2 scale, and on some rows a right-aligned reframing question in main text. The sixteen, in order: Manufacturing, Haulage, Cleaning, Logistics, Telecoms, Third-party logistics, Security, Storage, Raw materials, Construction, Utilities, Supply chain, Accounting, Insurance, Fulfilment, Infrastructure. Example reframings to write in the same voice: haulage becomes "Importing and exporting? Or stress-free border navigation?", cleaning becomes "Industrial waste management? Or Earth's caretakers?", logistics becomes "Warehouse logistics experts? Or efficiency engineers?", telecoms becomes "Managed service providers? Or communication guardians."

On desktop, hovering a row reveals a floating video preview, about `10vw` square with `1.25rem` radius, that follows the cursor with a slight lag and plays `[VIDEO: that industry at work, muted loop]`. The row name shifts colour or weight while hovered, and the reframing question fades in. Moving between rows swaps the preview clip without flicker; leaving the list fades the preview out over 200ms. On touch devices there is no cursor preview; instead each row shows a small static poster thumbnail at the right edge, and tapping a row does nothing beyond a brief pressed state. Rows are not links; do not invent case-study pages for them.

## §6 Manifesto with sticky video

Section label: "(Why Dullcraft)". A two-column layout. Left column: a sticky video panel, `[VIDEO: heavy machinery in slow motion, muted loop]`, that stays pinned while the right column scrolls. Right column, three statement blocks at H3 to H4, revealed line by line as they cross the viewport:

1. "To the big creative agencies, you are the dull client. To us, you are our best client."
2. "Because we see dull as a blessing. Dull is valuable. Dull is fascinating. Dull is holding our world and society together."
3. "You are bigger than snacks, and trainers, and the things you think deserve the fancy brands. Together we can show the world what you are really made of."

As the visitor scrolls through this section, the sticky video scales or its clip-path inset relaxes from a rounded inset to full-bleed within its column, scrubbed to scroll position. A horizontal rule above each statement draws itself from left to right, scrubbed between the rule entering the viewport bottom and reaching 70% of viewport height. The section ends with a text link with rollover treatment: "Meet our dull people".

## §7 Services accordion

Section label: "(What we do)". Five accordion rows, each with a hairline top border, a title at H2 scale, a number "(01)" to "(05)" at the right, and a plus icon whose vertical bar rotates 90 degrees when open so the plus becomes a minus. Only one row is open at a time; opening a row animates its panel height and fades its copy in, and closes the previous row. The five services and their one-sentence descriptions:

1. **Transformation** — "Reorient your business toward an exciting new market opportunity that you have the edge on."
2. **Repositioning** — "Create a defensible position in the market so your customers can easily see the thing you do best."
3. **Brand strategy** — "Establish a brand framework that aligns your internal culture and behaviour with your external actions and communications."
4. **Visual and verbal identity** — "Create unique, modern, and memorable assets that bring your positioning and strategy to life."
5. **Brand rollout** — "Apply your identity across every touchpoint so everyone connects with it within seconds of seeing it."

Below the accordion, a large rollover link: "See our work". Accordion headers are real buttons with `aria-expanded`; panels are regions. With JavaScript disabled all five panels are expanded.

## §8 Reasons teaser and footer

A short teaser section labelled "(Reasons to rebrand)" with one display-size line in the studio voice, for example: "When you have a heavyweight business, do not give it a lightweight brand." A "See more" rollover link follows; it may scroll to the footer rather than opening a new page.

The footer is black (`--ink`) with white text. Top: the line "We could talk dull for hours. Call us, email us, we would love to hear more about all the incredible things you do that no one really knows about." Then "Let's get to work." at display size, then the email address `hello@dullcraft.example` at H2 scale as a mailto link with a "copied" confirmation state when clicked (clicking copies the address and briefly swaps the label to "copied"). Below, the comma menu repeated at H5 (people, work, reasons, questions, tasters with "(coming soon)"), and a bottom row with a copyright line using the current year and the fictional studio name. As the footer enters, its blocks rise in a staggered sequence; the email line is the last and largest thing on the page.

## §8A Motion Table

Evidence tiers: **CDP** means the animation was recorded starting in a real browser session via the DevTools Animation domain; **CSS** means the value is measured from the served stylesheet; **JS** means the value is a literal in the served JavaScript. Where tiers disagree, CDP wins. The reference build drives most large motion from JavaScript (GSAP with ScrollTrigger, Observer, and a smooth-scroll library), so several rows are JS-tier by nature; CSS transitions cover the hover micro-interactions. Implement with GSAP plus ScrollTrigger, or with the free alternative named in each row (the Web Animations API plus IntersectionObserver covers every row if you prefer zero dependencies).

| # | Element / trigger | From → to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced-motion fallback | Tier |
|---|---|---|---|---|---|---|---|---|
| 1 | Logo mark, hover | rotateY 0deg → 180deg | 600ms, no delay | ease | None | CSS transition; no library needed | No flip; instant state | CDP |
| 2 | Nav word rollover, hover (desktop ≥992px) | translateY 0 → calc(-100% - 0.3em) on the duplicated word | 400ms | cubic-bezier(0.25, 1, 0.5, 1) | None | CSS transition | Instant swap, no roll | CSS |
| 3 | Cursor video preview, enter/leave list | opacity 0 → 1, and 1 → 0 | 200ms | ease (default) | Follows cursor with lag while scrolling | CSS transition + JS pointer tracking; WAAPI alternative | Preview hidden; static thumbnails shown | CSS |
| 4 | Primary and play buttons, hover | border-color, color, background-color swap | 200ms each property | ease (default) | None | CSS transition | Instant swap | CSS |
| 5 | Accordion plus icon, open/close | vertical bar rotate 0deg → 90deg | 300ms | ease | None | CSS transition | Instant rotate | CSS |
| 6 | Work-item caption, slide becomes active | opacity 0 → 1 | 300ms | ease | Triggered by horizontal scroll / swipe state | CSS transition | Opacity 1 always | CSS |
| 7 | Split menu panels, hover one side | width 50% → 70% hovered, 50% → 30% sibling | 500ms | ease | None | CSS transition on width | Instant width change | CSS |
| 8 | Split menu reveal content, panel active | opacity 0 → 1, pointer-events off → on | 400ms | ease | None | CSS transition | Content always visible | CSS |
| 9 | Loader dismissal and hero entrance | loader opacity 1 → 0; hero characters y offset and opacity 0 → final | 1000ms to 1200ms, stagger 100ms between lines | power3.inOut | Scroll locked until complete | GSAP timeline; WAAPI with staggered delays as free alternative | Skip loader, hero static | JS |
| 10 | Hero tap transformation, click "transform" | video tile scale 0.15 → 1; headline characters stagger out, next sentence staggers in | tile 1000ms; characters 300ms each, stagger 50ms | power3.inOut for tile; linear for character stagger | None; state machine, not scroll | GSAP; WAAPI alternative | Crossfade sentences in 150ms, video poster static | JS |
| 11 | Character scramble / split-text reveals on headings | characters resolve from scrambled glyphs, opacity 0 → 1 | 200ms to 500ms per run, stagger 20ms to 50ms | linear | Fires once when heading enters viewport | GSAP plus split-text helper; hand-rolled splitter as free alternative | Plain text, no scramble | JS |
| 12 | Statement rules in manifesto | clip-path / scaleX 0 → 1 left to right | scrubbed, no fixed duration | linear (scrub) | ScrollTrigger start "top bottom", end "top 70%", scrub true | GSAP ScrollTrigger; scroll listener plus rAF as free alternative | Rules fully drawn | JS |
| 13 | Sticky manifesto video | clip-path inset rounded → 0, scale up within column | scrubbed | linear (scrub) | Trigger section, start "top top", end "bottom bottom", scrub true | GSAP ScrollTrigger; CSS scroll-driven animations as free alternative | Static video poster, no scrub | JS |
| 14 | Growing video section | video frame width/height grows to full viewport | scrubbed | linear (scrub) | Start "top top", end "bottom top" | GSAP ScrollTrigger; scroll listener alternative | Full-size poster | JS |
| 15 | Section rise transitions | incoming section y offset → 0, overlapping previous | scrubbed | linear (scrub) | Start "80% bottom", end "bottom 60%", scrub true | GSAP ScrollTrigger | No overlap, normal flow | JS |
| 16 | Footer block entrance | blocks y offset and opacity 0 → final, staggered | 600ms, stagger up to 600ms across blocks | power2.in | Trigger footer, start "top 10%" | GSAP ScrollTrigger; IntersectionObserver plus WAAPI alternative | Blocks visible immediately | JS |
| 17 | Menu overlay open/close (mobile) | clip-path inset(0 0 100% 0 round 1.25rem) → inset(0 0 0% 0) | 600ms | power2.inOut | Scroll locked while open | GSAP; CSS transition on clip-path alternative | Instant show/hide | JS |
| 18 | Smooth scrolling, whole page | native scroll smoothed with lerp | continuous | library default | Synced to ScrollTrigger update on scroll | Lenis; free alternative is native scrolling with `scroll-behavior: smooth` for anchors only | Native scrolling, no smoothing | JS |
| 19 | Horizontal work strip, wheel/swipe | strip translates X through cards, active card caption fades in | scrubbed / observer-driven | power2.out for snap | Observer on desktop ≥992px, touch swipe below | GSAP Observer; CSS scroll-snap strip as free alternative | Vertical stack of cards | JS |
| 20 | Mobile work carousel | slide change with active-slide caption opacity | library default speed | library default | Swipe only, below 992px | Swiper; CSS scroll-snap as free alternative | Scroll-snap, no autoplay | JS |

Honest caveats on this table. The CDP session recorded the logo flip (row 1) starting twice at exactly 600ms with ease; most other motion is JavaScript-driven with requestAnimationFrame and therefore does not surface as CSS or WAAPI animation events, which is why rows 9 to 20 are JS-tier literals rather than CDP recordings. JS durations cluster at 100ms, 200ms, 300ms, 400ms, 500ms, 600ms, 1000ms, and 1200ms with staggers of 20ms, 30ms, 50ms, and 100ms and easings power1, power2, power3 (in, out, and inOut), circ.out, and linear for character work; the mapping of each literal to a specific element is reconstructed from trigger names and structure, so treat the element mapping as approximate while the values themselves are exact. The served CSS contains no `prefers-reduced-motion` block at all; every fallback in the right-hand column is an addition you must make, not a behaviour you are copying. One CSS detail to copy faithfully: the duplicated nav word that rolls in starts at translateY(calc(100% + 0.3em)) and shares the same 400ms cubic-bezier(0.25, 1, 0.5, 1) transition as the word that rolls out.

## Responsive

Breakpoints at 991px, 767px, and 479px, matching the measured media queries. Below 992px: the centre nav sentence becomes the menu button and overlay; cursor previews are replaced by static thumbnails; the manifesto stacks with the video above the statements and no longer sticky; the industries index keeps its numbers but drops the reframing questions to a second line under each name; hover-only effects (rollovers, split panels) are disabled because there is no hover. Below 768px: section padding roughly halves, the hero video tile becomes full-width, and the footer email wraps. Below 480px: display type sits at its clamp minimum, the H1 renders at about 64px on a 390px viewport, list numbers shrink to small text, and the "(Tap)" hint remains visible because the hero interaction is tap-first on phones. Landscape phones below 992px with a coarse pointer get the "Please turn phone around" screen instead of the page. No horizontal scrolling at any width; the horizontal work strip is the only element allowed to translate on X, inside an overflow-hidden wrapper.

## What does not exist

Do not build any of the following; their absence is part of the design. No pricing page or prices. No blog, news, or article templates. No contact form, newsletter signup, or chat widget; contact is the email link only. No case-study detail pages; work and industries are index rows, not links to subpages. No team member profiles, photos of people, or testimonial carousel. No search, no cart, no login, no language switcher. No cookie consent banner. No social media icon row in the footer. No back-to-top button. No light/dark mode toggle; the paper background and black footer are fixed. The "tasters" item is deliberately inert with a "(coming soon)" tag; do not invent the page behind it.

## Build

Single HTML file or a small static site; no framework required. Structure: loader, header/nav, main with hero, industries, manifesto, services, reasons teaser, footer. CSS custom properties for every token in §1, fluid clamp type, 12-column grid utilities, and component classes named by role (`.nav-word`, `.industry-row`, `.cursor-preview`, `.accordion-item`, `.footer-email`). JavaScript modules: smooth scroll initialisation synced to the scroll-trigger library, loader timeline, hero state machine, split-text helper, cursor preview tracker, accordion, menu overlay, and scroll-triggered reveals. Load GSAP, ScrollTrigger, and Observer from a CDN, or implement the free alternatives named in the motion table; either way the measured durations and easings stay identical. Videos are muted, looped, inline, `preload="metadata"` with posters, and paused when off-screen via IntersectionObserver. All interactive elements are real buttons or links with visible focus states (2px solid outline offset from the element). Keep total JavaScript modest and dependency-light; the page should be interactive within about two seconds on a mid-range phone.

## Verify

Check each item before calling the build done. One: loader dismisses under 2.5 seconds and never blocks if a video fails. Two: hero tap cycles through all three sentences by mouse, touch, and keyboard, and the live region announces each change. Three: nav rollovers run at 400ms with cubic-bezier(0.25, 1, 0.5, 1) and the logo flips at 600ms. Four: cursor preview follows smoothly across all sixteen industry rows, swaps clips without flicker, and fades out in 200ms on leave. Five: manifesto rules scrub between viewport bottom and 70% height, and the sticky video stays pinned without jitter. Six: accordion opens one panel at a time, the plus rotates 90 degrees in 300ms, and aria-expanded states are correct. Seven: footer email copies on click and shows the "copied" state. Eight: at 390px wide the H1 measures about 64px, nothing scrolls horizontally, and the landscape message appears on a rotated phone. Nine: with reduced motion enabled, there is no loader, no scramble, no scrub, and all content is simply present. Ten: with JavaScript disabled, the full copy reads top to bottom with accordion panels expanded. Eleven: search the built files for any real brand name, real person name, or non-example email address and confirm zero matches. Twelve: confirm every video is muted, labelled as a placeholder in comments, and shows no recognisable person.
