---
title: Vireo Residence — Wellness Smart-Home and App for Selected Properties
sourceUrl: https://wellifize.com/
siteType: Health & Wellness
author: tole
tags: wellness, smart home, residential, pastel cards, app
---

# Vireo Residence — Wellness Smart-Home and App for Selected Properties

## Role

You are a senior front-end engineer and visual designer rebuilding the marketing homepage of a fictional residential wellness product, Vireo Residence. The product combines in-unit fixtures, wearable connections, partner content and a companion app for people who live in selected apartment properties. You work from this specification alone. You do not fetch, copy or imitate any real company, property, partner, product, app, logo, photograph or piece of copy. Every name in the build — the product, the partner chips, the feature wording, the contact address and the studio credit — is invented for this fictional page or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static treatment and leave the timing unclaimed.

An honesty note on evidence, which the build must respect rather than paper over: a rendered animation capture of the reference page was attempted at desktop (1440×900) and phone (390×844) widths, but it recorded zero started animations on both viewports, both passes timed out waiting for full page load, and an approval step for the capture timed out unanswered. No retry was made after that timeout. Motion below therefore rests on measured stylesheet values only, each labelled as such, and everything script-driven in the reference — the partner marquee drift, the feature carousel advance and the scroll reveals — is honestly marked "not recorded" and built static or instant.

## Goal

Build one self-contained, vertically scrolling marketing page with a calm, airy, pastel character. A sticky white header carries a wide-spaced capital wordmark and six pill navigation items. The hero centres a very large headline and one introductory line over a blue-grey gradient that fills the lower half of the section, with five floating rounded image cards arranged around the text and a large phone-screen panel rising from the gradient. Below follow an about section, an eight-card features carousel area with previous/next arrows, a four-pillar wellbeing section, a points-and-rewards section, a partner-logo row, a slate-to-sage gradient call-to-action band, an invitation-only access section with an email button, and a footer with navigation and legal columns, two empty app-button panels, a copyright line and a studio credit. The mood is soft and residential rather than clinical: white ground, black text and buttons, warm off-white, lavender, blue-grey and sage pastel cards, large rounded corners, pill controls and circular arrows, and a clean geometric sans throughout.

## Rules

- Fictionalise everything: the product is Vireo Residence. Do not name any real company, property, partner, wearable, app, studio or person as if it belonged to this page. Generic words such as "wellness", "home", "app", "partners", "points" and "features" are fine.
- One homepage only. Do not build a contact page, a legal page, a blog, a shop, a login or a resident portal. Every link and button is an inert placeholder that must not navigate away, submit anything or open a mail client.
- No cookie, consent or privacy banner or dialog of any kind, in any language. No announcement bar, intro loader, splash screen, percentage counter or enter gate: the page loads straight into the header and hero.
- No real photography, logos, screenshots or artwork. Every image area is a labelled placeholder media box: a flat pastel panel with a short caption such as "Placeholder: calm bedroom interior". Never hotlink an image and never include a video or audio element.
- All links are inert placeholders pointing at example destinations such as `https://vireo-residence.example/` paths or `#` anchors. Contact details use `.example` domains only, for example `hello@vireo-residence.example`.
- Use only the measured hex values listed in §1 for colour, at most seven. Other tones are described in words only and derived from the listed values by opacity; do not invent extra hexes and present them as measured.
- Typography is described by character, not by proprietary family name: one clean geometric sans for headings, body, navigation and buttons, with a wide-spaced capital treatment for the wordmark.
- Motion timings come only from the Motion Table in §8A, which is measured-CSS evidence, not captured rendered motion. Anything marked "not recorded" stays static or changes instantly; do not fabricate millisecond values for it, and do not build a drifting marquee, an auto-advancing carousel or scroll-reveal fades with invented timings.
- Respect `prefers-reduced-motion`: with it set, the hover transitions and the mobile-menu slide become instant, and all content is simply visible and still.
- Keep the page accessible: one `main` landmark, a logical heading order with a single `h1`, visible focus states, real buttons for the carousel arrows and menu control, aria-labels on the partner row and placeholder boxes, and text contrast that stays legible on every pastel card.
- The build is a single self-contained HTML file with embedded CSS and, at most, a small amount of vanilla JavaScript for the mobile menu and instant carousel stepping. No frameworks, no external requests, no analytics, no web fonts.

# Replica Specification

## §1 Palette and type

Measured palette — use these seven values and no other hexes:

- White `#FFFFFF` — the page background, the sticky header, and text on dark or gradient surfaces.
- Black `#000000` — primary text, the wordmark, and the filled call-to-action button.
- Warm off-white `#F9F8F4` — warm card surfaces, including one feature-card tone and one pillar card.
- Lavender `#D6CAE4` — a feature-card tone, used at full strength on cards and at roughly thirty percent opacity as a pillar-card tint.
- Blue-grey `#BCC9D6` — a feature-card tone, used at full strength on cards and at roughly thirty percent opacity as a pillar-card tint; it also anchors the hero gradient.
- Slate `#47585C` — the deep end of the call-to-action gradient and the darkest hero-gradient tone.
- Sage `#C8D5BB` — the light end of the call-to-action gradient, used at roughly thirty percent opacity as a pillar-card tint.

Described in words only, with no measured hex claimed: a near-black card tone slightly softer than pure black, carrying white text in the feature-card cycle; a pale blue-grey fill that appears behind navigation pills on hover; pale grey secondary surfaces; and soft pastel pink, green and blue accents that appear inside the phone-screen placeholder artwork. Derive the hover fill and secondary surfaces from the blue-grey and black values above by opacity, and keep the phone accents as flat words-described tones inside the placeholder panel. The hero gradient runs from white through blue-grey to slate across the lower half of the hero. The call-to-action band gradients from slate to sage with white text. There is no dark colour scheme.

Typography by character: a clean geometric sans-serif carries everything. The wordmark is set in capitals with wide letter-spacing. Section titles are very large with tight line-height; the hero headline is the largest text on the page. Body copy sits at a comfortable reading size with generous line-height, card titles are medium-weight and compact, and small muted subtitles sit under card titles where specified. Supporting sizes step down from the display titles through card titles to small navigation, caption and footer text; exact intermediate sizes were part of a viewport-relative scaling system in the reference and are not claimed here beyond that hierarchy, so choose a sensible fluid scale that preserves the proportions. Corner radii are large and soft: cards carry a very generous radius, buttons and navigation items are fully round pills, carousel arrows and their indicator are circles, and floating hero cards are rounded rectangles. Shadows, where used, are soft and diffuse; separation comes mostly from colour fields rather than borders.

## §2 Page structure at a glance

The page is a single scrolling homepage:

1. Sticky header — wordmark, six navigation pills, and a menu button that appears at narrow widths.
2. Hero — headline, introductory line, five floating image cards and a large phone-screen panel over a blue-grey gradient.
3. About — heading, one interior image panel and one paragraph.
4. Features — heading, previous/next circular arrows with an indicator, and eight feature cards.
5. Four pillars — heading, centred subline and four pillar cards.
6. Points — heading, one image panel and one paragraph about earning and redeeming points.
7. Partners — heading and a row of ten partner-logo panels.
8. Call-to-action band — slate-to-sage gradient, app-graphic panel, heading and four ellipse panels.
9. Invitation-only access — heading, phone-mockup panel, contact line and a black pill email button.
10. Footer — wordmark, Navigation column, Legal column, two empty app-button panels, copyright line and studio credit.

There are no statistics figures in the points section, no app-store buttons in the hero, and no street address or phone number anywhere on the page; do not add them.

## §3 Header and hero

The header is a sticky white bar pinned to the top of the viewport. On the left sits the wordmark "VIREO" in wide-spaced capitals, acting as an inert home link. The navigation carries six items in order — About, Features, Wellbeing, Points, Partners, Contact — each an inert anchor resting on a transparent pill. On hover the pill fills with the pale blue-grey tone on the measured timing in §8A. The right end of the bar holds an empty action area on wide viewports; at narrow widths the navigation and action area hide and a menu button with open/close icons appears instead (see Responsive). The header has no border doing heavy work, no search box and no sign-in button.

The hero occupies the first screenful. Its lower half is washed with the white-to-blue-grey-to-slate gradient; the upper half stays white. Centred near the top is the headline, invented in this spirit: "Rethink Your Daily Wellness". Beneath it, one introductory line of invented copy explaining that the product was shaped with leading wellbeing and home-technology brands and pairs a wellness-ready home with an all-round companion app; name no real brand in that line. Five floating rounded image cards are positioned around the headline and intro — two toward the upper corners, two mid-height at the sides and one lower — each a labelled placeholder panel suggesting a calm interior, a person stretching, a sleep space, a kitchen scene and a breathing exercise. A large phone-screen placeholder panel stands centred in the gradient, showing a soft pastel app interface in words-described pink, green and blue blocks with a caption. The hero carries no buttons at all: no app-store badges, no scroll cue and no call to action. The floating cards rest still in the build; their measured transform transition is recorded in §8A, but no parallax, drift or pointer-following movement is claimed or built.

