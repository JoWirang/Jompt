---
title: Wishloom Studio
sourceUrl: https://geniestudio.app/
siteType: Tech & SaaS
author: agot
tags: ai-brand-visuals, style-library, scroll-animation, marquee, saas-landing
---
# Wishloom Studio

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for Wishloom Studio, a fictional artificial-intelligence tool that learns a brand identity — its colours, tone of voice, and visual habits — and then generates on-brand visuals from short written prompts. You work with semantic HTML, modern CSS, and a small amount of JavaScript. Every visual asset is a labelled placeholder box; you never fetch, hotlink, or invent a real photograph, logo, portrait, or product screenshot. All copy, people, prices, and company names in this specification are fictional and must stay fictional in the build.

## Goal

Reproduce the feeling of a bright, playful, premium product page for a creative tool: a full-viewport hero whose headline swaps its first word on a loop, a pinned statement section where words and small animated icons assemble while scrolling, a full-bleed tilted gallery that rotates as it passes, a style-library section with a rotating dial of image cards, a four-card feature grid whose cards perform small choreographed scenes, a single pricing card with a monthly/yearly switch, two counter-scrolling testimonial marquees, an accordion of frequently asked questions, and a closing call to action above a compact footer. Motion is the product here: entrances are soft and expo-eased, scroll scenes are scrubbed, hover states are springy, and nothing moves without a stated duration, delay, and easing from the motion table in section 8A.

## Rules

- One page, no routing, no backend, no real accounts. Sign-up and log-in buttons are inert links to a placeholder anchor.
- Fictional brand only: the product is Wishloom Studio, the short name is Wishloom, and every person, quote, price, and statistic is invented for this build.
- Media is always a labelled placeholder box: a rounded rectangle with a soft gradient fill and a short centred label such as "Placeholder: style card, violet gradient". Never use a real image URL.
- Animated icons in the hero and statement sections are small canvas-style placeholder tiles with a simple drawn glyph (brush, wand, palette, flower, spark) on a pastel disc; they may bob gently but must not imitate any real logo.
- No currency symbols or currency codes anywhere. Write amounts in words, for example "nine ninety-nine per month".
- Email addresses, if shown at all, use the reserved example domain and are never the last token of a sentence.
- Respect prefers-reduced-motion: every animation in section 8A has a reduced-motion fallback that lands the element in its final state with no travel, rotation, or looping.
- Keep the page usable with JavaScript disabled: all copy visible, marquees static, accordion panels expanded or natively toggleable.
- Do not add sections, badges, logos, press strips, or social proof beyond what this specification lists.

# Replica Specification

## §1 Palette and type

The page is light and airy. The base background is white #ffffff with very pale tinted washes behind sections: lavender wash #f9f5ff, sky wash #fafdff, and neutral wash #f6f7f8. Primary ink is near-black blue #0a0d12; secondary ink is slate #535862; muted captions and hairlines use #93979f and #a4a7ae. The signature accent is a violet gradient running from #bb80ff to #8052ff at roughly 223 degrees, used on the pricing switch, primary buttons, and highlighted words. Supporting accents: deep violet #9552e0, soft violet tint #f1e6ff, sky blue #0069e0 with tints #ebf6ff, #cce7ff, and #f0f8ff, and a bright prompt-highlight blue #0099ff on #f0f8ff. Pastel discs behind the animated icons use peach #ffcfb4, sky #99cfff, mint #a8ecc7, lilac #e4ccff, and butter #fff2be. Card shadows are extremely soft, for example 0 14px 20px 4px rgba(4, 69, 144, 0.08), and hairline borders are #eef0f1 or #f4f5f6.

Typography is a geometric-humanist sans in the spirit of Aeonik or Geist, with a system sans fallback stack. The root size scales with viewport width so rem-based layout grows on wide screens, with floors so nothing becomes tiny on phones. Display sizes: hero headline up to about 148px with a 72px floor, section statements up to about 72px with a 40px floor, sub-headlines up to about 48px with a 32px floor, card titles up to about 32px with a 24px floor, and lead paragraphs up to about 24px with a 20px floor. Body copy is 16px to 18px, small labels 14px, micro-labels 12px, and the tiniest badge text 10px. Headlines are tight: line-height near 1.0 to 1.05, letter-spacing slightly negative. Buttons and nav links are 14px to 16px, medium weight. The rotating style-dial title uses per-letter spans so each letter can be positioned on an arc.

## §2 Fixed navigation

