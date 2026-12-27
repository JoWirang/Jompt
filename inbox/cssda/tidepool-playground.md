---
title: Puddlepeak Play Reef
sourceUrl: https://harborland.my/
siteType: Games & Sports
author: agot
tags: indoor playground, family leisure, playful illustration, ticket pricing, animated hero
---

# Puddlepeak Play Reef

## Role

You are a front-end builder recreating a single-page marketing site for a fictional indoor playground called Puddlepeak Play Reef. Build one self-contained page with semantic HTML, one stylesheet, and one small script. Every name, place, price, quotation, and zone on the page is invented for this build. Media are labelled placeholder boxes with exact aspect ratios, never external images. There is no video element anywhere in the build, because the reference composition is illustration, typography, and CSS motion only.

## Goal

The page must sell three things in order: the scale of the play zones, the safety and cleanliness that reassure guardians, and the ticket tiers that convert a visit into a booking. A visitor should understand within the first viewport that this is a bright, supervised, weather-proof play world for children, then scroll through zones, trust points, pricing, parties, reviews, locations, and opening hours without ever meeting a dead end. The primary call to action, labelled Buy Tickets, stays reachable from the header at every scroll position.

## Rules

Use exact pixel, hex, and millisecond values from this specification; do not round them into vague approximations. Keep the palette saturated and flat, with hard offset shadows instead of soft blur on buttons and cards. All illustration is built from labelled placeholder boxes, CSS shapes, and inline SVG silhouettes; do not hotlink photographs. Ticket amounts are written as invented counts in words, with no currency symbol or code anywhere. Contact is shown only as hello@puddlepeak.example inside a full sentence, never as a bare address ending a sentence. No telephone number and no street address appear anywhere; locations are described by fictional mall names and floor labels only. Every animation named in the motion table must be implemented with its trigger, duration, delay, easing, and reduced-motion fallback. Under a reduced-motion preference, ambient loops stop entirely and entrances resolve to their final state in 1ms.

# Replica Specification

## §1 Palette and type

The sky is #6EC5F7, with sunburst rays in #79C9F7 alternating against the sky at 50 percent opacity. Far clouds are #E0F3FE, mid clouds #FFFFFF, near clouds #E0F4FF. The sun disc is #EEE31A and the ticket-trail accent is #EFE400. Brand red is #EE2B39; the primary button stacks three reds, top face #FF5B4E, body #F93627, and base edge #DB1000, giving a 6px hard lower edge. Brick trim repeats #F83627. Grass far is #37C29C and grass near is #84E9CC. Deep teal for footer and body text on light ground is #005C6F, and the deep blue used in soft shadows is #035A82 at low alpha. Warm accents are amber #FFA51E, coral #FF4A10, butter #FFF4A3, gold #F7D154, and pale gold #FFD54A. Neutral surfaces are #FFFFFF and #F4F4F4, muted text is #B0B0B0 on dark ground only, and the palest section wash is #F2FBFF. Display type is a chunky rounded display sans with tight letter spacing, falling back to a rounded geometric sans such as Fredoka at weights 500 to 700; body type is a humanist geometric sans such as Poppins at weights 400 to 600. The hero wordmark is 8vw, which is 115px at a 1440px viewport and 74.1px at a 390px viewport. Section headings run 4.5vw to 6vw, card headings 1.67vw to 2.43vw, body copy 1.11vw with a 16px floor, and eyebrow labels 0.9vw uppercase with 0.12em tracking. Line height is 1.05 for display, 1.25 for card headings, and 1.6 for body copy.

## §2 Header and menu

