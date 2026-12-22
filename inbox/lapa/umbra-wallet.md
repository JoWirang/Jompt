---
title: Umbra Wallet
sourceUrl: https://phantom.app/
siteType: Finance
author: tole
tags: wallet, trading, fintech, dark, carousel
---

# Umbra Wallet

## Role

You are a senior front-end engineer and motion designer rebuilding a single marketing homepage for a fictional self-custodial digital wallet. Work from this specification alone. Every brand, person, product, network, statistic, and line of copy below is fictional and must stay fictional in the build. Do not substitute real companies, real networks, real payment schemes, real app-store names, or real social platforms anywhere.

## Goal

Build one long, dark, cinematic landing page that sells a wallet as a home for trading and everyday money movement. The page opens with a full-viewport hero over a looping ambient video placeholder, then moves through three large feature chapters — trading, spending/sending/saving, and security — each pairing a very large headline with a horizontally scrolling card carousel. It closes with a community statement, a download call to action, legal small print, a newsletter signup, and a dense footer. The feeling is premium consumer fintech: near-black surfaces, soft lavender light, huge rounded cards, pill buttons, generous whitespace, and quiet, springy motion rather than flashy effects.

## Rules

- Single homepage only. No additional routes, no login, no real wallet connection, no real trading, no forms that submit anywhere. The newsletter field is decorative and validates locally only.
- All media are labelled placeholder boxes: a box with a short caption such as "Placeholder: ambient hero video, muted loop" and a simple line icon or abstract gradient. Never hotlink stock, never use a real logo, never draw a real brand mark.
- No cookie or consent banner of any kind, in any language, at any point.
- No invented measurements. The motion table in §8A is the only source of timings; anything marked "not recorded" stays unanimated or uses an instant state change.
- Colours come only from the seven measured values in §1. Do not add new hex values; tints and shades are made with opacity over those colours.
- Type is described by character only. Use a clean geometric-humanist sans available on the system; do not load or name a proprietary typeface.
- Links are in-page anchors or fictional `.example` addresses only, for example `https://umbra.example/download` and `hello@umbra.example`.
- Keep every interactive element keyboard reachable with a visible focus ring in the lavender accent.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, taken from the homepage and its own linked stylesheets:

| Role | Value | Use |
| --- | --- | --- |
| Accent lavender | `#ab9ff2` | Primary buttons, highlights, focus rings, active indicators |
| Deep violet | `#3c315b` | Raised panels on dark, gradient depth, card borders at low opacity |
| Pale lilac | `#e2dffe` | Light chapter backgrounds, soft fills behind dark text |
| Warm off-white | `#fffdf8` | Light surfaces and primary text on dark |
| Near-black | `#1c1c1c` | Page background family and text on light |
| Pure white | `#ffffff` | Card faces, button text on dark fills, hairlines at low opacity |
| Mid grey | `#6e6e6e` | Secondary text, captions, footer small print |

Everything else is opacity: white hairlines at roughly 5–9% on dark, black scrims at roughly 25–40% over video placeholders, lavender glows blurred behind hero and chapter art. Two accent families appear in the measured tokens as saturated green, red, and yellow status colours; in this replica describe them in words only — a vivid green for positive movement, a hot red for negative movement, a warm yellow for warnings — and derive them from opacity mixes of the palette above rather than adding new hex values, or omit them where a status colour is not essential.

Type character: a friendly geometric-humanist sans with slightly rounded terminals, tight letter-spacing on display sizes, and tabular figures for prices and percentages. Display headlines are very large and tightly leaded, roughly 64px and up on desktop, stepping through about 48px, 36px, and 28px for chapter and card headings. Body copy sits around 16–20px, card body around 15–18px, captions and legal text around 12–14px. Weights run regular, medium, and semibold; headlines use medium rather than bold, which keeps the page calm. Corner radii measured across the page cluster at 16px, 24px, and 32px for cards, 8–12px for small controls, and fully pill-shaped (9999px) for buttons and chips.

## §2 Header and navigation

A slim fixed header, transparent over the hero and gaining a near-black translucent backdrop with blur once the page scrolls. Left: a fictional wordmark "Umbra" beside a simple crescent-and-dot glyph drawn as inline SVG. Centre or right, five text links: Features, Learn, Explore, Company, Developers, and Support — six short labels, 15–16px, warm off-white at reduced opacity, brightening on hover. Far right: a pill "Download" button in accent lavender with near-black text. On narrow screens the links collapse behind a menu button; the opened menu is a full-width dark panel with large stacked links and the same Download pill at the bottom. A thin active indicator — a short lavender underline or dot — sits under the current section label; its slide timing is not recorded, so move it instantly or with the standard 400ms transition from §8A.

