---
title: Aurelia Vale Atelier — Your Gown, Sculpted for Good
sourceUrl: https://www.verostudio.com/
siteType: Fashion & Beauty
author: agot
tags: luxury atelier, wedding gown sculpture, editorial serif, beige minimal, scroll reveal
---

# Aurelia Vale Atelier — Your Gown, Sculpted for Good

## Role

You are a senior front-end engineer and motion designer building a single-page luxury atelier website. You work with semantic HTML, modern CSS custom properties, and a small amount of vanilla JavaScript, or the equivalent component structure in a framework of your choice. You care about typographic restraint, generous negative space, exact timing values, and placeholder media that never pretends to be photography of real people.

## Goal

Build a one-page marketing site for Aurelia Vale Atelier, a fictional fine-art studio that turns a client's wedding gown into a small, permanent sculpture. The page must feel like a quiet gallery: warm beige fields, a large classical serif for display lines, a neutral grotesque for body copy, oversized mixed-case headlines broken across lines, masked editorial image panels, a full-height stepped scroller, a media grid, a founder quotation, a gallery invitation, and a calm footer with an email capture field. Every image and video area is a labelled placeholder box with its intended subject written inside it. The single conversion action, repeated through the page, is starting a commission.

## Rules

- Use only the fictional brand, people, copy, and contact details given in this specification. Invent nothing that resembles a real studio, designer, photographer, or client.
- All media are labelled placeholder boxes: a flat tinted rectangle, a thin inner border, and a short caption naming the intended subject, for example "Placeholder: sculpture on a plinth, three-quarter view". Never hot-link stock photography and never draw faces.
- The contact email is hello@aureliavale.example and it must never end a sentence, so a trailing full stop can never be mistaken as part of the address. There is no telephone number anywhere on the page.
- No prices are shown. Where value must be hinted at, write amounts in words only, never with a currency symbol or a currency code.
- Motion values in section 8A are exact. Do not substitute generic fade-ins where a duration, delay, stagger, or easing curve is specified.
- Respect prefers-reduced-motion everywhere: reveals become instant or a short opacity change, the scroll cue stops, parallax is disabled, and the loader is skipped entirely.
- Keep the page usable with JavaScript disabled: all copy visible, all links reachable, placeholders still labelled.
- Do not add a cookie banner, a chat widget, a newsletter pop-up, or any consent interface. None exists in this design.

# Replica Specification

## §1 Palette and type

Colour tokens, declared once as custom properties and referenced everywhere else:

- --beige-100: #f3f0ed — primary page background, warm off-white.
- --beige-300: #e6d8cc — secondary background for alternating panels and placeholder fills.
- --grey-100: #f8f8f8 — lightest neutral, used on cards over beige.
- --grey-300: #d9d9d9 — hairlines, placeholder borders, disabled states.
- --grey-600: #979696 — muted captions, footer small print.
- --grey-900: #181615 — primary ink for headlines and body text.
- --black: #000000 — reserved for the deepest panel and video placeholder.
- --white: #ffffff — text on dark panels, button fills on hover.
- --orange: #e97e00 — a single restrained accent, used only for the scroll cue and focus rings.
- --red: #9d1414 — form error text only, never decorative.

There are no gradients in the interface chrome. Depth comes from the beige step between #f3f0ed and #e6d8cc and from one near-black section. Shadows are effectively absent; if a panel needs separation, use a 1px #d9d9d9 border.

Type system, two families only:

- Display serif: a classical high-contrast serif in the spirit of a Didone with soft brackets. Fallback stack: Georgia, "Times New Roman", Garamond, serif. Weight 400 only; the elegance comes from size and line breaks, not boldness.
- Content grotesque: a neutral humanist sans. Fallback stack: Roboto, "Helvetica Neue", Helvetica, Arial, sans-serif. Weights 400 and 500.

Type scale:

- Header display: clamp(46px, 6.5vw, 120px), line-height 1.0, serif, letter-spacing -0.01em. At the widest breakpoint the clamp ceiling stays 120px.
- Display 1: 46px on small screens rising to 120px on desktop, line-height 1.0 to 1.1, serif.
- Display 2: 35px rising to 40px, line-height 1.0, serif.
- Display 3: 25px rising to 80px, line-height 1.0 to 1.3, serif; this is the large section-statement size.
- Display 4: 20px rising to 30px, line-height 1.06 to 1.15, grotesque weight 500; used for sub-headings and card titles.
- Display 5: 18px rising to 21px, line-height 1.0 to 1.5, serif; used for lead-in lines.
- Body: 18px, line-height 1.5, grotesque.
- Button label: 15px, line-height 1.0, grotesque, often set in two stacked copies for the roll-over hover described in section 8A.
- Label 1: 16px rising to 18px, line-height 1.1, serif.
- Label 2: 15px rising to 18px, line-height 1.5, grotesque weight 500.
- Form label: 15px, line-height 1.0, grotesque.
- Tiny 1: 13px, line-height 1.6, grotesque; captions and legal lines.
- Tiny 2: 10px, line-height 1.4, grotesque; micro-labels and credits.

Mixed-case setting is a signature: within one headline, some words are lowercase serif italic-feeling roman and others are full uppercase, for example "Custom SCULPTURE of your WEDDING DRESS." Preserve that contrast in every display line; never set a whole headline in one case. Headlines break manually with line elements, one phrase per line, left-aligned, ragged right.

Layout constants: page gutter 20px on mobile, 40px from 768px, 64px from 930px. Content max width 1728px with fluid growth to 1788px. Breakpoints that matter: 375px, 480px, 768px, 930px (the main desktop switch), 1280px, 1440px, 1728px, 1788px. Corner radius is 0 everywhere except pill buttons at 999px and the email field at 999px. Buttons are outlined pills, 1px solid #181615, transparent fill, 18px vertical and 32px horizontal padding.

## §2 Loader and first paint

On first load a full-viewport loader covers the page in #f3f0ed. Two horizontal bands, top and bottom, slide apart while a central container expands from a masked slit to full height, and four short lines of serif text fade in one after another with delays of 0ms, 100ms, 200ms, 300ms, and 400ms across five elements, each fading over 1500ms. A second fade of 600ms begins at 1500ms delay. The band slide and container expansion run 1400ms with a 500ms delay. The whole sequence resolves in roughly 2.1 seconds and the loader then removes itself from the accessibility tree and the layout. It plays once per session, never on in-page navigation, and it is skipped completely under reduced motion and when JavaScript is absent. The loader is an entrance ritual, not a progress indicator: no spinner, no percentage, no logo animation beyond the text lines. While it plays, body scroll is locked; the lock releases the moment the bands clear.

## §3 Header and menu overlay

A fixed header sits over the hero, transparent at rest. Left: the wordmark "Aurelia Vale" in serif at 24px. Centre on desktop: nothing; the design keeps the middle empty. Right: a pill button labelled "Start your COMMISSION" with the doubled-label roll hover, and a text button "MENU" also doubled. On scroll down past the hero the header slides up out of view over 400ms; on scroll up it slides back down over 500ms; on first load it reveals over 1000ms. Both slide animations use the custom easing cubic-bezier(0.25, 0.1, 0.25, 1) for the hide and show, and cubic-bezier(0.22, 1, 0.36, 1) for the initial reveal.

Activating MENU opens a full-screen overlay in #e6d8cc. Inside, a vertical list of large serif links, each doubled for the roll hover: Home, About us, Process, Gallery, Order, Registry, FAQ, Featured Designers and Photography, Terms and Conditions, Privacy Policy. Below the list, a contact block reads "Contact:" followed by the email hello@aureliavale.example as a mailto link, set mid-sentence so it never ends the line with punctuation attached. A "Close" text button, doubled, sits top-right. Menu links stagger in with transform transitions of 1400ms and delays of calc(var(--stagger) * 100ms), easing cubic-bezier(0.19, 1, 0.22, 1), where --stagger is the link index starting at 0. Closing reverses with 300ms transforms delayed calc(var(--stagger) * 80ms) and easing cubic-bezier(0.55, 0.085, 0.68, 0.53). Escape closes the overlay, focus returns to the MENU button, and focus is trapped inside while open. A faint pulsing halo behind the menu button runs on a 16000ms ease-in-out infinite cycle, with a second copy delayed 2000ms; it is decorative and stops under reduced motion.