The header is fixed, 72px tall on desktop, transparent over the sky hero, and gains a #FFFFFF background with a 0 2px 0 rgba(3, 90, 130, 0.13) shadow after 80px of scroll. Left sits a 148px wide wordmark placeholder labelled Puddlepeak logo. Centre navigation lists Play Zones, Tickets, Parties and Events, Friends of Puddlepeak, About Us, FAQ, and Contact Us at 15px weight 600 in #005C6F, each link underlined by a 3px #FFA51E bar that scales from 0 to 1 on hover over 200ms. Right sits a MENU button and a red Buy Tickets pill, 48px tall, 999px radius, white 16px text, with the three-red stacked edge described in §1. Pressing MENU opens a full-viewport overlay in #005C6F at 98 percent opacity; links stagger in at 70ms intervals, each translating from translateY(24px) and opacity 0 to rest over 450ms with cubic-bezier(0.34, 1.56, 0.64, 1). The overlay close control is a 48px circle in #FFA51E. Escape closes the overlay and returns focus to the MENU button.

## §3 Hero scene

The hero is 100vh with a minimum height of 720px on desktop. A sunburst disc 62 percent of viewport width rotates behind the wordmark, rays in #79C9F7 on #6EC5F7. Three cloud layers drift at different depths, far clouds smallest and palest, near clouds largest. The wordmark Puddlepeak sits centred at 34 percent of viewport height, each letter an individual span so letters can drop and float independently. A hanging sign below the wordmark reads Indoor Play Reef, suspended from two 2px cords. A row of 33 marquee bulbs frames the sign, each bulb 10px, alternating #FFF4A3 and #FFA51E. Illustrated props, a lighthouse, a wave slide, a treasure chest, and a crab mascot, are labelled placeholder boxes anchored to a two-tone grass strip at the hero base, far grass #37C29C behind near grass #84E9CC. A red Buy Tickets button sits under the sign, and a scroll cue, a 24px chevron in a 44px white circle, pulses at the bottom centre. Hero copy is limited to the wordmark, the sign, and one line: Forty play adventures under one roof, open every day.

## §4 Play zones

The zones section opens on #F2FBFF with the heading The Puddlepeak Zones and the subline More than forty adventures to discover. Seven zone cards sit in a horizontal track that scrolls sideways on desktop and snaps card by card on touch. Each card is 340px wide, 460px tall, 28px radius, white, with a 0 8px 0 rgba(3, 90, 130, 0.12) hard shadow, a 340px by 240px labelled illustration placeholder, a 24px display heading, and two lines of 16px copy. The invented zones are Gullwing Town, Tiny Tides Village, Sandcastle Works, Toybox Cove, Art Lagoon, Cub Island, and Junior Canopy. Each card carries an age badge, for example Ages 3 to 12, in a #FFA51E pill with #005C6F text. Cards idle-float with staggered periods between 3400ms and 5200ms, and on hover lift 8px over 450ms with the spring easing cubic-bezier(0.34, 1.56, 0.64, 1) while the shadow deepens to 0 16px 0 rgba(3, 90, 130, 0.16). Arrow buttons at the track ends scroll the track by one card width plus the 24px gap over 600ms with cubic-bezier(0.17, 0.67, 0.3, 1.33).

## §5 Why guardians choose it

This section uses a white ground and the heading Guardians choose us because peace of mind matters, followed by one paragraph: We understand what matters most to guardians, clean spaces, safe play, and an environment they can trust. Eight trust tiles form a four-by-two grid on desktop, each tile 260px wide with a 56px circular icon placeholder, an 18px weight 600 heading, and no body copy, so the grid reads as a checklist. The eight invented-but-generic points are International-standard safety design, Non-toxic and child-safe materials, Trained play crew at every key zone, Guardian and child tagging security, A quiet corner for guardians, Play, explore, learn, and grow, Play areas separated by age and height, and A strict cleanliness routine. Tiles reveal on scroll, translating from translateY(32px) and opacity 0 over 600ms with cubic-bezier(0.22, 1, 0.36, 1), staggered 80ms per tile. Icon circles tint-cycle through #E0F4FF, #FFF4A3, #84E9CC, and #FFD54A.

## §6 Ticket tiers