## §3 Hero

Full viewport height, near-black. Behind everything, a muted looping ambient video placeholder: a dark gradient field with a slow lavender aurora, labelled "Placeholder: ambient hero video, muted loop". A black scrim keeps text legible. Content is left-aligned in a wide container, vertically centred in the lower two-thirds:

- Eyebrow, small and letterspaced, pale lilac: "Where the curious trade".
- Headline, display size, three lines: "Your home for trading / tokens, predictions, / and everyday money". The middle line may carry the lavender accent on one word.
- One supporting sentence, 18–20px, grey-white: "A self-custodial wallet for swapping, forecasting, and spending across the Auriga, Borealis, and Cinder networks — and more."
- Primary pill button, lavender, large: "Download Umbra". Beside or below it, a quieter secondary link: "See how it works".
- A row of small fictional network chips (Auriga, Borealis, Cinder, Drift, Ember) as outlined pills with dot glyphs.

No statistics strip, no logos row, no scroll arrow is specified; if a scroll cue is added it must be static, because its motion is not recorded.

## §4 Chapter one — Trading tools

A chapter header block: eyebrow "Trading", headline "Trading tools / for everyone" at chapter size, and a right-aligned "See more" text link with a small arrow. Below, a horizontally scrolling carousel of five tall rounded cards (24–32px radius), each with a media placeholder occupying the top half, a card title, and one sentence:

1. "Swap in an instant" — "Buy and sell all kinds of tokens in seconds, with the route chosen for you."
2. "Find what is moving" — "Trending tokens, top traders, and new apps, gathered in one feed."
3. "Trade the moment" — "Forecast markets on culture, sport, and the week ahead."
4. "Long, short, anywhere" — "Perpetuals with clear risk controls and one-tap exits."
5. "A terminal for desktop" — "Charts, depth, and hotkeys when you want the full desk."

Cards peek at the right edge to invite scrolling; the carousel scrolls natively with snap points, and arrow buttons appear on hover-capable devices. Card media placeholders are labelled, for example "Placeholder: phone showing a swap confirmation". A spring with stiffness 150 was measured in the carousel code; use it for card settle if a spring library is present, otherwise native scroll only — do not invent a duration for it.

## §5 Chapter two — Spend, send, and save

Same chapter rhythm, eyebrow "Move money", headline "Spend, send, / and save", "See more" link. Three to four larger cards, this chapter may invert to the pale lilac background with near-black text for contrast against its neighbours:

1. "One home for your money" — "Balances, cards, and savings side by side, always in your control."
2. "Send in seconds" — "Pay a friend by name; no long addresses, no waiting rooms."
3. "Spend anywhere" — "A fictional Umbra Card accepted wherever the Meridian Pay mark is shown."
4. "Save without thinking" — "Round-ups and quiet yield on idle balances, explained in plain words."

Payment acceptance is described with the fictional Meridian Pay mark only. No real payment network, wallet, or bank name appears anywhere in this chapter or elsewhere.

## §6 Chapter three — Security

Eyebrow "Your security", headline "Controlled by you, / secured by us", "See more" link. Dark chapter again, four cards:

1. "You hold the keys" — "Self-custodial means only you can move your funds. We never have access."
2. "Humans, around the clock" — "A global support team, awake in every timezone, every day."
3. "Scams flagged instantly" — "Suspicious transactions are stopped and explained before you sign."
4. "Hardware friendly" — "Pair a fictional Keystone Pebble device to keep larger balances offline."

A wide reassurance band under the cards may carry three short statements with line icons: "Audited regularly", "Open-source core", "No custody, ever". These are fictional claims for layout purposes and must not be presented as verified facts about any real product.

## §7 Community, download, and footer

Community statement, centred, display size, two lines: "Trusted by a community of 14 million curious people. / It is more than a wallet." The figure is fictional. Behind it, a soft lavender radial glow and a slow drifting arrangement of abstract rounded shapes — the drift uses the measured floating keyframes in §8A.

Download block: headline "Get started. / Download Umbra." with the lavender pill button again and a labelled placeholder box for a QR-style code, captioned "Placeholder: download code". Two quiet text links, "iOS" and "Android", point to `https://umbra.example/download`. Do not draw real store badges.

Legal small print, 12–13px grey, two short fictional paragraphs explaining that the Umbra Card is issued by the fictional Harborline Bank under licence from Meridian Pay, that Umbra is a technology company and not a bank, and that fees may apply. Invent no real institution names.

