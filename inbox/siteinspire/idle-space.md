---
title: Tumblejar — A Little Home Base for Your People
sourceUrl: https://idle.space/
siteType: Tech & SaaS
author: agot
tags: group chat, widget tiles, rotating headline, frosted navigation, waitlist
---

# Tumblejar — A Little Home Base for Your People

## Role

You are a senior front-end developer building a polished marketing homepage for a consumer group-communication product. You are fluent in semantic HTML, modern CSS custom properties, small vanilla JavaScript state machines, scroll-snap carousels, and precisely timed headline choreography. You treat every millisecond, easing curve, hex value, radius, and breakpoint in this specification as a requirement, not as decoration, and you never add a section, price, logo, testimonial, or claim that the specification does not describe.

## Goal

Build one long, light, playful homepage for Tumblejar, a fictional home-base app where a group gets its own address, its own chat, and a drawer of small widget tiles that help the group actually do things together. The page opens with a frosted floating navigation bar, then a centred hero whose final headline word rolls upward through a list of group nouns, a short supporting paragraph, and a wide product-stage placeholder collage. Below the hero the argument runs in a calm sequence: own your corner, make it useful with tiles, make tiles for each other with a prompt box, make it fun with backgrounds and stickers, tiles all the way down, your corner your rules, and finally a waitlist form above a small pill-shaped footer.

All brand names, product names, people, group names, metrics, and copy in this specification are fictional placeholders invented for this build. Every photograph, avatar, sticker, reaction, video frame, and product screenshot is a labelled placeholder box or a hand-drawn inline SVG; do not hotlink, embed, or reproduce any real logo, screenshot, portrait, or artwork. Prices never appear on this page; where a tile mentions collecting money or a members-only corner, keep it as words only, with no currency symbol and no amount.

## Rules

- One self-contained page: a single HTML document with embedded CSS in the head and embedded JavaScript at the end of the body. No build step, no framework, no external font file, no external image, and no network request of any kind.
- Fictional identity only. The brand is Tumblejar; the small tools are called tiles; the builder is called Tile Studio. Never write any real company, product, customer, or person name anywhere in the visible page, in class names, in comments, or in placeholder labels.
- Media are placeholders: every image or video area is a labelled box with a dashed inner border and a short caption such as "Placeholder: group video call" or "Placeholder: tile drawer". Animated background areas are CSS gradients and drifting dots, never a real video file.
- Motion must follow the motion table in section 8A exactly: trigger, element and property, from and to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library choice with a free alternative, and a reduced-motion fallback for every row.
- Accessibility is part of the design: a skip link, visible focus rings, aria-labels on icon-only controls, an aria-label carrying the full headline sentence while the rolling word list is aria-hidden, alt text on every placeholder figure, and a prefers-reduced-motion block that stills the rolling word, the shimmer, and every reveal.
- Forms are inert demonstrations. Submitting the waitlist form shows an inline fictional confirmation message and never sends data anywhere. Validation copy is fictional and friendly.
- Keep the page honest about scope: no pricing table, no sign-in screen, no app-store page, no blog index, and no checkout. Those destinations exist only as navigation and footer links pointing at inert fragment identifiers.

# Replica Specification

## §1 Palette and type

The palette is a soft paper stage with near-black ink, a ladder of cool greys, and one saturated blue reserved for a single playful accent. Use these exact custom properties on the root element and reference them everywhere; do not introduce other hues.