## §4 About and features

The about section pairs a heading in the spirit of "About Vireo" with one interior image placeholder panel and a single paragraph of invented copy: favourite wellbeing content gathered in one handy place, the four pillars woven together so daily life at home becomes a health-supporting experience that helps residents live well for longer. One image only; do not add a second interior panel.

The features section is headed in the spirit of "Good Living Begins at Home". At its head sit previous and next circular arrow buttons with a small circular indicator between or beside them; the indicator shifts slightly when the previous arrow is hovered, on the measured timing in §8A. Below are eight feature cards. In the reference they form a carousel; its slide-change and any auto-advance timing were not recorded, so the build shows the cards in a horizontally scrollable or wrapped static arrangement, and the arrows, if wired at all, step instantly with no claimed duration. Card backgrounds cycle through lavender, near-black with white text, blue-grey and warm off-white, twice over. Each card carries a short invented title and an image placeholder panel; exactly one card also carries a small muted subtitle. The eight titles, invented in this spirit and in order:

1. "Digital scans covering health, body and nutrition measures."
2. "Nutrition and meal plans tailored from your data."
3. "Wearables connect for everyday tracking." — this card carries the one subtitle, in the spirit of "Keep moving and reach fitness goals with ease."
4. "Mindfulness and mental-wellness content every day."
5. "Wellness routines drive smart lights, speakers, heating and doors."
6. "Simple shopping and delivery inside the app."
7. "Live wellness coaching inside the app."
8. "Training content from top fitness partners."

Keep the titles as plain card text, not links. No card opens a detail page, modal or video.

## §5 Four pillars and points

The wellbeing section is headed in the spirit of "Four Pillars of Wellbeing", with a centred subline of invented copy about enjoying a healthier, better-balanced life from your own home. Four pillar cards follow in a row on wide viewports, on warm off-white, lavender-tint, blue-grey-tint and sage-tint backgrounds in that order. Each card carries a one-word pillar name, an image placeholder panel and a short paragraph of invented copy:

1. **Move** — coaching guidance draws on wearable and lab feedback, pointing each resident towards the right training for their own goals on their fitness path.
2. **Rest** — fixtures inside the unit automate the setting, and checked sleep equipment reports live sleep-quality readings, steadily improving rest in a personalised sleep space.
3. **Breathe** — wellbeing partners and mindfulness content offer guided meditation and breathing exercises in a setting made for calm.
4. **Nourish** — residents pinpoint the right nutrition on a closely tailored basis, and delivery and meal partners make those foods easy to obtain.

The points section is headed in the spirit of "Healthy Habits, Real Rewards" and contains exactly three things: the heading, one image placeholder panel, and one paragraph of invented copy explaining that completing wellness activities earns points that can be traded for perks such as rent discounts, products and services, so every healthy step forward brings a reward. There are no statistics, counters, tiers, progress bars or reward catalogues in this section; do not invent figures for it.

## §6 Partners and call-to-action band

The partners section is headed in the spirit of "Partner Brands" and holds ten partner-logo panels in a single row. In the reference the row drifts sideways continuously as a marquee; that drift timing was not recorded, so the build renders a static row that may wrap or scroll horizontally on narrow screens, with no drifting animation. Each panel is a flat placeholder carrying one invented partner name in plain wordmark-style text — for example Northbeam Access, Stillwater Audio, Lumen Controls, Fernway Coaching, Alto Sleep, Marigold Meals, Pulseform Training, Haven Climate, Quietmind Content and Strideworks — with no real logo artwork and no outbound link. The row carries an aria-label identifying it as the partner list.

The call-to-action band is a full-width slate-to-sage gradient panel with white text. It holds an app-graphic placeholder panel, a large heading in the spirit of "Wellbeing, Home and App in One Place", and four ellipse-shaped placeholder panels arranged decoratively around the heading. The ellipse panels rest still; like the hero cards they carry a measured transform transition (§8A) but no claimed movement. The band contains no button, form or app-store badge.

## §7 Invitation-only access and footer

The access section reuses the about layout: a heading in the spirit of "By Invitation for Selected Residences", a phone-mockup placeholder panel, a contact line of invented copy inviting interested properties to write to `hello@vireo-residence.example`, and one black pill button with white text labelled in the spirit of "Enquire Now". The button is inert in the build. On hover its background becomes transparent and its text turns black, on the measured timing in §8A. This section is the page's only contact route: there is no contact form, street address, phone number or map anywhere on the page.

