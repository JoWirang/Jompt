---
title: Nocturne Tab — The Living Sky on Every New Tab
sourceUrl: https://spatium.earth/
siteType: Landing Page
author: tole
tags: browser-extension, dark, astronomy, widgets, landing
---

# Nocturne Tab — The Living Sky on Every New Tab

## Role

You are a front-end developer building a single-page marketing site for a fictional browser extension that replaces the blank new-tab page with a living view of the sky: a fresh astronomy photograph each morning, sunrise and sunset times, tonight's moon phase, the turning season, and a short daily quote. Build it as one self-contained page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for the header behaviour, the mobile menu, scroll reveals, the hero image crossfade, and lazy-playing widget demo clips. No framework, no build step, no external assets beyond a rounded geometric sans-serif webfont in weights 300 to 700.

## Goal

The page must feel like opening a window at night: a deep violet-black sky, a fine field of tiny stars, soft plum and indigo glows drifting in from the corners, and pale lavender text floating on top. A visitor should understand the offer within the first screen — every new tab becomes a look at the real sky — then scroll through a feature bento grid, six premium widget cards, a wall of reviews, a two-tier pricing comparison, and a final call to action. Every call to action is the same pill-shaped install button. The mood is calm, nocturnal, and quietly wonder-struck; nothing shouts, nothing is angular, and every surface is rounded, translucent, and softly lit from above.

## Rules

- Fictional brand, fictional people, fictional prices, fictional copy throughout. The product is called Nocturne Tab. Reviewers, ratings, and user counts are invented placeholders.
- All imagery and video are labelled placeholder boxes: a framed box with a short caption such as "Placeholder: nebula photograph" or "Placeholder: moon widget demo clip". Never hotlink real photography, never use a real logo, and never draw a real browser brand mark; the install button carries a simple generic puzzle-piece or star glyph.
- Links point to in-page anchors or to a fictional address such as https://nocturne.example/install and hello@nocturne.example. No real store links.
- No cookie banner, no consent dialog, no newsletter modal, no chat widget, no exit-intent anything.
- Motion is gentle and measured: use only the durations and easings listed in the motion table. Respect prefers-reduced-motion by disabling the marquee, the hero crossfade, and the scroll reveals.
- Text stays pale lavender on near-black violet at all times. There is no light mode and no theme toggle.
- Keep the layout centred in a single column measure with generous vertical rhythm; sections are separated by space and hairlines, never by hard colour bands.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as written:

- Deep space ink `#0c0819` — page background, the bottom of every gradient, text on light buttons is a darker violet drawn from the same family described in words.
- Pale moonlight `#f3eefa` — primary headings and body text.
- Soft lavender `#d8bfe3` — eyebrows, borders at low opacity, gradient mid-tones, secondary accents.
- Orchid `#b384c9` — gradient ends, dots in the marquee, hover glows, dotted underlines.
- Ice blue `#7dd3fc` — the premium tier accent only: its eyebrow, its glow, its badge wash.
- Raised violet `#241945` — card surfaces, always as a translucent vertical gradient fading toward the ink.
- Star gold `#f6cf6a` — review stars and nothing else.

Surfaces are never flat: cards use a vertical gradient from translucent raised violet at the top to near-ink at the bottom, a one-pixel lavender hairline border at roughly ten percent opacity, and an inset top highlight. The fixed background layers three radial glows — plum at the upper left, indigo at the upper right, faint lavender rising from the bottom centre — over a vertical ink gradient, plus a tiled star field of tiny white dots at about half opacity. Buttons are fully pill-shaped; the primary button is a pale lavender-to-white vertical gradient with dark violet text and a soft orchid drop shadow, lifting two pixels on hover.

