---
title: Mirelle Morning — Shell Cakes, Coffee and Slow Starts
sourceUrl: https://madie.es/
siteType: Food & Drink
author: agot
tags: bakery, cafe, menu, marquee, drag-gallery
---

# Mirelle Morning — Shell Cakes, Coffee and Slow Starts

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page site for a fictional bakery cafe in the Old Mill Quarter of the fictional city of Valdora. The cafe bakes French-style shell cakes every morning, pairs them with specialty coffee, sells gift boxes and beans to take home, caters celebrations, and keeps a small treat for visiting dogs. The page is warm, burgundy and cream, with oversized unicase display type, a scrolling marquee, a draggable photo stack, a full illustrated menu, a catering invitation, a social strip and a hand-drawn-feeling map with opening hours. Every photograph and video is a labelled placeholder box; no real photography, logo, person, street or business is reproduced, and all copy is written fresh in English.

Evidence note: motion rows labelled CDP were captured from the rendered page in a headless browser at 1920 by 1000 pixels with scrolling, hovering and button clicks, plus a 390 by 844 pixel mobile pass. Rows labelled CSS or JS were measured in the served stylesheet and script bundle but were not triggered during capture. No separate live visual inspection was available, so untriggered states are described from measured code values only, and rendered easing is reported where it differed from the declared easing.

## Goal

Build one self-contained page that smells of butter. Within one screen the visitor should know what is baked, where, and that a new flavour arrives every week. Scrolling moves through story, menu, catering, social proof and visit information in that order. Motion is playful but measured: a slow marquee, gently floating badges, cards that lift and tilt on hover, a draggable stack of story photographs, menu panels that crossfade when a category tab changes, and a map pin that pulses. The page must stay readable and calm under reduced-motion preferences, with every animation collapsing to its final state.

## Rules

- Fictional brand, city, quarter, streets, flavours, hours and copy throughout. The cafe is Mirelle Morning, at number 14 Lantern Row in the Old Mill Quarter of Valdora.
- No currency symbols or currency codes anywhere, and no prices at all. Boxes are described by piece count, never by cost.
- Media are labelled placeholder boxes with subject and aspect ratio printed inside, including two video placeholders. Never hotlink or invent a photographic or video asset.
- Contact details use reserved example addresses only, for example hello@mirelle-morning.example in running text, never placed at the end of a sentence before a full stop. No real telephone number is printed; the call action is a labelled button.
- Burgundy and cream carry the page; rose is the accent, sky blue appears once as a small surprise, and ink is a warm near-black plum.
- Corners are generously rounded on cards and panels, measured at 18 and 28 pixels, with pill buttons. This page is soft where a drawing-office page would be square.
- Motion honours reduced-motion preferences: marquee, float, spin, pulse and nudge stop, reveals appear instantly, and the draggable stack remains usable by buttons.
- Language switcher labels read EN, FR and ES as inert fictional controls; the page itself is English only.
- The menu is content, not commerce: no cart, no checkout, no order form fields beyond a catering enquiry button.

## Replica Specification

One page with seven stacked sections in fixed order: hero video, story, gallery, menu, catering, social strip and contact with map. A fixed header overlays the hero, and a full-screen navigation overlay opens from it. The served markup carries fifty-six images and one video element referencing two moving-image files, one for the hero and one for a dog-friendly moment; both become labelled video placeholders with a play affordance and a caption. Layout uses a twelve-column feel with generous section padding, menu cards in a snap-scrolling row on small screens becoming a grid on large screens, and a two-column contact split with the map panel beside hours and contact rows.

Counts that structure the copy: three classic flavours, eleven specials, four coffees, six premium drinks, six gift packs and one bagged coffee and tea line. The story gallery counter reads 04 / 04. A review badge reads four point nine from one hundred and two reviews. A social counter invites the visitor to join one thousand three hundred and sixty-five early risers. Opening hours follow an afternoon pattern with one closed weekday, detailed in the contact section.

## §1 Palette and type

Palette, measured from the served stylesheet custom properties:

- Burgundy #63001E, the primary ground and headline colour.
- Burgundy dark #3D0012, deep panels, footer and video surround.
- Burgundy light #8B1C3C, secondary accents and hover depth.
- Rose #FF99D3, the bright accent for badges, pin and highlights.
- Rose light #FFC5E6, soft fills, borders and hover grounds.
- Cream #F6EFE6, the light ground and inverse text.
- Cream dark #ECDFD0, card grounds and image placeholder fill.
- Sky #67CBF2, a single cool accent used sparingly.
- Ink #2A0D10, body text on cream.
- Tan #C4A484, quiet borders and map linework.
- Translucent variants measured in the stylesheet include cream at several alphas such as #F6EFE6CC and #F6EFE68C, burgundy washes such as #63001E1A and #63001E4D, and a deep plum shadow written #14000866. A hero gradient runs from rgba(20, 0, 8, 0.78) through rgba(20, 0, 8, 0.5) at 38 percent to rgba(20, 0, 8, 0.35).