A fixed navigation bar floats 24px from the top of the viewport, full width, centred content, 16px side padding, z-index above all sections. On desktop it is a slim pill: wordmark "Wishloom" on the left, centred links "How it works" and "Pricing", and right-aligned "Log In" text link plus a filled violet "Sign up" button. Link underlines are 1px current-colour bars that scale in from the left on hover over 700ms with cubic-bezier(0.19, 1, 0.22, 1). The whole bar translates vertically over 400ms ease when it hides on scroll down and returns on scroll up. Buttons use the rolling-text treatment: the label sits in an overflow-hidden mask with a duplicate copy offset 3em below via text-shadow, and on hover the inner text translates up over 650ms with a springy linear() easing curve that overshoots to about 1.15 before settling at 1.

On narrow screens the bar becomes a white rounded card, 64px tall, 32px radius, with a soft shadow; tapping the hamburger expands its height over 300ms ease to reveal the links stacked. The hamburger has two bars, each 40 percent wide and 0.125em tall, grey #a4a7ae, 4px radius, offset above and below centre; on open they rotate into a cross over 700ms with cubic-bezier(0.5, 0.5, 0, 1).

## §3 Hero

The hero fills the viewport height with a minimum height around 84rem, generous bottom margin before the next section, and horizontal overflow clipped. Content is centred and left-aligned as a block. The headline reads across two lines: line one begins with a rotating word — "Designs", then "Designers", then "Teams" — followed by three small animated icon tiles inline with the text and the words "do not have"; line two reads "to start from scratch". The rotating word sits in a width-animated container: every cycle the outgoing word fades to opacity 0 and moves down 10px while the container width tweens to the next word's measured width, the incoming word fades in at the same moment, and the icon tiles and following words shift their left margin to compensate. Each swap takes 400ms with a custom cubic-bezier(0.31, 0.31, 0.1, 1.12) easing, the timeline repeats forever with a 2000ms pause between swaps.

Below the headline, a lead paragraph: "Get visuals true to your brand identity." Then a primary violet "Sign up" button with the rolling-text hover. Entrance choreography on load, after a 200ms delay: headline lines rise from y 32px and opacity 0 over 2000ms with an 80ms stagger between lines and expo-out easing; the description rises from y 10px over 1200ms starting at 20 percent into the headline tween; the button fades in over 1200ms with power2-out easing, also offset by 20 percent. Behind the text, a soft radial wash of lavender and sky tints; no photograph. A small scroll hint may sit at the bottom edge but must not bounce.

## §4 Statement section

A full-viewport-height pinned section. The statement is set in the 72px display size across several lines, with small pastel icon tiles interleaved between words: "Wishloom learns your [brush tile] brand, [wand tile] tone of voice, [palette tile] colours, and then creates a [flower tile] style for [spark tile] you." On desktop the section pins at the top of the viewport and a scrubbed timeline (scrub smoothing 1000ms) plays as the visitor scrolls through an extra 120 percent of viewport height: icon tiles fly in from scattered positions — first tile drops to its slot, second slides from x minus 30px, third from x minus 20px — each micro-tween 150ms linear within the scrub, words fade from dim to full ink in sequence, and the tiles settle into the text line. The effect is assembly: scattered brand ingredients clicking into a sentence. On mobile, a duplicate stacked version of the statement is shown without pinning; words and tiles simply fade up as they enter. Only one version is visible at a time, switched by breakpoint, and the hidden one is removed from the accessibility tree.

## §5 Mockup and tilted gallery

After the statement, a product mockup scene (desktop and tablet only): a large rounded placeholder panel labelled "Placeholder: app canvas with generated style board", initially scaled to 1.5 and tilted in three dimensions (rotate minus 15 degrees, rotateY 28 degrees, rotateX 45 degrees). As it scrolls from the bottom of the viewport to the centre, a scrubbed timeline brings it to scale 1 and flat rotation over the scroll distance, while sidebar rows inside the mockup slide in from x minus 20 percent with a 100ms stagger. Inside the mockup, an auto-playing loop (repeat forever, 3000ms pause) slides a strip of generated-image placeholder tiles sideways by xPercent minus 49 over 1000ms power1-out, swapping an active indicator dot scale between 24/32 and 32/24 at the same time.

Next, a full-bleed gallery band: a row of tall placeholder image cards arranged on a shallow arc, each rotated to sit tangent to an invisible circle, inside a pinned section. Scrolling rotates the whole arc from rotation minus 90 degrees toward 0 with scrub smoothing, cards fade in with per-card delays of 100ms multiples, and a caption beside the arc updates its title and description at every 15 degrees of rotation, cycling through a short list of fictional style names. On mouse move over the band, the arc tilts slightly toward the pointer with lerped rotation; on touch devices this parallax is disabled. Cards are gradient placeholder boxes with style-name labels, never real artwork.