- Paper ground: #ffffff. Mist panel: #f9fafb. Pale fill: #f3f4f6. Hairline: #e5e7eb. Deeper hairline: #d1d5dc. Quiet border: #d4d4d4.
- Ink black: #000000. Soft ink: #1a1a1a. Pressed ink: #333333. Slate body text: #4a5565. Muted slate: #6a7282. Faint slate: #99a1af. Placeholder grey: #9ca3af.
- Frosted bar fill: rgba(229, 231, 235, 0.40) with a 30px backdrop blur and a 0.5px border of rgba(255, 255, 255, 0.8). Footer pill fill is the pale grey #e5e7eb family at full strength.
- Accent blue: #144bfc, used once for a small badge or link emphasis and nowhere else. Alert red #dc2626 appears only inside one tiny fictional tile mock for a missed head count.
- Tile mock gradient: linear-gradient(90deg, #4c4c4c 0%, #202020 100%) for one dark tile header. Shimmer gradient: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.65) 50%, transparent).
- Shadows: card shadow 0px 10px 40px -10px rgba(10, 10, 10, 0.15); floating bar shadow 0px 10px 40px 0px rgba(10, 10, 10, 0.2); tile shadow 0px 7px 30px -7px rgba(10, 10, 10, 0.30); inner glow inset 0px 0px 12px 0px rgba(255, 255, 255, 0.5) on glossy tile faces.

Type is a friendly geometric sans for everything, with a mono face for tiny labels, addresses, and tile captions. Use a system stack that approximates a rounded grotesque: "Avenir Next", "Segoe UI", system-ui, sans-serif for display and body, and ui-monospace, "SF Mono", Menlo, Consolas, monospace for mono labels. Never load a web font.

- Hero headline: 76px on desktop, 32px on mobile, weight 600, line-height 80px desktop and 40px mobile, letter-spacing -3.04px desktop and -1.28px mobile, maximum width 720px desktop and 300px mobile, centred.
- Section headline: 76px desktop and 32px mobile at the same weight and tracking, centred, maximum width 720px. Sub-headline inside cards: 24px, weight 600, letter-spacing -0.14px.
- Body copy: 16px, weight 400, line-height 1.55, colour #4a5565 on paper and #6a7282 for secondary lines. Small copy: 14px and 15px. Micro labels: 13px, 12px, 9px, and 8px in mono or italic sans for tile captions and the footer.
- Buttons: 14px, weight 400 to 500, height 36px, horizontal padding 16px, radius 10px. Navigation links: 14px to 15px, ink black, no underline.

Layout rhythm: content columns cap at 1200px for wide stages, 1000px and 960px for mid stages, 840px and 720px for text, 600px, 578px, 570px, 630px, and 460px for card rows, and 340px, 320px, and 300px for phone-width mocks. Page side padding is 16px on mobile and 24px from 768px upward. Sections sit 200px apart on mobile and 240px apart on desktop, measured as top margin. Card radius is 20px most often, then 24px for large stages, 16px, 12px, 10px, 14px for the footer pill, and 40px for one fully rounded chip. Breakpoints are 640px, 768px, 960px, 1024px, 1280px, and 1536px, with 768px and 960px carrying most of the layout change.

## §2 Frosted floating navigation

The header is fixed, floating above the page with a frosted-glass fill, and it exists in two forms that swap at 768px. On mobile it is a full-width bar inset 16px from each side and 24px from the top, radius 20px, padding 16px vertically, left padding 20px and right padding 16px, with the wordmark button on the left, a small "SNEAK PEEK" mono badge, and a black pill button labelled "Join Waitlist" on the right. Tapping the badge or a chevron expands a stacked menu inside the same frosted shell with the links Login, Tiles, Download, and Memo, each 15px with 12px vertical padding.

On desktop the bar centres as a compact pill: wordmark, then links Login, Tiles, and Memo at 14px, then the black "Join Waitlist" button. The button is ink black #000000 with white text, radius 10px, height 36px, and it lightens to #1a1a1a on hover and #333333 while pressed, scaling to 0.98 on press. Links fade from ink to a lighter slate on hover. The wordmark is a small rounded square mark drawn as inline SVG, a jar outline with three dots, followed by the word Tumblejar in 16px weight 600. A separate download chip with a phone glyph and the words "Download the app" sits beside the desktop bar on wide screens and hides below 1024px.

## §3 Hero with rolling headline word

The hero section starts 152px from the top on mobile and 216px on desktop, centred, with a vertical gap of 24px on mobile and 72px on desktop between the headline block and the stage below. The headline reads "Make a home base for your" on the first line and then a rolling word window on the second line. The window is a block with overflow hidden, height 124px on desktop, negative top and bottom margins of 22px so the tall line box does not push the layout apart, and inside it a vertical strip of eight word rows, each 160px tall with 160px line-height and no wrapping: neighbours, crews, friends, clubs, team, classroom, league, and neighbours again so the loop can wrap invisibly. The strip rests translated up by 18px for the first word and steps by one row at a time; each step animates the transform over 520ms with cubic-bezier(0.22, 1, 0.36, 1), while the outgoing and incoming words cross-fade opacity over 300ms. The full sentence is carried by an aria-label on the window and the strip itself is aria-hidden. On mobile the same mechanism runs at 32px type with proportionally smaller row height, and the word list is identical.

Under the headline, a centred paragraph at 16px to 20px in slate reads, in fictional copy: groups are more than chat threads, and this is the corner you always wanted to gather, connect, and actually do things together. Below that sits the hero stage: a wide rounded rectangle, radius 20px on mobile and 24px on desktop, maximum width 1200px, holding a labelled placeholder collage of a group home screen: a chat column on the left, a tile drawer on the right, sticker dots, name-tag chips, and one animated gradient panel with slowly drifting specks standing in for a moving background. Three small video-call placeholder tiles overlap the lower corner with captions "Placeholder: friend on a call", each with a name tag and a mute dot. The stage has the card shadow and a 0.5px white border. Nothing in the stage is a real image.

## §4 Own your corner

A centred section headline, "Own your weird little corner", with a supporting paragraph explaining that this is not a channel inside somebody else's app: get your own address, fill it with your things, even charge membership. Beneath it, three cards in a row on desktop and stacked on mobile, each maximum width 340px, radius 20px, mist fill #f9fafb, 0.5px white border, and tile shadow.

The first card shows a fictional address in mono type, "yourcorner.tumblejar.example" written inside a pill, captioned "Your Address" with the line that every corner has an address people can find. The second card, "Tile Drawer", shows a two-by-two grid of mini tile placeholders and the line that little tools interact with your chat and make the corner useful and fun. The third card, "Paid Corners", carries a small "Coming Soon" chip and the line about creating a members-only corner and automating membership, with amounts written in words only and never as figures. Card titles are 24px weight 600; card body copy is 16px slate. Cards lift by 4px and deepen their shadow on hover over 300ms.

## §5 Make it useful

Headline "Make your corner useful", paragraph explaining that tiles live in their own drawer next to the chat so they never get lost in the stream. The centrepiece is a horizontal scroll-snap carousel of four tile cards, each scroll-snap-align centre, radius 20px, tile shadow, width about 320px to 340px, with the row repeating the same four cards a second time so the strip feels endless when scrolled. The four fictional tiles are: confirm a head count for a game, collect contributions for an event, make a decision among the chatter, and clear a shared to-do list. Each card has a glossy face with the inner white glow, a mono micro-label at 9px, a 24px title, and a small hand-drawn SVG glyph: a check ring, a jar, a ballot tick, and a list. One card carries the single alert-red dot #dc2626 for a missed reply. The carousel hides its scrollbar, supports drag and wheel scrolling, and the cards scale from 0.96 to 1 as they enter the centre zone over 700ms with cubic-bezier(0.25, 1, 0.5, 1) while a soft filter blur clears over 300ms with cubic-bezier(0, 0, 0.2, 1).

## §6 Make tiles for each other

Headline "Make tiles for each other", paragraph explaining that you describe something silly and it lands in the drawer within minutes, usable by everyone, and that the assistant should help you make things rather than chime in on conversations. The visual is a wide stage, maximum width 1000px, radius 24px, showing a prompt box at the top with fictional typed text, "Make a tile that picks who brings snacks", a blinking caret, and below it a canvas placeholder labelled "Placeholder: tile being built" with a horoscope-style wheel drawn as inline SVG arcs. A shimmering band sweeps across the stage: a 45 percent wide gradient strip, skewed minus 18 degrees, translating from minus 160 percent to 320 percent in the first 30 percent of a 4000ms cycle with a 1000ms delay, then holding off-stage for the rest of the cycle, looping forever. Two small chat bubbles beside the stage carry fictional lines about the new tile. The caret blinks by opacity steps and the typed text appears character by character once when the section first scrolls into view.

## §7 Make it fun

Headline "Make your corner fun", paragraph explaining that every corner ends up different: set the background, drop in stickers, upload your own reactions, and change your name tag in that group. Four cards in a two-by-two grid on desktop, stacked on mobile, each radius 20px and maximum width 460px. The cards are Background, with a gradient placeholder and the line about setting a photo, a colour, or a gradient behind everything; Stickers, with a "Coming Soon" chip and draggable-looking sticker placeholder dots; Inside Jokes, with a row of custom reaction placeholder chips; and Name Tags, with three fictional name-tag pills in different colours from the grey ladder plus the accent blue. Sticker dots gently bob up and down by 6px on offset loops, and name-tag pills tilt by minus 2 degrees, 1 degree, and 3 degrees at rest, straightening on hover over 200ms.

## §8 Tiles all the way down, and your rules

Headline "It is tiles all the way down", paragraph explaining that tiles are what make a corner more than a chat, that you can build silly trinkets or productive tools, and that they stay within reach for everyone. Three cards follow: Tile Studio, where what you imagine becomes a little tool in a simple tile, with the shimmer treatment reused on its header; Collaborate, about working on a tile with a friend; and Ready Mades, about picking pre-made tiles off the shelf, plus a fourth wide card, Integrate, about plugging in apps you already use. Each card is radius 20px with a labelled placeholder area and 16px slate copy.

The next section, headline "Your corner, your rules", asks whether you want a single chat or many rooms, video or text only, and states that you decide what goes into your corner. Its visual is a wide stage placeholder of a room list beside a video grid, the video tiles labelled as placeholders with fictional names, and two toggle chips, "One room" and "Many rooms", that switch the placeholder layout between a single column and a grid with a 300ms cross-fade. The toggles are real buttons with aria-pressed states.

## §8A Motion Table

Every animation on the page is listed here. Source labels say where the timing was measured: CDP means the rendered browser reported the animation starting with that duration and easing; CSS means the value was measured in the stylesheet or inline style; JS means the value is a literal in script. Reduced-motion fallback for every row: under prefers-reduced-motion, transitions and animations are removed, final states apply instantly, loops stop, and the rolling word rests on the first word.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Timer, repeating | Headline word strip, transform translateY | One 160px row upward per step, resting offset minus 18px for the first word, wrapping from the last row back to the first | 520ms per step, word held about 1800ms between steps | cubic-bezier(0.22, 1, 0.36, 1) | Runs only while hero is on screen; pauses when tab hidden | Vanilla JS interval plus CSS transition; alternative: Motion One animate | CDP rendered, 35 steps observed |
| 2 | Timer, with row 1 | Headline words, opacity | Outgoing 1 to 0, incoming 0 to 1 | 300ms, no delay | ease | Same pause rules as row 1 | CSS transition; alternative: Web Animations API | CDP rendered, 70 fades observed |
| 3 | Scroll into view | Section headlines and paragraphs, opacity and transform | opacity 0, translateY(16px) to opacity 1, translateY(0) | 700ms, stagger 80ms per block | cubic-bezier(0.25, 1, 0.5, 1) | IntersectionObserver at 20 percent visibility, once | IntersectionObserver plus CSS; alternative: GSAP ScrollTrigger, which is free | CSS measured curve, JS literal observer pattern |
| 4 | Scroll, carousel centre zone | Tile cards, transform scale | scale 0.96 to 1 as a card reaches the centre | 700ms | cubic-bezier(0.25, 1, 0.5, 1) | Scroll-snap carousel, repeats both ways | CSS transition with JS centre detection; alternative: Embla Carousel, free | CDP rendered, 8 transitions observed |
| 5 | Scroll, carousel centre zone | Tile cards, filter blur | blur(4px) to blur(0) | 300ms | cubic-bezier(0, 0, 0.2, 1) | Same carousel as row 4 | CSS transition; alternative: none needed | CDP rendered, 8 transitions observed |
| 6 | Continuous | Studio shimmer band, transform | translate(-160%) skew(-18deg) to translate(320%) skew(-18deg) by 30 percent, hold to 100 percent | 4000ms, delay 1000ms, infinite | linear as rendered; the stylesheet declares ease-in-out, and the rendered value wins | Pauses off-screen; opacity 0 under reduced motion | CSS keyframes; alternative: SVG gradient animation | CDP rendered, 1 loop observed, CSS measured keyframes |
| 7 | Hover | Primary button, background-color and transform | #000000 to #1a1a1a on hover, #333333 and scale 0.98 on press | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Not scroll linked | CSS transition; alternative: none needed | CSS measured |
| 8 | Hover | Navigation and footer links, color and opacity | Ink to slate, or opacity 1 to 0.6 in footer | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Not scroll linked | CSS transition | CSS measured |
| 9 | Hover | Cards, transform and box-shadow | translateY(0) to translateY(-4px), shadow deepens | 300ms | cubic-bezier(0, 0, 0.2, 1) | Not scroll linked | CSS transition | CSS measured |
| 10 | Tap, mobile menu | Frosted menu panel, max-height and opacity | Collapsed to expanded stacked links | 300ms | cubic-bezier(0.22, 1, 0.36, 1) | Fixed header, not scroll linked | CSS transition with aria-expanded; alternative: Web Animations API | JS literal pattern, untriggered in capture |
| 11 | Scroll into view, once | Prompt typed text and caret | Characters appear one by one; caret opacity 1 to 0 steps | 45ms per character; caret 1060ms blink loop | linear steps | IntersectionObserver once | Vanilla JS; alternative: Typed.js, free | JS literal pattern |
| 12 | Continuous | Sticker dots, transform translateY | 0 to minus 6px and back, offsets per dot | 2600ms to 3400ms, infinite, delays offset by 300ms | ease-in-out | Pauses off-screen | CSS keyframes | CSS measured pattern |
| 13 | Hover | Name-tag pills, transform rotate | Resting tilt minus 2deg, 1deg, 3deg to 0deg | 200ms | cubic-bezier(0.4, 0, 0.2, 1) | Not scroll linked | CSS transition | CSS measured |
| 14 | Click toggle | Room layout stage, opacity and transform | Single-column placeholder to grid placeholder, cross-fade | 300ms | cubic-bezier(0, 0, 0.2, 1) | Not scroll linked | CSS transition with aria-pressed; alternative: FLIP with Web Animations API | JS literal pattern |
| 15 | Open dialog | Waitlist confirmation backdrop, opacity | 0 to 1 | 200ms | ease-out | Fixed overlay | CSS keyframes backdrop fade; alternative: native dialog element | CSS measured keyframes, duration from utility scale |
| 16 | Open dialog | Waitlist confirmation panel, opacity and transform | opacity 0, scale(0.95) translateY(8px) to opacity 1, scale(1) translateY(0) | 240ms | cubic-bezier(0.22, 1, 0.36, 1) | Fixed overlay | CSS keyframes; alternative: native dialog with CSS transition | CSS measured keyframes |
| 17 | Invalid form submit | Email input, transform | translateX 0, minus 6px, 6px, 0 | 320ms total | ease-in-out | Not scroll linked | Web Animations API; alternative: CSS keyframe class | JS literal pattern |
| 18 | Focus | Inputs and buttons, box-shadow ring | No ring to 2px accent ring | 200ms shadow, 150ms transform where combined | cubic-bezier(0.4, 0, 0.2, 1) | Not scroll linked | CSS transition | CSS measured |

## §9 Waitlist and footer

The final section, headline "Join the waitlist", explains in fictional copy that rollout is slow so the team can be high-touch with everyone, and invites a quick email to hello@tumblejar.example for anyone who cannot wait. The form has an email field labelled Email, a short text field labelled "I want a corner for my" with a fictional placeholder such as "five-a-side team", and a black pill submit button labelled Join. Fields are 48px tall, radius 12px, hairline border #e5e7eb, mist fill, and the focus ring from row 18 of the motion table. Submitting with a valid fictional address opens the confirmation dialog from rows 15 and 16 with the message that the corner is being swept and painted, and a Close button. The section has a scroll margin of 110px on mobile and 140px on desktop so anchor jumps clear the floating bar, and horizontal overflow is clipped so decorative dots never cause sideways scrolling.

The footer sits 161px below the waitlist on mobile and 240px on desktop, with 48px bottom padding on mobile and 80px on desktop. On desktop it is a single pale pill, maximum width 960px, height 56px, radius 14px, fill #e5e7eb, holding a copyright line in 13px italic, then Privacy Policy and Terms of Service links in 13px italic that fade to 60 percent opacity on hover. On mobile the same pill stacks into two rows with the copyright first. The copyright names only the fictional brand and a fictional year written as words in the visible copy if a year is shown at all; keep it simple with the brand name alone.

## Responsive

Below 640px everything is single column: hero type 32px, section headlines 32px, cards full width within 16px side padding, the tile carousel still scrolls sideways with snap, and the frosted bar is the mobile form. From 640px the card grids gain two columns where specified. From 768px the desktop navigation pill appears, hero type jumps to 76px, side padding becomes 24px, section spacing becomes 240px, and stage radius becomes 24px. From 960px the footer pill and mid stages reach their full width and the room-layout stage shows its side list. From 1024px the download chip appears beside the navigation. At 1280px and 1536px only the widest stage grows toward 1200px; type does not grow further. No horizontal scrollbar may appear at 390px width; decorative overflow is clipped per section. Touch targets are at least 44px tall on mobile even where the visual button is 36px, achieved with padding.

## What does not exist

There is no pricing table, no plan comparison, no sign-in or account screen, no real chat client, no working tile builder, no app-store badge artwork, no testimonial wall, no customer logo strip, no blog, no documentation tree, no search, no language switcher, and no cookie banner. The download chip, login link, memo link, privacy link, and terms link are inert fragment links. The video-call tiles, chat columns, sticker dots, and reaction chips are placeholders that never load media. The only working interactions are the rolling headline word, the mobile menu, the tile carousel, the room-layout toggle, the typed prompt, and the inert waitlist form with its confirmation dialog.

## Build

Build one HTML document. Put all CSS in a single style element using the custom properties from section 1, mobile-first, with media queries at 640px, 768px, 960px, 1024px, 1280px, and 1536px. Use semantic landmarks: header, nav, main, section with aria-labelledby, footer, and a dialog element for the confirmation. Draw the wordmark, tile glyphs, sticker dots, and horoscope wheel as inline SVG. Write vanilla JavaScript at the end of the body for the rolling word timer, the IntersectionObserver reveals, the carousel centre detection, the mobile menu toggle, the typed prompt, the room toggle, and the form validation. Respect prefers-reduced-motion in both CSS and JavaScript: check the media query before starting any timer or loop. Keep every placeholder labelled, every fictional name consistent, and every link a fragment identifier except the single fictional email address written as text.

## Verify

Check the page at 390px and 1440px widths: no horizontal scrollbar, hero headline 32px then 76px, rolling word stepping every cycle with a 520ms roll and 300ms cross-fade, shimmer sweeping once per 4000ms cycle after a 1000ms delay, carousel cards snapping to centre with the 700ms scale and 300ms blur clear, frosted bar swapping form at 768px, and the footer pill centred at 960px maximum width. Submit the waitlist form empty, with a malformed address, and with a valid fictional address, confirming the shake, the inline error, and the dialog respectively. Turn on reduced motion and confirm the word rests still, the shimmer disappears, and all content is visible without scrolling. Tab through the page and confirm visible focus rings and a logical order. Finally, search the document for any real brand name, any currency symbol, and any external address; there must be none.