## §4 Hero

The hero fills the viewport height. Behind everything sits a full-bleed video placeholder: a #181615 rectangle labelled "Placeholder: slow film of hands turning a gown sculpture on a plinth", with a circular play and pause toggle button bottom-right. The video area never autoplays with sound; in this build it is a still placeholder with a play affordance, and pressing play swaps the label to indicate motion without loading any real file.

Over the lower-left, the headline stacks in three lines at header-display size: "Custom" then "SCULPTURE" then "of your WEDDING DRESS." with the case contrast preserved. Above it, a small serif line reads "where your wedding dress becomes art." split word by word across two lines. A scroll cue, a small chevron in #e97e00, sits bottom-centre and loops a gentle vertical drift over 5200ms. The hero text block is offset by parallax as the page scrolls: it translates upward at roughly 0.85 times scroll speed while the placeholder scales from 1.0 to 1.08, both driven by scroll position rather than time, disabled under reduced motion.

## §5 Statement and bullet points

Directly under the hero, on #f3f0ed, a statement section: a small label "Featured Designers" and then the line "your most important dress DESERVES TO last" set at display-3 size with the final word lowercase on its own line, followed by a two-sentence paragraph in body size: "Aurelia Vale is a luxury fine-art studio that transforms your wedding dress into a timeless sculpture. Each sculpture stands approximately fifteen inches tall and weighs between five and ten pounds, cast in a ceramic-based resin and finished by hand exactly as the gown was worn on the day." The reveal for this block is a masked line rise: each line sits in an overflow-hidden wrapper and translates from 110 percent below to 0 over 1400ms, delays calc(var(--stagger) * 80ms + 100ms), easing cubic-bezier(0.19, 1, 0.22, 1).

Beneath the paragraph, three bullet points in a row on desktop, stacked on mobile. Each is a small filled dot in #181615 beside a short phrase: "Cast from your actual gown", "Finished entirely by hand", "Delivered in a museum crate". The bullets fade and rise with opacity 600ms and transform 800ms, easing cubic-bezier(0.25, 1, 0.5, 1). A pill button "Start your COMMISSION" follows, doubled label, roll hover.

## §6 Diptych editorial sections

The middle of the page is a rhythm of two-panel editorial sections, alternating which side carries text. Each diptych pairs a masked media placeholder with a text column. The media placeholder reveals through a clip-path inset that opens from inset(0 0 100% 0) to inset(0 0 0 0) over 1000ms with easing cubic-bezier(0.83, 0, 0.17, 1), while the inner placeholder content scales from 1.15 to 1.0 over the same duration. Some diptychs use a double mask: two stacked placeholders offset by 48px, the front one narrower, both opening with a 150ms offset between them.

Section copy, in order:

1. Eyebrow "the essence", headline "where innovation meets craftsmanship", body about balancing scanning technology with hand finishing. Placeholder label: "Placeholder: atelier bench with calipers and a half-finished sculpture".
2. Eyebrow "From dress, to data, to sculpture", headline "a process built for perfection", body describing consultation, gown collection, digital capture, casting, and hand finishing in five short lines. Placeholder label: "Placeholder: gown on a dress form beside a scanner arch".
3. Headline "so THAT YOU BECOME ART." with the case contrast, body: "Worn once. Never meant to disappear. You wear your gown once, then it is tucked away for years. It deserves to be appreciated for good, in the room where your life happens." A pill button "DISCOVER our PROCESS" with doubled label follows.
4. A sticky-media diptych: the placeholder pins at top 96px while three text blocks scroll past it, each block a step: "Private consultation", "Collection and capture", "Casting and finishing", each with two sentences of body copy. The pinned placeholder cross-fades its label between three states as each step enters the middle of the viewport, opacity 600ms easing cubic-bezier(0.25, 1, 0.5, 1).