Typography is one rounded geometric sans-serif throughout, weights 300–700, antialiased, line-height 1.5 for body copy. The hero headline is clamp(40px, 7vw, 76px), line-height 1.04, letter-spacing −0.03em, filled with a vertical gradient from white through lavender to orchid. Section headings are clamp(30px, 5vw, 52px) at line-height 1.05, centred, balanced wrapping. Eyebrows are 12.5px, weight 700, uppercase, letter-spacing 0.16em, inside a translucent pill with a hairline border. Lead paragraphs are clamp(16px, 2.2vw, 19px), muted lavender at about eighty percent opacity, line-height 1.6. Card titles sit around 18–21px; card body copy is 14.5–15px; small meta text is 12–13px. The content column is at most 1180px wide with 24px side padding, 18px on small screens. Sections pad clamp(52px, 7vw, 96px) vertically. Corner radii: pills fully round, large cards 26px, review cards 20px, the final call-to-action card 32px, the browser frame 21px, inner media 15px.

## §2 Fixed starfield background

A fixed, full-viewport layer behind everything, pointer-events off. It paints the ink gradient and the three radial glows described above, then a repeating star tile roughly 320px square containing about a dozen pinprick dots of varying size and opacity. It never scrolls, never animates, and sits behind a translucent darkening so text contrast stays comfortable. A thin custom scrollbar in muted violet may be styled to match.

## §3 Floating pill navigation

A fixed header, 14px from the top, centred, containing one pill: translucent near-black violet at about fifty-five percent opacity, 16px backdrop blur, a 3px hairline lavender border, fully rounded, padding 10px 12px 10px 18px, with a wide 64px gap between groups. Left: a small star-and-orbit logo placeholder beside the wordmark "Nocturne Tab". Centre-left: four text links — Features, Premium widgets, Reviews, Pricing — 15px, weight 600, muted lavender brightening to moonlight on hover. Right: the primary install pill with a small generic glyph and the label "Add to browser". Once the page scrolls past a few pixels the pill deepens to about eighty-two percent opacity, gains a stronger border and a deep soft shadow. Scrolling down beyond roughly 120px slides the whole header up out of view; scrolling up brings it back. On narrow screens the pill wraps into a rounded rectangle of 22px radius with a hamburger toggle of two bars; opening it expands the menu vertically inside the pill, the bars cross into an X, links stack full-width, and choosing a link or pressing Escape closes it.

## §4 Hero

Centred, top-padded to clear the floating nav. First a small eyebrow pill or a row of trust badges, then the gradient headline across two lines: "Every new tab, a look at the living sky." Below it a centred subtitle, maximum 680px, clamp(17px, 2.4vw, 21px): a sentence promising sunrise and sunset, tonight's moon, the turning season, and a new photograph of the universe each morning, with one key phrase underlined by a two-pixel dotted orchid rule. Then the large primary install button, 18px text, padding 18px 34px, and beneath it a quiet trust line: "Free forever · No account, no sign-up". A row of three small badge placeholders follows — "Placeholder: since 2021 badge", "Placeholder: 48,000 users badge", "Placeholder: 4.8 star rating badge" — each gently scaling on hover.

The hero's centrepiece is a browser-window mockup: a 21px-radius frame with a hairline lavender border and a huge soft shadow, a slim browser frame bar across the top drawn as a placeholder strip with three dots and an address pill, and inside it a 16/10 stage where astronomy photograph placeholders crossfade. Seven labelled placeholder frames stack absolutely; once loaded, the top frame fades out over one second after a four-second hold, revealing the next, and the faded frame moves to the back of the stack so the cycle continues indefinitely. A tiny photo credit, 9px, sits at the lower right of the stage, fading in once the first image is ready and underlining on hover; it reads as a fictional credit such as "Photo: A. Meridian / Observatory Archive". A soft orchid glow blooms behind the frame. Everything in the hero reveals on scroll into view with the standard reveal described in the motion table.

## §5 Marquee strip