Type is a four-voice system. Display headlines use a bold unicase serif with Times fallback, set uppercase with tight leading and outlined stroke variants on burgundy. Body copy uses a neutral grotesque in the Inter family. Labels, counters and hours use a mono face in the JetBrains Mono family. Handwritten annotations use a script face in the Caveat family. Free substitutes with the same roles are acceptable; keep the unicase display dominant and the script rare.

- Scale measured from the utility tokens: extra small 12 pixels, small 14, base 16, large 18, then 20, 24, 30, 36, 48, 60, 72, 96 and 128 pixels.
- Hero headline renders at 36 pixels on a 390 pixel mobile viewport with no horizontal overflow; desktop display sizes reach the 96 and 128 pixel steps.
- Menu card titles sit near 24 to 30 pixels; flavour descriptions are 16 to 18 pixels with relaxed leading near 1.625.
- Mono labels are 11 to 12 pixels, uppercase, letter-spacing 0.1em.
- Radii: small 4 pixels, large 8, extra large 12, then 16 and 24, with card corners measured at 18 pixels and the draggable stack at 28 pixels.
- Breakpoints at 640, 768, 1024, 1280 and 1536 pixels (40, 48, 64, 80 and 96 rem). Spacing unit is 4 pixels; card lift, gaps and paddings are multiples of it.

## §2 Header and navigation overlay

A fixed header floats over the hero: left, a language trio EN, FR, ES in mono; centre or left-of-centre, the Mirelle Morning wordmark; right, a round menu button of 40 by 40 pixels. A fresh-baked badge and a for-your-event badge sit near the header on desktop, with the quarter and city named beside them. Opening the menu reveals a burgundy-dark overlay panel that insets itself with rounded corners: navigation links Menu, Catering and Visit us in large display type, then contact rows for social, messaging and email, the address, the call button and opening hours. Overlay links hover from cream to rose light. The header bar itself slides its left offset and top padding over 500 milliseconds as the page scrolls, and the overlay surround transitions inset and border-radius over 700 milliseconds after a 500 millisecond delay. Colour transitions on header controls run at the 150 millisecond default.

## §3 Hero: shell cakes and slow mornings

The hero is a full-viewport video placeholder under the plum gradient, captioned as the morning bake. Eyebrow badges read Fresh from the oven every morning and For your celebration, with Old Mill Quarter, Valdora as the place line. The headline in unicase display reads: French shell cakes. Valdora mornings. A review badge shows four point nine from one hundred and two reviews. Supporting copy: Something new is baking in the Old Mill Quarter. Shell cakes baked fresh every day, paired with specialty coffees, a new flavour each week, the classics as always, and a small treat for four-legged visitors. Two actions follow: Find your favourite, scrolling to the menu, and About the cafe, scrolling to the story. A vertical scroll cue repeats Keep going with a nudging arrow. A rotating circular badge spins slowly at one corner, and a floating cake placeholder drifts with a soft six-second float. On mobile the headline renders at 36 pixels and the badges stack above it.

## §4 Marquee and story

A burgundy marquee band repeats Keep going, separated by centred dots, translating from 0 to minus 50 percent over 45 seconds linear, infinite, with the track duplicated for a seamless loop. The story section follows on cream: label Our story, title A tradition, reinvented, and copy explaining that a shell cake can carry more than a recipe, that everything starts with a traditional French recipe handed down through generations, simple, delicate and careful, inspired by bakeries where the smell of fresh butter is part of the memory, and that the original recipe is the heart of the cafe. A draggable stack of four photograph placeholders sits beside the text with a Drag me script annotation and a counter reading 04 / 04. Cards can be dragged within 150 pixels in each direction with elastic resistance, lift and shadow while held, and settle back with a spring. A closing line reads: Because Mirelle Morning is not only a cafe. It is a place where tradition is reinvented. Gallery text crossfades at 180 milliseconds when the top card changes, and a 500 millisecond gallery-text entrance is declared in the stylesheet, although its keyframe body was not present in the served CSS and capture rendered it with linear easing; implement it as a gentle rise and fade and label it honestly as reconstructed.