The pricing section heading is Your Puddlepeak adventure starts here. Two location tabs, Northgate Mall and Meadowbrook Retail Park, switch the price table; the active tab is red #F93627 with white text, the inactive tab white with #005C6F text and a 2px #E0F4FF border. Three tier cards follow. Standard covers unlimited weekday play and three and a half hours on weekends and holidays. Sunset Play covers weekday evenings from 6pm to 8pm, excluding weekends and holidays. Unlimited Play covers Monday to Friday, excluding school and public holidays. Each card lists height bands with invented amounts in words: babies under 65cm enter free, small toddlers from 65cm to 80cm cost forty-two tokens, toddlers from 81cm to 100cm cost fifty-two tokens, small children from 101cm to 120cm cost sixty-two tokens, big children from 121cm to 140cm cost seventy-two tokens, juniors above 140cm cost eighty-two tokens, adults cost thirty tokens, and senior citizens, wheelchair users, and expectant guardians enter free. Sunset amounts are roughly half: twenty-one, twenty-six, thirty-one, thirty-six, and forty-one tokens, with adults at twenty tokens. Overtime is eight tokens per thirty minutes, and a supervised care add-on for ages three to nine is ninety-five tokens per session. Two rules sit under the cards in 14px text: every visitor wears anti-slip grip socks, available at the counter for nine tokens a pair, and children aged seven and below must be accompanied by a guardian. Each card ends in a Buy Tickets button. Switching tabs cross-fades the table over 250ms with cubic-bezier(0.455, 0.03, 0.515, 0.955) and slides the active tab indicator over 340ms after a 120ms delay with cubic-bezier(0.55, 0.09, 0.68, 0.53).

## §7 Parties and events

A deep teal #005C6F band carries the heading Parties and Events and the line Celebrate moments that matter. Copy explains that birthdays, school outings, and gatherings are hosted with crew, cake space, and cleanup handled by the venue. Two cards sit side by side, each 520px wide, 24px radius, white at 8 percent opacity over the teal with a 1px rgba(255, 255, 255, 0.24) border. Birthday Parties promises high-energy fun where hosts just show up and enjoy, for groups of fifteen and above. School Outings promises a safe, engaging space where play meets learning beyond the classroom, for groups above thirty. A View More button in #FFA51E sits under the cards. Confetti shapes, 8px squares and circles in #FFA51E, #FF4A10, #84E9CC, and #FFF4A3, sway behind the heading. Write to hello@puddlepeak.example for party dates and group sizes, and expect a reply within two working days.

## §8 Reviews marquee

The reviews section heading is Loved by kids, trusted by guardians, with the subline From first-time visitors to returning families, little adventures become cherished family memories. Three invented quotations repeat twice to fill a seamless marquee track: one praising that children keep asking to come back, one praising safety and cleanliness, and one praising that guardians can truly relax. Each card is 420px wide, white, 24px radius, with a five-star row in #FFA51E, 18px quotation text, and an invented first name plus a role such as Parent or Guardian of two. The track translates from 0 to negative 50 percent over 46000ms linear infinite, pauses on hover, and masks its edges with a 64px fade on both sides. Under reduced motion the marquee stops and the track becomes a static wrapped grid.

## §8A Motion Table

Capture honesty note: rendered values below come from a browser animation-event capture using the domcontentloaded wait variant, after a first load-wait attempt timed out; 100 genuine animation events were recorded and zero consent, loader, spinner, skeleton, or challenge artefacts were counted or excluded. Rendered easing for keyframe loops was reported as linear by the browser even where the stylesheet declares ease-in-out or step-end inside keyframes, so both values are recorded and the rendered duration wins. Rows marked CSS-measured or JS-measured were not triggered during capture and are labelled as such. Library guidance for every row: plain CSS keyframes and transitions are sufficient and are the free alternative; a spring library is optional only for the menu and card lifts.

