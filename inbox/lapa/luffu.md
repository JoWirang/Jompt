---
title: Hearthlink Family Care Band and App
sourceUrl: https://www.luffu.com
siteType: Health & Wellness
author: tole
tags: family-care, wearable, health-app, preorder, caregivers
---
# Hearthlink Family Care Band and App

## Role

You are a front-end builder recreating a single consumer health-technology marketing homepage as a faithful structural replica with entirely fictional branding and copy. The fictional company is Hearthlink, a family-care platform built by veteran wearable founders: an LTE health and safety wristband for parents and older relatives, a companion phone app that turns health, safety, and wellbeing signals into actionable alerts, and a forthcoming in-home device. Build one long, warm, editorial marketing page: a slim promotional banner, a quiet header, a full-height hero carousel, a three-card product row, a family-of-products section, a tabbed caregiver feature story told as a day in the life, a founders statement, a press-logo marquee, a newsletter sign-up, and a simple footer. The emotional register is reassurance, not clinical coldness — soft sage and cream grounds, a flared display serif for headlines, rounded cards, and photography-led panels throughout.

## Goal

Reproduce the layout, hierarchy, spacing rhythm, interaction states, and motion of the reference page while replacing every brand name, product name, price, press name, and sentence with the invented equivalents supplied below. A visitor should understand, in order: that one person often carries the whole family's care; that a wristband, an app, and a coming home device share that load; that the system watches around the clock, logs health details effortlessly, answers plain-language questions, and lets family and caregivers share the work; and that the next step is preordering the band or joining the newsletter. There is no pricing table, no comparison chart, and no account dashboard anywhere on the page.

## Rules

- Use only the fictional brand, product, and copy supplied in this specification. Never copy a real company, product, founder-history, or press name into the build.
- Every link is a placeholder pointing at an invented `.example` address, for example `https://hearthlink.example/band`. Any contact address uses the same invented domain, for example `hello@hearthlink.example`.
- All photography, video, logos, and device renders are labelled placeholder boxes: a flat panel with a thin edge and a small caption inside naming what would live there, such as `[Placeholder: lifestyle photo — daughter and mother walking]`. Video panels additionally carry a small circular play/pause glyph button, because that control is part of the layout.
- Do not build any cookie banner, consent dialog, privacy-preferences panel, chat widget, discount popup, or toast notification, even as decoration.
- Keep the page fully in English, left-aligned except for the centred closing sections, warm and unhurried: generous vertical padding, large rounded corners, hairline dividers, small uppercase eyebrow labels, and pill-shaped primary buttons.
- Prices, savings, and dates below are fictional and must be used as written; do not substitute real-world figures.

# Replica Specification

## §1 Palette and type

Measured colours, seven distinct values and no others: pale sage-tan `#d7d7cb` for the page ground behind the hero and alternating sections; warm cream `#f5f5ee` for card fills and light section grounds; deeper sage `#cdd3bb` for secondary fills, tab rails, and placeholder panels; slate blue `#395666` for the dark statement section, footer accents, and secondary buttons; deep ink-slate `#192830` for headlines and primary buttons; soft body ink `#2f3136` for paragraph copy; and pale inverted cream `#f6f7f0` for text and hairlines on dark grounds. Pure white appears only inside placeholder panels and the header. Do not introduce gradients except a soft darkening overlay at the bottom of photographic placeholder panels so captions and controls stay legible, and the fade masks at both ends of the press marquee.

Type pairs two voices. Headlines use a flared, soft-serif display face — think a contemporary serif with gently swelling stroke endings, medium weight, tight letter-spacing, sentence case — at large sizes: the hero headline is roughly three to four times body size on desktop, section headlines about twice body size, card titles a step above body. Everything else uses a clean humanist grotesque sans: body copy regular weight with comfortable line-height, navigation and buttons small and medium weight, eyebrow labels small, uppercase, and widely letter-spaced, footer links smaller still. Buttons are sentence case and pill-shaped. Numbers in the promotional banner use the sans at the same size as its text, never tabular display figures.

## §2 Promotional banner and header

A slim full-width banner sits at the very top on the deep ink-slate ground with pale cream text, centred, one line: "Preorder today and save $40 on the Hearth Band ($239.99 after $40 instant savings)." The same line repeats as a slow horizontal ticker on narrow screens so it never truncates. Below it, the header rests on the pale sage-tan ground with no shadow: on the left, a fictional wordmark placeholder — a small rounded square mark box followed by the word "Hearthlink" in the display serif. Across the centre and right, four plain text navigation labels — Hearth Band, Life with Hearthlink, What's Next, Our Story — each a simple link with an underline that grows on hover. At the far right sits a small cart indicator: a bag glyph with the count "0" beside it. On narrow screens the navigation labels collapse behind a hamburger button at the left, the wordmark centres, and the cart indicator stays at the right; tapping the hamburger opens a full-height cream drawer with the four labels stacked large in the display serif and a close button at the top.

## §3 Hero carousel