Directly under the hero, a full-width strip with hairline top and bottom borders, translucent dark background, 22px vertical padding, and edges masked to transparent over the outer eight percent on each side. Inside, a single non-wrapping track of feature phrases at 17px, weight 600, separated by small orchid four-point stars: "Daily space imagery", "Sun and golden hour", "Moon phases", "Seasons and daylight", "Focus timer", "Custom quotes", "Greeting and mantra", "Fresh backgrounds", "Web search", "Most-visited sites". The list is duplicated once so the track can loop seamlessly, translating from 0 to −50 percent over thirty-eight seconds, linear, infinite. Hovering pauses it. Reduced-motion visitors see it still.

## §6 Free features bento grid

Section head: eyebrow "Free, forever", heading "A tab that keeps time with the world", and a lead paragraph explaining that every new tab quietly tracks what is happening overhead. Below, a bento grid of five cards with named areas: a wide space-imagery card, a quote card, a customise card, and two tall portrait cards for sun and moon. Each card has 14px padding, 26px radius, the standard translucent gradient and hairline border, an accent glow that fades in from the top edge on hover, and a lift of four pixels with a deepening shadow. Media fills most of each card with an overlay at the bottom: an 18–21px title and a short muted description over a darkening gradient.

The five cards, in reading order: "Daily space images" — a new photograph of the universe each morning, galaxies, nebulae, the planets next door — with a slideshow of placeholder frames crossfading like the hero. "Daily quotes" — one line worth carrying on every tab — showing a placeholder quote widget. "Yours to arrange" — show the widgets you want, hide the rest — showing a placeholder layout panel. "Sun" — your sunrise and sunset with a live countdown to the golden light — a tall 10/16 placeholder demo clip. "Moon" — tonight's phase, how lit it is, and the days until the next full and new moon — a tall placeholder demo clip. Demo clips are muted, looping, inline placeholder boxes that fade in when ready and only play while on screen.

## §7 Premium widgets

Section head with the ice-blue eyebrow "Nocturne Premium", heading "Catch the light, keep the focus, track the year", and a lead explaining that Premium adds six widgets for people who want the whole shape of a day. A soft ice-blue and orchid glow sits behind the section. Six cards in a grid, three across on desktop, each with 14px padding, 26px radius, the standard surface, a hover lift of six pixels, and a top accent glow. Every card holds a portrait 9/16 screen placeholder with 15px radius and a faint top sheen, then a left-aligned body: title, one-sentence description, and a checklist of three short benefits, each preceded by a small accent check glyph.

The six fictional widgets: "Focus timer" — work in honest intervals and actually rest in the breaks — benefits: deep focus, set your own pace, track your day. "Seasons" — see exactly where the year stands and which way it is turning — know where the year stands, the year in daylight, tuned to your hemisphere. "Golden hour" — know when the best light arrives, in time to step into it — never miss the magic light, your whole day of light, tuned to your location. "More daily images" — not today's image? Pull another from the universe, anytime — update your background, love it or skip it, top quality. "Custom quotes" — bring your own words and keep the ones that stay with you — skip and change quotes, favourite the ones you love, daily inspiration. "Greeting and mantra" — your own name, or a line to live by, waiting on every tab — switch to a daily mantra, skip to a new mantra, make it yours. Each screen is a labelled placeholder demo clip that fades in over 600ms when it starts playing in view and pauses off screen.

## §8 Reviews wall

Section head: eyebrow "Loved by stargazers", heading "48,000 people open Nocturne Tab every single day", lead inviting the reader to meet people who swapped the blank tab for a daily look at the sky. A rating summary sits above the wall: a large "4.8", five star-gold stars, and a label such as "Average across 900+ store ratings". The reviews flow in a masonry column layout, cards avoiding breaks, 20px gaps. Each card: 22px padding, 20px radius, standard surface, five gold stars at 15px with 2px letter-spacing, a 15px quote at line-height 1.6, then an author row — a circular initial avatar in one of six muted violet, plum, or blue washes, a 14px bold fictional name, and a 12px muted source line such as "Extension store review". One featured card is larger, 16px semibold quote, orchid-tinted border and glow. Twelve fictional reviews, warm and specific: grounding morning images, sun and moon times that match the real sky, a favourite quote each day, a requested favourites menu that shipped, the best-looking new tab the reviewer has used. Hover lifts a card three pixels. Names are invented, for example Mara Ellison, Tomas Reyes, Priya Nair, Jonas Feld, Lucia Moretti, and seven more in the same spirit.