Text columns in diptychs rise from translateY(40px) and opacity 0 to rest over 800ms, easing cubic-bezier(0.22, 1, 0.36, 1), triggered when the section top crosses 80 percent of viewport height, once only.

## §7 Founder quotation and wordmark marquee

A full-width band on #e6d8cc carries a large quotation at display-2 size, serif, centred, max width 1100px: "Technology often pulls us away from what is real. We use it to bring memory back into physical form." Attribution beneath in label-2: "Clara Aurelia Vale, founder of the atelier", a fictional person. The quote words fade in with a stagger: opacity 500ms per word group, delay calc(var(--stagger) * 60ms), easing cubic-bezier(0.25, 0.1, 0.25, 1).

Below the quote, the wordmark "Aurelia Vale" repeats eight times in a horizontal marquee at 120px serif, outlined text with transparent fill and 1px #979696 stroke, moving left continuously. The marquee is scroll-linked rather than time-based: its horizontal offset is a function of page scroll, translating from 0 to -25 percent of its width across the band's travel through the viewport. Under reduced motion it is static and shows the first two repetitions only.

## §8 Gallery grid and reassurance

A media grid section opens with the headline "Explore the GALLERY" and a grid of eight placeholder tiles in three columns on desktop, two on tablet, one on mobile, gap 24px, each tile aspect-ratio 4 by 5, alternating #e6d8cc and #d9d9d9 fills, each labelled with a distinct intended subject: sculpture beside a window, detail of lace translated into resin, hands holding the finished piece, the piece on a mantel, packaging crate interior, gown and sculpture side by side, studio shelf of works in progress, close detail of a train. Tile captions slide out on entry: the caption text runs a 350ms slide-out keyframe animation, rendered easing linear, declared easing cubic-bezier(0.61, 1, 0.88, 1) for the companion slide-in of 400ms with a 100ms delay. Hovering a tile scales its inner placeholder from 1.0 to 1.04 over 650ms easing cubic-bezier(0.25, 1, 0.5, 1) and reveals a "View" pill.

After the grid, a short poetic interlude on #f3f0ed: four centred serif lines at display-5 size, "I held a moment in my hand, / bright as a star, / fragile as a flower, / a small silver of one hour." attributed to "from the studio notebook", fictional. Then the reassurance block: headline "Your story deserves to be sculpted" and body "We would be honoured to craft it with you." with a final pill button "Start your COMMISSION". This block sits on #181615 with #f3f0ed text, the only dark section, and its button inverts: #f3f0ed outline, filling to #f3f0ed with #181615 text on hover over 300ms.

## §8A Motion Table