| # | Element and trigger | From to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Sunburst disc, page load, rotate | 0deg to 360deg, infinite | 64000ms, delay 0ms | linear rendered and declared | CDP-rendered |
| 2 | Three cloud layers, page load, translateX drift | negative 4 percent to 4 percent, infinite alternate | 37000ms, 46000ms, 58000ms; delays negative 17000ms, negative 9000ms, 0ms | linear rendered; ease-in-out declared | CDP-rendered |
| 3 | Marquee bulbs, 33 of them, page load, opacity and glow | opacity 0.35 to 1, infinite | 1500ms, negative delays staggered by 45ms steps from 0ms to negative 1440ms | linear rendered; step-end declared | CDP-rendered |
| 4 | Hero letters, page load, translateY drop then float | translateY negative 120px to 0, then plus or minus 6px loop | drop 720ms; float 2600ms plus 140ms per letter index; float delay 720ms plus 70ms per letter | cubic-bezier(0.22, 1.2, 0.36, 1) drop, ease-in-out float | CSS-measured |
| 5 | Hanging sign, page load, rotate swing settle | rotate negative 6deg to 0deg | 720ms, delay 1600ms, backwards fill | cubic-bezier(0.22, 1.2, 0.36, 1) | CSS-measured |
| 6 | Cloud entrance, page load, translateY and opacity | translateY 40px, opacity 0 to rest | 1050ms, delay tier-based 0ms, 130ms, 260ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS-measured |
| 7 | Buy Tickets button, idle, scale shout | scale 1 to 1.06 to 1, infinite | 3200ms, delay 0ms, two instances recorded | linear rendered; ease-in-out declared | CDP-rendered |
| 8 | Scene props, idle, translateY bob | translateY 0 to negative 10px, infinite alternate | periods 3000ms to 8200ms per prop, negative delays to negative 3400ms | linear rendered; ease-in-out declared | CDP-rendered |
| 9 | Zone cards, idle, translateY float | translateY 0 to negative 8px, infinite | 3400ms plus 300ms per index up to 5200ms, negative delay 900ms per index | linear rendered; ease-in-out declared | CDP-rendered |
| 10 | Bubbles in water zones, idle, translateY rise and opacity | translateY 24px, opacity 0 to translateY negative 64px, opacity 0.9 | 7000ms and 9700ms variants, negative delays to negative 8500ms | linear rendered and declared | CDP-rendered |
| 11 | Lava tongues in volcano prop, idle, scaleY creep | scaleY 0.92 to 1.05, infinite alternate | 2700ms to 3600ms, negative delays to negative 2900ms | linear rendered; ease-in-out declared | CDP-rendered |
| 12 | Price mascot and its shadow, idle, translateY bob and scale | mascot translateY 0 to negative 12px; shadow scale 1 to 0.82 | 2200ms and 2800ms pairs, delay 0ms and negative 900ms | linear rendered; ease-in-out declared | CDP-rendered |
| 13 | Reviews track, idle, translateX marquee | 0 to negative 50 percent, infinite | 46000ms, delay 0ms, pause on hover | linear rendered and declared | CDP-rendered |
| 14 | Footer wordmark letters, idle, translateY hop | translateY 0 to negative 10px to 0, infinite | 3600ms, negative delays staggered 105ms per letter | linear rendered; ease-in-out declared | CDP-rendered |
| 15 | Menu overlay links, click MENU, translateY and opacity | translateY 24px, opacity 0 to rest | 450ms, stagger 70ms per link | cubic-bezier(0.34, 1.56, 0.64, 1) | CSS-measured |
| 16 | Card and button hover lift, pointer hover, translate and shadow | translateY 0 to negative 8px | 450ms, delay 0ms | cubic-bezier(0.34, 1.56, 0.64, 1); shadow cubic-bezier(0.22, 1, 0.36, 1) | CSS-measured |
| 17 | Price tab switch, click, opacity and indicator slide | opacity 0 to 1; indicator translateX between tabs | fade 250ms; slide 340ms after 120ms delay | cubic-bezier(0.455, 0.03, 0.515, 0.955) fade; cubic-bezier(0.55, 0.09, 0.68, 0.53) slide | CSS-measured |
| 18 | Press feedback, pointer down, scale | scale 1 to 0.96 | 70ms, delay 0ms | ease-out | CSS-measured |
| 19 | Scroll reveal tiles and headings, intersection, translateY and opacity | translateY 32px, opacity 0 to rest | 600ms, stagger 80ms; scripted variants 550ms to 1400ms | cubic-bezier(0.22, 1, 0.36, 1); scripted ease arrays not present, durations only | CSS-measured and JS-measured |
| 20 | Zone track arrows, click, scrollLeft | one card width plus 24px gap per click | 600ms | cubic-bezier(0.17, 0.67, 0.3, 1.33) | CSS-measured |