## §5 Menu: the stars

Section head: label Menu, title The stars, copy: Baked every morning following the original family recipe. Crisp outside, tender inside. Every flavour, a story. Category tabs read Shell Cakes, Coffee and To Take Home, each label duplicated for a rolling hover effect. Six groups follow, each with a count and cards carrying a flavour name, a one or two sentence description, an optional Best seller or Contains nuts badge, and a placeholder image:

- Classics, 03: Vanilla, the classic French recipe, tender and spongy with a delicate vanilla aroma. Chocolate, intense cacao with a soft, airy centre. Marble, vanilla and chocolate swirled into one soft, nostalgic cake.
- Specials, 11: White Pistachio, creamy white chocolate with chopped pistachio, marked best seller. Rose, fruity floral coating over a spongy centre. Matcha, matcha chocolate coating with balanced green-tea sweetness, marked best seller. Blueberry, creamy blueberry coating with natural fruit topping. Lemon, a soft, refreshing lemon glaze. Coconut and Charcoal, sweet coconut with dark cacao and activated charcoal. Chai, spiced with cinnamon, vanilla and cardamom, marked contains nuts. Strawberry, strawberry chocolate coating with crisp fruit topping. Orange, natural orange glaze with a refreshing citrus touch. Mango, creamy mango coating with a smooth tropical flavour. Blue Spirulina, a vivid blue coating with a mild, creamy finish.
- Specialty Coffee, 04: Latte, espresso with creamy milk and soft latte art. Cappuccino, intense espresso under creamy foam with a touch of cacao or cinnamon. Espresso, short, powerful and full of character. Americano, espresso softened with hot water for a slower cup.
- Premium Drinks, 06: Coconut Matcha, Japanese matcha with creamy coconut milk. Chai Latte, creamy spiced chai with cinnamon, vanilla and cardamom. Ube Matcha Latte, sweet creamy ube layered with Japanese matcha, the most special mix in the house. Iced Matcha, pure matcha with milk and ice. Thai Tea Latte, traditional Thai tea with creamy milk. Ube Latte, creamy ube with natural vanilla and a vibrant colour.
- Gift Packs, 06: Vanilla Trio, three classic vanilla shell cakes. Chocolate Trio, three classic chocolate shell cakes. Mini Mix, a mix of classic chocolate and vanilla. Trio Mix, three classic mixed chocolate and vanilla cakes. The Mirelle Box, handmade shell cakes in boxes of six, twelve or twenty-four pieces. Pup Cakes, a limited-time treat for dogs, beside the second video placeholder.
- Bagged Coffee and Tea, 01: Mirelle Highland Roast, whole beans to brew at home.

Cards lift 6 pixels on hover over 550 milliseconds while the image scales to 1.04 and rotates minus 1.5 degrees over 900 milliseconds. On small screens each group is a snap-scrolling row with cards at 60 percent basis, 40 percent from 640 pixels, becoming a static grid from 1024 pixels. Switching category tabs crossfades panel opacity over 500 milliseconds; capture recorded forty-six such opacity transitions as menu panels and labels swapped.

## §6 Catering: big days, sweeter

A burgundy panel with label Catering and the unicase title Big days, sweeter with Mirelle. Copy: Weddings, openings, or a Tuesday at the office that wants to feel less like a Tuesday. We prepare special orders and personalised experiences for any occasion. One pill action, Order now, with an arrow that translates 4 pixels on hover while the pill lifts 2 pixels and its gap widens. A floating badge and a slowly spinning stamp decorate the panel corners. No form fields, no price list, no minimum-order table.

## §7 Social strip: see what is baking first

Label Social, title See what is baking before anyone else. Copy invites the visitor to join one thousand three hundred and sixty-five early risers who never miss a batch, noting that every seasonal creation and drink appears on the social feed first. A handle link with an arrow, a Swipe hint with the nudging arrow, and a horizontal strip of photograph placeholders that snap-scroll on touch and drag on desktop. Hovering a tile scales its image to 1.10 and fills its icon white. No embedded feed, no follower counts beyond the invitation line, no comment thread.

## §8 Visit: find us in the Old Mill Quarter