Trust order used when compiling this table: rendered browser capture first, then measured stylesheet values, then script literals. Where the rendered easing differs from the declared easing, both are recorded. Loader, skeleton, and button-loading artefacts observed during capture are excluded from the genuine count and listed only as excluded rows; they are not replicated as content motion. Genuine rendered events: 9, comprising eight caption slide-outs at 350ms and one scroll cue at 5200ms. The standard capture variant was used: load, wait, stepped scroll to the foot of the page, hover sweep, then a mobile pass at 390 by 844.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---------|--------------------|---------|----------------------------|--------|------------------|------------------------------|-------------------------|--------|
| 1 | Page load | Loader text lines, opacity | 0 to 1 | 1500ms, delays 0, 100, 200, 300, 400ms across five elements | Rendered linear; declared cubic-bezier(0.61, 1, 0.88, 1) | Scroll locked until complete | CSS keyframes; free alternative is the same CSS, no library needed | Loader skipped, content visible immediately | Rendered capture, excluded artefact |
| 2 | Page load | Loader bands and container, transform and mask | Closed slit to full height | 1400ms, delay 500ms | Rendered linear; declared cubic-bezier(0.83, 0, 0.17, 1) | Scroll locked until complete | CSS keyframes | Skipped | Rendered capture, excluded artefact |
| 3 | Page load | Loader second fade, opacity | 0 to 1 | 600ms, delay 1500ms | Rendered linear; declared cubic-bezier(0.61, 1, 0.88, 1) | None | CSS keyframes | Skipped | Rendered capture, excluded artefact |
| 4 | Idle in hero | Scroll cue chevron, transform translateY | 0px to 10px and back, infinite | 5200ms, no delay, infinite iterations | Rendered linear; declared cubic-bezier(0.455, 0.03, 0.515, 0.955) | Visible only before first scroll | CSS keyframes | Static chevron | Rendered capture, genuine |
| 5 | Grid tile enters viewport | Tile caption text, transform and opacity, slide-out keyframe | Rest to offset and faded, both fill | 350ms, no delay, eight instances observed | Rendered linear; declared companion slide-in cubic-bezier(0.61, 1, 0.88, 1) at 400ms delay 100ms | IntersectionObserver, once per tile | CSS keyframes plus IntersectionObserver; free alternative identical | Caption shown statically | Rendered capture, genuine |
| 6 | Section enters viewport | Masked headline lines, transform translateY | 110 percent to 0 | 1400ms, delay calc(var(--stagger) * 80ms + 100ms), one variant at +250ms | cubic-bezier(0.19, 1, 0.22, 1) | Trigger at 80 percent viewport height, once | CSS transitions; free alternative is GSAP ScrollTrigger or plain IntersectionObserver | Lines shown in place | Stylesheet measured |
| 7 | Menu opens | Menu links, transform translateY | 100 percent to 0 | 1400ms, delay calc(var(--stagger) * 100ms) | cubic-bezier(0.19, 1, 0.22, 1) | Overlay, page scroll locked | CSS transitions with per-link custom property | Links appear instantly | Stylesheet measured |
| 8 | Menu closes | Menu links, transform translateY | 0 to -100 percent | 300ms, delay calc(var(--stagger) * 80ms) | cubic-bezier(0.55, 0.085, 0.68, 0.53) | Overlay | CSS transitions | Instant close | Stylesheet measured |
| 9 | Hover on pill button or menu link | Doubled label stack, transform translateY | 0 to -100 percent, second copy takes its place | 600ms and 650ms variants | cubic-bezier(0.25, 1, 0.5, 1) | None | CSS transitions; free alternative identical | Label swaps instantly, colour change only | Stylesheet measured |
| 10 | Scroll direction change | Header, transform translateY | Visible to hidden 400ms; hidden to visible 500ms; first reveal 1000ms | 400ms, 500ms, 1000ms | cubic-bezier(0.25, 0.1, 0.25, 1); reveal cubic-bezier(0.22, 1, 0.36, 1) | Direction-aware, threshold 8px | CSS keyframe animations toggled by a scroll listener | Header always visible | Stylesheet measured |
| 11 | Diptych enters viewport | Media placeholder, clip-path inset and inner scale | inset(0 0 100% 0) to inset(0 0 0 0); scale 1.15 to 1.0 | 1000ms, optional 150ms offset for double mask | cubic-bezier(0.83, 0, 0.17, 1) | Trigger at 75 percent viewport height, once | CSS transitions; free alternative GSAP ScrollTrigger | Placeholder shown unmasked | Stylesheet measured |
| 12 | Diptych enters viewport | Text column, opacity and translateY | Opacity 0, 40px to opacity 1, 0px | 800ms | cubic-bezier(0.22, 1, 0.36, 1) | Once | CSS transitions plus IntersectionObserver | Shown in place | Stylesheet measured |
| 13 | Scroll through hero | Hero text and placeholder, translateY and scale | Text at 0.85 times scroll speed; placeholder scale 1.0 to 1.08 | Scroll-linked, no fixed duration | Linear against scroll position | Continuous while hero in view | requestAnimationFrame lerp; free alternative GSAP ScrollTrigger scrub | No parallax | Stylesheet measured, parallax components present |
| 14 | Scroll through quote band | Wordmark marquee, translateX | 0 to -25 percent of track width | Scroll-linked | Linear against scroll position | Continuous across band travel | requestAnimationFrame; free alternative CSS scroll-driven animation where supported | Static wordmarks | Stylesheet measured |
| 15 | Hover on gallery tile | Inner placeholder, transform scale | 1.0 to 1.04 | 650ms | cubic-bezier(0.25, 1, 0.5, 1) | None | CSS transition | No scale, outline appears | Stylesheet measured |
| 16 | Accordion or detail toggle | Panel height via grid rows, slide up and down keyframes | Collapsed to expanded | 400ms | cubic-bezier(0.25, 0.1, 0.25, 1) | None | CSS keyframes | Instant expand | Stylesheet measured, component present in bundle, not on home page |
| 17 | Carousel change | Editorial media, opacity fade in and out | Cross-fade both fill | 300ms in with 300ms delay variant; 300ms out | Fade in cubic-bezier(0.12, 0, 0.39, 0); fade out cubic-bezier(0.61, 1, 0.88, 1) | None | CSS keyframes | Instant swap | Stylesheet measured, component present in bundle |
| 18 | Idle | Menu button halo, opacity and scale pulsate | Gentle swell, infinite | 16000ms, second copy delay 2000ms | ease-in-out | None | CSS keyframes | Removed | Stylesheet measured |
| 19 | Footer credits hover | Credits line, opacity fade in and out | 0 to 1 and reverse | 300ms | ease-out | None | CSS keyframes | Shown statically | Stylesheet measured |
| 20 | Inline text button idle | Underline sweep keyframe | ScaleX 0 to 1, forwards | 600ms | cubic-bezier(0.55, 0, 0.1, 1) | None | CSS keyframes | Underline static | Stylesheet measured |