Newsletter row: "Sign up for the Umbra letter and join the growing community." with an email field (placeholder `you@umbra.example`) and a pill "Sign up" button. Submitting shows an inline fictional confirmation only; nothing is sent.

Footer: four link columns — Product (Download, Security, Support), Resources (Explore, Learn, Blog, Docs, Taxes), Company (About, Careers, Press Kit, Merch Store), Socials (five fictional labels such as "Umbra on Loop", "Umbra on Frame", "Umbra on Reel", linking to `.example` addresses). Bottom row: "© Umbra 2026", Terms, Privacy, and a "Cookie Preferences" text link that opens nothing in this replica — it must not summon a consent banner.

## §8A Motion Table

Evidence note, stated honestly: rendered capture completed on 22 Dec 2026 at desktop 1440x900 and mobile 390x844 (scroll + allowlist-only hover/menu interaction; no cookie or consent control was clicked). Genuine CDP `animationStarted` counts, after excluding consent/loader/preloader/spinner/skeleton/progress artifacts (none found) and one 0ms no-op per viewport, were desktop 800 (raw events 1466, started 801) and mobile 35 (raw events 43, started 36). The desktop navigation reported a load timeout, yet the page rendered and the full desktop recording completed, so the timings below marked "Rendered capture" come from that recording; rows marked "Measured CSS" or "Measured script literal" are measured-CSS/script fallback only and were not individually confirmed in the rendered capture. Consent, spinner, preloader, and skeleton-loading artifacts are excluded from the genuine counts; the one measured loading-shimmer animation (8000ms ease-in-out, infinite) is an artifact of that kind and is not to be replicated as page motion.

| Element / trigger | Effect | Duration | Easing | Source |
| --- | --- | --- | --- | --- |
| Scroll/load reveal and spring settle (div/li/a/button) | Opacity/transform spring settle | 600ms | Spring-sampled `linear(...)` curve (slight overshoot past 1.0, settling to 1) | Rendered capture: 627 desktop, 3 mobile WebAnimations |
| Hover/focus colour and transform transitions | Background-colour, colour, and transform fades | 400ms | cubic-bezier(.22,1,.36,1) | Rendered capture: 165 desktop, 26 mobile CSS transitions (plus 2 desktop at 398.8ms) |
| Panel/element WebAnimation | Opacity/transform tween | 300ms | cubic-bezier(.25,.1,.35,1) | Rendered capture: 3 desktop, 3 mobile |
| Small state transition | Colour/opacity fade | 300ms | ease | Rendered capture: 2 desktop, 2 mobile |
| Element fade-in | Opacity/transform | 200ms | ease-out | Rendered capture: 1 desktop, 1 mobile |
| Buttons, links, chips on hover/focus | Background, border, and text colour fade | 400ms | cubic-bezier(.22,1,.36,1) | Rendered capture + measured CSS |
| Small controls, icon buttons | Colour and opacity fade | 150ms | cubic-bezier(.25,1,.5,1) | Measured CSS |
| Card hover lift | Transform translate/scale, shadow deepen | 200ms | cubic-bezier(.16,1,.3,1) | Measured CSS |
| Header backdrop on scroll | Background colour and blur fade in | 300ms | ease-out family, exact curve not recorded | Measured CSS duration; easing partly recorded |
| Chapter reveal on scroll into view | Opacity and small upward translate | 600ms rendered (800ms measured-CSS fallback, not observed firing) | Spring-sampled `linear(...)` rendered; cubic-bezier(.16,1,.3,1) measured fallback | Rendered capture preferred over measured CSS |
| Overlay / download panel open | Opacity and scale from 98% | 450ms | cubic-bezier(.22,1,.36,1) | Measured CSS |
| Nav active indicator | Slide between labels | not recorded | not recorded | Unobserved |
| Ambient gradient / aurora shift | Custom-property colour drift between violet, blue, and lilac stops | 4000ms, alternate, infinite | cubic-bezier(.76,0,.24,1) | Measured CSS keyframes |
| Floating shapes in community band | Rotate and translate drift, a few degrees and tens of pixels | 1000ms, alternate, infinite | cubic-bezier(.37,0,.63,1) | Measured CSS keyframes |
| Soft pulse (status dot) | Opacity 0.5 → 1 → 0.5 | 1000ms, infinite | ease-in-out family | Measured CSS keyframes |
| Error shake on invalid email | Horizontal translate, decaying steps | 400ms, once | cubic-bezier(.65,0,.35,1) | Measured CSS keyframes |
| Border shimmer on highlighted card | Border colour between faint white steps | 800ms, alternate, infinite | linear | Measured CSS keyframes |
| Script-driven fades and slides | Opacity/transform tweens | 150ms, 200ms, 250ms, 300ms, 500ms literals | easeOut | Measured script literals |
| Layout / panel spring | Spring settle, stiffness 300, damping 20 | not recorded (spring, no fixed duration) | spring | Measured script literal |
| Interactive element spring | Spring settle, stiffness 600, damping 75, mass 0.5 | not recorded (spring) | spring | Measured script literal |
| Carousel card settle | Spring, stiffness 150 | not recorded (spring) | spring | Measured script literal |
| Hero video loop | Ambient muted loop | not recorded | not recorded | Unobserved; placeholder only |
| Carousel auto-advance | — | not recorded | not recorded | Unobserved; do not auto-advance |
| Page-load intro sequence | — | not recorded | not recorded | Unobserved; render hero immediately |