## §6 Style library

A full-height section with large bottom margin. Heading: "Start with style. Not a blank canvas." Supporting line: "Choose from a library of styles if you do not have one." A call to action reads "Just tap, tweak, and poof, it is done." The centrepiece is a rotating dial: image placeholder cards positioned around a circle, the whole dial rotating slowly as the section scrolls through a pinned viewport, scaling from 1.3 down through the scroll on desktop (from y minus 50vh) and from 0.3 on small screens (from y minus 102vh). Above the dial, an arched title spells "Create Like Magic" in per-letter spans, letters rotating into place with the scroll. A hint line reads "Hover to reveal more information". Hovering a card lifts a details panel: opacity 0 to 1 over 600ms, and its inner lines rise with a 300ms transform transition, staggered. When scroll progress passes one half, the section gains an active state that swaps the caption text. Cards carry fictional style names such as "Paper Cut Meadow", "Chrome Picnic", and "Ink and Citrus".

## §7 Feature grid

Section heading: "There is more" and "Everything you need to bring your visuals full-circle." Below, a two-by-two grid, maximum width 954px, height about 696px on desktop, 24px gap. Hovering a row expands that row's share of the grid height over 300ms via grid-template-rows transition, and card titles cross-fade over 100ms. The four cards:

1. Collections. Title "Create collections on the fly" and "…and share with your team". A folder illustration built from layered rounded rectangles: back panel, three image placeholder cards fanning out, front panel. When the card scrolls into view, the centre card moves to its slot over 1200ms ease with a 300ms delay, the right card settles rotated 15 degrees over 1200ms ease with a 500ms delay, and the peek card springs up rotated 16 degrees over 1500ms with a springy linear() easing after a 1200ms delay. Folder front and back panels tilt over 600ms cubic-bezier(0.19, 1, 0.22, 1) with transform-origin at the bottom. After the entrance completes, hovering lifts the peek card a further 32px over 300ms ease. A caption chip reads "Website Assets — 32 images".
2. Collaboration. Title "Collaborate with team members", caption "Share feedback with members in real-time". An avatar stack with a plus badge reading "+4 Invited" and a "Share" pill. On hover or in view, the first avatar slides in from x minus 8px and opacity 0 over 300ms ease with a 25ms delay, the pill widens over 300ms ease, and three typing dots bounce in sequence: typing keyframes, 1500ms ease-out infinite, delays 0ms, 150ms, and 300ms. Names beside avatars are fictional, for example "Amara" and "You".
3. Prompt enhancement. Title "Enhance prompts for even better results", caption "Rich details for sharper, more precise prompts". A before/after text scene: a plain prompt line, an "Enhancing text" label with a spinning icon (spin keyframes, 1800ms, infinite; the rendered easing is linear), then a "Done" state where enriched words highlight in blue #0099ff on #f0f8ff, fading in over 750ms ease after a 300ms base delay, while the label fades over 400ms ease and its icon scales from 0.9 to 1 over 200ms ease. The example prompt is fictional: a coin floating around bank notes becomes a golden coin at a ninety-degree perspective around green bank notes.
4. Style awareness. A fourth card summarising brand memory: colour swatches and tone chips that pop in sequence, reusing the 300ms ease transitions above. Keep it quieter than the other three; it is the resting card of the grid.

## §8 Pricing, testimonials, questions, closing

Pricing heading: "One plan perfect for everyone". A pill switch toggles "Pay monthly" and "Pay yearly", the yearly side carrying a badge reading "save twenty-five percent". The switch background cross-fades over 300ms, its gradient layer fades in over 300ms, and the thumb slides with a soft drop shadow. One centred card: price in words, "nine ninety-nine per month per dreamer" on yearly billing and "fifteen per month per dreamer" on monthly, a "Make it Yours" button, and a checklist: "Two hundred Wishloom credits", "Style-aware prompts", "Collections you can share", "Real, friendly human support". Changing the switch swaps the price text with a short fade; no currency symbols or codes appear anywhere.

Testimonials heading: "Made for designers, loved by dreamers" and "See how others are turning imagination into reality". Two marquee rows of quote cards scroll in opposite directions, each track translating from 0 to minus 50 percent over 50000ms linear infinite, pausing on hover. Cards repeat once so the loop is seamless. Eight fictional quotes with invented names and roles, for example a founder praising fast brand prototyping and a product designer praising the concept. Quote text is short, two lines maximum, on white cards with hairline borders over the lavender wash.