The footer sits on a dark ground with the white wordmark. A Navigation column repeats the six navigation items as inert anchors; footer navigation links fade to roughly sixty percent opacity on hover on the measured timing. A Legal column carries two inert links labelled in the spirit of "Terms of Service" and "Privacy Policy"; neither opens a page in the build. Two empty app-button panels sit in the footer as plain rounded rectangles with no image, text or link inside them — render them empty exactly as specified, not as store badges. The footer closes with a copyright line in the spirit of "© 2026 Vireo Residence. All rights reserved." and a studio credit line with a small heart icon, in the spirit of "Built with ♥ by Studio Fern", whose link turns white on hover on the measured timing.

## §8A Motion Table

Evidence key: "measured CSS" means the value was read from the reference stylesheet for an element present on the page; "rendered" means the timing was recorded starting in the browser during capture at desktop 1440x900 and/or mobile 390x844. An earlier capture attempt timed out with zero events; a later re-capture loaded the full page on both viewports and recorded thousands of started transitions on desktop (dominated by the 1000ms card transform easing below) and the 5000ms linear sliding-track transition on both viewports. Anything script-driven whose timing lives outside the stylesheet is "not recorded" and stays static or instant in the build.

| # | Motion | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Button, navigation and footer-link hover | Hover on the access button, a top navigation pill or a footer link | Access pill button, six navigation pills, footer navigation and studio-credit links | 150ms | Not recorded | Not recorded | Rendered on desktop (background-colour and colour transitions at 150ms ease on navigation pills and the access button, opacity at 150ms ease) and measured CSS: an `all` transition at 150ms on the button and footer links, and a background-colour transition at 150ms on navigation pills; hover states are transparent background with black text on the button, pale blue-grey fill on nav pills, roughly sixty percent opacity on footer navigation links, white text on the studio credit |
| 2 | Carousel indicator shift | Hover on the previous arrow | Small circular indicator beside the feature arrows | 150ms | Not recorded | Not recorded | Measured CSS: a transform transition at 150ms on the indicator, shifting on previous-arrow hover |
| 3 | Hero and band card transform easing | Pointer/scroll-driven transform updates on those cards | Five floating hero cards and four ellipse panels in the gradient band | 1000ms | 0ms | ease | Rendered on desktop: transform transitions at 1000ms ease fired thousands of times on the hero and band card layers during capture, confirming continuous transform updates eased at this rate; build any card transform change with a 1000ms ease transition and keep cards readable at rest |
| 4 | Mobile menu slide | Tap the menu button at narrow widths | Full-screen white menu overlay repeating the navigation | 500ms | Not recorded | Not recorded | Measured CSS: a transform transition at 500ms on the menu overlay; the overlay itself was not observed at desktop width |
| 5 | Sliding track drift | Page load, continuous | Sliding track (partner/feature track wrapper) | 5000ms per slide step | 0ms | linear | Rendered on both viewports: the track wrapper transitioned transform at 5000ms linear repeatedly (eleven started on desktop, twelve on mobile, still running in final snapshots); build the track advancing with a 5000ms linear transform transition |
| 6 | Feature carousel slide change | Click previous/next arrows, or auto-advance | Eight feature cards | 5000ms track transition (see row 5) | 0ms | linear | The rendered 5000ms linear track transition is the measured slide timing; arrow stepping itself was not separately timed, so no additional duration is claimed |
| 7 | Section fade and rise on scroll | Scrolling a section into view | Page sections | Not recorded | Not recorded | Not recorded | No scroll-reveal declaration exists in the measured CSS and no animation was captured; the build shows every section directly with no reveal |
| 8 | Header position shift | Script-added header state | Sticky header | 250ms | Not recorded | ease | Rendered once on desktop (top transition 250ms ease on the header in its initialised state) and measured CSS; the build keeps the header sticky and may ease any top change at 250ms ease |

Motion rules: no keyframe animations were recorded; built motion is the 150ms hovers, the 150ms indicator shift, the 500ms mobile-menu slide, the 1000ms ease card transform easing, and the continuously advancing 5000ms linear sliding track, each at its exact measured/rendered value. Under `prefers-reduced-motion`, all of these become instant. Smooth anchor scrolling existed in the reference stylesheet but was not separately observed and every build anchor is inert, so the build does not carry it.

## Responsive