## §9 Pricing

Section head: eyebrow "Pricing", heading "Free stays free. Premium when you want more", lead explaining the full sky is free forever and Premium unlocks from inside the new tab. Two cards side by side, each clamp(28px, 4vw, 42px) padding, 26px radius, standard surface; the Premium card carries an orchid border, a richer plum gradient, a wide soft glow, and a pill badge at its top right reading "Most loved" in dark violet on pale lavender. Free card: title "Nocturne Tab", price line with a large "0" and "forever" beside it, tagline "Everything you need to keep an eye on the sky", then a checklist separated by a hairline — daily space images, sun and moon widgets, daily quotes, web search, most-visited sites, fully customisable layout — each item 15px semibold with a small circular lavender check. A full-width ghost install button closes the card. Premium card: title "Nocturne Premium", price line "Everything in Free, plus" with a fictional price such as 3.50 a month, tagline "The widgets for people who want the whole day, end to end", checklist: focus timer, seasons and daylight, golden hour, more daily images, custom quotes, greeting and mantra, every new feature first. A full-width primary install button, and under it a centred 13px note: "Upgrade to Premium anytime from your new tab."

## §10 Final call to action

A single wide card, 32px radius, hairline-strong border, layered radial glows — ice blue from the top, orchid beneath — over a deep violet gradient, with a blurred orchid glow pooled at its base. Centred content: eyebrow "One click from here", heading clamp(32px, 6vw, 60px) "Open a tab. Look up.", a paragraph at most 520px wide saying thousands of people start their day with the real sun, moon, and sky instead of a blank page, free to install and yours in one click, then the large primary install button. Generous padding, clamp(36px, 4vw, 52px) vertical.

## §11 Footer

Hairline top border, translucent ink background, top padding clamp(56px, 8vw, 88px). Left column, at most 320px: logo placeholder, then the tagline "The living sky on every new tab" with the brand name in moonlight, and a small line such as "Made of stardust, between two hemispheres". Right: three link columns with 13px uppercase lavender headings — Product (Features, Premium widgets, Pricing, Add to browser), Legal (Privacy policy), Other projects (four fictional sibling products, for example Comet Wallpaper, Tide Clock, Paper Orbit, Fern Focus). Links are 15px semibold muted lavender, brightening on hover, pointing to anchors or https://nocturne.example addresses. A bottom row separated by a hairline: left, a 13.5px line "© 2026 Nocturne Tab · A fictional studio project"; right, a row of small orchid stars with wide letter-spacing. On mobile the bottom row stacks centred.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load, continuous | Marquee track | Translates 0 to −50 percent, duplicated list, loops forever; hover pauses | 38000ms | linear |
| After images load, repeating | Hero browser stage top frame | Fades opacity 1 to 0 after a 4000ms hold, then moves to back of stack | 1000ms | linear |
| After images load, repeating | Bento space-imagery slideshow frame | Fades opacity 1 to 0 after a 4000ms hold, then moves to back of stack | 1000ms | linear |
| Scroll into view | Reveal blocks across all sections | Opacity 0 to 1, rises 26px to rest | 700ms | ease for opacity, cubic-bezier(.22,1,.36,1) for transform |
| Scroll down past threshold / scroll up | Fixed header | Slides up out of view, returns on upward scroll | 400ms | cubic-bezier(.22,1,.36,1) |
| Scroll past a few pixels | Navigation pill | Background deepens, border strengthens, shadow appears | 300ms | ease |
| Hover | Primary and ghost buttons | Lift 2px, shadow and background deepen; press returns to rest | 200ms transform, 300ms shadow and background | ease |
| Hover | Bento feature cards | Lift 4px, border brightens, top accent glow fades to 22 percent | 350ms transform and border, 450ms glow | cubic-bezier(.22,1,.36,1) transform, ease glow |
| Hover | Premium widget cards | Lift 6px, border brightens, top accent glow fades in | 400ms transform and border, 450ms glow | cubic-bezier(.22,1,.36,1) transform, ease glow |
| Hover | Review cards | Lift 3px, border and shadow deepen | 250ms transform and border, 300ms shadow | ease |
| Hover | Navigation and footer links | Colour brightens from muted lavender to moonlight | 200ms | ease |
| Scroll into view | Widget demo clips | Fade opacity 0 to 1 as playback starts; pause when off screen | 600ms | ease |
| Images ready | Hero photo credit | Fades in at the stage's lower right | 400ms | ease |
| Tap, narrow screens | Mobile menu | Menu expands inside the pill, toggle bars cross into an X | 400ms max-height, 300ms opacity, transform and margin | cubic-bezier(.22,1,.36,1) max-height, ease the rest |
| Reduced motion preference | Marquee, reveals, crossfades | Animation removed; content shown at rest | not recorded | not recorded |