The hero fills the first viewport height below the banner and header, on the pale sage-tan ground. It is a carousel of full-bleed photographic placeholder panels — a family kitchen in morning light, a parent walking a dog, an adult daughter checking her phone at work — each panel rounded at the outer corners and inset slightly from the viewport edges. Over the lower-left of the active panel sits the headline in large display serif, two lines: "When the whole family relies on you, rely on Hearthlink." Beneath it, a short paragraph: "From the founders of a beloved fitness wearable, Hearthlink makes it easy to stay on top of your whole family's health, safety, and wellbeing." A small status line reads "The Hearth Band is now available," followed by a solid ink-slate pill button, "Preorder the Hearth Band," with pale cream text. A row of small pagination dots sits at the lower-right of the panel; the active dot stretches into a short pill. The carousel advances on its own and can be swiped or dragged; hovering pauses it. On narrow screens the headline and copy stack below the image panel instead of overlaying it, the button stretches full width, and the dots centre beneath.

## §4 Product row

Directly below the hero, three tall rounded cards stand in a row on the cream ground, each a photographic placeholder panel with text anchored at the bottom over a soft darkening overlay. The first card is headed "Hearth Band" with the line "The ultimate LTE health and safety band." and a pale pill button, "Preorder the Hearth Band." The second, "What's Next," carries "A new smart device that brings the family intelligence of Hearthlink into the home." and a text link, "Learn more," with a small arrow glyph. The third, "Hearthlink App," carries "Turn health, safety, and wellness insights into actionable alerts with the app." and the same "Learn more" link. Card corners are generously rounded, roughly twice the radius of the buttons' height, and the gaps between cards are narrow and even. On hover, a card's image placeholder scales very slightly inside its frame while the card itself stays still. On narrow screens the three cards stack vertically, each keeping a portrait crop.

## §5 Family of products

A centred section on the pale sage-tan ground opens with the headline "Our family of products can help yours" in display serif, followed by a centred paragraph of about three lines: "Our products bring your family's health and safety together, wherever life happens. The app, the band, and future devices help everyone stay informed, surface what matters, and make it easier to care for each other." Below, three equal columns, each with a small rounded image placeholder on top, a card title in display serif, and two lines of body copy: "Hearthlink App — The app that learns your family's rhythm and delivers insights and alerts you can act on." "Hearth Band — The first wearable that helps families automatically track health, safety, and wellbeing." "Coming Soon — A new device that brings the family intelligence of Hearthlink into the home." The columns have no visible card borders; white space alone separates them. On narrow screens they stack, image first, text left-aligned.

## §6 Caregiver feature tabs

The longest section, on the cream ground, is headed "For the caregivers who do it all" with an eyebrow above reading "A day in the life with Hearthlink." A vertical rail of four tab labels runs down the left side — "Around-the-clock guardian," "Effortless health logging," "Easy health Q&A," "Involve family & caregivers" — each label large in the display serif, dimmed when inactive, full ink with a short sage underline bar when active. The right two-thirds show the active feature: a wide photographic or phone-screen placeholder panel above a paragraph of copy, and a small caption chip reading "A day in the life with Hearthlink." The four features read: guardian — "You have enough on your plate. Hearthlink watches for changes — missed medications, shifting health and activity patterns — and alerts you before they become concerns, so you can rest easier." Logging — "You know details matter, but logging for everyone is a lot to keep up with. Use voice, text, photos, documents, or app integrations to instantly record information, from medical records and medications to meals and vital signs," followed by three small labelled chips: "Natural language — Easily log with voice or text," "Vision — Take photos to log meals, medications, and more," "Connect — Integrate with apps and wearables." Q&A — "Just ask questions in plain language about your family's wellbeing, and Hearthlink generates answers, insights, or custom visualisations you can adjust, save, and share." Involve — "You don't have to do it all on your own. Share key health metrics and updates with parents, spouses, and caregivers, and control what information each person can access or update. You can also manage everything on behalf of your family," with two small caption lines under the panel: "Log medication for your loved ones" and "…and let others know." Selecting a tab cross-fades the panel and copy; as the visitor scrolls, the active tab also advances in step with the section's progress. On narrow screens the rail becomes a horizontal row of pill tabs above the panel, scrollable sideways.

## §7 Founders statement, press marquee, and newsletter

A full-width slate-blue section centres a large display-serif statement in pale cream: "Tech that lightens your mental load, from the founders of a beloved fitness wearable." Beneath it, a single pale pill button, "Our Story." Below, on the cream ground, an eyebrow reads "Featured in" and a marquee of fictional press wordmark placeholders — labelled boxes such as `[Placeholder: press logo — The Morning Ledger]` — scrolls continuously from right to left, fading out at both edges through soft masks; hovering pauses the scroll. The closing section returns to the pale sage-tan ground, centred: the headline "You don't have to carry it all alone." in display serif, the line "Sign up for newsletter updates," and an inline email form — a rounded cream input with the placeholder "Email address" and a solid ink-slate pill button, "Sign up," attached at its right end. Submitting shows a short inline thank-you line in place of the form; no popup appears. On narrow screens the input and button stack full width.

## §8 Footer