Scroll behaviour: ambient loops run regardless of scroll position but pause when their section leaves the viewport, using an intersection observer, to save battery. Entrances fire once. The header shadow transition is 200ms ease. Reduced-motion fallback for every row: loops and marquees stop at their rest frame, entrances and reveals appear instantly at final state, hover lifts keep the shadow change but drop translation, and tab switching becomes an instant swap.

## §9 Locations and hours

Two location cards sit above the footer. Northgate Mall, Level 2, is the flagship with all seven zones. Meadowbrook Retail Park, Level 1, is the smaller sibling with five zones. Each card carries a 520px by 300px labelled map placeholder, the mall name at 28px, and a short invented description of parking and lift access, with no street address and no postcode. Opening hours sit beside the cards: Monday to Friday 10am to 8pm, Saturday, Sunday, and school holidays 10am to 9pm. Last entry is one hour before closing. The footer is deep teal #005C6F, carries the hopping wordmark letters from row 14 of the motion table, the same seven navigation links, social placeholders labelled Facebook, Instagram, and TikTok as text links, a Privacy Policy link, and a copyright line with the fictional brand and the current year.

## Responsive

Breakpoints are 900px, 769px, and 768px. At or below 900px the trust grid drops to two columns, party cards stack, and zone cards shrink to 300px wide. At or below 768px the centre navigation hides behind the MENU button, the hero minimum height becomes 640px, the wordmark is 74.1px at a 390px viewport as rendered in capture, section headings floor at 34px, body copy floors at 16px, pricing cards stack full width, the location cards stack, and the reviews marquee keeps its 46000ms loop with 320px cards. The mobile page height rendered at roughly 10680px with no horizontal overflow at 390px width; the build must also show zero horizontal overflow at 390px, with the zone track scrolling internally instead. Touch targets are at least 44px tall everywhere. Mobile values beyond the rendered wordmark size and overflow check are derived from the stylesheet media queries and are labelled as such.

## What does not exist

There is no video element, no audio, no live booking engine, no payment form, no account login, no real map embed, no chat widget, and no cookie banner in this build. Ticket buttons are anchor links to the pricing section. There are no photographs; every visual is a labelled placeholder, a CSS shape, or an inline SVG silhouette. There is no telephone number, no street address, and no currency anywhere on the page.

## Build

Build a single page with a fixed header, menu overlay, hero scene, zones track, trust grid, pricing with two tabs and three tiers, parties band, reviews marquee, locations with hours, and footer. Use CSS custom properties for the palette in §1, the spring easing cubic-bezier(0.34, 1.56, 0.64, 1), the settle easing cubic-bezier(0.455, 0.03, 0.515, 0.955), the pop easing cubic-bezier(0.17, 0.67, 0.3, 1.33), and the fold easing cubic-bezier(0.55, 0.09, 0.68, 0.53), so motion values stay consistent. Implement ambient loops in CSS keyframes, entrances with an intersection observer adding one visible class, the tab switch and menu in vanilla script, and the marquee by duplicating the review list once with aria-hidden on the duplicate. Pause off-screen loops with the same observer. Keep total script under 12KB uncompressed and ship no framework; a framework is permitted only if it does not change any measured timing.

## Verify

Check at 1440px and 390px widths: no horizontal overflow, wordmark near 115px and 74px respectively, header shadow appears after 80px of scroll, menu links stagger at 70ms, bulbs flash on a 1500ms cycle, clouds drift at three distinct periods, zone cards float and lift on hover, tabs cross-fade in 250ms, the reviews marquee completes a loop in 46000ms and pauses on hover, and footer letters hop with a 105ms stagger. Enable reduced motion and confirm every loop stops and every entrance lands at its final state. Tab through the page and confirm visible focus rings in #FFA51E, a working Escape close on the menu, and alt text or aria labels on every placeholder. Search the final file and confirm no currency symbol, no telephone number, and no street address appears.