Title Find us in the Old Mill Quarter. Left, a stylised map panel in cream dark with tan street lines labelled with fictional streets: Lantern Row, Millrace Avenue, Cooper Lane, Foundry Walk and Chapel Yard, plus three transit stops named Mill Gate, Canal Steps and Foundry. A rose pin pulses at the cafe position with expanding rings, and zoom in, zoom out and locate buttons sit at the panel edge as 36 pixel round controls. Right, the address 14 Lantern Row, Old Mill Quarter, Valdora, an Open in maps link, then rows for Address, Hours, Telephone as a labelled call button, Email and Orders with example addresses, and Follow us. Hours: Monday to Tuesday 13:00 to 20:30, Wednesday closed, Thursday to Friday 13:00 to 20:30, Saturday 11:00 to 20:30, Sunday 14:30 to 20:30. The footer repeats the language trio, a copyright line with the year and cafe name, Privacy and Terms links, and a small site credit for a fictional studio.

## §8A Motion Table

Declared easings measured in the stylesheet: the house curve cubic-bezier(0.2, 0.7, 0.3, 1) on reveals, cards and header panels; default transition cubic-bezier(0.4, 0, 0.2, 1) at 150 milliseconds; ease-out cubic-bezier(0, 0, 0.2, 1); a panel curve cubic-bezier(0.83, 0, 0.17, 1); and a slight overshoot cubic-bezier(0.34, 1.15, 0.64, 1) on two utility classes. Duration utilities in use: 300, 500, 650, 700 and 1100 milliseconds. Script motion uses a Motion-style library with springs; free alternative is the Web Animations API plus pointer events for drag, accepting hand-tuned spring maths. Capture recorded 115 animation events; 11 reveal-fallback safety events are excluded, leaving 104 genuine events dominated by menu opacity crossfades and 150 millisecond colour transitions. The 45 second marquee and 22 second slow spin are declared in CSS but did not appear in the capture window, so they are labelled CSS, not CDP. Reduced-motion fallback for every row: final state instantly, loops stopped, drag replaced by previous and next buttons.

| Source | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour |
|---|---|---|---|---|---|---|
| CDP | Category tab change | Menu panel and label opacity | 0 to 1 and 1 to 0 crossfade | 500ms, no delay | cubic-bezier(0.4, 0, 0.2, 1) rendered | None, tab-driven |
| CDP | Hover and press | Round header, map and tab controls, colour, background and border | cream to rose light and reverse | 150ms | cubic-bezier(0.4, 0, 0.2, 1) rendered | None |
| CDP | Navigation opens | Overlay surround, inset and border-radius | full-bleed square to inset rounded panel | 700ms, delay 500ms | cubic-bezier(0.2, 0.7, 0.3, 1) | Locks page scroll while open |
| CDP | Scroll | Fixed header, left offset and top padding | offset to aligned | 500ms | cubic-bezier(0.2, 0.7, 0.3, 1) | Follows scroll position |
| CDP | Drag release | Story stack top card, transform and shadow | dragged offset to settled stack | 500ms | ease-out rendered, spring in script | Pointer drag within 150px each way |
| CDP | Card change | Gallery caption text, opacity and rise | hidden to visible | 500ms declared, 180ms script crossfade | Declared cubic-bezier(0.2, 0.7, 0.3, 1), rendered linear | None |
| CDP | Idle | Floating badge, transform | translateY minus 5px rotate minus 1deg to translateY 5px rotate 1deg | 6000ms infinite alternate | Declared ease-in-out, rendered linear | Loops while visible |
| CDP | Idle | Scroll cue arrow, transform | translateX 0 to 7px and back | 1300ms infinite | Declared ease-in-out, rendered linear | Loops in hero and social strip |
| CDP | Idle | Map pin ring, opacity and scale | opacity 0.7 scale 0.65 to opacity 0 scale 2.6 | 2400ms infinite | Declared cubic-bezier(0, 0, 0.2, 1), rendered linear | Loops in contact panel |
| CDP | Hover | Menu card, transform; card image, transform | card translateY 0 to minus 6px; image scale 1 to 1.04 rotate 0 to minus 1.5deg | card 550ms, image 900ms | cubic-bezier(0.2, 0.7, 0.3, 1) | None |
| CSS | Idle | Marquee track, transform | translateX 0 to minus 50 percent | 45000ms infinite | linear | Pauses under reduced motion |
| CSS | Idle | Rotating badge, transform rotate | 0 to 360deg | 22000ms infinite | linear | Loops while visible |
| CSS | Section enters | Reveal blocks, opacity and transform | opacity 0, translateY 24px to settled | 900ms, small stagger by delay classes | cubic-bezier(0.2, 0.7, 0.3, 1) | IntersectionObserver, once |
| CSS | Hover | Pill actions, translate, gap, background, border | rest to lift 2px, gap widening, rose fill | 300 to 500ms by utility | House curve and default curve | None |
| CSS | Hover | Social tile image scale; arrow translateX | scale 1 to 1.10; arrow 0 to 4px | 500ms | cubic-bezier(0.2, 0.7, 0.3, 1) | None |
| JS | Drag | Story card, transform, scale, shadow | scale 1 to 1.06 while held, elastic 0.2, constraints 150px, bounce stiffness 600, damping 10 | spring, no fixed duration | Spring physics | Pointer capture, touch included |
| JS | Hover | Story card scale | 1 to 1.03 | 200ms | Library default ease-out | None |
| JS | Press | Story card scale and shadow | 1.03 to 1.06 with deep shadow | 100ms | Library default ease-out | None |
| JS | Library defaults | Unspecified transitions | keyframe moves 300ms, value moves spring stiffness 500, damping 25 | 300ms or spring | ease-out, or cubic-bezier(0.25, 0.1, 0.35, 1) for keyframes | Applies where no timing is set |
| CSS | Reveal failure fallback | Any unrevealed block, opacity and transform | hidden to visible | 10ms after 1400ms delay, forwards | linear rendered | Safety net only, excluded from genuine motion |