Questions heading: "FAQs". Four accordion rows with fictional answers: using Wishloom with a team, export formats (PNG, JPG, and SVG), a fourteen-day free trial, and cancelling at any time with access until the period ends. Panels open by animating grid-template-rows from 0fr to 1fr over 500ms with the house easing; the plus icon rotates to a cross. Only one panel needs to be open at a time, but allowing several is acceptable.

Closing section: a large "Let us Create Magic" headline, subline "Bring the idea. We will bring the sparkles", and a primary "Sign up" button, over the violet gradient wash with the pastel icon tiles scattered at low opacity. Footer: wordmark and the line "Create like magic", then link columns — Developers (Documentation, AI Kit), Resources (Changelog, What is New, Press Kit), Company (Contact, Privacy Policy) — and a bottom row with a fictional copyright line, "Privacy", "Terms", and "Data Deletion". Footer links use the same 700ms underline sweep as the navigation.

## §8A Motion Table

| Trigger | Element / property | From → to | Duration / delay / stagger (ms) | Easing | Source |
|---|---|---|---|---|---|
| Page load | Hero headline lines, opacity and y | 0 / 32px → 1 / 0 | 2000 / 200 / 80 | expo-out | JS |
| Page load | Hero description, opacity and y | 0 / 10px → 1 / 0 | 1200 / offset 20 percent | expo-out | JS |
| Page load | Hero button, opacity | 0 → 1 | 1200 / offset 20 percent | power2-out | JS |
| Loop, 2000ms pause | Rotating headline word, opacity and y, container width | 1 / 0 → 0 / 10px, width to next word | 400 / 0 / 0 | cubic-bezier(0.31, 0.31, 0.1, 1.12) | JS |
| Scroll down / up | Fixed nav, transform | shown → translated up and back | 400 / 0 / 0 | ease | CSS |
| Hover | Nav and footer link underline, scaleX | 0 → 1 | 700 / 0 / 0 | cubic-bezier(0.19, 1, 0.22, 1) | CSS |
| Hover | Button label roll, translateY | 0 → minus 1em (duplicate copy) | 650 / 0 / 0 | linear() spring overshoot to 1.15 | CSS |
| Tap | Mobile nav card, height | 64px → expanded | 300 / 0 / 0 | ease | CSS |
| Tap | Hamburger bars, rotate | parallel → cross | 700 / 0 / 0 | cubic-bezier(0.5, 0.5, 0, 1) | CSS |
| Scroll, pinned, scrub 1000 | Statement icon tiles and words, x / y / opacity | scattered → inline in sentence | scrubbed; micro-tweens 150 | linear within scrub | JS |
| Scroll, scrub 1000 | Mockup panel, scale and 3D rotation | 1.5 / tilt → 1 / flat | scrubbed over viewport travel | none (scrub) | JS |
| Loop, 3000ms pause | Mockup image strip, xPercent; indicator scale | 0 → minus 49; dot scales swap | 1000 / 0 / 0 | power1-out | JS |
| Scroll, pinned, scrub 1000 | Gallery arc, rotation; card opacity | minus 90deg → 0; 0 → 1 | scrubbed; card delay 100 multiples | none (scrub) | JS |
| Scroll, pinned, scrub 1000 | Style dial, y and scale | minus 50vh / 1.3 → 0 / 2 desktop | scrubbed | none (scrub) | JS |
| Hover | Style card details, opacity; inner lines, translateY | 0 → 1; offset → 0 | 600 / 0 / 0; 300 | ease (default) | CSS |
| Hover row | Feature grid rows, grid-template-rows | equal → hovered row larger | 300 / 0 / 0 | ease (default) | CSS |
| In view | Collection centre card, top / right / transform | stacked → slot, rotate 5deg | 1200 / 300 / 0 | ease | CDP |
| In view | Collection right card, top / right / transform | stacked → offset, rotate 15deg | 1200 / 500 / 0 | ease | CDP |
| In view | Collection peek card, top / right / transform | stacked → raised, rotate 16deg | 1500 / 1200 / 0 | linear() spring overshoot to 1.045 | CDP |
| In view | Collection left card, top / left / transform | stacked → slot | 1200 / 0 / 0 | ease | CDP |
| Hover after entrance | Peek card, translateY | minus 28px → minus 60px | 300 / 0 / 0 | ease | CSS |
| Hover / in view | Folder panels, transform | flat → tilted, origin bottom | 600 / 0 / 0 | cubic-bezier(0.19, 1, 0.22, 1) | CSS |
| Hover / in view | First avatar, transform and opacity; share pill width | minus 8px / 0 → 0 / 1 | 300 / 25 / 0 | ease | CSS |
| Hover / in view | Typing dots, transform (typing keyframes) | rest → bounce, infinite | 1500 / 0, 150, 300 | ease-out | CSS |
| In view | Enhancing icon, rotate (spin keyframes) | 0 → 360deg, infinite | 1800 / 0 / 0 | linear as rendered | CDP |
| In view | Enhanced prompt words, opacity | 0 → 1 | 750 / 300 / 0 | ease | CSS |
| Toggle | Pricing switch background and gradient, opacity | neutral → violet gradient | 300 / 0 / 0 | ease (default) | CSS |
| Always, pause on hover | Testimonial marquee tracks, translateX | 0 → minus 50 percent, infinite | 50000 / 0 / 0 | linear | CDP |
| Click | FAQ panel, grid-template-rows | 0fr → 1fr | 500 / 0 / 0 | house easing variable | CSS |