The footer sits on the deep ink-slate ground with pale cream text. The top row repeats the four navigation labels — Hearth Band, Life with Hearthlink, What's Next, Our Story — plus a "Your Privacy Choices" link and a "Contact" link, spread across the width. A second row holds four small social glyph placeholders labelled Instagram, X, Facebook, and LinkedIn. The bottom row is a hairline divider, then "© Hearthlink. All rights reserved." at the left and two small links, "Privacy Policy" and "Terms," at the right. On narrow screens the navigation labels stack in two columns and the bottom row wraps.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Continuous loop | Press-logo marquee track | Translates continuously in an infinite loop | 50000ms | linear | CDP |
| Hover | Header navigation labels and wordmark | Opacity changes | 240ms | ease-in-out | CDP |
| Scroll / header state change | Header and header bar | Text colour and background colour change | 240ms | ease-in-out | CDP |
| Load / scroll | Video-cover poster panels | Opacity fades | 400ms | ease | CDP |
| Autoplay / selection | Hero carousel pagination dots | Width and opacity change together as the active dot stretches | 240ms | ease-in-out | CDP |
| Hover / state change | Carousel arrow button | Opacity changes | 240ms | cubic-bezier(0.4, 0, 0.6, 1) | CDP |
| Hover / state change | Outline call-to-action button | Background colour changes | 240ms | cubic-bezier(0.4, 0, 0.6, 1) | CDP |
| Tap | Mobile navigation drawer and dim layer | Opacity fades while visibility toggles at the ends of the fade | 240ms | cubic-bezier(0.4, 0, 0.6, 1) | CDP |
| Tap | Mobile menu toggle icons | Opacity cross-fades between open and close icons | 240ms | cubic-bezier(0.4, 0, 0.6, 1) | CDP |
| Autoplay / swipe | Hero carousel panels | Panel advance and cross-fade between photographic panels | not recorded | not recorded | not recorded |
| Scroll | Caregiver feature tabs | Active tab advances and panel content cross-fades in step with scroll progress | not recorded | not recorded | not recorded |
| Hover | Product-row cards | Image placeholder scales slightly inside its frame | not recorded | not recorded | not recorded |
| Hover | Navigation labels | Underline grows beneath the label | not recorded | not recorded | not recorded |

## Responsive

Breakpoints cluster at 640px, 768px, and 1024px, with a further step at 1280px for the widest containers. Below 768px the header navigation collapses to the hamburger drawer, the hero copy moves below its image panel, the product row and family-of-products columns stack, the caregiver tab rail becomes a horizontal pill row, and the newsletter form stacks. Between 768px and 1024px the product cards stay three-across but shorter, and the caregiver section keeps its rail with narrower copy. At 1024px and above the full editorial layout applies: overlay hero copy, three-across cards, and the two-thirds feature panel. Type scales fluidly with viewport width between breakpoints rather than jumping. All tap targets stay at least 44px tall on touch layouts, and the promotional banner ticker keeps its full message readable at 390px wide.

## What does not exist

- No pricing table, plan comparison, or subscription tiers anywhere on the page.
- No account sign-in, dashboard preview, or live health data; every screen shown is a labelled placeholder.
- No testimonials carousel with named customers, star ratings, or review counts.
- No FAQ accordion, blog index, or resource library on this page.
- No cookie banner, consent dialog, chat widget, discount popup, or exit-intent overlay.
- No search box, language selector, or currency switcher in the header.
- No app-store badges; the app is described, never linked to a store.

## Build

Build a single static page with semantic landmarks: banner, header, main with one section per numbered block above, and footer. Use CSS custom properties for the seven measured colours and reuse them everywhere; do not add further hex values. Implement the hero carousel with scroll-snap or a transform track, autoplay that pauses on hover, focus, and touch, and pagination dots that reflect the active panel. Implement the caregiver tabs as real tab semantics with arrow-key support, cross-fading panels, and scroll-linked advancement that yields to manual selection. The press marquee is a duplicated track translating to negative fifty percent on a linear infinite loop, paused on hover and under reduced-motion preferences. Respect `prefers-reduced-motion` throughout: disable autoplay, marquee movement, and scroll-linked tab advancement, and make every transition instant. Every image, video, logo, and device render is a labelled placeholder panel; every link points at an invented `.example` address. Keep the promotional banner, header, and footer identical in structure at every width, changing only as the responsive section describes.

## Verify

Check at 1440×900 and 390×844 that: the banner message is fully readable and the cart count reads 0; the hero headline, status line, and preorder button are visible without scrolling on desktop and stacked cleanly on mobile; the carousel advances, pauses on hover, and its dots track the active panel; the three product cards and three family columns align in even rows on desktop and stack on mobile; each caregiver tab can be selected by click and keyboard and shows its own panel, copy, and chips where specified; the press marquee loops seamlessly with faded edges and pauses on hover; the newsletter form accepts an email and swaps to the thank-you line without any popup; no cookie banner, chat widget, or discount popup appears at any width; only the seven specified hex colours appear in the stylesheet; and every link resolves to an invented `.example` address with no real brand, product, or press name anywhere in the rendered page.