Easing token set declared in the stylesheet, for reuse: out-expo cubic-bezier(0.19, 1, 0.22, 1); out-quint cubic-bezier(0.22, 1, 0.36, 1); out-quart cubic-bezier(0.25, 1, 0.5, 1); out-cubic cubic-bezier(0.33, 1, 0.68, 1); out-sine cubic-bezier(0.61, 1, 0.88, 1); in-quad cubic-bezier(0.55, 0.085, 0.68, 0.53); in-quint cubic-bezier(0.64, 0, 0.78, 0); in-cubic cubic-bezier(0.32, 0, 0.67, 0); in-sine cubic-bezier(0.12, 0, 0.39, 0); in-out-expo cubic-bezier(0.87, 0, 0.13, 1); in-out-quint cubic-bezier(0.83, 0, 0.17, 1); in-out-quart cubic-bezier(0.76, 0, 0.24, 1); in-out-cubic cubic-bezier(0.65, 0, 0.35, 1); in-out-quad cubic-bezier(0.455, 0.03, 0.515, 0.955); custom-1 cubic-bezier(0.25, 0.1, 0.25, 1) with reverse cubic-bezier(0.75, 0, 0.75, 0.9). Script-side motion literals were negligible: no duration or easing arrays of consequence were found in the bundles, so all timing above is stylesheet or rendered-capture sourced. Two reduced-motion blocks exist in the stylesheet; they neutralise transitions and animations, and this build extends that behaviour to parallax and the marquee as specified per row.

## §9 Footer

The footer returns to #f3f0ed. Top row: the wordmark at 40px serif left; a column of links centre: Home, Order, Process, About, Gallery, each doubled for the roll hover at label-1 size; right, an email capture block headed "Stay in touch with the studio" with a pill input, placeholder "Your email address", and a circular submit button containing a right arrow character. Submitting with an invalid address shows error text in #9d1414 at tiny-1 size; a valid submission replaces the form with "Thank you. We will write soon." in serif at display-5 size. The form never sends data anywhere in this build.