Respect `prefers-reduced-motion`: the measured stylesheets contain reduced-motion media queries, so disable the aurora drift, floating shapes, pulse, and chapter reveals under that setting and keep only instant state changes.

## Responsive

Measured breakpoints cluster at max-width 639px, 767px, 1023px, 1279px, and 1535px, with matching min-width steps at 640px, 768px, 1024px, 1280px, and 1536px. Desktop layout is specified at 1440px wide and was captured rendered at 1440x900 on 22 Dec 2026; mobile was captured rendered at 390x844 the same day. Tablet behaviour between 768px and 1023px remains breakpoint-inferred only — that limit is stated plainly rather than presented as observed.

- Below 1280px: chapter headlines step down one size; carousel cards narrow but still peek.
- Below 1024px (tablet, inferred): header links remain if they fit, otherwise collapse; chapter header and "See more" stack; cards show roughly two at a time.
- Below 768px: header collapses to wordmark, Download pill, and menu button. Hero headline drops to roughly 40–48px across three or four lines. Carousel cards take about 82% of viewport width with the next card peeking. Footer columns become two, then one.
- Below 640px: legal text and newsletter stack full width; the download block centres; tap targets stay at least 44px.

## What does not exist

- No cookie or consent banner, and no preferences dialog behind the footer text link.
- No real wallet connection, account creation, login, or trading interface.
- No live prices, charts with real data, or network status feeds; any numbers shown are fictional and static.
- No real app-store badges, real QR code, or real download.
- No chat widget, support bubble, or notification prompt.
- No blog, docs, or secondary pages; footer links are inert anchors or `.example` addresses.
- No auto-advancing carousel, no scroll-jacking, no pinned scroll sequences — none were recorded.
- No light/dark theme toggle; the page is dark with one pale chapter by design.

## Build

Build a single static page with semantic landmarks: header, main with one section per chapter, footer. Use CSS custom properties for the seven palette values and the measured radii (16px, 24px, 32px, pill). Carousels are native horizontal scroll containers with scroll-snap and hidden scrollbars, plus optional arrow buttons that scroll by one card. Media placeholders are `div` elements with a dashed hairline border, a soft gradient, an inline SVG line icon, and a visible caption. The hero placeholder carries the label as its accessible name. Motion is implemented only from §8A: CSS transitions for hover, focus, header, and overlay states; keyframes for aurora, float, pulse, shake, and border shimmer; springs only if a spring library is already in the stack, using the measured stiffness and damping values. Chapter reveals use an intersection observer adding a class that runs the 800ms transition once. Everything must work with JavaScript disabled except the menu, carousel arrows, and newsletter confirmation, which degrade to visible stacked content.

## Verify

- Search the finished build for real brand, network, bank, payment, and platform names: none may appear. Confirm every address uses the `.example` suffix and no other example domain appears.
- Count hex values in the stylesheet: at most the seven from §1, each matching a measured value.
- Check every duration and easing in code against §8A; anything marked "not recorded" must have no invented timing.
- Confirm no consent banner exists in the DOM at load, after scroll, or after clicking every button.
- Tab through the page: header, hero actions, each carousel, newsletter, and footer are reachable with a visible lavender focus ring.
- Resize through 1440px, 1024px, 768px, and 390px: no horizontal page scroll, cards peek without clipping text, headline never overlaps the header.
- Enable reduced motion: aurora, float, pulse, and reveals stop; content remains fully visible.
- Submit the newsletter empty and with a malformed address: the 400ms shake fires and an inline message appears; with a valid fictional address, only the inline confirmation appears and no network request is made.