Source labels: CDP means the animation was recorded running in a real browser engine during capture; CSS means measured from the stylesheet; JS means read from script literals. Rows without a CDP label were not triggered during capture and are specified from measured code values, not from live observation. The smooth-scroll layer uses a lerp factor of 0.1 with touch multiplier 2; replicate with a smooth-scroll library or omit it — native scroll with the same scrubbed timelines is acceptable.

Library guidance: build the scroll scenes with GSAP plus ScrollTrigger (free) and smooth scrolling with Lenis (free); the free alternative for both is hand-rolled IntersectionObserver reveals plus CSS scroll-driven animations, accepting less precise scrubbing. Animated icon tiles can be drawn with inline SVG and CSS transforms; no canvas runtime is required.

Reduced-motion fallback: with prefers-reduced-motion, disable smooth scrolling, pinning, scrubbing, marquees, the rotating word (show "Designs" statically), typing dots, and the spin icon; set every element to its final opacity and position; keep the accordion and pricing switch functional with instant state changes.

## Responsive

Breakpoints at 1441px, 919px, 768px, 767px, 500px, 425px, and 424px. Above 1441px the root scale keeps growing so the layout breathes. At 919px and below, the mockup scene is hidden, the statement switches to its stacked mobile version, and the feature grid becomes one column with auto height. At 768px and below, navigation becomes the expandable white card, hero headline floors at 72px on desktop scaling down to about 32px on a 390px phone with no horizontal overflow, icon tiles shrink inline, and the style dial uses the small-screen scale path. At 500px and below, pricing card padding tightens, testimonial cards narrow to about 80 percent of viewport width, and footer columns stack two by two, then one by one at 424px. Touch targets stay at least 44px. The gallery arc keeps its rotation but with smaller cards; pointer parallax is off on touch.

## What does not exist

No real product screenshots, photographs, portraits, or logos. No press strip, investor logos, or app-store badges. No blog, changelog page, documentation page, or any second route — footer links are inert. No working sign-up, log-in, checkout, or credit balance. No chat widget, cookie banner, newsletter form, or social icons. No dark mode. No video element anywhere on the page. No prices with currency symbols, no ratings, no user counts, and no claims beyond the fictional copy specified here.

## Build

Build one self-contained page: semantic header, main with one section per numbered part above, and footer. Use CSS custom properties for the palette and easings. Placeholder media are divs with gradient fills, 16px to 32px radii, and visible text labels. Implement the rotating word, pinned statement, mockup, gallery arc, and style dial as scroll-driven scenes with the timings in section 8A; implement marquees, typing dots, and spin as CSS keyframes; implement accordion and pricing switch with small vanilla scripts and ARIA states. Keep total JavaScript modest and dependency-light: GSAP and ScrollTrigger from a CDN, or the free hand-rolled alternative. Fonts: a geometric sans from a public font CDN with system fallback; never embed a commercial font file.

## Verify

Check at 1920 by 1000 and 390 by 844: no horizontal overflow at either size; hero headline near 148px desktop and near 32px on the phone; rotating word swaps every cycle with the container width animating; statement pins and assembles on desktop and stacks on mobile; feature cards perform their entrances once when scrolled into view with the delays in section 8A; marquees run in opposite directions and pause on hover; pricing switch swaps the price written in words; accordion opens smoothly; every placeholder box is labelled; no currency symbol, real brand name, real person, or external image appears anywhere; with reduced motion emulated, all content is visible in final positions and nothing loops.