Second row: social links Instagram and LinkedIn as text links, then Registry, Accessibility, Terms and Conditions, Privacy Policy, Featured Designers. Bottom row: "All Rights Reserved" left, a credits line right that fades in on hover over 300ms ease-out reading "Site by Studio Aurelia Vale, fictional". The contact email hello@aureliavale.example appears once in the footer contact column, mid-sentence: "Write to hello@aureliavale.example for commission enquiries and we reply within two working days" — note the address is followed by more words, never by sentence-ending punctuation. Footer link hovers use opacity 300ms and transform 300ms with easing cubic-bezier(0.25, 0.1, 0.25, 1).

## Responsive

At 390 by 844 the page has no horizontal overflow; the document scroll width equals the viewport width. The measured mobile headline size for the first heading element is 18px because the hero headline is composed of display lines rather than a single heading element; the visible hero lines follow the clamp floor of 46px. Mobile body scroll height measured roughly 13867px, reflecting the long editorial rhythm; do not compress sections to shorten it. Below 930px: diptychs stack with media first, text second; the bullet row stacks; the gallery grid is one column below 600px and two columns from 600px to 929px; the header keeps wordmark, commission pill shortened to "Commission", and MENU; the menu overlay list drops to display-2 size; the sticky diptych unpins and its three steps stack under the placeholder; the marquee drops to 64px. From 768px the gutter widens and display sizes step up; from 930px the full desktop composition applies; from 1728px content stops growing and side margins absorb extra width. Touch targets are at least 44px tall. Hover-only effects have focus equivalents with a visible #e97e00 focus ring of 2px offset by 3px.

## What does not exist

No pricing table, no shop, no cart, no checkout, no account system, no booking calendar, no blog, no search, no language switcher, no dark-mode toggle, no cookie or consent banner, no chat widget, no pop-up, no testimonial carousel with real names, no press logos, no map, no telephone number, and no real photography. The registry, order, process, about, and gallery destinations are separate pages outside this build; their links may point to placeholder routes. The video placeholder never loads a real video file. Nothing on the page collects or transmits personal data.

## Build

Build as a single page with semantic landmarks: header, nav overlay as a dialog, main with labelled sections, footer. Declare all colour, type, and easing tokens as custom properties on the root. Implement reveals with one IntersectionObserver adding a class; implement the doubled-label roll with two stacked spans inside an overflow-hidden inline block. Implement parallax and the marquee with a single requestAnimationFrame loop reading scroll position, lerping toward target values with a factor of 0.12 per frame, and cancelling when the relevant section leaves the viewport. The loader is a fixed overlay removed after its animation ends or after 2600ms, whichever comes first, with a no-script fallback that never shows it. Placeholder boxes are figure elements with figcaption text naming the intended subject, role img, and an aria-label repeating the caption. Keep total JavaScript small and dependency-free; a framework is acceptable if the rendered output, timings, and placeholder behaviour match this specification exactly.

## Verify

Check each item before considering the build done. One: the loader plays once, resolves near 2.1 seconds, and never blocks content with scripting disabled. Two: menu overlay opens and closes with the staggered timings in rows 7 and 8, traps focus, and closes on Escape. Three: hero headline case contrast and line breaks match section 4 at desktop and mobile widths. Four: scroll cue loops at 5200ms and stops under reduced motion. Five: gallery captions run the 350ms slide-out when tiles enter, eight tiles total. Six: masked headline lines rise over 1400ms with the specified stagger delays. Seven: diptych clip-path reveals run 1000ms with the in-out-quint curve. Eight: header hides on scroll down over 400ms and returns on scroll up over 500ms. Nine: at 390 by 844 there is no horizontal overflow and all touch targets reach 44px. Ten: every media area is a labelled placeholder, the only email address is the fictional example address and never ends a sentence, no telephone number or currency symbol appears anywhere, and reduced-motion mode presents a complete static page.