## Responsive

Breakpoints measured at 900px, 760px, 720px, 700px, 600px, 560px, 500px, and 430px, with the desktop navigation applying from 761px up. At 900px and below the premium grid drops from three columns to two, then one; the bento grid reflows so the wide space card spans full width, quote and customise share a row, and the tall sun and moon cards sit side by side with capped height. At 760px and below the navigation becomes the wrapping pill with hamburger described above. At 560px and below the container padding tightens to 18px, hero badges wrap, pricing cards stack, the reviews masonry collapses to one column, and the footer columns wrap with the bottom row centred. At 430px the hero credit shrinks to 7px and headline clamps reach their floors. Tall portrait media keeps its aspect ratio and never exceeds about eighty-two percent of viewport height. Nothing scrolls horizontally at any width; the marquee is masked and clipped.

## What does not exist

No light theme or theme toggle. No account, sign-up form, or login. No cookie or consent banner. No blog, changelog, documentation, or support section. No FAQ accordion. No comparison table beyond the two pricing cards. No real photography, real logos, real store badges, or real reviewer identities — every visual is a labelled placeholder. No search field, no newsletter capture, no social feed, no video hero background, no parallax scrolling, no cursor effects, no preloader. The page is one long landing page and nothing else.

## Build

One HTML file, one stylesheet, one small script. Structure: fixed background layer, fixed header, main containing hero, marquee, features, premium, reviews, pricing, final call to action, then footer. Use CSS custom properties for the seven palette colours and the 1180px measure. JavaScript does five things only: toggles the header's scrolled and hidden states on scroll with a requestAnimationFrame throttle; toggles the mobile menu with aria-expanded and Escape to close; observes reveal blocks and adds the visible class once, at a twelve percent threshold with a slight bottom root margin; runs the hero and bento crossfade stacks by listening for animation end and rotating frames; and lazy-plays demo clips when at least thirty-five percent visible, pausing them off screen. Placeholder media are divs with dashed hairline borders, a centred caption, and the correct aspect ratios — 16/10 hero stage, 9/16 premium screens, 10/16 tall bento cards. Keep every duration and easing exactly as tabled.

## Verify

Check at 1440px and 390px widths: the pill nav floats centred and hides on downward scroll, returns on upward scroll; the mobile menu opens, closes on link tap and on Escape; the hero headline gradient is smooth and the stage crossfades after its hold with the credit visible; the marquee loops seamlessly and pauses on hover; bento and premium cards lift with their top glows; demo placeholders fade in only in view; reviews masonry has no orphaned gaps; pricing cards align and the Premium badge sits inside its card; the final call to action glows without clipping text; the footer stacks cleanly. Confirm reduced-motion disables the marquee, reveals, and crossfades, that no horizontal scrollbar appears, that every link is an anchor or a fictional .example address, and that no real brand name, photograph, or logo appears anywhere.