Absent and untriggered note: fade-in-up and fade-in-down keyframes, a one-second spin and a two-second pulse exist in the stylesheet without homepage triggers in capture; they are utility leftovers, not page sections. The gallery-text keyframe body was missing from the served CSS even though its 500 millisecond animation declaration rendered, so that row is reconstructed, not measured. Inline styles on the page are per-element transforms, clip paths and transition delays of 0 milliseconds; they were excluded from global timing resolution. Two moving-image files are referenced by one video element and a script payload; both are placeholders here.

## Responsive

Below 640 pixels the menu groups snap-scroll horizontally with cards at 60 percent basis, the hero badges stack, the story stack sits under its text, and the contact split becomes one column with the map first. From 640 to 1024 pixels cards take 40 percent basis and the header gains its badges. From 1024 pixels the menu becomes a grid, story and contact split into two columns, and display type reaches its largest steps. The mobile capture at 390 by 844 rendered the headline at 36 pixels, page height about 8639 pixels, with no horizontal overflow. Hover lifts are gated to hover-capable devices; touch uses snap scroll and drag. The navigation overlay covers the full viewport on mobile and insets with rounded corners on desktop.

## What does not exist

No prices, no cart, no checkout and no delivery ordering. No reservation widget, no loyalty programme, no gift-card purchase flow. No blog, no press page, no team portraits and no founder story beyond the recipe paragraph. No embedded map service and no live social feed; both are drawn placeholders. No cookie banner in the captured page, no chat widget, no pop-up discount. No allergen table beyond the contains-nuts badge, and no nutrition figures. The language trio does not translate this page; it is a visual control only.

## Build

Semantic landmarks: header, nav overlay, main with seven sections, footer. Utility classes carry layout with custom properties for the palette, type scale, radii and easings exactly as measured; per-element transforms stay inline. Reveals use IntersectionObserver adding a visible class, with the 1400 millisecond failsafe so content is never trapped. The marquee duplicates its track and translates minus 50 percent. The story stack uses pointer events with elastic constraints and a spring settle, plus button fallback for keyboard and reduced motion. Menu tabs toggle panel opacity with the 500 millisecond crossfade and keep all panels in the document for find-in-page. Map streets are inline SVG lines in tan on cream dark with mono labels. Video placeholders are figure elements with a play glyph, caption and ratio, never an autoplaying file. All flavour, hour and count copy is fictional and written in English.

## Verify

Load the page and confirm the marquee loops seamlessly at 45 seconds and the badge floats over 6 seconds. Switch menu categories and measure the 500 millisecond opacity crossfade. Hover a menu card: lift 6 pixels over 550 milliseconds, image scale 1.04 with minus 1.5 degree rotation over 900 milliseconds. Drag the story stack beyond 150 pixels and confirm elastic resistance, scale 1.06 while held and a spring settle near 500 milliseconds. Open navigation and measure the 700 millisecond inset transition after its 500 millisecond delay. Scroll to contact and confirm the pin pulse at 2400 milliseconds. Resize to 390 by 844: headline 36 pixels, no horizontal overflow, menu rows snap-scroll. Enable reduced motion: marquee, float, spin, pulse and nudge stop, reveals are instant, and the stack works by buttons. Confirm no currency symbol, no price, no real street or city name and no autoplaying video appears anywhere on the page.