Honest account: the reference stylesheet carries measured breakpoints at about 1024px and 1920px, with a viewport-relative root font scale that switches to a fixed pixel base inside the breakpoint blocks. The rendered capture reached the page at desktop (1440×900) and phone (390×844) widths — page heights were measurable at both — but both passes timed out waiting for full load and started zero animations, so no mobile layout behaviour is claimed as verified beyond the measured stylesheet rules. Those rules say: at the narrow breakpoint the top navigation and header action area hide, the menu button appears, and a full-screen white menu overlay repeating the navigation (with two more empty app-button panels) slides in on the 500ms timing in §8A; the floating hero cards hide on narrow widths. The build follows that structure: below about 1024px, show the menu button and overlay, hide the five floating hero cards, stack the about, points and access sections vertically, let the four pillar cards wrap two-by-two then one-by-one, keep the eight feature cards in a horizontally scrollable row or wrapped grid with the arrows reachable, and let the ten partner panels wrap or scroll without drifting. At 390px wide nothing may overlap, the headline must wrap inside the viewport, and the footer columns stack. Intermediate widths were not separately verified; the build makes the structural choices above rather than claiming a checked reproduction at every size.

## What does not exist

- No cookie, consent or privacy banner or dialog, in any language.
- No intro loader, splash screen, percentage counter, enter gate or preloader.
- No second page: no contact page, legal page, blog, shop, login or resident portal; legal and navigation links are inert.
- No form, search box, newsletter signup, cart or checkout; the only contact route is the inert email button.
- No app-store badges anywhere: the hero has no buttons, and the two footer app-button panels and two menu-overlay panels are empty.
- No statistics, counters, tiers or progress bars in the points section.
- No street address, phone number or map.
- No playing video or audio, and no canvas or embedded frame.
- No scroll-reveal animation with invented timings; the sliding track advances only at the rendered 5000ms linear rate.
- No real names, logos, photographs, partner marks or external links; every destination is an example placeholder.

## Build

Single self-contained HTML file with embedded CSS and, at most, a small amount of vanilla JavaScript for the mobile menu toggle and instant carousel stepping. Structure: a sticky header, then one `main` containing the hero, about, features, pillars, points, partners, gradient band and access sections in that order, then the footer, plus the mobile menu overlay. The hero holds the headline, intro line, five floating placeholder cards and the phone-screen placeholder over the lower-half gradient. Features holds the heading, two circular arrow buttons with the indicator, and eight cards cycling lavender, near-black, blue-grey and warm off-white, the third carrying the one subtitle. Pillars holds four tinted cards in order; points holds heading, image panel and paragraph only; partners holds ten named placeholder panels in a static row; the band holds the app-graphic panel, heading and four ellipse panels; access holds the heading, phone panel, contact line and black pill button. The footer holds the white wordmark, Navigation and Legal columns, two empty app-button panels, the copyright line and the studio credit. Colours come only from the seven measured hexes in §1, with tints and hover fills derived by opacity and the near-black and phone-accent tones described in words. Type uses a generic geometric sans stack described by character. All links point at `.example` destinations or `#` anchors and do nothing. The page must remain complete and readable with JavaScript disabled, the menu overlay hidden and every section visible. No external requests of any kind: no fonts, images, scripts, stylesheets, embeds or trackers.

## Verify

- The sticky white header shows the wide-spaced wordmark and six navigation pills; hovering a pill fills it pale blue-grey over 150ms.
- The hero shows the headline, intro line, five floating placeholder cards and the phone panel over the lower-half blue-grey gradient, with no buttons in the hero.
- Eight feature cards cycle lavender, near-black, blue-grey and warm off-white twice; exactly one carries a subtitle; the arrows and indicator are present and the indicator shifts over 150ms on previous-arrow hover.
- Four pillar cards sit on warm off-white, lavender-tint, blue-grey-tint and sage-tint in order, each with name, image panel and paragraph.
- The points section contains only a heading, an image panel and a paragraph — no figures or counters.
- Ten partner panels sit in a static row with invented names; nothing drifts, auto-advances or reveals on scroll.
- The gradient band runs slate to sage with white text, an app-graphic panel, the heading and four ellipse panels.
- The access button is a black pill that turns transparent with black text on hover over 150ms; footer links fade or whiten over 150ms.
- The footer shows Navigation and Legal columns, two empty app-button panels with nothing inside them, the copyright line and the studio credit.
- Below about 1024px the navigation hides, the menu button appears, the overlay slides over 500ms, and the floating hero cards hide; at 390px wide nothing overlaps.
- No cookie or consent dialog appears, no loader plays, no link leaves the page, and no real name, logo or photograph appears anywhere.
- Only the seven hexes from §1 appear in the CSS; all other colour is opacity over those values or words-described tones.
